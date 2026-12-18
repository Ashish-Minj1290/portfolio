import { useParams, Link, Navigate } from "react-router-dom";
import { getProject, adjacentProjects } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import { FloraByName } from "../components/Flora";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  useDocumentTitle(
    project ? project.name : "Project not found",
    project ? `${project.name} — ${project.tagline}` : undefined
  );

  if (!project) return <Navigate to="/projects" replace />;

  const { prev, next } = adjacentProjects(slug);

  return (
    <article className="container section" style={{ "--art-tint": project.tint }}>
      <Reveal>
        <Link to="/projects" className="pd-back">
          <Icon name="arrow-left" style={{ width: 16, height: 16 }} />
          All projects
        </Link>
      </Reveal>

      <div className="pd-hero">
        <Reveal>
          <span className="eyebrow">
            {project.tags.join(" · ")} · {project.year}
          </span>
          <h1>
            {project.name}
          </h1>
          <p className="pd-hero__tagline">{project.tagline}</p>
          <div className="pd-hero__actions">
            {project.links.github && (
              <a className="btn btn--ghost" href={project.links.github} target="_blank" rel="noreferrer">
                <Icon name="github" />
                Source
              </a>
            )}
            {project.links.live && (
              <a className="btn" href={project.links.live} target="_blank" rel="noreferrer">
                Live
                <Icon name="external" />
              </a>
            )}
          </div>
        </Reveal>

        <Reveal className="pd-hero__art" delay={100}>
          <FloraByName name={project.art} tone="violet" />
        </Reveal>
      </div>

      <Reveal>
        <dl className="pd-meta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd className="tnum">{project.year}</dd>
          </div>
          {project.metrics.map((m) => (
            <div key={m.k}>
              <dt>{m.k}</dt>
              <dd className="tnum">{m.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="pd-section">
        <h2>The problem</h2>
        <p>{project.problem}</p>
      </Reveal>

      <Reveal className="pd-section">
        <h2>Approach</h2>
        <p>{project.approach}</p>
      </Reveal>

      <Reveal className="pd-section">
        <h2>Highlights</h2>
        <ul className="pd-list">
          {project.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="pd-section">
        <h2>Stack</h2>
        <div className="proj-card__tags">
          {project.stack.map((s) => (
            <span className="tag tag--cyan" key={s}>
              {s}
            </span>
          ))}
        </div>
      </Reveal>

      {project.images?.length > 0 && (
        <Reveal className="pd-section">
          <h2>Screens</h2>
          <div className="pd-gallery">
            {project.images.map((img) => (
              <figure key={img.src}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </Reveal>
      )}

      <nav className="pd-nav" aria-label="Project pagination">
        <Link to={`/projects/${prev.slug}`}>
          <Icon name="arrow-left" style={{ width: 15, height: 15, display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
          {prev.name}
        </Link>
        <Link to={`/projects/${next.slug}`}>
          {next.name}
          <Icon name="arrow-right" style={{ width: 15, height: 15, display: "inline", verticalAlign: "-2px", marginLeft: 6 }} />
        </Link>
      </nav>
    </article>
  );
}
