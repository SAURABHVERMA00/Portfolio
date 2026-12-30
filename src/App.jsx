import { useEffect } from "react";
import { SITE } from "./data.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Stats from "./components/Stats.jsx";
import Beyond from "./components/Beyond.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useEffect(() => {
    document.title = `${SITE.name} | ${SITE.role}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", `${SITE.name} — ${SITE.typed.join(", ")}.`);
  }, []);

  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Experience />
        <Stats />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
