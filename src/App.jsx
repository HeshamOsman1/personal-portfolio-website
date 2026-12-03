import { useEffect, useState } from "react";
import {
  profile,
  pipeline,
  experience,
  projects,
  skillGroups,
  toolLabels,
  education,
  certificates,
} from "./data.js";
import ToolIcon from "./ToolIcon.jsx";
import { ART } from "./illustrations.jsx";

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

function Header({ theme, toggle }) {
  return (
    <header className="header">
      <a className="brand" href="#top">HO</a>
      <nav aria-label="Main">
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#certificates">Certificates</a>
        <a href="#contact">Contact</a>
      </nav>
      <button
        className="theme-btn"
        onClick={toggle}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Light mode" : "Dark mode"}
      >
        {theme === "dark" ? <Sun /> : <Moon />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div>
          <p className="kicker">{profile.title}</p>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.summary}</p>
          <div className="actions">
            <a className="btn primary" href={profile.cv} download>Download CV</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <img className="photo" src={profile.photo} alt="Portrait of Hesham Osman" width="400" height="366" />
      </div>

      <ol className="pipeline" aria-label="Tools I use across the delivery pipeline">
        {pipeline.map((p, i) => (
          <li key={p.stage} style={{ "--i": i }}>
            <span className="stage">{p.stage}</span>
            <span className="icon-row">
              {p.icons.map((k) => <ToolIcon key={k} name={k} size={22} />)}
            </span>
            <span className="tool">{p.tool}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map((e) => (
        <article className="job" key={e.role}>
          <div className="job-head">
            <h3>{e.role}, {e.org}</h3>
            <span className="period">{e.period}</span>
          </div>
          <ul>
            {e.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </article>
      ))}
    </section>
  );
}

const projectsUsing = (key) =>
  projects.filter((p) => p.tags.some(([, k]) => k === key));

function Skills({ selected, setSelected }) {
  const using = selected ? projectsUsing(selected) : [];
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p className="hint">Select a tool to see which of my projects use it.</p>
      <div className="skill-grid">
        {skillGroups.map((g) => {
          const Art = ART[g.art];
          return (
            <article className="skill-card" key={g.title}>
              <Art />
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.tools.map((k) => (
                  <li key={k}>
                    <button
                      type="button"
                      className="chip"
                      aria-pressed={selected === k}
                      onClick={() => setSelected(selected === k ? null : k)}
                    >
                      <ToolIcon name={k} />
                      {toolLabels[k]}
                    </button>
                  </li>
                ))}
              </ul>
              {g.extras && (
                <ul className="extras">
                  {g.extras.map((x) => <li key={x}>{x}</li>)}
                </ul>
              )}
            </article>
          );
        })}
      </div>
      <p className="selection" role="status" aria-live="polite">
        {selected &&
          (using.length
            ? <>{toolLabels[selected]} is used in {using.map((p) => p.title).join(", ")}. <a href="#projects">See projects</a></>
            : <>{toolLabels[selected]} is not used in the projects listed below.</>)}
      </p>
    </section>
  );
}

function Projects({ selected }) {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((p) => {
          const match = selected && p.tags.some(([, k]) => k === selected);
          const dim = selected && !match;
          return (
            <article className={`project${match ? " match" : ""}${dim ? " dim" : ""}`} key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul className="tags">
                {p.tags.map(([label, k]) => (
                  <li key={label} className={selected && k === selected ? "on" : ""}>
                    {k && <ToolIcon name={k} size={14} />}
                    {label}
                  </li>
                ))}
              </ul>
              <a className="textlink" href={p.link} target="_blank" rel="noreferrer">View on {p.linkLabel}</a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CertArt() {
  return (
    <svg className="art" viewBox="0 0 240 120" role="img" aria-label="Certificate illustration">
      <rect className="f" x="52" y="14" width="136" height="92" rx="8" />
      <path className="l" d="M70 36h64M70 50h44M70 64h30" />
      <path className="l" d="M158 80l-6 22 12-6 12 6-6-22" />
      <circle className="f" cx="164" cy="68" r="16" />
      <path className="l" d="M157 68l5 5 9-10" />
    </svg>
  );
}

function Certificates({ selected }) {
  return (
    <section id="certificates">
      <h2>Certificates</h2>
      <div className="certs">
        {certificates.map((c) => {
          const match = selected && c.tools.includes(selected);
          const dim = selected && !match;
          const href = c.credentialUrl || c.image;
          const thumb = c.image
            ? <img className="cert-img" src={c.image} alt={`${c.title} certificate`} loading="lazy" />
            : <CertArt />;
          return (
            <article className={`cert${match ? " match" : ""}${dim ? " dim" : ""}`} key={c.title}>
              {href ? (
                <a className="cert-thumb" href={href} target="_blank" rel="noreferrer" aria-label={`Open ${c.title} certificate`}>{thumb}</a>
              ) : (
                <div className="cert-thumb">{thumb}</div>
              )}
              <h3>{c.title}</h3>
              <p className="cert-meta">{c.issuer} <span aria-hidden="true">·</span> {c.date}</p>
              <p className="cert-text">{c.text}</p>
              <ul className="chips small">
                {c.tools.map((k) => (
                  <li key={k} className={`mini${selected === k ? " on" : ""}`} title={toolLabels[k]}>
                    <ToolIcon name={k} size={16} />
                    {toolLabels[k]}
                  </li>
                ))}
              </ul>
              {href && <a className="textlink" href={href} target="_blank" rel="noreferrer">{c.credentialUrl ? "View credential" : "View certificate"}</a>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      <ul className="edu">
        {education.map(([a, b, c]) => (
          <li key={a}>
            <strong>{a}</strong>
            <span>{b}</span>
            <span className="period">{c}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: "sending", text: "Sending your message..." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Request failed");
      setStatus({ state: "ok", text: "Message sent. I will reply to your email soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        state: "error",
        text: `Message not sent (${err.message}). Email me directly at ${profile.email}.`,
      });
    }
  }

  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className="contact-grid">
        <ul className="contact-list">
          <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><span>Phone</span><a href={`tel:${profile.phone}`}>{profile.phone}</a></li>
          <li><span>WhatsApp</span><a href={`https://wa.me/${profile.phone.replace("+", "")}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>
          <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">hesham-osman</a></li>
          <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">HeshamOsman1</a></li>
          <li><span>Location</span>{profile.location}</li>
        </ul>

        <form onSubmit={onSubmit}>
          <label>Name
            <input name="name" value={form.name} onChange={onChange} required maxLength={100} autoComplete="name" />
          </label>
          <label>Email
            <input name="email" type="email" value={form.email} onChange={onChange} required maxLength={150} autoComplete="email" />
          </label>
          <label>Message
            <textarea name="message" rows="5" value={form.message} onChange={onChange} required maxLength={3000} />
          </label>
          <button className="btn primary" type="submit" disabled={status.state === "sending"}>
            Send message
          </button>
          <p className={`status ${status.state}`} role="status" aria-live="polite">{status.text}</p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, toggle] = useTheme();
  const [selected, setSelected] = useState(null);
  return (
    <>
      <Header theme={theme} toggle={toggle} />
      <main>
        <Hero />
        <Experience />
        <Skills selected={selected} setSelected={setSelected} />
        <Projects selected={selected} />
        <Certificates selected={selected} />
        <Education />
        <Contact />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </footer>
    </>
  );
}
