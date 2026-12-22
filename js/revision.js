(function () {
  function renderRevision(chapter, onStartTest) {
    const container = document.getElementById('revisionView');
    if (!container) return;

    const cqById = {};
    chapter.conceptQuestions.forEach(c => { cqById[c.id] = c; });
    const st = HubStorage.getChapterState(chapter.id);

    container.innerHTML = `
      <div class="revision-layout">
        <aside class="toc-sidebar">
          <div class="toc-title">
            <span>Chapter Outline</span>
            <span id="tocProgressText">0/${chapter.sections.length}</span>
          </div>
          <ul class="toc-list" id="tocList"></ul>
          <hr style="border:none;border-top:1px solid var(--border);margin:0.85rem 0;">
          <div style="font-size:0.8rem;color:var(--text-light);margin-bottom:0.5rem;">
            C.Q.s Practiced: <strong id="cqProgressSide" style="color:var(--text);">0 / ${chapter.conceptQuestions.length}</strong>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.45rem;">
            <button class="btn btn-sm" id="toggleBookmarksOnlyBtn">★ Bookmarked C.Q.s Only</button>
            <button class="btn btn-green btn-sm" id="sideStartTestBtn">⏱️ Start 50Q JEE Test</button>
          </div>
        </aside>
        <main id="revisionMain"></main>
      </div>
    `;

    const tocList = document.getElementById('tocList');
    const main = document.getElementById('revisionMain');

    chapter.sections.forEach((sec) => {
      const isDone = (st.completedSections || []).includes(sec.id);

      // Sidebar link
      const li = document.createElement('li');
      li.innerHTML = `
        <a class="toc-link ${isDone ? 'done' : ''}" href="#${sec.id}" data-toc="${sec.id}">
          <span>${sec.title}</span>
          <span class="toc-check">${isDone ? '✓' : ''}</span>
        </a>
      `;
      tocList.appendChild(li);

      // Section card
      const secEl = document.createElement('section');
      secEl.className = 'rev-section';
      secEl.id = sec.id;

      let blocksHtml = '';
      (sec.blocks || []).forEach((b) => {
        if (b.type === 'bullets') {
          if (b.title) blocksHtml += `<h3 style="margin:0.8rem 0 0.4rem;font-size:0.98rem;">${b.title}</h3>`;
          blocksHtml += `<ul class="rev-bullets">${b.items.map(i => `<li>${i}</li>`).join('')}</ul>`;
        } else if (b.type === 'formula') {
          blocksHtml += `
            <div class="formula-box">
              ${b.label ? `<div class="formula-label">${b.label}</div>` : ''}
              <div>${b.html}</div>
            </div>`;
        } else if (b.type === 'op') {
          blocksHtml += `
            <div class="op-box">
              <div class="op-box-title">⚡ ${b.title}</div>
              <div>${b.html}</div>
            </div>`;
        } else if (b.type === 'images') {
          if (b.title) blocksHtml += `<h3 style="margin:0.9rem 0 0.4rem;font-size:0.96rem;">${b.title}</h3>`;
          blocksHtml += `<div class="img-gallery">${b.items.map(im => `
            <div class="chem-img-wrap">
              <img src="${im.src}" alt="${im.caption || 'Structure'}" loading="lazy">
              ${im.caption ? `<div class="chem-img-caption">${im.caption}</div>` : ''}
            </div>
          `).join('')}</div>`;
        } else if (b.type === 'table') {
          if (b.title) blocksHtml += `<h3 style="margin:0.9rem 0 0.4rem;font-size:0.96rem;">${b.title}</h3>`;
          blocksHtml += `
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr>${b.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
                <tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>`;
        } else if (b.type === 'drills') {
          if (b.title) blocksHtml += `<h3 style="margin:0.9rem 0 0.4rem;font-size:0.96rem;">✏️ ${b.title}</h3>`;
          blocksHtml += `<div class="drills-grid">${b.items.map((d, di) => `
            <div class="drill-card" id="drill-${sec.id}-${di}">
              <div class="drill-prompt">${d.prompt}</div>
              ${d.img ? `<div class="chem-img-wrap"><img src="${d.img}" alt="Drill structure" loading="lazy"></div>` : ''}
              <button class="btn btn-sm drill-toggle" type="button">Reveal Answer</button>
              <div class="drill-ans"><strong>Answer:</strong> ${d.answer}</div>
            </div>
          `).join('')}</div>`;
        }
      });

      // Concept Questions embedded in this section
      let cqsHtml = '';
      (sec.cqs || []).forEach((cqId) => {
        const cq = cqById[cqId];
        if (!cq) return;
        const savedChoice = st.cqAttempts && st.cqAttempts[cq.id] !== undefined ? st.cqAttempts[cq.id] : null;
        const isBookmarked = (st.bookmarks || []).includes(cq.id);
        cqsHtml += buildCQHtml(cq, savedChoice, isBookmarked);
      });

      secEl.innerHTML = `
        <div class="rev-sec-header">
          <h2>${sec.title}</h2>
          <button class="btn btn-sm ${isDone ? 'btn-green' : ''} sec-done-btn" data-sec="${sec.id}">
            ${isDone ? '✓ Revised' : 'Mark as Revised'}
          </button>
        </div>
        ${blocksHtml}
        ${cqsHtml}
      `;
      main.appendChild(secEl);
    });

    // End-of-revision Start Mock Test CTA Banner
    const cta = document.createElement('div');
    cta.className = 'start-test-banner';
    cta.innerHTML = `
      <h2>🎯 Revision &amp; All ${chapter.conceptQuestions.length} Concept Questions Complete!</h2>
      <p>
        Ready to test your mastery in the authentic <strong>${chapter.mockQuestions.length}-Question JEE CBT Engine</strong>?
        Overall &amp; per-question stopwatches start automatically when you begin, with <strong>+4 / -1</strong> marking and full analytics at the end.
      </p>
      <button class="btn btn-green btn-lg" id="endStartTestBtn">🚀 Start ${chapter.mockQuestions.length}-Question JEE Mock Test &rarr;</button>
    `;
    main.appendChild(cta);

    // Wire events
    main.querySelectorAll('.drill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.drill-card');
        card.classList.toggle('revealed');
        btn.textContent = card.classList.contains('revealed') ? 'Hide Answer' : 'Reveal Answer';
      });
    });

    main.querySelectorAll('.sec-done-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const secId = btn.dataset.sec;
        const updated = HubStorage.updateChapterState(chapter.id, (s) => {
          const idx = s.completedSections.indexOf(secId);
          if (idx >= 0) s.completedSections.splice(idx, 1);
          else s.completedSections.push(secId);
        });
        const nowDone = updated.completedSections.includes(secId);
        btn.classList.toggle('btn-green', nowDone);
        btn.textContent = nowDone ? '✓ Revised' : 'Mark as Revised';
        const tocLink = tocList.querySelector(`[data-toc="${secId}"]`);
        if (tocLink) {
          tocLink.classList.toggle('done', nowDone);
          tocLink.querySelector('.toc-check').textContent = nowDone ? '✓' : '';
        }
        updateSidebarCounts(chapter);
      });
    });

    // Wire CQ options, Show Answer toggles, Reset, and Bookmarks
    main.querySelectorAll('.cq-card').forEach((card) => {
      const cqId = Number(card.dataset.cqid);
      const cq = cqById[cqId];

      card.querySelectorAll('.opt-btn').forEach((optBtn) => {
        optBtn.addEventListener('click', () => {
          const chosen = Number(optBtn.dataset.opt);
          HubStorage.updateChapterState(chapter.id, (s) => {
            s.cqAttempts[cqId] = chosen;
          });
          applyCQSelectionState(card, cq, chosen);
          updateSidebarCounts(chapter);
        });
      });

      const showAnsBtn = card.querySelector('.cq-show-ans');
      const expBox = card.querySelector('.cq-explanation');
      showAnsBtn.addEventListener('click', () => {
        const open = expBox.classList.toggle('open');
        showAnsBtn.textContent = open ? 'Hide Answer & Explanation' : 'Show Answer & Explanation';
      });

      const resetBtn = card.querySelector('.cq-reset');
      resetBtn.addEventListener('click', () => {
        HubStorage.updateChapterState(chapter.id, (s) => {
          delete s.cqAttempts[cqId];
        });
        applyCQSelectionState(card, cq, null);
        updateSidebarCounts(chapter);
      });

      const bmBtn = card.querySelector('.cq-bookmark');
      bmBtn.addEventListener('click', () => {
        const updated = HubStorage.updateChapterState(chapter.id, (s) => {
          const i = s.bookmarks.indexOf(cqId);
          if (i >= 0) s.bookmarks.splice(i, 1);
          else s.bookmarks.push(cqId);
        });
        const isBm = updated.bookmarks.includes(cqId);
        bmBtn.textContent = isBm ? '★ Saved' : '☆ Save';
        bmBtn.classList.toggle('btn-primary', isBm);
      });
    });

    // Bookmark filter
    let bmOnly = false;
    const bmFilterBtn = document.getElementById('toggleBookmarksOnlyBtn');
    bmFilterBtn.addEventListener('click', () => {
      bmOnly = !bmOnly;
      bmFilterBtn.classList.toggle('btn-primary', bmOnly);
      const curSt = HubStorage.getChapterState(chapter.id);
      main.querySelectorAll('.cq-card').forEach((c) => {
        const id = Number(c.dataset.cqid);
        c.classList.toggle('hidden', bmOnly && !(curSt.bookmarks || []).includes(id));
      });
    });

    document.getElementById('sideStartTestBtn').addEventListener('click', onStartTest);
    document.getElementById('endStartTestBtn').addEventListener('click', onStartTest);
    updateSidebarCounts(chapter);
  }

  function buildCQHtml(cq, savedChoice, isBookmarked) {
    const letters = ['1', '2', '3', '4'];
    const optsHtml = cq.options.map((opt, idx) => {
      let cls = '';
      if (savedChoice !== null) {
        if (idx === cq.answer) cls = 'correct';
        else if (idx === savedChoice && savedChoice !== cq.answer) cls = 'wrong';
      }
      return `
        <button type="button" class="opt-btn ${cls}" data-opt="${idx}">
          <span class="opt-letter">${letters[idx]}</span>
          <span class="opt-content">
            ${opt.img ? `<div class="chem-img-wrap"><img src="${opt.img}" alt="Option ${letters[idx]}" loading="lazy"></div>` : ''}
            ${opt.text ? `<span>${opt.text}</span>` : ''}
          </span>
        </button>
      `;
    }).join('');

    const feedbackTxt = savedChoice === null
      ? ''
      : (savedChoice === cq.answer
          ? `<span class="status-badge ok">✓ Correct!</span>`
          : `<span class="status-badge bad">✗ Incorrect — Correct option is (${cq.answer + 1})</span>`);

    return `
      <div class="cq-card" data-cqid="${cq.id}">
        <div class="cq-top">
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span class="cq-badge">C.Q. ${cq.id}</span>
            ${cq.tag ? `<span class="tag tag-pyq">${cq.tag}</span>` : ''}
            <span class="cq-feedback">${feedbackTxt}</span>
          </div>
          <button type="button" class="btn btn-sm ${isBookmarked ? 'btn-primary' : ''} cq-bookmark">
            ${isBookmarked ? '★ Saved' : '☆ Save'}
          </button>
        </div>
        <div class="cq-question">${cq.question}</div>
        ${cq.img ? `<div class="chem-img-wrap" style="margin-bottom:0.75rem;"><img src="${cq.img}" alt="C.Q. ${cq.id} diagram" loading="lazy"></div>` : ''}
        <div class="options-grid">${optsHtml}</div>
        <div class="cq-footer">
          <button type="button" class="btn btn-sm btn-primary cq-show-ans">Show Answer &amp; Explanation</button>
          <button type="button" class="btn btn-sm btn-ghost cq-reset">Clear Choice</button>
        </div>
        <div class="cq-explanation">
          <div class="cq-ans-pill">Correct Option: (${cq.answer + 1})</div>
          <div>${cq.explanation}</div>
        </div>
      </div>
    `;
  }

  function applyCQSelectionState(card, cq, chosen) {
    card.querySelectorAll('.opt-btn').forEach((btn) => {
      const idx = Number(btn.dataset.opt);
      btn.classList.remove('correct', 'wrong', 'selected');
      if (chosen !== null) {
        if (idx === cq.answer) btn.classList.add('correct');
        else if (idx === chosen && chosen !== cq.answer) btn.classList.add('wrong');
      }
    });
    const fb = card.querySelector('.cq-feedback');
    if (chosen === null) fb.innerHTML = '';
    else if (chosen === cq.answer) fb.innerHTML = `<span class="status-badge ok">✓ Correct!</span>`;
    else fb.innerHTML = `<span class="status-badge bad">✗ Incorrect — Correct option is (${cq.answer + 1})</span>`;
  }

  function updateSidebarCounts(chapter) {
    const st = HubStorage.getChapterState(chapter.id);
    const tEl = document.getElementById('tocProgressText');
    const cEl = document.getElementById('cqProgressSide');
    if (tEl) tEl.textContent = `${(st.completedSections || []).length}/${chapter.sections.length}`;
    if (cEl) cEl.textContent = `${Object.keys(st.cqAttempts || {}).length} / ${chapter.conceptQuestions.length}`;
  }

  window.RevisionModule = { renderRevision };
})();
