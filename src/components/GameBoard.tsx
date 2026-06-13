import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { words } from "../data/words";
import { useScore } from "../hooks/useScore";
import { useWordTimer } from "../hooks/useWordTimer";
import LetterSlots from "./LetterSlots";
import SoundButton from "./SoundButton";
import HebrewKeyboard from "./HebrewKeyboard";
import ScoreBoard from "./ScoreBoard";

export default function GameBoard() {
  const [index, setIndex] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);
  const scored = useRef(false);
  const { score, add, save, load, reset } = useScore();

  const shuffled = useMemo(
    () => [...words].sort(() => Math.random() - 0.5),
    []
  );

  const current = shuffled[index];

  const slots = current.word.split("").map((letter, i) => ({
    letter,
    guessed: guessed[i] ?? null,
    correct: guessed[i] === letter,
  }));

  const isComplete = guessed.length === current.word.length;
  const isCorrect = isComplete && slots.every((s) => s.correct);

  const { timeLeft, calcPoints } = useWordTimer(current.difficulty, !isComplete, index);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % shuffled.length);
    setGuessed([]);
    scored.current = false;
  }, []);

  const guess = useCallback(
    (letter: string) => {
      if (guessed.length >= current.word.length) return;
      setGuessed((prev) => [...prev, letter]);
    },
    [current.word, guessed.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Backspace") {
        setGuessed((p) => p.slice(0, -1));
      } else if (e.key.length === 1 && /[א-ת]/.test(e.key)) {
        guess(e.key);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guess]);

  useEffect(() => {
    if (isCorrect && !scored.current) {
      add(calcPoints());
      scored.current = true;
    }
  }, [isCorrect, add, calcPoints]);

  const timerColor = timeLeft > 10 ? "#1a8a3a" : timeLeft > 5 ? "#cc8800" : "#cc2222";

  return (
    <div className="game-board">
      <ScoreBoard score={score} onSave={save} onLoad={load} onReset={reset} />

      <div className="timer" style={{ color: timerColor }}>
        ⏱ {timeLeft}s
      </div>

      <div className="word-area">
        <LetterSlots slots={slots} />
        <SoundButton word={current.word} />
      </div>

      <div className="result" style={{ visibility: isComplete ? "visible" : "hidden" }}>
        {isCorrect ? `✅ נכון! +${calcPoints()} נקודות` : "❌ נסה שוב"}
      </div>

      <HebrewKeyboard onLetter={guess} onDelete={() => setGuessed((p) => p.slice(0, -1))} />

      <button onClick={next} className="next-button">
        מילה הבאה ←
      </button>
    </div>
  );
}
