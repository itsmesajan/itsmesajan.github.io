import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyBody } from "@/components/CaseStudyBody";
import { Highlights } from "@/components/Highlights";
import { JsonLd } from "@/components/JsonLd";
import { StatusLabel, Tags } from "@/components/Status";
import { CASE_STUDIES } from "@/data/case-studies";
import { PROJECTS, findProject } from "@/data/projects";
import { SITE } from "@/data/site";
import { PERSON_ID } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).id);
  return { title: project?.title, description: project?.summary, alternates: { canonical: `/work/${project?.id}/` } };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS[index];
  if (!project) notFound();

  const study = CASE_STUDIES.find((s) => s.id === id);
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="wrap py-12 sm:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
                { "@type": "ListItem", position: 2, name: "Work", item: `${SITE.url}/work/` },
                { "@type": "ListItem", position: 3, name: project.title },
              ],
            },
            {
              "@type": "CreativeWork",
              name: project.title,
              description: project.summary,
              url: `${SITE.url}/work/${project.id}/`,
              image: project.image && `${SITE.url}${project.image}`,
              keywords: project.stack.join(", "),
              creator: { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: `${SITE.url}/` },
            },
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className="label">
        <Link href="/work/" className="link">Work</Link> / {project.group}
      </nav>
      <h1 className="mt-6 text-5xl sm:text-7xl">{project.title}</h1>
      <div className="mt-3"><StatusLabel status={project.status} /></div>
      <p className="mt-5 max-w-2xl text-lg text-muted">{project.summary}</p>

      <div className="mt-10 grid gap-8 border-y border-line py-8 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-2xl text-accent-text">Stack</h2>
          <Tags items={project.stack} />
        </div>
        <div>
          <h2 className="mb-3 text-2xl text-accent-text">Why this stack</h2>
          <p>{project.why}</p>
        </div>
      </div>

      {(project.url || project.github) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-primary">Visit live site ↗</a>}
          {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn">GitHub ↗</a>}
        </div>
      )}

      {project.highlights && <div className="mt-10 max-w-2xl"><Highlights items={project.highlights} /></div>}

      {study && (
        <section aria-label="Case study" className="mt-12">
          <CaseStudyBody study={study} heading="h3" />
        </section>
      )}

      {project.embed && project.url ? (
        <iframe src={project.url} title={`Live preview of ${project.title}`} loading="lazy" className="mt-10 h-[75vh] w-full border border-line bg-surface" />
      ) : project.shot ? (
        <figure className="mt-10">
          <div tabIndex={0} role="region" aria-label={`Full page screenshot of ${project.title}, scrollable`} className="max-h-[80vh] overflow-auto border border-line">
            <Image src={project.shot.src} alt={`Full page screenshot of ${project.title}`} width={project.shot.width} height={project.shot.height} className="h-auto w-full" />
          </div>
          <figcaption className="mt-2 text-sm">
            <a href={project.shot.src} target="_blank" rel="noreferrer" className="link">Open full screenshot ↗</a>
          </figcaption>
        </figure>
      ) : project.image ? (
        <Image src={project.image} alt={`Screenshot of ${project.title}`} width={1440} height={900} className="mt-10 h-auto w-full border border-line" />
      ) : null}

      <nav aria-label="More projects" className="mt-16 flex justify-between gap-4 border-t border-line pt-6 text-sm font-semibold">
        <Link href={`/work/${prev.id}/`} className="link min-w-0 truncate">← {prev.title}</Link>
        <Link href={`/work/${next.id}/`} className="link min-w-0 truncate text-right">{next.title} →</Link>
      </nav>
    </article>
  );
}
