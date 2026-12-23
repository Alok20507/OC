(function () {
  const DATA_KEY = 'organic_chem_hub_v1';
  const AUTH_KEY = 'oc_neon_auth_v1';
  const THEME_KEY = 'color-scheme';
  const NEON_SYNC_API = 'https://br-dry-forest-bitnvnl4-ocrevision.compute.c-5.ap-southeast-1.aws.neon.tech';

  let syncTimer = null;

  function defaultChapterState() {
    return {
      completedSections: [],
      lastSectionIndex: 0,
      cqAttempts: {},
      bookmarks: [],
      mockBookmarks: [],
      lastTestResult: null,
      testHistory: [],
      bestScore: null,
      bestAccuracy: null,
      attemptsCount: 0
    };
  }

  function ensureAttemptId(res) {
    if (!res) return res;
    if (!res.attemptId) {
      res.attemptId = `att_${res.timestamp || Date.now()}_${res.totalScore ?? 0}`;
    }
    return res;
  }

  function normalizeState(raw) {
    const out = raw && typeof raw === 'object' ? raw : {};
    out.chapters = out.chapters && typeof out.chapters === 'object' ? out.chapters : {};
    out.updatedAt = out.updatedAt || new Date().toISOString();
    Object.keys(out.chapters).forEach((chId) => {
      const c = Object.assign(defaultChapterState(), out.chapters[chId] || {});
      c.completedSections = Array.isArray(c.completedSections) ? [...new Set(c.completedSections)] : [];
      c.bookmarks = Array.isArray(c.bookmarks) ? [...new Set(c.bookmarks)] : [];
      c.mockBookmarks = Array.isArray(c.mockBookmarks) ? [...new Set(c.mockBookmarks)] : [];
      c.cqAttempts = c.cqAttempts && typeof c.cqAttempts === 'object' ? c.cqAttempts : {};
      c.testHistory = Array.isArray(c.testHistory) ? c.testHistory.map(ensureAttemptId) : [];
      if (!c.testHistory.length && c.lastTestResult) {
        c.testHistory = [ensureAttemptId(c.lastTestResult)];
      }
      if (!c.lastTestResult && c.testHistory.length) {
        c.lastTestResult = c.testHistory[0];
      }
      const fullTests = c.testHistory.filter((t) => !t.isSubset);
      if (fullTests.length) {
        c.bestScore = Math.max(...fullTests.map((t) => t.totalScore));
        c.bestAccuracy = Math.max(...fullTests.map((t) => t.accuracy));
      }
      c.attemptsCount = c.testHistory.length;
      out.chapters[chId] = c;
    });
    return out;
  }

  function loadAll() {
    try {
      const raw = localStorage.getItem(DATA_KEY);
      return normalizeState(raw ? JSON.parse(raw) : { chapters: {} });
    } catch (e) {
      return normalizeState({ chapters: {} });
    }
  }

  function saveAll(state, opts = {}) {
    const normalized = normalizeState(state);
    normalized.updatedAt = opts.keepTimestamp ? normalized.updatedAt : new Date().toISOString();
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(normalized));
    } catch (e) {}
    if (!opts.skipSync && getAuth().token) {
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        pushToNeon({ silent: true }).catch(() => {});
      }, 1000);
    }
    return normalized;
  }

  function getChapterState(chId) {
    const all = loadAll();
    if (!all.chapters[chId]) {
      all.chapters[chId] = defaultChapterState();
      saveAll(all, { skipSync: true });
    }
    return all.chapters[chId];
  }

  function updateChapterState(chId, mutator) {
    const all = loadAll();
    if (!all.chapters[chId]) all.chapters[chId] = defaultChapterState();
    mutator(all.chapters[chId]);
    saveAll(all);
    return all.chapters[chId];
  }

  function recordTestResult(chId, result) {
    ensureAttemptId(result);
    return updateChapterState(chId, (s) => {
      s.lastTestResult = result;
      s.testHistory = [result, ...(s.testHistory || [])].slice(0, 50);
      s.attemptsCount = s.testHistory.length;
      if (!result.isSubset) {
        if (s.bestScore === null || result.totalScore > s.bestScore) s.bestScore = result.totalScore;
        if (s.bestAccuracy === null || result.accuracy > s.bestAccuracy) s.bestAccuracy = result.accuracy;
      }
    });
  }

  function mergeStates(local, remote) {
    const a = normalizeState(local);
    const b = normalizeState(remote);
    const merged = { chapters: {}, updatedAt: new Date().toISOString() };
    const chIds = new Set([...Object.keys(a.chapters), ...Object.keys(b.chapters)]);
    chIds.forEach((chId) => {
      const ca = a.chapters[chId] || defaultChapterState();
      const cb = b.chapters[chId] || defaultChapterState();
      const bNewer = (b.updatedAt || '') >= (a.updatedAt || '');
      const cqAttempts = bNewer
        ? Object.assign({}, ca.cqAttempts, cb.cqAttempts)
        : Object.assign({}, cb.cqAttempts, ca.cqAttempts);

      const seen = new Set();
      const hist = [...(ca.testHistory || []), ...(cb.testHistory || [])]
        .map(ensureAttemptId)
        .filter((item) => {
          if (!item || seen.has(item.attemptId)) return false;
          seen.add(item.attemptId);
          return true;
        })
        .sort((x, y) => (y.timestamp || '').localeCompare(x.timestamp || ''))
        .slice(0, 50);

      const fullTests = hist.filter((t) => !t.isSubset);
      merged.chapters[chId] = {
        completedSections: [...new Set([...ca.completedSections, ...cb.completedSections])],
        lastSectionIndex: Math.max(ca.lastSectionIndex || 0, cb.lastSectionIndex || 0),
        cqAttempts,
        bookmarks: [...new Set([...ca.bookmarks, ...cb.bookmarks])],
        mockBookmarks: [...new Set([...ca.mockBookmarks, ...cb.mockBookmarks])],
        testHistory: hist,
        lastTestResult: hist[0] || null,
        bestScore: fullTests.length ? Math.max(...fullTests.map((t) => t.totalScore)) : null,
        bestAccuracy: fullTests.length ? Math.max(...fullTests.map((t) => t.accuracy)) : null,
        attemptsCount: hist.length
      };
    });
    return merged;
  }

  /* ── Theme (follows system unless pinned) ── */
  function getThemePreference() {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === 'light' || v === 'dark' ? v : 'system';
    } catch (e) {
      return 'system';
    }
  }

  function applyThemePreference(pref) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = pref === 'light' || pref === 'dark' ? pref : 'light dark';
    try {
      if (pref === 'system') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, pref);
    } catch (e) {}
    document.querySelectorAll('[data-theme-opt]').forEach((btn) => {
      const active = btn.dataset.themeOpt === pref;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function toggleThemePreference() {
    const cur = getThemePreference();
    const isDarkNow = cur === 'dark' || (cur === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    applyThemePreference(isDarkNow ? 'light' : 'dark');
  }

  function initTheme() {
    applyThemePreference(getThemePreference());
    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
      btn.addEventListener('click', toggleThemePreference);
    });
    window.addEventListener('storage', (e) => {
      if (e.key === THEME_KEY) applyThemePreference(getThemePreference());
    });
  }

  /* ── Neon Postgres Cloud Sync (via deployed Neon Function) ── */
  function getAuth() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        token: parsed.token || '',
        username: parsed.username || '',
        lastSyncedAt: parsed.lastSyncedAt || null
      };
    } catch (e) {
      return { token: '', username: '', lastSyncedAt: null };
    }
  }

  function saveAuth(auth) {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    } catch (e) {}
    updateSyncIndicators();
  }

  function clearAuth() {
    try { localStorage.removeItem(AUTH_KEY); } catch (e) {}
    updateSyncIndicators();
  }

  function updateSyncIndicators() {
    const auth = getAuth();
    const ok = Boolean(auth.token && auth.username);
    document.querySelectorAll('[data-sync-dot]').forEach((d) => d.classList.toggle('connected', ok));
    document.querySelectorAll('[data-sync-text]').forEach((t) => {
      t.textContent = ok ? auth.username : 'Local';
    });
  }

  async function neonFetch(path, opts = {}) {
    const auth = getAuth();
    const headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
    if (auth.token && opts.auth !== false) headers.Authorization = `Bearer ${auth.token}`;
    const res = await fetch(`${NEON_SYNC_API}${path}`, Object.assign({}, opts, { headers }));
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Sync failed (${res.status})`);
    return data;
  }

  async function registerNeon(username, password) {
    const data = await neonFetch('/register', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({ username, password, state: loadAll() })
    });
    saveAuth({ token: data.token, username: data.username, lastSyncedAt: data.updatedAt || new Date().toISOString() });
    showToast(`Signed in as ${data.username}`);
    return data;
  }

  async function loginNeon(username, password) {
    const data = await neonFetch('/login', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({ username, password })
    });
    const merged = mergeStates(loadAll(), data.state);
    saveAll(merged, { skipSync: true });
    saveAuth({ token: data.token, username: data.username, lastSyncedAt: new Date().toISOString() });
    await pushToNeon({ silent: true });
    showToast(`Synced as ${data.username}`);
    return merged;
  }

  async function pushToNeon({ silent = false } = {}) {
    const auth = getAuth();
    if (!auth.token) throw new Error('Sign in to Neon Sync first.');
    const data = await neonFetch('/progress', {
      method: 'PUT',
      body: JSON.stringify({ state: loadAll() })
    });
    saveAuth({ ...auth, lastSyncedAt: data.updatedAt || new Date().toISOString() });
    if (!silent) showToast('Saved to Neon cloud');
    return data;
  }

  async function syncWithNeon() {
    const auth = getAuth();
    if (!auth.token) throw new Error('Sign in to Neon Sync first.');
    const remote = await neonFetch('/progress', { method: 'GET' });
    const merged = mergeStates(loadAll(), remote.state);
    saveAll(merged, { skipSync: true });
    await pushToNeon({ silent: true });
    showToast('Synced with Neon cloud');
    return merged;
  }

  /* ── Comparison helper for Dashboard & Results ── */
  function compareAttempts(current, previous) {
    if (!current || !previous) return null;
    const prevByQ = {};
    (previous.details || []).forEach((d) => { prevByQ[d.qId] = d; });
    const fixed = [];
    const regressed = [];
    const stillWrong = [];
    (current.details || []).forEach((d) => {
      const p = prevByQ[d.qId];
      if (!p) return;
      if (p.status !== 'correct' && d.status === 'correct') fixed.push(d.qId);
      else if (p.status === 'correct' && d.status !== 'correct') regressed.push(d.qId);
      else if (p.status !== 'correct' && d.status !== 'correct') stillWrong.push(d.qId);
    });
    return {
      scoreDelta: current.totalScore - previous.totalScore,
      accDelta: current.accuracy - previous.accuracy,
      avgTimeDelta: current.avgSeconds - previous.avgSeconds,
      fixed,
      regressed,
      stillWrong
    };
  }

  /* ── UI helpers ── */
  function formatTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function showToast(msg) {
    let el = document.getElementById('ocToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ocToast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function starSvg(filled) {
    return filled
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9z"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9z"/></svg>`;
  }

  function confirmDialog({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false }) {
    return new Promise((resolve) => {
      let dlg = document.getElementById('ocConfirmDialog');
      if (!dlg) {
        dlg = document.createElement('dialog');
        dlg.id = 'ocConfirmDialog';
        dlg.className = 'modal';
        dlg.setAttribute('aria-labelledby', 'ocConfirmTitle');
        document.body.appendChild(dlg);
      }
      dlg.innerHTML = `
        <div class="modal-head"><h1 id="ocConfirmTitle">${title}</h1></div>
        <div class="modal-body">
          <p class="setting-desc" style="font-size:0.9rem;color:var(--ink-2);">${message}</p>
        </div>
        <form method="dialog" class="modal-foot">
          <button class="btn btn-sm" value="cancel" autofocus>${cancelLabel}</button>
          <button class="btn btn-sm ${danger ? 'btn-danger' : 'btn-primary'}" value="confirm">${confirmLabel}</button>
        </form>
      `;
      dlg.returnValue = '';
      dlg.addEventListener('close', () => {
        const val = dlg.returnValue;
        dlg.returnValue = '';
        resolve(val === 'confirm');
      }, { once: true });
      dlg.showModal();
    });
  }

  function wireSettingsDialog(onDataChange) {
    const dlg = document.getElementById('settingsDialog');
    if (!dlg) return;

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
      dlg.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dlg.close(); });
    }

    const signedOutView = document.getElementById('neonSignedOut');
    const signedInView = document.getElementById('neonSignedIn');
    const userInput = document.getElementById('neonUserInput');
    const passInput = document.getElementById('neonPassInput');
    const accountLbl = document.getElementById('neonAccountLbl');
    const msgEl = document.getElementById('syncStatusMsg');

    function renderAuthState() {
      const auth = getAuth();
      const ok = Boolean(auth.token && auth.username);
      if (signedOutView) signedOutView.classList.toggle('hidden', ok);
      if (signedInView) signedInView.classList.toggle('hidden', !ok);
      if (accountLbl && ok) {
        accountLbl.textContent = auth.lastSyncedAt
          ? `${auth.username} · Last synced ${new Date(auth.lastSyncedAt).toLocaleString()}`
          : auth.username;
      }
      if (msgEl) {
        msgEl.className = 'sync-msg';
        msgEl.textContent = ok
          ? 'Automatic cloud sync is active on this device.'
          : 'Sign in once on each device to keep progress in sync.';
      }
    }

    document.querySelectorAll('[data-open-settings]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderAuthState();
        applyThemePreference(getThemePreference());
        dlg.showModal();
      });
    });

    dlg.querySelectorAll('[data-theme-opt]').forEach((btn) => {
      btn.addEventListener('click', () => applyThemePreference(btn.dataset.themeOpt));
    });

    const loginBtn = document.getElementById('neonLoginBtn');
    const registerBtn = document.getElementById('neonRegisterBtn');
    const syncNowBtn = document.getElementById('neonSyncNowBtn');
    const logoutBtn = document.getElementById('neonLogoutBtn');

    if (loginBtn) {
      loginBtn.addEventListener('click', async () => {
        msgEl.className = 'sync-msg';
        msgEl.textContent = 'Signing in…';
        try {
          await loginNeon(userInput.value, passInput.value);
          passInput.value = '';
          renderAuthState();
          if (onDataChange) onDataChange();
        } catch (err) {
          msgEl.className = 'sync-msg bad';
          msgEl.textContent = err.message;
        }
      });
    }

    if (registerBtn) {
      registerBtn.addEventListener('click', async () => {
        msgEl.className = 'sync-msg';
        msgEl.textContent = 'Creating account…';
        try {
          await registerNeon(userInput.value, passInput.value);
          passInput.value = '';
          renderAuthState();
          if (onDataChange) onDataChange();
        } catch (err) {
          msgEl.className = 'sync-msg bad';
          msgEl.textContent = err.message;
        }
      });
    }

    if (syncNowBtn) {
      syncNowBtn.addEventListener('click', async () => {
        msgEl.className = 'sync-msg';
        msgEl.textContent = 'Syncing with Neon…';
        try {
          await syncWithNeon();
          renderAuthState();
          if (onDataChange) onDataChange();
        } catch (err) {
          msgEl.className = 'sync-msg bad';
          msgEl.textContent = err.message;
        }
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        clearAuth();
        renderAuthState();
        showToast('Signed out (local copy kept)');
      });
    }

    const exportBtn = document.getElementById('exportProgressBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(loadAll(), null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `oc-organic-revision-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Backup exported');
      });
    }

    const importBtn = document.getElementById('importProgressBtn');
    const importFile = document.getElementById('importProgressFile');
    if (importBtn && importFile) {
      importBtn.addEventListener('click', () => importFile.click());
      importFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (!parsed || typeof parsed !== 'object' || !parsed.chapters) throw new Error('Invalid');
            saveAll(mergeStates(loadAll(), parsed));
            showToast('Progress merged from file');
            if (onDataChange) onDataChange();
          } catch (err) {
            msgEl.className = 'sync-msg bad';
            msgEl.textContent = 'Invalid JSON backup file.';
          }
          importFile.value = '';
        };
        reader.readAsText(file);
      });
    }

    const resetBtn = document.getElementById('resetProgressBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', async () => {
        const ok = await confirmDialog({
          title: 'Reset all progress?',
          message: 'Clears all revised concepts, C.Q. attempts, bookmarks, and test history.',
          confirmLabel: 'Reset Everything',
          danger: true
        });
        if (!ok) return;
        saveAll({ chapters: {} });
        showToast('Progress reset');
        dlg.close();
        if (onDataChange) onDataChange();
      });
    }

    updateSyncIndicators();
    initImageZoom();

    // Silent background pull on page load if signed in
    if (getAuth().token) {
      syncWithNeon().then(() => {
        if (onDataChange) onDataChange();
      }).catch(() => {});
    }
  }

  /* ── Click-to-Zoom Figure Viewer (works across Revision, Mock Test & Results) ── */
  let zoomDlg = null;
  let zoomScale = 1;

  function ensureZoomDialog() {
    if (zoomDlg) return zoomDlg;
    const d = document.createElement('dialog');
    d.className = 'zoom-modal';
    d.setAttribute('aria-label', 'Enlarged chemical figure');
    d.innerHTML = `
      <div class="zoom-head">
        <span class="zoom-title" id="zoomTitle">Figure View</span>
        <div class="zoom-controls">
          <button type="button" class="btn btn-sm btn-icon" id="zoomOutBtn" aria-label="Zoom out">−</button>
          <button type="button" class="btn btn-sm" id="zoomFitBtn" aria-label="Reset zoom">100%</button>
          <button type="button" class="btn btn-sm btn-icon" id="zoomInBtn" aria-label="Zoom in">+</button>
          <button type="button" class="btn btn-sm btn-ghost" id="zoomCloseBtn" aria-label="Close zoom">Close</button>
        </div>
      </div>
      <div class="zoom-stage">
        <div class="zoom-stage-inner" id="zoomInner"></div>
      </div>
    `;
    document.body.appendChild(d);

    const inner = d.querySelector('#zoomInner');
    const fitBtn = d.querySelector('#zoomFitBtn');
    const applyScale = () => {
      inner.style.transform = `scale(${zoomScale})`;
      fitBtn.textContent = `${Math.round(zoomScale * 100)}%`;
    };
    d.querySelector('#zoomInBtn').addEventListener('click', () => {
      zoomScale = Math.min(3, +(zoomScale + 0.25).toFixed(2));
      applyScale();
    });
    d.querySelector('#zoomOutBtn').addEventListener('click', () => {
      zoomScale = Math.max(0.5, +(zoomScale - 0.25).toFixed(2));
      applyScale();
    });
    d.querySelector('#zoomFitBtn').addEventListener('click', () => {
      zoomScale = 1;
      applyScale();
    });
    d.querySelector('#zoomCloseBtn').addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => {
      if (e.target === d) d.close();
    });
    zoomDlg = d;
    return d;
  }

  function openImageZoom(el, title) {
    const d = ensureZoomDialog();
    const inner = d.querySelector('#zoomInner');
    const titleEl = d.querySelector('#zoomTitle');
    const fitBtn = d.querySelector('#zoomFitBtn');
    zoomScale = 1;
    inner.style.transform = 'scale(1)';
    fitBtn.textContent = '100%';
    titleEl.textContent = title || 'Chemical Figure';
    inner.innerHTML = '';

    if (el.tagName === 'IMG') {
      const clone = document.createElement('img');
      clone.src = el.currentSrc || el.src;
      clone.alt = el.alt || title || 'Enlarged structure';
      inner.appendChild(clone);
    } else if (el.tagName && el.tagName.toLowerCase() === 'svg') {
      const clone = el.cloneNode(true);
      clone.removeAttribute('width');
      clone.removeAttribute('height');
      inner.appendChild(clone);
    } else {
      return;
    }
    if (typeof d.showModal === 'function') d.showModal();
  }

  let zoomWired = false;
  function initImageZoom() {
    if (zoomWired) return;
    zoomWired = true;
    document.addEventListener('click', (e) => {
      // Never intercept option selection buttons in MCQs
      if (e.target.closest('.opt-btn')) return;

      const frame = e.target.closest('.chem-frame, .solution-diagram, .callout');
      if (!frame) return;

      const media = e.target.closest('.chem-img, .chem-svg')
        || (e.target.closest('.chem-frame') && frame.querySelector('.chem-img, .chem-svg'));
      if (!media) return;

      // Ignore tiny icons or dashboard trend SVG
      if (media.tagName.toLowerCase() === 'svg' && !media.classList.contains('chem-svg')) return;

      const caption = frame.querySelector('.chem-caption, .callout-label')?.textContent?.trim()
        || media.getAttribute('alt')
        || media.getAttribute('aria-label')
        || 'Chemical Figure';
      openImageZoom(media, caption);
    });
  }

  window.HubStorage = {
    DATA_KEY,
    NEON_SYNC_API,
    loadAll,
    saveAll,
    getChapterState,
    updateChapterState,
    recordTestResult,
    mergeStates,
    compareAttempts,
    initTheme,
    getThemePreference,
    applyThemePreference,
    toggleThemePreference,
    getAuth,
    updateSyncIndicators,
    syncWithNeon,
    pushToNeon,
    formatTime,
    showToast,
    starSvg,
    confirmDialog,
    wireSettingsDialog,
    openImageZoom,
    initImageZoom
  };
})();
