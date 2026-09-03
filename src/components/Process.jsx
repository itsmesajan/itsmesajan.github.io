import Reveal from "./Reveal";
import { PROCESS } from "../data/process";

const Process = () => {
  return (
    <section id="process" className="section-pad border-t border-border px-4">
      <div className="container">
        <Reveal className="label-mono mb-16">05 &mdash; How I work</Reveal>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-4">
          {PROCESS.map((item, i) => (
            <Reveal
              key={item.step}
              delay={i * 100}
              className="border-t border-border py-8 pr-8 md:border-l md:border-t-0 md:first:border-l-0"
            >
              <span className="font-display text-4xl text-primary">{item.step}</span>
              <h3 className="mt-4 font-display uppercase tracking-wide">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
