import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const CtaBanner = () => {
  return (
    <section className="section-pad border-t border-border px-4">
      <div className="container">
        <Reveal className="flex flex-col items-start gap-8">
          <h2 className="font-display text-4xl uppercase leading-[0.95] md:text-6xl">
            Have a project
            <br />
            in mind?
          </h2>
          <Link to="/contact" className="link-arrow group text-base">
            Start a conversation
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default CtaBanner;
