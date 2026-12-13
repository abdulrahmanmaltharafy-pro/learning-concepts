(function () {
  var LESSON_KEY = 'docker-learning-theme';
  var DIAGRAM_KEY = 'archify-theme';
  var root = document.documentElement;

  function getSavedTheme() {
    try {
      return localStorage.getItem(LESSON_KEY);
    } catch (_) {
      return null;
    }
  }

  function setTheme(theme, persist) {
    if (theme !== 'light' && theme !== 'dark') theme = 'dark';
    root.setAttribute('data-theme', theme);

    try {
      if (persist) localStorage.setItem(LESSON_KEY, theme);
      localStorage.setItem(DIAGRAM_KEY, theme);
    } catch (_) {}

    document.querySelectorAll('[data-theme-sync]').forEach(function (element) {
      var attribute = element.tagName === 'IFRAME' ? 'src' : 'href';
      var current = element.getAttribute(attribute);
      if (!current) return;
      try {
        var url = new URL(current, window.location.href);
        url.searchParams.set('theme', theme);
        element.setAttribute(attribute, url.toString());
      } catch (_) {}
    });

    var button = document.querySelector('.theme-toggle');
    if (button) {
      var nextLabel = theme === 'dark' ? 'Light mode' : 'Dark mode';
      button.textContent = nextLabel;
      button.setAttribute('aria-label', 'Switch to ' + nextLabel.toLowerCase());
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  setTheme(getSavedTheme() || 'dark', false);

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
    document.body.appendChild(button);
    setTheme(root.getAttribute('data-theme') || 'dark', false);
  });
})();
