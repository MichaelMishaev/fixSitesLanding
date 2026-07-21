# Design QA — conversion widgets and polish

Date: 2026-07-21

## Source visual truth

- Existing customer site before this iteration: `https://michael-wix-fix.michaelmishaev.chatgpt.site/`.
- Same-state source capture: `output/design-qa/widgets-source-price-1280x720.png` at the `#price` anchor, 1280 × 720.
- Mobbin fit-test reference: [Humble 60-Second Fit Test](https://mobbin.com/sites/sections/159badc2-b7f7-4fe1-a40e-461072e213cd).
- Mobbin scope/pricing references: [Parker AI pricing](https://mobbin.com/sites/sections/240ebeb3-dfb9-4fe3-8bc0-9f069adab348) and [Humble plan comparison](https://mobbin.com/sites/sections/e9df3537-2b5d-4399-883b-f916424c6e3d).
- The existing site’s ink, ivory, lime, cobalt, radius, type scale, and split-media section system remained the visual target; the Mobbin examples informed interaction structure, not a new visual language.

## Browser-rendered implementation evidence

- Price and scope matcher: `output/design-qa/widgets-price-1280x720.png`, 1280 × 720, default “עמוד בעייתי” state.
- Quick diagnostic: `output/design-qa/widgets-diagnostic-1280x720.png`, 1280 × 720, empty/default state.
- Mobile diagnostic: `output/design-qa/widgets-diagnostic-390x844.png`, 390 × 844, first issue selected.
- Mobile scope matcher: `output/design-qa/widgets-scope-390x844.png`, 390 × 844, “שפה לא אחידה” selected.
- Browser: local implementation in the Codex in-app browser.
- Full-view comparison evidence: the source price capture and final price capture were emitted in one comparison input at the same viewport and anchor state.
- Focused comparison evidence: the Mobbin Humble checklist reference and the local diagnostic capture were emitted in one comparison input; the pricing capture was also compared against the existing live pricing section at matching dimensions.

## Fidelity review

- Fonts and typography: passed. The widgets use the site’s Arial / Noto Sans Hebrew fallback, display scale, heavy CTA weights, compact labels, and RTL wrapping. No truncation or cramped interactive copy was found at 1280 px or 390 px.
- Spacing and layout rhythm: passed. The diagnostic preserves the site’s wide editorial intro followed by one strong framed experience. The pricing section keeps the established split-media proportion while adding progressive detail. Mobile cards remain 362 px or narrower inside a 390 px viewport.
- Colors and tokens: passed. Ink, ivory, paper, cobalt, and electric lime continue to carry hierarchy and state. Selected and disabled states remain distinguishable without introducing a competing palette.
- Image quality and asset fidelity: passed. The diagnostic uses a real 960 × 540 Higgsfield video, optimized to approximately 248 KB, plus a 26 KB poster. The generated pseudo-interface is softened and toned as ambient media, labelled as an illustration, and is never presented as customer work.
- Copy and content: passed. The diagnostic explicitly says selections remain local, the WhatsApp message is prepared only after selection, and the scope matcher separates included work from boundaries. No fake customer results, testimonials, or performance claims were added.
- Icons and controls: passed. New controls use native checkboxes, numbered labels, text buttons, and existing brand treatments; no custom SVG, emoji, or placeholder icon set was introduced.

## Responsive, accessibility, and interaction checks

- Desktop 1280 × 720 and mobile 390 × 844 both reported `scrollWidth === clientWidth`; no horizontal overflow was present.
- Diagnostic: native checkbox selection updated the live result and created a WhatsApp URL containing the selected issue. The empty state did not expose a misleading active CTA.
- Scope matcher: pointer selection changed the panel, and ArrowLeft keyboard navigation moved from “שפה לא אחידה” to “פנייה במובייל” with `aria-selected="true"` on the new tab.
- Motion: the Higgsfield loop played while the diagnostic was visible (`readyState 4`) and paused after the section left the viewport. Reduced motion replaces it with the poster.
- Mobile persistent CTA: hidden while the diagnostic and scope matcher are visible, so it does not obstruct checkboxes, tabs, boundaries, or contextual CTAs.
- Browser console: zero warnings and zero errors in the final local QA pass.

## Comparison history and resolved findings

- [P2] Mobile persistent CTA obscured the lower diagnostic media and the scope panel. Fixed by tracking diagnostic and offer visibility and suppressing the persistent CTA across both interactive sections. Post-fix evidence: `widgets-diagnostic-390x844.png` and `widgets-scope-390x844.png`.
- [P2] The first scope iteration moved the only pricing CTA below the first desktop viewport. Fixed by adding a compact inline “שלחו קישור לבדיקה” action beside the fixed price while retaining the context-specific CTA inside the selected scope panel. Post-fix evidence: `widgets-price-1280x720.png`.
- [P2] Anchor navigation retained a 90 px strip of the previous section although the header is not sticky. Fixed by removing unnecessary scroll padding; anchored sections now start at the viewport edge and rely on their own intentional section padding.
- [P3] The generated motion contained visible pseudo-interface lettering. Reduced its visual prominence with a subtle blur, desaturation, brightness reduction, dark overlay, and an explicit illustrative-media disclaimer.

No P0, P1, or P2 findings remain.

final result: passed
