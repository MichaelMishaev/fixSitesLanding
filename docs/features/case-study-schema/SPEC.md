# Feature Specification: Standard Portfolio Case-Study Schema

## Summary

Give every portfolio project a consistent evidence structure while preserving the unique art direction and interactive centerpiece of each route.

The standard must make concepts useful to customers evaluating websites, apps, automations, integrations, data/AI work, and internal tools—not only visually impressive landing pages.

## Target user and primary job

- **Primary user:** a prospective customer evaluating quality, process, relevance, and trust.
- **Job:** understand the problem, decisions, interaction, implementation scope, and relevance to their own project.
- **Business goal:** demonstrate design and engineering judgment, not only surface aesthetics.

## Required project status

Every project must declare one:

- `concept`: original portfolio concept, not a client website.
- `client`: completed client work with approved attribution and evidence.
- `internal`: an internal product/tool, described accurately.

Default to `concept`. Status must appear near the project title and in metadata/cards.

## Canonical case-study schema

```ts
type LocalizedText = { he: string; en: string };

type CaseStudyRecord = {
  id: string;
  slug: string;
  status: "concept" | "client" | "internal";
  title: string;
  category: LocalizedText;
  summary: LocalizedText;
  customerProblem: LocalizedText;
  targetUsers: LocalizedText[];
  primaryGoal: string;
  goals: string[];
  deliverables: string[];
  contexts: string[];
  platforms: string[];
  complexity: string[];
  capabilities: string[];
  constraints: LocalizedText[];
  solutionPrinciples: Array<{
    title: LocalizedText;
    rationale: LocalizedText;
  }>;
  decisionJourney: Array<{
    id: string;
    label: LocalizedText;
    userQuestion: LocalizedText;
    interfaceResponse: LocalizedText;
  }>;
  interactiveDemo: {
    anchor: string;
    label: LocalizedText;
    instructions: LocalizedText;
    privacyNotice: LocalizedText;
  };
  implementation: {
    disciplines: LocalizedText[];
    representativeFeatures: LocalizedText[];
    integrationNotes?: LocalizedText[];
  };
  responsiveNotes: LocalizedText[];
  accessibilityNotes: LocalizedText[];
  beforeAfterLabId?: string;
  outcomeEvidence:
    | { kind: "concept-rationale"; content: LocalizedText }
    | { kind: "verified-result"; content: LocalizedText; sourceLabel: LocalizedText };
  media: {
    heroPoster: string;
    heroVideo?: string;
    gallery: Array<{
      src: string;
      alt: LocalizedText;
      caption?: LocalizedText;
    }>;
  };
  nextProjectId: string;
};
```

## Required page structure

The visual order can adapt to each concept, but the semantic order must cover:

1. **Project header**
   - Title
   - Category/deliverable
   - Concept/client/internal status
   - One-line outcome
   - Direct link to the main interactive demo
2. **Problem and audience**
   - The customer/user problem
   - Target users
   - Primary goal
   - Constraints
3. **Decision journey**
   - What the visitor needs to understand or decide
   - How the interface supports each stage
4. **Interactive centerpiece**
   - A working, keyboard-accessible demonstration
   - Clear instructions and privacy behavior
5. **Design and engineering decisions**
   - Rationale, not decorative labels
   - Representative features/integrations
6. **Responsive and accessibility considerations**
   - At least one meaningful mobile adaptation
   - At least two accessibility decisions
7. **Outcome evidence**
   - Concepts: expected UX effect stated as rationale, not a metric
   - Client work: only verified outcomes with source/approval
8. **Related capabilities and next action**
   - Relevant capability links
   - One matched service/package
   - Next project and “all work”

## Content rules

- Write the problem in customer language.
- Explain why each major interaction exists.
- Do not show fabricated conversion rates, revenue, user counts, testimonials, logos, awards, or timelines.
- Concepts use “designed to,” “demonstrates,” or “the intended effect,” not “increased.”
- Avoid fake UI data that could be mistaken for customer data. Clearly mark representative data.
- Technical details should demonstrate depth but remain secondary to the user journey.
- All visible copy has complete Hebrew and English versions.

## Interactive demo contract

Every case study needs one distinctive interaction aligned to its domain and capability. It must:

- accept at least two meaningful visitor choices;
- provide immediate visible and programmatic feedback;
- include reset/edit behavior;
- preserve user orientation;
- avoid sending data;
- explain when the demo is illustrative;
- work with pointer, touch, and keyboard;
- remain understandable with reduced motion.

Do not satisfy this requirement with a carousel alone.

## Media contract

- Hero media uses a poster with known dimensions to prevent layout shift.
- Autoplay motion is muted, inline, nonessential, and disabled/paused for reduced motion.
- Each informative image has a localized alt description.
- Decorative compositions have empty alt text.
- Do not use generic stock media when it implies nonexistent client work.
- Mobile receives an intentional crop or alternate asset, not uncontrolled center-cropping.

## Metadata and discovery

Each route must provide localized:

- Page title
- Meta description
- Canonical URL on `https://fixsites.maple-group.info/portfolio/<slug>`
- Open Graph title/description/image

Unknown slugs return a real not-found state. Do not redirect silently to the portfolio index.

## Required states

- Default
- Interactive selection
- Result/confirmation
- Edit/reset
- Empty/default demo
- Invalid/deep-linked state
- Media unavailable
- Reduced motion
- No JavaScript: problem, rationale, representative result, and next links remain readable

## Accessibility

- One `h1`; sections use logical headings.
- Skip link targets the case-study content.
- Persistent portfolio navigation does not trap focus.
- Tabs, radios, sliders, comparators, and dialogs follow their correct interaction pattern.
- Status updates are concise.
- Motion and pointer spotlight effects are decorative and cannot be required to access content.
- Use localized accessible names, not untranslated technical labels.

## Responsive behavior

- Mobile prioritizes problem, outcome, and demo instructions before decorative media.
- Complex demos define a mobile-specific interaction rather than shrinking desktop UI.
- Comparison tables become labeled records.
- Sticky elements must not obscure content or browser controls.
- Test 320px with the longest localized labels and dynamic result.

## Validation

Create a schema validator that fails build/test when:

- a required localized string is missing;
- taxonomy IDs are unknown;
- a next-project ID is invalid;
- a concept uses verified-result evidence;
- a client result lacks source label;
- media paths or interactive anchors are empty;
- a customer canonical URL does not use the approved host.

## Acceptance criteria

- Every existing and new project has a valid `CaseStudyRecord`.
- Every route contains all eight required content sections, though visual composition may differ.
- Concept/client/internal status is visible on index and detail.
- Every project has a distinctive, usable demo—not merely motion or a gallery.
- Every concept outcome is framed as rationale, not an achieved metric.
- Metadata and canonical links use only the approved customer host.
- Hebrew/English, RTL/LTR, keyboard, reduced-motion, no-JavaScript, and required viewport checks pass.

## Out of scope

- Publishing unapproved client names or private data
- CMS authoring UI
- Automatic translation
- Automatically generated performance claims
- Enforcing an identical visual template across all case studies
