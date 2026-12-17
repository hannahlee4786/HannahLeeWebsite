"use client";

import Image from "next/image";
import { useState } from "react";
import { photos, profile, story } from "../../data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../Icons";
import { useWindows } from "../os/WindowManager";
import { SideItem } from "./shared";

const NOTES = [
  { id: "hello", title: `Hi, I'm ${profile.firstName}!`, preview: profile.tagline },
  { id: "story", title: "My story", preview: "Rubik's Cubes, psychology, and cafés" },
  { id: "photos", title: "Snapshots", preview: `${photos.length} photos` },
] as const;

type NoteId = (typeof NOTES)[number]["id"];

function Hello() {
  const { open } = useWindows();
  return (
    <>
      <div className="note-hero">
        <Image
          src={profile.headshot}
          alt={`Portrait of ${profile.name}`}
          width={132}
          height={170}
          className="note-photo"
          priority
          sizes="132px"
        />
        <div>
          <h3 className="note-title">Hi, I&apos;m {profile.name}.</h3>
          <p className="note-sub">{profile.tagline}</p>
        </div>
      </div>
      <p>{profile.intro}</p>
      <p className="note-callout">
        <strong>Currently:</strong> {profile.now}
      </p>

      <h4 className="note-h">Start exploring</h4>
      <div className="quick-actions">
        <button type="button" className="btn btn-primary" onClick={() => open("projects")}>
          View projects
        </button>
        <button type="button" className="btn" onClick={() => open("experience")}>
          Experience
        </button>
        <button type="button" className="btn" onClick={() => open("resume")}>
          Résumé
        </button>
        <button type="button" className="btn" onClick={() => open("contact")}>
          Contact
        </button>
      </div>

      <div className="link-row note-links">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          <GitHubIcon size={14} /> GitHub<span className="sr-only"> (opens in new tab)</span>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <LinkedInIcon size={14} /> LinkedIn<span className="sr-only"> (opens in new tab)</span>
        </a>
        <a href={`mailto:${profile.email}`}>
          <MailIcon size={14} /> {profile.email}
        </a>
      </div>
      <p className="note-tip">
        Tip: press <kbd>⌘</kbd> <kbd>K</kbd> to search everything.
      </p>
    </>
  );
}

function Story() {
  return (
    <>
      <h3 className="note-title">My story</h3>
      {story.map((p) => (
        <p key={p.slice(0, 24)}>{p}</p>
      ))}
    </>
  );
}

function Photos() {
  return (
    <>
      <h3 className="note-title">Snapshots</h3>
      <ul className="snapshots">
        {photos.map((p) => (
          <li key={p.src}>
            <figure>
              <div className="snapshot-img">
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 767px) 80vw, 200px" />
              </div>
              <figcaption>{p.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}

export function AboutApp() {
  const [note, setNote] = useState<NoteId>("hello");

  return (
    <div className="split notes">
      <aside className="sidebar">
        <p className="side-heading">Notes</p>
        <ul>
          {NOTES.map((n) => (
            <SideItem key={n.id} selected={note === n.id} onSelect={() => setNote(n.id)}>
              <span className="side-title">{n.title}</span>
              <span className="side-preview">{n.preview}</span>
            </SideItem>
          ))}
        </ul>
      </aside>
      <article className="pane note-body">
        {note === "hello" && <Hello />}
        {note === "story" && <Story />}
        {note === "photos" && <Photos />}
      </article>
    </div>
  );
}
