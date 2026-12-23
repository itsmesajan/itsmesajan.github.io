import Image from "next/image";
import type { Project } from "@/data/projects";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** Screenshot in a browser frame. With `scroll`, hovering or focusing the surrounding `.group` pans down the full page. */
export function Shot({ project, scroll }: { project: Project; scroll?: boolean }) {
  const full = scroll ? project.shot : undefined;
  return (
    <span className="block overflow-hidden rounded-lg border border-line bg-surface transition-colors group-hover:border-accent">
      <span aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="ml-2 min-w-0 truncate font-mono text-xs text-muted">{project.url ? host(project.url) : "preview build"}</span>
      </span>
      <span className="scroller block aspect-[16/10]">
        {full ? (
          <Image src={full.src} alt="" width={full.width} height={full.height} className="h-auto w-full" />
        ) : project.image ? (
          <Image src={project.image} alt="" width={800} height={500} className="h-full w-full object-cover object-top" />
        ) : (
          <span className="flex h-full items-center justify-center p-4 text-center text-sm text-muted">Screenshot not available</span>
        )}
      </span>
    </span>
  );
}
