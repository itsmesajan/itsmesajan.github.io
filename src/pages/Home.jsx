import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import About from "../components/About";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Skills from "../components/Skills";
import Process from "../components/Process";
import FeaturedWork from "../components/FeaturedWork";
import CtaBanner from "../components/CtaBanner";

const TICKER_ITEMS = [
  "UI/UX DESIGN",
  "WEB DEVELOPMENT",
  "GRAPHIC DESIGN",
  "AVAILABLE FOR FREELANCE",
];

const Home = () => {
  return (
    <>
      <Hero />
      <Marquee items={TICKER_ITEMS} />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Process />
      <FeaturedWork />
      <CtaBanner />
    </>
  );
};

export default Home;
