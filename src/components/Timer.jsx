import { useEffect, useRef, useState } from "react";

export default function Timer({ duration, onTimeUp }) {
  const [secondsLeft, setSecondsLeft] = useState(duration);
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0) {
      onTimeUpRef.current();
    }
  }, [secondsLeft]);

  return (
    <div
      className={`timer-badge ${secondsLeft <= 5 ? "timer-urgent" : ""}`}
      aria-live="polite"
    >
      {secondsLeft}s
    </div>
  );
}
