# Feature Specification: Before/After Lab

## Summary

Create an interactive lab that lets visitors inspect an intentionally poor “before,” the UX diagnosis, the improved “after,” and the mobile adaptation.

The lab must demonstrate professional reasoning, accessibility, interaction design, and implementation—not simply place a polished screenshot beside an ugly one.

## Target user and primary job

- **Primary user:** a customer with an existing site or product who needs evidence that improvement work is systematic.
- **Job:** recognize common friction, inspect the reasoning, and understand what a professional intervention changes.
- **Business goal:** turn visual interest into trust and a relevant existing-site intake.

## Route and integrations

- Primary route: `/portfolio/lab`
- Selected case studies may link to a scenario using:
  `/portfolio/lab?scenario=<id>&mode=compare`
- Result CTA:
  `/start?path=existing&source=before-after-lab&scenario=<id>`
- The lab is a portfolio concept. It must never imply that the before screen belongs to an actual customer.

## Scenarios

Initial scenario set:

1. **Local service landing page**
   - Before: unclear hierarchy, hidden contact path, mixed labels, weak mobile action.
   - After: goal-led page, visible reassurance, meaningful contact route.
2. **Ecommerce product decision**
   - Before: dense catalog, unexplained variants, misleading urgency, inaccessible controls.
   - After: guided comparison, fit/context, transparent decision support.
3. **SaaS dashboard**
   - Before: equal-weight cards, missing status, unclear next action, poor empty/error behavior.
   - After: task-led hierarchy, actionable state, clear feedback, keyboard operation.
4. **Booking/registration flow**
   - Before: long form, premature personal-data requests, unclear progress, data loss on error.
   - After: progressive steps, purpose-specific fields, preserved input, explicit confirmation.
5. **Automation handoff**
   - Before: invisible background process, no ownership, no failure path.
   - After: status timeline, retry/escalation, audit trail, human approval point.

## Four lab modes

### 1. Before

The deliberately poor interface remains usable enough to inspect. It may demonstrate:

- weak hierarchy;
- vague labels;
- low-confidence interaction;
- missing states;
- clutter;
- inaccessible patterns.

Do not intentionally create seizure risk, dangerous behavior, deceptive checkout, or inaccessible content that prevents visitors from leaving the view.

### 2. Diagnosis

Overlay or annotate 4–7 meaningful issues. Each issue includes:

- observed friction;
- user impact;
- principle involved;
- recommended change;
- how to verify the improvement.

### 3. After

Show a fully designed interactive interface with the issues corrected.

### 4. Mobile

Show the mobile decision path as an intentional adaptation, not a scaled screenshot.

## Interaction model

- Primary control: explicit four-mode segmented navigation.
- Comparison mode: draggable divider with keyboard-operable range control.
- Hotspots: optional, numbered, and mirrored in a text list.
- “Try the flow” mode allows meaningful selections in the after state.
- Switching modes preserves scenario and comparable scroll position.
- Pointer movement may reveal depth or alternate state, but all content must be available without hover.

## Comparator behavior

```ts
type LabScenario = {
  id: string;
  label: { he: string; en: string };
  capabilityIds: string[];
  goalIds: string[];
  before: LabSurface;
  after: LabSurface;
  mobile: LabSurface;
  findings: LabFinding[];
};

type LabFinding = {
  id: string;
  title: { he: string; en: string };
  impact: { he: string; en: string };
  recommendation: { he: string; en: string };
  verification: { he: string; en: string };
  severity: "critical" | "high" | "medium" | "low";
  regionId: string;
};
```

The divider value is 0–100:

- Pointer/touch drag updates position continuously.
- Arrow keys change 2%; Page Up/Down change 10%; Home/End set bounds.
- Accessible name describes “Reveal improved interface.”
- Current value is exposed as percentage and mode description.

## Component hierarchy

- `BeforeAfterLabPage`
  - `LabIntro`
  - `ScenarioSelector`
  - `LabModeNavigation`
  - `LabStage`
    - `BeforeSurface`
    - `AfterSurface`
    - `ComparisonSlider`
    - `FindingHotspots`
  - `DiagnosisList`
  - `TryImprovedFlow`
  - `MobileAdaptation`
  - `ScenarioTakeaway`
  - `ExistingProjectCTA`
  - `ConceptDisclosure`

## Required states

- Default scenario
- Scenario changed
- Before/diagnosis/after/mobile modes
- Divider dragged and keyboard-adjusted
- Hotspot/list item selected
- Improved demo active/result/reset
- Invalid scenario deep link
- Media unavailable
- Reduced motion
- No JavaScript: render before, diagnosis list, after, and mobile in sequence

## Accessibility

- Mode navigation uses tabs only when it controls one lab panel.
- Comparison control follows slider semantics and works from keyboard.
- Visual hotspot numbers map to visible text entries.
- Findings are not identified by color alone; show severity words only where useful.
- Before-state accessibility problems must not break the surrounding page navigation.
- Provide text descriptions for visually significant differences.
- Do not announce every drag pixel; throttle value announcements.

## Responsive behavior

- Desktop: comparison slider and diagnosis list may sit side by side.
- Mobile: default to explicit Before/After buttons or a vertical reveal; dragging is optional, not the only comparison method.
- Hotspot targets are at least 44px and avoid covering critical text.
- The diagnosis list appears directly after the stage.
- Mobile mode is shown at a readable device width, with zoom/view-full controls if needed.

## Privacy and trust

- No lab selection or demo data is submitted.
- Every scenario carries a prominent concept disclosure.
- Do not reproduce or mock a recognizable customer’s proprietary design without permission.
- Avoid entering real customer URLs into public lab state.
- CTA explains that only the public experience is needed for initial review; no password.

## Acceptance criteria

- Five distinct scenarios are available in both languages.
- Every scenario has 4–7 findings with impact, recommendation, and verification.
- The four modes are reachable by pointer, touch, and keyboard.
- Comparator provides both draggable and discrete button/tab alternatives.
- The after state has at least one meaningful working interaction.
- The mobile state demonstrates a structural adaptation.
- No lab interaction sends data.
- Concept disclosure is visible in every scenario and mode.
- Canonical/customer share links use only the approved host.
- RTL/LTR, reduced-motion, no-JavaScript, and required viewport checks pass.

## Out of scope

- Uploading or scraping a customer website
- Automated visual audits
- Claiming measured improvements from concept scenarios
- Destructive or deceptive “bad UX” demonstrations
- Storing visitor-created comparisons
