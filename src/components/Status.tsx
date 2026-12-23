import type { Status } from "@/data/projects";

const DOT: Record<Status, string> = { Live: "bg-ok", "In development": "bg-warn", Prototype: "bg-accent", Archived: "bg-muted" };

export function StatusLabel({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span aria-hidden="true" className={`size-2 rounded-full ${DOT[status]}`} />
      {status}
    </span>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  );
}
