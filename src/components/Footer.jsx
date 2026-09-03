import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";
import { SITE, SOCIALS } from "../data/site";

const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/">
            <img src={Logo} alt="Sajan Maharjan" className="h-8 w-auto" />
          </Link>
          <p className="label-mono mt-2">{SITE.role}</p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {SOCIALS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline label-mono hover:text-foreground"
            >
              {social.name}
            </a>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <p className="label-mono">
            &copy; {new Date().getFullYear()} {SITE.name}
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center border border-border text-foreground/70 transition-colors hover:text-primary hover:border-primary/40"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
