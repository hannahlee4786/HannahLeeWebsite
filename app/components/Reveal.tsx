"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  /** Stagger in ms. */
  delay?: number;
  children: ReactNode;
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * Fades + lifts content in the first time it scrolls into view.
 * Content is only hidden when JS is running (html.js), and never under reduced motion (see globals.css).
 */
export function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.in = "";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--delay": `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
