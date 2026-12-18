import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { brand, projects } from '../config';
import type { CityHandle } from '../scene/city';
import VariableProximity from '../reactbits/VariableProximity';
import Magnet from '../reactbits/Magnet';
import { openBot } from './bus';
gsap.registerPlugin(ScrollTrigger);

export default function Stage() {
  const track = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), h1 = useRef<HTMLHeadingElement>(null), city = useRef<CityHandle | undefined>(undefined);
  const still = useRef(matchMedia('(prefers-reduced-motion: reduce)').matches).current;
  const [step, setStep] = useState(0);
  const [night, setNight] = useState(false);
  const n = projects.length;

  useEffect(() => {
    let st: ScrollTrigger | undefined, io: IntersectionObserver | undefined, dead = false;
    const move = (e: PointerEvent) => e.pointerType === 'mouse' && city.current?.setPointer(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
    import('../scene/city').then(({ createCity }) => {
      if (dead || !canvas.current) return;
      try { city.current = createCity(canvas.current, projects.map(p => p.kind), brand.colors, still); } catch { return; }
      city.current.show(0);
      if (!still) st = ScrollTrigger.create({ trigger: track.current, start: 'top top', end: 'bottom bottom', onUpdate: s => setStep(Math.min(n, Math.floor(s.progress * (n + 0.999)))) });
      io = new IntersectionObserver(([e]) => city.current?.setActive(e.isIntersecting)); io.observe(track.current!);
      addEventListener('pointermove', move, { passive: true });
    });
    return () => { dead = true; st?.kill(); io?.disconnect(); city.current?.dispose(); removeEventListener('pointermove', move); };
  }, [n, still]);
  useEffect(() => { city.current?.show(Math.max(0, step - 1)); city.current?.setCardMode(step > 0); }, [step]);
  useEffect(() => { city.current?.setNight(night); }, [night]);

  const go = (i: number) => {
    if (still) return setStep(i + 1);
    const el = track.current!;
    scrollTo({ top: el.offsetTop + ((i + 1.5) / (n + 1)) * (el.offsetHeight - innerHeight), behavior: 'smooth' });
  };
  useEffect(() => {
    const f = (e: Event) => { const i = projects.findIndex(x => x.id === (e as CustomEvent<string>).detail); if (i >= 0) go(i); };
    addEventListener('demo:show', f); return () => removeEventListener('demo:show', f);
  });
  const p = projects[Math.max(0, step - 1)];

  return (
    <section ref={track} className="stage" style={{ height: still ? '100svh' : `${(n + 1) * 100 + 60}vh` }} aria-label="Projects in 3D">
      <div className="stage__pin" data-night={night}>
        <canvas ref={canvas} className="stage__canvas" aria-hidden="true" />
        {step === 0 ? (
          <div className="intro" key="intro">
            <p className="intro__city">Apartments, villas and plotted land</p>
            <h1 ref={h1}><VariableProximity label={brand.headline} containerRef={h1} radius={200} falloff="gaussian"
              fromFontVariationSettings="'wght' 500" toFontVariationSettings="'wght' 800" /></h1>
            <p className="intro__text">{brand.intro}</p>
            <div className="row">
              <Magnet padding={40} magnetStrength={5} maxOffset={8}><button className="btn btn--brass" onClick={() => go(0)}>Explore the projects</button></Magnet>
              <button className="btn btn--line" onClick={() => openBot()}>Enquire</button>
            </div>
          </div>
        ) : (
          <article className="card glass" key={p.id}>
            <p className="card__status" data-s={p.status}>{p.status}</p>
            <h2>{p.name}</h2>
            <p className="card__place">{p.place}</p>
            <p className="card__line">{p.line}</p>
            <dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="row">
              <button className="btn btn--brass" onClick={() => openBot(p.id)}><span className="long">Enquire about {p.name.replace(/^(The )?Landmark /, '')}</span><span className="short">Enquire</span></button>
              <a className="btn btn--line" href="#enquire"><span className="long">Book a site visit</span><span className="short">Site visit</span></a>
            </div>
          </article>
        )}
        <div className="rail glass">
          {projects.map((x, i) => <button key={x.id} aria-current={step - 1 === i ? 'true' : undefined} onClick={() => go(i)}>{x.name}</button>)}
          <button className="rail__night" aria-pressed={night} onClick={() => setNight(v => !v)}>{night ? 'Daylight' : 'Lights on'}</button>
        </div>
      </div>
    </section>
  );
}
