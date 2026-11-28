import { useState } from "react";
import AskPage from "./components/AskPage";
import CelebrationPage from "./components/CelebrationPage";
import FloatingHearts from "./components/FloatingHearts";

// Replace YOUR_NUMERIC_CHAT_ID with your real numeric Telegram Chat ID (e.g., "123456789")
const TELEGRAM_BOT_TOKEN = "8384281135:AAE3ljNGUKV6RovmVclzuiPVZhkwILV3lTE";
const TELEGRAM_CHAT_ID = "YOUR_NUMERIC_CHAT_ID";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [senderName, setSenderName] = useState("");

  async function notifyYou(name, count) {
    const cleanName = name.trim() || "Someone";
    const time = new Date().toLocaleString();
    const message = `💕 YES Alert!\n👤 Name: ${cleanName}\n🙈 "No" clicks before Yes: ${count}\n🕒 Time: ${time}`;

    // Local browser notification (works on the device where it's clicked)
    if ("Notification" in window) {
      if (Notification.permission === "default") {
        await Notification.requestPermission();
      }
      if (Notification.permission === "granted") {
        new Notification(`${cleanName} clicked YES! 💕`, {
          body: `Said Yes after ${count} "No" click(s)!`,
        });
      }
    }

    // Telegram notification (sends directly to your @hue19_bot chat)
    if (
      TELEGRAM_BOT_TOKEN &&
      TELEGRAM_BOT_TOKEN !== "YOUR_BOT_TOKEN" &&
      TELEGRAM_CHAT_ID &&
      TELEGRAM_CHAT_ID !== "YOUR_NUMERIC_CHAT_ID" &&
      TELEGRAM_CHAT_ID !== "YOUR_CHAT_ID"
    ) {
      try {
        const res = await fetch(
          `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: TELEGRAM_CHAT_ID,
              text: message,
            }),
          },
        );
        const data = await res.json();
        if (!data.ok) {
          console.error("Telegram error:", data.description);
        }
      } catch (err) {
        console.error("Failed to send Telegram message:", err);
      }
    } else {
      console.warn(
        "Telegram token or chat ID is still using the placeholder value.",
      );
    }
  }

  async function handleYesClick() {
    await notifyYou(senderName, noClickCount);
    setAccepted(true);
  }

  function handleReplay() {
    setAccepted(false);
    setNoClickCount(0);
    setSenderName("");
  }

  return (
    <div className={`app-screen ${accepted ? "thank-you-screen" : ""}`}>
      <FloatingHearts />

      {accepted ? (
        <CelebrationPage
          senderName={senderName}
          noClickCount={noClickCount}
          onReplay={handleReplay}
        />
      ) : (
        <AskPage
          senderName={senderName}
          onNameChange={setSenderName}
          noClickCount={noClickCount}
          onNoClick={() => setNoClickCount((c) => c + 1)}
          onYesClick={handleYesClick}
        />
      )}
    </div>
  );
}
