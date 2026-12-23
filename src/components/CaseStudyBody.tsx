import { Fragment } from "react";
import type { ArchStage, CaseStudy } from "@/data/case-studies";

function ArchDiagram({ flow }: { flow: ArchStage[] }) {
  return (
    <figure aria-label="System architecture, in request order" className="border border-line bg-surface p-4 sm:p-6">
      <figcaption className="label mb-4">System architecture</figcaption>
      <ol className="flex flex-col items-stretch lg:flex-row">
        {flow.map((stage, i) => (
          <Fragment key={stage.label}>
            {i > 0 && (
              <li aria-hidden="true" className="flex items-center justify-center px-2 py-1 font-mono text-accent-text">
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </li>
            )}
            <li className="flex min-w-0 flex-1 flex-col justify-center gap-2">
              <p className="label">{stage.label}</p>
              {stage.nodes.map((node) => (
                <div key={node.name} className="border border-line bg-bg p-3">
                  <p className="font-mono text-sm break-words text-accent-text">{node.name}</p>
                  <p className="mt-1 text-xs text-muted">{node.note}</p>
                </div>
              ))}
            </li>
          </Fragment>
        ))}
      </ol>
    </figure>
  );
}

function Points({ title, items, heading: Heading }: { title: string; items: string[]; heading: "h3" | "h4" }) {
  return (
    <div className="border-t border-line pt-4">
      <Heading className="label font-sans font-normal tracking-normal normal-case">{title}</Heading>
      <ul className="mt-3 space-y-2.5 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CaseStudyBody({ study, heading = "h4" }: { study: CaseStudy; heading?: "h3" | "h4" }) {
  return (
    <>
      <dl className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(study.layers).map(([layer, value]) => (
          <div key={layer} className="bg-bg p-3">
            <dt className="label">{layer}</dt>
            <dd className="mt-1 font-mono text-xs leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4">
        <ArchDiagram flow={study.flow} />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <Points title="Backend & data decisions" items={study.backend} heading={heading} />
        <Points title="Frontend & UX execution" items={study.frontend} heading={heading} />
        <Points title="Scale & impact" items={study.impact} heading={heading} />
      </div>
    </>
  );
}
