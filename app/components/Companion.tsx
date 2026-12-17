"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const LINES = [
  "hi! i'm capy :)",
  "psst… the polaroids are draggable",
  "the stickers peel, too",
  "have you opened the .txt files?",
  "you found the easter egg ✿",
];

/** A tiny pixel capybara (from the original site) that hops and chats when clicked. */
export function Companion() {
  const [line, setLine] = useState<string | null>(null);
  const [hop, setHop] = useState(false);
  const [hearts, setHearts] = useState(0);
  const clicks = useRef(0);
  const hideTimer = useRef(0);

  const say = (text: string) => {
    setLine(text);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setLine(null), 3200);
  };

  // Cheer when the visitor reaches the very bottom.
  useEffect(() => {
    const end = document.getElementById("page-end");
    if (!end) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        say("you made it to the end! thanks for visiting");
        io.disconnect();
      }
    });
    io.observe(end);
    return () => {
      io.disconnect();
      window.clearTimeout(hideTimer.current);
    };
  }, []);

  return (
    <div className="companion">
      {line && (
        <p className="companion-bubble hand" role="status">
          {line}
        </p>
      )}
      {hearts > 0 && (
        <span key={hearts} className="companion-hearts" aria-hidden="true">
          ♡ ♡ ♡
        </span>
      )}
      <button
        type="button"
        className={`companion-btn ${hop ? "is-hopping" : ""}`}
        aria-label="Capybara companion: say hi"
        onClick={() => {
          const n = clicks.current++;
          say(LINES[Math.min(n, LINES.length - 1)]);
          if (n >= LINES.length - 1) setHearts((h) => h + 1);
          setHop(true);
        }}
        onAnimationEnd={() => setHop(false)}
      >
        <Image src="/images/experiences/capybara.png" alt="" width={44} height={59} />
      </button>
    </div>
  );
}
