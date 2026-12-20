import Image from "next/image";
import bow from "../icon.png";

const LINKS = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#work", label: "projects" },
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
        </ul>
      </nav>
    </header>
  );
}

/** Stitched divider between sections with a handwritten label for the next one. */
export function NextUp({ label, href }: { label: string; href: string }) {
  return (
    <div className="next-up" aria-hidden="true">
      <span className="stitch" />
      <a href={href} className="hand" tabIndex={-1}>
        {label} ↓
      </a>
      <span className="stitch" />
    </div>
  );
}
