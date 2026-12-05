import OptionButton from "./OptionButton.jsx";

export default function QuestionCard({ question, onSelectOption }) {
  return (
    <div className="question-body">
      <h2 className="question-text">{question.text}</h2>

      <div className="options-grid">
        {question.options.map((optionText, index) => (
          <OptionButton
            key={`${question.id}-${index}`}
            label={optionText}
            index={index}
            onClick={() => onSelectOption(index)}
          />
        ))}
      </div>
    </div>
  );
}
