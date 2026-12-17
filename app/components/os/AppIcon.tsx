// Flat, macOS-inspired app & folder icons drawn in SVG (no image assets, no gradients).

export type IconKind =
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "resume"
  | "contact"
  | "github"
  | "linkedin"
  | "email";

/** Squircle-ish tile used by "app" icons. */
const Tile = ({ fill, stroke }: { fill: string; stroke?: string }) => (
  <rect x="4" y="4" width="56" height="56" rx="13" fill={fill} stroke={stroke} strokeWidth={stroke ? 1 : 0} />
);

/** macOS-style blue folder with an engraved symbol. */
const Folder = ({ children }: { children: React.ReactNode }) => (
  <>
    <path d="M6 16a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v4H6z" fill="#5aaef0" />
    <rect x="6" y="21" width="52" height="33" rx="4" fill="#7cc2f7" />
    <g stroke="#4a9ae0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {children}
    </g>
  </>
);

const glyphs: Record<IconKind, React.ReactNode> = {
  // Notes: white page, yellow header band, ruled lines.
  about: (
    <>
      <Tile fill="#fffdf6" stroke="rgba(0,0,0,0.08)" />
      <path d="M4 17a13 13 0 0 1 13-13h30a13 13 0 0 1 13 13H4Z" fill="#f7c843" />
      <g stroke="#d9d4c7" strokeWidth="1.6">
        <path d="M12 28h40M12 36h40M12 44h40M12 52h26" />
      </g>
    </>
  ),
  projects: (
    <Folder>
      <path d="m27 33-5 4.5 5 4.5M37 33l5 4.5-5 4.5M33.5 31l-3 13" />
    </Folder>
  ),
  experience: (
    <Folder>
      <rect x="22" y="32" width="20" height="13" rx="2.5" />
      <path d="M28 32v-2.5a1.5 1.5 0 0 1 1.5-1.5h5a1.5 1.5 0 0 1 1.5 1.5V32M22 38h20" />
    </Folder>
  ),
  // System Settings-like gear on graphite.
  skills: (
    <>
      <Tile fill="#8e8e93" />
      <circle cx="32" cy="32" r="16" fill="none" stroke="#e5e5ea" strokeWidth="5" strokeDasharray="4.2 4.2" />
      <circle cx="32" cy="32" r="12" fill="#d1d1d6" />
      <circle cx="32" cy="32" r="5" fill="#8e8e93" />
    </>
  ),
  // Preview-like document with folded corner.
  resume: (
    <>
      <path d="M14 6h26l12 12v38a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z" fill="#ffffff" stroke="rgba(0,0,0,0.12)" />
      <path d="M40 6v9a3 3 0 0 0 3 3h9" fill="#e9e9ee" stroke="rgba(0,0,0,0.12)" />
      <g stroke="#c7c7cc" strokeWidth="2" strokeLinecap="round">
        <path d="M18 26h20M18 32h28M18 38h28M18 44h22" />
      </g>
      <rect x="17" y="13" width="15" height="7" rx="2" fill="#ff5f57" />
    </>
  ),
  // Mail-like envelope on blue.
  contact: (
    <>
      <Tile fill="#2f8af5" />
      <rect x="14" y="20" width="36" height="25" rx="3" fill="#ffffff" />
      <path d="m15 22 17 12 17-12" fill="none" stroke="#2f8af5" strokeWidth="2.4" strokeLinejoin="round" />
    </>
  ),
  github: (
    <>
      <Tile fill="#1f2328" />
      <g transform="translate(16 16) scale(1.333)" fill="#ffffff">
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
      </g>
    </>
  ),
  linkedin: (
    <>
      <Tile fill="#0a66c2" />
      <g fill="#ffffff">
        <rect x="19" y="27" width="6" height="18" rx="1" />
        <circle cx="22" cy="20.5" r="3.5" />
        <path d="M29 27h5.6v2.6c.9-1.6 2.8-3 5.5-3 4.8 0 5.9 3.1 5.9 7.2V45h-6v-9.6c0-2.2-.4-3.8-2.5-3.8s-2.5 1.6-2.5 3.8V45h-6Z" />
      </g>
    </>
  ),
  email: (
    <>
      <Tile fill="#ffffff" stroke="rgba(0,0,0,0.1)" />
      <circle cx="32" cy="32" r="13" fill="none" stroke="#2f8af5" strokeWidth="4" />
      <circle cx="32" cy="32" r="5.5" fill="none" stroke="#2f8af5" strokeWidth="4" />
      <path d="M37.5 27v7.5c0 3 4.5 3 6 1" fill="none" stroke="#2f8af5" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};

export function AppIcon({ kind, size = 56 }: { kind: IconKind; size?: number }) {
  return (
    <svg className="app-icon" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {glyphs[kind]}
    </svg>
  );
}
