# Goal

Rebuild the "Deft" agency website with a premium minimalist aesthetic, maintaining the bilingual English/Thai architecture, using modern production-quality practices with React, Tailwind CSS, and Framer Motion. The site will be built as a highly responsive, performant, and SEO-friendly single-page application (or static site) designed to convert local Thai businesses.

## User Review Required

> [!IMPORTANT]
> **Tech Stack Selection:** I plan to initialize a new **Vite + React + TypeScript** project in `b:\DEV\WEBDEV\deft-website` to ensure fast builds, production quality, and strong typing. Are you okay with using TypeScript, or would you prefer standard JavaScript?
>
> **Project Directory:** I will create the project in a new folder `b:\DEV\WEBDEV\deft-app` (or similar). Is this location acceptable?

## Open Questions

> [!WARNING]
> 1. **SEO:** Since Vite creates a Single Page Application (SPA), we'll need to use `react-helmet-async` for metadata. If SEO is a top priority, we could also use Next.js. Would you prefer Vite (SPA) or Next.js (SSR/SSG)? I will proceed with Vite unless you specify Next.js.
> 2. **Form Submission:** The contact section mentions integrating with Resend or EmailJS. Would you like me to set up EmailJS for the frontend, or just use a `mailto:` link as a placeholder for now?

## Proposed Changes

We will scaffold a new React application and implement a clean, scalable component architecture.

### [Initialization & Setup]
- Run `npx -y create-vite@latest deft-app --template react-ts`
- Install dependencies: `tailwindcss`, `framer-motion`, `lucide-react`, `react-scroll` (for smooth scrolling to sections), `react-helmet-async` (for SEO tags).
- Configure Tailwind CSS with the premium color palette (teal, gold, warm off-white, dark stone).
- Import Google Fonts: "Cormorant Garamond" and "Sarabun".

### [Architecture & State Management]
- **Language Context:** Implement a robust `LanguageContext` to manage English/Thai switching globally without page reloads.
- **Content Dictionary:** Extract the content from the old JSX and `plan.txt` into a structured data file (`src/data/content.ts`) to keep components clean.

### [Component Structure]

#### [NEW] src/components/layout/Navbar.tsx
Sticky translucent navbar with blur effect, smooth scroll links, and language toggle.

#### [NEW] src/components/layout/Footer.tsx
Dark elegant footer with quick links and branding.

#### [NEW] src/components/sections/Hero.tsx
Massive elegant headline, stats, and Framer Motion entrance animations.

#### [NEW] src/components/sections/VideoDemo.tsx
Placeholder for Loom/YouTube video with premium framing.

#### [NEW] src/components/sections/Services.tsx
**New section** featuring elegant service cards with hover animations.

#### [NEW] src/components/sections/HowItWorks.tsx
3-step process timeline with large background step numbers.

#### [NEW] src/components/sections/Pricing.tsx
3 premium pricing cards with the Growth plan highlighted.

#### [NEW] src/components/sections/Testimonials.tsx
Editorial-style testimonials.

#### [NEW] src/components/sections/Portfolio.tsx
**New section** showcasing Emporium Tailors with before/after visuals and fast loading scores.

#### [NEW] src/components/sections/About.tsx
Split layout with founder card and story.

#### [NEW] src/components/sections/Contact.tsx
Conversion-optimized contact form, Google Maps embed, and contact details.

#### [NEW] src/components/ui/FloatingContact.tsx
Floating WhatsApp and Line quick contact buttons.

## Verification Plan

### Automated Tests
- Run `npm run build` to verify the production build succeeds without TypeScript/lint errors.
- Verify Tailwind CSS classes are properly applied and responsive on mobile and desktop.

### Manual Verification
- Test the language toggle to ensure all text changes between English and Thai seamlessly.
- Verify smooth scrolling navigation works for all navbar links.
- Test Framer Motion animations to ensure they feel premium, subtle, and not overbearing.
- Check Lighthouse scores (Performance, Accessibility, SEO) in Chrome DevTools.
