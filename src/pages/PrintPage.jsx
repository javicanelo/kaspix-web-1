import { useState, useEffect, useRef, useCallback } from 'react';
import DiagramTransition from '../components/DiagramTransition.jsx';

const PAGE_CSS = "\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Light.ttf') format('truetype'); font-weight: 300; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Regular.ttf') format('truetype'); font-weight: 400; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Medium.ttf') format('truetype'); font-weight: 500; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-SemiBold.ttf') format('truetype'); font-weight: 600; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Bold.ttf') format('truetype'); font-weight: 700; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-ExtraBold.ttf') format('truetype'); font-weight: 800; }\n\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\nhtml { scroll-behavior: smooth; font-size: 16px; }\nbody { background: #0E0E10; color: #F5F7FA; font-family: 'Open Sans', sans-serif; -webkit-font-smoothing: antialiased; }\n::selection { background: rgba(135,0,0,0.4); color: #F5F7FA; }\n::-webkit-scrollbar { width: 5px; }\n::-webkit-scrollbar-track { background: #0E0E10; }\n::-webkit-scrollbar-thumb { background: #2A2C31; border-radius: 3px; }\n\n/* Tweaks panel */\n#tweaks-panel {\n  display: none;\n  position: fixed;\n  bottom: 24px; right: 24px;\n  background: #1A1B1F;\n  border: 1px solid rgba(199,203,209,0.15);\n  border-radius: 6px;\n  padding: 20px;\n  z-index: 9999;\n  width: 260px;\n  box-shadow: 0 8px 32px rgba(0,0,0,0.6);\n}\n#tweaks-panel.visible { display: block; }\n#tweaks-panel h4 {\n  font-family: 'Karla', sans-serif;\n  font-size: 11px; font-weight: 700;\n  letter-spacing: 0.12em; text-transform: uppercase;\n  color: #666A73; margin-bottom: 16px;\n}\n.tweak-row { margin-bottom: 14px; }\n.tweak-row label {\n  display: block; font-size: 11px; color: #666A73;\n  font-family: 'Open Sans', sans-serif; margin-bottom: 6px;\n  text-transform: uppercase; letter-spacing: 0.08em;\n}\n.tweak-row input[type=range] { width: 100%; accent-color: #870000; }\n.tweak-row select {\n  width: 100%; background: #0E0E10; border: 1px solid rgba(199,203,209,0.15);\n  color: #C7CBD1; font-family: 'Open Sans', sans-serif; font-size: 12px;\n  padding: 6px 8px; border-radius: 3px; cursor: pointer;\n}\n\n/* scroll reveal */\n.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0,0,0.2,1), transform 0.5s cubic-bezier(0,0,0.2,1); }\n.reveal.visible { opacity: 1; transform: none; }\n\n/* section grid texture */\n.grid-texture {\n  position: absolute; inset: 0; pointer-events: none;\n  background-image: linear-gradient(rgba(199,203,209,0.03) 1px, transparent 1px),\n                    linear-gradient(90deg, rgba(199,203,209,0.03) 1px, transparent 1px);\n  background-size: 48px 48px;\n}\n\n/* Print styles */\n@media print {\n  @page { \n    size: A4 portrait; \n    margin: 1.5cm; \n  }\n  \n  * {\n    -webkit-print-color-adjust: exact !important;\n    print-color-adjust: exact !important;\n  }\n  \n  body {\n    background: white !important;\n  }\n  \n  /* Hide interactive elements */\n  #tweaks-panel,\n  .tweak-row,\n  input,\n  select {\n    display: none !important;\n  }\n  \n  /* Force sections to new pages */\n  section {\n    break-before: page;\n    break-inside: avoid;\n  }\n  \n  section:first-of-type {\n    break-before: auto;\n  }\n  \n  /* Remove animations and transitions */\n  * {\n    animation: none !important;\n    transition: none !important;\n  }\n  \n  /* Static header */\n  header {\n    position: relative !important;\n    background: #0E0E10 !important;\n  }\n  \n  /* Hero adjustments */\n  section[data-screen-label=\"01 Hero\"] {\n    min-height: auto !important;\n    page-break-after: always;\n  }\n  \n  /* Remove scroll behaviors */\n  html {\n    scroll-behavior: auto !important;\n  }\n  \n  /* Show all reveal elements */\n  .reveal {\n    opacity: 1 !important;\n    transform: none !important;\n  }\n  \n  /* Hide buttons in print */\n  button {\n    display: none !important;\n  }\n}\n";


// ── Tweaks ─────────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#870000",
  "heroSpacing": 100,
  "typeScale": "default"
}/*EDITMODE-END*/;

