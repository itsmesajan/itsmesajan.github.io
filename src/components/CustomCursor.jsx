import { useEffect, useRef } from "react";

// Ring cursor that lerps toward the pointer and grows over interactive
// elements. Skipped entirely on touch/coarse-pointer devices and when the
// visitor prefers reduced motion.
const CustomCursor = () => {
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const frame = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("has-custom-cursor");

    const handleMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const handleOver = (e) => {
      const interactive = e.target.closest("a, button, input, textarea");
      ringRef.current?.classList.toggle("cursor-hover", Boolean(interactive));
    };

    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(-50%, -50%) translate(${pos.current.x}px, ${pos.current.y}px)`;
      }
      frame.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    frame.current = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-8 w-8 rounded-full border border-white mix-blend-difference transition-[width,height] duration-200 [.has-custom-cursor_&]:block"
      aria-hidden="true"
    />
  );
};

export default CustomCursor;
