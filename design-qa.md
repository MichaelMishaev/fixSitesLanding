# Design QA — interactive before/after widget

Date: 2026-07-21

## Scope and evidence

- Reference: the user-provided 2984 × 1698 widget screenshot.
- Desktop implementation: `output/design-qa/widget-implementation-1440x813.png` at 1440 × 813.
- Combined comparison input: `output/design-qa/widget-comparison-side-by-side.jpg`.
- Mobile implementation: `output/design-qa/widget-mobile-390x844.jpg` at 390 × 844.
- Browser: the local app in the Codex in-app browser.

## Visual comparison

- Layout: passed. The implementation preserves the reference hierarchy of top tabs, a large comparison stage, a fixed divider, and a separate explanation card.
- Typography and spacing: passed. The outer widget uses the existing site type scale and spacing, while the two mock pages intentionally use different systems to make the transformation unmistakable.
- Color and surfaces: passed. The polished state stays within the existing ink, ivory, cobalt, and lime palette. The deliberately weak state uses clashing colors, weak hierarchy, square controls, and inconsistent spacing by design.
- Imagery: passed. Both states use real project assets with purposefully distinct crops; no placeholder illustration, custom SVG, or CSS-drawn imagery was introduced.
- Copy: passed. Both states describe the same fictional event-design business, and the section retains its explicit illustrative-demo disclaimer.

## Responsive and interaction checks

- Desktop 1440 × 900: pointer movement without mouse-down moved the divider to 15% and 85%; divider offsets matched the expected stage positions within 1px.
- Mobile 390 × 844: the stage remained inside the viewport with zero horizontal overflow; state labels and the 46px handle remained usable.
- Keyboard: the range receives focus, exposes a visible focus ring, and supports ArrowLeft, ArrowRight, Home, and End. `aria-valuetext` reports both before and after proportions.
- Tabs: roving focus, ArrowLeft/ArrowRight navigation, selected state, `aria-controls`, and tabpanel labelling were verified.
- Pointer and touch structure: mouse hover is frame-throttled; touch/pen require pointer-down; `touch-action: pan-y pinch-zoom` preserves vertical page scrolling and zoom.
- Full states: the before and after labels expose 0% and 100% states without clipping the page; the handle remains inset and usable.
- Console: no browser warnings or errors.

## Findings resolved during QA

- Fixed the original clip/divider mismatch so the clipped edge and divider share one physical percentage.
- Prevented a queued hover frame from overriding a clicked before/after state.
- Added explicit Home/End and physical left/right keyboard behavior after native Home handling proved inconsistent in the browser.
- Replaced near-edge 6%/94% states with true 0%/100% views so the complete professional page can be inspected.

No P0, P1, or P2 design QA findings remain.

final result: passed
