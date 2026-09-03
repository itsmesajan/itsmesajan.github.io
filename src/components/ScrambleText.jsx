import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

// Cycles random characters before settling into the real text — a classic
// "text decode" reveal used on kinetic-typography agency sites.
const ScrambleText = ({ text, className, trigger = "mount", duration = 900 }) => {
  const [display, setDisplay] = useState(text);
  const frame = useRef(null);

  const scramble = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }

    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const revealCount = Math.floor(progress * text.length);

      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealCount) return text[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (trigger === "mount") scramble();
    return () => frame.current && cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span
      className={className}
      onMouseEnter={trigger === "hover" ? scramble : undefined}
    >
      {display}
    </span>
  );
};

export default ScrambleText;
