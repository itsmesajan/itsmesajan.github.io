import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work/", "/design/", "/contact/", ...PROJECTS.map((p) => `/work/${p.id}/`)].map((path) => ({ url: `${SITE.url}${path}` }));
}
