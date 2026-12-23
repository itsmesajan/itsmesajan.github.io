type Props = {
  id: string;
  title: string;
  intro?: string;
  /** Lit gradient background, like a page of the portfolio deck. */
  page?: boolean;
  /** Deck layout: title and text in a left column, the work to the right. */
  side?: boolean;
  /** "h1" when this section is the whole page. */
  heading?: "h1" | "h2";
  children: React.ReactNode;
};

export function Section({ id, title, intro, page, side, heading: Heading = "h2", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-line py-16 sm:py-24 ${page ? "page" : ""}`}>
      <div className={`wrap ${side ? "grid items-start gap-10 lg:grid-cols-[17rem_1fr]" : ""}`}>
        <div className={side ? "min-w-0 lg:sticky lg:top-24" : ""}>
          <Heading id={`${id}-title`} className={side ? "text-5xl" : "text-5xl sm:text-6xl"}>{title}</Heading>
          {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
        </div>
        <div className={side ? "min-w-0" : "mt-10"}>{children}</div>
      </div>
    </section>
  );
}
