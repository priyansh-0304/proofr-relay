import React, { useEffect, useMemo, useState } from 'react';
import { founders, starterProfile } from '../data/founders.js';
import { initialContactResearch, researchStatuses } from '../data/contactResearch.js';

const icons = {
  mark: <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 12h17a7 7 0 0 1 0 14H15"/><path d="m19 20-5 6 5 6"/><path d="M32 8v6"/></svg>,
  grid: <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,
  people: <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.1 2.7-5 6-5s6 1.9 6 5M16 5.5a3 3 0 0 1 0 5.8M18 15c2 .6 3 2.1 3 4"/></svg>,
  mail: <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>,
  research: <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 10.5h5m-2.5-2.5v5"/></svg>,
  user: <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 21c.4-4 2.8-6 7-6s6.6 2 7 6"/></svg>,
  search: <svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>,
  arrow: <svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>,
  close: <svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>,
  check: <svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg>,
  moon: <svg viewBox="0 0 24 24"><path d="M20.5 15.2A8.6 8.6 0 0 1 8.8 3.5 8.7 8.7 0 1 0 20.5 15.2Z"/></svg>,
  sun: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
};
const initials = (name) => name.split(' ').map(x => x[0]).slice(0, 2).join('');
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const legacyDemoName = 'Aarav Shah';
const loadProfile = () => {
  const saved = load('relay-profile', null);
  if (!saved || saved.name === legacyDemoName) return starterProfile;
  return { ...starterProfile, ...saved };
};
const loadTheme = () => {
  const themeVersion = localStorage.getItem('relay-theme-version');
  if (themeVersion !== '2') {
    localStorage.setItem('relay-theme-version', '2');
    localStorage.setItem('relay-theme', JSON.stringify('dark'));
    return 'dark';
  }
  return load('relay-theme', 'dark');
};
const rankForProfile = (founder, profile) => {
  const text = Object.values(profile).join(' ').toLowerCase();
  const hits = founder.matchTerms.filter(term => text.includes(term)).length;
  return Math.min(99, 45 + hits * 11);
};
const blankResearch = () => Object.fromEntries(founders.map(f => [f.id, { status: 'not-researched', email: '', sourceTitle: '', sourceUrl: '', sourceType: '', sourceConfidence: '', checkedAt: '', researchTrail: '', verification: '' }]));
const loadResearch = () => ({ ...blankResearch(), ...initialContactResearch, ...load('relay-contact-research', {}) });
const loadPage = () => {
  const saved = load('relay-page', 'discover');
  return ['discover', 'outreach', 'research', 'profile'].includes(saved) ? saved : 'discover';
};
const csvCell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;

