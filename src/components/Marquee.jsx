const Marquee = ({ items, className = "" }) => {
  const track = items.join(" — ") + " — ";

  return (
    <div className={`overflow-hidden border-y border-border py-5 ${className}`}>
      <div className="flex w-max animate-marquee whitespace-nowrap motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="px-4 font-display text-2xl uppercase tracking-tight text-muted-foreground md:text-4xl"
            aria-hidden={copy === 1}
          >
            {track}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
