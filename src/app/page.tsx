import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CaseStudyBody } from "@/components/CaseStudyBody";
import { Contact } from "@/components/Contact";
import { CopyEmail } from "@/components/CopyEmail";
import { JsonLd } from "@/components/JsonLd";
import { Logo } from "@/components/Logo";
import { Playground } from "@/components/Playground";
import { ScreenWall } from "@/components/ScreenWall";
import { Section } from "@/components/Section";
import { Shot } from "@/components/Shot";
import { StatusLabel, Tags } from "@/components/Status";
import { CASE_STUDIES } from "@/data/case-studies";
import { DESIGN_SETS } from "@/data/design";
import { PROJECTS, findProject } from "@/data/projects";
import { EDUCATION, EXPERIENCE, SITE, SKILLS, SOCIALS } from "@/data/site";
import { DESCRIPTION, LIVE_COUNT, PERSON_ID, WEBSITE_ID } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const WALL = ["cg-academy", "sherpa", "manakamana", "greenmansion", "fpan", "bouddhavilasa", "riverbank", "daaas", "storiesofnepal", "lumbinipalace", "mollynepal", "pathofspirit"];
const MORE = ["sherpa", "greenmansion", "manakamana", "cg-academy", "daaas", "riverbank", "mollynepal", "bouddhavilasa"];

