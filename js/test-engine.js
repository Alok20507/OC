(function () {
  let state = null;
  let tickInterval = null;

  function shuffleArray(arr, rng = Math.random) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  /**
   * Builds a test deck with optional Fisher-Yates shuffling of BOTH questions and options.
   * Guarantees exact mapping: displayOptions[mappedAnswer] === origQuestion.options[origQuestion.answer]
   * and optionOrder[displayIdx] === origOptionIdx.
   */
  function buildTestDeck(questions, shouldShuffle, rng = Math.random) {
    const orderedQs = shouldShuffle ? shuffleArray(questions, rng) : questions.slice();
    return orderedQs.map((q) => {
      const basePerm = q.options.map((_, i) => i);
      const optionOrder = (shouldShuffle && !q.lockOptionOrder) ? shuffleArray(basePerm, rng) : basePerm;
      const displayOptions = optionOrder.map((origIdx) => q.options[origIdx]);
      const mappedAnswer = optionOrder.indexOf(q.answer);
      return {
        orig: q,
        id: q.id,
        optionOrder,
        displayOptions,
        mappedAnswer
      };
    });
  }

  function initTestIntro(chapter, onComplete, customSubset, opts = {}) {
    stopTimer();
    const container = document.getElementById('testView');
    if (!container) return;

    const st = HubStorage.getChapterState(chapter.id);
    const fullAttemptsCount = (st.testHistory || []).filter((t) => !t.isSubset).length;
    const questions = customSubset && customSubset.length ? customSubset : chapter.mockQuestions;
    const isSubset = Boolean(customSubset && customSubset.length);
    const shouldShuffle = Boolean(opts.forceShuffle || isSubset || fullAttemptsCount >= 1);
    const maxMarks = questions.length * chapter.markingScheme.correct;

    container.innerHTML = `
      <div class="intro-card">
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="eyebrow">Chapter ${chapter.number} · ${isSubset ? 'Focused Retry' : `Attempt #${fullAttemptsCount + 1}`}</span>
          ${shouldShuffle ? `<span class="pill pill-solid">Shuffled Questions &amp; Options</span>` : `<span class="pill">Original Order</span>`}
        </div>
        <h1>${chapter.title}</h1>
        <p class="setting-desc" style="font-size:0.95rem;">
          ${questions.length} questions with open count-up stopwatches (total + per-question), review palette, and comparison analytics.
          ${shouldShuffle ? 'Questions and independent options are shuffled with exact answer remapping.' : 'Starting with original order; retests automatically shuffle questions and options.'}
        </p>

        <div class="rules-grid">
          <div class="rule-tile"><strong style="color:var(--ok);">+${chapter.markingScheme.correct}</strong><span>Correct answer</span></div>
          <div class="rule-tile"><strong style="color:var(--bad);">${chapter.markingScheme.incorrect}</strong><span>Wrong answer</span></div>
          <div class="rule-tile"><strong>0</strong><span>Unattempted</span></div>
          <div class="rule-tile"><strong>${maxMarks}</strong><span>Maximum marks</span></div>
        </div>

        <label style="display:inline-flex;align-items:center;gap:0.5rem;font-size:0.84rem;color:var(--ink-2);margin-block-end:1.35rem;cursor:pointer;">
          <input type="checkbox" id="shuffleToggleChk" ${shouldShuffle ? 'checked' : ''} />
          Shuffle question order and option order (answers stay 100% accurately mapped)
        </label>

        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-lg" id="beginExamBtn">Start ${questions.length}-Question Test</button>
          <button type="button" class="btn btn-lg" id="backToRevBtn">Back to Revision</button>
        </div>
      </div>
    `;

    document.getElementById('beginExamBtn').addEventListener('click', () => {
      const doShuffle = document.getElementById('shuffleToggleChk').checked;
      startSession(chapter, questions, isSubset, doShuffle, onComplete);
    });
    document.getElementById('backToRevBtn').addEventListener('click', () => {
      window.ChapterApp.switchMode('revision');
    });
  }

  function startSession(chapter, questions, isSubset, wasShuffled, onComplete) {
    const deck = buildTestDeck(questions, wasShuffled);
    state = {
      chapter,
      deck,
      isSubset,
      wasShuffled,
      onComplete,
      currentIndex: 0,
      answers: {}, // q.id -> displayOptIdx
      marked: {},
      visited: {},
      qTime: {},
      totalSeconds: 0,
      paused: false,
      active: true
    };
    deck.forEach((item) => { state.qTime[item.id] = 0; });
    state.visited[deck[0].id] = true;

    renderCBTLayout();
    renderCurrentQuestion();
    startTimer();
    window.addEventListener('keydown', handleKeyShortcuts);
  }

  function startTimer() {
    stopTimer();
    tickInterval = setInterval(() => {
      if (!state || !state.active || state.paused) return;
      state.totalSeconds += 1;
      const item = state.deck[state.currentIndex];
      state.qTime[item.id] = (state.qTime[item.id] || 0) + 1;
      updateTimerUI();
    }, 1000);
  }

  function stopTimer() {
    if (tickInterval) {
      clearInterval(tickInterval);
      tickInterval = null;
    }
    window.removeEventListener('keydown', handleKeyShortcuts);
  }

  function isTestActive() {
    return Boolean(state && state.active);
  }

  function handleKeyShortcuts(e) {
    if (!state || !state.active || state.paused) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if (['1', '2', '3', '4'].includes(e.key)) selectOption(Number(e.key) - 1);
    else if (e.key === 'ArrowRight') goToQuestion(Math.min(state.deck.length - 1, state.currentIndex + 1));
    else if (e.key === 'ArrowLeft') goToQuestion(Math.max(0, state.currentIndex - 1));
  }

  function renderCBTLayout() {
    const container = document.getElementById('testView');
    container.innerHTML = `
      <div class="cbt-bar">
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <strong style="font-size:0.95rem;">${state.chapter.title}</strong>
          <span class="pill">${state.isSubset ? 'Retry' : 'Mock'} · ${state.deck.length} Qs${state.wasShuffled ? ' · Shuffled' : ''}</span>
        </div>
        <div class="timer-group">
          <div class="timer-pill"><span class="timer-lbl">Total</span><span id="overallTimerVal">00:00</span></div>
          <div class="timer-pill pace-green" id="qTimerPill"><span class="timer-lbl">This Q</span><span id="qTimerVal">00:00</span></div>
          <button type="button" class="btn btn-sm" id="pauseTestBtn">Pause</button>
          <button type="button" class="btn btn-sm btn-primary" id="submitTopBtn">Submit</button>
        </div>
      </div>

      <div class="cbt-grid">
        <div class="cbt-panel">
          <div class="q-top" style="padding-block-end:0.85rem;border-block-end:1px solid var(--line-2);">
            <div class="q-top-left">
              <span class="q-num-badge" id="cbtQNum">Q1 / ${state.deck.length}</span>
              <span class="pill" id="cbtQType">Single Choice</span>
            </div>
            <div class="q-top-left">
              <span class="pill pill-ok">+${state.chapter.markingScheme.correct}</span>
              <span class="pill pill-bad">${state.chapter.markingScheme.incorrect}</span>
            </div>
          </div>

          <div class="cbt-body" id="cbtQBody"></div>

          <div class="cbt-actions">
            <div class="cbt-actions-group">
              <button type="button" class="btn btn-sm" id="prevQBtn">← Previous</button>
              <button type="button" class="btn btn-sm btn-ghost" id="clearRespBtn">Clear</button>
            </div>
            <div class="cbt-actions-group">
              <button type="button" class="btn btn-sm" id="markNextBtn">Mark &amp; Next</button>
              <button type="button" class="btn btn-sm btn-primary" id="saveNextBtn">Save &amp; Next →</button>
            </div>
          </div>
        </div>

        <aside class="palette-panel" aria-label="Question palette">
          <div class="eyebrow" style="margin-block-end:0.7rem;">Question Palette</div>
          <div class="palette-legend">
            <div class="leg-item"><span class="leg-dot st-answered" id="cntAns">0</span> Answered</div>
            <div class="leg-item"><span class="leg-dot st-not-answered" id="cntNotAns">0</span> Skipped</div>
            <div class="leg-item"><span class="leg-dot st-not-visited" id="cntNotVis">0</span> Unvisited</div>
            <div class="leg-item"><span class="leg-dot st-marked" id="cntMarked">0</span> Marked</div>
            <div class="leg-item" style="grid-column:1 / -1;"><span class="leg-dot st-answered-marked" id="cntAnsMarked">0</span> Answered &amp; Marked</div>
          </div>
          <div class="palette-grid" id="paletteGrid"></div>
          <button type="button" class="btn btn-primary" style="inline-size:100%;margin-block-start:1rem;" id="submitPaletteBtn">Finish &amp; Submit</button>
        </aside>
      </div>

      <dialog id="pauseDialog" class="modal" closedby="none" aria-labelledby="pauseTitle">
        <div class="modal-head"><h1 id="pauseTitle">Test Paused</h1></div>
        <div class="modal-body">
          <p class="setting-desc" style="font-size:0.9rem;color:var(--ink-2);">Overall and per-question timers are paused.</p>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn btn-primary btn-sm" id="resumeTestBtn" autofocus>Resume Test</button>
        </div>
      </dialog>
    `;

    document.getElementById('prevQBtn').addEventListener('click', () => {
      if (state.currentIndex > 0) goToQuestion(state.currentIndex - 1);
    });
    document.getElementById('clearRespBtn').addEventListener('click', () => {
      delete state.answers[state.deck[state.currentIndex].id];
      renderCurrentQuestion();
    });
    document.getElementById('markNextBtn').addEventListener('click', () => {
      const item = state.deck[state.currentIndex];
      state.marked[item.id] = !state.marked[item.id];
      if (state.currentIndex < state.deck.length - 1) goToQuestion(state.currentIndex + 1);
      else renderCurrentQuestion();
    });
    document.getElementById('saveNextBtn').addEventListener('click', () => {
      const item = state.deck[state.currentIndex];
      delete state.marked[item.id];
      if (state.currentIndex < state.deck.length - 1) goToQuestion(state.currentIndex + 1);
      else confirmAndSubmit();
    });

    const pauseDlg = document.getElementById('pauseDialog');
    document.getElementById('pauseTestBtn').addEventListener('click', () => { state.paused = true; pauseDlg.showModal(); });
    document.getElementById('resumeTestBtn').addEventListener('click', () => { state.paused = false; pauseDlg.close(); });
    pauseDlg.addEventListener('cancel', (e) => { e.preventDefault(); state.paused = false; pauseDlg.close(); });

    document.getElementById('submitTopBtn').addEventListener('click', confirmAndSubmit);
    document.getElementById('submitPaletteBtn').addEventListener('click', confirmAndSubmit);
  }

  function goToQuestion(idx) {
    state.currentIndex = idx;
    state.visited[state.deck[idx].id] = true;
    renderCurrentQuestion();
  }

  function selectOption(displayIdx) {
    state.answers[state.deck[state.currentIndex].id] = displayIdx;
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const item = state.deck[state.currentIndex];
    const q = item.orig;
    const chosen = state.answers[item.id] !== undefined ? state.answers[item.id] : null;
    const hasImages = item.displayOptions.some((o) => o.img);

    document.getElementById('cbtQNum').textContent = `Q${state.currentIndex + 1} / ${state.deck.length}`;
    document.getElementById('cbtQType').textContent = q.type || 'Single Choice';
    document.getElementById('prevQBtn').disabled = state.currentIndex === 0;
    document.getElementById('saveNextBtn').textContent =
      state.currentIndex === state.deck.length - 1 ? 'Save & Submit' : 'Save & Next →';

    let mediaHtml = '';
    if (q.img) {
      mediaHtml = `<div class="q-media"><div class="chem-frame is-zoomable" title="Click to enlarge"><img class="chem-img" src="${q.img}" alt="Q${q.id} structure" /><span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span></div></div>`;
    } else if (q.imgs && q.imgs.length) {
      mediaHtml = `<div class="img-gallery pair">${q.imgs.map((im) => `
        <figure class="chem-frame is-zoomable" title="Click to enlarge">
          <img class="chem-img" src="${im.src}" alt="${im.caption || ''}" />
          ${im.caption ? `<figcaption class="chem-caption">${im.caption}</figcaption>` : ''}
          <span class="zoom-hint"><svg class="ico" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> Click to zoom</span>
        </figure>
      `).join('')}</div>`;
    }

    const optsHtml = item.displayOptions.map((opt, idx) => `
      <button type="button" class="opt-btn ${chosen === idx ? 'selected' : ''}" data-opt="${idx}">
        <span class="opt-key">${idx + 1}</span>
        <span class="opt-body">
          ${opt.img ? `<span class="opt-img-wrap"><img class="chem-img" src="${opt.img}" alt="Option ${idx + 1}" /></span>` : ''}
          ${opt.text ? `<span>${opt.text}</span>` : ''}
        </span>
      </button>
    `).join('');

    const body = document.getElementById('cbtQBody');
    body.innerHTML = `
      <div class="q-stem">${q.question}</div>
      ${mediaHtml}
      <div class="options-grid ${hasImages ? 'has-images' : ''}">${optsHtml}</div>
    `;
    body.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.opt)));
    });

    updateTimerUI();
    renderPalette();
  }

  function updateTimerUI() {
    if (!state) return;
    const item = state.deck[state.currentIndex];
    const qSec = state.qTime[item.id] || 0;
    const ov = document.getElementById('overallTimerVal');
    const qt = document.getElementById('qTimerVal');
    const qp = document.getElementById('qTimerPill');
    if (ov) ov.textContent = HubStorage.formatTime(state.totalSeconds);
    if (qt) qt.textContent = HubStorage.formatTime(qSec);
    if (qp) {
      qp.classList.remove('pace-green', 'pace-amber', 'pace-red');
      qp.classList.add(qSec <= 60 ? 'pace-green' : (qSec <= 90 ? 'pace-amber' : 'pace-red'));
    }
  }

  function getStatusClass(item) {
    const hasAns = state.answers[item.id] !== undefined;
    const isMrk = Boolean(state.marked[item.id]);
    const isVis = Boolean(state.visited[item.id]);
    if (hasAns && isMrk) return 'st-answered-marked';
    if (isMrk) return 'st-marked';
    if (hasAns) return 'st-answered';
    if (isVis) return 'st-not-answered';
    return 'st-not-visited';
  }

  function renderPalette() {
    const grid = document.getElementById('paletteGrid');
    if (!grid) return;

    let cntAns = 0, cntNotAns = 0, cntNotVis = 0, cntMarked = 0, cntAnsMarked = 0;
    grid.innerHTML = '';

    state.deck.forEach((item, idx) => {
      const cls = getStatusClass(item);
      if (cls === 'st-answered') cntAns++;
      else if (cls === 'st-not-answered') cntNotAns++;
      else if (cls === 'st-not-visited') cntNotVis++;
      else if (cls === 'st-marked') cntMarked++;
      else cntAnsMarked++;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pal-btn ${cls} ${idx === state.currentIndex ? 'current' : ''}`;
      btn.textContent = idx + 1;
      btn.title = `Q${idx + 1} · ${HubStorage.formatTime(state.qTime[item.id] || 0)}`;
      btn.addEventListener('click', () => goToQuestion(idx));
      grid.appendChild(btn);
    });

    document.getElementById('cntAns').textContent = cntAns;
    document.getElementById('cntNotAns').textContent = cntNotAns;
    document.getElementById('cntNotVis').textContent = cntNotVis;
    document.getElementById('cntMarked').textContent = cntMarked;
    document.getElementById('cntAnsMarked').textContent = cntAnsMarked;
  }

  async function confirmAndSubmit() {
    const total = state.deck.length;
    const answered = Object.keys(state.answers).length;
    const ok = await HubStorage.confirmDialog({
      title: 'Submit this test?',
      message: `Answered: <b>${answered} / ${total}</b> · Skipped: <b>${total - answered}</b> · Time: <b>${HubStorage.formatTime(state.totalSeconds)}</b>.`,
      confirmLabel: 'Submit Test'
    });
    if (!ok) return;
    finishTest();
  }

  function finishTest() {
    stopTimer();
    state.active = false;
    const ms = state.chapter.markingScheme;
    let correct = 0, incorrect = 0, skipped = 0;

    const details = state.deck.map((item, idx) => {
      const displayChosen = state.answers[item.id] !== undefined ? state.answers[item.id] : null;
      const origChosenIdx = displayChosen !== null ? item.optionOrder[displayChosen] : null;
      let status = 'skipped';
      let marks = ms.skipped;
      if (displayChosen !== null) {
        if (displayChosen === item.mappedAnswer && origChosenIdx === item.orig.answer) {
          status = 'correct';
          marks = ms.correct;
          correct++;
        } else {
          status = 'incorrect';
          marks = ms.incorrect;
          incorrect++;
        }
      } else {
        skipped++;
      }
      return {
        order: idx + 1,
        qId: item.orig.id,
        chosen: displayChosen,
        origChosenIdx,
        origCorrectIdx: item.orig.answer,
        correctAnswer: item.orig.answer,
        optionOrder: item.optionOrder,
        status,
        marks,
        marked: Boolean(state.marked[item.id]),
        timeSec: state.qTime[item.id] || 0
      };
    });

    const totalScore = (correct * ms.correct) + (incorrect * ms.incorrect);
    const maxScore = state.deck.length * ms.correct;
    const attempted = correct + incorrect;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const percentage = Math.max(0, Math.round((totalScore / maxScore) * 100));

    const result = {
      attemptId: `att_${Date.now()}`,
      timestamp: new Date().toISOString(),
      isSubset: state.isSubset,
      wasShuffled: state.wasShuffled,
      totalQuestions: state.deck.length,
      correct,
      incorrect,
      skipped,
      attempted,
      totalScore,
      maxScore,
      accuracy,
      percentage,
      totalSeconds: state.totalSeconds,
      avgSeconds: Math.round(state.totalSeconds / Math.max(1, state.deck.length)),
      details
    };

    HubStorage.recordTestResult(state.chapter.id, result);
    if (state.onComplete) state.onComplete(result);
  }

  window.TestEngine = { initTestIntro, stopTimer, isTestActive, buildTestDeck };
})();
