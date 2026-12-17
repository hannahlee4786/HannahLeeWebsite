import Image from "next/image";
import { experience, letterSets, projects, stack, stamps } from "../data";
import { ArrowIcon } from "./Icons";
import { Letters } from "./Letters";
import { Reveal } from "./Reveal";

/** Dates printed on a ticket stub (the stubs are from the original site). */
function Ticket({ src, children }: { src: string; children: React.ReactNode }) {
  return (
    <span className="ticket">
      <Image src={src} alt="" fill sizes="180px" />
      <span className="ticket-text type">{children}</span>
    </span>
  );
}

export function Experience() {
  const testing = stack.find((s) => s.label === "Testing")?.items ?? [];

  return (
    <section id="experience" className="section experience" aria-labelledby="exp-title">
      <header className="section-head">
        <h2 id="exp-title" className="letters-heading">
          <span className="sr-only">Experience</span>
          <Letters set={letterSets.experience} height={52} variant="bead" />
        </h2>
        <p className="annotation hand section-note" aria-hidden="true">
          where i&apos;ve worked + what i shipped
        </p>
      </header>

      <ol className="jobs">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.id} className="job" delay={i * 80}>
            <div className="job-side">
              <Ticket src={e.ticket}>{e.dates}</Ticket>
              <Image className="job-logo" src={e.logo} alt={`${e.org} logo`} width={64} height={64} />
            </div>

            <div className="job-main">
              <h3 className="job-role">{e.role}</h3>
              <a className="ink-link job-org" href={e.url} target="_blank" rel="noopener noreferrer">
                {e.org} <ArrowIcon size={11} />
                <span className="sr-only">(opens in new tab)</span>
              </a>
              <ul className="job-points">
                {e.resume.map((b) => (
                  <li key={b.slice(0, 24)}>{b}</li>
                ))}
              </ul>
              <p className="type job-tools">
                <span className="muted">tools </span>
                {e.tags.join(" · ")}
              </p>

              <details className="more">
                <summary>
                  <span className="type">in-my-own-words.txt</span>
                </summary>
                <div className="more-body">
                  {e.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </details>

              {e.image && (
                <figure className="job-photo">
                  <span className="job-photo-img">
                    <Image src={e.image} alt={e.imageAlt ?? ""} fill sizes="(max-width: 767px) 90vw, 420px" />
                  </span>
                </figure>
              )}

              {e.projects.length > 0 && (
                <div className="subs">
                  {e.projects.map((sp) => (
                    <article key={sp.name} className="sub" aria-labelledby={`sub-${sp.name}`}>
                      {sp.image && (
                        <figure className="polaroid sub-photo">
                          <span className="polaroid-img">
                            <Image src={sp.image} alt={sp.imageAlt ?? sp.name} fill sizes="160px" />
                          </span>
                          {sp.caption && <figcaption className="polaroid-caption hand">{sp.caption}</figcaption>}
                        </figure>
                      )}
                      <div>
                        <h4 id={`sub-${sp.name}`}>
                          {sp.name} <span className="type muted">{sp.dates}</span>
                        </h4>
                        <p className="type sub-tags">{sp.tags.join(" · ")}</p>
                        <p className="sub-links">
                          {projects.some((p) => p.title === sp.name) && (
                            <a className="ink-link" href={`#project-${projects.find((p) => p.title === sp.name)!.id}`}>
                              the full story ↓
                            </a>
                          )}
                          {sp.links.map((l) => (
                            <a key={l.href} className="ink-link" href={l.href} target="_blank" rel="noopener noreferrer">
                              {l.label.toLowerCase()} <ArrowIcon size={10} />
                              <span className="sr-only">: {sp.name} (opens in new tab)</span>
                            </a>
                          ))}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal as="section" className="toolbox" aria-labelledby="toolbox-title">
        <h3 id="toolbox-title" className="display-heading small">
          the <em>toolbox</em>
        </h3>
        <ul className="stamps">
          {stamps.map((s, i) => (
            <li key={s.label} className="stamp-item" style={{ "--i": i } as React.CSSProperties}>
              <span className="stamp-img">
                <Image src={s.src} alt="" fill sizes="80px" />
              </span>
              <span className="stamp-label type">{s.label}</span>
            </li>
          ))}
        </ul>
        <p className="type also">
          <span className="muted">also: </span>SQL · {testing.join(" · ")}
        </p>
      </Reveal>
    </section>
  );
}
