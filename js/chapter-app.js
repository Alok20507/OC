(function () {
  let currentChapter = null;
  let currentMode = 'revision';

  document.addEventListener('DOMContentLoaded', () => {
    HubStorage.initTheme();

    const params = new URLSearchParams(window.location.search);
    const chId = params.get('ch') || (window.ORGANIC_HUB_CHAPTERS && window.ORGANIC_HUB_CHAPTERS[0].id);
    const initialMode = params.get('mode') || 'revision';

    const meta = (window.ORGANIC_HUB_CHAPTERS || []).find(c => c.id === chId);
    if (!meta) {
      document.getElementById('loadingState').innerHTML = `<div class="test-intro-card"><h2>Chapter not found</h2><a class="btn btn-primary" href="index.html">← Back to Dashboard</a></div>`;
      return;
    }

    // Dynamically load chapter JS file (works on both file:// and GitHub Pages!)
    const script = document.createElement('script');
    script.src = meta.dataFile;
    script.onload = () => {
      currentChapter = window.CHAPTER_DATA && window.CHAPTER_DATA[meta.id];
      if (!currentChapter) {
        document.getElementById('loadingState').innerHTML = `<div class="test-intro-card"><h2>Failed to load chapter data</h2></div>`;
        return;
      }
      bootChapter(initialMode);
    };
    script.onerror = () => {
      document.getElementById('loadingState').innerHTML = `<div class="test-intro-card"><h2>Could not load ${meta.dataFile}</h2></div>`;
    };
    document.body.appendChild(script);
  });

  function bootChapter(initialMode) {
    document.getElementById('loadingState').classList.add('hidden');
    document.title = `Ch ${currentChapter.number}: ${currentChapter.title} | Organic Chemistry Hub`;
    document.getElementById('navChapterTitle').textContent = `Ch ${currentChapter.number}: ${currentChapter.title}`;
    document.getElementById('navChapterSub').textContent = currentChapter.subtitle;

    // Render Revision once
    RevisionModule.renderRevision(currentChapter, () => switchMode('test'));

    // Wire mode tabs
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.mode;
        if (target === currentMode) return;
        if (TestEngine.isTestActive()) {
          if (!confirm('A mock test is currently running. Leave test mode? (Unsaved test progress will reset.)')) return;
          TestEngine.stopTimer();
        }
        switchMode(target);
      });
    });

    switchMode(initialMode);
  }

  function switchMode(mode, customSubset) {
    currentMode = mode;
    document.querySelectorAll('.nav-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.mode === mode);
    });

    document.getElementById('revisionView').classList.toggle('hidden', mode !== 'revision');
    document.getElementById('testView').classList.toggle('hidden', mode !== 'test');
    document.getElementById('resultsView').classList.toggle('hidden', mode !== 'results');

    if (mode === 'test') {
      TestEngine.initTestIntro(currentChapter, (result) => {
        switchMode('results');
      }, customSubset);
    } else if (mode === 'results') {
      const st = HubStorage.getChapterState(currentChapter.id);
      AnalyticsModule.renderResults(currentChapter, st.lastTestResult, {
        onRetakeFull: () => switchMode('test'),
        onRetrySubset: (subset) => switchMode('test', subset),
        onBackToRevision: () => switchMode('revision')
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.ChapterApp = { switchMode };
})();
