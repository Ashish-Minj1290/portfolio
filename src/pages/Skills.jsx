import { skillClusters, interests } from "../data/skills";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";

export default function Skills() {
  useDocumentTitle(
    "Skills",
    "Ashish Minj's skills — AI & machine learning, modelling and validation, analytics, core CS and consulting."
  );

  return (
    <section className="container section" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="Skills"
        title="The <em>skill map</em>"
        intro="Grouped by what I use them for. Each cluster glows in its own colour."
      />

      <div className="skill-clusters">
        {skillClusters.map((c, ci) => (
          <Reveal
            className="skill-cluster"
            key={c.id}
            delay={ci * 70}
            style={{ "--orb": c.orb, "--orb-glow": c.glow }}
          >
            <div className="skill-cluster__head">
              <span className="skill-cluster__orb" aria-hidden="true" />
              <h3>{c.title}</h3>
            </div>
            <ul className="skill-chips" role="list">
              {c.items.map((name, i) => (
                <li className="skill-chip" key={name} style={{ "--i": i }}>
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="skill-now">
        <span className="mono-label">Areas of interest</span>
        {interests.map((x) => (
          <span className="tag tag--violet" key={x}>
            {x}
          </span>
        ))}
      </Reveal>

      <Reveal className="skill-now">
        <span className="mono-label">Certifications</span>
        {profile.certifications.map((c) => (
          <a className="tag tag--amber" key={c.name} href={c.url} target="_blank" rel="noreferrer">
            {c.name} · HackerRank
            <Icon name="external" style={{ width: 13, height: 13 }} />
          </a>
        ))}
      </Reveal>
    </section>
  );
}