export default function App() {
  const [profile, setProfile] = useState(loadProfile);
  const [outreach, setOutreach] = useState(() => load('relay-outreach', {}));
  const [contactResearch, setContactResearch] = useState(loadResearch);
  const [page, setPage] = useState(loadPage);
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('All sectors');
  const [person, setPerson] = useState(null);
  const [compose, setCompose] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [toast, setToast] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [theme, setTheme] = useState(loadTheme);

  useEffect(() => { localStorage.setItem('relay-page', JSON.stringify(page)); }, [page]);
  const researchPeople = useMemo(() => [
    ...founders.filter(f => !contactResearch[f.id]?.deleted).map(f => ({ ...f, ...(contactResearch[f.id] || {}) })),
    ...Object.entries(contactResearch)
      .filter(([, record]) => record.custom && !record.deleted)
      .map(([id, record]) => ({ ...record, id, initials: initials(record.name), color: '#547a68' }))
  ], [contactResearch]);

  const changeProfile = (next) => { setProfile(next); localStorage.setItem('relay-profile', JSON.stringify(next)); };
  const changeOutreach = (next) => { setOutreach(next); localStorage.setItem('relay-outreach', JSON.stringify(next)); };
  const updateOutreachEntry = (id, patch) => changeOutreach({ ...outreach, [id]: { ...outreach[id], ...patch } });
  const updateContactResearch = (id, patch) => {
    const next = { ...contactResearch, [id]: { ...contactResearch[id], ...patch } };
    setContactResearch(next);
    localStorage.setItem('relay-contact-research', JSON.stringify(next));
  };
  const addResearchContact = ({ name, company, role }) => {
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const next = { ...contactResearch, [id]: { custom: true, name: name.trim(), company: company.trim(), role: role.trim() || 'Founder', status: 'not-researched', email: '', sourceTitle: '', sourceUrl: '', sourceType: '', sourceConfidence: '', checkedAt: '', researchTrail: '', verification: '' } };
    setContactResearch(next);
    localStorage.setItem('relay-contact-research', JSON.stringify(next));
    notify(`Added ${name.trim()} to contact research`);
  };
  const deleteResearchContact = id => {
    const listedPerson = researchPeople.find(entry => entry.id === id);
    if (!listedPerson) return;
    setConfirmation({
      title: `Delete ${listedPerson.name}?`,
      message: 'This removes the person and their saved contact research from this page.',
      confirmLabel: 'Delete person',
      destructive: true,
      onConfirm: () => {
        const person = contactResearch[id];
        const next = { ...contactResearch };
        if (person?.custom) delete next[id];
        else next[id] = { ...person, deleted: true };
        setContactResearch(next);
        localStorage.setItem('relay-contact-research', JSON.stringify(next));
        notify(`Deleted ${listedPerson.name}`);
      }
    });
  };
  const resetResearch = () => {
    setConfirmation({
      title: 'Reset contact research?',
      message: 'This restores the original seven people, removes added people, and resets contact research edits on this page.',
      confirmLabel: 'Reset',
      destructive: true,
      onConfirm: () => {
        const next = { ...blankResearch(), ...initialContactResearch };
        setContactResearch(next);
        localStorage.setItem('relay-contact-research', JSON.stringify(next));
        notify('Restored the original seven people');
      }
    });
  };
  const exportResearch = () => {
    const headers = ['Founder', 'Company', 'Role', 'Status', 'Email', 'Source title', 'Source type', 'Source confidence', 'Source URL', 'Checked at', 'Verification note', 'Research trail'];
    const rows = researchPeople.map(f => {
      const r = contactResearch[f.id] || {};
      return [f.name, f.company, f.role, r.status, r.email, r.sourceTitle, r.sourceType, r.sourceConfidence, r.sourceUrl, r.checkedAt, r.verification, r.researchTrail].map(csvCell).join(',');
    });
    const blob = new Blob(['\ufeff', [headers.map(csvCell).join(','), ...rows].join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'relay-contact-research.csv'; link.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify('Evidence exported as CSV');
  };
  const filtered = useMemo(() => founders.map(f => ({...f, score: rankForProfile(f, profile)})).filter(f =>
    (sector === 'All sectors' || f.sector === sector) &&
    `${f.name} ${f.company} ${f.sector}`.toLowerCase().includes(query.toLowerCase())
  ).sort((a, b) => b.score - a.score), [query, sector]);
  const sectors = ['All sectors', ...new Set(founders.map(f => f.sector))];
  const tourFounder = { ...founders[0], score: rankForProfile(founders[0], profile) };
  const sentCount = Object.values(outreach).filter(x => x.status !== 'draft').length;
  const draftCount = Object.values(outreach).filter(x => x.status === 'draft').length;

  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2500); };
  const startDraft = (f) => {
    const existing = outreach[f.id]?.body;
    const body = existing || `Hi ${f.name.split(' ')[0]},\n\nI’m ${profile.name}, a ${profile.title.toLowerCase()} at ${profile.school}. I’m exploring ${profile.goal.toLowerCase()} roles and have been learning about ${f.company}'s work in ${f.sector.toLowerCase()}.\n\n${f.angle}\n\nWould you be open to a brief 15-minute conversation? I’d value your perspective on building products at ${f.company}.\n\nBest,\n${profile.name}`;
    setCompose({ founder: f, subject: `${f.company} × product engineering`, body });
  };
  const saveDraft = (status = 'draft') => {
    const next = { ...outreach, [compose.founder.id]: { ...outreach[compose.founder.id], status, body: compose.body, subject: compose.subject, updated: new Date().toISOString() } };
    changeOutreach(next); setCompose(null);
    notify(status === 'sent' ? 'Marked as sent in your local demo' : 'Draft saved');
  };
  const openDraft = (f) => { const o = outreach[f.id]; setCompose({ founder: f, subject: o?.subject || `${f.company} × product engineering`, body: o?.body || '' }); };

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('relay-theme', JSON.stringify(next));
  };

  return <div className="app-shell" data-theme={theme}>
    <aside className="sidebar">
      <div className="brand">{icons.mark}<span>relay<span className="brand-dot">.</span></span></div>
      <div className="workspace-label">YOUR WORKSPACE</div>
      <nav aria-label="Main navigation">
        <button className={`nav-item ${page === 'discover' ? 'active' : ''}`} onClick={() => setPage('discover')}>{icons.people}<span>Discover founders</span><b>07</b></button>
        <button className={`nav-item ${page === 'outreach' ? 'active' : ''}`} onClick={() => setPage('outreach')}>{icons.mail}<span>Outreach</span>{sentCount + draftCount > 0 && <b>{sentCount + draftCount}</b>}</button>
        <button className={`nav-item ${page === 'research' ? 'active' : ''}`} onClick={() => setPage('research')}>{icons.research}<span>Contact research</span><b>{researchPeople.filter(f => contactResearch[f.id]?.email).length}</b></button>
        <button className={`nav-item ${page === 'profile' ? 'active' : ''}`} onClick={() => setPage('profile')}>{icons.user}<span>Your profile</span></button>
      </nav>
      <div className="sidebar-bottom"><div className="privacy-note"><span className="privacy-dot"/>Your emails stay yours.<br/>Nothing sends without you.</div><button className="profile-mini" onClick={() => setPage('profile')}><span className="avatar tiny">{initials(profile.name)}</span><span><strong>{profile.name}</strong><small>{profile.goal}</small></span><span className="mini-menu">···</span></button></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> {page === 'discover' ? 'Discover' : page === 'outreach' ? 'Outreach' : page === 'research' ? 'Contact research' : 'Your profile'}</div><div className="topbar-right"><span className="sample-pill"><i/> SAMPLE DATABASE</span><button className="help-link" onClick={() => setShowTour(true)}>Quick tour</button><button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? icons.moon : icons.sun}<span>{theme === 'light' ? 'Dark' : 'Light'}</span></button></div></header>
      {page === 'discover' && <>
        <section className="page-intro">
          <div><p className="kicker">A GOOD CONVERSATION STARTS SOMEWHERE</p><h1>Find your people<br/><em>in the startup world.</em></h1><p className="intro-copy">A small, considered map of Indian startup founders — ranked by what you want to build.</p></div>
          <div className="intro-profile" onClick={() => setEditingProfile(true)} role="button" tabIndex="0" onKeyDown={e => e.key === 'Enter' && setEditingProfile(true)}><div className="profile-stamp">{initials(profile.name)}</div><div><span className="muted-label">MATCHING FOR</span><strong>{profile.goal}</strong><small>{profile.school} · Edit profile</small></div><span className="profile-edit">↗</span></div>
        </section>
        <section className="stat-strip"><div><strong>07</strong><span>founders in this sample</span></div><div><strong>07</strong><span>sectors to explore</span></div><div><strong>{sentCount.toString().padStart(2,'0')}</strong><span>conversations started</span></div><div className="sample-callout"><span className="spark">✳</span><span>Built around a real, cited sample.<br/><b>Every match shows its reasoning.</b></span></div></section>
        <section className="directory-section">
          <div className="section-heading"><div><h2>People worth knowing</h2><p>Matched to your interests and the work their companies do.</p></div></div>
          <div className="filter-row"><label className="search-box">{icons.search}<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search founders or companies" aria-label="Search founders"/></label><div className="sector-filter"><label htmlFor="sector">Sector</label><select id="sector" value={sector} onChange={e => setSector(e.target.value)}>{sectors.map(s => <option key={s}>{s}</option>)}</select></div><span className="result-count">{filtered.length} people</span></div>
          <div className="founder-list">{filtered.map((f, i) => {
            const outreachStatus = outreach[f.id]?.status;
            const sent = outreachStatus && outreachStatus !== 'draft'; const drafted = outreachStatus === 'draft';
            const statusLabel = {sent:'Sent',replied:'Replied',meeting:'Booked',closed:'Closed'}[outreachStatus] || 'Sent';
            return <article className="founder-row" key={f.id}>
              <div className="rank-num">{String(i + 1).padStart(2,'0')}</div><div className="founder-avatar" style={{'--avatar': f.color}}>{f.initials}</div>
              <button className="founder-main" onClick={() => setPerson(f)}><strong>{f.name}</strong><span>{f.role} <i>at</i> <b>{f.company}</b></span><small>{f.city} <span>·</span> {f.sector}</small></button>
              <div className="fit-column"><div className="fit-score"><span>{f.score}%</span><div className="score-track"><i style={{width:`${f.score}%`}}/></div><small>FIT</small></div><div className="fit-reason">{f.fit[0]} <span>+</span> {f.fit[1]}</div></div>
              <div className="row-action">{sent ? <button className="sent-chip" onClick={() => setPage('outreach')}>{icons.check} {statusLabel}</button> : drafted ? <button className="draft-chip" onClick={() => openDraft(f)}>Draft ready</button> : <button className="view-button" onClick={() => setPerson(f)}>View profile {icons.arrow}</button>}</div>
            </article>;
          })}{filtered.length === 0 && <div className="empty-state">No founders match that search. Try a different name or sector.</div>}</div>
          <p className="data-footnote">Company and founder facts link to public sources. Fit scores reflect your profile and company themes; they are directional, not a promise of a connection.</p>
        </section>
      </>}
      {page === 'outreach' && <OutreachPage outreach={outreach} onOpen={openDraft} onUpdate={updateOutreachEntry} onDiscover={() => setPage('discover')} />}
      {page === 'research' && <ContactResearchPage records={researchPeople} research={contactResearch} onUpdate={updateContactResearch} onAdd={addResearchContact} onDelete={deleteResearchContact} onReset={resetResearch} onExport={exportResearch} />}
      {page === 'profile' && <ProfilePage profile={profile} onSave={changeProfile} onNotify={notify} />}
      <footer className="app-footer"><span>Relay helps you start thoughtful conversations.</span><span>Local demo · No emails are sent</span></footer>
    </main>

    {person && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setPerson(null)}><section className="profile-drawer" role="dialog" aria-modal="true" aria-label={`${person.name} profile`}><button className="close-button" onClick={() => setPerson(null)} aria-label="Close">{icons.close}</button><div className="drawer-top"><div className="founder-avatar large" style={{'--avatar': person.color}}>{person.initials}</div><div><span className="drawer-role">{person.role}</span><h2>{person.name}</h2><p>{person.company} · {person.city}</p></div></div><div className="company-card"><span className="company-mark">{person.company[0]}</span><div><small>WHAT THEY'RE BUILDING</small><p>{person.description}</p></div></div><div className="drawer-block"><div className="block-heading"><h3>Why this could fit</h3><span>{person.score}% fit</span></div><p>{person.angle}</p><div className="tag-list">{person.fit.map(t => <span key={t}>{t}</span>)}</div></div><div className="drawer-block"><h3>Founder at a glance</h3><div className="fact-row"><span>Role</span><b>{person.role}</b></div><div className="fact-row"><span>Company</span><b>{person.company}</b></div><div className="fact-row"><span>Focus</span><b>{person.sector}</b></div><div className="fact-row"><span>Stage</span><b>{person.stage}</b></div><a className="source-link" href={person.source} target="_blank" rel="noreferrer">{person.sourceLabel} <span>↗</span></a></div><div className="drawer-bottom"><button className="primary-button" onClick={() => { startDraft(person); setPerson(null); }}>Write a thoughtful note {icons.arrow}</button><p>{contactResearch[person.id]?.email ? `Published: ${contactResearch[person.id].email} · deliverability not checked` : contactResearch[person.id]?.status === 'not-found' ? 'No public email surfaced in the limited search.' : 'No address recorded yet.'}</p><button className="research-inline" onClick={() => { setPerson(null); setPage('research'); }}>Review contact evidence</button></div></section></div>}
    {compose && <div className="overlay compose-overlay" onMouseDown={e => e.target === e.currentTarget && setCompose(null)}><section className="compose-modal" role="dialog" aria-modal="true" aria-label="Review your email"><div className="compose-header"><div><span className="drawer-role">YOUR FIRST NOTE</span><h2>Make it sound like you.</h2><p>Review every detail before it leaves your drafts.</p></div><button className="close-button" onClick={() => setCompose(null)} aria-label="Close">{icons.close}</button></div><div className="compose-to"><span>TO</span><strong>{compose.founder.name}</strong><small>{compose.founder.company} · {contactResearch[compose.founder.id]?.email ? `${contactResearch[compose.founder.id].email} · ${contactResearch[compose.founder.id].status}` : 'no address recorded'}</small></div><label className="field-label">SUBJECT<input value={compose.subject} onChange={e => setCompose({...compose, subject:e.target.value})}/></label><label className="field-label">MESSAGE<textarea rows="11" value={compose.body} onChange={e => setCompose({...compose, body:e.target.value})}/></label><div className="draft-safety"><span>✳</span><p>The address label records source status, not guaranteed delivery. Review the public evidence before use. This composer does not send email.</p></div><div className="compose-actions"><button className="secondary-button" onClick={() => saveDraft('draft')}>Save draft</button><button className="primary-button" onClick={() => saveDraft('sent')}>Mark sent (demo only) {icons.arrow}</button></div><p className="no-send-note">This demo never sends email.</p></section></div>}
    {editingProfile && <ProfileModal profile={profile} onClose={() => setEditingProfile(false)} onSave={next => {changeProfile(next);setEditingProfile(false);notify('Profile updated');}}/>}
    {showTour && <TourModal onClose={() => setShowTour(false)} onAction={action => {
      setShowTour(false);
      if (action === 'profile') setPage('profile');
      if (action === 'founder') setPerson(tourFounder);
      if (action === 'draft') startDraft(tourFounder);
    }} />}
    {confirmation && <ConfirmationDialog {...confirmation} onCancel={() => setConfirmation(null)} onConfirm={() => { confirmation.onConfirm(); setConfirmation(null); }} />}
    {toast && <div className="toast" role="status">{icons.check}{toast}</div>}
  </div>;
}

