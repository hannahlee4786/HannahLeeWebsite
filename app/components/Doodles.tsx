import { useId, type ReactNode } from "react";

/** Hand-drawn arrows (single-stroke SVG paths, drawn in currentColor). */
const ARROWS = {
  // curls down and to the left
  curlLeft: "M88 8 C 70 4, 40 10, 34 34 C 30 50, 46 58, 54 46 C 62 32, 40 24, 26 40 C 18 50, 14 62, 12 74 M12 74 L 4 62 M12 74 L 22 65",
  // swoops down and to the right
  swoopRight: "M6 10 C 30 6, 60 18, 70 44 C 74 56, 76 64, 78 74 M78 74 L 68 66 M78 74 L 84 62",
  // short squiggle pointing down
  down: "M30 4 C 18 16, 42 24, 30 36 C 20 46, 34 54, 30 66 M30 66 L 22 56 M30 66 L 38 57",
} as const;

export function Arrow({ shape, className = "" }: { shape: keyof typeof ARROWS; className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 92 80" aria-hidden="true" focusable="false">
      <path d={ARROWS[shape]} />
    </svg>
  );
}

/**
 * An inline phrase with a hand-drawn underline. Hovering or focusing it pops up a
 * handwritten margin note; the note is also exposed to screen readers as a description.
 */
export function Scribble({ children, note }: { children: ReactNode; note: string }) {
  const id = useId();
  return (
    <span className="scribble" tabIndex={0} aria-describedby={id}>
      {children}
      <svg className="scribble-line" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 6 C 20 2, 35 9, 52 5 S 82 3, 98 6" />
      </svg>
      <span className="scribble-note" role="tooltip" id={id}>
        {note}
      </span>
    </span>
  );
}

/** Strip of washi tape (CSS-drawn). */
export function Tape({ color = "pink", className = "" }: { color?: "pink" | "butter" | "sky" | "sage" | "lilac"; className?: string }) {
  return <span className={`tape tape-${color} ${className}`} aria-hidden="true" />;
}
