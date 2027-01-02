# Deft

Website for [Deft](https://withdeft.pages.dev/), a Bangkok studio that builds websites and business software.
Visitors see a free demo of their site before they pay.

Static Next.js 16 (App Router), Tailwind v4, hosted on Cloudflare Pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # type-checks and prerenders every route
```

Settings go in `.env.local`. Analytics and the Desk copy are skipped when their value is missing.

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_EMAILJS_*` | Contact form |
| `NEXT_PUBLIC_GA_ID` | Google Analytics |
| `NEXT_PUBLIC_DESK_URL` | Copies form messages to Deft Desk |

## Change the content

| To change | Edit |
|---|---|
| Plans, service prices, plan comparison | `src/data/pricing.ts` |
| Services, process, portfolio | `src/data/content.ts` |
| FAQ | `src/components/sections/FAQ.tsx` |
| Contact details, site URL, navigation | `src/lib/site.ts` |
| Articles | `content/insights/*.mdx` |

## Ship it

`main` deploys to production. Push any other branch to get a preview at
`https://<branch>.withdeft.pages.dev`, and merge once it is approved.

Architecture and design rules are in [CLAUDE.md](CLAUDE.md).
