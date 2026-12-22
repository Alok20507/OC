(function () {
  let state = null;
  let tickInterval = null;

  function initTestIntro(chapter, onComplete, customSubset) {
    stopTimer();
    const container = document.getElementById('testView');
    if (!container) return;

    const questions = customSubset && customSubset.length ? customSubset : chapter.mockQuestions;
    const isSubset = Boolean(customSubset && customSubset.length);
    const maxMarks = questions.length * chapter.markingScheme.correct;

    container.innerHTML = `
      <div class="test-intro-card">
        <span class="ch-num">CHAPTER ${chapter.number} &bull; ${isSubset ? 'TARGETED RETRY' : 'JEE CBT MOCK TEST'}</span>
        <h2 style="margin:0.5rem 0 0.3rem;font-size:1.55rem;">${chapter.title} — ${questions.length} Questions</h2>
        <p style="color:var(--text-muted);margin:0;">
          Authentic NTA JEE exam interface with open count-up stopwatches (overall time + exact per-question time),
          official color-coded question palette, and complete post-test analytics.
        </p>

        <div class="rules-grid">
          <div class="rule-tile">
            <strong style="color:var(--green);">+${chapter.markingScheme.correct} Marks</strong>
            <span>For every correct answer</span>
          </div>
          <div class="rule-tile">
            <strong style="color:var(--red);">${chapter.markingScheme.incorrect} Mark</strong>
            <span>Negative marking for wrong</span>
          </div>
          <div class="rule-tile">
            <strong>0 Marks</strong>
            <span>For skipped / unattempted</span>
          </div>
          <div class="rule-tile">
            <strong style="color:var(--primary);">${maxMarks} Max</strong>
            <span>Total possible score</span>
          </div>
        </div>

        <div class="op-box" style="margin-bottom:1.35rem;">
          <div class="op-box-title">⏱️ How Timers Work</div>
          <div style="font-size:0.9rem;">
            No forced countdown cutoff! As soon as you click <b>Start Test</b>, both the <b>Overall Stopwatch</b> and
            <b>Per-Question Stopwatch</b> begin counting up. Switching questions automatically pauses the previous question's clock
            and resumes if you revisit it. Pace badge turns <b style="color:var(--green);">Green (&le;60s)</b>,
            <b style="color:var(--amber);">Amber (61–90s)</b>, and <b style="color:var(--red);">Red (&gt;90s)</b>.
          </div>
        </div>

        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <button class="btn btn-green btn-lg" id="beginExamBtn">🚀 Start ${questions.length}-Question Test Now</button>
          <button class="btn btn-lg" id="backToRevBtn">← Back to Revision</button>
        </div>
      </div>
    `;

    document.getElementById('beginExamBtn').addEventListener('click', () => {
      startSession(chapter, questions, isSubset, onComplete);
    });
    document.getElementById('backToRevBtn').addEventListener('click', () => {
      window.ChapterApp.switchMode('revision');
    });
  }

  function startSession(chapter, questions, isSubset, onComplete) {
    state = {
      chapter,
      questions,
      isSubset,
      onComplete,
      currentIndex: 0,
      answers: {},       // q.id -> optIdx
      marked: {},        // q.id -> boolean
      visited: {},       // q.id -> boolean
      qTime: {},         // q.id -> seconds
      totalSeconds: 0,
      paused: false,
      active: true
    };
    questions.forEach(q => { state.qTime[q.id] = 0; });
    state.visited[questions[0].id] = true;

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
      const q = state.questions[state.currentIndex];
      state.qTime[q.id] = (state.qTime[q.id] || 0) + 1;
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
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (['1', '2', '3', '4'].includes(e.key)) {
      selectOption(Number(e.key) - 1);
    } else if (e.key === 'ArrowRight') {
      goToQuestion(Math.min(state.questions.length - 1, state.currentIndex + 1));
    } else if (e.key === 'ArrowLeft') {
      goToQuestion(Math.max(0, state.currentIndex - 1));
    }
  }

  function renderCBTLayout() {
    const container = document.getElementById('testView');
    container.innerHTML = `
      <div class="cbt-topbar">
        <div>
          <strong style="font-size:1rem;">${state.chapter.title}</strong>
          <span style="color:var(--text-light);font-size:0.84rem;margin-left:0.5rem;">
            ${state.isSubset ? 'Focused Retry' : 'JEE Mock Test'} (${state.questions.length} Qs)
          </span>
        </div>
        <div class="timer-group">
          <div class="timer-pill" id="overallTimerPill">
            <span class="timer-lbl">Total</span>
            <span id="overallTimerVal">00:00</span>
          </div>
          <div class="timer-pill pace-green" id="qTimerPill">
            <span class="timer-lbl">This Q</span>
            <span id="qTimerVal">00:00</span>
          </div>
          <button class="btn btn-sm" id="pauseTestBtn">⏸ Pause</button>
          <button class="btn btn-red btn-sm" id="submitTopBtn">Submit Test</button>
        </div>
      </div>

      <div class="cbt-grid">
        <div class="cbt-question-panel">
          <div class="cbt-q-head">
            <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
              <span class="cbt-q-num" id="cbtQNum">Question 1 of ${state.questions.length}</span>
              <span class="tag tag-type" id="cbtQType">Single Choice</span>
            </div>
            <div class="marking-pill">
              <span class="mark-pos">+${state.chapter.markingScheme.correct}</span>
              <span class="mark-neg">${state.chapter.markingScheme.incorrect}</span>
            </div>
          </div>

          <div class="cbt-q-body" id="cbtQBody"></div>

          <div class="cbt-actions">
            <div class="cbt-actions-left">
              <button class="btn" id="prevQBtn">← Previous</button>
              <button class="btn" id="clearRespBtn">Clear Response</button>
            </div>
            <div class="cbt-actions-right">
              <button class="btn btn-purple" id="markNextBtn">Mark for Review &amp; Next</button>
              <button class="btn btn-green" id="saveNextBtn">Save &amp; Next →</button>
            </div>
          </div>
        </div>

        <aside class="palette-panel">
          <div style="font-weight:800;font-size:0.9rem;margin-bottom:0.65rem;">Question Palette</div>
          <div class="palette-legend">
            <div class="leg-item"><span class="leg-dot st-answered" id="cntAns">0</span> Answered</div>
            <div class="leg-item"><span class="leg-dot st-not-answered" id="cntNotAns">0</span> Not Answered</div>
            <div class="leg-item"><span class="leg-dot st-not-visited" id="cntNotVis">0</span> Not Visited</div>
            <div class="leg-item"><span class="leg-dot st-marked" id="cntMarked">0</span> Marked</div>
            <div class="leg-item" style="grid-column:span 2;"><span class="leg-dot st-answered-marked" id="cntAnsMarked">0</span> Answered &amp; Marked for Review</div>
          </div>
          <div class="palette-grid" id="paletteGrid"></div>
          <button class="btn btn-primary" style="width:100%;margin-top:0.95rem;" id="submitPaletteBtn">Finish &amp; Submit Test</button>
          <div style="font-size:0.74rem;color:var(--text-light);text-align:center;margin-top:0.55rem;">
            Shortcuts: Keys <code>1–4</code> select option &bull; <code>← / →</code> navigate
          </div>
        </aside>
      </div>

      <div class="pause-overlay hidden" id="pauseOverlay">
        <div class="pause-box">
          <h2 style="margin:0 0 0.4rem;">⏸ Test Paused</h2>
          <p style="color:var(--text-muted);margin:0 0 1.2rem;">Both overall and per-question timers are paused.</p>
          <button class="btn btn-green btn-lg" id="resumeTestBtn">▶ Resume Test</button>
        </div>
      </div>
    `;

    document.getElementById('prevQBtn').addEventListener('click', () => {
      if (state.currentIndex > 0) goToQuestion(state.currentIndex - 1);
    });
    document.getElementById('clearRespBtn').addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      delete state.answers[q.id];
      renderCurrentQuestion();
    });
    document.getElementById('markNextBtn').addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      state.marked[q.id] = !state.marked[q.id];
      if (state.currentIndex < state.questions.length - 1) goToQuestion(state.currentIndex + 1);
      else renderCurrentQuestion();
    });
    document.getElementById('saveNextBtn').addEventListener('click', () => {
      const q = state.questions[state.currentIndex];
      delete state.marked[q.id];
      if (state.currentIndex < state.questions.length - 1) goToQuestion(state.currentIndex + 1);
      else confirmAndSubmit();
    });
    document.getElementById('pauseTestBtn').addEventListener('click', () => togglePause(true));
    document.getElementById('resumeTestBtn').addEventListener('click', () => togglePause(false));
    document.getElementById('submitTopBtn').addEventListener('click', confirmAndSubmit);
    document.getElementById('submitPaletteBtn').addEventListener('click', confirmAndSubmit);
  }

  function togglePause(p) {
    if (!state) return;
    state.paused = p;
    document.getElementById('pauseOverlay').classList.toggle('hidden', !p);
  }

  function goToQuestion(idx) {
    state.currentIndex = idx;
    const q = state.questions[idx];
    state.visited[q.id] = true;
    renderCurrentQuestion();
  }

  function selectOption(optIdx) {
    const q = state.questions[state.currentIndex];
    state.answers[q.id] = optIdx;
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const q = state.questions[state.currentIndex];
    const chosen = state.answers[q.id] !== undefined ? state.answers[q.id] : null;

    document.getElementById('cbtQNum').textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}` + (state.isSubset ? ` (Orig Q${q.id})` : '');
    document.getElementById('cbtQType').textContent = q.type || 'Single Choice';
    document.getElementById('prevQBtn').disabled = state.currentIndex === 0;
    document.getElementById('saveNextBtn').textContent = state.currentIndex === state.questions.length - 1 ? 'Save & Submit ✓' : 'Save & Next →';

    let imgsHtml = '';
    if (q.img) {
      imgsHtml = `<div class="chem-img-wrap" style="margin-bottom:0.9rem;"><img src="${q.img}" alt="Question ${q.id} structure"></div>`;
    } else if (q.imgs && q.imgs.length) {
      imgsHtml = `<div class="img-gallery">${q.imgs.map(im => `
        <div class="chem-img-wrap">
          <img src="${im.src}" alt="${im.caption || ''}">
          ${im.caption ? `<div class="chem-img-caption">${im.caption}</div>` : ''}
        </div>
      `).join('')}</div>`;
    }

    const letters = ['1', '2', '3', '4'];
    const optsHtml = q.options.map((opt, idx) => `
      <button type="button" class="opt-btn ${chosen === idx ? 'selected' : ''}" data-opt="${idx}">
        <span class="opt-letter">${letters[idx]}</span>
        <span class="opt-content">
          ${opt.img ? `<div class="chem-img-wrap"><img src="${opt.img}" alt="Option ${letters[idx]}"></div>` : ''}
          ${opt.text ? `<span>${opt.text}</span>` : ''}
        </span>
      </button>
    `).join('');

    const body = document.getElementById('cbtQBody');
    body.innerHTML = `
      <div class="cbt-q-text">${q.question}</div>
      ${imgsHtml}
      <div class="options-grid">${optsHtml}</div>
    `;
    body.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.opt)));
    });

    updateTimerUI();
    renderPalette();
  }

  function updateTimerUI() {
    if (!state) return;
    const q = state.questions[state.currentIndex];
    const qSec = state.qTime[q.id] || 0;

    const ovEl = document.getElementById('overallTimerVal');
    const qEl = document.getElementById('qTimerVal');
    const qPill = document.getElementById('qTimerPill');
    if (ovEl) ovEl.textContent = HubStorage.formatTime(state.totalSeconds);
    if (qEl) qEl.textContent = HubStorage.formatTime(qSec);
    if (qPill) {
      qPill.classList.remove('pace-green', 'pace-amber', 'pace-red');
      if (qSec <= 60) qPill.classList.add('pace-green');
      else if (qSec <= 90) qPill.classList.add('pace-amber');
      else qPill.classList.add('pace-red');
    }
  }

  function getStatusClass(q) {
    const hasAns = state.answers[q.id] !== undefined;
    const isMrk = Boolean(state.marked[q.id]);
    const isVis = Boolean(state.visited[q.id]);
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

    state.questions.forEach((q, idx) => {
      const cls = getStatusClass(q);
      if (cls === 'st-answered') cntAns++;
      else if (cls === 'st-not-answered') cntNotAns++;
      else if (cls === 'st-not-visited') cntNotVis++;
      else if (cls === 'st-marked') cntMarked++;
      else if (cls === 'st-answered-marked') cntAnsMarked++;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pal-btn ${cls} ${idx === state.currentIndex ? 'current' : ''}`;
      btn.textContent = idx + 1;
      btn.title = `Q${idx + 1} (${HubStorage.formatTime(state.qTime[q.id] || 0)})`;
      btn.addEventListener('click', () => goToQuestion(idx));
      grid.appendChild(btn);
    });

    document.getElementById('cntAns').textContent = cntAns;
    document.getElementById('cntNotAns').textContent = cntNotAns;
    document.getElementById('cntNotVis').textContent = cntNotVis;
    document.getElementById('cntMarked').textContent = cntMarked;
    document.getElementById('cntAnsMarked').textContent = cntAnsMarked;
  }

  function confirmAndSubmit() {
    const total = state.questions.length;
    const answered = Object.keys(state.answers).length;
    const skipped = total - answered;
    const msg = `Submit your test now?\n\nAnswered: ${answered} / ${total}\nSkipped: ${skipped}\nTotal Time: ${HubStorage.formatTime(state.totalSeconds)}`;
    if (!confirm(msg)) return;
    finishTest();
  }

  function finishTest() {
    stopTimer();
    state.active = false;
    const ms = state.chapter.markingScheme;
    let correct = 0, incorrect = 0, skipped = 0;

    const details = state.questions.map((q, idx) => {
      const chosen = state.answers[q.id] !== undefined ? state.answers[q.id] : null;
      let status = 'skipped';
      let marks = ms.skipped;
      if (chosen !== null) {
        if (chosen === q.answer) {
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
        qId: q.id,
        chosen,
        correctAnswer: q.answer,
        status,
        marks,
        marked: Boolean(state.marked[q.id]),
        timeSec: state.qTime[q.id] || 0
      };
    });

    const totalScore = (correct * ms.correct) + (incorrect * ms.incorrect);
    const maxScore = state.questions.length * ms.correct;
    const attempted = correct + incorrect;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const pct = Math.max(0, Math.round((totalScore / maxScore) * 100));

    const result = {
      timestamp: new Date().toISOString(),
      isSubset: state.isSubset,
      totalQuestions: state.questions.length,
      correct,
      incorrect,
      skipped,
      attempted,
      totalScore,
      maxScore,
      accuracy,
      percentage: pct,
      totalSeconds: state.totalSeconds,
      avgSeconds: Math.round(state.totalSeconds / Math.max(1, state.questions.length)),
      details
    };

    HubStorage.updateChapterState(state.chapter.id, (s) => {
      s.lastTestResult = result;
      s.attemptsCount = (s.attemptsCount || 0) + 1;
      if (!state.isSubset) {
        if (s.bestScore === null || totalScore > s.bestScore) s.bestScore = totalScore;
        if (s.bestAccuracy === null || accuracy > s.bestAccuracy) s.bestAccuracy = accuracy;
      }
    });

    if (state.onComplete) state.onComplete(result);
  }

  window.TestEngine = {
    initTestIntro,
    stopTimer,
    isTestActive
  };
})();
