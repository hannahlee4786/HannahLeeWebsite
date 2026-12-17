# 🎀 Hannah Lee Website

A personal portfolio built with Next.js, designed as an interactive digital scrapbook: cut-out letters, polaroids, sticky notes, stickers, and little text files, alongside the projects and experience recruiters need to see.

🫧 **Live Site:** [hannahsooyeon.vercel.app](https://hannahsooyeon.vercel.app/)

## Features

- **✂️ Hero**: my name in hand-made ransom-note letters (hover to lift them, click to flip them), plus a draggable polaroid, a sticky note and stickers, and quick links to GitHub, LinkedIn, email and my résumé.
- **🧸 Projects**: an editorial layout where every project has its own paper color, title sign and sticker. Hover a project to pull out a second photo. Each one lists key contributions and tech, plus a "read the full story" file you can expand.
- **📝 About me**: my story on lined paper, a pile of draggable polaroids, expandable `.txt` files (`currently.txt`, `interests.txt`…), and a sticker sheet you can peel, rearrange and reset.
- **🎟️ Experience**: dates on ticket stubs, scannable bullet points, my Viterbi Makers projects, and a "toolbox" of wax-seal tech stamps.
- **📄 Résumé**: a printable résumé sheet built from the same data. Set `profile.resumePdf` in `app/data.ts` to add a PDF download.
- **🐹 Easter egg**: say hi to the pixel capybara in the corner.
- **♿ Accessible and responsive**: works on desktop, tablet and phone, with keyboard support and reduced-motion support. Dragging is a mouse-only bonus, so nothing important depends on it.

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
