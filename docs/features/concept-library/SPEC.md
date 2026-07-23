# Feature Specification: Universal Concept Library

## Summary

Expand the portfolio beyond consumer marketing pages with concept case studies that prove product, operational, automation, integration, data, AI, and mobile UX capability.

Each addition must cover a genuinely new customer problem and interaction pattern. A new color palette or industry skin is not enough.

## Target user and primary job

- **Primary user:** founders, operators, professional teams, organizations, and businesses evaluating whether Michael can handle their kind of work.
- **Job:** find one example that resembles the project’s goal, complexity, or interaction—even if the industry differs.
- **Business goal:** demonstrate universal programmatic delivery while keeping every claim truthful and every concept clearly labeled.

## Library principles

1. Organize around customer goal and deliverable, not industry alone.
2. Every concept proves at least one capability absent from the current nine.
3. Every route follows the standard case-study schema.
4. Every route has one distinctive working interaction that is useful without animation.
5. Every concept includes Hebrew and English, RTL/LTR behavior, a mobile-specific adaptation, privacy disclosure, and reduced-motion behavior.
6. Concept data is representative and never presented as a real customer metric, account, transaction, or testimonial.
7. Cross-project navigation uses the normalized catalog and remains manageable as the project count grows.

## Existing coverage

The current nine projects already cover:

- Dental service enquiry
- Restaurant discovery and reservation
- Architecture portfolio and qualification
- Wellness class selection
- Skincare product routine
- Professional advisory brief
- Boutique hotel stay selection
- Fashion product curation
- Residential property matching

New concepts should not repeat these flows.

## Priority concept set

### 10. ATLAS Ops — SaaS operations dashboard

- **Context:** startup/SaaS and internal operations
- **Goal:** help a team recognize risk and act on the next task
- **Capabilities:** authenticated product UX, dashboard hierarchy, status systems, permissions, responsive data UI
- **Deliverable:** SaaS feature/internal dashboard
- **Primary interaction:** incident command panel
  1. filter services by status;
  2. open an incident;
  3. assign owner and choose next action;
  4. see an audit-timeline preview.
- **Required states:** healthy, degraded, incident, loading, empty, permission denied, action success/failure
- **Mobile adaptation:** action queue rather than compressed dashboard grid
- **Proof boundary:** representative operational data; no claim of live monitoring

### 11. ORBIT Learn — education platform

- **Context:** education
- **Goal:** help a learner choose a lesson and maintain progress; give a parent/teacher useful context without surveillance
- **Capabilities:** role-aware product UX, progress state, content architecture, accessible learning interactions
- **Deliverable:** web application/learning portal
- **Primary interaction:** learning path planner
  1. choose goal and confidence;
  2. receive a three-lesson path with rationale;
  3. complete a short accessible activity;
  4. review progress and next recommendation.
- **Required states:** new learner, in progress, completed, retry, offline, content unavailable
- **Mobile adaptation:** one lesson task at a time with resume context
- **Privacy note:** no child information is collected or stored in the demo

### 12. FIELDWORK — local service quote and booking

- **Context:** home/local service business
- **Goal:** turn an unclear service request into a useful range and appointment brief
- **Capabilities:** guided forms, service-area logic, booking handoff, validation
- **Deliverable:** conversion website and workflow
- **Primary interaction:** scope builder
  1. select problem/location type;
  2. choose urgency and accessibility;
  3. see what can be estimated versus what needs inspection;
  4. prepare a booking request.
- **Required states:** serviceable, outside area, emergency redirect, insufficient information, summary/edit
- **Mobile adaptation:** camera/upload is described but not implemented; short thumb-friendly steps
- **Trust rule:** no fake price; use representative ranges only if explicitly labeled

### 13. GATHER — event discovery and schedule builder

- **Context:** conference/community event
- **Goal:** help attendees decide, register, and build a conflict-free agenda
- **Capabilities:** event content architecture, schedule logic, saved state, registration flow
- **Deliverable:** event website/web application
- **Primary interaction:** schedule composer
  1. choose interests;
  2. save sessions;
  3. detect a time conflict;
  4. choose an alternative;
  5. preview agenda.
- **Required states:** session full, waitlist, conflict, saved, empty schedule, offline agenda
- **Mobile adaptation:** chronological agenda with persistent “now/next”
- **Privacy note:** demo schedule remains local

