import { useRef, useState } from "react";
import CuteMascot from "./CuteMascot";

const NO_MESSAGES = [
  "Are you sure?? 🥺",
  "Think again please! 💔",
  "Don't do this to me... 😭",
  "I'll buy you snacks & iced coffee! ☕🍩",
  "Pretty please with a cherry on top? 🍒",
  "My heart is breaking... 😿",
  "Okay, you're just clicking No by accident right?",
  "Just click Yes already! 😩💕",
];

export default function AskPage({
  senderName,
  onNameChange,
  noClickCount,
  onNoClick,
  onYesClick,
}) {
  const [noPos, setNoPos] = useState(null);
  const [nameError, setNameError] = useState(false);
  const noBtnRef = useRef(null);

  function moveNoButton() {
    const btn = noBtnRef.current;
    const btnWidth = btn ? btn.offsetWidth : 110;
    const btnHeight = btn ? btn.offsetHeight : 42;
    const padding = 20;

    const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
    const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

    const randomX = Math.floor(Math.random() * (maxX - padding + 1)) + padding;
    const randomY = Math.floor(Math.random() * (maxY - padding + 1)) + padding;

    setNoPos({ left: `${randomX}px`, top: `${randomY}px` });
  }

  function handleNoPress() {
    const nextCount = noClickCount + 1;
    onNoClick();

    if (nextCount >= 6) {
      moveNoButton();
    }
  }

  function handleYesPress() {
    if (!senderName.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    onYesClick();
  }

  const yesFontSize = 16 + noClickCount * 6;
  const yesPadY = 12 + noClickCount * 4;
  const yesPadX = 28 + noClickCount * 8;
  const noScale = Math.max(0.55, 1 - noClickCount * 0.06);

  const currentNoLabel =
    noClickCount === 0
      ? "No"
      : NO_MESSAGES[(noClickCount - 1) % NO_MESSAGES.length];

  return (
    <div className="container">
      <div className="box">
        <div className="content-wrapper">
          <h1>
            {noClickCount === 0
              ? "Can you be my lover??"
              : "Please reconsider... will you be my lover?? 🥺"}
          </h1>

          <p className="sweet-quote">
            &ldquo;No matter how many times you click No, my heart is still
            stubbornly voting Yes.&rdquo;
          </p>

          <CuteMascot mood={noClickCount === 0 ? "happy" : "sad"} />

          <div className="name-field">
            <input
              type="text"
              className={`name-input ${nameError ? "input-error" : ""}`}
              placeholder="Enter your name first 💕"
              value={senderName}
              onChange={(e) => {
                onNameChange(e.target.value);
                if (nameError) setNameError(false);
              }}
            />
            {nameError && (
              <p className="error-text">
                Type your name first so I know who clicked! 🥺
              </p>
            )}
          </div>

          <div className="button-group">
            <button
              id="yesBtn"
              type="button"
              onClick={handleYesPress}
              style={{
                fontSize: `${yesFontSize}px`,
                padding: `${yesPadY}px ${yesPadX}px`,
              }}
            >
              Yes
            </button>

            <button
              ref={noBtnRef}
              id="noBtn"
              type="button"
              onClick={handleNoPress}
              style={{
                transform: `scale(${noScale})`,
                ...(noPos
                  ? { position: "fixed", left: noPos.left, top: noPos.top }
                  : {}),
              }}
            >
              {currentNoLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}