"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CATEGORIES, type DesignSet, type Piece } from "@/data/design";
import { FilterTiles } from "./FilterTiles";
import { Tags } from "./Status";

const src = (p: Piece) => `/design/${p.file}.webp`;

/** Range input over two stacked images. The "after" frame may be taller where sky was added, so "before" sits at the bottom. */
function Compare({ before, after }: { before: Piece; after: Piece }) {
  const [split, setSplit] = useState(50);
  return (
    <figure>
      <div className="relative overflow-hidden rounded-lg border border-line has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent" style={{ aspectRatio: `${after.width} / ${after.height}` }}>
        <Image src={src(after)} alt={after.alt} width={after.width} height={after.height} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-surface" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <Image src={src(before)} alt={before.alt} width={before.width} height={before.height} className="absolute bottom-0 h-auto w-full" />
        </div>
        <span aria-hidden="true" className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent" style={{ left: `${split}%` }} />
        <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label={`Show more of the original or the retouched photo: ${after.alt}`} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <figcaption className="label mt-2">
        Original on the left, retouched on the right. Drag, or use the arrow keys.
        {after.height / after.width > before.height / before.width && " The blank strip is where sky was added."}
      </figcaption>
    </figure>
  );
}

export function DesignGallery({ sets }: { sets: DesignSet[] }) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number] | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const visible = active === "All" ? sets : sets.filter((s) => s.category === active);
  // Everything the preview can step through, in page order. Before/after pairs have their own slider.
  const pieces = visible.filter((s) => s.id !== "retouching").flatMap((s) => s.pieces);
  const current = open === null ? undefined : pieces[open];

  const show = (piece: Piece) => {
    setOpen(pieces.indexOf(piece));
    dialog.current?.showModal();
  };
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + pieces.length) % pieces.length));
  const count = (list: DesignSet[]) => list.reduce((n, s) => n + s.pieces.length, 0);

  return (
    <>
      <FilterTiles label="Filter design work" names={CATEGORIES} active={active} onChange={setActive} count={(c) => count(c === "All" ? sets : sets.filter((s) => s.category === c))} className="sm:grid-cols-3 lg:grid-cols-6" />

      <div className="mt-10">
        {visible.map((set) => (
          <section key={set.id} id={set.id} aria-labelledby={`${set.id}-title`} className="grid items-start gap-6 border-t border-line py-12 lg:grid-cols-[17rem_1fr] lg:gap-10">
            <div className="min-w-0">
              <h2 id={`${set.id}-title`} className="text-4xl">{set.title}</h2>
              <p className="mt-3 text-muted">{set.summary}</p>
              <p className="mt-3 text-sm">
                <span className="text-muted">Why this approach: </span>
                {set.why}
              </p>
              {set.tools.length > 0 && (
                <div className="mt-4">
                  <Tags items={set.tools} />
                </div>
              )}
            </div>

            {set.id === "retouching" ? (
              <div className="grid min-w-0 items-start gap-5 md:grid-cols-2">
                {[0, 2].map((i) => (
                  <Compare key={set.pieces[i].file} before={set.pieces[i]} after={set.pieces[i + 1]} />
                ))}
              </div>
            ) : (
              <ul className="grid min-w-0 grid-cols-2 items-start gap-3 sm:grid-cols-3">
                {set.pieces.map((p) => (
                  <li key={p.file} className={p.wide ? "col-span-full sm:col-span-2" : undefined}>
                    <button type="button" onClick={() => show(p)} aria-haspopup="dialog" className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line shadow-lg shadow-black/30 hover:border-accent">
                      <Image src={src(p)} alt={p.alt} width={p.width} height={p.height} className={p.crop ? "aspect-[3/4] h-auto w-full object-cover object-top" : "h-auto w-full"} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Native dialog: focus trap, Esc and focus return come with the platform. */}
      <dialog
        ref={dialog}
        aria-label="Design preview"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto w-[min(64rem,94vw)] rounded-lg border border-line bg-bg p-0 text-fg backdrop:bg-black/80"
      >
        {current && open !== null && (
          <div className="p-3 sm:p-4">
            <div tabIndex={current.crop ? 0 : -1} className="max-h-[72vh] overflow-auto">
              {/* shortcut: plain <img> keeps natural sizing inside the scroll box; images are already compressed. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(current)} alt={current.alt} width={current.width} height={current.height} className={current.crop ? "mx-auto h-auto w-full max-w-xl" : "mx-auto h-auto max-h-[72vh] w-auto max-w-full"} />
            </div>
            <p aria-live="polite" className="mt-3 text-sm">{current.alt}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="label">{open + 1} of {pieces.length}</span>
              <span className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="btn">Previous</button>
                <button type="button" onClick={() => step(1)} className="btn">Next</button>
                <button type="button" onClick={() => dialog.current?.close()} className="btn">Close</button>
              </span>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
