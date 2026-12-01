# S. Lalitha — C# & .NET Software Engineer Portfolio

A dark-navy, engineering-studio portfolio built for **S. Lalitha** (**C# Developer | .NET Software Engineer | Full Stack Developer**) using React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP, Three.js, and React Router.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + custom design tokens in `src/styles/theme.css`
- **Motion & 3D:** Framer Motion, GSAP, Three.js (`EngineeringCanvas`)
- **Icons & Routing:** Lucide React, React Router DOM

## Project Structure

```text
src/
  components/
    Navbar/
    Hero/
    About/
    Skills/
    Experience/
    Projects/
    Training/
    Education/
    Achievements/
    Contact/
    Footer/
    UI/
  pages/
    Home/
    ProjectDetails/
  data/
    personal.ts
    social.ts
    skills.ts
    experience.ts
    projects.ts
    education.ts
    training.ts
    achievements.ts
  hooks/
  styles/
  utils/
public/
  images/
  projects/
  certificates/
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Verification

```bash
npm run lint
npm run build
npm run preview
```

## Configuration Checklist (Verified Personal & Professional Data)

All editable personal, professional, and external links are centralized in `src/data/` and `public/`:

1. **Social & Contact Links (`src/data/social.ts`)**:
   - Set verified `github`, `linkedin`, and `email` URLs in `socialLinks`.
   - Set `contactConfig.recipientEmail` and/or `contactConfig.formEndpoint` (e.g., Formspree or backend API).
2. **Professional Experience (`src/data/experience.ts`)**:
   - Populate verified `company`, `designation`, `duration`, `location`, `responsibilities`, `projects`, `technologies`, and `achievements`, then set `isConfigured: true`. Incomplete entries remain hidden automatically.
3. **Professional C# / .NET Projects (`src/data/projects.ts`)**:
   - Add verified C# / .NET project case studies in `professionalProjects` and set `isConfigured: true`. Any confirmed `.NET` stack items (`ASP.NET`, `ASP.NET Core`, `Entity Framework`, `LINQ`, `Web API`) are surfaced in Skills automatically once confirmed in project data.
4. **Profile Image (`public/images/` & `src/data/personal.ts`)**:
   - Place the verified photograph in `public/images/` and update `personalInfo.profileImageUrl`.
5. **Resume PDF (`public/resume.pdf`)**:
   - Place the verified PDF resume at `public/resume.pdf`. If absent, the UI displays a configuration message instead of downloading a broken file.

## Deploying to Vercel

1. Push the `lalitha-main` branch (or connect your Git repository in the Vercel dashboard).
2. Vercel auto-detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is included so direct visits to `/projects/:slug` rewrite cleanly to `/index.html`.
4. Deploy via Vercel CLI if preferred:
   ```bash
   npx vercel --prod
   ```
