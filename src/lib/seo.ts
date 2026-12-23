import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export const LIVE_COUNT = PROJECTS.filter((p) => p.status === "Live").length;
export const DESCRIPTION = `${SITE.name} is a fullstack web developer and UI/UX & graphic designer in Lalitpur, Nepal, with ${LIVE_COUNT} live projects for hotels, travel, shops and schools.`;
export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;
