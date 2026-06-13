import { useState } from "react";

const STORAGE_KEY = "hebrew-spelling-score";

export function useScore() {
  const [score, setScore] = useState(0);

  const add = (points: number) => setScore((s) => s + points);

  const save = () => localStorage.setItem(STORAGE_KEY, String(score));

  const load = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) setScore(Number(saved));
  };

  const reset = () => {
    setScore(0);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { score, add, save, load, reset };
}
