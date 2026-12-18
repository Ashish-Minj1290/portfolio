import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { resume } from "../data/resume";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";

function Block({ title, children }) {
  return (
    <Reveal as="section" className="res-block">
      <h2>{title}</h2>
      {children}
    </Reveal>
  );
}

function Entry({ when, role, org, points }) {
  return (
    <div className="res-entry">
      <div className="res-entry__when tnum">{when}</div>
      <div>
        <div className="res-entry__role">{role}</div>
        {org && <div className="res-entry__org">{org}</div>}
        {points && (
          <ul>
            {points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const handleOf = (id) => profile.socials.find((s) => s.id === id)?.handle;

export default function Resume() {
  useDocumentTitle(
    "Résumé",
    `Résumé of ${profile.name} — B.Tech student at MNNIT Allahabad focused on machine learning, agentic AI and model validation.`
  );

  return (
    <section className="container section" aria-labelledby="resume-title">
      <SectionHeading
        id="resume-title"
        eyebrow="Résumé"
        title="My <em>résumé</em>"
        intro="Download the PDF, or print this page — it's styled to produce a clean, ink-friendly document."
      />

      <div className="res-actions">
        <a className="btn" href={profile.resumeUrl} download="Ashish-Minj-Resume.pdf">
          <Icon name="download" />
          Download PDF
        </a>
        <button className="btn btn--ghost" onClick={() => window.print()}>
          <Icon name="print" />
          Print this page
        </button>
      </div>

      <Reveal className="res-doc">
        <header className="res-doc__head">
          <div>
            <h2>{profile.name}</h2>
            <p className="muted">
              {profile.role} · {profile.tagline}
            </p>
          </div>
          <div className="res-contact">
            {profile.email}
            <br />
            {profile.phone} · {profile.location}
            <br />
            {handleOf("linkedin")} · {handleOf("github")}
          </div>
        </header>

        <Block title="Summary">
          <p style={{ color: "var(--mist)" }}>{resume.summary}</p>
        </Block>

        <Block title="Education">
          {resume.education.map((e, i) => (
            <Entry key={i} {...e} />
          ))}
        </Block>

        <Block title="Coursework / skills">
          <div className="res-skills">
            {resume.coursework.map((s) => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>
        </Block>

        <Block title="Projects">
          {projects.map((p) => (
            <Entry
              key={p.slug}
              when={p.year}
              role={p.name}
              org={p.stack.join(" · ")}
              points={p.highlights}
            />
          ))}
        </Block>

        <Block title="Technical skills">
          {resume.skillGroups.map((g) => (
            <div className="res-entry" key={g.label}>
              <div className="res-entry__when">{g.label}</div>
              <div style={{ color: "var(--mist)", fontSize: "0.92rem" }}>{g.value}</div>
            </div>
          ))}
        </Block>

        <Block title="Certifications">
          <div className="res-skills">
            {profile.certifications.map((c) => (
              <a className="tag" key={c.name} href={c.url} target="_blank" rel="noreferrer">
                {c.name}
              </a>
            ))}
          </div>
        </Block>
      </Reveal>
    </section>
  );
}
