# Methodology

## Approach

I read the assignment as a request for a complete, reviewable outreach loop rather than a bulk mailer: capture a candidate's background, help them choose relevant founders, show the basis for relevance, draft a personal note they control, and keep track of the next step. Mapped's public product flow presents these stages in that order: background, ranked people, profile context, email review, then tracking. Relay keeps that sequence but adapts the people directory to Indian startup founders.

I built Relay as a local-first React app. The editable starter profile is based on my resume: education, technical skills, and project themes are included, while my email address and phone number are left out. A quick tour links directly to profile editing, a sourced founder profile, and an example draft. The founder drawer separates company facts from the relevance rationale and links to its source. The email composer is editable; saving and “Mark sent” update a local outreach list only. Contacts can move through Draft, Sent, Replied, Conversation booked, and Closed, with editable notes and next steps. The application never connects to a mailbox and has no real founder emails.

The brief was intentionally minimal, so I chose to optimize for trust and a demonstrable end-to-end flow. The first sample is small enough to inspect record by record. I used a deterministic keyword overlap score rather than a hosted language model: the input and output are explainable, cheap, and easy to change. All profile and pipeline state is stored in browser `localStorage` for this prototype.

## Data sourcing

The sample has **7 startups and 7 founder profiles**. I chose a cross-section of Indian technology companies where a public company or institutional page names a founder and gives enough business context to make a grounded opening relevant to a candidate interested in engineering, AI, product, consumer technology, or infrastructure. To avoid a sample dominated by household names, I replaced two mature-company examples with Rowboat Labs (YC Summer 2024) and Cardboard (YC Winter 2026). This is still a product demo sample, not a claim that every company is early stage or currently hiring. I prioritized first-party company or accelerator profiles and did not copy contact details.

