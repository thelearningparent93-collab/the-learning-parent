# Dioress Arayan — Author Website Documentation

**Last updated:** 2026-05-30

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Folder Structure](#3-folder-structure)
4. [Design System](#4-design-system)
5. [Sections & Components](#5-sections--components)
   - [Hero](#hero)
   - [About](#about)
   - [UpcomingReleases + BookCard](#upcomingreleases--bookcard)
   - [QuoteSection](#quotesection)
   - [SubscribeForm](#subscribeform)
   - [Contact](#contact)
   - [Footer](#footer)
6. [Book Data](#6-book-data)
7. [Netlify Forms Setup](#7-netlify-forms-setup)
8. [Running Locally](#8-running-locally)
9. [Deployment](#9-deployment)
10. [Known Limitations](#10-known-limitations)

---

## 1. Project Overview

A premium personal author website for **Dioress Arayan**, an aspiring ebook author. The site is designed to:

- Establish credibility as an author before any books are published
- Introduce the personal brand with a warm, editorial aesthetic
- Build an audience and collect email subscribers via Netlify Forms
- Create anticipation for upcoming ebook releases

---

## 2. Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | ^18.3.1 | UI rendering |
| Vite | ^5.4.10 | Dev server + build tool |
| Tailwind CSS | ^3.4.14 | Utility-first styling |
| PostCSS + Autoprefixer | latest | CSS processing |
| Netlify Forms | — | Email subscriber collection |

---

## 3. Folder Structure

```
/
├── index.html                  Google Fonts, SEO meta, Netlify hidden form
├── vite.config.js
├── tailwind.config.js          Custom design tokens
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx                React entry point
    ├── App.jsx                 Root component — assembles all sections
    ├── index.css               Tailwind directives + global base styles + keyframes
    ├── assets/                 (reserved for future images/logos)
    ├── data/
    │   └── books.js            Book data array — single source of truth
    └── components/
        ├── Hero.jsx
        ├── About.jsx
        ├── BookCard.jsx
        ├── UpcomingReleases.jsx
        ├── SubscribeForm.jsx
        ├── QuoteSection.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

## 4. Design System

### Colors

| Token | Hex | Usage |
|---|---|---|
| `brand-bg` | `#F8F5F0` | Warm off-white page background |
| `brand-ink` | `#111111` | Primary text and headings |
| `brand-ink-muted` | `#6B6459` | Secondary text, captions, placeholders |
| `brand-accent` | `#C8A96E` | Warm amber/gold — CTAs, badges, decorative borders |
| `brand-accent-light` | `#EDE3D3` | Subtle tints, card hover backgrounds, section bg |
| `brand-surface` | `#FFFFFF` | Elevated card/form surfaces |
| `brand-border` | `#E5DDD3` | Dividers and card borders |

### Typography

- **Display font:** `Playfair Display` (Google Fonts) — all headings, quotes, mission statement
- **Body font:** `Inter` (Google Fonts) — all body copy, labels, buttons, captions
- Heading tracking: `-0.03em`
- Body line-height: `1.7`

### Fluid Type Scale (defined in `src/index.css`)

| Class | Size range | Usage |
|---|---|---|
| `.text-display-xl` | `clamp(3rem, 7vw, 5.5rem)` | Hero H1 |
| `.text-display-lg` | `clamp(2.25rem, 5vw, 3.75rem)` | Section headings |
| `.text-display-md` | `clamp(1.75rem, 3.5vw, 2.5rem)` | Sub-headings, quote |

### Shadows (amber-tinted, layered — never flat)

| Token | Usage |
|---|---|
| `shadow-card` | Default card/image elevation |
| `shadow-card-hover` | Card hover state |
| `shadow-button` | Primary button |
| `shadow-button-hover` | Primary button hover |

### Animation Rules

- **Only animate `transform` and `opacity`** — never `transition-all`
- Button hover: `translate-y-[-2px]` + shadow lift
- Button active: `translate-y-0`
- BookCard image hover: `scale-[1.03]`
- Scroll indicator: `@keyframes bounce-y` (translateY + opacity cycle)
- Spring easing: `ease-spring` → `cubic-bezier(0.34, 1.56, 0.64, 1)`

---

## 5. Sections & Components

### Hero

**File:** `src/components/Hero.jsx`  
**Anchor:** rendered as `<header>` (top of page)

Two-column editorial layout on desktop (text left, author photo right). Stacks vertically on mobile with photo first.

| Element | Description |
|---|---|
| Eyebrow | "Author • Storyteller • Ebook Creator" in `brand-accent`, small caps |
| H1 | "Dioress Arayan" in `font-display text-display-xl` |
| Accent rule | 16px wide `brand-accent` horizontal bar |
| Intro copy | Short welcome paragraph, `max-w-md` |
| CTA — Primary | "Join Reader List" → scrolls to `#subscribe` |
| CTA — Secondary | "Learn More" → scrolls to `#about` |
| Author image | `placehold.co/560x680` with offset border decoration and color overlay |
| Scroll indicator | Animated chevron-down, `@keyframes bounce-y` |
| Texture layer | SVG noise filter overlay at 2.5% opacity for depth |

To update the author photo: replace `src` in the `<img>` tag with the real image path.

---

### About

**File:** `src/components/About.jsx`  
**Anchor:** `id="about"`

Two-column layout: square author photo left, biography text right. Stacks on mobile.

| Element | Description |
|---|---|
| Author photo | `placehold.co/480x480` with offset border decoration |
| Biography | 3 placeholder paragraphs — update with real bio |
| Mission statement | Blockquote with `brand-accent` left border — update with author's real words |

To update content: edit the `<p>` paragraphs and `<blockquote>` text directly in the component.

---

### UpcomingReleases + BookCard

**Files:** `src/components/UpcomingReleases.jsx`, `src/components/BookCard.jsx`  
**Anchor:** `id="releases"`

`UpcomingReleases` renders a 3-column grid (1-col mobile, 2-col tablet, 3-col desktop) by mapping over the `books` array in `src/data/books.js`. Each item renders as a `<BookCard />`.

**BookCard props:**

| Prop | Type | Description |
|---|---|---|
| `title` | string | Book title |
| `genre` | string | Genre label shown above title |
| `teaser` | string | Short description |
| `coverUrl` | string | Cover image URL |
| `expectedSeason` | string | Display text for expected release (e.g. "Late 2025") |

**To add a new book:** Add an entry to `src/data/books.js`. No component changes needed.

---

### QuoteSection

**File:** `src/components/QuoteSection.jsx`

Full-bleed dark section (`bg-brand-ink`) with an inspirational quote. The only dark surface on the page — creates a strong visual break between Upcoming Releases and Subscribe.

| Element | Description |
|---|---|
| Decorative `"` | Large `brand-accent` quotation mark, opacity 10%, positioned absolute |
| Quote text | `font-display italic text-display-md`, centered |
| Attribution | `— Dioress Arayan` in `brand-accent/70`, small caps |

To update the quote: edit the `<p>` text and `<cite>` attribution in the component.

---

### SubscribeForm

**File:** `src/components/SubscribeForm.jsx`  
**Anchor:** `id="subscribe"`

Email subscriber capture using **Netlify Forms**. Includes honeypot spam protection.

| Element | Description |
|---|---|
| Name field | Required text input |
| Email field | Required email input |
| Submit button | "Join the Reader List" — posts form to Netlify |
| Success state | Replaces form with a thank-you message on successful submission |
| Error state | Shows inline error text if network request fails |

**Form fields (Netlify):**
- `name` → subscriber's full name
- `email` → subscriber's email address
- `bot-field` → honeypot (hidden, prevents spam)

See [Section 7 — Netlify Forms Setup](#7-netlify-forms-setup) for deployment requirements.

---

### Contact

**File:** `src/components/Contact.jsx`  
**Anchor:** `id="contact"`

Simple centered social links with inline SVG icons.

| Platform | Placeholder href |
|---|---|
| Email | `mailto:contact@dioressarayan.com` |
| Facebook | `https://facebook.com/` |
| Instagram | `https://instagram.com/` |
| LinkedIn | `https://linkedin.com/in/` |

To update links: edit `href` values in the `socialLinks` array at the top of the component.

---

### Footer

**File:** `src/components/Footer.jsx`

Minimal three-column row: brand name left, quick nav center, copyright right. Stacks on mobile.

Quick nav links: About · Releases · Subscribe · Connect (all anchor-scroll links).

---

## 6. Book Data

**File:** `src/data/books.js`

Single source of truth for all book entries. Current shape:

```js
{
  id: number,           // Unique identifier
  title: string,        // Book title
  genre: string,        // Genre label
  teaser: string,       // Short teaser description
  coverUrl: string,     // Image URL (placehold.co or real path)
  status: string,       // Always "coming-soon" until published
  expectedSeason: string, // Display text, e.g. "Late 2025"
}
```

**To add a book:** append a new object to the array.  
**To update a cover:** replace `coverUrl` with the real image path (e.g. `/src/assets/book-cover-quiet-storm.jpg`).  
**Future fields to add when publishing:** `publishedUrl`, `price`, `description`, `amazonUrl`, `goodreadsUrl`.

---

## 7. Web3Forms Setup

The subscribe form uses **Web3Forms** (https://web3forms.com) — a free form service that works anywhere without deployment.

**Access key:** stored in `WEB3FORMS_KEY` constant at the top of `src/components/SubscribeForm.jsx`.  
**Submissions are sent to:** `shanvillazoncrp@gmail.com`

To change the recipient email, create a new access key at web3forms.com with the new email address and update `WEB3FORMS_KEY` in `SubscribeForm.jsx`.

To verify the form is working: submit a test entry locally — the response from Web3Forms will contain `{ success: true }` and the form shows the success state.

---

## 8. Running Locally

Node.js is required (installed via NVM during initial setup).

```bash
# Load NVM (add to your shell profile to make permanent)
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Start dev server
npm run dev
```

Site runs at `http://localhost:5173`.

---

## 9. Deployment

Deploy to Netlify via:

**Option A — Netlify CLI:**
```bash
npm run build
npx netlify deploy --prod --dir=dist
```

**Option B — Netlify Git Integration:**
1. Push repo to GitHub/GitLab
2. Connect repo in Netlify dashboard
3. Set build command: `npm run build`
4. Set publish directory: `dist`

Netlify will automatically detect and activate Forms on first deploy.

---

## 10. Known Limitations

| Item | Status | Notes |
|---|---|---|
| Author photo | Placeholder | Replace `placehold.co` URL in `Hero.jsx` and `About.jsx` with real photo |
| Biography | Placeholder | Update paragraphs in `About.jsx` |
| Mission quote | Placeholder | Update blockquote in `About.jsx` |
| Book covers | Placeholder | Update `coverUrl` in `src/data/books.js` |
| Book titles/teasers | Placeholder | Update entries in `src/data/books.js` |
| Contact links | Placeholder hrefs | Update `socialLinks` array in `Contact.jsx` |
| OG image | Missing | Add `og:image` meta tag in `index.html` once a real image is available |
| Favicon | Default SVG | Replace `/favicon.svg` with branded favicon |
| Netlify Forms | Needs deployment | Only active after deploying to Netlify |
