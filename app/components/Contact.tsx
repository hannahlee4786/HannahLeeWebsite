"use client";

import { useState } from "react";
import { profile } from "../data";
import { CheckIcon, CopyIcon } from "./Icons";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="chip"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard blocked: the address is visible and selectable */
        }
      }}
    >
      {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
      <span aria-live="polite">{copied ? "copied!" : "copy email"}</span>
    </button>
  );
}
