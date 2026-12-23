"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const SECONDS = [46, 58, 52, 64, 49, 55];

/**
 * Drifting columns of site screenshots: three on phones, six on wide screens.
 * Decorative: hidden from assistive tech and the tab order, because every project is also linked
 * from the sections below. Tiles stay clickable for pointer users.
 */
export function ScreenWall({ tiles }: { tiles: { id: string; title: string }[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="min-w-0">
      <div aria-hidden="true" data-paused={paused} className="wall grid h-60 grid-cols-3 items-start gap-3 overflow-hidden px-3 lg:h-[26rem] lg:grid-cols-6">
        {SECONDS.map((seconds, column) => {
          const own = tiles.filter((_, i) => i % SECONDS.length === column);
          return (
            <div key={seconds} className={`wall-col ${column % 2 ? "wall-reverse" : ""} ${column > 2 ? "hidden lg:block" : ""}`} style={{ animationDuration: `${seconds}s` }}>
              {/* The list is doubled so a -50% shift loops without a seam. */}
              {[...own, ...own].map((t, i) => (
                <Link key={i} href={`/work/${t.id}/`} tabIndex={-1} prefetch={false} title={t.title} className="mb-3 block overflow-hidden rounded-md border border-line hover:border-accent">
                  <Image src={`/wall/${t.id}.webp`} alt="" width={420} height={1500} loading="lazy" className="aspect-[3/4] h-auto w-full object-cover object-top" />
                </Link>
              ))}
            </div>
          );
        })}
      </div>
      <p className="py-1 text-center">
        <button type="button" onClick={() => setPaused(!paused)} className="link min-h-11 text-sm text-muted motion-reduce:hidden">
          {paused ? "Play the preview" : "Pause the preview"}
        </button>
      </p>
    </div>
  );
}
