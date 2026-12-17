// Shared media-query helpers. Breakpoint must match the mobile block in globals.css.

export const MOBILE_QUERY = "(max-width: 767px)";

export const isMobile = () => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
