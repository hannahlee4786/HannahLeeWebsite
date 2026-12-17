"use client";

import { useState } from "react";
import { experience, profile, projects, stack } from "../../data";
import { DownloadIcon, MinusIcon, PlusIcon, PrintIcon } from "../Icons";

const ZOOM_MIN = 0.6;
const ZOOM_MAX = 1.6;
const RESUME_PROJECTS = ["mindlog", "lebron", "moodify", "mealshare"]; // Dance Cam & FIFO appear under Makers

const displayUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function ResumeApp() {
  const [zoom, setZoom] = useState(1);
  const step = (d: number) => setZoom((z) => Math.round(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z + d)) * 10) / 10);

  return (
    <div className="preview">
      <div className="toolbar">
        <span className="toolbar-title">Hannah_Lee_Resume</span>
        <div className="seg" role="group" aria-label="Zoom">
          <button type="button" className="icon-btn" onClick={() => step(-0.1)} disabled={zoom <= ZOOM_MIN} aria-label="Zoom out">
            <MinusIcon size={14} />
          </button>
          <output className="zoom-level" aria-live="polite">
            {Math.round(zoom * 100)}%
          </output>
          <button type="button" className="icon-btn" onClick={() => step(0.1)} disabled={zoom >= ZOOM_MAX} aria-label="Zoom in">
            <PlusIcon size={14} />
          </button>
        </div>
        {profile.resumePdf && (
          <a className="btn btn-sm" href={profile.resumePdf} download>
            <DownloadIcon size={14} /> PDF
          </a>
        )}
        <button type="button" className="btn btn-sm" onClick={() => window.print()}>
          <PrintIcon size={14} /> Print
        </button>
      </div>

      <div className="preview-canvas">
        <article className="resume-paper" style={{ zoom }} aria-label="Résumé">
          <header className="r-head">
            <h3>{profile.name}</h3>
            <p>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span aria-hidden="true"> · </span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                {displayUrl(profile.github)}
              </a>
              <span aria-hidden="true"> · </span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                {displayUrl(profile.linkedin)}
              </a>
            </p>
          </header>

          <section>
            <h4>Education</h4>
            <div className="r-item">
              <div className="r-line">
                <strong>{profile.education.school}</strong>
              </div>
              <p>{profile.education.detail}</p>
            </div>
          </section>

          <section>
            <h4>Experience</h4>
            {experience.map((e) => (
              <div key={e.id} className="r-item">
                <div className="r-line">
                  <strong>{e.role}</strong>
                  <span>{e.dates}</span>
                </div>
                <p className="r-org">{e.org}</p>
                <ul>
                  {e.resume.map((b) => (
                    <li key={b.slice(0, 24)}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h4>Projects</h4>
            {projects
              .filter((p) => RESUME_PROJECTS.includes(p.id))
              .map((p) => (
                <div key={p.id} className="r-item">
                  <div className="r-line">
                    <strong>
                      {p.title}
                      {p.badge && <span className="r-badge"> · {p.badge}</span>}
                    </strong>
                    <span>{p.context}</span>
                  </div>
                  <p>
                    {p.blurb} <em>{p.tags.join(", ")}</em>
                  </p>
                </div>
              ))}
          </section>

          <section>
            <h4>Skills</h4>
            {stack.map((s) => (
              <p key={s.label} className="r-skill">
                <strong>{s.label}:</strong> {s.items.join(", ")}
              </p>
            ))}
          </section>
        </article>
      </div>
      <footer className="pathbar">
        <span>Page 1 of 1</span>
      </footer>
    </div>
  );
}
