(function () {
  let chapter = null;
  let cqById = {};
  let currentIdx = 0;
  let savedOnlyMode = false;
  let onStartTestCb = null;

  function renderSvg(key) {
    return key && window.ChemSVG ? window.ChemSVG.get(key) : '';
  }

  function getSectionCQIds(sec) {
    const ids = [];
    (sec.blocks || []).forEach((b) => {
      if (b.type === 'cq' && b.id != null) ids.push(b.id);
    });
    return ids;
  }

  function getUnansweredCQs(sec, st) {
    const attempts = (st && st.cqAttempts) || {};
    return getSectionCQIds(sec).filter((id) => attempts[id] === undefined);
  }

  function renderRevision(ch, onStartTest, options = {}) {
    chapter = ch;
    onStartTestCb = onStartTest;
    cqById = {};
    ch.conceptQuestions.forEach((c) => { cqById[c.id] = c; });

    const st = HubStorage.getChapterState(ch.id);
    currentIdx = Math.min(Math.max(0, st.lastSectionIndex || 0), ch.sections.length - 1);
    savedOnlyMode = Boolean(options.savedOnly);

    const container = document.getElementById('revisionView');
    if (!container) return;

    container.innerHTML = `
      <details class="mobile-toc" id="mobileToc">
        <summary>
          <span id="mobileTocLabel">Part ${currentIdx + 1} of ${ch.sections.length}</span>
          <span class="eyebrow">Outline ▾</span>
        </summary>
        <ul class="toc-list" id="mobileTocList"></ul>
      </details>

      <div class="rev-layout">
        <aside class="rev-rail" aria-label="Chapter concepts">
          <div class="rail-head">
            <span>Concepts</span>
            <span id="railProgressTxt">0/${ch.sections.length}</span>
          </div>
          <ul class="toc-list" id="desktopTocList"></ul>
          <div class="rail-footer">
            <div class="rail-stat"><span>Checks solved</span><strong id="railCQStat">0/${ch.conceptQuestions.length}</strong></div>
            <button type="button" class="btn btn-sm ${savedOnlyMode ? 'btn-primary' : 'btn-subtle'}" id="savedFilterBtn">
              <svg class="ico" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9z"/></svg>
              <span>Saved (<span id="savedCountTxt">${(st.bookmarks || []).length}</span>)</span>
            </button>
            <button type="button" class="btn btn-sm" id="railStartTestBtn">Start ${ch.mockQuestions.length}Q Test</button>
          </div>
        </aside>

        <section class="rev-stage" id="revStage" aria-live="polite"></section>
      </div>
    `;

    document.getElementById('savedFilterBtn').addEventListener('click', () => {
      savedOnlyMode = !savedOnlyMode;
      const sfBtn = document.getElementById('savedFilterBtn');
      sfBtn.classList.toggle('btn-primary', savedOnlyMode);
      sfBtn.classList.toggle('btn-subtle', !savedOnlyMode);
      renderStage();
      renderOutline();
    });
    document.getElementById('railStartTestBtn').addEventListener('click', onStartTestCb);

    renderOutline();
    renderStage();
    updateProgressBar();

    if (!window._ocRevKeyBound) {
      window._ocRevKeyBound = true;
      window.addEventListener('keydown', (e) => {
        const view = document.getElementById('revisionView');
        if (!view || view.classList.contains('hidden') || savedOnlyMode) return;
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(tag)) return;
        if (document.querySelector('dialog[open]')) return;
        if (e.key === 'ArrowRight' && chapter) {
          advanceToNext();
        } else if (e.key === 'ArrowLeft' && chapter && currentIdx > 0) {
          goToSection(currentIdx - 1);
        }
      });
    }
  }

  function renderOutline() {
    const st = HubStorage.getChapterState(chapter.id);
    const done = new Set(st.completedSections || []);

    const makeItems = () => chapter.sections.map((sec, i) => {
      const isActive = !savedOnlyMode && i === currentIdx;
      const isDone = done.has(sec.id);
      return `
        <li>
          <button type="button" class="toc-btn ${isActive ? 'active' : ''}" data-go-sec="${i}">
            <span class="toc-num">${String(i + 1).padStart(2, '0')}</span>
            <span>${sec.shortTitle || sec.title}</span>
            ${isDone ? `<span class="toc-check" aria-label="Revised">✓</span>` : ''}
          </button>
        </li>
      `;
    }).join('');

    const html = makeItems();
    const dList = document.getElementById('desktopTocList');
    const mList = document.getElementById('mobileTocList');
    if (dList) dList.innerHTML = html;
    if (mList) mList.innerHTML = html;

    document.querySelectorAll('[data-go-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.goSec);
        // Gate jumping forward if current part has unanswered C.Q.s
        if (!savedOnlyMode && target > currentIdx && !ensureCurrentCQsAnswered()) {
          const det = document.getElementById('mobileToc');
          if (det) det.open = false;
          return;
        }
        savedOnlyMode = false;
        const sf = document.getElementById('savedFilterBtn');
        if (sf) {
          sf.classList.remove('btn-primary');
          sf.classList.add('btn-subtle');
        }
        goToSection(target);
        const det = document.getElementById('mobileToc');
        if (det) det.open = false;
      });
    });

    const rp = document.getElementById('railProgressTxt');
    const rq = document.getElementById('railCQStat');
    const sc = document.getElementById('savedCountTxt');
    const ml = document.getElementById('mobileTocLabel');
    if (rp) rp.textContent = `${done.size}/${chapter.sections.length}`;
    if (rq) rq.textContent = `${Object.keys(st.cqAttempts || {}).length}/${chapter.conceptQuestions.length}`;
    if (sc) sc.textContent = String((st.bookmarks || []).length);
    if (ml) ml.textContent = savedOnlyMode
      ? `Saved (${(st.bookmarks || []).length})`
      : `Part ${currentIdx + 1} of ${chapter.sections.length}`;
  }

  function updateProgressBar() {
    const fill = document.getElementById('revProgressFill');
    if (!fill || !chapter) return;
    const st = HubStorage.getChapterState(chapter.id);
    const pct = Math.round(((st.completedSections || []).length / Math.max(1, chapter.sections.length)) * 100);
    fill.style.inlineSize = `${pct}%`;
  }

  function goToSection(idx) {
    currentIdx = Math.min(Math.max(0, idx), chapter.sections.length - 1);
    HubStorage.updateChapterState(chapter.id, (s) => {
      s.lastSectionIndex = currentIdx;
    });
    renderOutline();
    renderStage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function ensureCurrentCQsAnswered() {
    const curSec = chapter.sections[currentIdx];
    const st = HubStorage.getChapterState(chapter.id);
    const unanswered = getUnansweredCQs(curSec, st);
    if (!unanswered.length) return true;

    const firstId = unanswered[0];
    const card = document.querySelector(`.q-card[data-cqid="${firstId}"]`);
    if (card) {
      card.classList.add('needs-answer');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => card.classList.remove('needs-answer'), 2200);
    }
    HubStorage.showToast(`Answer C.Q. ${firstId} before moving forward`);
    return false;
  }

  function markSectionRevised(secId) {
    let added = false;
    HubStorage.updateChapterState(chapter.id, (s) => {
      if (!s.completedSections.includes(secId)) {
        s.completedSections.push(secId);
        added = true;
      }
    });
    updateProgressBar();
    return added;
  }

  function advanceToNext() {
    if (!ensureCurrentCQsAnswered()) return;
    const curSec = chapter.sections[currentIdx];
    const wasNew = markSectionRevised(curSec.id);
    if (wasNew) {
      HubStorage.showToast(`Part ${String(currentIdx + 1).padStart(2, '0')} marked revised`);
    }
    if (currentIdx < chapter.sections.length - 1) {
      goToSection(currentIdx + 1);
    } else {
      renderOutline();
      if (onStartTestCb) onStartTestCb();
    }
  }

  function updateStepFooterGate() {
    const sec = chapter.sections[currentIdx];
    const st = HubStorage.getChapterState(chapter.id);
    const cqIds = getSectionCQIds(sec);
    const unanswered = getUnansweredCQs(sec, st);
    const isLast = currentIdx === chapter.sections.length - 1;
    const noteEl = document.getElementById('stepGateNote');
    const nextBtn = document.getElementById('nextConceptBtn');

    if (noteEl) {
      if (unanswered.length > 0) {
        noteEl.className = 'auto-mark-note inline-gate-note';
        noteEl.textContent = `Answer ${unanswered.length} remaining C.Q.${unanswered.length > 1 ? 's' : ''} (${cqIds.length - unanswered.length}/${cqIds.length} done)`;
      } else {
        noteEl.className = 'auto-mark-note';
        noteEl.textContent = isLast
          ? 'Marks final concept & opens mock test'
          : 'Moving next marks this concept revised';
      }
    }
    if (nextBtn) {
      nextBtn.textContent = unanswered.length > 0
        ? `Answer C.Q. ${unanswered[0]} First`
        : (isLast ? 'Finish & Start Mock Test →' : 'Next Concept →');
    }
  }

  function renderStage() {
    const stage = document.getElementById('revStage');
    if (!stage) return;
    const st = HubStorage.getChapterState(chapter.id);

    if (savedOnlyMode) {
      const savedIds = st.bookmarks || [];
      const savedCqs = savedIds.map((id) => cqById[id]).filter(Boolean);
      stage.innerHTML = `
        <header class="concept-header">
          <div class="concept-meta">
            <span class="eyebrow">Starred</span>
            <span class="pill">${savedCqs.length} saved</span>
          </div>
          <h1>Saved Concept Questions</h1>
        </header>
        ${savedCqs.length
          ? savedCqs.map((cq) => buildCQCard(cq, st, false)).join('')
          : `<div class="callout"><p class="setting-desc">No starred questions yet. Click the star icon on any question to save it here for quick revision.</p></div>`
        }
        <div class="step-nav">
          <button type="button" class="btn" id="exitSavedBtn">← Back to Part ${currentIdx + 1}</button>
          <button type="button" class="btn btn-primary" id="savedStartTestBtn">Start ${chapter.mockQuestions.length}Q Test</button>
        </div>
      `;
      wireCQInteractions(stage);
      document.getElementById('exitSavedBtn').addEventListener('click', () => {
        savedOnlyMode = false;
        const sfBtn = document.getElementById('savedFilterBtn');
        sfBtn.classList.remove('btn-primary');
        sfBtn.classList.add('btn-subtle');
        renderOutline();
        renderStage();
      });
      document.getElementById('savedStartTestBtn').addEventListener('click', onStartTestCb);
      return;
    }

    const sec = chapter.sections[currentIdx];
    const isDone = (st.completedSections || []).includes(sec.id);
    const total = chapter.sections.length;

    let blocksHtml = '';
    (sec.blocks || []).forEach((b) => {
      if (b.type === 'bullets') {
        if (b.title) blocksHtml += `<h3 class="rev-block-title">${b.title}</h3>`;
        blocksHtml += `<ul class="rev-bullets">${b.items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
      } else if (b.type === 'formula') {
        const inner = b.svg ? renderSvg(b.svg) : (b.html || '');
        blocksHtml += `
          <div class="callout">
            ${b.label ? `<div class="callout-label">${b.label}</div>` : ''}
            <div style="text-align:center;">${inner}</div>
          </div>
        `;
      } else if (b.type === 'op') {
        blocksHtml += `
          <div class="callout emphasis">
            <div class="callout-label">${b.title}</div>
            <div>${b.html}</div>
          </div>
        `;
      } else if (b.type === 'images') {
        if (b.title) blocksHtml += `<h3 class="rev-block-title">${b.title}</h3>`;
        const cls = b.items.length === 1 ? 'single' : (b.items.length === 2 ? 'pair' : '');
        blocksHtml += `<div class="img-gallery ${cls}">${b.items.map((im) => `
          <figure class="chem-frame is-zoomable" title="Click to enlarge">
            <img class="chem-img" src="${im.src}" alt="${im.caption || 'Structure'}" />
            ${im.caption ? `<figcaption class="chem-caption">${im.caption}</figcaption>` : ''}
            <span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span>
          </figure>
        `).join('')}</div>`;
      } else if (b.type === 'table') {
        if (b.title) blocksHtml += `<h3 class="rev-block-title">${b.title}</h3>`;
        blocksHtml += `
          <div class="table-card" style="margin-block:0.5rem 1.35rem;">
            <div class="table-scroll">
              <table class="data-table">
                <thead><tr>${b.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                <tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          </div>
        `;
      } else if (b.type === 'drills') {
        if (b.title) blocksHtml += `<h3 class="rev-block-title">${b.title}</h3>`;
        const singleCls = b.items.length === 1 ? 'single' : '';
        blocksHtml += `<div class="drills-grid ${singleCls}">${b.items.map((d) => `
          <div class="drill-card ${d.img ? 'has-img' : ''}">
            <div class="drill-prompt">${d.prompt}</div>
            ${d.img ? `<div class="chem-frame is-zoomable" title="Click to enlarge"><img class="chem-img" src="${d.img}" alt="Drill structure" /><span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span></div>` : ''}
            <div class="drill-footer">
              <button type="button" class="btn btn-sm drill-toggle">Show Solution</button>
            </div>
            <div class="drill-ans">
              <div>${d.answer}</div>
              ${d.answerSvg ? `<div class="chem-frame is-zoomable" title="Click to enlarge">${renderSvg(d.answerSvg)}</div>` : ''}
            </div>
          </div>
        `).join('')}</div>`;
      } else if (b.type === 'svgGrid') {
        if (b.title) blocksHtml += `<h3 class="rev-block-title">${b.title}</h3>`;
        blocksHtml += `<div class="svg-ref-grid">${b.items.map((item) => `
          <div class="svg-ref-card">
            <div class="svg-ref-head">
              <strong>${item.name}</strong>
              <code>${item.formula}</code>
            </div>
            <div class="chem-frame">${renderSvg(item.svg)}</div>
            <div class="svg-ref-rule">${item.rule}</div>
          </div>
        `).join('')}</div>`;
      } else if (b.type === 'cq') {
        const cq = cqById[b.id];
        if (cq) blocksHtml += buildCQCard(cq, st, true);
      }
    });

    stage.innerHTML = `
      <article>
        <header class="concept-header">
          <div class="concept-meta">
            <span class="eyebrow">Part ${String(currentIdx + 1).padStart(2, '0')} of ${String(total).padStart(2, '0')}</span>
            ${sec.pdfPage ? `<span class="pill">${sec.pdfPage}</span>` : ''}
            ${isDone ? `<span class="pill pill-ok">✓ Revised</span>` : ''}
          </div>
          <h1>${sec.title}</h1>
        </header>

        ${blocksHtml}

        <nav class="step-nav" aria-label="Concept navigation">
          <button type="button" class="btn" id="prevConceptBtn" ${currentIdx === 0 ? 'disabled' : ''}>
            ← Previous
          </button>
          <div class="step-nav-meta">
            <strong>${currentIdx + 1} / ${total}</strong>
            <span class="auto-mark-note" id="stepGateNote"></span>
          </div>
          <button type="button" class="btn btn-primary" id="nextConceptBtn">Next Concept →</button>
        </nav>
      </article>
    `;

    stage.querySelectorAll('.drill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.drill-card');
        const open = card.classList.toggle('open');
        btn.textContent = open ? 'Hide Solution' : 'Show Solution';
      });
    });

    wireCQInteractions(stage);
    updateStepFooterGate();

    document.getElementById('prevConceptBtn').addEventListener('click', () => {
      if (currentIdx > 0) goToSection(currentIdx - 1);
    });
    document.getElementById('nextConceptBtn').addEventListener('click', advanceToNext);
  }

  function buildCQCard(cq, st, inline) {
    const savedChoice = st.cqAttempts && st.cqAttempts[cq.id] !== undefined ? st.cqAttempts[cq.id] : null;
    const isBookmarked = (st.bookmarks || []).includes(cq.id);
    const hasImages = cq.options.some((o) => o.img || o.svg);

    const optsHtml = cq.options.map((opt, idx) => {
      let cls = '';
      if (savedChoice !== null) {
        if (idx === cq.answer) cls = 'correct';
        else if (idx === savedChoice) cls = 'wrong';
      }
      return `
        <button type="button" class="opt-btn ${cls}" data-opt="${idx}">
          <span class="opt-key">${idx + 1}</span>
          <span class="opt-body">
            ${opt.img ? `<span class="opt-img-wrap"><img class="chem-img" src="${opt.img}" alt="Option ${idx + 1}" /></span>` : ''}
            ${opt.svg ? `<span class="opt-img-wrap">${renderSvg(opt.svg)}</span>` : ''}
            ${opt.text ? `<span>${opt.text}</span>` : ''}
          </span>
        </button>
      `;
    }).join('');

    const feedbackHtml = savedChoice === null
      ? ''
      : (savedChoice === cq.answer
          ? `<span class="pill pill-ok">✓ Correct</span>`
          : `<span class="pill pill-bad">✗ Answer: (${cq.answer + 1})</span>`);

    const qMedia = cq.img
      ? `<div class="q-media"><div class="chem-frame is-zoomable" title="Click to enlarge"><img class="chem-img" src="${cq.img}" alt="C.Q. ${cq.id} structure" /><span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span></div></div>`
      : (cq.svg ? `<div class="q-media"><div class="chem-frame is-zoomable" title="Click to enlarge">${renderSvg(cq.svg)}<span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span></div></div>` : '');

    return `
      <div class="q-card ${inline ? 'inline-cq' : ''}" data-cqid="${cq.id}">
        <div class="q-top">
          <div class="q-top-left">
            <span class="q-num-badge">C.Q. ${cq.id}</span>
            ${cq.tag ? `<span class="pill">${cq.tag}</span>` : ''}
            <span class="cq-fb">${feedbackHtml}</span>
          </div>
          <button type="button" class="star-btn cq-bookmark" aria-label="${isBookmarked ? 'Remove bookmark' : 'Save question'}" aria-pressed="${isBookmarked}" title="${isBookmarked ? 'Saved' : 'Save question'}">
            ${HubStorage.starSvg(isBookmarked)}
          </button>
        </div>

        <div class="q-stem">${cq.question}</div>
        ${qMedia}

        <div class="options-grid ${hasImages ? 'has-images' : ''}">${optsHtml}</div>

        <div class="q-footer">
          <div class="q-footer-left">
            <button type="button" class="btn btn-sm btn-subtle cq-toggle-sol" ${savedChoice === null ? 'disabled aria-disabled="true" title="Select an option first"' : ''}>Show Solution</button>
            <span class="cq-sol-hint${savedChoice === null ? '' : ' hidden'}">Select an option to unlock solution</span>
          </div>
          <button type="button" class="btn btn-sm btn-ghost cq-clear" ${savedChoice === null ? 'disabled aria-disabled="true"' : ''}>Clear</button>
        </div>

        <div class="solution-box">
          <div class="solution-head">
            <span class="pill pill-solid">Answer (${cq.answer + 1})</span>
          </div>
          <div>${cq.explanation}</div>
          ${cq.solutionSvg ? `<div class="solution-diagram">${renderSvg(cq.solutionSvg)}</div>` : ''}
        </div>
      </div>
    `;
  }

  function wireCQInteractions(scopeEl) {
    scopeEl.querySelectorAll('.q-card[data-cqid]').forEach((card) => {
      const cqId = Number(card.dataset.cqid);
      const cq = cqById[cqId];
      if (!cq) return;

      card.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.dataset.opt);
          HubStorage.updateChapterState(chapter.id, (s) => {
            s.cqAttempts[cqId] = chosen;
          });
          card.classList.remove('needs-answer');
          applySelectionUI(card, cq, chosen);
          renderOutline();
          updateStepFooterGate();
        });
      });

      const solBtn = card.querySelector('.cq-toggle-sol');
      const solBox = card.querySelector('.solution-box');
      solBtn.addEventListener('click', () => {
        const stNow = HubStorage.getChapterState(chapter.id);
        if (!stNow.cqAttempts || stNow.cqAttempts[cqId] === undefined) {
          HubStorage.showToast('Select an option first to unlock the solution');
          return;
        }
        const open = solBox.classList.toggle('open');
        solBtn.textContent = open ? 'Hide Solution' : 'Show Solution';
      });

      card.querySelector('.cq-clear').addEventListener('click', () => {
        HubStorage.updateChapterState(chapter.id, (s) => {
          delete s.cqAttempts[cqId];
        });
        applySelectionUI(card, cq, null);
        renderOutline();
        updateStepFooterGate();
      });

      const bmBtn = card.querySelector('.cq-bookmark');
      bmBtn.addEventListener('click', () => {
        const updated = HubStorage.updateChapterState(chapter.id, (s) => {
          const i = s.bookmarks.indexOf(cqId);
          if (i >= 0) s.bookmarks.splice(i, 1);
          else s.bookmarks.push(cqId);
        });
        const isBm = updated.bookmarks.includes(cqId);
        bmBtn.setAttribute('aria-pressed', String(isBm));
        bmBtn.setAttribute('aria-label', isBm ? 'Remove bookmark' : 'Save question');
        bmBtn.title = isBm ? 'Saved' : 'Save question';
        bmBtn.innerHTML = HubStorage.starSvg(isBm);
        renderOutline();
        if (savedOnlyMode && !isBm) renderStage();
      });
    });
  }

  function applySelectionUI(card, cq, chosen) {
    card.querySelectorAll('.opt-btn').forEach((btn) => {
      const idx = Number(btn.dataset.opt);
      btn.classList.remove('correct', 'wrong', 'selected');
      if (chosen !== null) {
        if (idx === cq.answer) btn.classList.add('correct');
        else if (idx === chosen) btn.classList.add('wrong');
      }
    });
    const fb = card.querySelector('.cq-fb');
    if (chosen === null) fb.innerHTML = '';
    else if (chosen === cq.answer) fb.innerHTML = `<span class="pill pill-ok">✓ Correct</span>`;
    else fb.innerHTML = `<span class="pill pill-bad">✗ Answer: (${cq.answer + 1})</span>`;

    const locked = chosen === null;
    const solBtn = card.querySelector('.cq-toggle-sol');
    const clearBtn = card.querySelector('.cq-clear');
    const hint = card.querySelector('.cq-sol-hint');
    const solBox = card.querySelector('.solution-box');
    if (solBtn) {
      solBtn.disabled = locked;
      solBtn.setAttribute('aria-disabled', String(locked));
      if (locked) {
        solBtn.title = 'Select an option first';
        solBtn.textContent = 'Show Solution';
      } else {
        solBtn.removeAttribute('title');
      }
    }
    if (clearBtn) {
      clearBtn.disabled = locked;
      clearBtn.setAttribute('aria-disabled', String(locked));
    }
    if (hint) hint.classList.toggle('hidden', !locked);
    if (solBox && locked) solBox.classList.remove('open');
  }

  window.RevisionModule = { renderRevision };
})();
