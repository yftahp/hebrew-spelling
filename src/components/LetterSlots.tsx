interface Slot {
  letter: string;
  guessed: string | null;
  correct: boolean;
}

interface LetterSlotsProps {
  slots: Slot[];
}

export default function LetterSlots({ slots }: LetterSlotsProps) {
  return (
    <div className="letter-slots" dir="rtl">
      {slots.map((slot, i) => {
        const state = slot.guessed === null ? "empty" : slot.correct ? "correct" : "wrong";
        return (
          <div key={i} className={`letter-slot ${state}`}>
            <span className="letter">{slot.guessed ?? ""}</span>
            <span className="underline" />
          </div>
        );
      })}
    </div>
  );
}
