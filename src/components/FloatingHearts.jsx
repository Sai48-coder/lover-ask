import { useEffect, useState } from "react";

const HEARTS = ["❤️", "💕", "💖", "💗", "💓"];

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = `${Date.now()}-${Math.random()}`;
      const newHeart = {
        id,
        emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
        left: `${Math.random() * 100}vw`,
        fontSize: `${Math.random() * 18 + 14}px`,
        duration: `${Math.random() * 3 + 4}s`,
      };

      setHearts((prev) => [...prev.slice(-25), newHeart]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((item) => item.id !== id));
      }, 7000);
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            fontSize: heart.fontSize,
            animationDuration: heart.duration,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </>
  );
}
