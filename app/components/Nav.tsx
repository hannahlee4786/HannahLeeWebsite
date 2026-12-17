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
        hannah lee<span aria-hidden="true">✿</span>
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

/** Stitched divider between sections with a handwritten "next up" note. */
export function NextUp({ label, href }: { label: string; href: string }) {
  return (
    <div className="next-up" aria-hidden="true">
      <span className="stitch" />
      <a href={href} className="hand" tabIndex={-1}>
        next up: {label} ↓
      </a>
      <span className="stitch" />
    </div>
  );
}
