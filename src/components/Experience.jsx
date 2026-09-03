import Reveal from "./Reveal";
import { EXPERIENCE } from "../data/experience";

const Experience = () => {
  return (
    <section id="experience" className="section-pad border-t border-border px-4">
      <div className="container">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-16">
          <span className="label-mono">02 &mdash; Experience</span>
          <span className="font-display uppercase tracking-wide text-muted-foreground">
            {EXPERIENCE.company}
          </span>
        </Reveal>

        <div className="divide-y divide-border border-t border-border">
          {EXPERIENCE.roles.map((role, i) => (
            <Reveal
              key={role.title}
              delay={i * 100}
              className="grid grid-cols-1 gap-3 py-8 md:grid-cols-[1fr_2fr] md:gap-8"
            >
              <div>
                <p className="label-mono">{role.period}</p>
              </div>
              <div>
                <h3 className="font-display text-xl uppercase tracking-wide md:text-2xl">
                  {role.title}
                </h3>
                <p className="mt-2 max-w-2xl text-muted-foreground">{role.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
