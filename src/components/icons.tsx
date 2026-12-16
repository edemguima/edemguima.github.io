import { useId, type SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const LOGO_PATH =
  "M33.7007 27.3125L31.3293 24.9766H36.8737L36.8904 21.4645C36.9071 17.9687 35.5377 14.6854 33.0327 12.2188C30.511 9.7358 27.171 8.37997 23.5972 8.37997H14.9633V8.36364H11.9238H8.53373L11.356 11.108V20.3537C11.356 27.5249 17.318 33.3565 24.6493 33.3565H34.0681L38.4436 37.6037L23.664 37.669C14.4957 37.669 7.03073 30.3835 7.01403 21.4155L6.94723 4.05114H24.6326C33.8176 4.05114 41.2826 11.353 41.2826 20.3374V29.2727H36.4896L40.6647 33.3239H45.4242V20.321C45.4409 9.11506 36.1222 0 24.6326 0H6.42953H3.39011H2.78891H0L2.78891 2.72798L2.83901 21.4155C2.87241 32.6051 12.191 41.7202 23.6473 41.7202L37.7923 41.6548C40.8651 41.6385 43.8043 42.8146 45.992 44.9382L47.1109 46.0163L50.0167 43.1413L33.7007 27.3125ZM24.6326 29.2891C19.5892 29.2891 15.481 25.2706 15.481 20.3374V12.4311H23.5805C26.0354 12.4311 28.34 13.3622 30.0601 15.0774C31.6633 16.6619 32.5985 18.7202 32.6987 20.9254H21.2091L29.8263 29.2891H24.6326Z";

export const Logo = (p: P) => (
  <svg viewBox="0 0 51 47" {...p}>
    <path d={LOGO_PATH} fill="currentColor" />
  </svg>
);

export const LinkedIn = (p: P) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 5.98v5.82h-4v-5.16c0-1.23-.02-2.82-1.72-2.82-1.72 0-1.98 1.34-1.98 2.73v5.25h-4v-11Z" />
  </svg>
);

export const Behance = (p: P) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path fill="currentColor" d="M8.2 11.3c.9-.4 1.5-1.2 1.5-2.4C9.7 6.7 8 6 5.9 6H1v12h5.1c2.2 0 4.2-1 4.2-3.4 0-1.5-.8-2.8-2.1-3.3ZM3.3 7.9h2.3c.9 0 1.7.3 1.7 1.3s-.6 1.4-1.5 1.4H3.3V7.9Zm2.6 8.2H3.3v-3.6h2.6c1.1 0 1.9.5 1.9 1.8s-.9 1.8-1.9 1.8ZM16.9 9.3c-2.7 0-4.5 2-4.5 4.6 0 2.7 1.7 4.6 4.5 4.6 2.1 0 3.4-.9 4.1-2.9h-2.1c-.3.8-1.1 1.1-1.9 1.1-1.5 0-2.3-.9-2.3-2.4H21c.2-2.7-1.3-5-4.1-5Zm-2.2 3.6c.1-1.2.9-2 2.1-2 1.3 0 1.9.8 2 2h-4.1ZM14.4 6.6h5.2V8h-5.2V6.6Z" />
  </svg>
);

export const Dribbble = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} {...base}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M3.2 9.6c5.3.3 10.6-.5 15.4-3.9M5.4 18.6c3.3-5 8.4-7 15.9-5.5M8.6 3.1c3.2 3.9 6.1 10.3 7.2 17.7" />
  </svg>
);

export const FlagBR = (p: P) => {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 28 20" {...p}>
      <defs>
        <clipPath id={`br-${id}`}><circle cx="14" cy="10" r="4.6" /></clipPath>
      </defs>
      <rect width="28" height="20" rx="2" fill="#009C3B" />
      <path d="M14 2.3 25.6 10 14 17.7 2.4 10Z" fill="#FFDF00" />
      <circle cx="14" cy="10" r="4.6" fill="#002776" />
      <g clipPath={`url(#br-${id})`}>
        <path d="M9 9.1c3.3-1.1 7.1-.5 10 1.9" stroke="#fff" strokeWidth=".95" fill="none" />
        {[[11.6, 11.6], [13.2, 12.6], [14.8, 11.9], [16.2, 12.9], [12.6, 13.9], [15, 14], [17.2, 11.4]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r=".32" fill="#fff" />
        ))}
      </g>
    </svg>
  );
};

export const FlagUS = (p: P) => (
  <svg viewBox="0 0 28 20" {...p}>
    <rect width="28" height="20" rx="2" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12].map((i) => (
      <rect key={i} y={(i * 20) / 13} width="28" height={20 / 13} fill="#D02F44" />
    ))}
    <rect width="12" height={(20 / 13) * 7} fill="#46467F" />
  </svg>
);

/* Vector-tool icons for the hero toolbar */
export const ToolNode = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} {...base}>
    <path d="M5 19V9c0-2.5 2-4 3.5-4M19 19V9c0-2.5-2-4-3.5-4M8.5 5h7" />
    <circle cx="5" cy="19" r="1.6" /><circle cx="19" cy="19" r="1.6" /><circle cx="8.5" cy="5" r="1.6" /><circle cx="15.5" cy="5" r="1.6" />
  </svg>
);
export const ToolRect = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} {...base}>
    <path d="M6 19V5h12v14" />
    <circle cx="6" cy="19" r="1.6" /><circle cx="18" cy="19" r="1.6" /><circle cx="6" cy="5" r="1.6" /><circle cx="18" cy="5" r="1.6" />
  </svg>
);
export const ToolArc = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} {...base}>
    <path d="M5 18v-5a7 7 0 0 1 14 0v5" />
    <circle cx="5" cy="18.5" r="1.6" /><circle cx="19" cy="18.5" r="1.6" />
  </svg>
);
export const ToolAnchor = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} {...base}>
    <path d="M4.5 19.5 12 4.5l7.5 15M7.5 13.5h9" />
    <circle cx="12" cy="4.5" r="1.6" /><circle cx="4.5" cy="19.5" r="1.6" /><circle cx="19.5" cy="19.5" r="1.6" />
  </svg>
);

