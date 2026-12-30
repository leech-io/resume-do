(function () {
  try {
    var stored = localStorage.getItem('resume-do:theme');
    var preference = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'dark';
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themePreference = preference;
  } catch (error) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
