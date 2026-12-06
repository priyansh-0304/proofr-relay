# Relay

Relay is a local-first founder outreach workspace for early-career builders exploring Indian startups. It turns a short candidate profile into a ranked founder list, explains the reason for each match, drafts a reviewable first note, and keeps a small outreach pipeline.

## Run it locally

Requirements: Node.js 20.19+ or 22.12+.

Do not double-click `index.html`; it loads JSX source that needs Vite to run.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build`; preview it with `npm run preview`.

## Try the flow

1. Choose **Quick tour** for direct links to the profile, a sourced founder, and a sample draft.
2. Edit the sample profile from the matching card or **Your profile**.
3. Search or filter the seven sourced founder records, including two early-stage YC companies.
4. Open a founder profile to read the company context, fit rationale and source.
5. Open **Contact research** to add or delete people, restore the original seven-person sample, inspect public email evidence, record a search trail, and export the evidence ledger as CSV.
6. Choose **Write a thoughtful note**, edit the subject and message, then save a draft or mark it sent in the demo.
7. Visit **Outreach** to update a contact's status, add context, and record a next step.

The default profile is based on the candidate's resume; email and phone are not included. The selected page, profile edits, theme, contact research (including people you add), and outreach state are stored in that browser's `localStorage`. **Mark sent** only updates local demo state; Relay does not send email. The research sample has two publicly listed professional addresses. “Published” does not mean deliverability-tested. No addresses are inferred, and there are no API keys or paid APIs.

## Product decisions

- The founder data is deliberately small and linked to public primary sources wherever possible. The separate contact research ledger tracks status, source, date checked, verification limits, and search notes per person.
- Contact research distinguishes “published publicly” from provider-verified, inferred, catch-all, invalid, no result, and not researched. An address is never marked verified just because its domain exists.
- Match scores are a transparent keyword heuristic against the candidate's saved profile. They are directional and are not evidence of a personal relationship or hiring intent.
- The email is a deterministic draft template with one researched company angle. It is editable and avoids inventing a shared connection.
- Email discovery is a manually researched, evidence-first sample in [the methodology](docs/METHODOLOGY.md). It does not call an email finder or deliverability verifier.

## Project layout

```text
src/                      React app and styles
data/founders.js          Small sourced founder dataset + editable candidate profile
data/contactResearch.js   Seed evidence ledger for the email-research sample
docs/METHODOLOGY.md       Assignment methodology and trade-offs
```

