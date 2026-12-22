(function () {
  const KEY = 'organic_chem_hub_v1';

  function loadAll() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : { theme: 'light', chapters: {} };
    } catch (e) {
      return { theme: 'light', chapters: {} };
    }
  }

  function saveAll(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getChapterState(chId) {
    const all = loadAll();
    if (!all.chapters[chId]) {
      all.chapters[chId] = {
        completedSections: [],
        cqAttempts: {},     // cqId -> chosenIdx
        bookmarks: [],      // cqId[]
        lastTestResult: null,
        bestScore: null,
        bestAccuracy: null,
        attemptsCount: 0
      };
      saveAll(all);
    }
    return all.chapters[chId];
  }

  function updateChapterState(chId, mutator) {
    const all = loadAll();
    if (!all.chapters[chId]) {
      all.chapters[chId] = {
        completedSections: [],
        cqAttempts: {},
        bookmarks: [],
        lastTestResult: null,
        bestScore: null,
        bestAccuracy: null,
        attemptsCount: 0
      };
    }
    mutator(all.chapters[chId]);
    saveAll(all);
    return all.chapters[chId];
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const all = loadAll();
    all.theme = theme;
    saveAll(all);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  function initTheme() {
    const all = loadAll();
    const theme = all.theme || 'light';
    applyTheme(theme);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }
  }

  function formatTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  window.HubStorage = {
    KEY,
    loadAll,
    saveAll,
    getChapterState,
    updateChapterState,
    initTheme,
    formatTime
  };
})();
