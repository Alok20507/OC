(function () {
  function fmtDelta(val, unit = '', invertGood = false) {
    if (val === 0) return `<span class="delta-flat">0${unit}</span>`;
    const pos = val > 0;
    const good = invertGood ? !pos : pos;
    return `<span class="${good ? 'delta-pos' : 'delta-neg'}">${pos ? '+' : ''}${val}${unit}</span>`;
  }

  function renderResults(chapter, selectedAttempt, callbacks) {
    const container = document.getElementById('resultsView');
    if (!container) return;

    const st = HubStorage.getChapterState(chapter.id);
    const history = st.testHistory || [];
    const result = selectedAttempt || st.lastTestResult || history[0] || null;

    if (!result) {
      container.innerHTML = `
        <div class="intro-card" style="text-align:center;">
          <div class="eyebrow">Results</div>
          <h1>No attempts yet</h1>
          <p class="setting-desc" style="margin-block-end:1.5rem;">
            Take the ${chapter.mockQuestions.length}-question mock test to view your score, topic breakdown, timing, and attempt comparisons.
          </p>
          <button type="button" class="btn btn-primary btn-lg" id="noResStartBtn">Start Mock Test</button>
        </div>
      `;
      document.getElementById('noResStartBtn').addEventListener('click', callbacks.onRetakeFull);
      return;
    }

    const qById = {};
    chapter.mockQuestions.forEach((q) => { qById[q.id] = q; });

    const curPos = history.findIndex((h) => h.attemptId === result.attemptId);
    const prevAttempt = (curPos >= 0 && curPos + 1 < history.length)
      ? history.slice(curPos + 1).find((h) => h.isSubset === result.isSubset) || history[curPos + 1]
      : null;
    const comparison = prevAttempt ? HubStorage.compareAttempts(result, prevAttempt) : null;

    const wrongOrSkippedIds = result.details.filter((d) => d.status !== 'correct').map((d) => d.qId);
    const slowCount = result.details.filter((d) => d.timeSec > 60).length;

    const topicMap = {};
    result.details.forEach((d) => {
      const q = qById[d.qId];
      const t = (q && q.topic) || 'General';
      if (!topicMap[t]) topicMap[t] = { topic: t, correct: 0, total: 0 };
      topicMap[t].total += 1;
      if (d.status === 'correct') topicMap[t].correct += 1;
    });
    const topicStats = Object.values(topicMap)
      .map((x) => ({ ...x, pct: Math.round((x.correct / Math.max(1, x.total)) * 100) }))
      .sort((a, b) => a.pct - b.pct);

    const historySelect = history.length > 1 ? `
      <select class="field-input" id="attemptSelect" aria-label="Select past attempt" style="inline-size:auto;min-inline-size:220px;">
        ${history.map((h, i) => `
          <option value="${h.attemptId}" ${h.attemptId === result.attemptId ? 'selected' : ''}>
            #${history.length - i} · ${new Date(h.timestamp).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })} · ${h.isSubset ? 'Retry' : (h.wasShuffled ? 'Shuffled' : 'Full')} · ${h.totalScore}/${h.maxScore}
          </option>
        `).join('')}
      </select>
    ` : '';

    const compareHtml = comparison ? `
      <section class="panel-card">
        <div class="compare-head" style="margin-block-end:0.85rem;">
          <h3 style="margin:0;">Comparison vs Previous Attempt</h3>
          <span class="eyebrow">${prevAttempt.totalScore}/${prevAttempt.maxScore} → ${result.totalScore}/${result.maxScore}</span>
        </div>
        <div class="compare-metrics" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));">
          <div class="compare-tile"><strong>${fmtDelta(comparison.scoreDelta)}</strong><span>Score Delta</span></div>
          <div class="compare-tile"><strong>${fmtDelta(comparison.accDelta, '%')}</strong><span>Accuracy Delta</span></div>
          <div class="compare-tile"><strong>${fmtDelta(comparison.avgTimeDelta, 's', true)}</strong><span>Avg Time / Q</span></div>
          <div class="compare-tile"><strong class="delta-pos">${comparison.fixed.length}</strong><span>Fixed</span></div>
          <div class="compare-tile"><strong class="delta-neg">${comparison.regressed.length}</strong><span>Regressed</span></div>
          <div class="compare-tile"><strong>${comparison.stillWrong.length}</strong><span>Still Wrong</span></div>
        </div>
      </section>
    ` : '';

    container.innerHTML = `
      <header class="res-head">
        <div>
          <div class="eyebrow">${result.isSubset ? 'Retry Summary' : (result.wasShuffled ? 'Shuffled Attempt' : 'Performance Report')}</div>
          <h1>${chapter.title}</h1>
          <div class="res-sub">
            ${new Date(result.timestamp).toLocaleString()} · Marking +${chapter.markingScheme.correct} / ${chapter.markingScheme.incorrect}
          </div>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
          ${historySelect}
          ${wrongOrSkippedIds.length ? `<button type="button" class="btn btn-primary btn-sm" id="retryWrongBtn">Retry Wrong (${wrongOrSkippedIds.length})</button>` : ''}
          <button type="button" class="btn btn-sm" id="retakeShuffledBtn">Retest (Shuffled)</button>
          <button type="button" class="btn btn-sm" id="resBackRevBtn">Revision</button>
        </div>
      </header>

      <section class="score-strip">
        <div class="score-cell"><div class="val">${result.totalScore} / ${result.maxScore}</div><div class="lbl">Score (${result.percentage}%)</div></div>
        <div class="score-cell"><div class="val">${result.accuracy}%</div><div class="lbl">Accuracy</div></div>
        <div class="score-cell is-ok"><div class="val">${result.correct}</div><div class="lbl">Correct</div></div>
        <div class="score-cell is-bad"><div class="val">${result.incorrect}</div><div class="lbl">Incorrect</div></div>
        <div class="score-cell"><div class="val">${result.skipped}</div><div class="lbl">Skipped</div></div>
        <div class="score-cell"><div class="val">${HubStorage.formatTime(result.totalSeconds)}</div><div class="lbl">Avg ${result.avgSeconds}s / Q</div></div>
      </section>

      ${compareHtml}

      <section class="analytics-grid">
        <div class="panel-card" style="margin:0;">
          <h3>Outcome</h3>
          <div style="display:flex;align-items:center;gap:1.25rem;justify-content:center;flex-wrap:wrap;">
            ${buildDonutSVG(result)}
            <div style="display:flex;flex-direction:column;gap:0.45rem;font-size:0.84rem;font-variant-numeric:tabular-nums;">
              <div><span style="color:var(--ok);">●</span> Correct: <strong>${result.correct}</strong></div>
              <div><span style="color:var(--bad);">●</span> Incorrect: <strong>${result.incorrect}</strong></div>
              <div><span class="muted">●</span> Skipped: <strong>${result.skipped}</strong></div>
              <div class="muted" style="font-size:0.78rem;margin-block-start:0.25rem;">Slow (&gt;60s): ${slowCount}</div>
            </div>
          </div>
        </div>
        <div class="panel-card" style="margin:0;">
          <h3>Time per Question (seconds)</h3>
          ${buildTimeBarChartSVG(result.details)}
        </div>
      </section>

      <section class="panel-card">
        <h3>Topic Breakdown</h3>
        <div class="topic-bars">
          ${topicStats.map((t) => `
            <div class="topic-row">
              <span class="topic-row-name" title="${t.topic}">${t.topic}</span>
              <div class="progress-track"><div class="progress-fill" style="inline-size:${t.pct}%"></div></div>
              <span class="topic-row-val">${t.correct}/${t.total} (${t.pct}%)</span>
            </div>
          `).join('')}
        </div>
      </section>

      <section>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-block-end:1rem;">
          <h3 style="font-size:1.1rem;font-weight:600;">Solution Review <span class="muted" style="font-size:0.82rem;font-weight:400;">(canonical option numbering)</span></h3>
          <div class="filter-bar" id="reviewFilterBar">
            <button type="button" class="filter-pill active" data-filter="all">All (${result.totalQuestions})</button>
            <button type="button" class="filter-pill" data-filter="incorrect">Incorrect (${result.incorrect})</button>
            <button type="button" class="filter-pill" data-filter="skipped">Skipped (${result.skipped})</button>
            <button type="button" class="filter-pill" data-filter="correct">Correct (${result.correct})</button>
            <button type="button" class="filter-pill" data-filter="slow">Slow &gt;60s (${slowCount})</button>
          </div>
        </div>
        <div id="reviewList"></div>
      </section>
    `;

    const sel = document.getElementById('attemptSelect');
    if (sel) {
      sel.addEventListener('change', () => {
        renderResults(chapter, history.find((h) => h.attemptId === sel.value), callbacks);
      });
    }

    document.getElementById('retakeShuffledBtn').addEventListener('click', callbacks.onRetakeFull);
    document.getElementById('resBackRevBtn').addEventListener('click', callbacks.onBackToRevision);
    const retryBtn = document.getElementById('retryWrongBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        callbacks.onRetrySubset(wrongOrSkippedIds.map((id) => qById[id]).filter(Boolean));
      });
    }

    function renderFiltered(filter) {
      const list = document.getElementById('reviewList');
      const curSt = HubStorage.getChapterState(chapter.id);
      const mockBms = new Set(curSt.mockBookmarks || []);
      const items = result.details.filter((d) => {
        if (filter === 'all') return true;
        if (filter === 'slow') return d.timeSec > 60;
        return d.status === filter;
      });
      if (!items.length) {
        list.innerHTML = `<div class="empty-row">No questions match this filter.</div>`;
        return;
      }

      list.innerHTML = items.map((d) => {
        const q = qById[d.qId];
        if (!q) return '';
        // Always compare using ORIGINAL option index so shuffled attempts never mismatch explanations!
        const origChosen = d.origChosenIdx !== undefined ? d.origChosenIdx : d.chosen;
        const cardCls = d.status === 'correct' ? 'r-correct' : (d.status === 'incorrect' ? 'r-wrong' : 'r-skipped');
        const badge = d.status === 'correct'
          ? `<span class="pill pill-ok">✓ Correct (+${d.marks})</span>`
          : (d.status === 'incorrect'
              ? `<span class="pill pill-bad">✗ Incorrect (${d.marks})</span>`
              : `<span class="pill">Skipped (0)</span>`);
        const paceCls = d.timeSec <= 60 ? 'pace-green' : (d.timeSec <= 90 ? 'pace-amber' : 'pace-red');
        const hasImages = q.options.some((o) => o.img);
        const isBm = mockBms.has(q.id);

        let mediaHtml = '';
        if (q.img) mediaHtml = `<div class="q-media"><div class="chem-frame is-zoomable" title="Click to enlarge"><img class="chem-img" src="${q.img}" alt="Q${q.id}" /><span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span></div></div>`;
        else if (q.imgs && q.imgs.length) {
          mediaHtml = `<div class="img-gallery pair">${q.imgs.map((im) => `
            <figure class="chem-frame is-zoomable" title="Click to enlarge">
              <img class="chem-img" src="${im.src}" alt="${im.caption || ''}" />
              ${im.caption ? `<figcaption class="chem-caption">${im.caption}</figcaption>` : ''}
              <span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span>
            </figure>
          `).join('')}</div>`;
        }

        const optsHtml = q.options.map((opt, idx) => {
          let cls = '';
          if (idx === q.answer) cls = 'correct';
          else if (idx === origChosen) cls = 'wrong';
          return `
            <div class="opt-btn is-static ${cls}">
              <span class="opt-key">${idx + 1}</span>
              <span class="opt-body">
                ${opt.img ? `<span class="opt-img-wrap"><img class="chem-img" src="${opt.img}" alt="Option ${idx + 1}" /></span>` : ''}
                ${opt.text ? `<span>${opt.text}</span>` : ''}
              </span>
            </div>
          `;
        }).join('');

        return `
          <div class="q-card ${cardCls}">
            <div class="q-top">
              <div class="q-top-left">
                <span class="q-num-badge">Q${q.id}</span>
                <span class="pill">${q.topic || q.type || 'Question'}</span>
                ${badge}
              </div>
              <div style="display:flex;align-items:center;gap:0.45rem;">
                <span class="timer-pill ${paceCls}" style="padding:0.2rem 0.62rem;font-size:0.76rem;">${HubStorage.formatTime(d.timeSec)}</span>
                <button type="button" class="star-btn mock-bm-btn" data-qid="${q.id}" aria-label="${isBm ? 'Remove bookmark' : 'Star question'}" aria-pressed="${isBm}">
                  ${HubStorage.starSvg(isBm)}
                </button>
              </div>
            </div>
            <div class="q-stem">${q.question}</div>
            ${mediaHtml}
            <div class="options-grid ${hasImages ? 'has-images' : ''}">${optsHtml}</div>
            <div class="solution-box open">
              <div class="solution-head">
                <span class="pill pill-solid">Answer (${q.answer + 1})</span>
                <span class="muted" style="font-size:0.78rem;">
                  ${origChosen !== null ? `Your choice: (${origChosen + 1})` : 'Not attempted'}
                </span>
              </div>
              <div>${q.explanation}</div>
            </div>
          </div>
        `;
      }).join('');

      list.querySelectorAll('.mock-bm-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qId = Number(btn.dataset.qid);
          const updated = HubStorage.updateChapterState(chapter.id, (s) => {
            const i = s.mockBookmarks.indexOf(qId);
            if (i >= 0) s.mockBookmarks.splice(i, 1);
            else s.mockBookmarks.push(qId);
          });
          const nowBm = updated.mockBookmarks.includes(qId);
          btn.setAttribute('aria-pressed', String(nowBm));
          btn.setAttribute('aria-label', nowBm ? 'Remove bookmark' : 'Star question');
          btn.innerHTML = HubStorage.starSvg(nowBm);
        });
      });
    }

    container.querySelectorAll('#reviewFilterBar .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('#reviewFilterBar .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderFiltered(btn.dataset.filter);
      });
    });

    renderFiltered('all');
  }

  function buildDonutSVG(r) {
    const total = Math.max(1, r.totalQuestions);
    const radius = 50;
    const circ = 2 * Math.PI * radius;
    const cLen = (r.correct / total) * circ;
    const wLen = (r.incorrect / total) * circ;
    const sLen = (r.skipped / total) * circ;
    return `
      <svg width="132" height="132" viewBox="0 0 132 132" role="img" aria-label="Accuracy ${r.accuracy} percent">
        <circle cx="66" cy="66" r="${radius}" fill="none" stroke="var(--surface-3)" stroke-width="14" />
        <circle cx="66" cy="66" r="${radius}" fill="none" stroke="var(--ok)" stroke-width="14" stroke-dasharray="${cLen} ${circ}" transform="rotate(-90 66 66)" />
        <circle cx="66" cy="66" r="${radius}" fill="none" stroke="var(--bad)" stroke-width="14" stroke-dasharray="${wLen} ${circ}" stroke-dashoffset="${-cLen}" transform="rotate(-90 66 66)" />
        <circle cx="66" cy="66" r="${radius}" fill="none" stroke="var(--line)" stroke-width="14" stroke-dasharray="${sLen} ${circ}" stroke-dashoffset="${-(cLen + wLen)}" transform="rotate(-90 66 66)" />
        <text x="66" y="62" text-anchor="middle" fill="var(--ink)" font-size="21" font-weight="700" font-family="var(--font-display)">${r.accuracy}%</text>
        <text x="66" y="79" text-anchor="middle" fill="var(--ink-3)" font-size="10.5" font-weight="500" font-family="var(--font)">Accuracy</text>
      </svg>
    `;
  }

  function buildTimeBarChartSVG(details) {
    const maxSec = Math.max(60, ...details.map((d) => d.timeSec || 0));
    const n = details.length;
    const barW = Math.max(7, Math.floor(640 / Math.max(1, n)) - 3);
    const gap = 3;
    const w = Math.max(340, n * (barW + gap) + 50);
    const h = 150;
    const plotH = 110;
    const topPad = 14;
    const y60 = topPad + plotH - (60 / maxSec) * plotH;
    const show60Lbl = Math.abs(y60 - topPad) > 14 && Math.abs(y60 - (topPad + plotH)) > 14;

    const bars = details.map((d, i) => {
      const sec = d.timeSec || 0;
      const bh = Math.max(2, (sec / maxSec) * plotH);
      const x = 40 + i * (barW + gap);
      const y = topPad + plotH - bh;
      const fill = d.status === 'correct' ? 'var(--ok)' : (d.status === 'incorrect' ? 'var(--bad)' : 'var(--line)');
      const lbl = (i === 0 || (i + 1) % 5 === 0 || i === n - 1)
        ? `<text x="${x + barW / 2}" y="${h - 4}" text-anchor="middle" font-size="9" font-family="var(--mono)" fill="var(--ink-3)">${d.qId}</text>`
        : '';
      return `<g><rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="3" fill="${fill}"><title>Q${d.qId}: ${sec}s (${d.status})</title></rect>${lbl}</g>`;
    }).join('');

    return `
      <div class="table-scroll">
        <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;max-inline-size:100%;">
          <line x1="36" y1="${y60}" x2="${w - 6}" y2="${y60}" stroke="var(--ink-3)" stroke-dasharray="3 3" stroke-width="1" opacity="0.55" />
          ${show60Lbl ? `<text x="31" y="${y60 + 3}" text-anchor="end" font-size="9" font-family="var(--mono)" fill="var(--ink-3)">60s</text>` : ''}
          <line x1="36" y1="${topPad + plotH}" x2="${w - 6}" y2="${topPad + plotH}" stroke="var(--line)" stroke-width="1" />
          <text x="31" y="${topPad + 5}" text-anchor="end" font-size="9" font-family="var(--mono)" fill="var(--ink-3)">${maxSec}s</text>
          <text x="31" y="${topPad + plotH}" text-anchor="end" font-size="9" font-family="var(--mono)" fill="var(--ink-3)">0s</text>
          ${bars}
        </svg>
      </div>
    `;
  }

  window.AnalyticsModule = { renderResults };
})();
