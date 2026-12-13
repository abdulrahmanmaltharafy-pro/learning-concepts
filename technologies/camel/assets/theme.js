// Shared theme toggle: dark by default (learner preference), remembered choice.
(function () {
  var KEY = "camel-theme";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* private mode */ }
  var initial = saved === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = initial;

  var label = function (theme) {
    return theme === "dark" ? "التبديل إلى النمط الفاتح" : "التبديل إلى النمط الداكن";
  };

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.setAttribute("aria-label", label(initial));
    btn.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      btn.setAttribute("aria-label", label(next));
      try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
    });
  });
})();
