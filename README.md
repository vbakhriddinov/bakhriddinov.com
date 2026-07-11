# Academic Personal Website

A bilingual (English / O'zbek) personal academic website built with Next.js, TypeScript, and Tailwind CSS. Includes a home page, about/CV page, publications list with filtering, projects page, and a contact page — plus dark mode.

All content currently in the site is **placeholder** (name: Bekzod Bakhriddinov, a fictional CS professor). Replace it with your own information using the guide below.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Where to edit content

All editable content lives in `src/data/` as plain TypeScript objects — no need to touch components or pages.

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Your name, title, institution, tagline, short bio, email, location, social links, nav labels |
| `src/data/education.ts` | Education history, work experience timeline, and skills list |
| `src/data/publications.ts` | Publications (journal articles, conference papers, preprints, thesis) |
| `src/data/projects.ts` | Research projects / tools / datasets |

Every text field uses the shape `{ en: "...", uz: "..." }` (type `Localized` from `src/lib/i18n.ts`). Fill in both languages; if you only care about one language, put the same text in both fields.

### Adding your photo

`src/components/Hero.tsx` currently renders a circle with your initials instead of a photo. To use a real photo:

1. Add your image to `public/`, e.g. `public/profile.jpg`.
2. In `src/components/Hero.tsx`, replace the initials `<div>` with a Next.js `<Image>`:
   ```tsx
   import Image from "next/image";
   // ...
   <Image src="/profile.jpg" alt={siteConfig.name} width={224} height={224} className="rounded-full object-cover h-40 w-40 sm:h-56 sm:w-56" />
   ```

### Adding your CV

Place your CV as `public/cv.pdf` (the "Download CV" button on the Contact page already links to `/cv.pdf`).

### Publication and project links

`links.pdf`, `links.doi`, `links.code`, `links.website`, `links.paper` in `publications.ts` / `projects.ts` are currently `"#"` placeholders — replace with real URLs.

### Contact form

The contact form (`src/components/ContactForm.tsx`) has no backend — submitting it opens the visitor's email client via a `mailto:` link addressed to `siteConfig.email`. If you want real form submissions (e.g. via Formspree, Resend, or a custom API route), swap out the `handleSubmit` function.

## Project structure

```
src/
  app/            Route pages (/, /about, /publications, /projects, /contact)
  components/     Reusable UI (Navbar, Footer, Hero, cards, timeline, forms, toggles)
  context/        Language (EN/UZ) and theme (light/dark) React context, persisted to localStorage
  data/           All editable site content (see table above)
  lib/i18n.ts     Localized text type + helper
```

## Language & theme

- Language toggle (EN/UZ) and dark/light mode toggle are in the navbar, persisted to `localStorage`.
- To add a third language, extend `Lang` in `src/lib/i18n.ts`, add it to `languages`, and add the corresponding key to every `Localized` object in `src/data/`.

## Building & deploying

```bash
npm run build
npm start
```

Deploy easily on [Vercel](https://vercel.com/new) (recommended for Next.js), or any Node hosting provider. Vercel auto-detects the Next.js config — just connect the repository.
