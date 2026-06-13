const ROWS = [
  ["פ", "ם", "ן", "ו", "ט", "א", "ר", "ק"],
  ["ף", "ך", "ל", "ח", "י", "ע", "כ", "ג", "ד", "ש"],
  ["ץ", "ת", "צ", "מ", "נ", "ה", "ב", "ס", "ז"],
];

interface HebrewKeyboardProps {
  onLetter: (letter: string) => void;
  onDelete: () => void;
}

export default function HebrewKeyboard({ onLetter, onDelete }: HebrewKeyboardProps) {
  return (
    <div className="hebrew-keyboard" dir="rtl">
      {ROWS.map((row, r) => (
        <div key={r} className="keyboard-row">
          {row.map((letter) => (
            <button
              key={letter}
              className="key-button"
              onClick={() => onLetter(letter)}
            >
              {letter}
            </button>
          ))}
          {r === ROWS.length - 1 && (
            <button className="key-button key-delete" onClick={onDelete}>
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
