# Design QA — expanded interactive portfolio

Date: 2026-07-22

## Source visual truth

- Current public concept page: `https://michael-wix-fix.michaelmishaev.chatgpt.site/portfolio/dental`.
- Source capture: `output/design-qa/portfolio-reference-dental-1280x720.png`.
- The existing dental, restaurant, and architecture pages define the visual system: ivory editorial canvas, fixed dark concept disclosure, large RTL display type, product-specific accent color, split text/media hero, rounded real imagery, compact pill actions, and deliberate vertical rhythm.
- Mobbin references informed the portfolio information architecture: [Unseen Studio selected projects](https://mobbin.com/sites/sections/79d328bc-800b-4830-9de1-7ef8fd2dd00f), [Fiasco selected work](https://mobbin.com/sites/sections/4ed7c118-a866-41fa-824c-32a24323c927), [FLORA case-study cards](https://mobbin.com/sites/sections/2971fcd4-d3c4-457f-aadd-3841b9b1d33d), and [Trawelt case-study navigation](https://mobbin.com/sites/sections/f39cc6bc-f8ec-442b-a2f0-f608b07ac8d9).
- Mobbin informed filtering, project-card hierarchy, and clear route entry; it did not replace the site’s existing visual language.

## Browser-rendered implementation evidence

- Same-viewport concept comparison: `output/design-qa/portfolio-comparison-side-by-side.png`.
- Implementation hero: `output/design-qa/portfolio-implementation-wellness-1280x720.png`.
- Final portfolio index: `output/design-qa/portfolio-index-final-1280x720.png`.
- Final portfolio index mobile: `output/design-qa/portfolio-index-final-mobile-390x844.png`.
- Final wellness mobile: `output/design-qa/portfolio-wellness-mobile-390x844.png`.
- Desktop source and implementation were both captured at 1280 × 720 CSS px and 1280 × 720 image px, density-normalized at 1:1.
- Mobile implementation captures were 390 × 844 CSS px and 390 × 844 image px, density-normalized at 1:1.
- State: Hebrew RTL, default hero/index state for visual comparison; explicit selected/success states were tested separately.
- Full-view comparison evidence: the live dental source and local wellness implementation were emitted together and also combined in the side-by-side artifact above.
- Focused region comparison was not needed because the hero typography, disclosure bar, navigation, imagery, and CTA are legible in the same-size comparison. Interactive controls were inspected separately in live DOM states at desktop and mobile sizes.

## Fidelity review

- Fonts and typography: passed. The new pages retain the existing heavy Hebrew display scale, compact uppercase system labels, dense CTA weight, and readable body rhythm. SOMA intentionally uses a sans display face rather than LUMA’s editorial serif to signal a distinct business identity while preserving the same hierarchy. No truncation or broken RTL/LTR wrapping was found.
- Spacing and layout rhythm: passed. The 1280 px comparison preserves the reference’s dark disclosure bar, secondary brand navigation, split hero proportions, large quiet margins, curved real-image treatment, and restrained pill actions. The portfolio index uses the same editorial whitespace and introduces a two-column project grid only below the hero.
- Colors and visual tokens: passed. Ink, ivory, cobalt, and electric lime remain global anchors. Each new concept adds one restrained business-specific color: burgundy for wellness, cobalt for skincare, and cobalt/lime for advisory.
- Image quality and asset fidelity: passed. Three project-specific 1600 px WebP assets were generated and optimized to 98–119 KB. Crops are sharp at desktop and mobile sizes, without stretching, logos, placeholder graphics, transparency artifacts, or CSS-drawn substitutes.
- Copy and content: passed. All new pages clearly state that they are portfolio demonstrations rather than client websites. Each interaction explains that no booking, purchase, enquiry, or personal data transfer occurs. Hebrew CTA copy is action-oriented and the English view is complete.
- Icons and controls: passed. The concepts rely on semantic text controls, native buttons, selected states, and existing brand treatments; no fake icons, emoji, inline SVG illustrations, or placeholder UI art were added.

## Responsive, accessibility, and interaction checks

- Portfolio index desktop and mobile reported `scrollWidth === clientWidth`; the mobile viewport remained exactly 390 px with no horizontal overflow.
- All index filter targets measured 44 px high on mobile. The “מסחר” filter changed from six cards to the single VELA Skin card with `aria-selected="true"`.
- SOMA goal selection changed the recommendation from FORM 55 to FLOW 45, and “שומרים מקום” produced explicit non-transactional success feedback.
- VELA concern selection changed the recommendation to EASE / 02, and “הוסיפו את השגרה” produced an in-page success state without a purchase.
- NORTH topic selection changed the live call brief to “מיפוי מצב ואפשרויות”, and the summary action produced an in-page ready state without sending data.
- Hebrew and English modes were tested at 390 px; direction and copy changed correctly and both remained free of overflow.
- The Higgsfield index motion study loaded at `readyState 4` and played normally. The component pauses it when `prefers-reduced-motion` is enabled and retains a 21 KB poster.
- Generated images loaded with zero broken assets. Application-source console warnings and errors were zero; the controlled Chrome profile injected a Grammarly attribute warning from `chrome-extension://`, which is external to the app and does not reproduce in the in-app browser.
- Focus, tab roles, `aria-selected`, pressed states, status messaging, alt text, disclosure copy, and reduced-motion handling are present.

## Comparison history and resolved findings

- [P2] The inherited mobile concept bar hid the “portfolio demonstration, not client website” disclosure. Fixed by restoring the disclosure text for the expansion pages, keeping it visible in a 104 px mobile bar, and increasing language-switch touch targets to 44 px. Post-fix evidence: `portfolio-wellness-mobile-390x844.png`; measured disclosure height is non-zero and page width remains 390 px.
- [P3] The first portfolio-index composition left too much passive space beside the introduction. Added a compact, real Higgsfield motion study that follows the ink/ivory/cobalt/lime art direction and includes a reduced-motion poster. Post-fix evidence: `portfolio-index-final-1280x720.png` and `portfolio-index-final-mobile-390x844.png`.

No actionable P0, P1, or P2 findings remain.

final result: passed
