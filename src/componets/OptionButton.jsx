const LETTERS = ["A", "B", "C", "D"];

export default function OptionButton({ label, index, onClick }) {
  return (
    <button type="button" className="option-btn" onClick={onClick}>
      <span className="option-letter">{LETTERS[index]}</span>
      <span className="option-label">{label}</span>
    </button>
  );
}
