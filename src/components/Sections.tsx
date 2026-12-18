import { useEffect, useRef, useState } from 'react';
import { about, amenities, brand, landmarks, launches, process, progress, projects } from '../config';
import { openBot, show3d, validMobile, waLink } from './bus';
import { Mark } from './Logo';
import site from '../assets/site-today.webp';

export function Process() {
  return (
    <section className="sec sec--bone" id="approach">
      <div className="wrap split">
        <h2>From the first survey line to the last key</h2>
        <ol className="steps">{process.map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div>
    </section>
  );
}

export function Progress() {
  const ref = useRef<HTMLDivElement>(null); const [seen, setSeen] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 }); io.observe(ref.current!); return () => io.disconnect(); }, []);
  return (
    <section className="sec sec--moss" id="progress">
      <div className="wrap split" ref={ref}>
        <div><h2>Watch it go up</h2><p className="lead">Every buyer gets the same tracker we use on site. {progress.project}, updated {progress.updated}.</p>
          <figure className="site"><img src={site} width={720} height={1200} alt={`${progress.project} under construction`} loading="lazy" /><figcaption>{progress.project}, on site today</figcaption></figure></div>
        <ul className="bars" data-seen={seen}>
          {progress.stages.map(([t, v], i) => <li key={t}><div><span>{t}</span><b>{v}%</b></div><i><em style={{ width: seen ? `${v}%` : 0, transitionDelay: `${i * 120}ms` }} /></i></li>)}
        </ul>
      </div>
    </section>
  );
}

export function Amenities() {
  return (
    <section className="sec sec--bone">
      <div className="wrap split">
        <h2>Everything a weekday needs, inside the gate</h2>
        <ul className="amen">{amenities.map(a => <li key={a}>{a}</li>)}</ul>
      </div>
    </section>
  );
}

export function Location() {
  const max = Math.max(...landmarks.map(l => l.minutes));
  return (
    <section className="sec sec--ink" id="location">
      <div className="wrap split">
        <div><h2>Close to the things you drive to every day</h2><p className="lead">Drive times from {projects[0].name}, {projects[0].place}.</p>
          <ul className="near">{landmarks.map(l => <li key={l.name}><span>{l.name}</span><b>{l.minutes} min</b></li>)}</ul></div>
        <svg className="map" viewBox="-150 -112 300 224" role="img" aria-label="Map of nearby places by drive time">
          {[0.33, 0.66, 1].map(r => <circle key={r} r={r * 95} fill="none" stroke="currentColor" strokeOpacity={0.18} />)}
          {landmarks.map(l => {
            const r = 18 + (Math.sqrt(l.minutes / max) * 77), a = (l.angle - 90) * Math.PI / 180, x = Math.cos(a) * r, y = Math.sin(a) * r;
            return <g key={l.name}><line x2={x} y2={y} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="2 3" /><circle cx={x} cy={y} r={3} fill="currentColor" />
              <text x={x + (x > 0 ? 6 : -6)} y={y + 3} textAnchor={x > 0 ? 'start' : 'end'} fontSize={7.5} fill="currentColor">{l.name}</text></g>;
          })}
          <circle r={7} fill={brand.colors.brass} /><circle r={13} fill="none" stroke={brand.colors.brass} className="pulse" />
        </svg>
      </div>
    </section>
  );
}

