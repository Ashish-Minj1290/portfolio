import { useId } from "react";

/**
 * Bioluminescent flora as inline SVG components. Gradient IDs come from useId()
 * so multiple instances on one page never share or clobber each other's defs.
 */

const TONES = {
  cyan: { core: ["#EAF6FF", "#5CE1E6", "#1C6E86"], stem: "#2BA8C9" },
  violet: { core: ["#F2ECFF", "#9A7CFF", "#442C9E"], stem: "#6C4CE0" },
  amber: { core: ["#FFF3DE", "#FFC46B", "#9E5F16"], stem: "#E0912F" },
};

export function Mushroom({ tone = "cyan", className, style }) {
  const id = useId().replace(/:/g, "");
  const t = TONES[tone] || TONES.cyan;
  return (
    <svg viewBox="0 0 120 160" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}c`} cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor={t.core[0]} />
          <stop offset="0.3" stopColor={t.core[1]} />
          <stop offset="1" stopColor={t.core[2]} />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="150" rx="32" ry="7" fill={t.core[1]} opacity="0.16" />
      <path d="M60 70c-5 0-8 4-9 12l-4 60c0 5 4 8 13 8s13-3 13-8l-4-60c-1-8-4-12-9-12Z" fill={t.stem} opacity="0.5" />
      <path d="M18 66c0-24 18-44 42-44s42 20 42 44c0 6-6 9-14 9H32c-8 0-14-3-14-9Z" fill={`url(#${id}c)`} />
      <g fill={t.core[0]} opacity="0.9">
        <circle cx="46" cy="44" r="3.2" />
        <circle cx="70" cy="38" r="2.6" />
        <circle cx="60" cy="56" r="2.1" />
        <circle cx="82" cy="52" r="1.9" />
      </g>
      <path d="M24 66h72" stroke={t.core[0]} strokeWidth="1" opacity="0.35" />
    </svg>
  );
}

export function Fern({ className, style }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 160 220" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0" stopColor="#2BA8C9" stopOpacity="0.3" />
          <stop offset="0.55" stopColor="#5CE1E6" />
          <stop offset="1" stopColor="#9A7CFF" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M80 214C78 150 84 92 120 30c-18 42-52 60-52 60M120 30S96 46 92 78M120 30c-14 4-30 20-36 44" />
        <path d="M78 176c-16-6-28-4-40 6M82 150c14-8 22-22 22-40M76 128c-14-4-24 0-34 12M84 108c12-8 18-20 18-36M74 92c-12-2-20 2-28 12" />
      </g>
      <g fill="#EAF6FF">
        <circle cx="120" cy="30" r="2.6" opacity="0.9" />
        <circle cx="92" cy="78" r="1.8" opacity="0.6" />
        <circle cx="70" cy="120" r="1.6" opacity="0.5" />
      </g>
    </svg>
  );
}

export function Bloom({ className, style }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 160 160" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}c`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.4" stopColor="#FFC46B" />
          <stop offset="1" stopColor="#E0912F" />
        </radialGradient>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5CE1E6" />
          <stop offset="0.55" stopColor="#9A7CFF" />
          <stop offset="1" stopColor="#FF8FD0" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id}p)`} opacity="0.85">
        <ellipse cx="80" cy="34" rx="15" ry="34" />
        <ellipse cx="80" cy="126" rx="15" ry="34" />
        <ellipse cx="34" cy="80" rx="34" ry="15" />
        <ellipse cx="126" cy="80" rx="34" ry="15" />
        <ellipse cx="47" cy="47" rx="14" ry="30" transform="rotate(45 47 47)" />
        <ellipse cx="113" cy="47" rx="14" ry="30" transform="rotate(-45 113 47)" />
        <ellipse cx="47" cy="113" rx="14" ry="30" transform="rotate(-45 47 113)" />
        <ellipse cx="113" cy="113" rx="14" ry="30" transform="rotate(45 113 113)" />
      </g>
      <circle cx="80" cy="80" r="16" fill={`url(#${id}c)`} />
      <circle cx="80" cy="80" r="7" fill="#fff" />
    </svg>
  );
}

export function LilyPad({ className, style }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 160 120" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}b`} cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#123141" />
          <stop offset="1" stopColor="#081820" />
        </radialGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5CE1E6" />
          <stop offset="1" stopColor="#9A7CFF" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="98" rx="58" ry="11" fill="#5CE1E6" opacity="0.12" />
      <path
        d="M80 20c33 0 58 20 58 44S113 108 80 108 22 88 22 64c0-8 3-16 8-22l10 14 8-18 12 12 8-20 12 16Z"
        fill={`url(#${id}b)`}
        stroke={`url(#${id}r)`}
        strokeWidth="1.6"
      />
      <path d="M80 26c-6 14-6 30 0 60" stroke="#5CE1E6" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

export function Firefly({ className, style }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.3" stopColor="#FFC46B" />
          <stop offset="0.7" stopColor="#FF8FD0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FF8FD0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill={`url(#${id})`} />
      <circle cx="20" cy="20" r="3.4" fill="#fff" />
    </svg>
  );
}

/** Small round leaf-mark used as a decorative accent (not the nav brand). */
export function LeafMark({ className, style }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5CE1E6" />
          <stop offset="0.6" stopColor="#9A7CFF" />
          <stop offset="1" stopColor="#FF8FD0" />
        </linearGradient>
        <radialGradient id={`${id}c`} cx="50%" cy="42%" r="60%">
          <stop offset="0" stopColor="#EAF6FF" />
          <stop offset="0.4" stopColor="#5CE1E6" />
          <stop offset="1" stopColor="#6C4CE0" />
        </radialGradient>
      </defs>
      <path
        d="M32 4C18 12 9 24 9 38c0 12 9 22 23 22s23-10 23-22C55 24 46 12 32 4Z"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="2.4"
        opacity="0.9"
      />
      <path d="M32 9c-2 10-2 22 0 46" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <circle cx="32" cy="33" r="7.5" fill={`url(#${id}c)`} />
      <circle cx="32" cy="33" r="3" fill="#EAF6FF" />
    </svg>
  );
}

const NAMED = { fern: Fern, bloom: Bloom, mushroom: Mushroom, lily: LilyPad, firefly: Firefly };
export function FloraByName({ name, ...props }) {
  const C = NAMED[name] || Mushroom;
  return <C {...props} />;
}
