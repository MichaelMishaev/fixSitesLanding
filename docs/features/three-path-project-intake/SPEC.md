# Feature Specification: Three-Path Project Intake

## Summary

Replace one generic contact action with a short, privacy-conscious intake that branches into:

1. Existing website or system
2. New website or digital presence
3. Product, tool, automation, integration, data, or AI project

The intake produces an editable summary and only sends information after explicit confirmation through WhatsApp or email.

## Target user and primary job

- **Primary user:** a visitor ready to describe a project without committing to a sales call.
- **Job:** provide enough context for a useful first response through the shortest relevant path.
- **Business goal:** collect better-scoped enquiries while reducing sensitive or unnecessary data.

## Route and URL contract

- Primary route: `/start`
- Optional allowlisted prefill:
  - `path=existing|new|product`
  - `goal=<goal-id>`
  - `type=<deliverable-id>`
  - `capability=<capability-id>`
  - `package=<package-id>`
  - `project=<portfolio-project-id>`
- Unknown values are ignored.
- Query parameters never contain contact information or free text.

## Common first screen

Question: “What are we starting with?”

- I have an existing website or system
- I need a new website
- I need a product, tool, automation, or integration

Before selection, state:

- the brief is prepared locally;
- nothing is sent automatically;
- do not include passwords, API keys, payment data, or private customer information;
- feasibility and scope are confirmed after review.

## Path A: existing website or system

Maximum required questions:

1. Public URL, optional when the system is not publicly accessible
2. What needs attention?
   - Broken behavior
   - Mobile/UX/accessibility
   - Content/localization
   - Performance
   - Integration
   - Redesign/rebuild
   - Not sure
3. What should happen instead? Short text
4. Current platform, optional/not sure

Privacy note near URL: only public pages are reviewed initially; no password is needed.

## Path B: new website

Maximum required questions:

1. Primary goal
2. Project type
3. Existing materials:
   - Brand/content ready
   - Some material exists
   - Need help defining it
4. Desired next milestone, short text

Do not ask the visitor to upload brand files in the first implementation.

## Path C: product/tool/automation

Maximum required questions:

1. Desired outcome:
   - Build product/feature
   - Automate workflow
   - Connect systems
   - Dashboard/internal tool
   - Data/AI workflow
   - Diagnose technical problem
2. Who uses it? Team/customer/both/not sure
3. Systems involved, optional short text with a warning not to enter credentials
4. What would a successful first milestone do? Short text

If a regulated or sensitive domain is selected or mentioned, do not infer compliance. Include a manual discovery requirement in the summary.

## Contact step

After the project questions:

- Preferred response channel: WhatsApp or email
- Name: optional
- Email/phone is not collected by an on-site form if the handoff opens the visitor’s email/WhatsApp client.

Recommended first implementation: generate a local editable brief and use explicit handoff links.

### WhatsApp handoff

- Show the exact message before opening WhatsApp.
- Explain that WhatsApp receives the content only after activation.
- Use a configured business number and `wa.me`.
- The generated message must link to the canonical customer URL if it includes a site reference.

### Email handoff

- Show subject and body preview.
- Use `mailto:` only after explicit activation.
- Provide a Copy brief alternative if the client cannot open.

## Summary format

The generated brief is localized and concise:

```text
Project path:
Primary goal:
Project/deliverable type:
Current situation:
Desired first outcome:
Public link (if supplied):
Platform/systems (no credentials):
Reference portfolio project/package:
```

Preserve line breaks and strip control characters. Limit free-text fields to a reasonable visible length, for example 500 characters each.

## Validation

- Public URL accepts `http` or `https` only.
- Reject `javascript:`, `data:`, local file paths, embedded credentials, and control characters.
- Email handoff content is URL encoded.
- Query parameters are allowlisted and normalized.
- Free text is never rendered as HTML.
- Warn on strings that resemble secrets, but do not transmit them for classification.
- Preserve answers after validation errors.

## Component hierarchy

- `ProjectIntakePage`
  - `IntakeTrustHeader`
  - `PathSelector`
  - `IntakeProgress`
  - `ExistingProjectFields` or `NewProjectFields` or `ProductProjectFields`
  - `InlineValidation`
  - `BriefPreview`
  - `BriefEditAction`
  - `HandoffSelector`
  - `HandoffConsent`
  - `WhatsAppAction`
  - `EmailAction`
  - `CopyBriefAction`
  - `SubmissionStatus`

## Interaction behavior

- One short step at a time on mobile; grouped steps may appear on desktop.
- Back preserves data.
- Changing paths prompts only if incompatible typed answers would be cleared.
- Result summary is editable before handoff.
- The final action names the third party: “Open WhatsApp with this brief” or “Open email with this brief.”
- Never auto-open a third-party app after completing a field.
- If a popup/handoff fails, keep the brief and offer Copy.

## Required states

- No path
- Active path/step
- Prefilled from finder/package/project
- Valid and invalid field
- Secret-like content warning
- Summary preview
- Edit summary
- Handoff consent not yet given
- WhatsApp/email opened
- Popup blocked/handoff failed
- Copy success/failure
- Restart/cancel
- No JavaScript: provide direct contact details and a safe plain-text checklist

## Accessibility

- Progress is an ordered list, not only a visual bar.
- Each step has a heading and fieldset/legend where appropriate.
- Labels remain visible; placeholders are examples only.
- Errors are linked to fields and summarized on attempted continuation.
- Focus moves to the first error or next step heading.
- Character limits are visible and programmatically associated.
- Third-party handoff and new-window behavior are announced in the action label.
- Status messages do not steal focus.

## Responsive behavior

- Mobile keeps one primary Continue/Send action reachable without obscuring fields.
- Keyboard and virtual keyboard do not hide errors or the current action.
- Summary rows wrap long URLs safely.
- Desktop may show the evolving brief in a sticky side panel; mobile shows it as a dedicated review step.

## Privacy and retention

- Default implementation is client-side only.
- Do not store drafts in a database.
- `sessionStorage` may preserve a draft within one tab only after clear disclosure; do not use persistent storage by default.
- No analytics event contains URLs, free text, message bodies, names, email addresses, phone numbers, or third-party system names.
- Clear draft after explicit “Start over”; opening a handoff does not silently erase it.
- Never request credentials or secret material.

## Analytics events

- `intake_path_selected`: path, source, language
- `intake_step_completed`: path, step_id
- `intake_summary_viewed`: path
- `intake_handoff_selected`: path, channel
- `intake_copy_used`: path

## Acceptance criteria

- All three paths exist in Hebrew and English.
- Each path requires no more than four project questions before review.
- Finder, filter, capability, package, and project context can safely prefill the intake.
- Visitor sees and can edit the complete brief before handoff.
- No data is sent automatically.
- Third-party handoff is explicit and has a Copy fallback.
- URLs and free text are validated and safely encoded.
- Secret/privacy warnings appear before relevant fields.
- Canonical customer URL is the only site URL in generated messages.
- Keyboard, RTL/LTR, validation, no-JavaScript, and required viewport checks pass.

## Out of scope

- Server-side lead database
- File uploads
- Credential collection
- Automatic project quotation or scheduling
- User accounts
- Automated analysis of submitted URLs
