# Universal Portfolio Expansion

This folder is the implementation source of truth for expanding the portfolio from an industry gallery into a universal service-discovery and project-intake experience.

The existing nine portfolio routes remain valid examples. The expansion must help a prospective customer recognize that Michael can deliver websites, web applications, automations, integrations, data systems, AI-assisted products, maintenance, debugging, and other programmatic work commonly completed with coding agents such as Codex and Claude Code.

## Product outcome

A visitor should be able to answer four questions without contacting Michael first:

1. Can this team handle my kind of project?
2. Which example or service is closest to my goal?
3. What would an engagement include, and where are its boundaries?
4. What is the smallest useful next step?

## Canonical customer URL

All customer-facing links, generated messages, copied links, emails, and share metadata must use:

`https://fixsites.maple-group.info/`

Do not expose the underlying `chatgpt.site` deployment URL in customer-facing UI or generated outreach.

## Feature index

| Feature | Purpose | Suggested surface |
| --- | --- | --- |
| [Programmatic capability catalog](./programmatic-capability-catalog/SPEC.md) | Show the full range of build, fix, integration, automation, and engineering work without making unverifiable claims | `/capabilities` and contextual summaries in portfolio/intake |
| [Goal-based project finder](./goal-based-project-finder/SPEC.md) | Match a visitor’s desired outcome to relevant capabilities, examples, and next steps | `/portfolio` before the catalog |
| [Universal portfolio filters](./universal-portfolio-filters/SPEC.md) | Let visitors browse by goal, deliverable, business context, platform, and complexity | `/portfolio` catalog controls |
| [Service and project packages](./service-project-packages/SPEC.md) | Explain common engagement shapes, deliverables, boundaries, and discovery needs | `/services` or `/capabilities#packages` |
| [Standard case-study schema](./case-study-schema/SPEC.md) | Give every portfolio example a consistent proof structure while preserving its visual identity | Every `/portfolio/[slug]` route |
| [Before/after lab](./before-after-lab/SPEC.md) | Demonstrate diagnosis, design reasoning, and improved interaction—not only visual polish | `/portfolio/lab` plus selected case studies |
| [Three-path project intake](./three-path-project-intake/SPEC.md) | Route existing-site, new-build, and product/tool requests into short relevant briefs | `/start` and contextual CTAs |
| [Concept library](./concept-library/SPEC.md) | Add missing project types such as SaaS, education, events, local services, nonprofit, B2B, marketplace, and mobile products | `/portfolio` and new `/portfolio/[slug]` routes |

## Shared implementation rules

These rules apply to every feature in this folder.

### Languages and direction

- Every visitor-facing string must exist in Hebrew and English.
- Hebrew renders with `lang="he"` and `dir="rtl"`; English renders with `lang="en"` and `dir="ltr"`.
- Directional keyboard behavior must follow the active reading direction.
- Do not concatenate translated fragments when word order may differ. Store complete localized sentences.
- Test long English labels and Hebrew punctuation, numerals, email addresses, URLs, and code/platform names inside RTL layouts.

### Accessibility

- Use semantic landmarks, one clear page-level heading, and logical heading order.
- All interactions must work with keyboard alone and expose name, role, value/state.
- Preserve visible focus at all breakpoints.
- Never encode selection, score, progress, warning, or result with color alone.
- Respect `prefers-reduced-motion`; functionality must not depend on animation or hover.
- Media needs useful alternatives. Decorative media uses empty alt text or is hidden from assistive technology.
- Dynamic results use restrained live regions; do not announce the whole page after every selection.
- Target WCAG 2.2 AA behavior and contrast, while avoiding unsupported compliance claims in customer copy.

### Responsive behavior

- Required verification widths: 320, 390, 768, 1280, and 1440 pixels.
- Primary actions remain visible and touch targets are at least 44 by 44 CSS pixels.
- Filters and step controls may scroll within a clearly indicated region, but the page must never cause horizontal viewport overflow.
- Preserve decision context on mobile: selected goal, current step, result summary, and primary action cannot disappear when columns stack.
- Avoid autoplay video on narrow or reduced-motion experiences; use a stable poster and explicit playback where needed.

### Privacy and trust

- Exploratory selections stay in browser memory unless the visitor explicitly submits or opens a third-party handoff.
- No data is sent merely by filtering, comparing, calculating, or generating a local summary.
- Explain what will be shared before opening WhatsApp, email, or another third party.
- Do not request passwords, API keys, production credentials, customer datasets, health information, payment details, or other secrets through the public intake.
- If access is eventually required, request the least-privileged collaborator role through a separate approved process.
- Do not imply that concept work is paid client work. Label concepts clearly.
- Do not promise that every project is possible before technical discovery. Capability claims must include platform, access, security, legal, budget, and third-party constraints.

### Architecture and content

- Extend the existing `LanguageProvider` and portfolio catalog patterns rather than creating a second localization or content system.
- Keep structured catalog data separate from view components.
- Prefer shareable URLs for meaningful selections, using validated query parameters rather than opaque client-only state.
- Unknown or malformed query values must fall back safely to an unfiltered/default state.
- All customer-facing absolute links use the canonical customer URL above.
- New customer interactions should be public and anonymous unless a future requirement genuinely needs an account.

### Verification baseline

Each implementation must include:

- Unit tests for pure matching, filtering, validation, and serialization logic.
- Rendered/DOM tests for bilingual content, semantic roles, and privacy copy.
- Keyboard tests for tabs, filters, comparison controls, and multistep flows.
- Browser verification in Hebrew and English at one desktop and one narrow viewport.
- Reduced-motion verification.
- No horizontal overflow at the required widths.
- A check that generated customer links use `https://fixsites.maple-group.info/`.

## Recommended delivery order

1. Define the standard case-study and catalog schemas.
2. Add the universal taxonomy and goal matcher.
3. Build the capability catalog and service packages from the same normalized data.
4. Add the three-path intake, reusing project-finder context.
5. Build the before/after lab.
6. Add concept pages in small batches, validating that each contributes a new capability rather than another visual variation.

This order prevents three separate sources of truth for capabilities, filters, and intake.