### 14. COMMON Ground — nonprofit/community participation

- **Context:** nonprofit/community
- **Goal:** match a visitor to a useful contribution without forcing donation as the only path
- **Capabilities:** cause storytelling, opportunity matching, accessible forms, trust and governance content
- **Deliverable:** organization website and volunteer flow
- **Primary interaction:** contribution matcher
  1. choose time, skills, location, and preferred involvement;
  2. see two explained opportunities;
  3. review commitment and accessibility needs;
  4. prepare an enquiry.
- **Required states:** no local match, remote option, accessibility accommodation, programme paused
- **Mobile adaptation:** opportunity list prioritizes commitment and location before imagery
- **Trust rule:** representative initiatives; no fabricated impact metrics

### 15. SIGNAL Systems — B2B solution and demo qualification

- **Context:** B2B/enterprise
- **Goal:** help a buyer understand fit, integration needs, and the right next conversation
- **Capabilities:** technical content, system diagrams, integration discovery, qualified demo flow
- **Deliverable:** B2B website/product marketing
- **Primary interaction:** solution architect
  1. select current system and workflow goal;
  2. compose an integration diagram;
  3. expose prerequisites and unknowns;
  4. generate a discovery-call brief.
- **Required states:** supported connector, custom integration, missing prerequisite, security-review required
- **Mobile adaptation:** stepwise system map with text equivalent
- **Trust rule:** platform compatibility is illustrative unless verified

### 16. LOOP Market — two-sided marketplace

- **Context:** marketplace
- **Goal:** search, compare, save, and contact while preserving trust on both sides
- **Capabilities:** search/filter architecture, comparison, saved items, marketplace states, moderation/trust UX
- **Deliverable:** marketplace web application
- **Primary interaction:** shortlist builder
  1. filter by outcome and constraints;
  2. compare three listings;
  3. inspect trade-offs and trust signals;
  4. save or prepare contact.
- **Required states:** no results, partially verified listing, unavailable item, saved, removed, report flow
- **Mobile adaptation:** compare tray becomes a sequential comparison
- **Privacy note:** demo saves locally and sends nothing

### 17. POCKET Shift — mobile field workflow/PWA

- **Context:** field teams/internal operations
- **Goal:** complete a task reliably with weak connectivity
- **Capabilities:** mobile web/PWA, offline states, sync strategy, camera/location permission UX, operational handoff
- **Deliverable:** mobile-first web application
- **Primary interaction:** site inspection
  1. choose assigned task;
  2. complete a checklist;
  3. simulate offline save;
  4. review queued sync and conflict resolution.
- **Required states:** offline, queued, syncing, conflict, permission denied, completed
- **Mobile adaptation:** this concept is mobile-first; desktop shows supervisor review
- **Privacy rule:** no real location, photo, or device permission is requested in the concept

## Second-wave concepts

### 18. BRIDGE Flow — automation and integration control room

- **Goal:** make a scheduled workflow observable and recoverable.
- **Primary interaction:** connect three systems, map fields, run a dry test, inspect a failed item, retry or escalate.
- **Capabilities:** APIs, webhooks, mapping, retries, audit logs, human approval.
- **Critical states:** credentials required but never collected in demo, quota exceeded, partial failure, duplicate prevention.

### 19. LENS AI — human-reviewed AI knowledge workflow

- **Goal:** search documents, inspect sources, draft a summary, and approve/reject the result.
- **Primary interaction:** evidence-backed answer with source inspection and reviewer corrections.
- **Capabilities:** retrieval, AI interface, evaluation, uncertainty, feedback, observability.
- **Critical states:** no evidence, conflicting sources, low confidence, provider error, sensitive-content boundary.
- **Trust rule:** no guarantee of accuracy and no uploaded documents in the public concept.

### 20. MEMBER Space — authenticated member portal

- **Goal:** help a member understand status, complete an action, and manage preferences.
- **Primary interaction:** application/status timeline with document checklist and notification preferences.
- **Capabilities:** account UX, permissions, status, forms, secure handoff.
- **Critical states:** signed out, pending, missing information, read-only, session expired, success.
- **Trust rule:** representative identities and records only.

### 21. MIGRATE — legacy system transition planner

