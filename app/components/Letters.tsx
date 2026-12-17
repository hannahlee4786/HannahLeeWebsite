"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Letter } from "../data";

// Fixed, hand-tuned tilts so letters look cut-and-pasted (and render identically on server + client).
const TILTS = [-6, 4, -3, 7, -5, 3, -7, 5, -2, 6, -4];

/**
 * A word spelled with the hand-made letter images (ransom cut-outs, denim patches, beads).
 * Purely decorative: pair it with real text for screen readers (the parent heading provides it).
 * Hover lifts a letter; clicking one makes it do a little flip.
 */
export function Letters({
  set,
  height,
  variant,
  words = [set.length],
}: {
  set: Letter[];
  height: number;
  variant: string;
  /** Letter counts per word, so lines only break between words (e.g. [6, 3] for "Hannah Lee"). */
  words?: number[];
}) {
  const [spinning, setSpinning] = useState<number | null>(null);
  const starts = words.map((_, w) => words.slice(0, w).reduce((a, b) => a + b, 0));

  const letter = (l: Letter, i: number) => (
    <span
      key={i}
      className={`letter ${spinning === i ? "is-spinning" : ""}`}
      style={{ "--tilt": `${TILTS[i % TILTS.length]}deg`, "--i": i } as CSSProperties}
      onClick={() => setSpinning(i)}
      onAnimationEnd={() => setSpinning(null)}
    >
      <Image
        src={l.src}
        alt=""
        width={Math.round((l.w / l.h) * height)}
        height={height}
        draggable={false}
        priority={variant === "ransom"}
      />
    </span>
  );

  return (
    <span className={`letters letters-${variant}`} aria-hidden="true">
      {words.map((count, w) => (
        <span key={w} className="word">
          {set.slice(starts[w], starts[w] + count).map((l, j) => letter(l, starts[w] + j))}
        </span>
      ))}
    </span>
  );
}
