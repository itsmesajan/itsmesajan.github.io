import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "../components/Reveal";
import { cn } from "../lib/utils";
import { useToast } from "../hooks/use-toast";
import { SITE, SOCIALS } from "../data/site";

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const contactInfo = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phoneHref}` },
  { icon: MapPin, label: "Location", value: SITE.location, href: null },
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      toast({
        title: "Form isn't set up yet",
        description: `Email ${SITE.name} directly at ${SITE.email} for now.`,
      });
      return;
    }

    const form = e.target;
    const formData = new FormData(form);

    if (formData.get("botcheck")) return; // honeypot triggered, silently drop

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", `New message from ${formData.get("name")} — portfolio site`);

    setIsSubmitting(true);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        toast({
          title: "Message sent!",
          description: "Thanks for reaching out — I'll get back to you soon.",
        });
        form.reset();
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch {
      toast({
        title: "Something went wrong",
        description: `Please try again, or email me directly at ${SITE.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="px-4 py-16 md:py-24">
      <div className="container">
        <Reveal className="label-mono mb-8">Contact</Reveal>
        <Reveal>
          <h1 className="font-display text-4xl uppercase leading-[0.95] md:text-6xl">
            Get in touch
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Have a project in mind or want to collaborate? Feel free to reach
            out — I'm always open to discussing new opportunities.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
          <Reveal className="space-y-10">
            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.label} className="flex items-start gap-4">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-sm text-muted-foreground">{info.label}</h3>
                      {info.href ? (
                        <a href={info.href} className="link-underline">
                          {info.value}
                        </a>
                      ) : (
                        <p>{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <h3 className="text-sm text-muted-foreground">Connect</h3>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <div>
                <label htmlFor="name" className="label-mono mb-2 block">
                  Your name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Jane Doe"
                  className="w-full border-b border-border bg-transparent py-3 outline-none transition-colors focus:border-foreground"
                />
              </div>

              <div>
                <label htmlFor="email" className="label-mono mb-2 block">
                  Your email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full border-b border-border bg-transparent py-3 outline-none transition-colors focus:border-foreground"
                />
              </div>

              <div>
                <label htmlFor="message" className="label-mono mb-2 block">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Hi Sajan, I'd like to talk about..."
                  className="w-full resize-none border-b border-border bg-transparent py-3 outline-none transition-colors focus:border-foreground"
                />
              </div>

              <button type="submit" disabled={isSubmitting} className={cn("btn-primary w-full")}>
                {isSubmitting ? "Sending..." : "Send message"}
                <Send size={16} />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
