import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { CLIENT_PROJECTS } from "../data/projects";

const featured = CLIENT_PROJECTS.slice(0, 3);

const FeaturedWork = () => {
  return (
    <section id="work" className="section-pad border-t border-border px-4">
      <div className="container">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <span className="label-mono">06 &mdash; Selected work</span>
          <Link to="/work" className="link-arrow group">
            View all projects <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={i * 100}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
