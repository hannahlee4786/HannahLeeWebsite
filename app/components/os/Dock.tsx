"use client";

import { useRef, useState, type PointerEvent } from "react";
import { AppIcon } from "./AppIcon";
import { APPS, APP_ORDER, LINKS } from "./apps";
import { prefersReducedMotion } from "./media";
import { useWindows, type AppId } from "./WindowManager";

/** Apps that stay in the dock on phones (iOS docks hold four); the rest live on the home grid. */
const MOBILE_DOCK = new Set<string>(["projects", "experience", "resume", "email"]);

const MAX_GROW = 0.4; // icon grows up to 40% under the cursor
const RADIUS = 110; // px of influence around the cursor

export function Dock() {
  const { windows, open } = useWindows();
  const listRef = useRef<HTMLUListElement>(null);
  const frame = useRef(0);
  const [bouncing, setBouncing] = useState<AppId | null>(null);

  const magnify = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const x = e.clientX;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      listRef.current?.querySelectorAll<HTMLElement>("[data-mag]").forEach((li) => {
        const r = li.getBoundingClientRect();
        const d = Math.abs(x - (r.left + r.width / 2));
        li.style.setProperty("--mag", String(1 + MAX_GROW * Math.max(0, 1 - d / RADIUS)));
      });
    });
  };

  const reset = () => {
    cancelAnimationFrame(frame.current);
    listRef.current?.querySelectorAll<HTMLElement>("[data-mag]").forEach((li) => li.style.removeProperty("--mag"));
  };

  const launch = (id: AppId) => {
    if (!windows[id] && !prefersReducedMotion()) setBouncing(id);
    open(id);
  };

  return (
    <nav className="dock-wrap" aria-label="Dock">
      <ul className="dock" ref={listRef} onPointerMove={magnify} onPointerLeave={reset}>
        {APP_ORDER.map((id) => {
          const w = windows[id];
          const running = !!w && w.status !== "closing";
          return (
            <li key={id} data-mag className="dock-item" data-mobile={MOBILE_DOCK.has(id) ? "show" : "hide"}>
              <button
                type="button"
                data-dock={id}
                className={`dock-btn ${bouncing === id ? "is-bouncing" : ""}`}
                onClick={() => launch(id)}
                onAnimationEnd={() => setBouncing(null)}
                aria-label={`${APPS[id].label}${w?.status === "minimized" ? " (minimized)" : running ? " (open)" : ""}`}
              >
                <AppIcon kind={APPS[id].icon} />
                <span className="dock-tip" aria-hidden="true">
                  {APPS[id].label}
                </span>
              </button>
              <span className={`dock-dot ${running ? "is-on" : ""}`} aria-hidden="true" />
            </li>
          );
        })}
        <li className="dock-sep" aria-hidden="true" data-mobile="hide" />
        {LINKS.map((l) => (
          <li key={l.id} data-mag className="dock-item" data-mobile={MOBILE_DOCK.has(l.id) ? "show" : "hide"}>
            <a
              className="dock-btn"
              href={l.href}
              {...(l.id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={l.id === "email" ? "Email Hannah" : `${l.label} (opens in new tab)`}
            >
              <AppIcon kind={l.icon} />
              <span className="dock-tip" aria-hidden="true">
                {l.label}
              </span>
            </a>
            <span className="dock-dot" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </nav>
  );
}
