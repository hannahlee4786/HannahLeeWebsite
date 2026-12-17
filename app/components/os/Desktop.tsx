"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useState, type ComponentType } from "react";
import { profile } from "../../data";
import { AboutApp } from "../apps/AboutApp";
import { ContactApp } from "../apps/ContactApp";
import { ExperienceApp } from "../apps/ExperienceApp";
import { ProjectsApp } from "../apps/ProjectsApp";
import { ResumeApp } from "../apps/ResumeApp";
import { SkillsApp } from "../apps/SkillsApp";
import { APPS, APP_ORDER } from "./apps";
import { DesktopIcons } from "./DesktopIcons";
import { Dock } from "./Dock";
import { MenuBar } from "./MenuBar";
import { isMobile } from "./media";
import { Spotlight } from "./Spotlight";
import { Window } from "./Window";
import { WindowProvider, useWindows, type AppId } from "./WindowManager";

const CONTENT: Record<AppId, ComponentType> = {
  about: AboutApp,
  projects: ProjectsApp,
  experience: ExperienceApp,
  skills: SkillsApp,
  resume: ResumeApp,
  contact: ContactApp,
};

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** iOS-style widget greeting phone visitors on the home screen. Hidden on desktop. */
function WelcomeWidget() {
  const { open } = useWindows();
  return (
    <section className="widget" aria-labelledby="widget-title">
      <div className="widget-head">
        <Image src={profile.headshot} alt="" width={56} height={56} className="widget-photo" priority />
        <div>
          <h2 id="widget-title">{profile.name}</h2>
          <p>{profile.tagline}</p>
        </div>
      </div>
      <p className="widget-now">{profile.now}</p>
      <div className="widget-actions">
        <button type="button" className="btn btn-primary" onClick={() => open("projects")}>
          Projects
        </button>
        <button type="button" className="btn" onClick={() => open("experience")}>
          Experience
        </button>
        <button type="button" className="btn" onClick={() => open("resume")}>
          Resume
        </button>
      </div>
    </section>
  );
}

function Shell() {
  const { windows, close, remove } = useWindows();
  const [ready, setReady] = useState(false);
  const [spotlight, setSpotlight] = useState(false);
  const closeSpotlight = useCallback(() => setSpotlight(false), []);

  // Phones start on the home screen (with the welcome widget) instead of a full-screen About window.
  // Runs before paint, and globals.css hides windows on phones until `is-ready` is set, so nothing flashes.
  useIsoLayoutEffect(() => {
    if (isMobile()) {
      close("about");
      remove("about");
    }
    setReady(true);
  }, [close, remove]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlight((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const anyOpen = Object.values(windows).some((w) => w && w.status !== "minimized");

  return (
    <div className={`os ${ready ? "is-ready" : ""} ${anyOpen ? "has-open" : ""}`}>
      <a className="skip-link" href="#desktop">
        Skip to content
      </a>
      <h1 className="sr-only">{profile.name} — Software Engineering Portfolio</h1>
      <MenuBar onSpotlight={() => setSpotlight(true)} />
      <main className="desktop" id="desktop" tabIndex={-1}>
        <WelcomeWidget />
        <DesktopIcons />
        {APP_ORDER.map((id) => {
          if (!windows[id]) return null;
          const Content = CONTENT[id];
          const app = APPS[id];
          return (
            <Window key={id} id={id} title={app.title} width={app.width} height={app.height} className={app.className}>
              <Content />
            </Window>
          );
        })}
      </main>
      <Dock />
      {spotlight && <Spotlight onClose={closeSpotlight} />}
    </div>
  );
}

export function Desktop() {
  return (
    <WindowProvider>
      <Shell />
    </WindowProvider>
  );
}
