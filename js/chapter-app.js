(function () {
  let currentChapter = null;
  let currentMode = 'revision';

  document.addEventListener('DOMContentLoaded', () => {
    HubStorage.initTheme();
    HubStorage.wireSettingsDialog(() => {
      if (currentChapter) bootChapter(currentMode, new URLSearchParams(window.location.search));
    });

    const params = new URLSearchParams(window.location.search);
    const chId = params.get('ch') || (window.ORGANIC_HUB_CHAPTERS && window.ORGANIC_HUB_CHAPTERS[0].id);
    const initialMode = params.get('mode') || 'revision';

    const meta = (window.ORGANIC_HUB_CHAPTERS || []).find((c) => c.id === chId);
    if (!meta) {
      document.getElementById('loadingState').innerHTML = `
        <div class="intro-card">
          <h1>Chapter not found</h1>
          <a class="btn btn-primary" href="index.html">Back to Dashboard</a>
        </div>
      `;
      return;
    }

    const script = document.createElement('script');
    script.src = meta.dataFile;
    script.onload = () => {
      currentChapter = window.CHAPTER_DATA && window.CHAPTER_DATA[meta.id];
      if (!currentChapter) {
        document.getElementById('loadingState').innerHTML = `<div class="intro-card"><h1>Failed to load chapter data</h1></div>`;
        return;
      }
      bootChapter(initialMode, params);
    };
    script.onerror = () => {
      document.getElementById('loadingState').innerHTML = `<div class="intro-card"><h1>Could not load ${meta.dataFile}</h1></div>`;
    };
    document.body.appendChild(script);
  });

  function bootChapter(initialMode, params) {
    document.getElementById('loadingState').classList.add('hidden');
    document.title = `Ch ${currentChapter.number}: ${currentChapter.title} — Organic Revision`;
    document.getElementById('navChapterTitle').textContent = `Ch ${currentChapter.number} · ${currentChapter.title}`;

    const hasSA = Boolean(currentChapter.selfAssessment && currentChapter.selfAssessment.length);
    const saTab = document.getElementById('saNavTab');
    if (saTab) {
      saTab.classList.toggle('hidden', !hasSA);
      if (hasSA) saTab.textContent = `${currentChapter.selfAssessment.length} Fill-Box`;
    }

    const savedOnly = params.get('filter') === 'saved';
    RevisionModule.renderRevision(currentChapter, () => switchMode('test'), { savedOnly });

    document.querySelectorAll('.seg-tab').forEach((tab) => {
      tab.onclick = async () => {
        const target = tab.dataset.mode;
        if (target === currentMode) return;
        if (TestEngine.isTestActive()) {
          const ok = await HubStorage.confirmDialog({
            title: 'Leave mock test?',
            message: 'Your current test session is still running. Leaving now discards unsaved answers.',
            confirmLabel: 'Leave Test',
            danger: true
          });
          if (!ok) return;
          TestEngine.stopTimer();
        }
        switchMode(target);
      };
    });

    if (initialMode === 'test' && params.get('retry') === 'wrong') {
      const st = HubStorage.getChapterState(currentChapter.id);
      const last = st.lastTestResult;
      if (last) {
        const qById = {};
        currentChapter.mockQuestions.forEach((q) => { qById[q.id] = q; });
        const subset = last.details.filter((d) => d.status !== 'correct').map((d) => qById[d.qId]).filter(Boolean);
        switchMode('test', subset.length ? subset : null, null, { forceShuffle: true });
        return;
      }
    }

    if (initialMode === 'test' && params.get('shuffle') === '1') {
      switchMode('test', null, null, { forceShuffle: true });
      return;
    }

    if (initialMode === 'results' && params.get('attempt')) {
      const st = HubStorage.getChapterState(currentChapter.id);
      const targetAttempt = (st.testHistory || []).find((a) => a.attemptId === params.get('attempt'));
      switchMode('results', null, targetAttempt);
      return;
    }

    switchMode(initialMode);
  }

  function switchMode(mode, customSubset, selectedAttempt, testOpts) {
    currentMode = mode;
    document.querySelectorAll('.seg-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.mode === mode);
    });

    document.getElementById('revisionView').classList.toggle('hidden', mode !== 'revision');
    const saView = document.getElementById('selfAssessmentView');
    if (saView) saView.classList.toggle('hidden', mode !== 'self-assessment');
    document.getElementById('testView').classList.toggle('hidden', mode !== 'test');
    document.getElementById('resultsView').classList.toggle('hidden', mode !== 'results');
    document.getElementById('revProgressStrip').classList.toggle('hidden', mode !== 'revision');

    if (mode === 'self-assessment' && window.SelfAssessmentModule) {
      SelfAssessmentModule.renderSelfAssessment(currentChapter);
    } else if (mode === 'test') {
      TestEngine.initTestIntro(currentChapter, (result) => {
        switchMode('results', null, result);
      }, customSubset, testOpts);
    } else if (mode === 'results') {
      AnalyticsModule.renderResults(currentChapter, selectedAttempt || null, {
        onRetakeFull: () => switchMode('test', null, null, { forceShuffle: true }),
        onRetrySubset: (subset) => switchMode('test', subset, null, { forceShuffle: true }),
        onBackToRevision: () => switchMode('revision')
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.ChapterApp = { switchMode };
})();
