// Shared theme toggle: dark by default, remembered choice.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("django-theme"); } catch (e) { /* private mode */ }
  if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("django-theme", next); } catch (e) { /* ignore */ }
    });
  });
})();
