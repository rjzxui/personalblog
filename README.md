<div align="center">

# Rishaan Kala

**A quiet corner of the internet for my thoughts, reviews, and things I'm into.**

Gear · Fragrances · Setups · Writing

![React](https://img.shields.io/badge/React_19-111?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-111?style=flat-square&logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-111?style=flat-square&logo=framer&logoColor=white)
![IBM Plex Mono](https://img.shields.io/badge/IBM_Plex_Mono-111?style=flat-square)

</div>

---

## About

This is my personal website. It's not a portfolio template, a product, or a startup landing page. It's a small, slow place where I write things down: what's on my desk, which fragrances I actually wear, what I think of the gear I buy, and whatever else doesn't fit in a sentence.

I built it because I wanted a home for this stuff that felt like *mine*, quiet, typed, and a bit like a notebook, rather than another feed.

Everything is written for myself first. If it's useful to someone else, that's a bonus.

## What's in it

| Page | What lives there |
| --- | --- |
| **Home** | A short hello, plus the latest posts, reviews, gear and fragrances. |
| **Gear** | A log of the peripherals I use and have used, filterable by category (keyboard, mouse, audio, setup, others) and sortable by date or name. |
| **Perfumes** | My fragrance collection, plus a journal of short handwritten-style notes with a score out of 10. The journal can be filtered by rating. |
| **Blogs** | Longer writing, grouped by month, with topic filters and a search box. |
| **Reviews** | Long-term reviews with a score out of 10, filterable by category and sortable by date, score or name. |

Each item also has its own detail page with a short write-up and links to the next and previous entries.

## Design

The look is deliberately plain: a warm off-white page, black type, thin hairline dividers, and a lot of empty space. Almost everything is set in a monospace typeface (IBM Plex Mono), with a handwriting font (Caveat) used only for the perfume notes, as if they were scribbled in the margin.

A few rules I tried to stick to:

- **One typeface, one ink colour, hairline dividers.** No cards, no drop shadows, no icons where a word will do.
- **Let the content sit in a list.** Rows and dividers instead of boxes.
- **Motion should be felt, not noticed.** Short, quiet, and never in the way.
- **Small screens are first-class.** On mobile the nav collapses to a `[ Menu ]` sheet and the layouts re-stack rather than shrink.

## Motion and sound

All animation uses [Framer Motion](https://www.framer.com/motion/) and respects `prefers-reduced-motion`.

- **Intro:** on a first visit, a black screen with the word *KALA* revealing letter by letter, then fading into the homepage. It plays once per browser session and not when you navigate or reload. Click, Enter or Esc skips it.
- **Page transitions:** pages fade and slide out and in on every route change, and the scroll position resets.
- **Navigation:** the active-page underline glides between links. Filter tabs share the same animated underline.
- **Images:** photos wipe in and settle as they scroll into view.
- **Feedback:** buttons, rows and links have small hover and press states.
- **Background music:** a single looping track plays through a small player pinned to the bottom-right corner. The audio element sits above the router, so navigating never restarts it. Your play/pause choice is saved in `localStorage`. Browsers usually block autoplay with sound, so if that happens the player says "Tap anywhere to play" and starts on your first click or key press.

## Tech stack

- [React 19](https://react.dev/) with [React Router 7](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) for dev server and builds
- [Framer Motion](https://www.framer.com/motion/) for animation
- Plain CSS with a few custom properties (no Tailwind, no component library)
- [IBM Plex Mono](https://fontsource.org/fonts/ibm-plex-mono) and [Caveat](https://fontsource.org/fonts/caveat), self-hosted through Fontsource

There's no backend, database or CMS. It's a static site.

## Project structure

```
.
├── index.html
├── vite.config.js
├── vercel.json              # SPA rewrite for Vercel
├── public/
│   ├── _redirects           # SPA fallback for Netlify
│   ├── favicon.svg
│   ├── audio/               # background track
│   └── img/                 # gear and perfume photos
└── src/
    ├── main.jsx             # entry: router, motion config, fonts
    ├── App.jsx              # intro gate, layout, animated routes
    ├── data.js              # all content lives here
    ├── styles.css           # design tokens and every page's styles
    ├── components/
    │   ├── Intro.jsx        # the KALA intro
    │   ├── MusicPlayer.jsx  # persistent audio + controller
    │   ├── Layout.jsx       # header, mobile menu, footer
    │   └── ui.jsx           # shared bits: reveals, tabs, sort, placeholders
    └── pages/
        ├── Home.jsx
        ├── Gear.jsx
        ├── Perfumes.jsx
        ├── Blogs.jsx
        ├── Reviews.jsx
        ├── Entry.jsx        # detail page for any post, review, gear or perfume
        └── NotFound.jsx
```

## Running it locally

You'll need a recent version of Node (20.19+ or 22+).

```bash
git clone https://github.com/rjzxui/personalblog.git
cd personalblog
npm install
npm run dev
```

Then open the address Vite prints, usually `http://localhost:5173`.

## Writing and editing content

There's no CMS. Everything on the site (posts, reviews, gear, fragrances, and their scores and dates) is plain data in [`src/data.js`](src/data.js). Add or edit an entry there and the lists, filters, counts and detail pages update on their own.

- **Images** go in `public/img/` and are referenced as `/img/your-file.jpg`. Gear entries without a photo get a generated placeholder.
- **Music:** swap the file in `public/audio/` and change `SRC`, `TITLE` and `ARTIST` at the top of `src/components/MusicPlayer.jsx`.
- **Intro word:** it's the `WORD` constant in `src/components/Intro.jsx`.

> **A note on the track:** the music file is a personal choice and isn't mine. If you fork this, or deploy it publicly, use a track you have the rights to.

## Environment variables

None. The site is fully static and needs no keys or configuration.

## Build and deploy

```bash
npm run build      # outputs a static site to dist/
npm run preview    # serve the production build locally
```

`dist/` can go on any static host. Because it's a single-page app with real URLs (`/gear`, `/blogs/some-post`), the host has to serve `index.html` for every route:

- **Netlify:** works as-is, using `public/_redirects`.
- **Vercel:** works as-is, using `vercel.json`.
- **Cloudflare Pages:** handles SPA routing by default.
- **GitHub Pages:** doesn't support rewrites, so deep links will 404 unless you add a `404.html` fallback or switch to hash-based routing.

## A note on the content

The text and scores currently in `src/data.js` are placeholders I'm replacing with my own writing as I go, so treat them as a sketch of the structure rather than finished opinions.

## Using this

It's my personal site, so I'm not looking for contributions. If you like the layout or the intro and want to borrow an idea, go ahead, just make the content and the look your own.

---

<div align="center">

© 2026 Rishaan Kala

[GitHub](https://github.com/rjzxui) · [LinkedIn](https://www.linkedin.com/in/rishaankala) · [rishaankalaaa@gmail.com](mailto:rishaankalaaa@gmail.com)

</div>
