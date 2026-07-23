# Feature Specification: Universal Portfolio Filter Taxonomy

## Summary

Replace the portfolio’s single business-group filter with a universal, intent-led filtering system. Visitors should be able to browse by goal first, then optionally refine by deliverable, business context, platform, or project complexity.

The filters and project finder must share taxonomy IDs and labels, but serve different behaviors:

- Finder: recommends a small set through a guided path.
- Filters: let visitors freely explore and combine criteria.

## Target user and primary job

- **Primary user:** a visitor who wants to scan all work and compare several relevant examples.
- **Job:** narrow a growing library without needing to know internal service categories.
- **Business goal:** make new concepts discoverable as the portfolio grows beyond nine projects.

## Filter model

### Primary dimension: goal

- `all`: All goals
- `launch`: Launch
- `improve`: Improve
- `leads`: Generate enquiries
- `sell`: Sell
- `book`: Booking/registration
- `automate`: Automate work
- `connect`: Connect systems/data
- `product`: Build a product/tool
- `repair`: Fix a problem

Only this dimension is visible by default.

### Secondary dimensions

#### Deliverable

- Landing page
- Marketing/full website
- Ecommerce/subscription
- Booking/registration
- Dashboard/internal tool
- Web app/SaaS
- Automation/integration
- Data/AI workflow
- Mobile web/PWA

#### Business context

- Local business
- Professional service
- Ecommerce/consumer brand
- Hospitality/events
- Startup/SaaS
- Education
- Nonprofit/community
- B2B/enterprise
- Internal operations

#### Platform

- Wix
- WordPress
- Shopify
- Custom web stack
- Existing API/system
- Platform-agnostic concept

Platform values are descriptive, not certification claims.

#### Complexity

- Focused improvement
- Single-page build
- Multi-page website
- Product feature
- Full product/system

Complexity is a scope signal, not a duration or price estimate.

## Catalog schema extension

Extend each portfolio/concept record:

```ts
type PortfolioTaxonomy = {
  goals: string[];
  deliverables: string[];
  contexts: string[];
  platforms: string[];
  complexity: string[];
  capabilities: string[];
  conceptStatus: "concept" | "client";
};
```

Validation rules:

- At least one goal, deliverable, context, complexity, and capability.
- No deprecated/unknown IDs.
- `conceptStatus: "client"` requires explicit evidence and approval; default is `concept`.
- A filter label is localized centrally, not on each project.
- Every concept appears in at least one goal result.

## URL contract

Use repeated or comma-safe allowlisted query parameters:

`/portfolio?goal=automate&deliverable=internal-tool&context=b2b`

Rules:

- Primary goal is single-select.
- Secondary dimensions are multi-select within their own category.
- Values are stable lowercase kebab-case IDs.
- Unknown values are ignored and removed on the next state update.
- `all` is represented by absence of the parameter.
- Filter order in the URL is deterministic.
- Filtered URLs are copyable with the canonical host.

## Interaction and hierarchy

1. Goal selector is always visible.
2. “More filters” disclosure reveals secondary dimensions.
3. Active filter summary shows removable chips and result count.
4. Results update after selection without moving focus.
5. “Clear all” appears only when a filter is active.
6. If no results:
   - explain which combination produced no match;
   - offer removal of the narrowest filter;
   - keep a direct link to the intake because the capability may still be possible.

## Component hierarchy

- `PortfolioFilterBar`
  - `GoalFilter`
  - `MoreFiltersDisclosure`
    - `FilterGroup`
    - `FilterOption`
  - `ActiveFilterSummary`
  - `ResultCount`
  - `ClearFilters`
- `PortfolioResults`
  - `PortfolioCard`
  - `NoResults`

## Card requirements

Each result card must expose:

- Project title and concept/client label
- Customer goal
- Deliverable type
- One-line outcome
- Main interaction
- Relevant capability chips (maximum three visible)
- Direct project link

Do not add every taxonomy term to the card. Details belong on the project page or in accessible metadata.

## Required states

- No filters
- One primary goal selected
- Multiple secondary filters
- Zero results
- Invalid deep link
- Filters cleared
- Browser Back/Forward
- Result set changed
- JavaScript unavailable: render all projects grouped by goal with direct links

## Accessibility

- Goal selector may use tabs only when it controls one project panel; otherwise use a labeled group of toggle buttons.
- Multi-select filters use checkboxes.
- Result count is announced politely after committed changes.
- Active chips have explicit remove labels, for example “Remove platform: Shopify.”
- Do not move focus when results update.
- The empty state heading is focusable only if the visitor submits/applies filters; for instant filters, announce the count and keep focus on the control.

## Responsive behavior

- Desktop: goal row plus a compact filter popover/drawer.
- Mobile: goal selector remains readable; secondary filters open in an accessible dialog or inline disclosure.
- If a mobile dialog is used, it needs focus trapping, Escape/close behavior, a visible result preview, Apply, and Clear actions.
- Filter chips wrap; they do not cause horizontal overflow.
- The result count and active goal stay visible above cards.

## Privacy and analytics

- Filtering requires no submission and stores no personal data.
- Query parameters contain taxonomy IDs only.
- Optional events:
  - `portfolio_filter_changed`: dimension, value, selected, language
  - `portfolio_filter_cleared`: active_count
  - `portfolio_result_opened`: project_id, result_position, active_goal
- Do not record raw URLs or visitor-provided text.

## Acceptance criteria

- All taxonomy dimensions and labels exist in Hebrew and English.
- Every portfolio item passes schema validation.
- A visitor can filter by goal alone in one action.
- Secondary filters combine using AND between dimensions and OR within a dimension.
- URL state, visual state, and Back/Forward navigation stay synchronized.
- Result cards always expose concept/client status.
- Zero-result state retains a route to project intake and does not imply the work is impossible.
- Existing nine concepts remain discoverable with no filters.
- Shared links use only `https://fixsites.maple-group.info/`.
- Keyboard, RTL/LTR, reduced-motion, and required viewport checks pass.

## Out of scope

- Search indexing across long-form case-study text
- User accounts or saved filter sets
- Algorithmic personalization
- Pricing or duration filtering
- Hiding concepts based on inferred visitor identity