// ── Scroll reveal hook ─────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ── NAV ────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: 'index.html', active: true },
    { label: 'About Kaspix', href: 'about.html', active: false },
  ];

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled ? 'rgba(14,14,16,0.94)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(199,203,209,0.07)' : '1px solid transparent',
      transition: 'all 220ms cubic-bezier(0,0,0.2,1)',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="index.html" style={{ textDecoration: 'none' }}>
          <img src="assets/kaspix-logo-white.png" alt="Kaspix" style={{ height: 26, display: 'block' }} />
        </a>
        <nav style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {links.map(l => (
            <a key={l.label} href={l.href} style={{ 
              fontFamily: "'Open Sans',sans-serif", 
              fontSize: 14, 
              fontWeight: 600, 
              color: l.active ? '#F5F7FA' : '#666A73', 
              textDecoration: 'none', 
              letterSpacing: '0.01em', 
              transition: 'color 150ms',
              position: 'relative',
              paddingBottom: '2px',
              borderBottom: l.active ? '1px solid #870000' : 'none'
            }}
              onMouseEnter={e => { if (!l.active) e.target.style.color='#F5F7FA'; }}
              onMouseLeave={e => { if (!l.active) e.target.style.color='#666A73'; }}
            >{l.label}</a>
          ))}
        </nav>
        <button style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', background: '#870000', color: '#F5F7FA', border: 'none', borderRadius: 3, padding: '10px 22px', cursor: 'pointer', transition: 'background 150ms' }}
          onMouseEnter={e => e.target.style.background='#A30000'}
          onMouseLeave={e => e.target.style.background='#870000'}
        >Request Access</button>
      </div>
    </header>
  );
}

