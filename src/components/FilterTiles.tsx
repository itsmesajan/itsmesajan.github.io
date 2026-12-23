type Props<T extends string> = {
  label: string;
  names: readonly T[];
  active: T | "All";
  onChange: (name: T | "All") => void;
  count: (name: T | "All") => number;
  className: string;
};

/** Big numbered filter tiles, shared by the Work and Design pages. */
export function FilterTiles<T extends string>({ label, names, active, onChange, count, className }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`grid grid-cols-2 items-start gap-2 text-center ${className}`}>
      {(["All", ...names] as const).map((c, i) => (
        <button key={c} type="button" aria-pressed={active === c} onClick={() => onChange(c)} className="h-full cursor-pointer rounded-lg border border-transparent px-2 py-3 hover:border-line aria-pressed:border-accent aria-pressed:bg-surface">
          <span aria-hidden="true" className="display block text-5xl text-accent-text">{i === 0 ? "All" : `0${i}`}</span>
          <span className="mt-2 block font-semibold">
            {c === "All" ? "Everything" : c} <span className="font-normal text-muted">{count(c)}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
