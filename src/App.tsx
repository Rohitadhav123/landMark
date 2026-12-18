import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { brand } from './config';
import Logo from './components/Logo';
import Stage from './components/Stage';
import Bot from './components/Bot';
import { About, Amenities, Enquire, Footer, Launches, Location, Process, Progress } from './components/Sections';

export default function App() {
  useEffect(() => {
    const c = brand.colors, r = document.documentElement.style;
    Object.entries(c).forEach(([k, v]) => r.setProperty(`--${k}`, v));
    document.title = brand.city ? `${brand.name}, ${brand.city}` : brand.name;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ anchors: true, lerp: 0.12 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000); gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
  return (
    <>
      <header className="nav glass">
        <a className="nav__brand" href="#top" aria-label={brand.name}><Logo h={30} /></a>
        <nav aria-label="Main"><a href="#about">About</a><a href="#launches">New launches</a><a href="#progress">Progress</a><a href="#location">Location</a><a className="btn btn--brass btn--sm" href="#enquire">Enquire</a></nav>
      </header>
      <main id="top"><Stage /><About /><Launches /><Progress /><Process /><Amenities /><Location /><Enquire /></main>
      <Footer /><Bot />
    </>
  );
}
