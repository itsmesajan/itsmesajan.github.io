import { SITE, SOCIALS } from "@/data/site";
import { Logo } from "./Logo";

/** The deck's closing page. */
export function Footer() {
  return (
    <footer className="page border-t border-line">
      <div className="wrap py-14 text-center sm:py-20">
        <p className="display text-7xl sm:text-9xl">Thank you</p>
        <Logo full className="mx-auto mt-8 w-56 sm:w-72" />
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 font-semibold">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noreferrer" className="link">{s.name}</a>
            </li>
          ))}
          <li><a href={SITE.resume} className="link">Résumé</a></li>
        </ul>
        <p className="label mt-6">© {new Date().getFullYear()} {SITE.name}</p>
      </div>
    </footer>
  );
}
