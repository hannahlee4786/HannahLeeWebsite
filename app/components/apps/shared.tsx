import type { Link } from "../../data";
import { ArrowIcon, GitHubIcon } from "../Icons";

export function Tags({ items, label = "Technologies" }: { items: string[]; label?: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function LinkButtons({ links }: { links: Link[] }) {
  return (
    <div className="link-row">
      {links.map((l) => (
        <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label === "GitHub" && <GitHubIcon size={14} />}
          {l.label}
          <ArrowIcon size={11} />
          <span className="sr-only">(opens in new tab)</span>
        </a>
      ))}
    </div>
  );
}

/** Sidebar list item used by the Notes / Finder / Mail-style windows. */
export function SideItem({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <li>
      <button type="button" className="side-item" aria-current={selected ? "true" : undefined} onClick={onSelect}>
        {children}
      </button>
    </li>
  );
}
