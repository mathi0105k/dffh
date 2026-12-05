export default function StartScreen({
  totalQuestions,
  secondsPerQuestion,
  onStart,
}) {
  return (
    <section className="card start-card">
      <h2>Test Your React Knowledge</h2>
      <p className="start-description">
        Answer {totalQuestions} multiple-choice questions. You have{" "}
        <strong>{secondsPerQuestion} seconds</strong> for each question before
        it automatically moves to the next one.
      </p>

      <ul className="rules-list">
        <li>{totalQuestions} Questions</li>
        <li>{secondsPerQuestion}s Timer per Question</li>
        <li>Full Answer Review at the End</li>
      </ul>

      <button type="button" className="btn btn-primary" onClick={onStart}>
        Start Quiz
      </button>
    </section>
  );
}
