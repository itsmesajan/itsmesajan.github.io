import Reveal from "./Reveal";
import { EDUCATION } from "../data/experience";

const Education = () => {
  return (
    <section id="education" className="section-pad border-t border-border px-4">
      <div className="container">
        <Reveal className="label-mono mb-16">03 &mdash; Education</Reveal>

        <Reveal className="max-w-3xl divide-y divide-border border-t border-border">
          {EDUCATION.map((edu) => (
            <div key={edu.program} className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[1fr_2fr] sm:gap-6">
              <p className="label-mono">{edu.period}</p>
              <div>
                <h3 className="font-medium">{edu.program}</h3>
                <p className="text-sm text-muted-foreground">{edu.institution}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Education;
