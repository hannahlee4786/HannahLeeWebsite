"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Shared across instances so the most recently grabbed item always lands on top.
let topZ = 20;

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Resting tilt in degrees. */
  rotate?: number;
  /** Change this value to snap the item back to where it started. */
  resetKey?: number;
  /** Called on a click/tap that wasn't a drag. */
  onTap?: () => void;
};

/**
 * Pointer-draggable scrapbook item (photos, notes, stickers).
 * Dragging is a mouse/pen nicety only: on touch screens the page scrolls normally
 * and a tap still triggers `onTap`. Position lives in a ref and is written straight
 * to CSS variables, so dragging never re-renders React.
 */
export function Draggable({ children, className = "", style, rotate = 0, resetKey, onTap }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const drag = useRef<{ px: number; py: number; x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const apply = () => {
    ref.current?.style.setProperty("--dx", `${pos.current.x}px`);
    ref.current?.style.setProperty("--dy", `${pos.current.y}px`);
  };

  useEffect(() => {
    if (resetKey === undefined) return;
    pos.current = { x: 0, y: 0 };
    apply();
  }, [resetKey]);

  return (
    <div
      ref={ref}
      className={`draggable ${className}`}
      style={{ ...style, "--rot": `${rotate}deg` } as CSSProperties}
      onPointerDown={(e) => {
        if (e.button !== 0 || e.pointerType === "touch") return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { px: e.clientX, py: e.clientY, x: pos.current.x, y: pos.current.y, moved: false };
        e.currentTarget.style.zIndex = String(++topZ);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.px;
        const dy = e.clientY - d.py;
        if (!d.moved && Math.hypot(dx, dy) < 4) return;
        if (!d.moved) {
          d.moved = true;
          e.currentTarget.dataset.dragging = "";
        }
        pos.current = { x: d.x + dx, y: d.y + dy };
        apply();
      }}
      onPointerUp={(e) => {
        const d = drag.current;
        drag.current = null;
        delete e.currentTarget.dataset.dragging;
        suppressClick.current = !!d?.moved;
      }}
      onPointerCancel={(e) => {
        drag.current = null;
        delete e.currentTarget.dataset.dragging;
      }}
      onClick={() => {
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        onTap?.();
      }}
    >
      {children}
    </div>
  );
}
