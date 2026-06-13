import { useState, useEffect, useRef } from "react";
import type { Difficulty } from "../data/words";

const MULTIPLIER: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
const TIME_LIMIT = 20;
const BASE_SCORE = 100;
const DEDUCT_PER_SEC = 5;

export function useWordTimer(difficulty: Difficulty, active: boolean, resetKey: number) {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setElapsed(0);
  }, [resetKey]);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (!active) return;
    intervalRef.current = setInterval(() => {
      setElapsed((e) => Math.min(e + 1, TIME_LIMIT));
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [active]);

  const timeLeft = TIME_LIMIT - elapsed;

  const calcPoints = () => {
    const base = Math.max(0, BASE_SCORE - elapsed * DEDUCT_PER_SEC);
    return base * MULTIPLIER[difficulty];
  };

  return { timeLeft, calcPoints };
}
