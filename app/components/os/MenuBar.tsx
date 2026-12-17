"use client";

import { useEffect, useState } from "react";
import { profile } from "../../data";
import { MoonIcon, SearchIcon, SunIcon } from "../Icons";
import { APPS, APP_ORDER } from "./apps";
import { useWindows } from "./WindowManager";

type Theme = "light" | "dark";

function useTheme() {
  const [theme, setTheme] = useState<Theme | null>(null);

  // The inline script in layout.tsx sets data-theme before first paint; read it back here.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable (private mode): theme still applies for this visit */
    }
    setTheme(next);
  };

  return { theme, toggle };
}

function Clock() {
  const [now, setNow] = useState<{ date: string; time: string; iso: string } | null>(null);

  useEffect(() => {
    const dateFmt = new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" });
    const timeFmt = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
    const tick = () => {
      const d = new Date();
      // Same strings → React skips the re-render, so a 1s interval stays cheap.
      setNow((prev) => {
        const next = { date: dateFmt.format(d), time: timeFmt.format(d), iso: d.toISOString().slice(0, 16) };
        return prev && prev.date === next.date && prev.time === next.time ? prev : next;
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Rendered client-side only so server and client markup never disagree about the time.
  if (!now) return <span className="clock" aria-hidden="true" />;
  return (
    <time className="clock" dateTime={now.iso}>
      <span className="clock-date">{now.date}</span>
      <span>{now.time}</span>
    </time>
  );
}

export function MenuBar({ onSpotlight }: { onSpotlight: () => void }) {
  const { open, focused } = useWindows();
  const { theme, toggle } = useTheme();

  return (
    <header className="menubar">
      <nav className="menubar-left" aria-label="Sections">
        <button type="button" className="menubar-logo" onClick={() => open("about")} aria-label="About Hannah">
          <span aria-hidden="true">hl</span>
        </button>
        <button type="button" className="menubar-item menubar-name" onClick={() => open("about")}>
          {profile.name}
        </button>
        {APP_ORDER.filter((id) => id !== "about").map((id) => (
          <button
            key={id}
            type="button"
            className="menubar-item menubar-nav"
            aria-current={focused === id ? "true" : undefined}
            onClick={() => open(id)}
          >
            {APPS[id].label}
          </button>
        ))}
      </nav>

      <div className="menubar-right">
        <button
          type="button"
          className="menubar-icon"
          onClick={toggle}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? <SunIcon size={15} /> : <MoonIcon size={15} />}
        </button>
        <button
          type="button"
          className="menubar-icon"
          onClick={onSpotlight}
          aria-label="Search (Spotlight)"
          aria-keyshortcuts="Meta+K Control+K"
          title="Search  ⌘K"
        >
          <SearchIcon size={15} />
        </button>
        <Clock />
      </div>
    </header>
  );
}
