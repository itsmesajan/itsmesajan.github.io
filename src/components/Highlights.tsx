import Image from "next/image";
import type { Project } from "@/data/projects";

export function Highlights({ items }: { items: NonNullable<Project["highlights"]> }) {
  return (
    <>
      <p className="text-sm font-semibold text-accent-text">Popular apps</p>
      <ul aria-label="Popular apps" className="mt-2 grid grid-cols-2 gap-3">
        {items.map((h) => (
          <li key={h.url} className="min-w-0">
            <a href={h.url} target="_blank" rel="noreferrer" className="block hover:text-accent-text">
              <Image src={h.image} alt="" width={800} height={500} className="h-auto w-full rounded-lg border border-line" />
              <span className="mt-1 block text-sm font-semibold">{h.title} ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
