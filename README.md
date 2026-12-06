# Python Developer Portfolio — DevFolio Studio (Demo 01)

A production-quality, Linear/Vercel/Raycast-inspired **Python Developer & GenAI Engineer** portfolio built with React, TypeScript, Tailwind CSS, Vite, Framer Motion, and Lucide React.

> **Demo Notice:** This repository branch (`demo1-python`) showcases **Alex Morgan**, an illustrative demo persona created for **DevFolio Studio — Demo 01**. Sample metrics, showcase projects, and placeholder links are clearly marked and centralized in [`src/data/profile.ts`](src/data/profile.ts).

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`#080B12` base, `#0D1320` surface, `#111827` cards, `#22D3EE` & `#3B82F6` accents)
- **Typography:** `Inter` & `JetBrains Mono`
- **Icons & Motion:** `lucide-react` & `framer-motion` (respects `prefers-reduced-motion`)

## Project Structure

```text
src/
  assets/
  components/
    CodeEditor.tsx
    ContactForm.tsx
    Footer.tsx
    Icons.tsx
    Navbar.tsx
    ProjectCard.tsx
    ProjectModal.tsx
    SectionHeading.tsx
    SkillCard.tsx
  data/
    profile.ts          # Single source of truth for all profile & demo content
  hooks/
    useActiveSection.ts
    usePrefersReducedMotion.ts
  sections/
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    Experience.tsx
    Education.tsx
    GitHub.tsx
    Contact.tsx
  utils/
    resume.ts
  App.tsx
  main.tsx
  index.css
```

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## How to Customize This Template for a Customer

All content and links live in [`src/data/profile.ts`](src/data/profile.ts) — no component rewrites required:

1. **Edit Profile Information:**
   - Update `name`, `role`, `location`, `availability`, `professionalHeadline`, `hero`, and `about` inside `src/data/profile.ts`.
   - Update `demoDisclaimer` / `studioBrand` / `demoNumber` (or remove demo labels once populated with a customer's verified credentials).
2. **Update Social Links & Contact Email:**
   - Update `social.githubUrl`, `social.linkedinUrl`, `social.email`, and `social.githubUsername`.
   - Set `social.isPlaceholder = false` once real customer URLs are added.
   - Optionally set `contact.formEndpoint` (e.g., Formspree or custom API endpoint); when `null`, `ContactForm` automatically falls back to `mailto:`.
3. **Replace the Resume PDF:**
   - Place the customer's PDF at `public/resume.pdf` (or change `profile.resumeUrl` in `src/data/profile.ts`).
   - `src/utils/resume.ts` checks for a valid `application/pdf` response so missing PDFs display a clear configuration notice instead of downloading a broken file.
4. **Update Skills, Projects, Experience, Education & Certifications:**
   - Edit `skills`, `projects` (filterable across `Python`, `GenAI`, `Backend`, `Automation`), `experience.items`, `education`, `certifications`, and `githubActivity` directly inside `src/data/profile.ts`.
5. **SEO Metadata:**
   - Update `<title>`, `<meta name="description">`, Open Graph tags, and JSON-LD in `index.html`.

## Deploying to Vercel

- `vercel.json` is pre-configured for Vite SPA routing (`buildCommand: npm run build`, `outputDirectory: dist`).
- **Commercial Hosting Note:** Because this is a commercial DevFolio Studio showcase/customer template, deploy using an eligible commercial Vercel team/Pro plan or the customer's own Vercel account rather than a personal Hobby account.

```bash
npx vercel --prod
```
