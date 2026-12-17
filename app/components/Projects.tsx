import Image from "next/image";
import type { CSSProperties } from "react";
import { letterSets, projects, type Project } from "../data";
import { ArrowIcon, StarIcon } from "./Icons";
import { Arrow, Tape } from "./Doodles";
import { Letters } from "./Letters";
import { Reveal } from "./Reveal";

const TAPES = ["butter", "sky", "pink", "sage", "lilac"] as const;

function ProjectVisual({ p, i }: { p: Project; i: number }) {
  return (
    <div className="pv">
      {/* The peek photo sits behind the paper and slides out on hover/focus. */}
      {p.peek && (
        <figure className="pv-peek polaroid">
          <span className="pv-peek-img">
            <Image src={p.peek.src} alt={p.peek.alt} fill sizes="200px" />
          </span>
          <figcaption className="polaroid-caption hand">{p.peek.caption}</figcaption>
        </figure>
      )}
      <div className="pv-paper">
        <Tape color={TAPES[i % TAPES.length]} className="tape-corner" />
        {p.image && (
          <div className="pv-shot">
            <Image src={p.image} alt={p.imageAlt ?? p.title} fill sizes="(max-width: 767px) 90vw, 620px" />
          </div>
        )}
        {p.sign && (
          <span className="pv-sign">
            <Image src={p.sign.src} alt="" fill sizes="240px" />
          </span>
        )}
      </div>
      {p.sticker && (
        <span className="pv-sticker" aria-hidden="true">
          <Image src={p.sticker} alt="" fill sizes="96px" />
        </span>
      )}
    </div>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const meta = [p.context, p.dates, p.kind === "mobile" ? "mobile" : "web"].filter(Boolean).join(" · ");
  return (
    <Reveal
      as="article"
      className="project"
      aria-labelledby={`p-${p.id}`}
      id={`project-${p.id}`}
    >
      <div className="project-grid" style={{ "--tint": p.color } as CSSProperties} data-flip={i % 2 === 1 || undefined}>
        <ProjectVisual p={p} i={i} />

        <div className="project-text">
          <p className="project-meta type">
            <span className="project-num">{String(i + 1).padStart(2, "0")}</span> {meta}
          </p>
          <h3 id={`p-${p.id}`} className="project-title">
            {p.title}
          </h3>
          {p.badge && (
            <p className="stamp">
              <StarIcon /> {p.badge}
            </p>
          )}
          <p className="project-blurb">{p.blurb}</p>

          <ul className="project-highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <p className="project-stack type">
            <span className="muted">built with </span>
            {p.tags.join(" · ")}
          </p>

          {p.icon && p.iconNote && (
            <p className="icon-note">
              <Image src={p.icon} alt={`${p.title} app icon`} width={44} height={44} />
              <span className="hand">{p.iconNote}</span>
            </p>
          )}

          <details className="more">
            <summary>
              <span className="type">read-the-full-story.txt</span>
            </summary>
            <div className="more-body">
              {p.description.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </details>

          <p className="project-links">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="ink-link">
                {l.label.toLowerCase()} <ArrowIcon size={11} />
                <span className="sr-only">: {p.title} (opens in new tab)</span>
              </a>
            ))}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="work" className="section projects" aria-labelledby="work-title">
      <header className="section-head">
        <h2 id="work-title" className="letters-heading">
          <span className="sr-only">Projects</span>
          <Letters set={letterSets.projects} height={70} variant="denim" />
        </h2>
        <p className="annotation hand section-note" aria-hidden="true">
          things i&apos;ve built!
          <span className="hint-mouse"> hover the photos</span>
          <span className="hint-touch"> peek at the photos</span>
          <Arrow shape="down" />
        </p>
      </header>
      <div className="project-list">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
