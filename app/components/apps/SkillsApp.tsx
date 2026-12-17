"use client";

import { useMemo, useState } from "react";
import { experience, projects, stack } from "../../data";
import { SearchIcon } from "../Icons";
import { useWindows } from "../os/WindowManager";

// Where each technology was actually used, derived from project & experience tags.
const usedIn = (() => {
  const map = new Map<string, { label: string; app: "projects" | "experience"; id: string }[]>();
  const add = (tag: string, label: string, app: "projects" | "experience", id: string) => {
    const key = tag.toLowerCase();
    const list = map.get(key) ?? [];
    if (!list.some((x) => x.label === label)) list.push({ label, app, id });
    map.set(key, list);
  };
  for (const p of projects) for (const t of p.tags) add(t, p.title, "projects", p.id);
  for (const e of experience) for (const t of e.tags) add(t, e.org.split(" (")[0], "experience", e.id);
  return map;
})();

const COLORS = ["#ff9f0a", "#30d158", "#0a84ff", "#bf5af2"];

export function SkillsApp() {
  const { open } = useWindows();
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stack
      .map((g) => ({ ...g, items: g.items.filter((s) => !q || s.toLowerCase().includes(q)) }))
      .filter((g) => g.items.length > 0);
  }, [query]);

  return (
    <div className="settings">
      <div className="settings-top">
        <label className="search search-wide">
          <SearchIcon size={13} />
          <span className="sr-only">Search skills</span>
          <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="settings-scroll">
        {groups.length === 0 && <p className="empty">No skills match “{query}”.</p>}
        {groups.map((g) => {
          const color = COLORS[stack.findIndex((s) => s.label === g.label) % COLORS.length];
          return (
            <section key={g.label} className="group" aria-labelledby={`skills-${g.label}`}>
              <h3 id={`skills-${g.label}`} className="group-label">
                {g.label}
              </h3>
              <ul className="group-list">
                {g.items.map((s) => {
                  const uses = usedIn.get(s.toLowerCase()) ?? [];
                  return (
                    <li key={s} className="group-row">
                      <span className="skill-glyph" style={{ background: color }} aria-hidden="true">
                        {s[0]}
                      </span>
                      <span className="skill-name">{s}</span>
                      <span className="skill-uses">
                        {uses.map((u, i) => (
                          <span key={u.label}>
                            {i > 0 && ", "}
                            <button type="button" className="text-link" onClick={() => open(u.app, u.id)}>
                              {u.label}
                            </button>
                          </span>
                        ))}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
