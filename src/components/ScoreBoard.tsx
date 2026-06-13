interface ScoreBoardProps {
  score: number;
  onSave: () => void;
  onLoad: () => void;
  onReset: () => void;
}

export default function ScoreBoard({ score, onSave, onLoad, onReset }: ScoreBoardProps) {
  return (
    <div className="score-board">
      <div className="score-display">ניקוד: <span className="score-value">{score}</span></div>
      <div className="score-actions">
        <button className="score-btn save-btn" onClick={onSave}>שמור</button>
        <button className="score-btn load-btn" onClick={onLoad}>טען</button>
        <button className="score-btn reset-btn" onClick={onReset}>אפס</button>
      </div>
    </div>
  );
}
