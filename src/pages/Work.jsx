import { useState } from "react";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import { cn } from "../lib/utils";
import { CLIENT_PROJECTS, PERSONAL_PROJECTS } from "../data/projects";

const filters = ["All", "Client Work", "Personal Projects"];

const Work = () => {
  const [active, setActive] = useState("All");

  const projects = [
    ...CLIENT_PROJECTS.map((p) => ({ ...p, group: "Client Work" })),
    ...PERSONAL_PROJECTS.map((p) => ({ ...p, group: "Personal Projects" })),
  ];

  const visible = projects.filter((p) => active === "All" || p.group === active);

  return (
    <>
      <section className="px-4 pb-8 pt-16 md:pt-24">
        <div className="container">
          <Reveal className="label-mono mb-8">Work</Reveal>
          <Reveal>
            <h1 className="font-display text-4xl uppercase leading-[0.95] md:text-6xl">
              Selected work
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              {CLIENT_PROJECTS.length}+ live sites for hotels, resorts, schools and
              NGOs, plus a handful of personal builds for learning and fun.
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-10 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className={cn(
                  "border px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-200",
                  active === filter
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/60 hover:text-foreground"
                )}
              >
                {filter}
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, i) => (
              <Reveal key={project.id} delay={(i % 3) * 80}>
                <ProjectCard project={project} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Work;
