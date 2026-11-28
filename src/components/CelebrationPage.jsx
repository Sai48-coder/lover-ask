import { useEffect, useState } from "react";
import CuteMascot from "./CuteMascot";

const CONFETTI_COLORS = [
  "#ff4d8d",
  "#ffb3c6",
  "#ffd166",
  "#ff758f",
  "#c77dff",
  "#ffffff",
];

export default function CelebrationPage({ senderName, noClickCount, onReplay }) {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const timers = [];

    for (let i = 0; i < 65; i++) {
      const spawnTimer = setTimeout(() => {
        const id = `${Date.now()}-${i}`;
        const size = Math.random() * 9 + 6;
        const piece = {
          id,
          width: `${size}px`,
          height: `${size * 0.6}px`,
          left: `${Math.random() * 100}vw`,
          backgroundColor:
            CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          duration: `${Math.random() * 2.2 + 2.3}s`,
        };

        setConfetti((prev) => [...prev, piece]);

        const removeTimer = setTimeout(() => {
          setConfetti((prev) => prev.filter((item) => item.id !== id));
        }, 4600);
        timers.push(removeTimer);
      }, i * 35);

      timers.push(spawnTimer);
    }

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <div className="celebration-layer" aria-hidden="true">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="confetti-piece"
            style={{
              width: piece.width,
              height: piece.height,
              left: piece.left,
              backgroundColor: piece.backgroundColor,
              animationDuration: piece.duration,
            }}
          />
        ))}
      </div>

      <main className="thank-you-card">
        <div className="love-badge">OFFICIAL LOVER STATUS ✨</div>
        <h2>Yay!! Thank you {senderName.trim() || "cutie"} Sach Ang ot! 💕</h2>
        <p className="love-note">
          {noClickCount > 0
            ? `Even after ${noClickCount} "No" click${noClickCount > 1 ? "s" : ""}, you still made the best choice. Date & iced coffee are on me! ☕💖`
            : "Every sweet moment feels even sweeter when I get to share it with you. Date Ot! ☕💖"}
        </p>

        <div className="gif-frame">
          <CuteMascot mood="love" />
        </div>

        <button type="button" className="replay-btn" onClick={onReplay}>
          Ask Again 🔄
        </button>
      </main>
    </>
  );
}