export function Enquire() {
  const [pid, setPid] = useState(projects[0].id), [opt, setOpt] = useState(''), [name, setName] = useState(''), [mob, setMob] = useState('');
  const [err, setErr] = useState<{ name?: string; mob?: string }>({}), [done, setDone] = useState<[string, string][] | null>(null);
  const p = projects.find(x => x.id === pid)!;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const m = validMobile(mob), er = { name: name.trim() ? undefined : 'Add your name', mob: m ? undefined : 'Enter a 10-digit mobile number' };
    setErr(er); if (er.name || er.mob) return;
    setDone([['Project', p.name], ['Looking for', opt || p.options[0]], ['Name', name.trim()], ['Mobile', m!]]);
  };
  return (
    <section className="sec sec--brass" id="enquire">
      <div className="wrap split">
        <div><h2>Come and see it standing</h2><p className="lead">Pick a project and a home type. The sales team will call you to fix a time.</p></div>
        {done ? (
          <div className="done"><h3>Check your details</h3><dl>{done.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <a className="btn btn--ink" href={waLink(done)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
            <button className="link" onClick={() => setDone(null)}>Change details</button></div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <label>Project<select value={pid} onChange={e => { setPid(e.target.value); setOpt(''); }}>{projects.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
            <fieldset><legend>Looking for</legend><div className="chips">{p.options.map(o => <button type="button" key={o} aria-pressed={(opt || p.options[0]) === o} onClick={() => setOpt(o)}>{o}</button>)}</div></fieldset>
            <label>Name<input value={name} onChange={e => setName(e.target.value)} autoComplete="name" aria-invalid={!!err.name} />{err.name && <small>{err.name}</small>}</label>
            <label>Mobile<input value={mob} onChange={e => setMob(e.target.value)} inputMode="tel" autoComplete="tel" aria-invalid={!!err.mob} />{err.mob && <small>{err.mob}</small>}</label>
            <button className="btn btn--ink">Continue</button>
          </form>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <p className="foot__brand"><Mark h={40} /> {brand.name}</p>
        <ul>{projects.map(p => <li key={p.id}>{p.name}, {p.place}</li>)}</ul>
        <div><p>{brand.address}</p>{brand.phone && <p><a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a></p>}{brand.email && <p><a href={`mailto:${brand.email}`}>{brand.email}</a></p>}<p>{brand.rera}</p></div>
      </div>
      <p className="wrap foot__note">Demo website. Apart from The Landmark Oasis, the projects are samples, and all figures need confirming. 3D views are illustrations.</p>
    </footer>
  );
}

export function About() {
  const facts = ([['Founded', about.founded], ['Founder', about.founder]] as [string, string][]).filter(f => f[1]);
  return (
    <section className="sec sec--bone" id="about">
      <div className="wrap about">
        <div className="about__mark" aria-hidden="true"><Mark h={260} /></div>
        <div>
          <h2>{about.title}</h2>
          {about.text.map(t => <p className="lead" key={t}>{t}</p>)}
          {facts.length > 0 && <dl className="about__facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          <ul className="values">{about.values.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Launches() {
  const ref = useRef<HTMLDivElement>(null); const [seen, setSeen] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.2 }); io.observe(ref.current!); return () => io.disconnect(); }, []);
  return (
    <section className="sec sec--silver" id="launches">
      <div className="wrap" ref={ref}>
        <div className="launch__head"><h2>New launches</h2><p className="lead">Register early and see exactly how far each project has got before it opens for booking.</p></div>
        <div className="launch__grid">
          {launches.map(l => {
            const p = projects.find(x => x.id === l.id)!;
            const total = Math.round(l.stages.reduce((a, [, v]) => a + v, 0) / l.stages.length);
            return (
              <article className="launch" key={l.id}>
                <div className="launch__top"><span className="launch__date">Launch {l.date}</span><span className="launch__pct">{total}% ready</span></div>
                <h3>{p.name}</h3>
                <p className="launch__place">{p.place} · {p.facts[0][1]}</p>
                <ol className="launch__stages">
                  {l.stages.map(([t, v], i) => (
                    <li key={t} data-done={v === 100}>
                      <div><span>{t}</span><b>{v === 100 ? 'Done' : v === 0 ? 'Not started' : `${v}%`}</b></div>
                      <i><em style={{ width: seen ? `${v}%` : 0, transitionDelay: `${i * 110}ms` }} /></i>
                    </li>
                  ))}
                </ol>
                <div className="row">
                  <button className="btn btn--ink btn--sm" onClick={() => openBot(p.id)}>Register interest</button>
                  <button className="btn btn--line btn--sm" onClick={() => show3d(p.id)}>See it in 3D</button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
