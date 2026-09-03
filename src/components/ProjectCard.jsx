import { Link } from "react-router-dom";
import { ArrowUpRight, Github, ImageOff } from "lucide-react";
import BrowserFrame from "./BrowserFrame";

const ProjectCard = ({ project, index }) => {
  return (
    <div className="group">
      <Link to={`/work/${project.id}`} className="block">
        <BrowserFrame url={project.url}>
          <div className="relative aspect-[1440/900] overflow-hidden bg-card">
            {project.previewUnavailable ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                <ImageOff size={22} />
                <span className="label-mono">Preview unavailable</span>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-foreground/30 bg-background/90 text-foreground opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </BrowserFrame>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {typeof index === "number" && (
            <span className="label-mono pt-0.5">{String(index + 1).padStart(2, "0")}</span>
          )}
          <div>
            <Link to={`/work/${project.id}`} className="hover:text-primary">
              <h3 className="font-display uppercase tracking-wide">{project.title}</h3>
            </Link>
            <p className="text-sm text-muted-foreground">{project.category}</p>
          </div>
        </div>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} source on GitHub`}
            className="mt-0.5 text-foreground/60 transition-colors hover:text-primary"
          >
            <Github size={18} />
          </a>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{project.tools}</p>
    </div>
  );
};

export default ProjectCard;
