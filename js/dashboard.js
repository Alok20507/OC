(function () {
  document.addEventListener('DOMContentLoaded', () => {
    HubStorage.initTheme();
    renderDashboard();
    wireBackupButtons();
  });

  function renderDashboard() {
    const chapters = window.ORGANIC_HUB_CHAPTERS || [];
    const grid = document.getElementById('chaptersGrid');
    if (!grid) return;

    let totalCQDone = 0;
    let totalCQAll = 0;
    let totalMocksTaken = 0;
    let accSum = 0;
    let accCount = 0;

    grid.innerHTML = '';

    chapters.forEach((ch) => {
      const st = HubStorage.getChapterState(ch.id);
      const secDone = (st.completedSections || []).length;
      const cqDone = Object.keys(st.cqAttempts || {}).length;
      const revPct = Math.round(((secDone + cqDone) / (ch.stats.topics + ch.stats.conceptQuestions)) * 100);

      totalCQDone += cqDone;
      totalCQAll += ch.stats.conceptQuestions;
      totalMocksTaken += st.attemptsCount || 0;
      if (st.bestAccuracy !== null && st.bestAccuracy !== undefined) {
        accSum += st.bestAccuracy;
        accCount += 1;
      }

      const bestScoreTxt = st.bestScore !== null ? `${st.bestScore} / ${ch.stats.maxMarks}` : 'Not attempted';
      const bestAccTxt = st.bestAccuracy !== null ? `${st.bestAccuracy}%` : '—';

      const card = document.createElement('div');
      card.className = 'chapter-card';
      card.innerHTML = `
        <div class="ch-head">
          <div>
            <span class="ch-num">CHAPTER ${ch.number}</span>
            <h2 class="ch-title">${ch.title}</h2>
            <div class="ch-sub">${ch.subtitle}</div>
          </div>
          <span class="tag">${ch.stats.topics} Topics</span>
        </div>
        <p class="ch-desc">${ch.description}</p>
        <div class="tag-row">
          ${ch.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.3rem;color:var(--text-light);">
            <span>Revision &amp; C.Q. Progress</span>
            <strong>${revPct}% (${cqDone}/${ch.stats.conceptQuestions} C.Q.s)</strong>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar-fill" style="width:${revPct}%"></div>
          </div>
        </div>
        <div class="ch-metrics">
          <div class="ch-metric">
            <strong>${ch.stats.conceptQuestions} C.Q.s</strong>
            <span>In-Chapter PYQs</span>
          </div>
          <div class="ch-metric">
            <strong>${bestScoreTxt}</strong>
            <span>Best Mock Score</span>
          </div>
          <div class="ch-metric">
            <strong>${bestAccTxt}</strong>
            <span>Best Accuracy</span>
          </div>
        </div>
        <div class="ch-actions">
          <a class="btn btn-primary" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=revision">📖 Revise + 24 C.Q.s</a>
          <a class="btn btn-green" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=test">⏱️ 50Q JEE Test</a>
          ${st.lastTestResult ? `<a class="btn" href="chapter.html?ch=${encodeURIComponent(ch.id)}&mode=results">📊 Last Result</a>` : ''}
        </div>
      `;
      grid.appendChild(card);
    });

    // Plug-in future chapters placeholder card
    const nextCard = document.createElement('div');
    nextCard.className = 'chapter-card placeholder';
    nextCard.innerHTML = `
      <span class="ch-num">NEXT CHAPTERS</span>
      <h2 class="ch-title">+ Ready for Chapter 02, 03, ...</h2>
      <p class="ch-desc">
        This website is architected as a modular multi-chapter hub. When you share your next Organic Chemistry PDF
        (e.g., <b>GOC</b>, <b>Isomerism</b>, <b>Hydrocarbons</b>, <b>Haloalkanes</b>), we only add:
      </p>
      <ul class="rev-bullets" style="margin:0;font-size:0.86rem;">
        <li><code>data/ch02-&lt;topic&gt;.js</code> + <code>assets/ch02/</code></li>
        <li>One chapter entry inside <code>data/chapters.js</code></li>
      </ul>
      <p class="ch-desc" style="font-size:0.83rem;color:var(--text-light);">
        Zero changes needed to HTML, CSS, timers, JEE palette, or analytics!
      </p>
    `;
    grid.appendChild(nextCard);

    // Update hero summary stats
    document.getElementById('statChapters').textContent = chapters.length;
    document.getElementById('statCQs').textContent = `${totalCQDone}/${totalCQAll}`;
    document.getElementById('statAcc').textContent = accCount ? `${Math.round(accSum / accCount)}%` : (totalMocksTaken ? '0%' : '—');
  }

  function wireBackupButtons() {
    const exportBtn = document.getElementById('exportProgressBtn');
    const importBtn = document.getElementById('importProgressBtn');
    const importInput = document.getElementById('importProgressFile');
    const resetBtn = document.getElementById('resetProgressBtn');

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const data = JSON.stringify(HubStorage.loadAll(), null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'organic-chem-hub-progress.json';
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    if (importBtn && importInput) {
      importBtn.addEventListener('click', () => importInput.click());
      importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (!parsed || typeof parsed !== 'object' || !parsed.chapters) throw new Error('Invalid file');
            HubStorage.saveAll(parsed);
            renderDashboard();
            alert('Progress imported successfully!');
          } catch (err) {
            alert('Could not import file — please choose a valid Organic Chemistry Hub JSON backup.');
          }
        };
        reader.readAsText(file);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Reset all saved revision checkmarks, C.Q. attempts, and mock test history?')) {
          localStorage.removeItem(HubStorage.KEY);
          renderDashboard();
        }
      });
    }
  }
})();
