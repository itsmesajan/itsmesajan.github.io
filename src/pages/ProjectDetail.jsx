import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, ImageOff } from "lucide-react";
import Reveal from "../components/Reveal";
import LiveEmbed from "../components/LiveEmbed";
import ScreenshotActions from "../components/ScreenshotActions";
import { CLIENT_PROJECTS, PERSONAL_PROJECTS } from "../data/projects";

const ALL_PROJECTS = [...CLIENT_PROJECTS, ...PERSONAL_PROJECTS];

const ProjectDetail = () => {
  const { id } = useParams();
  const index = ALL_PROJECTS.findIndex((p) => p.id === id);
  const project = ALL_PROJECTS[index];

  if (!project) return <Navigate to="/work" replace />;

  const prev = ALL_PROJECTS[(index - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const next = ALL_PROJECTS[(index + 1) % ALL_PROJECTS.length];

  return (
    <>
      <section className="px-4 pb-8 pt-16 md:pt-24">
        <div className="container">
          <Reveal className="label-mono mb-8 flex items-center gap-2">
            <Link to="/work" className="hover:text-foreground">
              Work
            </Link>
            <span>/</span>
            <span className="text-foreground/70">{project.title}</span>
          </Reveal>

          <Reveal>
            <h1 className="font-display text-4xl uppercase leading-[0.95] md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">{project.description}</p>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6 border-t border-border pt-6"
          >
            <div>
              <p className="label-mono">Category</p>
              <p className="mt-1">{project.category}</p>
            </div>
            <div>
              <p className="label-mono">Stack</p>
              <p className="mt-1">{project.tools}</p>
            </div>

            <div className="ml-auto flex flex-wrap gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-outline">
                  Source
                  <Github size={15} />
                </a>
              )}
              <a href={project.url} target="_blank" rel="noreferrer" className="btn-primary">
                Visit live site
                <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1280px] overflow-hidden border-y border-border">
          {project.liveEmbed ? (
            <LiveEmbed url={project.url} title={project.title} />
          ) : project.previewUnavailable ? (
            <div className="flex h-[400px] w-full flex-col items-center justify-center gap-3 text-muted-foreground">
              <ImageOff size={28} />
              <p className="label-mono">Live preview currently unavailable</p>
            </div>
          ) : (
            <>
              <img
                src={project.fullImage}
                alt={`Full page screenshot of ${project.title}`}
                width={project.fullDims?.[0]}
                height={project.fullDims?.[1]}
                className="block w-full"
                loading="lazy"
              />
              <ScreenshotActions src={project.fullImage} filename={`${project.id}-screenshot.png`} />
            </>
          )}
        </div>
      </section>

      <section className="border-t border-border px-4 py-10">
        <div className="container flex items-center justify-between gap-4">
          <Link
            to={`/work/${prev.id}`}
            className="link-arrow group flex-1 justify-start truncate text-left"
          >
            <ArrowLeft size={14} className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="truncate">{prev.title}</span>
          </Link>
          <Link
            to={`/work/${next.id}`}
            className="link-arrow group flex-1 justify-end truncate text-right"
          >
            <span className="truncate">{next.title}</span>
            <ArrowRight size={14} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default ProjectDetail;
