import { useId } from "react";

/** Text set on a circle (used by the scroll badge and the interests cursor). */
export function RotatingText({ text, size = 120, fontSize = 13, padding = 6, className }: { text: string; size?: number; fontSize?: number; padding?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  // radius of the baseline: leave room for the letter height plus breathing space to the edge
  const r = size / 2 - fontSize * 0.85 - padding;
  return (
    <svg className={className} viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
      <defs>
        <path id={id} d={`M ${size / 2},${size / 2} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`} />
      </defs>
      <text fontSize={fontSize} fontFamily="Poppins, sans-serif" fontWeight={700} letterSpacing={fontSize * 0.28} fill="currentColor">
        <textPath href={`#${id}`} textLength={2 * Math.PI * r - fontSize * 0.3} lengthAdjust="spacing">{text}</textPath>
      </text>
    </svg>
  );
}
