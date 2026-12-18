import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";
import { Bloom } from "../components/Flora";

export default function About() {
  useDocumentTitle("About", `About ${profile.name} — B.Tech student at MNNIT Allahabad building RAG pipelines, multi-agent systems and validated ML models.`);

  return (
    <section className="container section" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        eyebrow="About"
        title="A field guide to <em>one student</em>"
        intro={profile.about.lede}
      />

      <div className="about-grid">
        <div className="about-body">
          {profile.about.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 60}>
              {p}
            </Reveal>
          ))}

          <Reveal>
            <h2>The path here</h2>
          </Reveal>
          <div className="timeline">
            {profile.timeline.map((t, i) => (
              <Reveal className="timeline__item" key={i} delay={i * 60}>
                <div className="timeline__when">{t.when}</div>
                <div className="timeline__what">{t.what}</div>
                <div className="timeline__where">{t.where}</div>
                {t.note && <p>{t.note}</p>}
              </Reveal>
            ))}
          </div>

          <Reveal>
            <h2>Where I&rsquo;m headed</h2>
            <p>
              I&rsquo;m drawn to model risk management, AI/ML model validation, management
              consulting, business analytics and AI strategy &mdash; work where the job is to make
              AI-driven analysis dependable, and understandable to the people who have to decide
              with it.
            </p>
          </Reveal>

          <Reveal style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn" to="/resume">
              <Icon name="resume" />
              View résumé
            </Link>
            <Link className="btn btn--ghost" to="/projects">
              See what I&rsquo;ve built
              <Icon name="arrow-ur" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="about-portrait" delay={120}>
          <div className="about-portrait__frame">
            {/* swap for a real photo: <img src="/me.jpg" alt="Ashish Minj" /> */}
            <Bloom />
          </div>
          <div className="about-portrait__cap">
            <span>{profile.name}</span>
            <span>{profile.location}</span>
          </div>
          <dl className="about-facts">
            {profile.about.facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
