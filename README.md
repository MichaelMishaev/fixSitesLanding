# FixSites

A bilingual digital-craft portfolio and focused website-fix service built for small businesses.

[View the live site](https://fixsites.maple-group.info/) · [Explore the interactive portfolio](https://fixsites.maple-group.info/portfolio/)

## What this project demonstrates

- Hebrew-first RTL and English LTR experiences in one responsive interface
- A guided 60-second website diagnostic that prepares a WhatsApp enquiry without sending data automatically
- Interactive before-and-after examples for common website problems
- Clearly bounded website-fix sprints for outdated pages, inconsistent copy, and mobile contact friction
- A searchable portfolio of 17 original concept experiences across services, commerce, hospitality, SaaS, education, community, and mobile products
- Goal-based project discovery, capability filters, responsive layouts, and reduced-motion support

The portfolio concepts demonstrate product and interface thinking. They are clearly presented as concept studies rather than client case studies.

## Product surfaces

| Route | Purpose |
| --- | --- |
| `/` | Service landing page, diagnostic, before-and-after lab, scope selection, and contact path |
| `/portfolio/` | Bilingual portfolio finder and project filters |
| `/portfolio/[project]` | Interactive concept pages with industry-specific UX decisions |

## Technology

- Next.js 16 and React 19
- TypeScript
- CSS with Tailwind/PostCSS build tooling
- vinext and Vite for the Cloudflare-compatible runtime
- Node's built-in test runner for rendered-output checks

## Local development

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

Then open the local URL printed by vinext.

## Quality checks

```bash
npm run lint
npm test
```

`npm test` creates a production build and checks the rendered output and key portfolio routes. A build-only check is also available:

```bash
npm run build
```

## Project structure

```text
app/
├── page.tsx                  # Main service experience
├── i18n.tsx                 # Hebrew/English UI copy and direction
├── features/portfolio/      # Portfolio discovery components
└── portfolio/               # Portfolio index and concept routes
docs/features/               # Feature specifications
public/                      # Images, motion assets, and metadata artwork
tests/                       # Rendered-output regression checks
```

## Design principles

- Make the next customer action obvious on mobile.
- Keep Hebrew and English equally intentional.
- Show the scope and boundary of a service before asking for commitment.
- Label portfolio demonstrations honestly.
- Respect keyboard navigation and reduced-motion preferences.
