// Put your own image/GIF URLs or local files from `public/` here!
// Example: save happy.jpg, sad.jpg, love.jpg in `public/` and set "/happy.jpg", "/sad.jpg", "/love.jpg"
const MEDIA_CONFIG = {
  happy: {
    src: "https://i.pinimg.com/736x/95/88/fb/9588fb92cf04627cbd0f94b948ca6621.jpg",
    alt: "Custom starting picture",
  },
  sad: {
    src: "https://i.pinimg.com/1200x/6b/5b/16/6b5b161cdbe1687dc857e0b9391e96d0.jpg",
    alt: "Custom sad picture",
  },
  love: {
    src: "https://i.pinimg.com/736x/22/26/76/222676040a0241719db0a5d82eac6c42.jpg",
    alt: "Custom celebration picture",
  },
};

export default function CuteMascot({ mood = "happy" }) {
  const current = MEDIA_CONFIG[mood] || MEDIA_CONFIG.happy;

  if (!current.src) {
    return (
      <div className="custom-media-placeholder">
        Set your own image or GIF for <strong>{mood}</strong> in{" "}
        <code>src/components/CuteMascot.jsx</code>
      </div>
    );
  }

  return (
    <div className={`custom-media-box ${mood}-anim`}>
      <img src={current.src} alt={current.alt} className="custom-media-img" />
    </div>
  );
}