import Link from "next/link";
import { SITE } from "@/data/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const item = "min-h-11 items-center px-1.5 text-muted hover:text-accent-text sm:px-2.5";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-2">
        <Link href="/" className="inline-flex min-h-11 items-center py-1.5" aria-label={`${SITE.name}, home`}>
          <Logo className="h-9 sm:h-10" />
        </Link>
        <nav aria-label="Main" className="flex items-center text-sm font-semibold">
          <Link href="/#case-studies" className={`${item} hidden md:inline-flex`}>Case studies</Link>
          <Link href="/work/" className={`${item} inline-flex`}>Work</Link>
          <Link href="/design/" className={`${item} inline-flex`}>Design</Link>
          <Link href="/contact/" className={`${item} inline-flex`}>Contact</Link>
          <a href={SITE.resume} className={`${item} inline-flex`}>Résumé</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
