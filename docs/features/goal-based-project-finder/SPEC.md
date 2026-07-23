# Feature Specification: Goal-Based Project Finder

## Summary

Add an interactive finder that begins with what the visitor wants to accomplish and returns a small, explained set of relevant portfolio examples, capabilities, and next steps.

This is not a generic quiz. It is a decision aid that should reduce nine or more projects to the strongest two or three matches.

## Target user and primary job

- **Primary user:** a visitor who does not know which service or portfolio category fits their project.
- **Job:** describe the desired outcome in familiar language and receive an understandable recommendation.
- **Business goal:** improve recognition across different project types and increase qualified starts without hiding the complete portfolio.

## Placement

- Primary placement: `/portfolio`, immediately before the full project catalog.
- Deep link: `/portfolio?goal=<goal>&type=<type>&stage=<stage>`.
- Result CTA: `/start?path=<path>&goal=<goal>&type=<type>`.
- The existing portfolio cards remain accessible below the finder.

## Questions

Keep the default path to three questions. Each step is single-select.

### Step 1: desired outcome

| ID | English | Hebrew |
| --- | --- | --- |
| `launch` | Launch something new | להשיק משהו חדש |
| `improve` | Improve an existing experience | לשפר חוויה קיימת |
| `leads` | Generate better enquiries | לקבל פניות טובות יותר |
| `sell` | Sell products or subscriptions | למכור מוצרים או מנויים |
| `book` | Add booking or registration | להוסיף הזמנה או הרשמה |
| `automate` | Automate repetitive work | להפוך עבודה חוזרת לאוטומטית |
| `connect` | Connect tools or data | לחבר מערכות או מידע |
| `product` | Build a product or internal tool | לבנות מוצר או כלי פנימי |
| `repair` | Diagnose and fix a problem | לאבחן ולתקן בעיה |

### Step 2: deliverable

Options are filtered by step 1 but always include `not-sure`.

- Landing page or marketing site
- Full website
- Ecommerce or subscription
- Booking/registration flow
- Dashboard or internal tool
- Web application or SaaS
- Automation or integration
- Data/AI workflow
- Mobile web product/PWA
- Not sure yet

### Step 3: current stage

- Existing system needs work
- Starting from an idea
- Have designs/specification
- Replacing or migrating a system
- Need help defining the problem

Do not ask budget, contact information, or credentials in the finder.

## Recommendation model

The matcher is deterministic, explainable, and testable.

```ts
type FinderSelection = {
  goalId: string;
  deliverableId: string;
  stageId: string;
};

type MatchableItem = {
  id: string;
  goals: string[];
  deliverables: string[];
  stages: string[];
  capabilities: string[];
  intakePath: "existing" | "new" | "product";
  priority?: number;
};
```

Suggested scoring:

- Goal exact match: +5
- Deliverable exact match: +4
- Current-stage match: +2
- Has a demonstrable interactive portfolio route: +1
- Editorial priority: 0–2, used only to break equally relevant matches

Rules:

- Return at most three portfolio examples.
- Return at most three capability links.
- Never invent a portfolio example because no direct match exists.
- If top scores tie, diversify by deliverable/capability rather than returning visually similar projects.
- Every result displays a localized “Why this matches” sentence assembled from predefined complete sentences, not generated from user data.
- If confidence is low, label the result “Closest examples” and point to the general intake.

## Result anatomy

1. Summary: “Based on your goal…”
2. Primary recommended path:
   - Existing website/system
   - New website
   - Product/tool/automation
3. Two or three relevant examples
4. Matched capabilities
5. Boundary note: concepts demonstrate the interaction approach; project feasibility is confirmed after discovery.
6. Actions:
   - Primary: “Prepare my project brief”
   - Secondary: “View all projects”
   - Tertiary: “Change answers”

## Component hierarchy

- `ProjectFinder`
  - `FinderIntro`
  - `FinderProgress`
  - `FinderQuestion`
    - `FinderOption`
  - `FinderNavigation`
  - `FinderResult`
    - `RecommendationReason`
    - `RecommendedProjectList`
    - `RecommendedCapabilityList`
    - `FinderActions`
  - `FinderPrivacyNote`

## Interaction behavior

- A selection advances only after explicit activation; keyboard focus moves to the new step heading.
- Back preserves prior answers.
- Changing an earlier answer invalidates only dependent answers that are no longer allowed.
- “Start over” clears finder state and related query parameters.
- Browser Back/Forward restores meaningful finder state.
- Copy result link uses the canonical host:
  `https://fixsites.maple-group.info/portfolio?...`
- Results are shareable without contact details.

## Required states

- Intro/default
- Active question
- Answer selected
- Result
- Back/edit answer
- No strong match
- Invalid or incomplete deep link
- Copied link success/failure
- JavaScript unavailable: show the complete portfolio plus direct links to the three intake paths.
- Reduced motion: instant state transition or short opacity-only transition.

No network loading should be needed in the first implementation.

## Accessibility

- Use an ordered list for progress and a fieldset/legend for each question.
- Single-select answers use radio semantics.
- Step headings receive programmatic focus after Next/Back.
- The result heading receives focus on completion.
- The selected answer is visible beyond color.
- Copy-link feedback uses a polite status region.
- Do not auto-scroll while the visitor is interacting with assistive technology; use predictable focus movement.

## Responsive behavior

- Desktop may pair the current question with a live route summary.
- Mobile shows one question at a time, with Back and Continue reachable after the options.
- Result cards become a vertical list; the match reason appears before media.
- Long labels wrap naturally; no option becomes icon-only.

## Privacy

- Answers remain in the URL/local state and are not submitted.
- Query parameters contain only allowlisted taxonomy IDs.
- No analytics event includes free text or contact data.
- Before entering intake, explain that the finder has not sent anything.

## Analytics events

- `finder_started`: `language`
- `finder_answered`: `step_id`, `option_id`, `language`
- `finder_completed`: `goal_id`, `deliverable_id`, `stage_id`, `path`
- `finder_project_opened`: `project_id`, `rank`
- `finder_intake_started`: `path`

## Acceptance criteria

- The finder contains the three defined questions in Hebrew and English.
- Every valid combination returns a path, capability result, and zero to three truthful portfolio matches.
- At least one low-confidence test case returns “Closest examples” instead of claiming an exact match.
- Back, edit, restart, refresh, and browser history preserve or reset state as specified.
- Shared links use only the canonical customer host.
- No answer is transmitted before explicit intake submission/handoff.
- The complete portfolio remains reachable without completing the finder.
- Keyboard, focus, RTL/LTR, reduced-motion, and required viewport checks pass.

## Out of scope

- AI-generated recommendations from untrusted free text
- Pricing estimates
- Lead capture inside the finder
- Persisting answers to a user account
- Hiding projects that do not match
