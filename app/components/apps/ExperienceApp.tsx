"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { experience } from "../../data";
import { ArrowIcon } from "../Icons";
import { useWindows } from "../os/WindowManager";
import { LinkButtons, SideItem, Tags } from "./shared";

export function ExperienceApp() {
  const payload = useWindows().windows.experience?.payload;
  const [selected, setSelected] = useState(payload?.target ?? experience[0].id);

  useEffect(() => {
    if (payload) setSelected(payload.target);
  }, [payload]);

  const e = experience.find((x) => x.id === selected) ?? experience[0];

  return (
    <div className="split mail">
      <aside className="sidebar mail-list">
        <p className="side-heading">Experience · {experience.length}</p>
        <ul>
          {experience.map((x) => (
            <SideItem key={x.id} selected={x.id === e.id} onSelect={() => setSelected(x.id)}>
              <span className="mail-row">
                <Image src={x.logo} alt="" width={32} height={32} className="org-logo" sizes="32px" />
                <span className="mail-row-text">
                  <span className="side-title">{x.org}</span>
                  <span className="side-role">{x.role}</span>
                  <span className="side-preview">{x.dates}</span>
                </span>
              </span>
            </SideItem>
          ))}
        </ul>
      </aside>

      <article className="pane mail-body" aria-labelledby={`exp-${e.id}`} key={e.id}>
        <header className="exp-head">
          <Image src={e.logo} alt={`${e.org} logo`} width={56} height={56} className="org-logo lg" sizes="56px" />
          <div>
            <h3 id={`exp-${e.id}`}>{e.role}</h3>
            <a className="org-link" href={e.url} target="_blank" rel="noopener noreferrer">
              {e.org} <ArrowIcon size={11} />
              <span className="sr-only">(opens in new tab)</span>
            </a>
            <p className="muted">{e.dates}</p>
          </div>
        </header>

        {e.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <Tags items={e.tags} />

        {e.image && (
          <div className="exp-photo">
            <Image src={e.image} alt={e.imageAlt ?? ""} fill sizes="(max-width: 767px) 100vw, 560px" />
          </div>
        )}

        {e.projects.length > 0 && (
          <>
            <h4 className="section-label">Projects</h4>
            <div className="subprojects">
              {e.projects.map((sp) => (
                <section key={sp.name} className="subproject" aria-labelledby={`sp-${sp.name}`}>
                  {sp.image && (
                    <div className="subproject-img">
                      <Image src={sp.image} alt={sp.imageAlt ?? sp.name} fill sizes="(max-width: 767px) 100vw, 260px" />
                    </div>
                  )}
                  <div>
                    <h5 id={`sp-${sp.name}`}>
                      {sp.name} <span className="muted">· {sp.dates}</span>
                    </h5>
                    {sp.paragraphs.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                    <Tags items={sp.tags} />
                    <LinkButtons links={sp.links} />
                  </div>
                </section>
              ))}
            </div>
          </>
        )}
      </article>
    </div>
  );
}
