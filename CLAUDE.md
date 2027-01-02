# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev            # dev server (Turbopack)
npm run build          # production build — also runs the TypeScript check
npm run lint           # eslint (flat config, eslint-config-next)
npx tsc --noEmit       # typecheck only, faster than a full build
```

There is no test suite. `npm run build` is the gate — it type-checks and prerenders every route.

`npx eslint src` is clean. Keep it that way.

## Shipping

**Always share a preview link before merging to `main`**, and merge only after the user has seen it and
said yes. `main` deploys to production. Pushing any other branch makes Cloudflare Pages build a preview
at `https://<branch-with-slashes-as-dashes>.withdeft.pages.dev`; the exact URL is in the commit's
"Cloudflare Pages: withdeft" check. Open it and confirm it serves the new commit before sending it.

Required env vars live in `.env.local`: `NEXT_PUBLIC_EMAILJS_*` (contact form), `NEXT_PUBLIC_GA_ID`
(analytics; absent = GA silently skipped). `NEXT_PUBLIC_DESK_URL` copies form messages to Deft Desk, the
private lead app in its own repo (absent = skipped).

## Architecture

Next.js 16 App Router marketing site for a Bangkok web-design agency. Everything is static —
no database, no API routes. Third-party services are reached from the client.

### Content lives in data files, not components

- `src/data/content.ts` — all marketing copy plus the portfolio project list, keyed `en` / `th`.
- `src/data/pricing.ts` — plans, features, and Stripe payment links.

The site is English only: components read `CONTENT.en` / `PRICING.en` directly and the `th` half of both
files is dead. If you edit copy, edit `en`.

`FAQ`, `Hero`, `About`, `FounderSnippet` and `FinalCTA` keep their copy inline. `content.ts` is read for
`capabilities`, `how`, `portfolio` and `contact`. Contact details, the site URL and nav links live in
`src/lib/site.ts`.

**No invented proof.** The site used to ship six made-up testimonials, a "spots almost gone" footer
line and unmeasured case-study stats ("3x inquiries", "99/100 Lighthouse"). All were removed. Do not
add reviews, ratings, client counts or result metrics unless the user supplies them as real. Proof on
this site is the work itself and the founder.

Home page order: `Hero` → `WorkShowcase` → `HowItWorks` → `Film` → `Capabilities` → `Pricing` →
`FounderSnippet` → `FAQ` → `FinalCTA`. Inner pages open with `PageHeader` (the `h1`), except `/about`,
which uses `FounderSnippet headingAs="h1"`.

**The restaurants collection** (`Restaurants`, styles under `.trio`): the restaurant sites are one collection, on
the home page after the work panels and at the top of `/work` (`#restaurants`), never separate project rows. Entries
live in `CONTENT.en.portfolio.restaurants`. Each needs `<id>-1.webp` (laptop, 1600 x 1000) and `<id>-2.webp` (phone,
390 x 844 shape); the panel widths are worked out for exactly three, so a fourth means redoing that sum.

**The hero sketch** (`components/sketch/`) is the site's signature: type a business name and a themed site
is painted on a laptop and a phone. `SketchSite` is sized only in `cqw`, artwork is SVG in `art.tsx`, and
`store.ts` carries the name to `FinalCTA`, `BookingBand` and the Cal.com notes. Laptop copy starts at
15cqw because the phone overlaps that corner; the full name must stay visible at every width.

**The services path** (`ServicePath` + `service-art.tsx`, inside `Capabilities`): one line tied to the scroll
winds past every service, draws it, and ends around a booking button. Each drawing is one unbroken stroke in a
400 x 300 box (absolute `M L H V C Q A` only) plus fills that pop in when it closes. A new service needs an entry
in `capabilities.items` and one at the same index in `ART`: odd stops enter and leave on the left, even on the
right. The line must never cross text; check 390, 640, 820 and 1440 px.

**The offer:** free demo, then a launch fee and a monthly fee. The monthly fee covers unlimited changes,
maintenance and keeping the site running, on every plan, so never list "revision rounds". The three plans
are a ladder: Get Online starts people off, Get Booked is the one we recommend, Run It All is everything.
The badge says "Our pick", never "most popular", until that is true. `SERVICES` in `pricing.ts` lists every
service sold on its own, shown on `/pricing`. Domain
management (setup, renewals, SEO) is also offered; the site does not say whether registrar fees are included.

Brand and founder facts (used across `FounderSnippet` / `About` / `SocialLinks`): Aditya Bharti,
CS at VIT Chennai, Thai national raised in India, Bangkok-based. GitHub `dormeneur`, Instagram
`@ifnotadi`, LinkedIn `aadityabhartii`. Prior work: V Help (1,260+ daily users), JARVIS. Keep site
copy to these — the founder card previously shipped invented metrics and they were removed.

