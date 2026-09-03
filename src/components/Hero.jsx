import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import ScrambleText from "./ScrambleText";
import { ABOUT } from "../data/site";

const Hero = () => {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between px-4 pb-10 pt-8 md:min-h-[calc(100svh-5rem)] md:pb-14">
      <div className="container flex items-start justify-between">
        <p className="label-mono leading-relaxed">
          2023 &mdash; 2026.
          <br />
          DESIGNING &amp; BUILDING
          <br />
          FOR THE WEB
        </p>

        <ScrambleText
          text="SM."
          className="font-display text-4xl font-semibold tracking-tight md:text-6xl"
        />
      </div>

      <div className="container">
        <h1 className="font-display text-[13vw] font-semibold uppercase leading-[0.92] tracking-tight sm:text-[9vw] lg:text-[7.5vw]">
          Design that
          <br />
          reads clearly.
          <br />
          <span className="text-outline">Code that ships.</span>
        </h1>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm text-muted-foreground">
            I'm Sajan Maharjan &mdash; a UI/UX &amp; graphic designer turned
            web developer in Nepal. {ABOUT.stats[0].value} live sites shipped.
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <Link to="/work" className="link-arrow group">
              View work
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/contact" className="link-arrow group">
              Get in touch
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground sm:flex"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;
