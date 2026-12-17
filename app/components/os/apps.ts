import { profile } from "../../data";
import type { IconKind } from "./AppIcon";
import type { AppId } from "./WindowManager";

export type AppMeta = {
  id: AppId;
  /** Window title. */
  title: string;
  /** Icon caption on the desktop, dock tooltip, and menu bar. */
  label: string;
  icon: IconKind;
  width: number;
  height: number;
  /** App-specific window chrome class. */
  className: string;
  /** Extra words Spotlight matches on. */
  keywords: string;
};

export const APPS: Record<AppId, AppMeta> = {
  about: {
    id: "about",
    title: "About Me — Notes",
    label: "About Me",
    icon: "about",
    width: 780,
    height: 540,
    className: "win-notes",
    keywords: "about bio intro hello story photos notes",
  },
  projects: {
    id: "projects",
    title: "Projects",
    label: "Projects",
    icon: "projects",
    width: 880,
    height: 580,
    className: "win-finder",
    keywords: "projects work portfolio apps finder",
  },
  experience: {
    id: "experience",
    title: "Experience",
    label: "Experience",
    icon: "experience",
    width: 900,
    height: 600,
    className: "win-mail",
    keywords: "experience work internship jobs roles",
  },
  skills: {
    id: "skills",
    title: "Skills",
    label: "Skills",
    icon: "skills",
    width: 640,
    height: 560,
    className: "win-settings",
    keywords: "skills tech stack languages frameworks tools",
  },
  resume: {
    id: "resume",
    title: "Résumé — Preview",
    label: "Resume",
    icon: "resume",
    width: 760,
    height: 640,
    className: "win-preview",
    keywords: "resume cv pdf preview",
  },
  contact: {
    id: "contact",
    title: "New Message",
    label: "Contact",
    icon: "contact",
    width: 620,
    height: 540,
    className: "win-compose",
    keywords: "contact email message mail hire",
  },
};

export const APP_ORDER: AppId[] = ["about", "projects", "experience", "skills", "resume", "contact"];

export type ExternalLink = { id: "github" | "linkedin" | "email"; label: string; href: string; icon: IconKind };

export const LINKS: ExternalLink[] = [
  { id: "github", label: "GitHub", href: profile.github, icon: "github" },
  { id: "linkedin", label: "LinkedIn", href: profile.linkedin, icon: "linkedin" },
  { id: "email", label: "Email", href: `mailto:${profile.email}`, icon: "email" },
];
