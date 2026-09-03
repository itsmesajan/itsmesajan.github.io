import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import ThemeToggle from "./ThemeToggle";
import ScrambleText from "./ScrambleText";
import Logo from "../assets/Logo.png";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const linkClass = ({ isActive }) =>
    cn(
      "label-mono transition-colors duration-200 hover:text-foreground",
      isActive && "text-foreground"
    );

  return (
    <header
      className={cn(
        "fixed top-0 z-40 w-full transition-all duration-300",
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "border-b border-transparent"
      )}
    >
      <nav className="container flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
          <img src={Logo} alt="Sajan Maharjan" className="h-8 w-auto md:h-9" />
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} className={linkClass} end={item.href === "/"}>
              <ScrambleText text={item.name} trigger="hover" duration={500} />
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <a href="/resume/" target="_blank" rel="noopener noreferrer" className="btn-outline">
            Resume
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 text-foreground"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "fixed inset-0 top-16 z-30 flex flex-col items-center justify-center gap-8 bg-background md:hidden",
          "transition-all duration-300",
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            className={({ isActive }) =>
              cn("font-display text-3xl uppercase", isActive ? "text-primary" : "text-foreground")
            }
            onClick={() => setIsMenuOpen(false)}
          >
            {item.name}
          </NavLink>
        ))}
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          onClick={() => setIsMenuOpen(false)}
        >
          Resume
        </a>
      </div>
    </header>
  );
};

export default Navbar;
