// Public-source research captured for the assignment demo on 2026-12-06.
// “Published” means the address appeared in a public source; it does not mean
// SMTP deliverability was checked.
export const initialContactResearch = {
  atlan: {
    status: 'published',
    email: 'p@atlan.com',
    sourceTitle: 'Prukalpa Sankar — personal website',
    sourceUrl: 'https://prukalpa.com/',
    sourceType: 'Founder-authored site',
    sourceConfidence: 'High — first-party site directly prints the address',
    checkedAt: '2026-12-06',
    researchTrail: 'Checked the founder’s own website. The page identifies her as Atlan co-founder and displays this professional address in its Connect section.',
    verification: 'Publicly published; deliverability not checked.'
  },
  pixxel: {
    status: 'published',
    email: 'awais@pixxel.co.in',
    sourceTitle: 'IN-SPACe — Pixxel company profile, p. 68',
    sourceUrl: 'https://www.inspace.gov.in/sys_attachment.do?sys_id=48f6bc5087f8de50d66165350cbb353e&sysparm_viewer_id=792313e387e1b550de76a8660cbb357e&sysparm_viewer_table=kb_knowledge#page=68',
    sourceType: 'Government space-sector profile',
    sourceConfidence: 'High — official profile directly prints the address',
    checkedAt: '2026-12-06',
    researchTrail: 'Found an IN-SPACe profile naming Awais Ahmed in key management and printing this company-domain address. His company role is also linked from the founder’s personal site.',
    verification: 'Publicly published; deliverability not checked.'
  },
  sarvam: {
    status: 'not-found', email: '', sourceTitle: '', sourceUrl: '', sourceType: '', sourceConfidence: 'Low coverage — targeted web search only', checkedAt: '2026-12-06',
    researchTrail: 'Targeted public web searches for the founder’s professional email and Sarvam domain did not surface a published address. No address pattern was guessed.',
    verification: 'No public email located in this limited search.'
  },
  rowboat: {
    status: 'not-found', email: '', sourceTitle: '', sourceUrl: '', sourceType: '', sourceConfidence: 'Low coverage — targeted web search only', checkedAt: '2026-12-06',
    researchTrail: 'Targeted public web search for the founder’s email and YC company listing did not surface a published address. No address pattern was guessed.',
    verification: 'No public email located in this limited search.'
  }
};

export const researchStatuses = [
  ['not-researched', 'Not researched'],
  ['not-found', 'No public email found'],
  ['published', 'Published publicly'],
  ['inferred', 'Inferred · unverified'],
  ['verified', 'Verified by provider'],
  ['catch-all', 'Catch-all · uncertain'],
  ['invalid', 'Invalid']
];
