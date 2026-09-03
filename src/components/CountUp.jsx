import { useEffect, useRef, useState } from "react";
import { useReveal } from "../hooks/useReveal";

// Animates the numeric portion of a stat value (e.g. "20+", "3+") from 0
// once it scrolls into view. Non-numeric values (e.g. "Nepal") pass through.
const CountUp = ({ value, className, duration = 1200 }) => {
  const match = value.match(/^(\d+)(.*)$/);
  const [display, setDisplay] = useState(match ? "0" + match[2] : value);
  const [ref, inView] = useReveal();
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current || !match) return;
    started.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target) + suffix);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};

export default CountUp;
