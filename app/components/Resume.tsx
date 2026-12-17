"use client";

import { experience, profile, projects, stack } from "../data";
import { DownloadIcon, PrintIcon } from "./Icons";

const DIALOG_ID = "resume-dialog";
const RESUME_PROJECTS = ["mindlog", "lebron", "moodify", "mealshare"]; // Dance Cam & FIFO are listed under Makers

const displayUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Opens the résumé sheet. Rendered as a "file" so it fits the scrapbook. */
export function ResumeButton({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => (document.getElementById(DIALOG_ID) as HTMLDialogElement | null)?.showModal()}
    >
      {children ?? "resume"}
    </button>
  );
}

/** One résumé page built from the same data as the rest of the site. Printable on its own. */
export function ResumeDialog() {
  const close = () => (document.getElementById(DIALOG_ID) as HTMLDialogElement | null)?.close();

  return (
    <dialog
      id={DIALOG_ID}
      className="resume-dialog"
      aria-labelledby="resume-name"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="resume-bar">
        <span className="type">resume.pdf</span>
        <span className="resume-actions">
          {profile.resumePdf && (
            <a className="chip" href={profile.resumePdf} download>
              <DownloadIcon size={14} /> download
            </a>
          )}
          <button type="button" className="chip" onClick={() => window.print()}>
            <PrintIcon size={14} /> print
          </button>
          <button type="button" className="chip" onClick={close} autoFocus>
            close <span aria-hidden="true">✕</span>
          </button>
        </span>
      </div>

      <article className="resume-paper">
        <header>
          <h2 id="resume-name">{profile.name}</h2>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a> ·{" "}
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              {displayUrl(profile.github)}
            </a>{" "}
            ·{" "}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              {displayUrl(profile.linkedin)}
            </a>
          </p>
        </header>

        <section>
          <h3>Education</h3>
          <p>
            <strong>{profile.education.school}</strong>
            <br />
            {profile.education.detail}
          </p>
        </section>

        <section>
          <h3>Experience</h3>
          {experience.map((e) => (
            <div key={e.id} className="r-item">
              <p className="r-line">
                <strong>{e.role}</strong>
                <span>{e.dates}</span>
              </p>
              <p className="r-sub">{e.org}</p>
              <ul>
                {e.resume.map((b) => (
                  <li key={b.slice(0, 24)}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h3>Projects</h3>
          {projects
            .filter((p) => RESUME_PROJECTS.includes(p.id))
            .map((p) => (
              <div key={p.id} className="r-item">
                <p className="r-line">
                  <strong>
                    {p.title}
                    {p.badge && <span className="r-badge"> · {p.badge}</span>}
                  </strong>
                  <span>{p.context}</span>
                </p>
                <p>
                  {p.blurb} <em>{p.tags.join(", ")}</em>
                </p>
              </div>
            ))}
        </section>

        <section>
          <h3>Skills</h3>
          {stack.map((s) => (
            <p key={s.label}>
              <strong>{s.label}:</strong> {s.items.join(", ")}
            </p>
          ))}
        </section>
      </article>
    </dialog>
  );
}
