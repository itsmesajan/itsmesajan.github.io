import { DESIGN_SETS } from "@/data/design";
import { PROJECTS, TYPES } from "@/data/projects";
import { EDUCATION, EXPERIENCE, SITE, SKILLS, SOCIALS } from "@/data/site";
import { DESCRIPTION } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain-text summary of the site for AI answer engines, built from the same data as the pages. */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${DESCRIPTION}`,
    "",
    "## Contact",
    `- [Contact form](${SITE.url}/contact/)`,
    `- Email: ${SITE.email}`,
    `- Location: ${SITE.location}`,
    `- [Résumé](${SITE.resume})`,
    ...SOCIALS.map((s) => `- [${s.name}](${s.href})`),
    "",
    "## Experience",
    ...EXPERIENCE.map((job) => `- ${job.title}, ${job.company}, ${job.period}: ${job.description}`),
    "",
    "## Education",
    ...EDUCATION.map((e) => `- ${e.program}, ${e.institution}, ${e.period}`),
    "",
    "## Skills",
    ...SKILLS.map((g) => `- ${g.title}: ${g.items.join(", ")}`),
    "",
    "## Projects",
    ...TYPES.flatMap((type) => [
      "",
      `### ${type}`,
      ...PROJECTS.filter((p) => p.type === type).map((p) => `- [${p.title}](${SITE.url}/work/${p.id}/): ${p.summary} Status: ${p.status}.`),
    ]),
    "",
    "## Graphic design",
    `- [Design gallery](${SITE.url}/design/): ${DESIGN_SETS.reduce((n, s) => n + s.pieces.length, 0)} pieces across logos, social campaigns, print, photography and web design.`,
  ];
  return new Response(`${lines.join("\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
