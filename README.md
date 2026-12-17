# 🎀 Hannah Lee Website

A personal portfolio built with Next.js that looks and works like a macOS desktop. Each section opens as its own window, and on phones the site switches to an iOS-style home screen with full-screen apps.

🫧 **Live Site:** [hannahsooyeon.vercel.app](https://hannahsooyeon.vercel.app/)

## Features

- **🖥️ Desktop shell**: translucent menu bar with a live clock, a light/dark toggle, and Spotlight search (⌘K). Desktop icons and a magnifying dock open every section.
- **🪟 Real windows**: drag, focus, minimize to the dock, maximize, close, and keep several open at once. All window state lives in one reducer (`app/components/os/WindowManager.tsx`).
- **📝 About Me (Notes)**: intro, my story, and photo snapshots.
- **🗂️ Projects (Finder)**: icon and list views, filters, search, and project details.
- **💼 Experience (Mail)**: roles plus the Viterbi Makers projects (Dance Cam, FIFO).
- **⚙️ Skills (System Settings)**: tech stack, linked to the projects that use each skill.
- **📄 Résumé (Preview)**: zoomable, printable résumé page. Set `profile.resumePdf` in `app/data.ts` to add a PDF download.
- **💌 Contact (Mail compose)**: writes an email that opens in the visitor's own mail app.
- **📱 Mobile**: iOS-style home screen, welcome widget, and full-screen apps.
- **♿ Accessible**: keyboard navigation, visible focus, reduced-motion support.

All content lives in `app/data.ts`.

## Prerequisites

- **Node.js 18+**
- **npm** (or yarn/pnpm)
- A modern web browser

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/hannahlee4786/HannahLee.git
cd HannahLee
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The website will be available at:

```
http://localhost:3000
```

## Running the App

1. Clone the repository.
2. Install project dependencies using `npm install`.
3. Start the development server with `npm run dev`.
4. Open **http://localhost:3000** in your browser.
5. Any changes made to the codebase will automatically reload the application.

## Tech Stack

- **Next.js** — React framework powering the application
- **React** — Component-based frontend library
- **TypeScript** — Type-safe JavaScript development
- **HTML** — Semantic page structure and content
- **CSS** — Custom styling, container queries, and CSS animations (no animation libraries)
- **Vercel** — Deployment and hosting platform
