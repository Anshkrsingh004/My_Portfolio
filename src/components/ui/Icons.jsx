/* Inline SVG icons — no external icon library needed. */

const paths = {
  github: (
    <path
      fill="currentColor"
      d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
    />
  ),
  leetcode: (
    <path
      fill="currentColor"
      d="M16.1 3 8.6 10.4a1 1 0 0 0 0 1.4l7.5 7.4a1 1 0 0 1-1.4 1.4l-7.5-7.4a3 3 0 0 1 0-4.2L14.7 1.6A1 1 0 0 1 16.1 3ZM20 14.3H10a1 1 0 1 1 0-2h10a1 1 0 0 1 0 2Zm-3.9 5.2-1.6 1.6a3.5 3.5 0 0 1-5 0l-2.9-2.9a1 1 0 0 1 1.4-1.4l2.9 2.9c.6.6 1.6.6 2.2 0l1.6-1.6a1 1 0 1 1 1.4 1.4Z"
    />
  ),
  codeforces: (
    <g fill="currentColor">
      <rect x="1.5" y="9" width="5" height="12" rx="1.2" />
      <rect x="9.5" y="4" width="5" height="17" rx="1.2" />
      <rect x="17.5" y="11" width="5" height="10" rx="1.2" />
    </g>
  ),
  code360: (
    <path
      fill="currentColor"
      d="M9.4 7.5 4.9 12l4.5 4.5-1.8 1.8L1.3 12l6.3-6.3 1.8 1.8Zm5.2 0L19 12l-4.4 4.5 1.8 1.8L22.7 12l-6.3-6.3-1.8 1.8Z"
    />
  ),
  mail: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 6.5h18v11H3zM3.5 7l8.5 6 8.5-6"
    />
  ),
  phone: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.6 3.5 8.4 8l-1.9 1.5a12 12 0 0 0 6 6L14 13.6l4.5 1.8v3.6c0 .9-.7 1.6-1.6 1.5C8.5 20 4 15.5 3.5 6.6 3.4 5.7 4.1 5 5 5h1.6Z"
    />
  ),
  location: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21c4-4.5 7-8 7-11a7 7 0 1 0-14 0c0 3 3 6.5 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </g>
  ),
  download: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12M7 10l5 5 5-5" />
      <path d="M4 20h16" />
    </g>
  ),
  external: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5h10v10M19 5 6 18" />
    </g>
  ),
  arrowRight: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </g>
  ),
  arrowDown: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v16M6 14l6 6 6-6" />
    </g>
  ),
  code: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14" />
    </g>
  ),
  certificate: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5 8 21l4-2 4 2-1-7.5" />
    </g>
  ),
  menu: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </g>
  ),
  close: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </g>
  ),
  spark: (
    <path
      fill="currentColor"
      d="M12 2c.4 3.9 2.1 5.6 6 6-3.9.4-5.6 2.1-6 6-.4-3.9-2.1-5.6-6-6 3.9-.4 5.6-2.1 6-6Z"
    />
  ),
  terminal: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8l3 3-3 3M11 14h6" />
    </g>
  ),
  layers: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="M3 12l9 5 9-5M3 16l9 5 9-5" />
    </g>
  ),
  server: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="7" rx="1.5" />
      <rect x="3" y="13" width="18" height="7" rx="1.5" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </g>
  ),
  database: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </g>
  ),
  brain: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5v4M12 15v4M5 12h4M15 12h4M7 7l2.4 2.4M14.6 14.6 17 17M17 7l-2.4 2.4M9.4 14.6 7 17" />
    </g>
  ),
  wrench: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8 7.2 20l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.3-.6-.6-2.3 2.3-2.5Z" />
    </g>
  ),
  arrowUp: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20V5M6 11l6-6 6 6" />
    </g>
  ),
  chat: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h16v11H8l-4 4V5Z" />
      <path d="M8.5 10h.01M12 10h.01M15.5 10h.01" />
    </g>
  ),
  send: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8-8-4L21 3Z" />
    </g>
  ),
};

export default function Icon({ name, className = "", size = 20, strokeWidth }) {
  const path = paths[name];
  if (!path) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={strokeWidth ? { strokeWidth } : undefined}
    >
      {path}
    </svg>
  );
}