function ContactResearchPage({ records, research, onUpdate, onAdd, onDelete, onReset, onExport }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPerson, setNewPerson] = useState({ name: '', company: '', role: '' });
  const published = records.filter(f => ['published', 'verified'].includes(research[f.id]?.status)).length;
  const searched = records.filter(f => research[f.id]?.checkedAt).length;
  const noResult = records.filter(f => research[f.id]?.status === 'not-found').length;
  return <section className="subpage research-page">
    <div className="research-heading"><div><p className="kicker">PUBLIC CONTACT EVIDENCE</p><h1>Show the trail.</h1><p className="intro-copy">A contact is only as useful as the evidence behind it. Record where it came from and what was actually checked.</p></div><div className="research-actions"><button className="primary-button" onClick={() => setShowAddForm(!showAddForm)}>{showAddForm ? 'Cancel' : '+ Add person'}</button><button className="secondary-button reset-research-button" onClick={onReset}>Reset</button><button className="secondary-button export-button" onClick={onExport}>Export evidence CSV {icons.arrow}</button></div></div>
    {showAddForm && <form className="add-research-form" onSubmit={e => { e.preventDefault(); onAdd(newPerson); setNewPerson({ name: '', company: '', role: '' }); setShowAddForm(false); }}><div><h2>Add someone to research</h2><p>Start with their name and company. You can add contact evidence later.</p></div><div className="add-research-fields"><label className="field-label">Full name<input required autoFocus value={newPerson.name} onChange={e=>setNewPerson({...newPerson,name:e.target.value})} placeholder="Founder name"/></label><label className="field-label">Company<input required value={newPerson.company} onChange={e=>setNewPerson({...newPerson,company:e.target.value})} placeholder="Company name"/></label><label className="field-label">Role <span>(optional)</span><input value={newPerson.role} onChange={e=>setNewPerson({...newPerson,role:e.target.value})} placeholder="Founder, CEO…"/></label><button className="primary-button" type="submit">Add to list {icons.check}</button></div></form>}
    <div className="research-summary"><div><strong>{published}<small>/{records.length}</small></strong><span>published or provider-verified</span></div><div><strong>{searched}<small>/{records.length}</small></strong><span>records with a search date</span></div><div><strong>{noResult}</strong><span>no public address surfaced</span></div><p>Limited manual search, 6 Dec 2026. “Published” confirms a public listing only; deliverability has not been tested.</p></div>
    <div className="research-list">{records.map(f => {
      const item = research[f.id] || {};
      const statusLabel = researchStatuses.find(([value]) => value === item.status)?.[1] || 'Not researched';
      const statusClass = item.status || 'not-researched';
      const update = (key, value) => onUpdate(f.id, { [key]: value });
      return <article className="research-record" key={f.id}>
        <header><div className="research-person"><span className="founder-avatar" style={{'--avatar':f.color}}>{f.initials}</span><div><strong>{f.name}</strong><span>{f.role} at {f.company}</span></div></div><div className="research-record-actions"><button className="delete-research-button" onClick={() => onDelete(f.id)} aria-label={`Delete ${f.name}`} title={`Delete ${f.name}`}>Delete</button><span className={`evidence-status ${statusClass}`}>{statusLabel}</span></div></header>
        <div className="research-fields">
          <label className="field-label">Email address<input type="email" value={item.email || ''} onChange={e=>update('email', e.target.value)} placeholder="No address recorded" autoComplete="off"/></label>
          <label className="field-label">Evidence status<select value={item.status || 'not-researched'} onChange={e=>update('status', e.target.value)}>{researchStatuses.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
          <label className="field-label">Source title<input value={item.sourceTitle || ''} onChange={e=>update('sourceTitle',e.target.value)} placeholder="Page, document, or provider"/></label>
          <label className="field-label">Source type<input value={item.sourceType || ''} onChange={e=>update('sourceType',e.target.value)} placeholder="Founder site, filing, finder…"/></label>
          <label className="field-label">Evidence confidence<input value={item.sourceConfidence || ''} onChange={e=>update('sourceConfidence',e.target.value)} placeholder="How strong is this source?"/></label>
          <label className="field-label full">Source URL<input type="url" value={item.sourceUrl || ''} onChange={e=>update('sourceUrl',e.target.value)} placeholder="https://"/></label>
          <label className="field-label">Checked on<input type="date" value={item.checkedAt || ''} onChange={e=>update('checkedAt',e.target.value)}/></label>
          <label className="field-label">Verification detail<input value={item.verification || ''} onChange={e=>update('verification',e.target.value)} placeholder="What this status does and doesn't prove"/></label>
          <label className="field-label full">Research trail<textarea rows="3" value={item.researchTrail || ''} onChange={e=>update('researchTrail',e.target.value)} placeholder="What you checked, what you found, and any limits"/></label>
        </div>
        {item.sourceUrl && <a className="research-source" href={item.sourceUrl} target="_blank" rel="noreferrer">Open evidence source ↗</a>}
      </article>;
    })}</div>
    <p className="research-footnote">This sample documents a small, non-systematic lookup. Search coverage and time per founder were not controlled, so the result count is not a market-wide success rate. Relay never guesses address patterns or sends email.</p>
  </section>;
}

