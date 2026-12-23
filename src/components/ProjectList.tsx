"use client";

import Link from "next/link";
import { useState } from "react";
import { TYPES, type Project, type ProjectType } from "@/data/projects";
import { FilterTiles } from "./FilterTiles";
import { Highlights } from "./Highlights";
import { Shot } from "./Shot";
import { StatusLabel, Tags } from "./Status";

const anchor = (type: string) => type.toLowerCase().replaceAll(" ", "-");

export function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectType | "All">("All");
  const [liveOnly, setLiveOnly] = useState(false);

  const pool = liveOnly ? projects.filter((p) => p.status === "Live") : projects;
  const of = (type: ProjectType | "All") => (type === "All" ? pool : pool.filter((p) => p.type === type));
  // Live work first inside each section.
  const sections = (active === "All" ? TYPES : [active])
    .map((type) => ({ type, items: of(type).toSorted((a, b) => Number(b.status === "Live") - Number(a.status === "Live")) }))
    .filter((s) => s.items.length > 0);

  return (
    <>
      <FilterTiles label="Filter projects" names={TYPES} active={active} onChange={setActive} count={(t) => of(t).length} className="sm:grid-cols-4" />
      <label className="mx-auto mt-6 flex w-fit cursor-pointer items-center gap-2 py-2 font-semibold">
        <input type="checkbox" checked={liveOnly} onChange={(e) => setLiveOnly(e.target.checked)} className="size-5 accent-[var(--accent)]" />
        Live sites only
      </label>

      <div className="mt-6">
        {sections.length === 0 && <p className="text-center text-muted">No live projects of this kind yet.</p>}
        {sections.map(({ type, items }) => (
          <section key={type} id={anchor(type)} aria-labelledby={`${anchor(type)}-title`} className="border-t border-line py-12">
            <h2 id={`${anchor(type)}-title`} className="text-4xl">
              {type} <span className="text-muted">{items.length}</span>
            </h2>
            <ul className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
              <li key={p.id} className="group flex min-w-0 flex-col">
                <Link href={`/work/${p.id}/`} tabIndex={-1} aria-hidden="true">
                  <Shot project={p} />
                </Link>
                <div className="mt-4 flex flex-wrap items-center gap-x-3">
                  <StatusLabel status={p.status} />
                  {p.group === "College projects" && <span className="text-sm text-muted">College project</span>}
                </div>
                <h3 className="mt-1 text-2xl">
                  <Link href={`/work/${p.id}/`} className="hover:text-accent-text">{p.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
                    {p.highlights && <div className="mt-3"><Highlights items={p.highlights} /></div>}
                <div className="mt-3">
                  <Tags items={p.stack} />
                </div>
                <p className="mt-3 text-sm">
                  <span className="text-muted">Why this stack: </span>
                  {p.why}
                </p>
                {(p.url || p.github) && (
                  <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 text-sm font-semibold">
                    {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="link">Live site ↗<span className="sr-only"> {p.title}</span></a>}
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="link">GitHub ↗<span className="sr-only"> {p.title}</span></a>}
                  </p>
                )}
              </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
