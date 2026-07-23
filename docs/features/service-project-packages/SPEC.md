# Feature Specification: Service and Project Packages

## Summary

Define recognizable engagement packages that turn broad technical capability into concrete starting points. Packages explain the problem they address, what is delivered, what discovery is required, and what is outside the standard boundary.

Packages are not fixed-price promises for unknown work. They are reusable scope shapes that support a transparent discovery conversation.

## Target user and primary job

- **Primary user:** a visitor who recognizes their goal but needs to understand what hiring Michael would look like.
- **Job:** compare common engagement shapes and choose a credible starting point.
- **Business goal:** qualify enquiries, prevent scope ambiguity, and support work beyond the current focused Wix offer.

## Placement

- Primary route: `/services` or `/capabilities#packages`.
- Contextual links from capability cards, finder results, case studies, and intake results.
- Each package links to `/start?package=<id>&path=<path>`.

## Package catalog

### 1. UX and technical diagnostic

- **For:** an existing site, app, flow, or integration with unclear problems.
- **Outcome:** prioritized evidence, recommended scope, and next action.
- **Typical deliverables:** public-flow review, reproducible findings, mobile/desktop checks, technical constraints, written recommendation.
- **Boundary:** no production changes; private-system review requires separately approved access.
- **Path:** `existing`.

### 2. Focused repair sprint

- **For:** a reproducible bug, broken route, form, mobile issue, content inconsistency, or small integration failure.
- **Outcome:** one approved problem corrected and verified.
- **Typical deliverables:** reproduction, implementation, focused tests, before/after evidence, handoff notes.
- **Boundary:** no unrelated redesign, migration, or architecture modernization.
- **Path:** `existing`.

### 3. Landing page or conversion-flow build

- **For:** a new campaign, service, launch, lead flow, booking flow, or existing page redesign.
- **Outcome:** a responsive, accessible decision journey with one primary conversion.
- **Typical deliverables:** content structure, visual system, implementation, responsive QA, analytics handoff where authorized.
- **Boundary:** brand strategy, large content production, paid media, and complex backend work are separate.
- **Path:** `new`.

### 4. Website redesign or rebuild

- **For:** a multi-page site whose structure, content, design system, or platform no longer supports the business.
- **Outcome:** a maintainable bilingual website with clear navigation and conversion paths.
- **Typical deliverables:** information architecture, page templates, design system, implementation, migration plan, responsive/accessibility QA.
- **Boundary:** final scope depends on page inventory, content ownership, integrations, SEO migration, and platform access.
- **Path:** `new`.

### 5. Ecommerce or subscription experience

- **For:** product discovery, configuration, checkout, subscription, or account journeys.
- **Outcome:** clearer buying decisions and dependable commerce handoffs.
- **Typical deliverables:** catalog taxonomy, product journey, cart/checkout integration, account states, mobile QA.
- **Boundary:** payment-provider approval, tax, fulfillment, inventory, regulated products, and legal policy remain customer/qualified-specialist responsibilities unless explicitly scoped.
- **Path:** `product`.

### 6. Product feature or web application

- **For:** SaaS features, portals, dashboards, marketplaces, booking products, or authenticated workflows.
- **Outcome:** a production-ready feature or defined product increment.
- **Typical deliverables:** requirements, UX flow, frontend/backend implementation, data model, permissions, tests, deployment/handoff.
- **Boundary:** feasibility, architecture, identity, data sensitivity, and operational ownership require discovery.
- **Path:** `product`.

### 7. Automation or integration

- **For:** repetitive work, duplicate entry, disconnected tools, scheduled reports, notifications, approvals, or data synchronization.
- **Outcome:** a monitored workflow with clear human ownership and failure handling.
- **Typical deliverables:** process map, integration design, implementation, retries/errors, auditability, runbook.
- **Boundary:** third-party APIs, quotas, terms, credentials, and production data access must be validated.
- **Path:** `product`.

### 8. Data or AI workflow

- **For:** search, extraction, classification, summarization, assistants, reporting, or human-in-the-loop operational support.
- **Outcome:** an evaluated workflow with known limits and review points.
- **Typical deliverables:** data/context model, prototype, evaluation set, guardrails, interface, observability, cost/latency notes.
- **Boundary:** no claim of perfect accuracy; sensitive or regulated decisions require specialist review and explicit controls.
- **Path:** `product`.

### 9. Ongoing product support

- **For:** an already operating site or product needing planned improvements and dependable maintenance.
- **Outcome:** an agreed queue, release rhythm, and transparent status.
- **Typical deliverables:** backlog review, scoped changes, regression checks, release notes, periodic health review.
- **Boundary:** incident response times, availability, channels, included hours, and production authority must be contractual.
- **Path:** `existing`.

## Package record schema

```ts
type PackageRecord = {
  id: string;
  label: { he: string; en: string };
  audience: { he: string; en: string };
  outcome: { he: string; en: string };
  includes: Array<{ he: string; en: string }>;
  excludes: Array<{ he: string; en: string }>;
  discoveryNeeds: Array<{ he: string; en: string }>;
  proofProjectIds: string[];
  capabilityIds: string[];
  path: "existing" | "new" | "product";
  estimateMode: "fixed-after-review" | "milestone-after-discovery" | "retainer-after-agreement";
  riskFlags: string[];
};
```

Do not add a price or duration field unless it is backed by an approved commercial rule for that specific package.

## Package page/card anatomy

1. Recognizable customer situation
2. Outcome
3. Included deliverables
4. Clear standard boundary
5. What is needed to scope it
6. Relevant work/capability proof
7. Estimate model, without false precision
8. Primary action: “Prepare a brief for this package”

## Comparison behavior

- Allow comparison of at most three packages.
- Compare outcome, suited-for, typical deliverables, discovery needs, and scope model.
- Do not compare with checkmarks alone; every row needs text.
- If two packages commonly sequence together, explain the relationship (for example, diagnostic before rebuild).
- Highlight one “best fit” only when it derives from the visitor’s finder choices; do not hard-code a universal “recommended” package.

## Required states

- Browse all packages
- Filtered/recommended packages
- Expanded scope details
- Compare two or three
- Maximum comparison reached
- No direct proof example
- Invalid package deep link
- JavaScript unavailable: all packages remain readable with direct intake links

## Accessibility and responsive behavior

- Package sections use semantic headings and lists.
- Comparison uses a real table on desktop with row headers.
- Mobile comparison becomes repeated labeled sections without losing row meaning.
- Expand/collapse uses native details or a properly labeled disclosure button.
- Focus and active/recommended states are not color-only.
- Long Hebrew and English inclusions wrap without clipped controls.

## Privacy and trust

- Browsing/comparing sends no data.
- Scope boundaries appear before the CTA, not in hidden fine print.
- Explain that credentials and private customer information are not needed for the initial brief.
- Customer-facing examples must remain labeled as concepts unless verified otherwise.

## Acceptance criteria

- All nine packages have complete Hebrew and English records.
- Each package declares includes, excludes, discovery needs, estimate mode, and intake path.
- No package claims an unreviewed fixed price or delivery time.
- The finder can recommend packages using shared goal/capability IDs.
- Visitors can compare up to three packages with fully labeled rows.
- Every package links to the correct three-path intake with allowlisted parameters.
- Keyboard, RTL/LTR, responsive comparison, and no-JavaScript behavior pass.

## Out of scope

- Checkout or online purchase of software services
- Automated project quotation
- Contract generation
- Guaranteed response/SLA claims
- Customer account or proposal portal
