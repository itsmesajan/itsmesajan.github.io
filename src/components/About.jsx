import { Code, Palette, PenTool } from "lucide-react";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { ABOUT } from "../data/site";

const icons = [Code, PenTool, Palette];

const About = () => {
  return (
    <section id="about" className="section-pad border-t border-border px-4">
      <div className="container">
        <Reveal className="label-mono mb-16">01 &mdash; About</Reveal>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl uppercase leading-tight md:text-5xl">
              {ABOUT.heading}
            </h2>
            <div className="mt-8 space-y-4 text-muted-foreground">
              {ABOUT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {ABOUT.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>
                    <CountUp value={stat.value} className="font-display text-3xl text-primary" />
                  </dt>
                  <dd className="label-mono mt-1">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={150} className="space-y-8">
            {ABOUT.capabilities.map((cap, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div key={cap.title} className="flex gap-4 border-b border-border pb-8 last:border-0 last:pb-0">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-display uppercase tracking-wide">{cap.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{cap.description}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
