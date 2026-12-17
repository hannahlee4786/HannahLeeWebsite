"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { experience, projects } from "../../data";
import { SearchIcon } from "../Icons";
import { AppIcon, type IconKind } from "./AppIcon";
import { APPS, APP_ORDER, LINKS } from "./apps";
import { useWindows, type AppId } from "./WindowManager";

type Result = {
  key: string;
  label: string;
  hint: string;
  icon: IconKind;
  haystack: string;
  run: { app: AppId; target?: string } | { href: string };
};

const RESULTS: Result[] = [
  ...APP_ORDER.map<Result>((id) => ({
    key: `app-${id}`,
    label: APPS[id].label,
    hint: "Application",
    icon: APPS[id].icon,
    haystack: `${APPS[id].label} ${APPS[id].keywords}`,
    run: { app: id },
  })),
  ...projects.map<Result>((p) => ({
    key: `project-${p.id}`,
    label: p.title,
    hint: p.context ? `Project · ${p.context}` : "Project",
    icon: "projects",
    haystack: `${p.title} ${p.context ?? ""} ${p.blurb} ${p.tags.join(" ")}`,
    run: { app: "projects", target: p.id },
  })),
  ...experience.map<Result>((e) => ({
    key: `exp-${e.id}`,
    label: e.org,
    hint: `Experience · ${e.role}`,
    icon: "experience",
    haystack: `${e.org} ${e.role} ${e.tags.join(" ")}`,
    run: { app: "experience", target: e.id },
  })),
  ...LINKS.map<Result>((l) => ({
    key: `link-${l.id}`,
    label: l.label,
    hint: "Link",
    icon: l.icon,
    haystack: `${l.label} contact`,
    run: { href: l.href },
  })),
];

export function Spotlight({ onClose }: { onClose: () => void }) {
  const { open } = useWindows();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => prev?.focus?.({ preventScroll: true });
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RESULTS.filter((r) => r.key.startsWith("app-"));
    return RESULTS.filter((r) => r.haystack.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  const choose = (r: Result | undefined) => {
    if (!r) return;
    onClose();
    if ("href" in r.run) {
      if (r.run.href.startsWith("mailto:")) window.location.href = r.run.href;
      else window.open(r.run.href, "_blank", "noopener,noreferrer");
    } else {
      open(r.run.app, r.run.target);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div className="spotlight-backdrop" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="spotlight" role="dialog" aria-modal="true" aria-label="Spotlight search">
        <div className="spotlight-field">
          <SearchIcon size={20} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[index] ? `${listId}-${index}` : undefined}
            aria-autocomplete="list"
            placeholder="Search projects, experience, skills…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            onBlur={(e) => {
              // Close when focus leaves the dialog (e.g. Tab), but not when clicking a result.
              if (!e.currentTarget.closest(".spotlight")?.contains(e.relatedTarget)) onClose();
            }}
          />
        </div>
        {results.length > 0 ? (
          <ul className="spotlight-results" id={listId} role="listbox" aria-label="Results">
            {results.map((r, i) => (
              <li
                key={r.key}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === index}
                className="spotlight-row"
                onPointerMove={() => setIndex(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(r)}
              >
                <AppIcon kind={r.icon} size={26} />
                <span className="spotlight-label">{r.label}</span>
                <span className="spotlight-hint">{r.hint}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="spotlight-empty">No results for “{query}”</p>
        )}
      </div>
    </div>
  );
}