// ── HERO ───────────────────────────────────────────────────────
function Hero() {
  return (
    <section data-screen-label="01 Hero" style={{
      minHeight: '100vh', background: '#0E0E10',
      display: 'flex', position: 'relative', overflow: 'hidden',
    }}>
      {/* Brand top line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #870000 0%, #870000 45%, transparent 100%)', zIndex: 10 }} />

      {/* ── LEFT TEXT AREA (38%) ── */}
      <div style={{
        position: 'relative', zIndex: 5,
        width: '40%', minWidth: 420, flexShrink: 0,
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '140px 56px 100px 56px',
        background: '#0E0E10',
      }}>
        {/* Subtle grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.025,
          backgroundImage: 'linear-gradient(rgba(199,203,209,1) 1px, transparent 1px), linear-gradient(90deg, rgba(199,203,209,1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />

        <div style={{ position: 'relative' }}>
          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
            <div style={{ width: 20, height: 1, background: '#870000', flexShrink: 0 }} />
            <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.18em', color: '#870000' }}>Physical AI Infrastructure</span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Karla',sans-serif", fontWeight: 800,
            fontSize: 'clamp(36px, 3.8vw, 64px)',
            lineHeight: 1.05, letterSpacing: '-0.03em',
            color: '#F5F7FA', marginBottom: 22, textWrap: 'pretty',
          }}>
            Cloud and edge<br />expanded AI.<br />
            <span style={{ color: 'rgba(247,247,250,0.32)' }}>They did not<br />complete it.</span>
          </h1>

          {/* Sub */}
          <p style={{
            fontFamily: "'Open Sans',sans-serif", fontSize: 15,
            color: '#666A73', lineHeight: 1.75, marginBottom: 44,
          }}>
            Kaspix brings intelligence to the physical world — where digital-only architectures fall short under power, latency, and connectivity constraints.
          </p>

          {/* CTA */}
          <button
            onClick={() => {
              const next = document.querySelector('[data-screen-label="02 Market"]');
              if (next) next.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', background: '#870000', color: '#F5F7FA', border: 'none', borderRadius: 3, padding: '14px 30px', cursor: 'pointer', boxShadow: '0 0 28px rgba(135,0,0,0.3)', transition: 'all 200ms' }}
            onMouseEnter={e => { e.currentTarget.style.background='#A30000'; e.currentTarget.style.boxShadow='0 0 40px rgba(135,0,0,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.background='#870000'; e.currentTarget.style.boxShadow='0 0 28px rgba(135,0,0,0.3)'; }}
          >
            Discover more
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M3 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Scroll cue at bottom */}
        <div style={{ position: 'absolute', bottom: 36, left: 56, display: 'flex', alignItems: 'center', gap: 10, opacity: 0.3 }}>
          <div style={{ width: 1, height: 28, background: 'linear-gradient(to bottom, #666A73, transparent)' }} />
          <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#666A73' }}>Scroll</span>
        </div>
      </div>

      {/* ── FADE BRIDGE ── narrow gradient between text and images */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0,
        left: 'calc(40% - 120px)', width: 180, zIndex: 4,
        background: 'linear-gradient(90deg, #0E0E10 0%, rgba(14,14,16,0.6) 50%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── RIGHT IMAGE AREA (60%) ── */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {/* Dark overlay on entire image area for color unity */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(14,14,16,0.38)', zIndex: 2, pointerEvents: 'none' }} />
        {/* Subtle warm-red tint for brand alignment */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(80,0,0,0.18)', zIndex: 2, pointerEvents: 'none', mixBlendMode: 'multiply' }} />
        {/* Left-side fade-in from text area */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 200, background: 'linear-gradient(90deg, #0E0E10 0%, transparent 100%)', zIndex: 3, pointerEvents: 'none' }} />
        {/* Bottom fade */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(to top, #0E0E10 0%, transparent 100%)', zIndex: 3, pointerEvents: 'none' }} />

        {/* Three-panel image grid */}
        <div style={{ display: 'grid', gridTemplateRows: '58% 42%', gridTemplateColumns: '1fr 1fr', height: '100%', gap: 2 }}>
          {/* Top — spans full width — sensing/satellite */}
          <div style={{ gridColumn: '1 / -1', overflow: 'hidden', position: 'relative' }}>
            <img src="assets/hero-sensing.png" alt="" style={{
              width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%',
              display: 'block', filter: 'saturate(0.55) brightness(0.75)',
            }} />
          </div>
          {/* Bottom-left — battery module */}
          <div style={{ overflow: 'hidden', position: 'relative' }}>
            <img src="assets/hero-battery.png" alt="" style={{
              width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center',
              display: 'block', filter: 'saturate(0.45) brightness(0.65)',
            }} />
          </div>
          {/* Bottom-right — industrial port */}
          <div style={{ overflow: 'hidden', position: 'relative' }}>
            <img src="assets/hero-industrial.png" alt="" style={{
              width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%',
              display: 'block', filter: 'saturate(0.4) brightness(0.6)',
            }} />
          </div>
        </div>
      </div>
    </section>
  );
}

// ── STAT COUNTER ───────────────────────────────────────────────
function StatCounter() {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const start = performance.now();
        const tick = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * 500));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(64px, 8vw, 120px)', letterSpacing: '-0.04em', color: '#F5F7FA', lineHeight: 1 }}>
      {count}<span style={{ fontSize: '0.5em', color: '#870000', letterSpacing: '-0.02em' }}>B–1T+</span>
    </div>
  );
}

// ── DIAGRAM TRANSITION ─────────────────────────────────────────
// (imported from DiagramTransition.jsx)

// ── MARKET OPPORTUNITY ─────────────────────────────────────────
function MarketSection() {
  return (
    <section data-screen-label="02 Market" style={{ background: '#0E0E10', padding: '120px 0', borderTop: '1px solid rgba(199,203,209,0.06)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>
        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 20, height: 1, background: '#870000' }} />
              <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>Market Opportunity</span>
            </div>
            <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F5F7FA', marginBottom: 24, textWrap: 'pretty' }}>
              Why the current stack leaves a larger market unserved.
            </h2>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 16, color: '#666A73', lineHeight: 1.75 }}>
              The next AI market is not created by serving the same endpoints better. It is created by reaching endpoints the current stack still cannot serve well.
            </p>
          </div>
          <div>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 16, color: '#666A73', lineHeight: 1.75, marginBottom: 32 }}>
              Industrial systems, battery systems, defense, and health are early examples of where the next AI market emerges — in environments defined by power constraints, physical isolation, and certification requirements.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Industrial systems', 'Battery & BMS', 'Defense', 'Health monitoring'].map((tag, i) => (
                <span key={i} style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#666A73', border: '1px solid rgba(199,203,209,0.12)', borderRadius: 2, padding: '5px 12px' }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stat band */}
      <div className="reveal" style={{ margin: '80px 0 0', borderTop: '1px solid rgba(135,0,0,0.3)', borderBottom: '1px solid rgba(135,0,0,0.3)', background: '#0A0507', padding: '0 40px', position: 'relative', overflow: 'hidden' }}>
        {/* Strong red glow */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 120% at 30% 50%, rgba(135,0,0,0.22), transparent)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 40% 80% at 50% 50%, rgba(135,0,0,0.1), transparent)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '120px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, position: 'relative' }}>
          <div style={{ flex: 1 }}>
            <StatCounter />
            <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#C7CBD1', marginTop: 10, letterSpacing: '0.04em' }}>potential endpoints remain outside today's AI stack</div>
          </div>
          <div style={{ width: 1, height: 120, background: 'rgba(135,0,0,0.4)', flexShrink: 0 }} />
          <div style={{ flex: 1, maxWidth: 480 }}>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 15, color: '#C7CBD1', lineHeight: 1.75 }}>
              These are not hypothetical endpoints. They are operating today — without AI — because the current stack cannot reach them. That gap is the market.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── DEPLOYMENT MODEL ───────────────────────────────────────────
