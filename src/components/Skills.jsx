import Reveal from "./Reveal";
import { SKILLS } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="section-pad border-t border-border px-4">
      <div className="container">
        <Reveal className="label-mono mb-16">04 &mdash; Skills &amp; tools</Reveal>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {SKILLS.map((group, i) => (
            <Reveal key={group.category} delay={i * 80}>
              <h3 className="label-mono">{group.category}</h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-foreground/90">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
