import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { skillClusters } from "../data/skills";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { usePointerGlow } from "../hooks/usePointerGlow";
import { useParallax } from "../hooks/useParallax";
import { mergeRefs } from "../utils/mergeRefs";

import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import GlowCard from "../components/GlowCard";
import SectionHeading from "../components/SectionHeading";
import { Fern, Bloom, Mushroom, LilyPad } from "../components/Flora";

/**
 * One flora sprite = three nested layers, each owning a single transform:
 *  .slot   → JS parallax (translateY)
 *  .enter  → Framer "grow" on first paint
 *  .sway   → ambient CSS sway loop
 */
function FloraLayer({ className, depth, delay = 0, grow = "y", swayDur = "9s", bob = false, still = false, fadeTo = 1, children }) {
  const reduce = useReducedMotion();
  let initial = { opacity: 0 };
  let animate = { opacity: fadeTo };
  if (!reduce && grow === "y") {
    initial = { opacity: 0, scaleY: 0.35 };
    animate = { opacity: fadeTo, scaleY: 1 };
  } else if (!reduce && grow === "scale") {
    initial = { opacity: 0, scale: 0.3 };
    animate = { opacity: fadeTo, scale: 1 };
  }
  return (
    <div className={`home-flora__slot ${className}`} data-depth={depth}>
      <motion.div
        className="home-flora__enter"
        initial={initial}
        animate={animate}
        transition={{ duration: 0.95, ease: grow === "scale" ? [0.34, 1.56, 0.64, 1] : [0.16, 1, 0.3, 1], delay }}
      >
        <div
          className={`home-flora__sway${still ? " is-still" : ""}${bob ? " home-flora__sway--bob" : ""}`}
          style={{ "--sway-dur": swayDur }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  useDocumentTitle(
    "",
    "Ashish Minj — B.Tech student at MNNIT Allahabad building RAG pipelines, multi-agent systems and validated ML models. A portfolio grown in a bioluminescent garden."
  );
  const reduce = useReducedMotion();
  const glowRef = usePointerGlow();
  const parallaxRef = useParallax();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  const featured = projects[0];
  const totalSkills = new Set(skillClusters.flatMap((c) => c.items)).size;

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section
        className="container home-hero"
        ref={mergeRefs(parallaxRef, glowRef)}
        aria-labelledby="home-title"
      >
        <div className="pointer-glow" aria-hidden="true" />

        <motion.div className="home-hero__copy" variants={container} initial="hidden" animate="show">
          <motion.span className="eyebrow home-hero__kicker" variants={item}>
            {profile.tagline} · {profile.role}
          </motion.span>

          <motion.h1 id="home-title" variants={item}>
            {profile.heroHeadline[0]}
            <em className="aurora-text">{profile.heroHeadline[1]}</em>
            {profile.heroHeadline[2]}
          </motion.h1>

          <motion.p className="home-hero__sub" variants={item}>
            {profile.heroSub}
          </motion.p>

          <motion.div className="home-hero__actions" variants={item}>
            <Link className="btn" to="/projects">
              <Icon name="projects" />
              See the projects
            </Link>
            <Link className="btn btn--ghost" to="/contact">
              Get in touch
              <Icon name="arrow-ur" />
            </Link>
          </motion.div>

          <motion.div className="home-hero__meta" variants={item}>
            {profile.heroMeta.map((m) => (
              <span key={m.label}>
                {m.label} — <b>{m.value}</b>
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* parallax flora cluster */}
        <div className="home-flora" aria-hidden="true">
          <FloraLayer className="home-flora__fern" depth="0.06" delay={0.2} swayDur="11s">
            <Fern />
          </FloraLayer>
          <FloraLayer className="home-flora__bloom" depth="0.13" delay={0.45} grow="scale" bob swayDur="7s">
            <Bloom />
          </FloraLayer>
          <FloraLayer className="home-flora__mush-a" depth="0.1" delay={0.35} swayDur="9s">
            <Mushroom tone="violet" />
          </FloraLayer>
          <FloraLayer className="home-flora__mush-b" depth="0.18" delay={0.55} swayDur="7.5s">
            <Mushroom tone="amber" />
          </FloraLayer>
          <FloraLayer className="home-flora__lily" depth="0.04" delay={0.7} grow="fade" fadeTo={0.8} still>
            <LilyPad />
          </FloraLayer>
        </div>

        <div className="home-scrollcue">
          <span>Scroll</span>
          <Icon name="scroll" />
        </div>
      </section>

      {/* ---------------- BENTO ---------------- */}
      <section className="container section" aria-labelledby="grow-title">
        <SectionHeading
          id="grow-title"
          level={2}
          eyebrow="A quick tour"
          title="What I&rsquo;ve been <em>growing</em>"
          intro="A few pointers into the garden — the rest is one click away."
        />

        <Reveal className="bento">
          <GlowCard className="bento__tile bento__tile--feature t-span-4 t-row-2">
            <span className="mono-label">Featured build · {featured.year}</span>
            <h3>{featured.name}</h3>
            <p>{featured.summary}</p>
            <div className="proj-card__tags" style={{ marginTop: 8 }}>
              {featured.stack.slice(0, 4).map((s) => (
                <span className="tag tag--cyan" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <Link className="tile-link" to={`/projects/${featured.slug}`}>
              Read the case study <Icon name="arrow-ur" />
            </Link>
            <div className="bento__spark" aria-hidden="true">
              <Fern />
            </div>
          </GlowCard>

          <GlowCard className="bento__tile t-span-2">
            <span className="big-num tnum">{projects.length}</span>
            <p>live projects — a RAG pipeline, a multi-agent system and a validated ML model.</p>
            <Link className="tile-link" to="/projects">
              Browse all <Icon name="arrow-ur" />
            </Link>
          </GlowCard>

          <GlowCard className="bento__tile t-span-2">
            <span className="big-num tnum">{totalSkills}</span>
            <p>skills and tools across {skillClusters.length} clusters — from LangGraph to Power BI.</p>
            <Link className="tile-link" to="/skills">
              See the skill map <Icon name="arrow-ur" />
            </Link>
          </GlowCard>

          <GlowCard className="bento__tile t-span-3">
            <h3>About me</h3>
            <p>{profile.about.lede}</p>
            <Link className="tile-link" to="/about">
              The longer story <Icon name="arrow-ur" />
            </Link>
          </GlowCard>

          <GlowCard className="bento__tile t-span-3">
            <span className="mono-label" style={{ color: "var(--amber)" }}>
              Status
            </span>
            <h3>{profile.availability}</h3>
            <p>Résumé, project write-ups and an open inbox — all ready.</p>
            <Link className="tile-link" to="/contact">
              Say hello <Icon name="arrow-ur" />
            </Link>
          </GlowCard>
        </Reveal>
      </section>
    </>
  );
}
