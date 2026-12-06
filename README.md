# Flutter Developer Portfolio — DevFolio Studio (Demo 02)

A mobile-first, product-showcase portfolio for Flutter & cross-platform developers, built with React, TypeScript, Tailwind CSS, Vite, Framer Motion, and Lucide React.

> **Demo Notice:** Branch `demo2-flutter` showcases **Jordan Blake**, a fictional demonstration profile created for **DevFolio Studio — Demo 02**. Fictional showcase apps, placeholder credentials, and sample activity are clearly labeled and centralized in [`src/data/profile.ts`](src/data/profile.ts) and [`src/data/projects.ts`](src/data/projects.ts).

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`#080A12` background, `#101525` secondary, `#141B2D` cards, `#8B5CF6` & `#38BDF8` accents)
- **Typography:** `Space Grotesk`, `Inter`, `JetBrains Mono`
- **Icons & Motion:** `lucide-react`, `framer-motion` (respects `prefers-reduced-motion`)

## Project Structure

```text
src/
  assets/
    images/
    projects/
  components/
    AppIcon.tsx
    ContactForm.tsx
    Footer.tsx
    Icons.tsx
    Navbar.tsx
    PhoneMockup.tsx     # Realistic smartphone frame + custom UI or PNG screenshot support
    ProjectCard.tsx
    ProjectModal.tsx    # Larger phone preview + interactive multi-screen switcher
    SectionHeading.tsx
    SkillCard.tsx
  data/
    profile.ts          # Developer identity, skills, experience, process, education, GitHub
    projects.ts         # Mobile app showcase items, screens, & store/GitHub links
  hooks/
    useActiveSection.ts
    usePrefersReducedMotion.ts
  sections/
    Hero.tsx
    About.tsx
    Skills.tsx
    AppsShowcase.tsx
    Experience.tsx
    DevelopmentProcess.tsx
    Education.tsx
    GitHub.tsx
    Contact.tsx
  utils/
    resume.ts
  App.tsx
  main.tsx
  index.css
```

## Local Setup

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

## Customer Customization Guide

1. **Profile Customization (`src/data/profile.ts`):**
   - Update `name`, `title`, `location`, `availability`, `headline`, `hero`, `about`, `experience`, `education`, and `certifications`.
2. **Social Links & Contact Form (`src/data/profile.ts`):**
   - Update `social.githubUrl`, `social.linkedinUrl`, `social.email`, and `social.githubUsername`.
   - Set `social.isPlaceholder = false` once live URLs are configured.
   - Optionally set `contact.formEndpoint` (e.g., Formspree); when `null`, `ContactForm` opens the user's mail client via `mailto:`.
3. **Project & Screenshot Customization (`src/data/projects.ts`):**
   - Update `mobileProjects` entries, features, tech tags, `githubUrl`, `playStoreUrl`, and `appStoreUrl`.
   - To display real app screenshots inside `PhoneMockup`, place PNG/WebP images in `public/projects/` (or import from `src/assets/projects/`) and set `screenshotImage` on any `MobileScreenPreview` item.
4. **Resume Replacement (`public/resume.pdf`):**
   - Place the customer's PDF at `public/resume.pdf` (or update `profile.resumeUrl`).

## Deploying to Vercel

- `vercel.json` is included for Vite SPA routing (`npm run build` -> `dist`).
- Use an eligible commercial Vercel team/Pro plan or the customer's own Vercel account for commercial deployments.

```bash
npx vercel --prod
```
