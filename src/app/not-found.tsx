import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DESIGN_SETS } from "@/data/design";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Page not found" };

const DOORS = [
  { href: "/work/", title: "Web projects", note: `${PROJECTS.length} sites and apps`, image: "/work/bloom-hospitality.webp" },
  { href: "/design/", title: "Graphic design", note: `${DESIGN_SETS.reduce((n, s) => n + s.pieces.length, 0)} pieces`, image: "/design/nhu-set.webp" },
];

export default function NotFound() {
  return (
    <>
      <div className="page border-b border-line py-16 text-center sm:py-24">
        <div className="wrap">
          <p aria-hidden="true" className="display text-[clamp(9rem,34vw,21rem)] leading-[0.82] text-accent-text">404</p>
          <h1 className="mt-6 text-4xl sm:text-6xl">This page is not here</h1>
          <p className="mx-auto mt-4 max-w-md text-muted">The link may be old or typed wrong. Head home, or pick up from one of these.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">Back to home</Link>
            <Link href="/contact/" className="btn">Contact me</Link>
            <a href={SITE.resume} className="btn">Résumé</a>
          </div>
        </div>
      </div>

      <ul className="wrap grid gap-6 py-12 sm:grid-cols-2 sm:py-16">
        {DOORS.map((d) => (
          <li key={d.href}>
            <Link href={d.href} className="group block overflow-hidden rounded-lg border border-line bg-surface hover:border-accent">
              <Image src={d.image} alt="" width={800} height={500} className="aspect-[16/9] w-full object-cover object-top" />
              <span className="flex flex-wrap items-baseline justify-between gap-2 p-4">
                <span className="display text-2xl group-hover:text-accent-text">{d.title}</span>
                <span className="text-sm text-muted">{d.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
