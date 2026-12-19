import Image from "next/image";
import bow from "../icon.png";
import { ResumeButton } from "./Resume";

const LINKS = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#work", label: "work" },
  { href: "#contact", label: "contact" },
];

export function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="nav-mark hand" aria-label="Hannah Lee, back to top">
        hannah lee
        <span aria-hidden="true">
          <Image src={bow} alt="" width={30} height={22} priority />
        </span>
      </a>
      <nav aria-label="Main">
        <ul className="nav-links type">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <ResumeButton className="nav-resume">resume</ResumeButton>
          </li>
        </ul>
      </nav>
    </header>
  );
}

/** Stitched divider between sections with a handwritten "next up" note (omit the prefix with `plain`). */
export function NextUp({ label, href, plain = false }: { label: string; href: string; plain?: boolean }) {
  return (
    <div className="next-up" aria-hidden="true">
      <span className="stitch" />
      <a href={href} className="hand" tabIndex={-1}>
        {plain ? "" : "next up: "}{label} ↓
      </a>
      <span className="stitch" />
    </div>
  );
}
