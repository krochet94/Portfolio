import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { FiCheck, FiDownload, FiGithub, FiMail } from "react-icons/fi";
import { deskHotspots, heroStats, site, typewriter } from "../content";
import { goTo, webglAvailable } from "../hooks";

const DeskScene = lazy(() => import("./DeskScene"));

/** The old site's typewriter, without the library. */
function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }
    let w = 0;
    let c = 0;
    let deleting = false;
    let t = 0;
    const tick = () => {
      const word = words[w];
      setText(word.slice(0, c));
      let delay = deleting ? 40 : 80;
      if (!deleting && c < word.length) c++;
      else if (deleting && c > 0) c--;
      else if (!deleting) {
        deleting = true;
        delay = 1600;
      } else {
        deleting = false;
        w = (w + 1) % words.length;
      }
      t = window.setTimeout(tick, delay);
    };
    tick();
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

export default function Hero() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [use3d] = useState(webglAvailable);
  const [copied, setCopied] = useState(false);
  const typed = useTypewriter(typewriter);

  const select = useCallback((id: string) => {
    const spot = deskHotspots[id];
    if (spot) goTo(spot.target);
  }, []);
  const onReady = useCallback(() => setReady(true), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <span className="pill">
          <i aria-hidden /> Healthtech · Full-stack · Remote
        </span>
        <p className="greet">
          Hi!{" "}
          <span className="wave" role="img" aria-label="waving hand">
            👋🏻
          </span>{" "}
          I am
        </p>
        <h1 className="hero-name">{site.name.toUpperCase()}</h1>
        <p className="typer" aria-label={site.role}>
          <span aria-hidden>{typed}</span>
          <span className="cursor" aria-hidden />
        </p>
        <p className="tagline">{site.tagline}</p>

        <dl className="stats">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="num">{s.value}</dd>
              <dd className="lbl">{s.label}</dd>
            </div>
          ))}
        </dl>

        <div className="quick">
          <a href={site.cvUrl} target="_blank" rel="noopener noreferrer">
            <FiDownload aria-hidden /> Résumé
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden /> GitHub
          </a>
          <button type="button" onClick={copyEmail}>
            {copied ? <FiCheck aria-hidden /> : <FiMail aria-hidden />}
            <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
          </button>
        </div>
      </div>

      <div>
        <div className="desk">
          {/* Blender poster shows instantly; the live 3D desk fades in over it */}
          <img
            src={site.poster}
            alt="Carl's desk, modelled in Blender: a laptop, a phone on a stand, lab test tubes, a pill bottle, lesson-plan books and a mug"
            className="poster"
            style={{ opacity: ready ? 0 : 1 }}
            fetchPriority="high"
          />
          {use3d && (
            <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ready ? 1 : 0 }}>
              <Suspense fallback={null}>
                <DeskScene hovered={hovered} onHover={setHovered} onSelect={select} onReady={onReady} />
              </Suspense>
            </div>
          )}
        </div>
        {!use3d && (
          <div className="desk-chips">
            {Object.entries(deskHotspots).map(([id, spot]) => (
              <button key={id} type="button" className="desk-label" onClick={() => select(id)}>
                <span className="dot" aria-hidden /> {spot.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <a
        className="scroll-cue"
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          goTo("about");
        }}
      >
        SCROLL
        <span aria-hidden />
      </a>
    </section>
  );
}
