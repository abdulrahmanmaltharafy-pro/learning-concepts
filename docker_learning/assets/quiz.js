// Reusable instant-feedback quiz widget.
// Usage: <fieldset class="quiz" data-answer="B" data-correct="..." data-wrong="...">
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.quiz[data-answer]').forEach((quiz) => {
    const feedback = quiz.querySelector('.feedback');
    if (!feedback) return;

    quiz.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.addEventListener('change', () => {
        const isCorrect = input.value === quiz.dataset.answer;
        feedback.className = `feedback ${isCorrect ? 'good' : 'bad'}`;
        feedback.textContent = isCorrect
          ? (quiz.dataset.correct || 'أحسنت — إجابة صحيحة.')
          : (quiz.dataset.wrong || 'ليست الإجابة الصحيحة. جرّب مرة أخرى.');
      });
    });
  });
});