export const Heart = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path
      d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.9 3.6 4.5 7.1 4.5c2 0 3.4 1.1 4.9 3 1.5-1.9 2.9-3 4.9-3 3.5 0 5.5 3.4 4.3 6.7-1.7 4.7-9.2 9.3-9.2 9.3Z"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  </svg>
);

export const Mail = (p: P) => (
  <svg viewBox="0 0 24 18" {...p} {...base}>
    <rect x="1" y="1" width="22" height="16" rx="1" />
    <path d="m1.5 1.5 10.5 8.5 10.5-8.5" />
  </svg>
);

export const Copy = (p: P) => (
  <svg viewBox="0 0 18 22" {...p} {...base}>
    <rect x="1" y="5" width="12" height="16" rx="3" />
    <path d="M5 1h7a5 5 0 0 1 5 5v10" />
  </svg>
);

export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} {...base} strokeWidth={2}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
);

export const Whatsapp = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} {...base}>
    <path d="M3.5 20.5 4.8 16A9 9 0 1 1 8 19.3Z" />
    <path d="M9 7.8c.3-.3.8-.3 1 .1l.9 1.8c.1.3 0 .6-.2.8l-.6.6c.6 1.4 1.6 2.4 3 3l.6-.6c.2-.2.5-.3.8-.2l1.8.9c.4.2.4.7.1 1-1 1.2-2.7 1.3-4.1.4A10.6 10.6 0 0 1 8.6 11.9C7.8 10.5 7.9 8.8 9 7.8Z" />
  </svg>
);

/** Outline Brazil flag (same line style as Mail/Whatsapp) */
export const Pin = (p: P) => (
  <svg viewBox="0 0 26 18" {...p} {...base}>
    <rect x="1" y="1" width="24" height="16" rx="1.5" />
    <path d="M13 3.2 22.4 9 13 14.8 3.6 9Z" />
    <circle cx="13" cy="9" r="3.4" />
    <path d="M9.8 8.1c2.2-.6 4.6-.2 6.4 1.3" />
  </svg>
);

export const ArrowLong = ({ dir = "down", ...p }: P & { dir?: "down" | "up" | "right" | "left" }) => {
  const rot = dir === "down" ? 0 : dir === "up" ? 180 : dir === "left" ? 90 : -90;
  return (
    <svg viewBox="0 0 18 48" {...p} {...base} style={{ transform: `rotate(${rot}deg)`, ...p.style }}>
      <path d="M9 1v45M2 39l7 7 7-7" />
    </svg>
  );
};

/* A little vector path between name and job: anchor node, flowing dashed segment, arrow tip */
export const Connector = (p: P) => (
  <svg viewBox="0 0 64 16" {...p} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect className="conn__node" x="1.5" y="4.5" width="7" height="7" rx="1" />
    <path className="conn__line" d="M12 8h40" />
    <path className="conn__tip" d="M51 3.5 57 8l-6 4.5" />
    <circle className="conn__dot" cx="12" cy="8" r="2" />
  </svg>
);

export const Star = (p: P) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path
      d="M21.2785 11.8995C16.9132 13.4554 13.4528 16.9158 11.8969 21.2811C10.3411 16.9158 6.88068 13.4554 2.51535 11.8995C6.88068 10.3437 10.3411 6.88324 11.8969 2.51791C13.4528 6.88324 16.9132 10.3437 21.2785 11.8995Z"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
    />
  </svg>
);

export const Pointer = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 20 22" {...p}>
    <path
      d="M2 2l15 7.2-6.6 1.6L7.4 19Z"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinejoin="round"
    />
  </svg>
);

/** Outline padlock. `open` lifts and swings the shackle (animated in CSS via .lock__shackle). */
export const Lock = ({ open = false, ...p }: P & { open?: boolean }) => (
  <svg viewBox="0 0 24 24" {...p} {...base} className={`lock ${open ? "is-open" : ""} ${p.className ?? ""}`}>
    <path className="lock__shackle" d="M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3" />
    <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" />
    <path d="M12 14.6v2.6" />
  </svg>
);

/** Outline eye. When closed, a slash draws across it. */
export const Eye = ({ open = false, ...p }: P & { open?: boolean }) => (
  <svg viewBox="0 0 24 24" {...p} {...base} className={`eye ${open ? "is-open" : ""}`}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle className="eye__pupil" cx="12" cy="12" r="3" />
    <path className="eye__slash" d="M4 20 20 4" pathLength={1} />
  </svg>
);

/** Hand-drawn curved arrow pointing up-left (Figma "Go Home"). */
export const ArrowCurved = (p: P) => (
  <svg viewBox="0 0 40 40" {...p} {...base} strokeWidth={1.3}>
    <path d="M37 37C24 35.5 11 27 6.5 5" />
    <path d="M2 10.5 6.3 4.5l5.6 4.6" />
  </svg>
);

/** Outline house (Figma "Back To Home"). */
export const House = (p: P) => (
  <svg viewBox="0 0 26 26" {...p} {...base} strokeWidth={1.2}>
    <path d="M1.5 11.5 13 1.5l11.5 10" />
    <path d="M4 9.5V25h18V9.5" />
    <path d="M17 13h4" />
  </svg>
);
