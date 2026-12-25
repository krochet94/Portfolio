import { useEffect, useState } from "react";
import { FiArrowUp, FiDownload } from "react-icons/fi";
import Hero from "./components/Hero";
import Contact from "./components/Contact";
import Particles from "./components/Particles";
import { About, Experience, Projects, Skills } from "./components/Sections";
import { site } from "./content";
import { goTo, useActiveSection, useReveal, useScroll } from "./hooks";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
const IDS = ["home", ...NAV.map((n) => n.id)];

export default function App() {
  const active = useActiveSection(IDS);
  const { progress, scrolled } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [skillQuery, setSkillQuery] = useState("");
  useReveal();

  // a shared link like /Portfolio/#projects lands on that section
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setTimeout(() => goTo(id), 300);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const nav = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    goTo(id);
  };

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <Particles />

      <header className={`site-nav ${scrolled ? "sticky" : ""} ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={nav("home")} aria-label="Krochet, back to top">
          <img src={site.logo} className="logo" alt="Krochet" width={96} height={32} />
        </a>
        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav aria-label="Sections">
          <ul id="nav-links" className="nav-links">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={nav(n.id)} aria-current={active === n.id ? "true" : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a className="cv-btn" href={site.cvUrl} target="_blank" rel="noopener noreferrer">
                <FiDownload aria-hidden /> CV
              </a>
            </li>
          </ul>
        </nav>
        <div className="progress" style={{ width: `${progress * 100}%` }} aria-hidden />
      </header>

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects
          onTag={(tag) => {
            setSkillQuery(tag);
            goTo("skills");
          }}
        />
        <Skills query={skillQuery} setQuery={setSkillQuery} />
        <Contact />
      </main>

      <footer className="site-footer">
        <p>
          Portfolio by {site.name} · Copyright © {new Date().getFullYear()} krochet
        </p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goTo("home");
          }}
        >
          <FiArrowUp aria-hidden /> Back to top
        </a>
      </footer>
    </>
  );
}
