# Feature Specification: Programmatic Capability Catalog

## Summary

Create a customer-readable capability catalog that communicates the breadth of work possible with modern coding-agent workflows while remaining accurate about discovery, access, platform, security, legal, and third-party constraints.

The catalog should answer “Can you build or fix this?” without forcing visitors to understand the difference between frontend, backend, infrastructure, automation, or AI engineering.

## Target user and job

- **Primary user:** a business owner, operator, founder, team lead, or agency partner with a digital problem.
- **Situation:** the visitor may describe an outcome (“automate these reports”) rather than a technology.
- **Job:** identify whether the problem is in scope, see representative deliverables, and start the right intake path.
- **Business goal:** broaden qualified enquiries beyond Wix fixes without presenting an unbounded or misleading “we can do anything” promise.

## Customer-facing promise

Recommended Hebrew:

> מאתר שצריך תיקון ועד מוצר דיגיטלי מלא — אפשר לאפיין, לבנות, לחבר, לבדוק ולשפר מערכות תוכנה. כל פרויקט מתחיל בבדיקת היתכנות, גישה והיקף.

Recommended English:

> From a website fix to a complete digital product, we can scope, build, connect, test, and improve software systems. Every project starts with a feasibility, access, and scope check.

Never use “anything is possible,” “every platform,” “guaranteed,” or an equivalent absolute.

## Route and placement

- Primary route: `/capabilities`
- Portfolio integration: relevant capability chips on `/portfolio` results and case studies.
- Intake integration: capability selection is prefilled when arriving at `/start?capability=<id>`.
- Optional compact homepage link may be considered in a later homepage-specific scope; it is not required to implement this feature.

## Information architecture

Present capabilities by customer outcome first, with technical details progressively disclosed.

### 1. Build customer experiences

- Marketing websites and landing pages
- Ecommerce and subscription experiences
- Portals, dashboards, and internal tools
- SaaS products and authenticated web applications
- Mobile-responsive web products and progressive web apps
- Interactive calculators, configurators, maps, directories, and search
- Content systems, multilingual and RTL experiences

### 2. Connect systems

- REST, GraphQL, and webhook integrations
- CRM, email, calendar, payment, ecommerce, analytics, and support integrations
- Import/export pipelines and scheduled synchronization
- Authentication, permissions, and account flows
- Third-party SDK and API integration
- Legacy-to-new-system adapters

### 3. Automate work

- Scheduled and event-driven workflows
- Document, report, and content generation
- Notifications, approvals, and operational handoffs
- Data cleanup, classification, deduplication, and enrichment
- Browser-assisted workflows where authorized
- Human-in-the-loop AI workflows

### 4. Work with data and AI

- Search, retrieval, summarization, classification, and extraction
- AI assistants and domain-specific agent workflows
- Analytics dashboards and operational reporting
- Data models, migrations, validation, and quality checks
- Prompt, evaluation, guardrail, and observability work
- Model/API integration subject to provider policies and cost

### 5. Repair and improve

- Bug reproduction and correction
- Performance, mobile UX, accessibility, and localization improvements
- Dependency and framework upgrades
- Test coverage and regression protection
- API and integration troubleshooting
- Security hardening and permission review
- Codebase cleanup scoped around measurable risk or delivery goals

### 6. Ship and operate

- Repository setup and development workflows
- CI/CD, preview environments, and deployment configuration
- Logging, monitoring, health checks, and incident diagnosis
- Technical documentation and handoff
- Production-readiness review
- Ongoing maintenance within an agreed service boundary

## Capability record schema

Use one normalized data source:

```ts
type CapabilityId =
  | "marketing-sites"
  | "ecommerce"
  | "web-apps"
  | "internal-tools"
  | "integrations"
  | "automations"
  | "data-ai"
  | "repair"
  | "delivery-operations";

type LocalizedText = { he: string; en: string };

type CapabilityRecord = {
  id: CapabilityId;
  categoryId: string;
  label: LocalizedText;
  customerProblem: LocalizedText;
  outcome: LocalizedText;
  examples: LocalizedText[];
  deliverableTypes: string[];
  compatibleGoals: string[];
  compatiblePlatforms: string[];
  proofProjectIds: string[];
  discoveryQuestions: LocalizedText[];
  constraints: LocalizedText[];
  riskLevel: "standard" | "sensitive" | "regulated";
  intakePath: "existing" | "new" | "product";
};
```

