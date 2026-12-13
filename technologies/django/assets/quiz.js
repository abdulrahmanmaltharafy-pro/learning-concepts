// Shared quiz widget: each [data-quiz] block contains buttons .opt
// (one with data-correct="true") and a .feedback element.
document.querySelectorAll("[data-quiz]").forEach(function (quiz) {
  var feedback = quiz.querySelector(".feedback");
  quiz.querySelectorAll(".opt").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var ok = btn.dataset.correct === "true";
      quiz.querySelectorAll(".opt").forEach(function (b) {
        b.classList.remove("correct", "wrong");
        if (b.dataset.correct === "true") b.classList.add("correct");
      });
      if (!ok) btn.classList.add("wrong");
      if (feedback) feedback.classList.add("show");
    });
  });
});
