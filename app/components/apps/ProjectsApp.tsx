"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { profile, projects, type Project, type ProjectKind } from "../../data";
import { ChevronLeftIcon, ChevronRightIcon, GitHubIcon, GridIcon, ListIcon, SearchIcon, StarIcon } from "../Icons";
import { useWindows } from "../os/WindowManager";
import { LinkButtons, SideItem, Tags } from "./shared";

type Filter = "all" | ProjectKind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
];

/** Finder-style thumbnail: app icon if there is one, otherwise a screenshot, otherwise a tiny desktop. */
function Thumb({ p, size }: { p: Project; size: number }) {
  if (p.icon) {
    return <Image src={p.icon} alt="" width={size} height={size} className="thumb thumb-icon" sizes={`${size}px`} />;
  }
  if (p.image) {
    return (
      <span className="thumb thumb-shot" style={{ width: size, height: size }}>
        <Image src={p.image} alt="" fill sizes={`${size}px`} />
      </span>
    );
  }
  return <span className="thumb thumb-site" style={{ width: size, height: size }} aria-hidden="true" />;
}

function Detail({ p }: { p: Project }) {
  return (
    <article className="project-detail" aria-labelledby={`project-${p.id}`}>
      <header className="project-head">
        <Thumb p={p} size={64} />
        <div>
          <h3 id={`project-${p.id}`}>{p.title}</h3>
          <p className="muted">{[p.context, p.dates, p.kind === "mobile" ? "Mobile" : "Web"].filter(Boolean).join(" · ")}</p>
          {p.badge && (
            <p className="badge">
              <StarIcon /> {p.badge}
            </p>
          )}
        </div>
      </header>
      {p.image && (
        <div className="project-shot">
          <Image src={p.image} alt={p.imageAlt ?? p.title} fill sizes="(max-width: 767px) 100vw, 560px" />
        </div>
      )}
      {p.description.split("\n\n").map((para) => (
        <p key={para.slice(0, 24)}>{para}</p>
      ))}
      <Tags items={p.tags} />
      <LinkButtons links={p.links} />
    </article>
  );
}

export function ProjectsApp() {
  const { windows } = useWindows();
  const payload = windows.projects?.payload;
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<string | null>(payload?.target ?? null);
  const [forward, setForward] = useState<string | null>(null);

  // Deep links (Spotlight) jump straight to a project.
  useEffect(() => {
    if (payload) setSelected(payload.target);
  }, [payload]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (filter === "all" || p.kind === filter) &&
        (!q || `${p.title} ${p.blurb} ${p.tags.join(" ")} ${p.context ?? ""}`.toLowerCase().includes(q)),
    );
  }, [filter, query]);

  const current = projects.find((p) => p.id === selected);
  const folder = FILTERS.find((f) => f.id === filter)!.label;

  const openProject = (id: string) => {
    setSelected(id);
    setForward(null);
  };
  const back = () => {
    setForward(selected);
    setSelected(null);
  };

  return (
    <div className="split finder">
      <aside className="sidebar">
        <p className="side-heading">Favorites</p>
        <ul>
          {FILTERS.map((f) => (
            <SideItem
              key={f.id}
              selected={!current && filter === f.id}
              onSelect={() => {
                setFilter(f.id);
                setSelected(null);
              }}
            >
              <span className="side-title">{f.label}</span>
              <span className="side-count">{projects.filter((p) => f.id === "all" || p.kind === f.id).length}</span>
            </SideItem>
          ))}
        </ul>
        <p className="side-heading">Elsewhere</p>
        <ul>
          <li>
            <a className="side-item" href={profile.github} target="_blank" rel="noopener noreferrer">
              <span className="side-title">
                <GitHubIcon size={13} /> GitHub
              </span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </li>
        </ul>
      </aside>

      <section className="pane finder-pane" aria-label={current ? current.title : folder}>
        <div className="toolbar">
          <div className="seg">
            <button type="button" className="icon-btn" onClick={back} disabled={!current} aria-label="Back">
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => forward && openProject(forward)}
              disabled={!forward || !!current}
              aria-label="Forward"
            >
              <ChevronRightIcon />
            </button>
          </div>
          <span className="toolbar-title">{current ? current.title : folder}</span>
          {!current && (
            <>
              <div className="seg" role="group" aria-label="View">
                <button
                  type="button"
                  className="icon-btn"
                  aria-pressed={view === "grid"}
                  aria-label="Icon view"
                  onClick={() => setView("grid")}
                >
                  <GridIcon size={15} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-pressed={view === "list"}
                  aria-label="List view"
                  onClick={() => setView("list")}
                >
                  <ListIcon size={15} />
                </button>
              </div>
              <label className="search">
                <SearchIcon size={13} />
                <span className="sr-only">Search projects</span>
                <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
              </label>
            </>
          )}
        </div>

        <div className="finder-content">
          {current ? (
            <Detail p={current} />
          ) : visible.length === 0 ? (
            <p className="empty">No projects match “{query}”.</p>
          ) : view === "grid" ? (
            <ul className="icon-grid">
              {visible.map((p) => (
                <li key={p.id}>
                  <button type="button" className="grid-item" onClick={() => openProject(p.id)}>
                    <Thumb p={p} size={72} />
                    <span className="grid-name">{p.title}</span>
                    <span className="grid-meta">{p.badge ? `★ ${p.badge}` : p.context ?? p.tags[0]}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="list-view">
              <li className="list-head" aria-hidden="true">
                <span>Name</span>
                <span>About</span>
                <span>Built with</span>
              </li>
              {visible.map((p) => (
                <li key={p.id}>
                  <button type="button" className="list-row" onClick={() => openProject(p.id)}>
                    <span className="list-name">
                      <Thumb p={p} size={22} />
                      {p.title}
                    </span>
                    <span className="muted">{p.blurb}</span>
                    <span className="muted">{p.tags.slice(0, 3).join(", ")}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="pathbar">
          <span>
            Projects{current ? ` › ${current.title}` : filter !== "all" ? ` › ${folder}` : ""}
          </span>
          <span>{current ? "" : `${visible.length} item${visible.length === 1 ? "" : "s"}`}</span>
        </footer>
      </section>
    </div>
  );
}