The visible catalog, portfolio filter values, project finder, packages, and intake must consume this normalized dataset or an explicitly versioned derivative.

## Core interaction

1. Visitor chooses a desired outcome:
   - Launch
   - Sell
   - Generate enquiries
   - Automate
   - Connect systems
   - Build a product/tool
   - Fix or improve
   - Understand data
2. The page narrows to relevant capability groups.
3. Each capability shows:
   - the customer problem;
   - possible outcomes;
   - representative deliverables;
   - relevant portfolio proof;
   - important boundary/constraint;
   - “Discuss this project” action.
4. Visitor can expand “Technical examples” without losing their chosen outcome.
5. CTA opens `/start` with the capability and goal encoded in validated query parameters.

## Component hierarchy

- `CapabilitiesPage`
  - `CapabilityIntro`
  - `OutcomeSelector`
  - `CapabilityResultsSummary`
  - `CapabilityGroup`
    - `CapabilityCard`
    - `TechnicalExamplesDisclosure`
    - `CapabilityConstraint`
    - `RelevantProofLinks`
  - `FeasibilityNotice`
  - `StartProjectCTA`

Avoid a wall of equal cards. The selected outcome should produce a prioritized list with the strongest match first.

## Required states

- No outcome selected: show a concise overview and invite a choice.
- Selected outcome: show prioritized matches and the active filter.
- No exact proof project: show the relevant capability but state that the example is illustrative.
- Invalid query parameter: remove it from visible state and use default.
- JavaScript unavailable: all capability groups and direct links remain readable.
- Loading is not expected for static data. If data later becomes remote, use a stable skeleton and retain filter context on errors.
- Reduced motion: no animated reordering; update results without spatially disorienting transitions.

## Accessibility

- Outcome choices use tabs only if they switch a single associated panel; otherwise use toggle buttons or links with clear pressed/current state.
- Results count uses a polite live region; do not announce every card.
- Expanded technical details use native `details/summary` where suitable.
- Capability icons are supplementary and never replace labels.
- Result order in the DOM must match visual order.

## Responsive behavior

- Desktop: persistent selected-outcome summary beside the result list is acceptable.
- Tablet: summary moves above results.
- Mobile: outcome controls use a wrapped list or labeled horizontal region with visible overflow affordance; never truncate labels to icons.
- The primary CTA follows the matched result and repeats once at the end, without a permanently obstructive sticky bar.

## Privacy and safety boundaries

- Browsing and selecting capabilities sends no data.
- “AI” must not imply training on customer data by default.
- Sensitive/regulated capability records must state that feasibility and compliance review are required.
- Authentication, payments, healthcare, legal, financial, surveillance, scraping, and production data work require explicit discovery and cannot be auto-quoted.
- Never ask for credentials through this page.

## Analytics events

Analytics are optional and must be privacy-preserving.

- `capability_outcome_selected`: `outcome_id`, `language`
- `capability_opened`: `capability_id`, `language`
- `capability_proof_opened`: `capability_id`, `project_id`
- `capability_intake_started`: `capability_id`, `intake_path`

Do not include typed free text, URLs, contact details, or query contents.

## Acceptance criteria

- All six capability groups are available in Hebrew and English.
- The content covers build, integration, automation, data/AI, repair, testing, deployment, and operations.
- Every record includes at least one constraint and a valid intake path.
- Choosing an outcome changes the prioritized results and exposes the selected state to assistive technology.
- Every capability can link to `/start` with valid, allowlisted parameters.
- At least one portfolio proof link is shown when available; absent proof is not fabricated.
- Copy clearly distinguishes broad technical capability from confirmed project feasibility.
- No interaction transmits visitor data before explicit submission/handoff.
- Keyboard, reduced-motion, RTL/LTR, and required viewport checks pass.

## Out of scope

- A public fixed-price estimator for arbitrary software projects
- Automatic access to a visitor’s systems or repository
- Live code generation inside the marketing site
- Claims of platform certification or completed client work without evidence
- Accounts, saved dashboards, or customer project management
