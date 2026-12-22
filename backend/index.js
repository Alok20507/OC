import crypto from 'node:crypto';
import pg from 'pg';
import { attachDatabasePool } from '@neon/functions';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  ssl: { rejectUnauthorized: true }
});
attachDatabasePool(pool);

const TOKEN_SECRET = process.env.SYNC_TOKEN_SECRET || '';
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 90; // 90 days
const MAX_STATE_BYTES = 2 * 1024 * 1024; // 2 MB cap

let schemaReady = null;
function ensureSchema() {
  if (!schemaReady) {
    schemaReady = pool.query(`
      CREATE TABLE IF NOT EXISTS oc_users (
        username TEXT PRIMARY KEY,
        password_hash TEXT NOT NULL,
        password_salt TEXT NOT NULL,
        state JSONB NOT NULL DEFAULT '{"chapters":{}}'::jsonb,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `).catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

const ALLOWED_ORIGINS = new Set([
  'https://oc-organic-revision.vercel.app',
  'https://organicchemistry-liard.vercel.app',
  'https://alok20507.github.io'
]);

function getCorsHeaders(req) {
  const origin = req.headers.get('origin') || '';
  const allowed =
    ALLOWED_ORIGINS.has(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
    origin === 'null';
  return {
    'Access-Control-Allow-Origin': allowed ? origin : 'https://oc-organic-revision.vercel.app',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function jsonResponse(req, status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...getCorsHeaders(req)
    }
  });
}

function hashPassword(password, saltHex) {
  return crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64).toString('hex');
}

function signToken(username) {
  if (!TOKEN_SECRET) throw new Error('SYNC_TOKEN_SECRET not configured');
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + TOKEN_TTL_MS })).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(req) {
  if (!TOKEN_SECRET) return null;
  const auth = req.headers.get('authorization') || '';
  if (!auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7).trim();
  const dot = token.indexOf('.');
  if (dot < 1) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.u !== 'string' || Date.now() > parsed.exp) return null;
    return parsed.u;
  } catch {
    return null;
  }
}

function normalizeUsername(raw) {
  if (typeof raw !== 'string') return null;
  const clean = raw.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(clean)) return null;
  return clean;
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: getCorsHeaders(req) });
  }

  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';

  try {
    if (path === '/' || path === '/health') {
      await ensureSchema();
      return jsonResponse(req, 200, { ok: true, service: 'oc-organic-revision-sync' });
    }

    if (path === '/register' && req.method === 'POST') {
      await ensureSchema();
      const body = await req.json().catch(() => null);
      const username = normalizeUsername(body && body.username);
      const password = body && typeof body.password === 'string' ? body.password : '';
      if (!username) {
        return jsonResponse(req, 400, { error: 'Username must be 3–32 characters (letters, digits, . _ -).' });
      }
      if (password.length < 6 || password.length > 128) {
        return jsonResponse(req, 400, { error: 'Password must be at least 6 characters.' });
      }
      const salt = crypto.randomBytes(16).toString('hex');
      const hash = hashPassword(password, salt);
      const existing = await pool.query('SELECT 1 FROM oc_users WHERE username = $1', [username]);
      if (existing.rowCount > 0) {
        return jsonResponse(req, 409, { error: 'Username already exists. Please sign in instead.' });
      }
      const initState = body && body.state && typeof body.state === 'object' && body.state.chapters
        ? body.state
        : { chapters: {}, updatedAt: new Date().toISOString() };
      await pool.query(
        'INSERT INTO oc_users (username, password_hash, password_salt, state, updated_at) VALUES ($1, $2, $3, $4::jsonb, NOW())',
        [username, hash, salt, JSON.stringify(initState)]
      );
      const token = signToken(username);
      return jsonResponse(req, 201, { token, username, state: initState, updatedAt: new Date().toISOString() });
    }

    if (path === '/login' && req.method === 'POST') {
      await ensureSchema();
      const body = await req.json().catch(() => null);
      const username = normalizeUsername(body && body.username);
      const password = body && typeof body.password === 'string' ? body.password : '';
      if (!username || !password) {
        return jsonResponse(req, 400, { error: 'Username and password are required.' });
      }
      const res = await pool.query(
        'SELECT password_hash, password_salt, state, updated_at FROM oc_users WHERE username = $1',
        [username]
      );
      if (res.rowCount === 0) {
        return jsonResponse(req, 401, { error: 'Invalid username or password.' });
      }
      const row = res.rows[0];
      const computed = Buffer.from(hashPassword(password, row.password_salt), 'hex');
      const stored = Buffer.from(row.password_hash, 'hex');
      if (computed.length !== stored.length || !crypto.timingSafeEqual(computed, stored)) {
        return jsonResponse(req, 401, { error: 'Invalid username or password.' });
      }
      const token = signToken(username);
      return jsonResponse(req, 200, { token, username, state: row.state, updatedAt: row.updated_at });
    }

    if (path === '/progress' && req.method === 'GET') {
      const username = verifyToken(req);
      if (!username) return jsonResponse(req, 401, { error: 'Unauthorized. Please sign in again.' });
      await ensureSchema();
      const res = await pool.query(
        'SELECT state, updated_at FROM oc_users WHERE username = $1',
        [username]
      );
      if (res.rowCount === 0) return jsonResponse(req, 404, { error: 'Account not found.' });
      return jsonResponse(req, 200, { username, state: res.rows[0].state, updatedAt: res.rows[0].updated_at });
    }

    if (path === '/progress' && req.method === 'PUT') {
      const username = verifyToken(req);
      if (!username) return jsonResponse(req, 401, { error: 'Unauthorized. Please sign in again.' });
      const rawText = await req.text();
      if (rawText.length > MAX_STATE_BYTES) {
        return jsonResponse(req, 413, { error: 'Progress payload too large.' });
      }
      let parsed;
      try { parsed = JSON.parse(rawText); } catch { return jsonResponse(req, 400, { error: 'Invalid JSON.' }); }
      const state = parsed && parsed.state;
      if (!state || typeof state !== 'object' || !state.chapters || typeof state.chapters !== 'object') {
        return jsonResponse(req, 400, { error: 'Missing chapters object.' });
      }
      await ensureSchema();
      const res = await pool.query(
        'UPDATE oc_users SET state = $1::jsonb, updated_at = NOW() WHERE username = $2 RETURNING updated_at',
        [JSON.stringify(state), username]
      );
      if (res.rowCount === 0) return jsonResponse(req, 404, { error: 'Account not found.' });
      return jsonResponse(req, 200, { ok: true, username, updatedAt: res.rows[0].updated_at });
    }

    return jsonResponse(req, 404, { error: 'Not found' });
  } catch (err) {
    console.error('Sync function error:', err.message);
    return jsonResponse(req, 500, { error: 'Internal server error' });
  }
}
