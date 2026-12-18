import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import { projects, projectTags } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";
import { FloraByName } from "../components/Flora";

export default function Projects() {
  useDocumentTitle("Projects", "Projects by Ashish Minj — a legal-document RAG pipeline, a multi-agent research system and a validated stroke-risk model, all live.");
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState("All");

  const shown = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter]
  );

  return (
    <section className="container section" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow="Projects"
        title="Things I&rsquo;ve <em>built and shipped</em>"
        intro={`${projects.length} projects, each deployed as a live app — with the problem, the approach and what it demonstrates.`}
      />

      <div className="proj-filters" role="group" aria-label="Filter projects by topic">
        {projectTags.map((t) => (
          <button
            key={t}
            className="proj-filter"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="proj-grid">
        {shown.map((p, i) => (
          <motion.article
            key={p.slug}
            className="proj-card"
            layout={!reduce}
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            style={{ "--art-tint": p.tint }}
          >
            <div className="proj-card__art">
              <span className="proj-card__year tnum">{p.year}</span>
              <FloraByName name={p.art} tone={i % 2 ? "violet" : "cyan"} />
            </div>
            <div className="proj-card__body">
              <h3>{p.name}</h3>
              <p>{p.tagline}</p>
              <div className="proj-card__tags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <span className="proj-card__cta">
                Open case study <Icon name="arrow-ur" />
              </span>
            </div>
            <Link
              className="proj-card__stretch"
              to={`/projects/${p.slug}`}
              aria-label={`${p.name} — ${p.tagline}`}
            />
          </motion.article>
        ))}
      </div>

      {shown.length === 0 && <p className="muted">Nothing tagged “{filter}” yet.</p>}
    </section>
  );
}
