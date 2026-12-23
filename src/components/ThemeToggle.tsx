"use client";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the choice just is not remembered.
    }
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between dark and light theme" className="ml-1 inline-flex size-11 items-center justify-center text-base hover:text-accent-text">
      <span aria-hidden="true">◐</span>
    </button>
  );
}
