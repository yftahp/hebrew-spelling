interface SoundButtonProps {
  word: string;
}

export default function SoundButton({ word }: SoundButtonProps) {
  const speak = () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "he-IL";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button onClick={speak} className="sound-button" aria-label="Hear the word">
      🔊
    </button>
  );
}
