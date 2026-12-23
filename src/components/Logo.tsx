/**
 * The lion logo painted in the theme colour (the PNG is only used as a mask).
 * `full` includes the "Sajan Maharjan" line; without it the shape stays legible at header size.
 * Decorative: whatever wraps it carries the name.
 */
export function Logo({ full, className = "" }: { full?: boolean; className?: string }) {
  const mask = `url(/${full ? "logo-full" : "logo-mark"}.png) center / contain no-repeat`;
  return <span aria-hidden="true" className={`block aspect-[893/372] bg-(--logo) forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none ${className}`} style={{ mask, WebkitMask: mask }} />;
}
