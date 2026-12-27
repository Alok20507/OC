(function () {
  document.addEventListener('DOMContentLoaded', () => {
    HubStorage.initTheme();
    HubStorage.wireSettingsDialog(() => renderDashboard());
    renderDashboard();
  });

  const STAR_ICO = `<svg class="ico" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9z"/></svg>`;
  const HISTORY_ICO = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>`;

  function fmtDelta(val, unit = '', invertGood = false) {
    if (val === 0) return `<span class="delta-flat">0${unit}</span>`;
    const pos = val > 0;
    const good = invertGood ? !pos : pos;
    return `<span class="${good ? 'delta-pos' : 'delta-neg'}">${pos ? '+' : ''}${val}${unit}</span>`;
  }

  function buildTrendSVG(attempts) {
    // Oldest -> newest
    const pts = attempts.slice().reverse();
    const w = 380, h = 128, padL = 36, padR = 16, padT = 16, padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const baseLineY = padT + plotH;

    const coords = pts.map((a, i) => {
      const x = pts.length === 1 ? padL + plotW / 2 : padL + (i / (pts.length - 1)) * plotW;
      const y = padT + plotH - (Math.max(0, Math.min(100, a.accuracy)) / 100) * plotH;
      return { x, y, a, label: `#${i + 1}` };
    });

    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const areaPath = coords.length > 1
      ? `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${baseLineY} L${coords[0].x.toFixed(1)},${baseLineY} Z`
      : '';

    return `
      <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Accuracy trend across attempts" style="display:block;inline-size:100%;">
        <defs>
          <linearGradient id="ocTrendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22" />
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}" stroke="var(--line-2)" stroke-width="1" />
        <line x1="${padL}" y1="${padT + plotH / 2}" x2="${w - padR}" y2="${padT + plotH / 2}" stroke="var(--line-2)" stroke-dasharray="3 3" stroke-width="1" />
        <line x1="${padL}" y1="${baseLineY}" x2="${w - padR}" y2="${baseLineY}" stroke="var(--line)" stroke-width="1" />
        <text x="${padL - 7}" y="${padT + 3}" text-anchor="end" font-size="10" font-family="var(--font)" fill="var(--ink-3)">100%</text>
        <text x="${padL - 7}" y="${padT + plotH / 2 + 3}" text-anchor="end" font-size="10" font-family="var(--font)" fill="var(--ink-3)">50%</text>
        <text x="${padL - 7}" y="${baseLineY + 3}" text-anchor="end" font-size="10" font-family="var(--font)" fill="var(--ink-3)">0%</text>
        ${areaPath ? `<path d="${areaPath}" fill="url(#ocTrendFill)" />` : ''}
        ${coords.length > 1 ? `<path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />` : ''}
        ${coords.map((c) => `
          <g>
            <circle cx="${c.x}" cy="${c.y}" r="6" fill="var(--accent)" opacity="0.16" />
            <circle cx="${c.x}" cy="${c.y}" r="3.6" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.6">
              <title>${c.label}: ${c.a.totalScore}/${c.a.maxScore} (${c.a.accuracy}%)</title>
            </circle>
            <text x="${c.x}" y="${h - 7}" text-anchor="middle" font-size="10" font-family="var(--mono)" fill="var(--ink-3)">${c.label}</text>
          </g>
        `).join('')}
      </svg>
    `;
  }

  function shortChapterName(title) {
    return title.replace(/\s*\([^)]*\)\s*/g, '').trim();
  }

  function renderDashboard() {
    const chapters = window.ORGANIC_HUB_CHAPTERS || [];
    const grid = document.getElementById('chaptersGrid');
    const historyBody = document.getElementById('historyBody');
    const quickActions = document.getElementById('quickActions');
    const compSec = document.getElementById('comparisonSection');
    if (!grid) return;

    let revDoneAll = 0, revTotalAll = 0, cqDoneAll = 0, cqTotalAll = 0;
    let attemptsTotal = 0;
    let historyRows = [];
    let bestScoreVal = null;
    let bestScoreMax = null;
    let bestScoreSub = 'No attempts yet';

    grid.innerHTML = '';

    chapters.forEach((ch) => {
      const st = HubStorage.getChapterState(ch.id);
      const secDone = (st.completedSections || []).length;
      const cqDone = Object.keys(st.cqAttempts || {}).length;
      const bmCount = (st.bookmarks || []).length;
      const revPct = Math.round((secDone / Math.max(1, ch.stats.topics)) * 100);
      const hasWrong = st.lastTestResult && st.lastTestResult.details.some((d) => d.status !== 'correct');
      const hasAttempt = (st.testHistory || []).length > 0;
      const allRevised = secDone >= ch.stats.topics;

      revDoneAll += secDone;
      revTotalAll += ch.stats.topics;
      cqDoneAll += cqDone;
      cqTotalAll += ch.stats.conceptQuestions;
      attemptsTotal += (st.testHistory || []).length;

      if (st.bestScore !== null) {
        const curBestPct = ch.stats.maxMarks ? st.bestScore / ch.stats.maxMarks : 0;
        const prevBestPct = bestScoreVal === null ? -1 : bestScoreVal / Math.max(1, bestScoreMax);
        if (curBestPct >= prevBestPct) {
          bestScoreVal = st.bestScore;
          bestScoreMax = ch.stats.maxMarks;
          bestScoreSub = `${shortChapterName(ch.title)} · ${st.bestAccuracy ?? 0}% accuracy`;
        }
      }

      const hist = st.testHistory || [];
      hist.forEach((att, idx) => {
        const prev = hist.slice(idx + 1).find((h) => h.isSubset === att.isSubset) || null;
        historyRows.push({
          chapter: ch,
          attempt: att,
          attemptNum: hist.length - idx,
          delta: prev ? att.totalScore - prev.totalScore : null
        });
      });

      const hasBestScore = st.bestScore !== null;
      const hasBestAcc = st.bestAccuracy !== null;
      const bestScoreTxt = hasBestScore ? `${st.bestScore}/${ch.stats.maxMarks}` : '—';
      const bestAccTxt = hasBestAcc ? `${st.bestAccuracy}%` : '—';
      const revBtnLabel = secDone === 0 ? 'Start Revision' : (allRevised ? 'Revise Again' : 'Continue Revision');

      const auxButtons = [
        ch.stats.selfAssessment ? `<a class="btn btn-sm btn-subtle" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=self-assessment">${ch.stats.selfAssessment} Fill-Box</a>` : '',
        hasWrong ? `<a class="btn btn-sm btn-subtle" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=test&retry=wrong">Retry Wrong</a>` : '',
        bmCount ? `<a class="btn btn-sm btn-subtle" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=revision&filter=saved">${STAR_ICO} Saved (${bmCount})</a>` : '',
        st.lastTestResult ? `<a class="btn btn-sm btn-subtle" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=results">Analytics</a>` : '',
        secDone > 0 ? `<button type="button" class="btn btn-sm btn-ghost" data-reset-rev="${ch.id}">Reset</button>` : ''
      ].filter(Boolean).join('');

      const card = document.createElement('article');
      card.className = 'chapter-card';
      card.dataset.ch = ch.id;
      card.innerHTML = `
        <div class="ch-top">
          <div class="ch-meta-row">
            <span class="ch-num-wrap">
              <span class="ch-dot" aria-hidden="true"></span>
              <span class="eyebrow">Chapter ${ch.number}</span>
            </span>
            <span class="pill ${allRevised ? 'pill-ok' : ''}">${allRevised ? 'Completed' : `${secDone} / ${ch.stats.topics} parts`}</span>
          </div>
          <h3 class="ch-title">${ch.title}</h3>
          <div class="ch-sub">${ch.stats.topics} concepts · ${ch.stats.conceptQuestions} checks${ch.stats.selfAssessment ? ` · ${ch.stats.selfAssessment} fill-box` : ''} · ${ch.stats.mockQuestions} mock Qs</div>
        </div>
        <p class="ch-desc">${ch.description}</p>
        <div class="ch-bottom">
          <div class="progress-wrap">
            <div class="progress-meta">
              <span>Revision Progress</span>
              <strong>${revPct}% · ${cqDone}/${ch.stats.conceptQuestions} checks</strong>
            </div>
            <div class="progress-track"><div class="progress-fill" style="inline-size:${revPct}%"></div></div>
          </div>
          <div class="ch-stats-row">
            <div class="ch-stat"><strong class="${hasBestScore ? '' : 'is-empty'}">${bestScoreTxt}</strong><span>Best Score</span></div>
            <div class="ch-stat"><strong class="${hasBestAcc ? '' : 'is-empty'}">${bestAccTxt}</strong><span>Accuracy</span></div>
            <div class="ch-stat"><strong class="${bmCount ? '' : 'is-empty'}">${bmCount}</strong><span>Starred</span></div>
          </div>
          <div class="ch-actions">
            <a class="btn btn-primary" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=revision">${revBtnLabel}</a>
            <a class="btn" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=test${hasAttempt ? '&shuffle=1' : ''}">${hasAttempt ? 'Retest' : `${ch.stats.mockQuestions}Q Test`}</a>
          </div>
          ${auxButtons ? `<div class="ch-aux-actions">${auxButtons}</div>` : ''}
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('[data-reset-rev]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const chId = btn.dataset.resetRev;
        const ok = await HubStorage.confirmDialog({
          title: 'Reset revision progress?',
          message: 'Your mock scores, starred questions, and test history stay saved. Only concept checkmarks and reading position reset to Part 1.',
          confirmLabel: 'Reset Progress'
        });
        if (!ok) return;
        HubStorage.updateChapterState(chId, (s) => {
          s.completedSections = [];
          s.lastSectionIndex = 0;
        });
        HubStorage.showToast('Revision reset to Part 1');
        renderDashboard();
      });
    });

    // Comparison & Trend Card (shows latest attempted chapter across all chapters)
    const latestAttemptCh = chapters
      .map((ch) => ({ ch, hist: (HubStorage.getChapterState(ch.id).testHistory || []) }))
      .filter((x) => x.hist.length > 0)
      .sort((a, b) => (b.hist[0].timestamp || '').localeCompare(a.hist[0].timestamp || ''))[0];
    if (compSec) {
      if (!latestAttemptCh) {
        compSec.classList.add('hidden');
      } else {
        const ch = latestAttemptCh.ch;
        const hist = latestAttemptCh.hist;
        compSec.classList.remove('hidden');
        const latest = hist[0];
        const prev = hist.slice(1).find((h) => h.isSubset === latest.isSubset) || hist[1] || null;
        const cmp = prev ? HubStorage.compareAttempts(latest, prev) : null;
        compSec.innerHTML = `
          <div class="compare-panel">
            <div class="compare-head">
              <div>
                <div class="eyebrow">${ch.title} · Progress</div>
                <h2>${cmp ? 'Latest vs Previous Attempt' : 'Attempt #1 Recorded — Take a Shuffled Retest to Compare'}</h2>
              </div>
              <a class="btn btn-sm btn-primary" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=test&shuffle=1">Retest (Shuffled)</a>
            </div>
            <div class="compare-layout">
              <div class="compare-metrics">
                ${cmp ? `
                  <div class="compare-tile"><strong>${fmtDelta(cmp.scoreDelta)}</strong><span>Score Δ (${prev.totalScore} → ${latest.totalScore})</span></div>
                  <div class="compare-tile"><strong>${fmtDelta(cmp.accDelta, '%')}</strong><span>Accuracy Δ</span></div>
                  <div class="compare-tile"><strong>${fmtDelta(cmp.avgTimeDelta, 's', true)}</strong><span>Avg Time / Q</span></div>
                  <div class="compare-tile"><strong class="delta-pos">${cmp.fixed.length}</strong><span>Fixed</span></div>
                  <div class="compare-tile"><strong class="delta-neg">${cmp.regressed.length}</strong><span>Regressed</span></div>
                  <div class="compare-tile"><strong>${cmp.stillWrong.length}</strong><span>Still Wrong</span></div>
                ` : `
                  <div class="compare-tile"><strong>${latest.totalScore}/${latest.maxScore}</strong><span>First Score</span></div>
                  <div class="compare-tile"><strong>${latest.accuracy}%</strong><span>Accuracy</span></div>
                  <div class="compare-tile"><strong>${HubStorage.formatTime(latest.totalSeconds)}</strong><span>Time Taken</span></div>
                `}
              </div>
              <div class="trend-box">
                <div class="eyebrow" style="margin-block-end:0.35rem;">Accuracy Trend</div>
                ${buildTrendSVG(hist)}
              </div>
            </div>
          </div>
        `;
      }
    }

    const totalRevPct = Math.round((revDoneAll / Math.max(1, revTotalAll)) * 100);
    document.getElementById('statRevised').innerHTML = `${revDoneAll} <span class="kpi-denom">/ ${revTotalAll}</span>`;
    document.getElementById('statRevisedSub').textContent = `${totalRevPct}% complete across chapters`;
    document.getElementById('statCQs').innerHTML = `${cqDoneAll} <span class="kpi-denom">/ ${cqTotalAll}</span>`;
    document.getElementById('statCQsSub').textContent = `${Math.round((cqDoneAll / Math.max(1, cqTotalAll)) * 100)}% practiced inline`;

    const bestScoreEl = document.getElementById('statBestScore');
    if (bestScoreVal === null) {
      bestScoreEl.textContent = '—';
      bestScoreEl.classList.add('is-empty');
    } else {
      bestScoreEl.innerHTML = `${bestScoreVal} <span class="kpi-denom">/ ${bestScoreMax}</span>`;
      bestScoreEl.classList.remove('is-empty');
    }
    document.getElementById('statBestScoreSub').textContent = bestScoreSub;
    document.getElementById('statAttempts').textContent = String(attemptsTotal);
    document.getElementById('statAttemptsSub').textContent = attemptsTotal === 1 ? '1 recorded attempt' : (attemptsTotal > 1 ? `${attemptsTotal} recorded attempts` : 'Full mocks & retries');
    document.getElementById('chaptersCountLbl').textContent = `${chapters.length} ${chapters.length === 1 ? 'chapter' : 'chapters'} available`;

    const continueCh = chapters.find((c) => {
      const cs = HubStorage.getChapterState(c.id);
      return (cs.completedSections || []).length < c.stats.topics;
    }) || chapters[0];
    if (quickActions && continueCh) {
      const ch = continueCh;
      const st = HubStorage.getChapterState(ch.id);
      const secDone = (st.completedSections || []).length;
      const hasAttempt = (st.testHistory || []).length > 0;
      quickActions.innerHTML = `
        <a class="btn btn-primary" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=revision">${secDone === 0 ? `Begin Ch ${ch.number}` : `Resume Ch ${ch.number}`}</a>
        <a class="btn" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=test${hasAttempt ? '&shuffle=1' : ''}">${hasAttempt ? 'Retest (Shuffled)' : `${ch.stats.mockQuestions}Q Mock Test`}</a>
      `;
    }

    historyRows.sort((a, b) => (b.attempt.timestamp || '').localeCompare(a.attempt.timestamp || ''));
    if (!historyRows.length) {
      historyBody.innerHTML = `
        <div class="empty-row">
          <div class="empty-icon">${HISTORY_ICO}</div>
          <strong>No mock tests completed yet</strong>
          <span>Complete your first test to unlock shuffled retests, accuracy trends, and side-by-side comparisons.</span>
        </div>
      `;
    } else {
      historyBody.innerHTML = `
        <table class="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Chapter</th>
              <th>Mode</th>
              <th>Date</th>
              <th>Score</th>
              <th>Δ Prev</th>
              <th>Accuracy</th>
              <th>Time</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${historyRows.slice(0, 20).map(({ chapter, attempt, attemptNum, delta }) => `
              <tr>
                <td class="muted">${attemptNum}</td>
                <td><strong>${chapter.title}</strong></td>
                <td><span class="pill">${attempt.isSubset ? 'Retry' : (attempt.wasShuffled ? 'Shuffled' : 'Original')}</span></td>
                <td class="muted">${new Date(attempt.timestamp).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                <td><strong>${attempt.totalScore}</strong> <span class="muted">/ ${attempt.maxScore}</span></td>
                <td>${delta !== null ? fmtDelta(delta) : '<span class="muted">—</span>'}</td>
                <td>${attempt.accuracy}%</td>
                <td>${HubStorage.formatTime(attempt.totalSeconds)}</td>
                <td style="text-align:end;">
                  <a class="btn btn-sm" href="chapter.html?ch=${encodeURIComponent(chapter.id)}&mode=results&attempt=${encodeURIComponent(attempt.attemptId || '')}">Review</a>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }
  }
})();
