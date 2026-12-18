import { useEffect, useRef, useState } from 'react';
import { brand, projects } from '../config';
import { validMobile, waLink } from './bus';

type Msg = { me?: boolean; t: string };
export default function Bot() {
  const [open, setOpen] = useState(false), [msgs, setMsgs] = useState<Msg[]>([]), [chips, setChips] = useState<string[]>([]), [draft, setDraft] = useState('');
  const lead = useRef<Record<string, string>>({}), step = useRef('project'), log = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState<[string, string][] | null>(null);
  const bot = (t: string, c: string[] = []) => setTimeout(() => { setMsgs(m => [...m, { t }]); setChips(c); }, 350);
  const start = (pid?: string) => {
    lead.current = {}; setRows(null);
    const p = projects.find(x => x.id === pid);
    setMsgs([{ t: `Hello, this is ${brand.name}. Which project would you like to know about?` }]); setChips(projects.map(x => x.name));
    step.current = 'project'; if (p) answer(p.name, true);
  };
  const answer = (v: string, silent = false) => {
    if (!silent) setMsgs(m => [...m, { me: true, t: v }]); setChips([]);
    const s = step.current, L = lead.current;
    if (s === 'project') { const q = v.toLowerCase(); const p = projects.find(x => x.name.toLowerCase() === q) ?? projects.find(x => x.name.toLowerCase().split(' ').some(w => w.length > 3 && w !== 'landmark' && q.includes(w))) ?? projects[0]; L.Project = p.name; step.current = 'type'; bot(`${p.name}: ${p.line} What are you looking for?`, p.options); }
    else if (s === 'type') { L['Looking for'] = v; step.current = 'when'; bot('When are you planning to buy?', ['Within 3 months', 'This year', 'Just exploring']); }
    else if (s === 'when') { L.When = v; step.current = 'name'; bot('Your name?'); }
    else if (s === 'name') { L.Name = v; step.current = 'mob'; bot(`Thanks, ${v}. Which mobile number should we call?`); }
    else if (s === 'mob') { const m = validMobile(v); if (!m) return bot('That does not look like a 10-digit mobile number. Please type it again.'); L.Mobile = m; step.current = 'done'; setRows(Object.entries(L)); bot('All set. Send this to the sales team on WhatsApp.'); }
  };
  useEffect(() => { const f = (e: Event) => { setOpen(true); start((e as CustomEvent).detail); }; addEventListener('demo:bot', f); return () => removeEventListener('demo:bot', f); }, []);
  useEffect(() => { log.current?.scrollTo({ top: 1e6, behavior: 'smooth' }); }, [msgs, chips, rows]);
  return open ? (
    <div className="bot glass" role="dialog" aria-label="Enquiry chat" onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <div className="bot__bar"><b>{brand.name}</b><button onClick={() => setOpen(false)} aria-label="Close chat">×</button></div>
      <div className="bot__log" ref={log} role="log" aria-live="polite" data-lenis-prevent>
        {msgs.map((m, i) => <p key={i} className={m.me ? 'msg msg--me' : 'msg'}>{m.t}</p>)}
        {rows && <div className="msg"><dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><a className="btn btn--brass" href={waLink(rows)} target="_blank" rel="noreferrer">Send on WhatsApp</a></div>}
        <div className="chips">{chips.map(c => <button key={c} onClick={() => answer(c)}>{c}</button>)}</div>
      </div>
      {step.current !== 'done' && <form onSubmit={e => { e.preventDefault(); if (draft.trim()) { answer(draft.trim()); setDraft(''); } }}>
        <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Type here" aria-label="Your message" inputMode={step.current === 'mob' ? 'tel' : 'text'} /><button className="btn btn--brass">Send</button></form>}
    </div>
  ) : <button className="bot-open" onClick={() => { setOpen(true); start(); }}>Talk to sales</button>;
}
