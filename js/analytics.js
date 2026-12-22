(function () {
  function renderResults(chapter, result, callbacks) {
    const container = document.getElementById('resultsView');
    if (!container) return;

    if (!result) {
      container.innerHTML = `
        <div class="test-intro-card" style="text-align:center;">
          <h2>No Test Attempt Recorded Yet</h2>
          <p style="color:var(--text-muted);">Take the ${chapter.mockQuestions.length}-Question JEE Mock Test to see your score, accuracy, per-question timing charts, and full solution review.</p>
          <button class="btn btn-green btn-lg" id="noResStartBtn">🚀 Start 50-Question JEE Test</button>
        </div>
      `;
      document.getElementById('noResStartBtn').addEventListener('click', callbacks.onRetakeFull);
      return;
    }

    const qById = {};
    chapter.mockQuestions.forEach(q => { qById[q.id] = q; });

    const wrongOrSkippedIds = result.details
      .filter(d => d.status !== 'correct')
      .map(d => d.qId);

    const slowCount = result.details.filter(d => d.timeSec > 60).length;

    container.innerHTML = `
      <div class="analytics-hero">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;">
          <div>
            <span class="ch-num">${result.isSubset ? 'TARGETED RETRY SUMMARY' : 'JEE MOCK TEST OVERVIEW'}</span>
            <h2 style="margin:0.4rem 0 0.2rem;font-size:1.5rem;">${chapter.title} — Performance Report</h2>
            <div style="font-size:0.84rem;color:var(--text-light);">
              Completed on ${new Date(result.timestamp).toLocaleString()} &bull; Marking: +${chapter.markingScheme.correct} / ${chapter.markingScheme.incorrect}
            </div>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${wrongOrSkippedIds.length ? `<button class="btn btn-purple" id="retryWrongBtn">🎯 Retry Wrong &amp; Skipped (${wrongOrSkippedIds.length})</button>` : ''}
            <button class="btn btn-primary" id="retakeFullBtn">↻ Retake Full Test</button>
            <button class="btn" id="resBackRevBtn">📖 Back to Revision</button>
          </div>
        </div>

        <div class="score-banner">
          <div class="metric-box m-primary">
            <div class="big">${result.totalScore} / ${result.maxScore}</div>
            <div class="sub">Total Score (${result.percentage}%)</div>
          </div>
          <div class="metric-box">
            <div class="big">${result.accuracy}%</div>
            <div class="sub">Accuracy (${result.correct}/${result.attempted} attempted)</div>
          </div>
          <div class="metric-box m-green">
            <div class="big">${result.correct}</div>
            <div class="sub">Correct (+${result.correct * chapter.markingScheme.correct} marks)</div>
          </div>
          <div class="metric-box m-red">
            <div class="big">${result.incorrect}</div>
            <div class="sub">Incorrect (${result.incorrect * chapter.markingScheme.incorrect} marks)</div>
          </div>
          <div class="metric-box">
            <div class="big">${result.skipped}</div>
            <div class="sub">Skipped (0 marks)</div>
          </div>
          <div class="metric-box">
            <div class="big">${HubStorage.formatTime(result.totalSeconds)}</div>
            <div class="sub">Total Time (Avg ${result.avgSeconds}s / Q)</div>
          </div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="chart-card">
          <h3>Question Outcome Breakdown</h3>
          <div style="display:flex;align-items:center;justify-content:center;gap:1.25rem;flex-wrap:wrap;">
            ${buildDonutSVG(result)}
            <div style="display:flex;flex-direction:column;gap:0.45rem;font-size:0.86rem;">
              <div><span style="color:var(--green);font-weight:800;">●</span> Correct: <strong>${result.correct}</strong></div>
              <div><span style="color:var(--red);font-weight:800;">●</span> Incorrect: <strong>${result.incorrect}</strong></div>
              <div><span style="color:#94a3b8;font-weight:800;">●</span> Skipped: <strong>${result.skipped}</strong></div>
              <div style="margin-top:0.3rem;font-size:0.78rem;color:var(--text-light);">Slow Qs (&gt;60s): <strong>${slowCount}</strong></div>
            </div>
          </div>
        </div>

        <div class="chart-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
            <h3 style="margin:0;">Time Spent Per Question (Seconds)</h3>
            <span style="font-size:0.76rem;color:var(--text-light);">
              <span style="color:var(--green);">■</span> Correct &nbsp;
              <span style="color:var(--red);">■</span> Wrong &nbsp;
              <span style="color:#94a3b8;">■</span> Skipped
            </span>
          </div>
          ${buildTimeBarChartSVG(result.details)}
        </div>
      </div>

      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.35rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">
          <h3 style="margin:0;font-size:1.1rem;">Detailed Question-by-Question Solution Review</h3>
          <div class="filter-bar" style="margin:0;" id="reviewFilterBar">
            <button class="filter-pill active" data-filter="all">All (${result.totalQuestions})</button>
            <button class="filter-pill" data-filter="incorrect">Incorrect (${result.incorrect})</button>
            <button class="filter-pill" data-filter="skipped">Skipped (${result.skipped})</button>
            <button class="filter-pill" data-filter="correct">Correct (${result.correct})</button>
            <button class="filter-pill" data-filter="slow">Slow &gt;60s (${slowCount})</button>
          </div>
        </div>
        <div id="reviewList"></div>
      </div>
    `;

    // Wire buttons
    document.getElementById('retakeFullBtn').addEventListener('click', callbacks.onRetakeFull);
    document.getElementById('resBackRevBtn').addEventListener('click', callbacks.onBackToRevision);
    const retryBtn = document.getElementById('retryWrongBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        const subset = wrongOrSkippedIds.map(id => qById[id]).filter(Boolean);
        callbacks.onRetrySubset(subset);
      });
    }

    // Filter tabs
    const renderFiltered = (filter) => {
      const list = document.getElementById('reviewList');
      const items = result.details.filter(d => {
        if (filter === 'all') return true;
        if (filter === 'slow') return d.timeSec > 60;
        return d.status === filter;
      });

      if (!items.length) {
        list.innerHTML = `<p style="text-align:center;color:var(--text-light);padding:1.5rem 0;">No questions match this filter.</p>`;
        return;
      }

      list.innerHTML = items.map(d => {
        const q = qById[d.qId];
        if (!q) return '';
        const cardCls = d.status === 'correct' ? 'r-correct' : (d.status === 'incorrect' ? 'r-wrong' : 'r-skipped');
        const badgeHtml = d.status === 'correct'
          ? `<span class="status-badge ok">✓ Correct (+${d.marks})</span>`
          : (d.status === 'incorrect'
              ? `<span class="status-badge bad">✗ Incorrect (${d.marks})</span>`
              : `<span class="status-badge skip">Skipped (0)</span>`);
        const paceCls = d.timeSec <= 60 ? 'pace-green' : (d.timeSec <= 90 ? 'pace-amber' : 'pace-red');

        let imgsHtml = '';
        if (q.img) imgsHtml = `<div class="chem-img-wrap" style="margin:0.6rem 0;"><img src="${q.img}" alt="Q${q.id}"></div>`;
        else if (q.imgs) imgsHtml = `<div class="img-gallery">${q.imgs.map(im => `<div class="chem-img-wrap"><img src="${im.src}" alt="${im.caption||''}">${im.caption?`<div class="chem-img-caption">${im.caption}</div>`:''}</div>`).join('')}</div>`;

        const optsHtml = q.options.map((opt, idx) => {
          let cls = '';
          if (idx === q.answer) cls = 'correct';
          else if (idx === d.chosen && d.chosen !== q.answer) cls = 'wrong';
          return `
            <div class="opt-btn ${cls}" style="cursor:default;">
              <span class="opt-letter">${idx + 1}</span>
              <span class="opt-content">
                ${opt.img ? `<div class="chem-img-wrap"><img src="${opt.img}" alt="Opt ${idx+1}"></div>` : ''}
                ${opt.text ? `<span>${opt.text}</span>` : ''}
              </span>
            </div>
          `;
        }).join('');

        return `
          <div class="review-card ${cardCls}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.55rem;">
              <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <strong>Q${q.id}</strong>
                <span class="tag tag-type">${q.type || 'Single Choice'}</span>
                ${badgeHtml}
              </div>
              <span class="timer-pill ${paceCls}" style="padding:0.2rem 0.6rem;font-size:0.78rem;">⏱ ${HubStorage.formatTime(d.timeSec)}</span>
            </div>
            <div style="font-weight:600;margin-bottom:0.5rem;">${q.question}</div>
            ${imgsHtml}
            <div class="options-grid">${optsHtml}</div>
            <div style="margin-top:0.65rem;padding:0.7rem 0.9rem;background:var(--surface-alt);border-radius:8px;font-size:0.88rem;border:1px solid var(--border);">
              <strong style="color:var(--green);">Official Answer: Option (${q.answer + 1})</strong>
              ${d.chosen !== null ? ` &bull; Your Choice: <strong>Option (${d.chosen + 1})</strong>` : ' &bull; Your Choice: <em>Not Attempted</em>'}
              <div style="margin-top:0.3rem;color:var(--text-muted);">${q.explanation}</div>
            </div>
          </div>
        `;
      }).join('');
    };

    document.querySelectorAll('#reviewFilterBar .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#reviewFilterBar .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderFiltered(btn.dataset.filter);
      });
    });

    renderFiltered('all');
  }

  function buildDonutSVG(r) {
    const total = Math.max(1, r.totalQuestions);
    const radius = 52;
    const circ = 2 * Math.PI * radius;
    const cLen = (r.correct / total) * circ;
    const wLen = (r.incorrect / total) * circ;
    const sLen = (r.skipped / total) * circ;

    return `
      <svg width="142" height="142" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="${radius}" fill="none" stroke="var(--border)" stroke-width="18" />
        <circle cx="70" cy="70" r="${radius}" fill="none" stroke="#16a34a" stroke-width="18"
          stroke-dasharray="${cLen} ${circ}" transform="rotate(-90 70 70)" />
        <circle cx="70" cy="70" r="${radius}" fill="none" stroke="#dc2626" stroke-width="18"
          stroke-dasharray="${wLen} ${circ}" stroke-dashoffset="${-cLen}" transform="rotate(-90 70 70)" />
        <circle cx="70" cy="70" r="${radius}" fill="none" stroke="#94a3b8" stroke-width="18"
          stroke-dasharray="${sLen} ${circ}" stroke-dashoffset="${-(cLen + wLen)}" transform="rotate(-90 70 70)" />
        <text x="70" y="66" text-anchor="middle" fill="var(--text)" font-size="20" font-weight="800">${r.accuracy}%</text>
        <text x="70" y="84" text-anchor="middle" fill="var(--text-light)" font-size="11" font-weight="600">Accuracy</text>
      </svg>
    `;
  }

  function buildTimeBarChartSVG(details) {
    const maxSec = Math.max(60, ...details.map(d => d.timeSec || 0));
    const n = details.length;
    const barW = Math.max(8, Math.floor(680 / Math.max(1, n)) - 3);
    const gap = 3;
    const w = Math.max(360, n * (barW + gap) + 46);
    const h = 155;
    const plotH = 115;
    const topPad = 14;

    // 60s reference line
    const y60 = topPad + plotH - (60 / maxSec) * plotH;

    const bars = details.map((d, i) => {
      const sec = d.timeSec || 0;
      const bh = Math.max(3, (sec / maxSec) * plotH);
      const x = 36 + i * (barW + gap);
      const y = topPad + plotH - bh;
      const fill = d.status === 'correct' ? '#16a34a' : (d.status === 'incorrect' ? '#dc2626' : '#94a3b8');
      const label = (i === 0 || (i + 1) % 5 === 0 || i === n - 1) ? `<text x="${x + barW/2}" y="${h - 4}" text-anchor="middle" font-size="9" fill="var(--text-light)">${d.qId}</text>` : '';
      return `
        <g>
          <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="2" fill="${fill}">
            <title>Q${d.qId}: ${sec}s (${d.status})</title>
          </rect>
          ${label}
        </g>
      `;
    }).join('');

    return `
      <div style="overflow-x:auto;">
        <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;max-width:100%;">
          <line x1="32" y1="${y60}" x2="${w - 6}" y2="${y60}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1" />
          <text x="28" y="${y60 + 3}" text-anchor="end" font-size="9" fill="#d97706">60s</text>
          <line x1="32" y1="${topPad + plotH}" x2="${w - 6}" y2="${topPad + plotH}" stroke="var(--border-strong)" stroke-width="1" />
          <text x="28" y="${topPad + 6}" text-anchor="end" font-size="9" fill="var(--text-light)">${maxSec}s</text>
          <text x="28" y="${topPad + plotH}" text-anchor="end" font-size="9" fill="var(--text-light)">0s</text>
          ${bars}
        </svg>
      </div>
    `;
  }

  window.AnalyticsModule = { renderResults };
})();
