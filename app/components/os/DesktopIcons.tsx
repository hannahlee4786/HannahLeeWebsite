"use client";

import { AppIcon } from "./AppIcon";
import { APPS, APP_ORDER, LINKS } from "./apps";
import { useWindows } from "./WindowManager";

/** On phones these live in the dock instead of the home-screen grid. */
const DOCKED_ON_MOBILE = new Set<string>(["projects", "experience", "resume"]);

export function DesktopIcons() {
  const { open } = useWindows();

  return (
    <nav className="desktop-icons" aria-label="Desktop">
      <ul>
        {APP_ORDER.map((id) => (
          <li key={id} data-mobile={DOCKED_ON_MOBILE.has(id) ? "hide" : "show"}>
            <button type="button" className="desk-icon" onClick={() => open(id)}>
              <AppIcon kind={APPS[id].icon} size={60} />
              <span className="desk-label">{APPS[id].label}</span>
            </button>
          </li>
        ))}
        {/* External links show up as home-screen apps on phones only (the dock covers them on desktop). */}
        {LINKS.filter((l) => l.id !== "email").map((l) => (
          <li key={l.id} data-desktop="hide">
            <a className="desk-icon" href={l.href} target="_blank" rel="noopener noreferrer">
              <AppIcon kind={l.icon} size={60} />
              <span className="desk-label">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
