export default function ResultScreen({
  questions,
  selectedAnswers,
  onRestart,
}) {
  const score = questions.reduce((total, q, idx) => {
    return selectedAnswers[idx] === q.answer ? total + 1 : total;
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <section className="card result-card">
      <div className="result-header">
        <h2>Quiz Complete!</h2>
        <p className="score-display">
          Score: <strong>{score}</strong> / {questions.length} ({percentage}%)
        </p>
        <button type="button" className="btn btn-primary" onClick={onRestart}>
          Restart Quiz
        </button>
      </div>

      <div className="review-section">
        <h3>Answer Review</h3>
        <ul className="review-list">
          {questions.map((q, idx) => {
            const userChoice = selectedAnswers[idx];
            const isCorrect = userChoice === q.answer;
            const isTimedOut = userChoice === null || userChoice === undefined;

            return (
              <li
                key={q.id}
                className={`review-item ${
                  isCorrect ? "review-correct" : "review-wrong"
                }`}
              >
                <div className="review-top">
                  <span className="review-q-num">Q{idx + 1}.</span>
                  <span
                    className={`status-label ${
                      isCorrect ? "label-correct" : "label-wrong"
                    }`}
                  >
                    {isCorrect
                      ? "Correct"
                      : isTimedOut
                        ? "Wrong (Time Up)"
                        : "Wrong"}
                  </span>
                </div>

                <p className="review-question">{q.text}</p>

                <p className="review-answer">
                  Your answer:{" "}
                  <strong>
                    {isTimedOut ? "No answer" : q.options[userChoice]}
                  </strong>
                </p>

                {!isCorrect && (
                  <p className="review-correct-answer">
                    Correct answer: <strong>{q.options[q.answer]}</strong>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
