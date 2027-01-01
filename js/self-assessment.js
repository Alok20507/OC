/**
 * Dedicated Self Assessment ("Fill the box" reaction sheet) view.
 * Renders cleanly when a chapter defines `selfAssessment` (e.g., Chapter 04 — 48 reactions).
 */
(function () {
  let activeFilter = 'all'; // 'all' | 'pending' | 'done'
  let revealAll = false;

  function renderSelfAssessment(chapter) {
    const container = document.getElementById('selfAssessmentView');
    if (!container) return;
    const items = chapter.selfAssessment || [];
    if (!items.length) {
      container.innerHTML = `<div class="intro-card"><h1>No Self Assessment items for this chapter</h1></div>`;
      return;
    }

    const st = HubStorage.getChapterState(chapter.id);
    const doneSet = new Set(st.saDone || []);
    const doneCount = items.filter((it) => doneSet.has(it.id)).length;
    const pct = Math.round((doneCount / items.length) * 100);

    const visible = items.filter((it) => {
      if (activeFilter === 'pending') return !doneSet.has(it.id);
      if (activeFilter === 'done') return doneSet.has(it.id);
      return true;
    });

    container.innerHTML = `
      <header class="concept-header" style="margin-block-end:1.4rem;">
        <div class="concept-meta">
          <span class="eyebrow">Self Assessment · Fill the Box</span>
          <span class="pill ${doneCount === items.length ? 'pill-ok' : ''}">${doneCount}/${items.length} done (${pct}%)</span>
        </div>
        <h1>${chapter.title} — ${items.length} Reaction Drills</h1>
        <p class="setting-desc" style="margin-block-start:0.35rem;">
          Exact PDF reaction sheet (1–${items.length}) mapped 1-to-1 with verified Hint &amp; Solutions. Click any box or image to zoom.
        </p>
        <div class="progress-track" style="margin-block-start:0.85rem;">
          <div class="progress-fill" style="inline-size:${pct}%"></div>
        </div>
      </header>

      <div class="sa-toolbar">
        <div class="sa-filters" role="group" aria-label="Filter reactions">
          <button type="button" class="btn btn-sm ${activeFilter === 'all' ? 'btn-primary' : ''}" data-sa-filter="all">All (${items.length})</button>
          <button type="button" class="btn btn-sm ${activeFilter === 'pending' ? 'btn-primary' : ''}" data-sa-filter="pending">Pending (${items.length - doneCount})</button>
          <button type="button" class="btn btn-sm ${activeFilter === 'done' ? 'btn-primary' : ''}" data-sa-filter="done">Done (${doneCount})</button>
        </div>
        <div class="sa-actions">
          <button type="button" class="btn btn-sm" id="saToggleAllBtn">${revealAll ? 'Hide All Answers' : 'Reveal All Answers'}</button>
          ${doneCount > 0 ? `<button type="button" class="btn btn-sm btn-ghost" id="saResetDoneBtn">Reset Done</button>` : ''}
        </div>
      </div>

      ${visible.length ? `
        <div class="sa-grid">
          ${visible.map((it) => {
            const isDone = doneSet.has(it.id);
            return `
              <article class="sa-card ${revealAll ? 'open' : ''} ${isDone ? 'is-done' : ''}" data-sa-card="${it.id}">
                <div class="sa-card-head">
                  <span class="q-num-badge">#${it.id}</span>
                  <button type="button" class="btn btn-sm ${isDone ? 'btn-primary' : ''}" data-sa-done="${it.id}">
                    ${isDone ? '✓ Done' : 'Mark Done'}
                  </button>
                </div>
                <figure class="chem-frame is-zoomable sa-q-frame" title="Click to enlarge">
                  <img class="chem-img" src="${it.qImg}" alt="Reaction question ${it.id}" loading="lazy" />
                </figure>
                <div class="sa-card-foot">
                  <button type="button" class="btn btn-sm" data-sa-toggle="${it.id}">${revealAll ? 'Hide Answer' : 'Show Answer'}</button>
                </div>
                <div class="sa-answer-box">
                  <div class="eyebrow" style="margin-block-end:0.35rem;">Verified Answer (#${it.id})</div>
                  ${it.aImg ? `
                    <figure class="chem-frame is-zoomable sa-a-frame" title="Click to enlarge">
                      <img class="chem-img" src="${it.aImg}" alt="Reaction answer ${it.id}" loading="lazy" />
                    </figure>
                  ` : ''}
                  <div class="sa-answer-text">${it.aText}</div>
                  ${it.note ? `<div class="sa-answer-note">${it.note}</div>` : ''}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      ` : `<div class="callout"><p class="setting-desc">No reactions match this filter.</p></div>`}
    `;

    container.querySelectorAll('[data-sa-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.saFilter;
        renderSelfAssessment(chapter);
      });
    });

    const toggleAllBtn = document.getElementById('saToggleAllBtn');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        revealAll = !revealAll;
        renderSelfAssessment(chapter);
      });
    }

    const resetBtn = document.getElementById('saResetDoneBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', async () => {
        const ok = await HubStorage.confirmDialog({
          title: 'Reset Self Assessment progress?',
          message: `This clears your Done checkmarks for the ${items.length} Fill-the-Box reactions only.`,
          confirmLabel: 'Reset Done'
        });
        if (!ok) return;
        HubStorage.updateChapterState(chapter.id, (s) => { s.saDone = []; });
        renderSelfAssessment(chapter);
      });
    }

    container.querySelectorAll('[data-sa-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.saToggle;
        const card = container.querySelector(`[data-sa-card="${id}"]`);
        if (!card) return;
        const isOpen = card.classList.toggle('open');
        btn.textContent = isOpen ? 'Hide Answer' : 'Show Answer';
      });
    });

    container.querySelectorAll('[data-sa-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.saDone);
        HubStorage.updateChapterState(chapter.id, (s) => {
          s.saDone = s.saDone || [];
          const idx = s.saDone.indexOf(id);
          if (idx >= 0) s.saDone.splice(idx, 1);
          else s.saDone.push(id);
        });
        renderSelfAssessment(chapter);
      });
    });
  }

  window.SelfAssessmentModule = { renderSelfAssessment };
})();
