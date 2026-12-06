# DevFolio Studio — Official Business Website

The official client-acquisition website for **DevFolio Studio** (`@devfolio.studio`) — Developer Portfolio Design & Development starting at **₹499**.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`#080810` main, `#10101C` secondary, `#151526` cards, `#8B5CF6` & `#06B6D4` accents)
- **Typography:** `Space Grotesk`, `Inter`, `JetBrains Mono`
- **Icons & Motion:** `lucide-react`, `framer-motion` (respects `prefers-reduced-motion`)

## Project Structure

```text
src/
  assets/
    branding/
    images/
    mockups/
  components/
    BrowserMockup.tsx
    Button.tsx
    ContactForm.tsx
    DemoCard.tsx
    DevFolioLogo.tsx
    FAQAccordion.tsx
    FeatureCard.tsx
    Footer.tsx
    Icons.tsx
    Navbar.tsx
    PricingCard.tsx
    SectionHeading.tsx
  data/
    demos.ts            # Live URLs & previews for Python, Flutter & AI Engineer demos
    faq.ts              # Customer FAQ items
    pricing.ts          # Starter (₹499) & Pro (Custom Quote) packages + scope notes
    siteConfig.ts       # Centralized brand, Instagram, WhatsApp, email, services, process
  hooks/
    useActiveSection.ts
    usePrefersReducedMotion.ts
  sections/
    BeforeAfter.tsx     # Interactive draggable Before/After portfolio comparison
    FAQ.tsx
    FinalCTA.tsx
    Hero.tsx
    Instagram.tsx
    PortfolioDemos.tsx
    Pricing.tsx
    Process.tsx
    Services.tsx
    ValueProposition.tsx
    WhyChooseUs.tsx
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

## Centralized Configuration Guide

Update business details without touching UI components:

1. **Demo Live URLs (`src/data/siteConfig.ts`):**
   - `siteConfig.demos` holds the live Vercel URLs (`url`), categories, descriptions, technology tags, and demo numbers (`01`, `02`, `03`) for Python, Flutter, and AI / GenAI demos.
   - Optionally set `screenshotUrl` to display custom screenshots inside `BrowserMockup`.
2. **Contact Channels (`src/data/siteConfig.ts`):**
   - `instagramUrl`: defaults to `https://www.instagram.com/devfolio.studio/`.
   - `whatsappNumber`: set a valid digits-only E.164 number (e.g., `'919876543210'`) to enable WhatsApp inquiry buttons; leave `null` to keep WhatsApp hidden.
   - `businessEmail` / `formEndpoint`: configure for `mailto:` or API form submissions.
3. **Pricing & FAQs (`src/data/pricing.ts`, `src/data/faq.ts`):**
   - Adjust package pricing, included items, scope notes, or FAQ answers directly in data files.
4. **SEO (`index.html`, `public/robots.txt`, `public/sitemap.xml`):**
   - Update canonical URL and sitemap domain once your production domain is finalized.

## Deploying to Vercel

- `vercel.json` is pre-configured for Vite (`npm run build` -> `dist`).
- For commercial agency/business hosting, deploy on an eligible commercial Vercel plan.

```bash
npx vercel --prod
```
