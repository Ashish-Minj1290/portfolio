import Reveal from "./Reveal";

/**
 * Eyebrow + display heading + optional intro, for the top of a page or section.
 * `level` controls the heading tag — default 1 (one <h1> per page); pass 2 for
 * secondary sections on a page that already has its <h1> elsewhere.
 */
export default function SectionHeading({ eyebrow, title, intro, id, level = 1 }) {
  const Heading = `h${level}`;
  return (
    <Reveal className="sec-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading id={id} dangerouslySetInnerHTML={{ __html: title }} />
      {intro && <p className="lead">{intro}</p>}
    </Reveal>
  );
}
