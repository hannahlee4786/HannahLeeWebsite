"use client";

import Image from "next/image";
import { useState } from "react";
import { stickers } from "../data";
import { Draggable } from "./Draggable";

const TILTS = [-8, 6, -3, 9, -6, 4, -10, 7, -4, 5, -7, 3];

/**
 * A sheet of real stickers: peel (hover), pop (click/tap) to read what it is,
 * drag them anywhere on the sheet, then put them all back.
 */
export function StickerSheet() {
  const [found, setFound] = useState<string | null>(null);
  const [popped, setPopped] = useState<number | null>(null);
  const [reset, setReset] = useState(0);

  return (
    <div className="sticker-sheet">
      <div className="sheet-head">
        <p className="type">sticker-sheet.png</p>
        <button
          type="button"
          className="chip"
          onClick={() => {
            setReset((r) => r + 1);
            setFound(null);
          }}
        >
          put them back
        </button>
      </div>
      <ul className="sheet-grid">
        {stickers.map((s, i) => (
          <li key={s.src}>
            <Draggable
              className={`sheet-sticker ${popped === i ? "is-popped" : ""}`}
              rotate={TILTS[i % TILTS.length]}
              resetKey={reset}
              onTap={() => {
                setFound(s.label);
                setPopped(i);
              }}
            >
              <span className="sheet-img" onAnimationEnd={() => setPopped(null)}>
                <Image src={s.src} alt={s.label} fill sizes="110px" draggable={false} />
              </span>
            </Draggable>
          </li>
        ))}
      </ul>
      <p className="sheet-found hand" aria-live="polite">
        {found ? <>✦ {found}</> : "tap a sticker to see what it is"}
      </p>
    </div>
  );
}
