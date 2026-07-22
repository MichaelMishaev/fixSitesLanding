# Design QA — three additional portfolio concepts

Date: 2026-07-23

## Scope and protected surface

- Added three portfolio-only routes: `/portfolio/hotel`, `/portfolio/fashion`, and `/portfolio/real-estate`.
- The main-page implementation files `app/page.tsx`, `app/globals.css`, `app/i18n.tsx`, and `app/layout.tsx` have no diff.
- The existing public portfolio design system is the source of truth: ivory editorial canvas, fixed disclosure bar, compact brand navigation, oversized Hebrew RTL display type, one accent color per concept, real imagery, explicit demo disclosure, guided interaction, completion feedback, and next-project continuity.

## Source visual truth

- Public portfolio index at 1280 × 720: `output/more-portfolio/source-index-1280x720.png`.
- Public existing concept at 390 × 844: `output/more-portfolio/source-concept-mobile-390x844.png`.
- Mobbin flow references used for interaction structure:
  - Klook hotel booking: `https://mobbin.com/flows/4bd78a36-4243-4649-965c-dfc478db5351`.
  - Urban Outfitters product detail: `https://mobbin.com/flows/4620051a-988b-47f9-a997-ac0a877ad2dc`.
  - Zillow listing detail and tour request: `https://mobbin.com/flows/c83b6ef8-7de0-4d1c-b832-a2709dc84171`.
- The references informed progressive selection, visible price and fit information, and explicit completion; their visual styles were not copied.

## Browser-rendered implementation evidence

- Portfolio index at 1280 × 720: `output/more-portfolio/implementation-index-1280x720.png`.
- Same-viewport index comparison: `output/more-portfolio/comparison-index-1280x720.png`.
- Hotel desktop hero at 1280 × 720: `output/more-portfolio/hotel-desktop-1280x720.png`.
- Hotel completed journey at 1280 × 720: `output/more-portfolio/hotel-complete-1280x720.png`.
- Initial mobile concepts montage: `output/more-portfolio/mobile-concepts-390x844-montage.png`.
- Post-fix mobile concepts montage: `output/more-portfolio/mobile-concepts-after-390x844-montage.png`.
- Existing concept plus all three new mobile concepts: `output/more-portfolio/comparison-concepts-mobile.png`.
- Desktop source and implementation are 1280 × 720 CSS px and image px at density 1. Mobile source and implementations are 390 × 844 CSS px and image px at density 1.
- States: Hebrew RTL; default index and hero states; completed hotel, fashion, and property demo states checked separately.

## Fidelity review

- Fonts and typography: passed. The new pages reuse the current display/body system, compact uppercase labels, heavy RTL headlines, optical line height, and restrained supporting copy. No clipping, truncation, or broken wrapping remains at 1280 px or 390 px.
- Spacing and layout rhythm: passed. Disclosure bar, brand navigation, hero margins, two-part content hierarchy, section spacing, control density, radii, and footer rhythm follow the existing concept pages. The portfolio index is visually unchanged apart from the count changing from 06 to 09.
- Colors and tokens: passed. Every concept maps its accent through the existing `--theme`, `--theme-ink`, and `--theme-paper` roles. Hotel uses terracotta and deep green, fashion uses cobalt and acid lime, and property uses leafy green and ink. Status and selected states do not rely on color alone.
- Image quality and asset fidelity: passed. Three generated 1600 × 1100 WebP assets are 62–118 KB, sharp at desktop and mobile sizes, correctly cropped, and free of logos, readable text, watermarks, masking halos, fake device chrome, or CSS-drawn substitutes.
- Copy and content: passed. Hebrew and English copy is specific to each journey. Every completion point states that the interaction is a UX demonstration and that no booking, purchase, payment, enquiry, or personal-data collection occurs.
- Icons and controls: passed. The new flows use semantic text controls, links, tabs, fieldsets, buttons, selected states, disabled states, and status regions. No emoji, handcrafted SVG, placeholder illustration, or decorative UI icon was added.

## Interaction, responsive, and accessibility checks

- Portfolio index renders nine cards, four category filters, zero broken images, and no horizontal overflow at 1280 px.
- Hotel: selecting “קרוב לעיר”, three nights, and four guests returns `COURTYARD 07`; saving produces a clear success state and disables the completed action.
- Fashion: selecting “סוף שבוע” and size L returns `IVORY / 03`; adding produces a clear success state and disables the completed action.
- Property: selecting “לגדול בבית”, five rooms, and the next quarter returns `HOUSE / 09`; preparing the tour produces a clear success state and disables the completed action.
- All three primary mobile anchors land at y=112 while the fixed disclosure bar ends at y=96.
- All three pages report `scrollWidth === clientWidth === 390`, zero broken images, visible CTAs, and complete mobile hero composition.
- Roving tab focus, `aria-selected`, `aria-pressed`, semantic grouping, disabled buttons, status messaging, alt text, disclosure copy, visible focus styling, and keyboard-operable controls are present.
- Application-source console errors are zero. The controlled Chrome profile injects an external hydration warning from `chrome-extension://fmkadmapgofadopljbjfkapdkoienihi`; it is not produced by the site.
- This was a focused keyboard, semantics, responsive, and visual check, not a formal assistive-technology or WCAG conformance audit.

## Comparison history

- [P2] Initial fashion mobile capture retained the desktop two-column hero override, compressing the copy and leaving a narrow image strip beside it. Evidence: `mobile-concepts-390x844-montage.png`.
- Fix: added a `max-width: 1050px` override that restores the shared single-column hero layout for FORM Edit.
- Post-fix evidence: `fashion-mobile-390x844-after.png` and `mobile-concepts-after-390x844-montage.png`; the copy and media each measure 362 px wide, the page remains 390 px wide, and there is no overflow.
- No actionable P0, P1, or P2 findings remain.

final result: passed