- **Goal:** help a team inventory a system and plan a lower-risk migration.
- **Primary interaction:** dependency map, migration wave builder, risk/rollback checklist.
- **Capabilities:** architecture discovery, migrations, data validation, release planning, technical documentation.
- **Critical states:** unknown dependency, blocked access, incompatible format, rollback ready/not ready.

## Concept route template

Every route contains, in this order:

1. Unique hero with status and customer outcome
2. Problem/audience/constraint frame
3. Main interactive demonstration
4. Decision journey and rationale
5. Technical/capability layer
6. Mobile and accessibility decisions
7. Concept outcome statement
8. Matched package and three-path intake CTA
9. Related work and next project

The visual composition must differ when the product behavior differs. The semantic requirements remain consistent.

## Catalog integration

New records use the shared case-study and filter schemas.

Required taxonomy coverage:

| Concept | Goal | Deliverable | Context | Complexity |
| --- | --- | --- | --- | --- |
| ATLAS Ops | product, improve | dashboard/internal tool | startup, internal operations | product feature |
| ORBIT Learn | product, improve | web app | education | full product |
| FIELDWORK | leads, book | website, booking | local business | multi-page/feature |
| GATHER | book, product | event web app | events | product feature |
| COMMON Ground | leads, book | website, registration | nonprofit | multi-page/feature |
| SIGNAL Systems | leads, connect | B2B website, integration | B2B | multi-page/feature |
| LOOP Market | product, sell | marketplace | startup/commerce | full product |
| POCKET Shift | automate, product | PWA/internal tool | internal operations | product feature |
| BRIDGE Flow | automate, connect | integration | internal operations/B2B | full system |
| LENS AI | product, understand data | data/AI workflow | B2B/internal | product feature |
| MEMBER Space | product, improve | portal | organization/B2B | full product |
| MIGRATE | improve, repair | migration plan/tool | B2B/internal | full system |

If `understand-data` is added as a goal ID, update the central taxonomy and finder; do not create an isolated concept-only filter.

## Interaction quality gate

A concept is ready only when:

- the main demo has at least two meaningful inputs and a result;
- default, active, result, reset, empty/error, and reduced-motion states exist;
- the demo uses appropriate semantic controls;
- keyboard/touch/pointer paths are equivalent;
- one narrow mobile flow is intentionally redesigned;
- privacy behavior is visible beside the interaction;
- representative data is labeled;
- the page does not reuse another concept’s exact component structure with only copy/theme changes.

## Delivery batches

### Batch 1: prove missing product shapes

- ATLAS Ops
- FIELDWORK
- GATHER
- BRIDGE Flow

### Batch 2: broaden audiences and trust patterns

- ORBIT Learn
- COMMON Ground
- SIGNAL Systems
- POCKET Shift

### Batch 3: advanced systems

- LOOP Market
- LENS AI
- MEMBER Space
- MIGRATE

After each batch:

- update taxonomy validation;
- verify finder result diversity;
- inspect the portfolio index at all required widths;
- confirm page weight/media strategy;
- check that related projects do not form dead ends.

## Performance guardrails

- Portfolio index loads static posters; videos do not autoplay in every card.
- Detail-route media is lazy-loaded below the first screen.
- Avoid shipping all demo logic to every route; split by concept route.
- Reserve dimensions for media and interactive panels.
- Prefer CSS/system visuals or small assets for data/product concepts.
- Set an implementation-time page-weight budget and verify it before publishing; do not add large generated media without measuring its effect.

## Acceptance criteria

- The priority eight concepts are represented by complete, validated case-study records before route implementation is considered complete.
- Each adds at least one capability or interaction pattern not proven by the current nine.
- No concept is only an industry reskin.
- All new concepts are labeled as concepts in cards, page headers, metadata, and interaction disclosures.
- Finder and filters discover them by shared goal/deliverable/context/capability IDs.
- Each route has a distinct interactive centerpiece and matched intake path.
- Each route passes Hebrew/English, RTL/LTR, keyboard, reduced-motion, no-JavaScript, privacy, and required viewport checks.
- Cross-project links and customer canonical URLs use only the approved host.

## Out of scope

- Building all concepts in one release
- Fabricated customer brands, results, reviews, or production data
- Real payments, account creation, permissions, device sensors, or third-party API calls in public demos
- Heavy motion added solely to differentiate otherwise identical pages
- A claim that the concepts prove every production constraint without discovery
