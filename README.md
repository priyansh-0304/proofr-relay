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
5. Choose **Write a thoughtful note**, edit the subject and message, then save a draft or mark it sent in the demo.
6. Visit **Outreach** to update a contact's status, add context, and record a next step.

The default profile is based on the candidate's resume; email and phone are not included. Profile edits, theme, and outreach state are stored in that browser's `localStorage`. **Mark sent** only updates local demo state; Relay does not send email. The sample contains no founder email addresses. There are no API keys or paid APIs.

## Product decisions

- The data is deliberately small and linked to public primary sources wherever possible. Each founder record carries a source URL.
- Match scores are a transparent keyword heuristic against the candidate's saved profile. They are directional and are not evidence of a personal relationship or hiring intent.
- The email is a deterministic draft template with one researched company angle. It is editable and avoids inventing a shared connection.
- Email discovery and verification are described as a future, opt-in workflow in [the methodology](docs/METHODOLOGY.md); this demo does not collect or infer personal addresses.

## Project layout

```text
src/                 React app and styles
data/founders.js     Small sourced founder dataset + editable candidate profile
docs/METHODOLOGY.md  Assignment methodology and trade-offs
```