const CONTENTS = [
  ["case-studies", "Case studies"],
  ["sites", "Client sites"],
  ["design", "Design work"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const COLLEGE = PROJECTS.filter((p) => p.group === "College projects");
const ALL_PIECES = DESIGN_SETS.flatMap((s) => s.pieces);
// One finished piece from every set, so the home page shows the range.
const PIECES = DESIGN_SETS.flatMap((s) => s.pieces.filter((p) => p.caption !== "Before").slice(0, 1));

// Shown on the page and repeated as FAQPage data, so the two cannot drift apart.
const FAQ = [
  ["Who is Sajan Maharjan?", `${SITE.name} is a fullstack web developer and graphic designer from ${SITE.location}, working at Longtail e-media since 2021.`],
  ["What does Sajan Maharjan do?", "Websites and web apps with Next.js, React and Laravel, UI/UX design in Figma, and graphic design: logos, brand guidelines, social campaigns, menus and photo retouching."],
  ["What kind of projects are in this portfolio?", `${PROJECTS.length} web projects, ${LIVE_COUNT} of them live: hotels and resorts, travel companies, online shops, restaurants, schools, tools and organisations.`],
  ["Is Sajan Maharjan available for freelance work?", `Yes. Send a message through the contact form or write to ${SITE.email}.`],
];

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": WEBSITE_ID, url: `${SITE.url}/`, name: SITE.name, description: DESCRIPTION, inLanguage: "en", publisher: { "@id": PERSON_ID } },
    { "@type": "ProfilePage", url: `${SITE.url}/`, isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": PERSON_ID } },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      url: `${SITE.url}/`,
      description: DESCRIPTION,
      jobTitle: [SITE.role, "UI/UX and graphic designer"],
      email: `mailto:${SITE.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Sunakothi, Lalitpur", addressCountry: "NP" },
      worksFor: { "@type": "Organization", name: EXPERIENCE[0].company },
      alumniOf: { "@type": "CollegeOrUniversity", name: EDUCATION[0].institution },
      knowsAbout: SKILLS.flatMap((g) => g.items),
      sameAs: SOCIALS.map((s) => s.href),
    },
    { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function Home() {
  const api = PROJECTS.map(({ id, title, status, stack }) => ({ id, title, status, stack }));

  return (
    <>
      <JsonLd data={STRUCTURED_DATA} />
      {/* The deck's cover. */}
      <section aria-labelledby="hero-title" className="page overflow-hidden pt-8 sm:pt-12">
        <div className="wrap text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            {SITE.status}
          </p>
          <Logo full className="mx-auto mt-8 w-[min(25rem,76vw)]" />
          <h1 id="hero-title" className="mt-4 text-[clamp(4rem,21vw,15rem)] leading-[0.9]">
            <span className="sr-only">{SITE.name}, </span>Portfolio
          </h1>
          <div className="mt-3 flex justify-between gap-6 text-sm font-semibold tracking-wide text-accent-text sm:text-xl sm:tracking-widest">
            <p className="text-left">Graphic designer</p>
            <p className="text-right">{SITE.role}</p>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-muted">{SITE.tagline}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#case-studies" className="btn btn-primary">View system architecture &amp; work</a>
            <CopyEmail email={SITE.email} />
          </div>
        </div>
        <div className="mt-12">
          <ScreenWall tiles={WALL.map((id) => ({ id, title: findProject(id)!.title }))} />
        </div>
      </section>

      <Section id="experience" side title="Introduction" intro="A full-stack developer with a design background: the Figma and Adobe years feed straight into how I build interfaces.">
        <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
          <div>
            <h3 className="text-3xl text-accent-text">Experience</h3>
            <ol className="mt-4 space-y-6">
              {EXPERIENCE.map((job) => (
                <li key={job.title}>
                  <p className="font-semibold">{job.title}</p>
                  <p className="label">{job.company}, {job.period}</p>
                  <p className="mt-1 text-sm text-muted">{job.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-3xl text-accent-text">Education</h3>
            <ol className="mt-4 space-y-6">
              {EDUCATION.map((e) => (
                <li key={e.program}>
                  <p className="font-semibold">{e.program}</p>
                  <p className="label">{e.institution}, {e.period}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="label">College projects</span>
              {COLLEGE.map((p) => (
                <Link key={p.id} href={`/work/${p.id}/`} className="link font-semibold">{p.title.split(" — ")[0]}</Link>
              ))}
            </p>
          </div>
        </div>
      </Section>

      <nav aria-labelledby="contents-title" className="page border-t border-line py-16 text-center sm:py-20">
        <div className="wrap">
          <h2 id="contents-title" className="text-5xl sm:text-7xl">Contents</h2>
          <ol className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-8 sm:justify-between">
            {CONTENTS.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`} className="group block min-w-24">
                  <span aria-hidden="true" className="display block text-6xl text-accent-text sm:text-7xl">0{i + 1}</span>
                  <span className="mt-2 block font-semibold group-hover:underline">{label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <Section id="case-studies" title="Three systems, end to end">
        <div className="space-y-20">
          {CASE_STUDIES.map((study, i) => {
            const project = findProject(study.id)!;
            return (
              <article key={study.id} aria-labelledby={`case-${study.id}`}>
                <div className="group grid items-center gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
                  <div className="min-w-0">
                    <StatusLabel status={project.status} />
                    <h3 id={`case-${study.id}`} className="mt-2 text-4xl">{project.title}</h3>
                    <p className="mt-3 text-muted">{study.summary}</p>
                    <div className="mt-4">
                      <Tags items={project.stack} />
                    </div>
                    <p className="mt-4 text-sm">
                      <span className="text-muted">Why this stack: </span>
                      {project.why}
                    </p>
                    <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold">
                      <Link href={`/work/${study.id}/`} className="link">Project notes<span className="sr-only"> for {project.title}</span></Link>
                      {project.url ? <a href={project.url} target="_blank" rel="noreferrer" className="link">Live site ↗</a> : <span className="font-normal text-muted">Not launched yet</span>}
                      <span className="font-normal text-muted">Private repository</span>
                    </p>
                  </div>
                  <Link href={`/work/${study.id}/`} tabIndex={-1} aria-hidden="true" className="min-w-0">
                    <Shot project={project} scroll />
                  </Link>
                </div>
                <details className="mt-6 border-y border-line" open={i === 0}>
                  <summary className="flex min-h-12 cursor-pointer items-center font-semibold hover:text-accent-text">
                    System architecture and decisions
                  </summary>
                  <div className="pt-2 pb-6">
                    <CaseStudyBody study={study} />
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="sites" page side title="Client sites" intro="Hotels, resorts, schools and travel companies across Nepal.">
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {MORE.map((id) => {
            const project = findProject(id)!;
            return (
              <li key={id} className="group min-w-0">
                <Link href={`/work/${id}/`} className="block">
                  <Shot project={project} />
                  <span className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="display text-2xl group-hover:text-accent-text">{project.title}</span>
                    <StatusLabel status={project.status} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/work/" className="btn mt-12">See all {PROJECTS.length} projects</Link>
      </Section>

      <Section id="design" side title="Design work" intro="Logos, brand sheets, social campaigns, menus, product composites and photo retouching. I started as a graphic designer and still design what I build.">
        <ul className="columns-2 gap-3 md:columns-3">
          {PIECES.map((p) => (
            <li key={p.file} className="mb-3 break-inside-avoid">
              <Link href="/design/" className="block overflow-hidden rounded-lg border border-line shadow-lg shadow-black/30 hover:border-accent">
                <Image src={`/design/${p.file}.webp`} alt={p.alt} width={p.width} height={p.height} className={p.crop ? "aspect-[3/4] h-auto w-full object-cover object-top" : "h-auto w-full"} />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/design/" className="btn mt-9">See all {ALL_PIECES.length} design pieces</Link>
      </Section>

      <Section id="playground" page title="Poke a small API" intro="A rate limiter, a read cache and input validation, running in your browser. It is a simulation: no server is called and latencies are made up.">
        <Playground projects={api} />
      </Section>

      <Section id="skills" title="End-to-end technical matrix">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((group) => (
            <div key={group.title} className="bg-bg p-5">
              <h3 className="text-2xl text-accent-text">{group.title}</h3>
              <ul className="mt-4 space-y-2 font-mono text-sm">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" page side title="Common questions">
        <div className="space-y-8">
          {FAQ.map(([question, answer]) => (
            <div key={question}>
              <h3 className="text-2xl text-accent-text">{question}</h3>
              <p className="mt-2 max-w-2xl text-muted">{answer}</p>
            </div>
          ))}
        </div>
      </Section>

      <Contact />
    </>
  );
}
