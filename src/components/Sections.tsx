import { useMemo, useState, type ReactNode } from "react";
import {
  FiAward,
  FiChevronDown,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import DemoLogin from "./DemoLogin";
import { about, aboutFacts, education, experience, projects, site, skills, type Project } from "../content";

/** Old-site heading: big, bold, uppercase, last word in sand. */
export function SectionTitle({
  kicker,
  title,
  accent,
  children,
}: {
  kicker: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <header>
      <span className="kicker">{kicker}</span>
      <h2 className="page-heading">
        {title}
        {accent && <span>{accent}</span>}
      </h2>
      {children && <p className="sub">{children}</p>}
    </header>
  );
}

export function About() {
  return (
    <section id="about" className="section reveal">
      <SectionTitle kicker="01 · About" title="ABOUT " accent="ME">
        The short version, from requirements to release.
      </SectionTitle>
      <div className="card about-bio">
        <img src={site.photo} alt="Portrait of Carl Aragoncillo" loading="lazy" width={240} height={240} />
        <div>
          {about.map((p, i) =>
            i === 0 ? (
              <p key={i}>
                {p.split("Candor Medical")[0]}
                <b>Candor Medical</b>
                {p.split("Candor Medical")[1]}
              </p>
            ) : (
              <p key={i}>{p}</p>
            ),
          )}
        </div>
        <dl className="facts">
          {aboutFacts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" className="section reveal">
      <SectionTitle kicker="02 · Experience" title="EXPERIENCE">
        Click a role to see what I shipped.
      </SectionTitle>
      <ol className="timeline">
        {experience.map((r, i) => {
          const isOpen = open === i;
          const bodyId = `role-${i}`;
          return (
            <li key={r.title + r.company} className={`card role ${isOpen ? "open" : ""}`}>
              <button
                type="button"
                className="role-head"
                aria-expanded={isOpen}
                aria-controls={bodyId}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>
                  <span className="role-title">{r.title}</span>
                  <span className="co block">{r.company}</span>
                  <span className="sum block">{r.summary}</span>
                </span>
                <span className="dates">
                  {r.dates}
                  <FiChevronDown aria-hidden className="chev" />
                </span>
              </button>
              <div id={bodyId} className={`expand ${isOpen ? "open" : ""}`}>
                <div>
                  <ul>
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="card edu">
        <LuGraduationCap aria-hidden />
        <div>
          <b>{education.degree}</b>
          <br />
          <span>
            {education.school} · {education.dates}
          </span>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, onTag }: { p: Project; onTag: (tag: string) => void }) {
  const [showMore, setShowMore] = useState(false);
  const live = p.links.some((l) => !l.url.includes("github.com"));
  const hlId = `hl-${p.id}`;

  return (
    <article id={`project-${p.id}`} className="card lift project">
      <div className="cover">
        <img src={p.cover} alt={`${p.title} cover, rendered in Blender`} loading="lazy" width={960} height={600} />
        {live ? (
          <span className="badge">
            <i className="live" aria-hidden /> Live
          </span>
        ) : (
          <span className="badge">
            <FiLock aria-hidden /> Private repo
          </span>
        )}
      </div>
      <div className="pbody">
        <h3>
          {p.title}
          <small className="pdates">{p.dates}</small>
        </h3>
        <p className="tl">{p.tagline}</p>
        <p className="desc">{p.description}</p>

        <button
          type="button"
          className="hl-toggle"
          aria-expanded={showMore}
          aria-controls={hlId}
          onClick={() => setShowMore((v) => !v)}
        >
          {showMore ? "Hide" : "Show"} engineering highlights <FiChevronDown aria-hidden />
        </button>
        <div id={hlId} className={`expand hl ${showMore ? "open" : ""}`}>
          <ul>
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div className="pfoot">
        <div className="tags">
          {p.stack.map((t) => (
            <button key={t} type="button" className="tag" onClick={() => onTag(t)} title={`Find ${t} in my skills`}>
              {t}
            </button>
          ))}
        </div>

        <div className="actions">
          {p.links.map((l, i) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-btn ${i ? "alt" : ""}`}
            >
              {l.url.includes("github.com") ? <FiGithub aria-hidden /> : <FiExternalLink aria-hidden />}
              {l.label}
            </a>
          ))}
          {p.links.length === 0 && (
            <span className="private">
              <FiLock aria-hidden /> Code is private ·{" "}
              {p.demoOnRequest ? <a href="#contact">live demo on request</a> : "walkthrough on request"}
            </span>
          )}
        </div>
        {p.demo && <DemoLogin id={p.id} demo={p.demo} />}
        </div>
      </div>
    </article>
  );
}

export function Projects({ onTag }: { onTag: (tag: string) => void }) {
  return (
    <section id="projects" className="section reveal">
      <SectionTitle kicker="03 · Projects" title="PROJECTS">
        Things I've built on my own. Covers rendered in Blender. Click a stack tag to find it in Skills.
      </SectionTitle>
      <div className="grid3 projects-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} p={p} onTag={onTag} />
        ))}
      </div>
      <p className="more">
        Older experiments live on{" "}
        <a href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </p>
    </section>
  );
}

// "Express 5" should find "Express.js", "React 19" should find "React"
const norm = (s: string) => s.toLowerCase().replace(/\.js\b/g, "").replace(/[^a-z#+]/g, "");

export function Skills({ query, setQuery }: { query: string; setQuery: (q: string) => void }) {
  const [group, setGroup] = useState<string | null>(null);
  const q = norm(query);
  const firstWord = norm(query.trim().split(/\s+/)[0] ?? "");
  const visible = useMemo(() => {
    const match = (item: string) => {
      if (!q) return true;
      const n = norm(item);
      return n.includes(q) || n === firstWord;
    };
    return skills
      .filter((g) => !group || g.name === group)
      .map((g) => ({ ...g, hits: g.items.filter(match) }))
      .filter((g) => g.hits.length > 0);
  }, [group, q, firstWord]);

  return (
    <section id="skills" className="section reveal">
      <SectionTitle kicker="04 · Skills" title="SKILL" accent="SET">
        Filter by area or search. The tags on the project cards jump here too.
      </SectionTitle>

      <div className="tools">
        <label className="search">
          <span className="sr-only">Search skills</span>
          <FiSearch aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, e.g. Firebase" />
          {query && (
            <button type="button" className="clear" aria-label="Clear search" onClick={() => setQuery("")}>
              <FiX />
            </button>
          )}
        </label>
        <div className="filters" role="group" aria-label="Filter by area">
          {[null, ...skills.map((g) => g.name)].map((name) => (
            <button key={name ?? "all"} type="button" aria-pressed={group === name} onClick={() => setGroup(name)}>
              {name ?? "All"}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="empty">
          Nothing matches "{query}".{" "}
          <button type="button" onClick={() => setQuery("")}>
            Clear the search
          </button>
        </p>
      ) : (
        <div className="groups">
          {visible.map((g) => (
            <div key={g.name} className="card group">
              <h3>
                {g.name}
                <small>{g.hits.length}</small>
              </h3>
              <ul className="chips">
                {g.hits.map((s) => (
                  <li key={s} className={q ? "hit" : ""}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <h3 className="certs-h">Certificates</h3>
      <ul className="certs">
        {education.certificates.map((c) => (
          <li key={c.url}>
            <a className="card lift cert" href={c.url} target="_blank" rel="noopener noreferrer">
              <span className="cert-ico">
                <FiAward aria-hidden />
              </span>
              <span className="cert-txt">
                <b>{c.name}</b>
                <small>
                  {c.issuer} · {c.date}
                </small>
              </span>
              <span className="cert-go">
                View <FiExternalLink aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