function DeploymentSection() {
  const pathways = [
    { label: 'Custom substrate', mono: 'SUBSTRATE', desc: 'Proprietary analog implementation' },
    { label: 'Mature-node CMOS', mono: 'CMOS', desc: 'Scalable semiconductor manufacturing' },
    { label: 'Discrete build', mono: 'DISCRETE', desc: 'Rapid physical prototyping' },
    { label: 'Module integration', mono: 'MODULE', desc: 'System-level embedding' },
  ];

  return (
    <section data-screen-label="03 Deployment" style={{ background: '#1A1B1F', padding: '120px 0', borderTop: '1px solid rgba(199,203,209,0.06)', position: 'relative', overflow: 'hidden' }}>
      <div className="grid-texture" style={{ opacity: 0.5 }} />
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', position: 'relative' }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: 72 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ width: 20, height: 1, background: '#870000' }} />
            <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>Deployment Model</span>
          </div>
          <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F5F7FA', maxWidth: 640, marginBottom: 20, textWrap: 'pretty' }}>
            How Kaspix changes the deployment model.
          </h2>
          <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 16, color: '#666A73', lineHeight: 1.75, maxWidth: 520 }}>
            Move intelligence from servers and gateways into sensors, modules, control points, and products. Not just AI that runs on hardware — AI that becomes part of the physical system.
          </p>
        </div>

        {/* 3-step flow */}
        <div className="reveal" style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 48px 1fr 48px 1fr', alignItems: 'center', gap: 0 }}>
            {/* Step 1 */}
            <div style={{ background: '#0E0E10', border: '1px solid rgba(199,203,209,0.1)', borderRadius: 4, padding: '28px 32px' }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#870000', letterSpacing: '0.1em', marginBottom: 14 }}>INPUT</div>
              <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 20, color: '#F5F7FA', marginBottom: 10 }}>Data + Model</div>
              <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#666A73', lineHeight: 1.6 }}>
                Your trained neural network and system constraints — signal type, power budget, operating environment.
              </div>
            </div>

            {/* Arrow */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                <line x1="0" y1="8" x2="32" y2="8" stroke="#870000" strokeWidth="1"/>
                <path d="M32 4 L40 8 L32 12" fill="none" stroke="#870000" strokeWidth="1"/>
              </svg>
            </div>

            {/* Step 2 — Kaspix */}
            <div style={{ background: '#870000', borderRadius: 4, padding: '28px 32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              <div style={{ position: 'relative' }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginBottom: 14 }}>KASPIX ENGINE</div>
                <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 20, color: '#FFFFFF', marginBottom: 10 }}>Compile + Deploy Path</div>
                <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
                  Gradient-free compilation. Physical architecture mapping. Manufacturing fit analysis.
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                <line x1="0" y1="8" x2="32" y2="8" stroke="#870000" strokeWidth="1"/>
                <path d="M32 4 L40 8 L32 12" fill="none" stroke="#870000" strokeWidth="1"/>
              </svg>
            </div>

            {/* Step 3 — Output */}
            <div style={{ background: '#0E0E10', border: '1px solid rgba(199,203,209,0.1)', borderRadius: 4, padding: '28px 32px' }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#00B7C7', letterSpacing: '0.1em', marginBottom: 14 }}>OUTPUT</div>
              <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 20, color: '#F5F7FA', marginBottom: 10 }}>Physical Deployment</div>
              <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#666A73', lineHeight: 1.6 }}>
                A viable path from model to manufacturable physical system — across multiple implementation routes.
              </div>
            </div>
          </div>
        </div>

        {/* Implementation pathways */}
        <div className="reveal">
          <div style={{ borderTop: '1px solid rgba(199,203,209,0.08)', paddingTop: 48 }}>
            <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#666A73', marginBottom: 28 }}>Implementation Pathways</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2 }}>
              {pathways.map((p, i) => (
                <div key={i} style={{ background: '#0E0E10', border: '1px solid rgba(199,203,209,0.08)', borderRadius: 3, padding: '20px 22px', transition: 'border-color 200ms' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor='rgba(199,203,209,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor='rgba(199,203,209,0.08)'}
                >
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#00B7C7', letterSpacing: '0.1em', marginBottom: 10 }}>{p.mono}</div>
                  <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 15, color: '#F5F7FA', marginBottom: 6 }}>{p.label}</div>
                  <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 12, color: '#666A73', lineHeight: 1.55 }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── WHY KASPIX ─────────────────────────────────────────────────
function WhySection() {
  const cards = [
    {
      num: '01',
      title: 'Local, low-power, deterministic intelligence.',
      body: 'Built for environments where the current stack is structurally unfit — where cloud connectivity is absent, power budgets are measured in milliwatts, and timing is non-negotiable.',
      accent: '#870000',
    },
    {
      num: '02',
      title: 'Manufacturing portability.',
      body: 'Designed around broader physical implementation and manufacturing pathways — from mature-node CMOS to discrete builds to custom substrates.',
      accent: '#870000',
    },
    {
      num: '03',
      title: 'Robust physical inference.',
      body: 'Built to tolerate hardware non-idealities — drift, noise, manufacturing variation. This shortens the path from model design to operational physical system.',
      accent: '#870000',
    },
  ];

  return (
    <section data-screen-label="04 Why Kaspix" style={{ background: '#0E0E10', padding: '120px 0', borderTop: '1px solid rgba(199,203,209,0.06)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>
        <div className="reveal" style={{ marginBottom: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ width: 20, height: 1, background: '#870000' }} />
            <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>Advantages</span>
          </div>
          <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F5F7FA' }}>Why Kaspix.</h2>
        </div>

        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
          {cards.map((c, i) => (
            <div key={i} style={{ background: '#1A1B1F', border: '1px solid rgba(199,203,209,0.08)', borderRadius: 4, padding: '40px 36px', transition: 'border-color 200ms, box-shadow 200ms', cursor: 'default' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(199,203,209,0.18)'; e.currentTarget.style.boxShadow='0 4px 24px rgba(0,0,0,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(199,203,209,0.08)'; e.currentTarget.style.boxShadow='none'; }}
            >
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: '#870000', letterSpacing: '0.08em', marginBottom: 28 }}>{c.num}</div>
              <div style={{ width: 28, height: 2, background: '#870000', marginBottom: 24 }} />
              <h3 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 22, color: '#F5F7FA', lineHeight: 1.25, marginBottom: 16, textWrap: 'pretty' }}>{c.title}</h3>
              <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 14, color: '#666A73', lineHeight: 1.75 }}>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── THE AGENT ──────────────────────────────────────────────────
function AgentSection() {

  return (
    <section data-screen-label="05 Agent" style={{ background: '#1A1B1F', padding: '120px 0', borderTop: '1px solid rgba(199,203,209,0.06)', position: 'relative', overflow: 'hidden' }}>
      <div className="grid-texture" style={{ opacity: 0.4 }} />
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          {/* Left — copy */}
          <div className="reveal">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 20, height: 1, background: '#870000' }} />
              <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>Interface</span>
            </div>
            <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F5F7FA', marginBottom: 20, textWrap: 'pretty' }}>
              The Kaspix Agent.
            </h2>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 16, color: '#666A73', lineHeight: 1.75, marginBottom: 40 }}>
              The first interface for turning system constraints into deployable physical AI. Describe your system, signal, or constraint — and get a path to physical deployment, including instantiation and manufacturing fit.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { step: '01', label: 'Input constraints', desc: 'Signal type, power budget, operating environment, connectivity.' },
                { step: '02', label: 'Guided deployment path', desc: 'The Agent maps your requirements to a physical implementation strategy.' },
                { step: '03', label: 'Physical implementation fit', desc: 'Receive a viable path from model to manufacturable system.' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: '#870000', paddingTop: 2, flexShrink: 0 }}>{s.step}</div>
                  <div>
                    <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 15, color: '#F5F7FA', marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#666A73', lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Agent UI screenshot mockup */}
          <div className="reveal">
            {/* Browser chrome mockup frame */}
            <div style={{ background: '#111113', border: '1px solid rgba(199,203,209,0.12)', borderRadius: 8, overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(135,0,0,0.15)' }}>
              {/* Window chrome bar */}
              <div style={{ background: '#0E0E10', borderBottom: '1px solid rgba(199,203,209,0.07)', padding: '11px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2A2C31' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2A2C31' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2A2C31' }} />
                </div>
                <div style={{ flex: 1, background: '#1A1B1F', border: '1px solid rgba(199,203,209,0.08)', borderRadius: 4, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(135,0,0,0.6)' }} />
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#666A73', letterSpacing: '0.04em' }}>agent.kaspix.com</span>
                </div>
              </div>
              {/* Screenshot */}
              <img
                src="assets/agent-ui.png"
                alt="Kaspix Agent interface"
                style={{ display: 'block', width: '100%', height: 'auto' }}
              />
            </div>
            <div style={{ marginTop: 12, fontFamily: "'Open Sans',sans-serif", fontSize: 11, color: '#666A73', textAlign: 'right', letterSpacing: '0.04em' }}>Prototype interface — early access</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── WAITLIST ───────────────────────────────────────────────────
function WaitlistSection() {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [context, setContext] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section data-screen-label="06 Waitlist" style={{ background: '#0E0E10', padding: '140px 40px', borderTop: '1px solid rgba(199,203,209,0.06)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 70% at 50% 100%, rgba(135,0,0,0.09), transparent)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative' }} className="reveal">
        {/* Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 28 }}>
          <div style={{ width: 20, height: 1, background: '#870000' }} />
          <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>Early Access</span>
          <div style={{ width: 20, height: 1, background: '#870000' }} />
        </div>

        {!submitted ? (<>
          <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.05, letterSpacing: '-0.03em', color: '#F5F7FA', textAlign: 'center', marginBottom: 16, textWrap: 'pretty' }}>
            See how AI expands<br />beyond the cloud.
          </h2>
          <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 15, color: '#666A73', lineHeight: 1.7, textAlign: 'center', marginBottom: 48, maxWidth: 480, margin: '0 auto 48px' }}>
            Join the Kaspix waitlist to explore local, low-power, deterministic intelligence for real-world physical systems.
          </p>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Work email" required
                style={{ background: '#1A1B1F', border: '1px solid rgba(199,203,209,0.12)', borderRadius: 4, padding: '14px 18px', fontFamily: "'Open Sans',sans-serif", fontSize: 14, color: '#F5F7FA', outline: 'none', transition: 'border-color 150ms' }}
                onFocus={e => e.target.style.borderColor='rgba(135,0,0,0.5)'}
                onBlur={e => e.target.style.borderColor='rgba(199,203,209,0.12)'}
              />
              <input value={company} onChange={e => setCompany(e.target.value)} type="text" placeholder="Company"
                style={{ background: '#1A1B1F', border: '1px solid rgba(199,203,209,0.12)', borderRadius: 4, padding: '14px 18px', fontFamily: "'Open Sans',sans-serif", fontSize: 14, color: '#F5F7FA', outline: 'none', transition: 'border-color 150ms' }}
                onFocus={e => e.target.style.borderColor='rgba(135,0,0,0.5)'}
                onBlur={e => e.target.style.borderColor='rgba(199,203,209,0.12)'}
              />
            </div>
            <input value={context} onChange={e => setContext(e.target.value)} type="text" placeholder="What are you trying to build?"
              style={{ background: '#1A1B1F', border: '1px solid rgba(199,203,209,0.12)', borderRadius: 4, padding: '14px 18px', fontFamily: "'Open Sans',sans-serif", fontSize: 14, color: '#F5F7FA', outline: 'none', transition: 'border-color 150ms' }}
              onFocus={e => e.target.style.borderColor='rgba(135,0,0,0.5)'}
              onBlur={e => e.target.style.borderColor='rgba(199,203,209,0.12)'}
            />
            <button type="submit" style={{ background: '#870000', color: '#F5F7FA', border: 'none', borderRadius: 4, padding: '16px', fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: '0.06em', cursor: 'pointer', marginTop: 4, boxShadow: '0 0 32px rgba(135,0,0,0.3)', transition: 'background 150ms' }}
              onMouseEnter={e => e.target.style.background='#A30000'}
              onMouseLeave={e => e.target.style.background='#870000'}
            >Join the Waitlist</button>
          </form>
          <p style={{ textAlign: 'center', fontFamily: "'Open Sans',sans-serif", fontSize: 11, color: '#2A2C31', marginTop: 16 }}>For design partners, investors, and early engineering collaborators.</p>
        </>) : (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <div style={{ width: 40, height: 40, border: '1px solid rgba(135,0,0,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', background: 'rgba(135,0,0,0.08)' }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9l4.5 4.5L15 5" stroke="#870000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 28, color: '#F5F7FA', marginBottom: 12 }}>You're on the list.</h3>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 14, color: '#666A73', lineHeight: 1.7 }}>We'll be in touch as early access expands. In the meantime, explore the deployment model.</p>
          </div>
        )}
      </div>
    </section>
  );
}

// ── CORE INSIGHT ───────────────────────────────────────────────
function CoreInsightSection() {
  const pillars = [
    {
      num: '1 —',
      title: 'Gradient-free training.',
      body: 'Standard backpropagation is poorly matched to analog physical systems. Kaspix uses training methods designed for the physics of the substrate.',
    },
    {
      num: '2 —',
      title: 'Robust physical architectures.',
      body: 'The system is designed to tolerate drift, noise, and manufacturing variation — the practical realities of physical deployment at scale.',
    },
    {
      num: '3 —',
      title: 'Multiple implementation paths.',
      body: 'From custom substrates and discrete builds to mature-node CMOS and scalable manufacturing routes. Flexibility without sacrificing determinism.',
    },
  ];

  return (
    <section data-screen-label="07 Core Insight" style={{ background: '#111113', padding: '120px 0', borderTop: '1px solid rgba(199,203,209,0.06)', position: 'relative', overflow: 'hidden' }}>
      <div className="grid-texture" />
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96, alignItems: 'start' }}>
          {/* Left — core axiom */}
          <div className="reveal">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 20, height: 1, background: '#870000' }} />
              <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>The Core Insight</span>
            </div>
            <div style={{ marginBottom: 40 }}>
              {['AI is math.', 'Math does not need a GPU.', 'We compile it directly into physical substrates.'].map((line, i) => (
                <div key={i} style={{ fontFamily: "'Karla',sans-serif", fontWeight: i < 2 ? 700 : 800, fontSize: 'clamp(22px, 2.5vw, 32px)', color: i === 2 ? '#F5F7FA' : '#666A73', lineHeight: 1.2, marginBottom: 4 }}>
                  {line}
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 15, color: '#666A73', lineHeight: 1.75 }}>
              This enables AI deployment where digital-only architectures fall short under power, latency, and connectivity constraints.
            </p>

            {/* Visual — abstract circuit/substrate */}
            <div style={{ marginTop: 48, position: 'relative', height: 160 }}>
              <svg width="100%" height="160" viewBox="0 0 500 160" fill="none" style={{ overflow: 'visible' }}>
                {/* Grid substrate */}
                {[0,1,2,3,4,5,6,7,8,9].map(i => (
                  <line key={`h${i}`} x1="0" y1={i*18} x2="500" y2={i*18} stroke="rgba(199,203,209,0.04)" strokeWidth="1"/>
                ))}
                {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i => (
                  <line key={`v${i}`} x1={i*32} y1="0" x2={i*32} y2="160" stroke="rgba(199,203,209,0.04)" strokeWidth="1"/>
                ))}
                {/* Signal traces */}
                <path d="M0 80 L64 80 L64 40 L128 40 L128 80 L192 80" stroke="#870000" strokeWidth="1.5" fill="none"/>
                <path d="M192 80 L256 80 L256 120 L320 120 L320 80 L384 80" stroke="#870000" strokeWidth="1.5" fill="none"/>
                <path d="M384 80 L448 80 L448 40 L500 40" stroke="#870000" strokeWidth="1" fill="none" strokeDasharray="4 3"/>
                {/* Nodes */}
                {[[64,40],[128,80],[192,80],[256,120],[320,80],[384,80],[448,40]].map(([x,y],i) => (
                  <circle key={i} cx={x} cy={y} r="3.5" fill="#0E0E10" stroke="#870000" strokeWidth="1.5"/>
                ))}
                {/* Labels */}
                <text x="10" y="75" fontFamily="JetBrains Mono" fontSize="9" fill="#666A73">INPUT</text>
                <text x="415" y="75" fontFamily="JetBrains Mono" fontSize="9" fill="#00B7C7">OUTPUT</text>
              </svg>
            </div>
          </div>

          {/* Right — why Kaspix can do this */}
          <div className="reveal">
            <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#666A73', marginBottom: 32 }}>Why Kaspix can do this</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {pillars.map((p, i) => (
                <div key={i} style={{ padding: '28px 0', borderBottom: i < pillars.length - 1 ? '1px solid rgba(199,203,209,0.07)' : 'none', display: 'flex', gap: 20 }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: '#870000', flexShrink: 0, paddingTop: 2, minWidth: 32 }}>{p.num}</div>
                  <div>
                    <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 18, color: '#F5F7FA', marginBottom: 8 }}>{p.title}</div>
                    <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 14, color: '#666A73', lineHeight: 1.7 }}>{p.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ─────────────────────────────────────────────────────
function Footer() {
  const cols = {
    Technology: ['How It Works', 'Compiler', 'Hardware', 'Certification'],
    Applications: ['Industrial', 'Battery Systems', 'Defense', 'Health'],
    Company: ['About', 'Careers', 'News', 'Contact'],
    Resources: ['Documentation', 'Research', 'Partners', 'Security'],
  };

  return (
    <footer style={{ background: '#0E0E10', borderTop: '1px solid rgba(199,203,209,0.06)' }}>
      {/* Footer statement band */}
      <div style={{ borderBottom: '1px solid rgba(199,203,209,0.06)', padding: '64px 40px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 48 }}>
          <p style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 'clamp(20px, 2.5vw, 32px)', color: '#F5F7FA', lineHeight: 1.25, maxWidth: 600, letterSpacing: '-0.01em', textWrap: 'pretty' }}>
            Not just a new chip concept.<br />
            <span style={{ color: '#666A73' }}>A new path from model to physical deployment.</span>
          </p>
          <button style={{ flexShrink: 0, fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', background: '#870000', color: '#F5F7FA', border: 'none', borderRadius: 3, padding: '14px 30px', cursor: 'pointer', transition: 'background 150ms', boxShadow: '0 0 24px rgba(135,0,0,0.25)' }}
            onMouseEnter={e => e.target.style.background='#A30000'}
            onMouseLeave={e => e.target.style.background='#870000'}
          >Request Access</button>
        </div>
      </div>

      {/* Links grid */}
      <div style={{ padding: '56px 40px 40px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 48, marginBottom: 56 }}>
            <div>
              <img src="assets/kaspix-logo-white.png" alt="Kaspix" style={{ height: 22, marginBottom: 18, display: 'block' }} />
              <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#666A73', lineHeight: 1.7, maxWidth: 220 }}>Physical AI infrastructure. Intelligence compiled into the physical world.</p>
            </div>
            {Object.entries(cols).map(([group, items]) => (
              <div key={group}>
                <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#666A73', marginBottom: 16 }}>{group}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {items.map(item => (
                    <a key={item} href="#" style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#2A2C31', textDecoration: 'none', transition: 'color 150ms', color: '#666A73' }}
                      onMouseEnter={e => e.target.style.color='#C7CBD1'}
                      onMouseLeave={e => e.target.style.color='#666A73'}
                    >{item}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(199,203,209,0.07)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 12, color: '#666A73' }}>© 2026 Kaspix, Inc. All rights reserved.</span>
            <div style={{ display: 'flex', gap: 24 }}>
              {['Privacy', 'Terms', 'Security'].map(item => (
                <a key={item} href="#" style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 12, color: '#666A73', textDecoration: 'none', transition: 'color 150ms' }}
                  onMouseEnter={e => e.target.style.color='#C7CBD1'}
                  onMouseLeave={e => e.target.style.color='#666A73'}
                >{item}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── APP ────────────────────────────────────────────────────────
export default function PrintPage() {
  useReveal();
  
  // Auto-print after everything loads
  useEffect(() => {
    document.fonts.ready.then(() => {
      setTimeout(() => {
        window.print();
      }, 500);
    });
  }, []);

  // Tweaks
  useEffect(() => {
    const panel = document.getElementById('tweaks-panel');
    const accentSel = document.getElementById('tweak-accent');
    const heroRange = document.getElementById('tweak-hero-size');
    const typeSel = document.getElementById('tweak-type');

    function applyTweaks() {
      // accent color swap
      const accent = accentSel.value;
      document.querySelectorAll('[data-tweakable-accent]').forEach(el => {
        el.style.color = accent;
      });
    }

    accentSel.addEventListener('change', applyTweaks);

    const listener = (e) => {
      if (e.data?.type === '__activate_edit_mode') panel.classList.add('visible');
      if (e.data?.type === '__deactivate_edit_mode') panel.classList.remove('visible');
    };
    window.addEventListener('message', listener);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', listener);
  }, []);

  return (
    <>
      <style>{PAGE_CSS}</style>
      {/* Original edit-mode tweaks panel */}
      <div id="tweaks-panel">
      <h4>Tweaks</h4>
      <div className="tweak-row">
      <label>Hero spacing</label>
      <input type="range" id="tweak-hero-size" min="80" max="120" defaultValue="100" step="5" />
      </div>
      <div className="tweak-row">
      <label>Accent color</label>
      <select id="tweak-accent">
      <option value="#870000">Kaspix Red</option>
      <option value="#00B7C7">Cyan</option>
      <option value="#2F6BFF">Signal Blue</option>
      </select>
      </div>
      <div className="tweak-row">
      <label>Type scale</label>
      <select id="tweak-type">
      <option value="default">Default</option>
      <option value="compact">Compact</option>
      <option value="large">Large</option>
      </select>
      </div>
      </div>

      <Nav />
      <Hero />
      <DiagramTransition />
      <MarketSection />
      <DeploymentSection />
      <WhySection />
      <AgentSection />
      <WaitlistSection />
      <CoreInsightSection />
      <Footer />
    </>
  );
}

