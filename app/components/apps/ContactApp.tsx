"use client";

import { useId, useState, type FormEvent } from "react";
import { profile } from "../../data";
import { ArrowIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, SendIcon } from "../Icons";

/** Mail-style compose window. "Send" hands off to the visitor's mail app via mailto: (no backend). */
export function ContactApp() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState(false);
  const id = useId();

  const send = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    // URLSearchParams encodes spaces as "+", which mail clients show literally.
    const query = params.toString().replace(/\+/g, "%20");
    window.location.href = `mailto:${profile.email}${query ? `?${query}` : ""}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is still visible and selectable */
    }
  };

  return (
    <form className="compose" onSubmit={send}>
      <div className="toolbar">
        <span className="toolbar-title">New Message</span>
        <button type="submit" className="btn btn-primary btn-sm">
          <SendIcon size={13} /> Send
        </button>
      </div>

      <div className="compose-field">
        <span className="compose-label" id={`${id}-to`}>
          To:
        </span>
        <span className="recipient" aria-labelledby={`${id}-to`}>
          {profile.name} &lt;{profile.email}&gt;
        </span>
        <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
      <label className="compose-field">
        <span className="compose-label">Subject:</span>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} autoComplete="off" />
      </label>
      <label className="compose-body">
        <span className="sr-only">Message</span>
        <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder={`Hi ${profile.firstName},`} />
      </label>

      <footer className="compose-foot">
        <span className="muted">Or find me on</span>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
          <LinkedInIcon size={13} /> LinkedIn <ArrowIcon size={10} />
          <span className="sr-only">(opens in new tab)</span>
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
          <GitHubIcon size={13} /> GitHub <ArrowIcon size={10} />
          <span className="sr-only">(opens in new tab)</span>
        </a>
      </footer>
    </form>
  );
}