Adding a portfolio project means adding an entry to `CONTENT.en.portfolio.projects`; it appears on
`/work` (`Portfolio`, one ruled row per project) automatically. The home-page `WorkShowcase`
picks three by id, each a full-screen panel with its own colours that pins while the next slides over. Each project has two `images` (`{ src, alt }`): both pages show both. Screenshots
live in `public/portfolio/<name>-1.webp` / `-2.webp`, ~1600px wide (sources in the git-ignored `assets/`) — the export has no image
optimizer, so resize before committing (`sharp` is in `node_modules`).

### Booking flow — scroll only, never a popup

`components/providers/BookingProvider.tsx` exports the `useBooking()` hook (no provider, no
context — it holds no state). Every "book a call" button calls `openBooking(source)`; none of them
talk to Cal.com directly.

`openBooking` scrolls to `#book-calendar`, or routes to `/contact#book-calendar` if the page somehow
lacks it. **There is no modal path, and adding one back is a regression.** The old version init'd the
Cal embed API on mount and fell back to `Cal.ns[...]("modal")`. Cal injects that modal into `<body>`,
which survives client-side navigation, so a modal opened on one page could reappear on another
without a click.

`FinalCTA` (home and `/contact`) owns `#book-calendar`; keep the id stable. Every other page renders
`BookingBand` instead, whose button routes to `/contact#book-calendar`. The Cal embed and its
namespace/link pair live only in `BookingCalendar`, which loads it when the visitor scrolls near.
Use `ui/BookingButton` for every "book a call" button.

### Smooth scrolling

`components/providers/SmoothScroll.tsx` wraps the app in Lenis (`lerp: 0.09`, same as app.vhelpcc.com;
off under reduced motion, native on touch). Lenis owns the scroll position, so scroll programmatically
with `useLenis().scrollTo(...)` as `useBooking` does — never `scrollIntoView({ behavior: "smooth" })`
or CSS `scroll-behavior: smooth`. Give any inner scroll container `data-lenis-prevent`.

### Analytics

`src/lib/tracking.ts` is the only place that touches GA. Use the typed `track.*` helpers and the
`BookingSource` union rather than raw event names, so booking attribution stays consistent.

### Insights (blog)

MDX files in `content/insights/*.mdx`, read at build time by `src/lib/mdx.ts` (fs + gray-matter) and
rendered through `next-mdx-remote`. Frontmatter drives sorting by `date`.

## Styling

Tailwind v4, CSS-first config: there is no `tailwind.config`. Brand utilities (`bg-brand-bg`,
`text-brand-text`, `-muted`, `-surface`, `-border`, `-accent`) resolve to `--b-*` variables in
`src/app/globals.css`, and three tone classes set those variables:

| Tone | Used for |
|---|---|
| `tone-ink` | green-black brand ground: hero, page headers, capabilities, booking, footer |
| `tone-paper` | light ground for reading and comparing: work, pricing, FAQ, forms, articles |
| `tone-green` | the offer, once per page: `HowItWorks` on home, `BookingBand` elsewhere |

Set the ground with `<Section tone="…">` and use the brand utilities inside; never hardcode `text-white`
or a hex. A new brand colour needs a value in all three tones.

Fonts: Bricolage Grotesque for headlines (`font-heading`, `.display-headline`, `.section-headline`),
Instrument Sans for everything else. Corners are `rounded-lg` at most, except buttons, which are capsules.
No eyebrow labels above headings, no glows.

Buttons are `.btn-primary` / `.btn-outline` (plus `.btn-sm`); text links are `.link`, underlined at rest.
Motion: `.rise` (hero entrance), `.reveal` (CSS scroll timeline), `LitText`, the work panels, the film scale-up,
the hero sketch and the services path. Add to one of these before inventing another. Nothing may be readable
only on hover. Wrap hover rules in `@media (hover: hover)` and respect `prefers-reduced-motion`.

UI primitives come from shadcn (Base UI flavour, `components.json`): `ui/accordion` drives the FAQ,
`ui/input` / `ui/textarea` the contact form. Add more with `npx shadcn@latest add <name>`, then check
the generated imports — the CLI once wrote `from "cn"` and installed an unrelated npm package; it must
be `@/lib/utils`. CTAs are raw `<button>` / `<Link>` with the button classes above.

`components/ui/layout-wrappers.tsx` exports `Section` (rhythm + tone), `Container` (max width) and
`PageHeader`. Pass `rule` to `Section` when it follows another section of the same tone. When overriding
padding, pass the `md:` step too.
