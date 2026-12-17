"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ChevronLeftIcon } from "../Icons";
import { useWindows, type AppId } from "./WindowManager";
import { isMobile, prefersReducedMotion } from "./media";

const DURATION = { closing: 170, minimizing: 300 } as const;

type Props = {
  id: AppId;
  title: string;
  width: number;
  height: number;
  /** Extra class for app-specific chrome (e.g. "win-notes", "win-finder"). */
  className?: string;
  children: ReactNode;
};

export function Window({ id, title, width, height, className = "", children }: Props) {
  const { windows, focused, focus, close, remove, minimize, minimized, toggleMax, move } = useWindows();
  const win = windows[id];
  const ref = useRef<HTMLElement>(null);
  // Drag state lives in a ref: moves write straight to the DOM; state is committed once on release.
  const drag = useRef<{ dx: number; dy: number; x: number; y: number; maxY: number } | null>(null);
  const status = win?.status;

  // Finish transitional states once their CSS animation has played.
  useEffect(() => {
    if (status !== "closing" && status !== "minimizing") return;
    const t = window.setTimeout(
      () => {
        if (status === "minimizing") return minimized(id);
        const hadFocus = ref.current?.contains(document.activeElement);
        remove(id);
        // Hand keyboard focus to the next window down so it isn't lost on <body>.
        if (hadFocus) {
          requestAnimationFrame(() =>
            document.querySelector<HTMLElement>('[data-window][data-active="true"]')?.focus({ preventScroll: true }),
          );
        }
      },
      prefersReducedMotion() ? 0 : DURATION[status],
    );
    return () => window.clearTimeout(t);
  }, [status, id, minimized, remove]);

  // Move focus into windows the visitor opens (not the one shown on first load).
  useEffect(() => {
    if (status === "open" && (win?.z ?? 0) > 1) ref.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to status changes, not z
  }, [status]);

  if (!win) return null;

  const onMinimize = () => {
    const el = ref.current;
    const dock = document.querySelector(`[data-dock="${id}"]`);
    if (el && dock) {
      const a = el.getBoundingClientRect();
      const b = dock.getBoundingClientRect();
      el.style.setProperty("--to-x", `${b.left + b.width / 2 - (a.left + a.width / 2)}px`);
      el.style.setProperty("--to-y", `${b.top + b.height / 2 - (a.top + a.height / 2)}px`);
    }
    minimize(id);
  };

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || e.button !== 0 || win.maximized || isMobile()) return;
    if ((e.target as HTMLElement).closest("button, a, input")) return;
    // Positions are relative to the desktop area (below the menu bar), the window's offsetParent.
    const r = el.getBoundingClientRect();
    const p = (el.offsetParent ?? document.body).getBoundingClientRect();
    drag.current = {
      dx: e.clientX - r.left + p.left,
      dy: e.clientY - r.top + p.top,
      x: r.left - p.left,
      y: r.top - p.top,
      maxY: p.height - 60,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    el.dataset.dragging = "";
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    // Keep at least part of the title bar reachable.
    const w = el.offsetWidth;
    d.x = Math.min(Math.max(e.clientX - d.dx, 80 - w), window.innerWidth - 80);
    d.y = Math.min(Math.max(e.clientY - d.dy, 0), d.maxY);
    el.style.left = `${d.x}px`;
    el.style.top = `${d.y}px`;
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    delete ref.current?.dataset.dragging;
    move(id, d.x, d.y);
  };

  const style = {
    "--w": `${width}px`,
    "--h": `${height}px`,
    "--cascade": win.cascade,
    "--z": 10 + win.z,
    ...(win.pos && !win.maximized ? { left: win.pos.x, top: win.pos.y } : null),
  } as CSSProperties;

  const active = focused === id;

  return (
    <section
      ref={ref}
      data-window={id}
      data-status={win.status}
      data-active={active}
      className={`window ${win.pos ? "" : "is-default"} ${win.maximized ? "is-max" : ""} ${className}`}
      style={style}
      role="dialog"
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      hidden={win.status === "minimized"}
      onPointerDownCapture={() => focus(id)}
      onFocus={() => focus(id)}
    >
      <header
        className="titlebar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          if (!(e.target as HTMLElement).closest("button") && !isMobile()) toggleMax(id);
        }}
      >
        <div className="traffic">
          <button type="button" className="tl tl-close" aria-label={`Close ${title}`} onClick={() => close(id)}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
            </svg>
          </button>
          <button type="button" className="tl tl-min" aria-label={`Minimize ${title}`} onClick={onMinimize}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 6h6" />
            </svg>
          </button>
          <button
            type="button"
            className="tl tl-max"
            aria-label={win.maximized ? `Restore ${title}` : `Maximize ${title}`}
            aria-pressed={win.maximized}
            onClick={() => toggleMax(id)}
          >
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3.5 7.5V3.5h4zM8.5 4.5v4h-4z" className="fill" />
            </svg>
          </button>
        </div>
        <button type="button" className="mobile-back" onClick={() => close(id)}>
          <ChevronLeftIcon size={20} /> Home
        </button>
        <h2 id={`${id}-title`} className="titlebar-title">
          {title}
        </h2>
      </header>
      <div className="window-body">{children}</div>
    </section>
  );
}
