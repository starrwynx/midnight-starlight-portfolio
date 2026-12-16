import type { CSSProperties } from "react";

// Seeded generator: the same stars on the server and in the browser.
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const next = seeded(2026);
const STARS = Array.from({ length: 90 }, (_, id) => {
  const size = (next() * 2 + 1).toFixed(1);
  const opacity = (next() * 0.6 + 0.25).toFixed(2);
  return {
    id,
    twinkle: next() > 0.55,
    style: {
      left: `${(next() * 100).toFixed(2)}%`,
      top: `${(next() * 100).toFixed(2)}%`,
      width: `${size}px`,
      height: `${size}px`,
      opacity,
      animationDelay: `${(next() * 5).toFixed(1)}s`,
      "--star-opacity": opacity,
    } as CSSProperties,
  };
});

export function Starfield() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-night" />
      {STARS.map((star) => (
        <span
          key={star.id}
          style={star.style}
          className={`absolute rounded-full bg-foreground ${star.twinkle ? "star-twinkle" : ""}`}
        />
      ))}
    </div>
  );
}
