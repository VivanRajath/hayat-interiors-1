# Hayat Interiors — Website

Marketing site for Hayat Interiors, Bangalore. Built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4 and AOS scroll animations.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Editing content

- **Text, services, projects, testimonials, contact details:** `src/lib/data.ts`
- **Brand colours & fonts:** `src/app/globals.css` (`--color-brand: #1B5E4F`, `--color-slate: #697174`)
- **Images:** `public/`

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/services` | Services |
| `/our-projects`, `/our-projects/[slug]` | Portfolio & project details |
| `/design-process` | Design process |
| `/about-hayat-interiors` | About |
| `/contact` | Contact & consultation form |

## Deploy (Vercel)

Import the GitHub repo in Vercel — settings are read from `vercel.json` (Next.js preset, Mumbai `bom1` region, security headers, image caching, legacy-URL redirects). No environment variables are required.

> The contact form currently opens WhatsApp with the enquiry pre-filled. To receive enquiries by email instead, add an API route or a form service and update `src/components/ContactForm.tsx`.
