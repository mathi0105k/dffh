import { useCallback, useState } from "react";
import { questions } from "./data/questions.js";
import StartScreen from "./components/StartScreen.jsx";
import ProgressBar from "./components/ProgressBar.jsx";
import Timer from "./components/Timer.jsx";
import QuestionCard from "./components/QuestionCard.jsx";
import ResultScreen from "./components/ResultScreen.jsx";

const SECONDS_PER_QUESTION = 30;

export default function App() {
  const [screen, setScreen] = useState("start"); // "start" | "quiz" | "result"
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);

  function handleStart() {
    setCurrentIndex(0);
    setSelectedAnswers([]);
    setScreen("quiz");
  }

  const advanceQuestion = useCallback(
    (chosenIndex) => {
      setSelectedAnswers((prev) => [...prev, chosenIndex]);

      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setScreen("result");
      }
    },
    [currentIndex]
  );

  function handleSelectOption(optionIndex) {
    advanceQuestion(optionIndex);
  }

  const handleTimeUp = useCallback(() => {
    advanceQuestion(null);
  }, [advanceQuestion]);

  const currentQuestion = questions[currentIndex];

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>React Quiz App</h1>
      </header>

      <main className="quiz-container">
        {screen === "start" && (
          <StartScreen
            totalQuestions={questions.length}
            secondsPerQuestion={SECONDS_PER_QUESTION}
            onStart={handleStart}
          />
        )}

        {screen === "quiz" && currentQuestion && (
          <section className="card quiz-card" aria-label="Quiz Question">
            <div className="quiz-top-bar">
              <ProgressBar
                current={currentIndex + 1}
                total={questions.length}
              />
              <Timer
                key={currentQuestion.id}
                duration={SECONDS_PER_QUESTION}
                onTimeUp={handleTimeUp}
              />
            </div>

            <QuestionCard
              question={currentQuestion}
              onSelectOption={handleSelectOption}
            />
          </section>
        )}

        {screen === "result" && (
          <ResultScreen
            questions={questions}
            selectedAnswers={selectedAnswers}
            onRestart={handleStart}
          />
        )}
      </main>
    </div>
  );
}
