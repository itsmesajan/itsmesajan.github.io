import type { Metadata } from "next";
import { ProjectList } from "@/components/ProjectList";
import { PROJECTS } from "@/data/projects";
import { LIVE_COUNT } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Web development projects",
  description: `${PROJECTS.length} web projects by Sajan Maharjan, ${LIVE_COUNT} of them live: hotel, travel, e-commerce, restaurant, school and tool websites, with the stack behind each.`,
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <div className="page border-b border-line py-16 text-center sm:py-20">
        <div className="wrap">
          <h1 className="text-6xl sm:text-8xl">All projects</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">What each one does, what it is built with and why that choice was made.</p>
        </div>
      </div>
      <div className="wrap py-10 sm:py-14">
        <ProjectList projects={PROJECTS} />
      </div>
    </>
  );
}
