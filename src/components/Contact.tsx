import { SITE, SOCIALS } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { Section } from "./Section";

export function Contact({ heading }: { heading?: "h1" }) {
  return (
    <Section id="contact" heading={heading} title="Get in touch" intro="Have a role or a project in mind? Send a message or copy my email.">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <dl className="space-y-4">
            <div>
              <dt className="label">Email</dt>
              <dd className="mt-1 break-all"><a href={`mailto:${SITE.email}`} className="link">{SITE.email}</a></dd>
            </div>
            <div>
              <dt className="label">Phone</dt>
              <dd className="mt-1"><a href={`tel:${SITE.phoneHref}`} className="link">{SITE.phone}</a></dd>
            </div>
            <div>
              <dt className="label">Location</dt>
              <dd className="mt-1">{SITE.location}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            <CopyEmail email={SITE.email} />
            {SOCIALS.slice(0, 2).map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="btn">{s.name} ↗</a>
            ))}
            <a href={SITE.resume} className="btn">Résumé</a>
          </div>
        </div>
        <ContactForm to={SITE.email} />
      </div>
    </Section>
  );
}