function OutreachPage({ outreach, onOpen, onUpdate, onDiscover }) {
  const statusOptions = [
    ['draft', 'Draft'], ['sent', 'Sent'], ['replied', 'Replied'],
    ['meeting', 'Conversation booked'], ['closed', 'Closed']
  ];
  const rows = Object.entries(outreach).map(([id, data]) => ({ founder: founders.find(f => f.id === id), ...data })).filter(x => x.founder);
  const count = status => rows.filter(x => x.status === status).length;
  return <section className="subpage"><p className="kicker">YOUR CONVERSATIONS</p><h1>Keep the thread.</h1><p className="intro-copy">Update each contact as you hear back, and leave yourself a useful next step.</p><div className="pipeline"><div><span className="pipeline-count">{count('draft')}</span><span>Drafts</span></div><div><span className="pipeline-count">{count('sent')}</span><span>Sent</span></div><div><span className="pipeline-count">{count('replied')}</span><span>Replied</span></div><div><span className="pipeline-count">{count('meeting')}</span><span>Conversations</span></div></div>{rows.length ? <div className="outreach-list">{rows.map(x => <article className="outreach-row" key={x.founder.id}><div className="founder-avatar" style={{'--avatar':x.founder.color}}>{x.founder.initials}</div><div className="outreach-person"><strong>{x.founder.name}</strong><span>{x.founder.role} · {x.founder.company}</span><div className="outreach-fields"><label>Note<input value={x.note || ''} onChange={e => onUpdate(x.founder.id, {note:e.target.value})} placeholder="Add a reply or context"/></label><label>Next step<input value={x.nextStep || ''} onChange={e => onUpdate(x.founder.id, {nextStep:e.target.value})} placeholder="e.g. Follow up next week"/></label></div></div><div className="outreach-controls"><label className="status-select-label" htmlFor={`status-${x.founder.id}`}>STATUS</label><select id={`status-${x.founder.id}`} className="status-select" value={x.status} onChange={e => onUpdate(x.founder.id, {status:e.target.value})}>{statusOptions.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select><button className="view-button" onClick={() => onOpen(x.founder)}>{x.status === 'draft' ? 'Continue draft' : 'View note'} {icons.arrow}</button></div></article>)}</div> : <div className="outreach-empty"><div className="empty-icon">{icons.mail}</div><h3>Your first conversation starts here.</h3><p>Save a note as a draft or mark it sent to keep your outreach organized.</p><button className="primary-button" onClick={onDiscover}>Explore founders {icons.arrow}</button></div>}</section>;
}

function TourModal({onClose,onAction}) {
  return <div className="overlay compose-overlay" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="tour-modal" role="dialog" aria-modal="true" aria-label="Relay quick tour"><div className="compose-header"><div><span className="drawer-role">A THREE-STEP WALKTHROUGH</span><h2>From your story to a real conversation.</h2><p>Try each step with the sample profile and founder data.</p></div><button className="close-button" onClick={onClose} aria-label="Close">{icons.close}</button></div><div className="tour-steps"><article><span>1</span><div><h3>Shape your profile</h3><p>Add the skills and work you want to do.</p><button onClick={()=>onAction('profile')}>Open your profile {icons.arrow}</button></div></article><article><span>2</span><div><h3>Find a useful overlap</h3><p>See why a founder and company may fit your interests.</p><button onClick={()=>onAction('founder')}>View Sarvam AI {icons.arrow}</button></div></article><article><span>3</span><div><h3>Write a thoughtful note</h3><p>Review and edit a draft before it goes anywhere.</p><button onClick={()=>onAction('draft')}>Open sample draft {icons.arrow}</button></div></article></div><div className="tour-footer"><span>Nothing is sent from this demo.</span><button className="secondary-button" onClick={onClose}>Back to Relay</button></div></section></div>;
}

function ConfirmationDialog({ title, message, confirmLabel, destructive, onCancel, onConfirm }) {
  useEffect(() => {
    const handleKeyDown = event => { if (event.key === 'Escape') onCancel(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);
  return <div className="overlay compose-overlay" onMouseDown={event => event.target === event.currentTarget && onCancel()}>
    <section className="compose-modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message">
      <div className="compose-header"><div><span className="drawer-role">CONTACT RESEARCH</span><h2 id="confirm-title">{title}</h2></div><button className="close-button" onClick={onCancel} aria-label="Cancel">{icons.close}</button></div>
      <p className="confirm-message" id="confirm-message">{message}</p>
      <div className="compose-actions"><button className="secondary-button" autoFocus onClick={onCancel}>Cancel</button><button className={destructive ? 'danger-button' : 'primary-button'} onClick={onConfirm}>{confirmLabel}</button></div>
    </section>
  </div>;
}

function ProfilePage({ profile, onSave, onNotify }) {
  const [form, setForm] = useState(profile);
  const update = (key, value) => setForm({...form, [key]:value});
  return <section className="subpage profile-page"><p className="kicker">THE HUMAN BEHIND THE OUTREACH</p><h1>Your story, in your words.</h1><p className="intro-copy">These details shape who you see and what your first note says. Keep them true to you.</p><div className="profile-form-card"><div className="form-card-heading"><div className="profile-stamp big">{initials(form.name || '?')}</div><div><h2>Your profile</h2><p>Only used to tailor your matching and drafts.</p></div></div><div className="form-grid"><Field label="Name" value={form.name} onChange={v=>update('name',v)}/><Field label="Current role or study" value={form.title} onChange={v=>update('title',v)}/><Field label="School or organization" value={form.school} onChange={v=>update('school',v)}/><Field label="What are you looking for?" value={form.goal} onChange={v=>update('goal',v)}/><Field label="Skills" value={form.skills} onChange={v=>update('skills',v)}/><Field label="Interests" value={form.interests} onChange={v=>update('interests',v)}/><label className="field-label full">A little about how you like to build<textarea rows="3" value={form.about} onChange={e=>update('about',e.target.value)}/></label></div><div className="profile-save"><span>Changes stay in this browser.</span><button className="primary-button" onClick={()=>{onSave(form);onNotify('Profile saved on this device');}}>Save profile {icons.check}</button></div></div><div className="profile-tip"><span>✳</span><p><b>Keep it specific.</b> A real project, clear skill or genuine curiosity gives you a better reason to reach out than a list of buzzwords.</p></div></section>;
}

function Field({label,value,onChange}) { return <label className="field-label">{label}<input value={value || ''} onChange={e=>onChange(e.target.value)}/></label>; }
function ProfileModal({profile,onClose,onSave}) {
  const [form,setForm]=useState(profile); const update=(k,v)=>setForm({...form,[k]:v});
  return <div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="profile-modal" role="dialog" aria-modal="true" aria-label="Edit your profile"><div className="compose-header"><div><span className="drawer-role">MATCHING PROFILE</span><h2>What are you looking for?</h2><p>A few details help make the matches more useful.</p></div><button className="close-button" onClick={onClose} aria-label="Close">{icons.close}</button></div><div className="form-grid"><Field label="Name" value={form.name} onChange={v=>update('name',v)}/><Field label="Current role or study" value={form.title} onChange={v=>update('title',v)}/><Field label="School or organization" value={form.school} onChange={v=>update('school',v)}/><Field label="What are you looking for?" value={form.goal} onChange={v=>update('goal',v)}/><Field label="Skills" value={form.skills} onChange={v=>update('skills',v)}/><Field label="Interests" value={form.interests} onChange={v=>update('interests',v)}/></div><div className="compose-actions"><button className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={()=>onSave(form)}>Save profile {icons.check}</button></div></section></div>;
}
