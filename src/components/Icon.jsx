// Inline luminous line-icons (24px grid, 1.5 stroke). No sprite fetch.
// Usage: <Icon name="arrow-ur" /> — inherits currentColor via the .icon class.

const PATHS = {
  home: <><path d="M4 11.5 12 4l8 7.5" /><path d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9" /><path d="M10 20v-5h4v5" /></>,
  about: <><path d="M12 3c4 3 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 2-7 6-10Z" /><path d="M12 6c-1.6 3-1.6 9 0 15" /><path d="M12 12c1.6.8 2.7 2 3.4 3.6" /></>,
  projects: <><path d="M4 7a2 2 0 0 1 2-2h3l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" /><path d="M4 11h16" /></>,
  skills: <><path d="M12 3v6" /><path d="M12 9c-3 0-5 2-5 5a5 5 0 0 0 10 0c0-3-2-5-5-5Z" /><path d="M12 21v-4" /><circle cx="12" cy="14" r="1.4" /></>,
  resume: <><path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h6" /></>,
  contact: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 8 9 6 9-6" /></>,
  "arrow-ur": <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  "arrow-left": <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>,
  "arrow-right": <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  "arrow-up": <><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></>,
  external: <><path d="M14 5h5v5" /><path d="M19 5 11 13" /><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></>,
  download: <><path d="M12 4v11" /><path d="m7 11 5 5 5-5" /><path d="M5 20h14" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
  print: <><path d="M6 9V4h12v5" /><path d="M6 18H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1" /><rect x="7" y="14" width="10" height="6" rx="1" /></>,
  github: <path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.2c0-1 .3-1.7-.4-2.4 3-.3 5.4-1.5 5.4-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.3 2 5.3 2.3 5.3 2.3a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 3.9 8.7c0 4.5 2.4 5.7 5.4 6-.5.5-.5 1-.4 1.7V21" />,
  linkedin: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10v7" /><path d="M8 7v.01" /><path d="M12 17v-4a2.5 2.5 0 0 1 5 0v4" /><path d="M12 12v5" /></>,
  x: <><path d="M4 4 20 20" /><path d="M20 4 4 20" /></>,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="M12 8a4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0 4-4Z" /></>,
  scroll: <><rect x="8" y="3" width="8" height="14" rx="4" /><path d="M12 7v3" /><path d="m9 19 3 3 3-3" /></>,
  location: <><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  check: <path d="m5 13 4 4L19 7" />,
};

export default function Icon({ name, className = "", ...rest }) {
  const body = PATHS[name];
  if (!body) return null;
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...rest}>
      {body}
    </svg>
  );
}
