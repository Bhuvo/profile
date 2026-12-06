# AI / Generative AI Engineer Portfolio — DevFolio Studio (Demo 03)

A futuristic, command-center-inspired **AI Engineer & Generative AI Developer** portfolio built with React, TypeScript, Tailwind CSS, Vite, Framer Motion, and Lucide React.

> **Demo Notice:** Branch `demo3-aidev` showcases **Alex Morgan**, a fictional demonstration persona created for **DevFolio Studio — Demo 03**. Illustrative projects, research topics, placeholder credentials, and sample GitHub activity are clearly labeled and centralized in [`src/data/profile.ts`](src/data/profile.ts), [`src/data/projects.ts`](src/data/projects.ts), and [`src/data/architectures.ts`](src/data/architectures.ts).

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`#070710` background, `#0C1020` secondary, `#12152A` cards, `#8B5CF6`, `#06B6D4`, `#3B82F6` accents)
- **Typography:** `Space Grotesk`, `Inter`, `JetBrains Mono`
- **Icons & Motion:** `lucide-react`, `framer-motion` (respects `prefers-reduced-motion`)

## Project Structure

```text
src/
  assets/
    images/
    projects/
  components/
    ArchitectureDiagram.tsx
    ArchitectureNode.tsx
    ContactForm.tsx
    Footer.tsx
    Icons.tsx
    Navbar.tsx
    NeuralNetwork.tsx   # Interactive AI Intelligence Graph in Hero
    ProjectCard.tsx
    ProjectModal.tsx
    SectionHeading.tsx
    SkillCard.tsx
  data/
    architectures.ts    # Interactive RAG, Agent & LLM App diagrams
    profile.ts          # Developer identity, stack, capabilities, experience, research, GitHub, edu
    projects.ts         # 6 AI showcase projects & category filters
  hooks/
    useActiveSection.ts
    usePrefersReducedMotion.ts
  sections/
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    ArchitectureLab.tsx # "Inside the Intelligence." interactive pipeline lab
    Capabilities.tsx
    Experience.tsx
    Research.tsx
    GitHub.tsx
    Education.tsx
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

## Customer Customization Guide

1. **Profile & Experience (`src/data/profile.ts`):**
   - Update `name`, `title`, `location`, `availability`, `hero`, `about`, `capabilities`, `experience`, `education`, and `certifications`.
2. **AI Projects (`src/data/projects.ts`):**
   - Edit `aiProjects` titles, descriptions, features, `technologies`, `architectureNodes`, `githubUrl`, and `liveDemoUrl`.
3. **Architecture Diagrams (`src/data/architectures.ts`):**
   - Customize the **RAG Pipeline**, **AI Agent Workflow**, or **LLM Application Architecture** nodes and detail notes.
4. **Research Topics (`src/data/profile.ts`):**
   - Update `research.topics` (research question, technical approach, technologies, evaluation methodology) or replace with verified publications.
5. **Social Links & Contact Form (`src/data/profile.ts`):**
   - Update `social.githubUrl`, `social.linkedinUrl`, `social.email`, and `social.githubUsername`, then set `social.isPlaceholder = false`.
   - Set `contact.formEndpoint` for server form handling, or leave `null` to use the `mailto:` fallback.
6. **Resume Replacement (`public/resume.pdf`):**
   - Place the customer's PDF at `public/resume.pdf` (or update `profile.resumeUrl`).

## Deploying to Vercel

- `vercel.json` is pre-configured for Vite SPA routing (`npm run build` -> `dist`).
- Use an eligible commercial Vercel team/Pro plan or the customer's own Vercel account for commercial deployments.

```bash
npx vercel --prod
```