| Company | Public founder source | Why included |
| --- | --- | --- |
| Sarvam AI | [Sarvam — About us](https://www.sarvam.ai/about-us) | Indian-language AI and developer tools |
| Atlan | [Atlan — Prukalpa Sankar profile](https://atlan.com/context-and-chaos/experts/prukalpa-sankar/) | Data infrastructure and AI context |
| Pixxel | [Pixxel — Team](https://www.pixxel.space/team) | Space, satellite data and engineering |
| Rowboat Labs | [Y Combinator — Rowboat Labs](https://www.ycombinator.com/companies/rowboat-labs) | Early-stage open-source AI coworker; YC Summer 2024 |
| Cardboard | [Y Combinator — Cardboard](https://www.ycombinator.com/companies/cardboard) | Early-stage AI creative software; YC Winter 2026 |
| Ather Energy | [IIT Madras Research Park — Ather](https://respark.iitm.ac.in/Ather-Energy) | Connected mobility and hardware/software |
| Zepto | [Zepto — Governance](https://investors.zepto.com/governance/) | Consumer commerce and real-time operations |

In a production database I would maintain provenance per field, capture the page URL and retrieval date, periodically re-check role/company status, and remove or correct records when a source changes. I would source companies from official accelerator portfolios, company websites, public filings, and ecosystem directories whose terms permit reuse. I would manually sample-check each record and filter by a candidate's stated sector and work preferences rather than labeling companies “good” based on funding alone.

## Email-finding method

Relay now includes a small manual discovery pilot rather than pretending to have provider access. In targeted public web searches on **2026-12-06**, I found two published professional addresses among four founders searched: **Prukalpa Sankar** lists `p@atlan.com` on [her personal site](https://prukalpa.com/), which also identifies her as Atlan co-founder; [IN-SPACe's Pixxel profile](https://www.inspace.gov.in/sys_attachment.do?sys_id=48f6bc5087f8de50d66165350cbb353e&sysparm_viewer_id=792313e387e1b550de76a8660cbb357e&sysparm_viewer_table=kb_knowledge#page=68) names Awais Ahmed and lists `awais@pixxel.co.in` under key management. The same targeted searches did not surface published emails for Pratyush Kumar (Sarvam AI) or Arjun Maheswaran (Rowboat Labs); these are recorded as no result, not as proof that no address exists. The other three founders in the directory are marked not researched.

That **2/4** observation is an exploratory result from a small, non-systematic search, not an estimate of email-finder success or address deliverability. Neither address was SMTP-tested or checked with a verification provider. Relay labels them **Published publicly**, never **Verified**. The app records evidence URL, source type, source confidence, date checked, finding, and limitations per person, and exports these fields alongside the address. People can add or remove entries; **Reset** restores the original seven-person sample and its seed research. I did not use a guessed company pattern or copy addresses from contact-data brokers.

A larger, measured study would use the same distinction and record elapsed research time, search/provider used, credits consumed, results per attempt, and verification outcome for every founder. A real workflow would:

1. Check the founder's company bio, press contact, or a public founder-authored page for an explicitly published professional contact channel.
2. If none is published, use a reputable business email finder by founder name and company domain. Store the provider, retrieval time, match confidence, and source separately from the public profile, and label the result **Inferred** until verification.
3. Verify the candidate address with a provider immediately before it becomes eligible to send. Discard invalid results, treat catch-all/unknown results as unverified, and never silently turn an inferred pattern into a “verified” status. Keep provider and timestamp visible.
4. Require the user to inspect the address and note, then use an opt-in mailbox integration with sensible send limits, bounce handling, and suppression/stop controls. Keep an unsubscribe/contact preference and deletion path.

For a benchmark, Hunter's current Starter plan includes 2,000 credits/month at **US$49 month to month**, or US$34/month equivalent with annual billing (US$408 paid upfront). Email Finder uses one credit per address found and includes verification; no credit is used if it finds no result. Allocating the subscription cost evenly, 1,000 successful results are about **US$24.50** at the month-to-month rate or **US$17** at the annual rate. Those are quota-allocation estimates, not the checkout cost of a one-off batch: the month-to-month cash outlay is US$49, while annual billing requires US$408 upfront. Actual yield depends on how many named founders have a result; plans and prices can change. See [Hunter pricing](https://hunter.io/pricing/) and [Hunter's credit rules](https://help.hunter.io/en/articles/15921145-faqs-about-finding-emails-in-hunter).

I would initially avoid an extra verifier if the finder provides current verification. If a second independent verifier were required, I would price that separately and compare results on a small consented/public sample before choosing. I would not claim a cost per 1,000 verified contacts without measuring the provider's success rate on the actual target population.

## Matching and personalisation

The prototype uses a transparent heuristic: each founder has a small list of company themes (for example, AI, developer tools, consumer, software, or hardware). The app checks those terms against the candidate's saved skills, interests, goal, study/work context, and description, then assigns 45 points plus 11 for each matching theme, capped at 99. It ranks the sample by that score. The profile drawer explains fit in plain language. The static fit tags and written rationale are editorial sample content, not a claim that the founder shares the candidate's background.

The first email draft includes the candidate's editable profile, a public company fact, and an ask for a short conversation. It avoids pretending to know the founder, inventing a mutual contact, asserting that the company is hiring, or claiming a shared school or hometown. A production version should attach source snippets and confidence to every generated factual sentence, let the user remove claims, and use a model only to phrase retrieved facts. User review stays mandatory.

## Tools and AI used

- React and Vite provide a small, key-free local web app.
- Browser `localStorage` persists profile, drafts, and demo status on one device.
- No generative AI API is called at runtime. Ranking and draft generation are deterministic, so users can inspect why a result appears and avoid unsupported AI claims.
- Public web research was used to find first-party company/founder pages for the sample and to check current Hunter pricing mechanics.

## Tech stack and architecture

The app is a Vite-served React single-page application. `data/founders.js` contains the reviewed sample records, profile defaults, source links, and matching themes. `src/App.jsx` owns navigation, profile edits, ranking, drawers, message drafts, and pipeline state. `src/styles.css` contains responsive layout, focus states, and reduced-motion handling. `localStorage` is the only persistence layer.

This is suitable for a no-key assignment demo and can be hosted as a static site. A real multi-user product would add authentication, a relational database for profiles/companies/outreach, a source/provenance ingestion pipeline, a queue for refresh and verification jobs, encrypted mailbox OAuth tokens, and an audited sending service with per-user quotas. Secret-bearing integrations must live server-side; never in a client bundle or repository.

## Costs

The assignment demo costs **US$0** to run locally after installing dependencies. It uses no paid model, paid database, mail provider, or API. A static host can serve the built files on its free tier, subject to that host's current limits. The custom domain, if desired, is a separate variable cost.

For contact research, the quota-allocation estimate is **US$24.50 per 1,000 successful finder results** on Hunter Starter's US$49 month-to-month plan, or US$17 at the annual-billing rate of US$34/month. The actual month-to-month minimum cash outlay is US$49; annual billing is US$408 upfront. The free allowance can cover a tiny experiment but not a repeatable 1,000-contact run. This excludes manual research time, email sending infrastructure, and taxes. Re-check pricing at purchase time.

At scale, costs would be driven less by draft generation than by maintaining current, permission-respecting company data, email discovery/verification, deliverability, customer support, and compliance. I would monitor cost per verified reachable founder and cost per meaningful reply, not just raw records or sends. For this prototype there is no inference cost because no model runs.

## Limitations and trade-offs

- Seven manually reviewed records demonstrate the flow but do not create meaningful market coverage.
- The sample spans established firms as well as younger companies; it is not a curated list of currently hiring startups.
- Fit is keyword overlap. It does not understand skill depth, role requirements, availability, or nuanced company culture. The displayed score is a navigation aid, not a probability of response.
- Company descriptions and fit rationales are short editorial summaries; the prototype does not store quote-level evidence or automatically refresh facts.
- The contact pilot searched four people manually. It found two publicly listed professional addresses and no result for two others, but did not measure research time, use a finder/verifier, or test deliverability. The remaining three founders have not been searched.
- No resume parser, live database search, provider-verified email, Gmail/Outlook integration, send scheduling, reply sync, or unsubscribe system is implemented.
- Outreach state is local to one browser and has no backup or multi-device sync.
- “Mark sent” is explicitly a demo status, not an email action.

I cut broad scraping, speculative email patterns, autonomous sending, and LLM-generated factual personalization. For this assignment, inspectability and honest boundaries matter more than a large but weakly sourced directory.

## Beyond the product (brownie points)

I would evolve Relay from a list of names into a career conversation workspace. A candidate could map what they want to learn, compare startup teams by product area and stage, prepare a concise “why this company” note, and track conversations and referrals without turning the experience into a spam sequence tool.

The next experiments would be: (1) interview 8–10 early-career builders about how they choose who to contact; (2) measure whether a sourced reason improves draft acceptance and reply quality over a blank template; (3) expand one sector's founder sample to 50 profiles with two-person source review; and (4) test email discovery on a small sample, logging verified yield, cost, bounce rate, and corrections. I would define success as useful conversations per thoughtful, reviewed outreach, with opt-out and complaint rates as guardrails.

For scale, I would use scheduled ingestion from sources that explicitly permit it, deduplication on company domains, a field-level provenance ledger, freshness checks, and a human correction queue. Personal data access would be minimized; source, confidence, last-verified timestamp, and deletion status would be visible to the user. Recommendations should avoid ranking people by sensitive personal attributes and should explain which candidate-provided preferences drove each match.
