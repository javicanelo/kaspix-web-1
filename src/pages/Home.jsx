import { useState, useEffect, useRef, useCallback } from 'react';

const PAGE_CSS = "\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Light.ttf') format('truetype'); font-weight: 300; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Regular.ttf') format('truetype'); font-weight: 400; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Medium.ttf') format('truetype'); font-weight: 500; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-SemiBold.ttf') format('truetype'); font-weight: 600; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Bold.ttf') format('truetype'); font-weight: 700; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-ExtraBold.ttf') format('truetype'); font-weight: 800; }\n\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\nhtml { scroll-behavior: smooth; font-size: 16px; }\nbody { background: #0E0E10; color: #F5F7FA; font-family: 'Open Sans', sans-serif; -webkit-font-smoothing: antialiased; }\n::selection { background: rgba(135,0,0,0.4); color: #F5F7FA; }\n::-webkit-scrollbar { width: 5px; }\n::-webkit-scrollbar-track { background: #0E0E10; }\n::-webkit-scrollbar-thumb { background: #2A2C31; border-radius: 3px; }\n\n/* Tweaks panel */\n#tweaks-panel {\n  display: none;\n  position: fixed;\n  bottom: 24px; right: 24px;\n  background: #1A1B1F;\n  border: 1px solid rgba(199,203,209,0.15);\n  border-radius: 6px;\n  padding: 20px;\n  z-index: 9999;\n  width: 260px;\n  box-shadow: 0 8px 32px rgba(0,0,0,0.6);\n}\n#tweaks-panel.visible { display: block; }\n#tweaks-panel h4 {\n  font-family: 'Karla', sans-serif;\n  font-size: 11px; font-weight: 700;\n  letter-spacing: 0.12em; text-transform: uppercase;\n  color: #666A73; margin-bottom: 16px;\n}\n.tweak-row { margin-bottom: 14px; }\n.tweak-row label {\n  display: block; font-size: 11px; color: #666A73;\n  font-family: 'Open Sans', sans-serif; margin-bottom: 6px;\n  text-transform: uppercase; letter-spacing: 0.08em;\n}\n.tweak-row input[type=range] { width: 100%; accent-color: #870000; }\n.tweak-row select {\n  width: 100%; background: #0E0E10; border: 1px solid rgba(199,203,209,0.15);\n  color: #C7CBD1; font-family: 'Open Sans', sans-serif; font-size: 12px;\n  padding: 6px 8px; border-radius: 3px; cursor: pointer;\n}\n\n/* scroll reveal */\n.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0,0,0.2,1), transform 0.5s cubic-bezier(0,0,0.2,1); }\n.reveal.visible { opacity: 1; transform: none; }\n\n/* section grid texture */\n.grid-texture {\n  position: absolute; inset: 0; pointer-events: none;\n  background-image: linear-gradient(rgba(199,203,209,0.03) 1px, transparent 1px),\n                    linear-gradient(90deg, rgba(199,203,209,0.03) 1px, transparent 1px);\n  background-size: 48px 48px;\n}\n";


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
    { label: 'Agent', href: 'agent.html', active: false },
    { label: 'Technology', href: 'technology.html', active: false },
    { label: 'Applications', href: 'applications.html', active: false },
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
            Sovereign Physical <br />AI Infrastructure.<br />
          </h1>

          {/* Sub */}
          <p style={{
            fontFamily: "'Open Sans',sans-serif", fontSize: 15,
            color: '#666A73', lineHeight: 1.75, marginBottom: 44,
          }}>
            The foundation layer for physical AI that lives in the physical world.</p>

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


// ── MARKET OPPORTUNITY ─────────────────────────────────────────
function MarketSection() {
  return (
    <section data-screen-label="02 Market" style={{ background: '#0E0E10', padding: '120px 0', borderTop: '1px solid rgba(199,203,209,0.06)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>
        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 20, height: 1, background: '#870000' }} />
              <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>I - The shift</span>
            </div>
            <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F5F7FA', marginBottom: 24, textWrap: 'pretty' }}>
              Digital had to become infinite to compute through matter. That infinity is now too expensive.
            </h2>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 16, color: '#666A73', lineHeight: 1.75 }}>
              The physical world is messy. Signals drift. Components age. Noise is everywhere. To build computation on top of that mess, the digital paradigm did something extraordinary — it built layer upon layer of abstraction until the imperfection of matter became invisible.
            </p>
          </div>
          <div>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 16, color: '#666A73', lineHeight: 1.75, marginBottom: 32 }}>
              That abstraction is what made modern AI possible. It is also why every additional unit of intelligence today is bought at a steeper price — in watts, dollars, foundry capacity, and supply chain risk. The next era of AI cannot be paid for at this rate.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Industrial systems', 'Battery & BMS', 'Defense', 'Health monitoring'].map((tag, i) => (
                <span key={i} style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#666A73', border: '1px solid rgba(199,203,209,0.12)', borderRadius: 2, padding: '5px 12px' }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── WHAT KASPIX IS ───────────────────────────────────────────────
function CoreInsightSection() {
  const pillars = [
    {
      num: '1 —',
      title: 'A new design primitive',
      body: 'Describe a function, manufacture the component. No coprocessor pipeline. No firmware certification cycle.',
    },
    {
      num: '2 —',
      title: 'Substrate freedom',
      body: 'PCB, thick-film, printed electronics, mature-node CMOS. Same model, multiple manufacturing backends.',
    },
    {
      num: '3 —',
      title: 'Software-speed iteration on hardware',
      body: 'Specifications change → re-train weights → re-flash the same physical block. Days, not months.',
    },
    {
      num: '4 —',
      title: 'Robustness by mathematics',
      body: 'Component drift, aging, and thermal variation are training inputs — not field failures.',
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
              <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>II - What Kaspix Is</span>
            </div>
            <div style={{ marginBottom: 40 }}>
              {['The foundation layer where', 'intelligence becomes matter.'].map((line, i) => (
                <div key={i} style={{ fontFamily: "'Karla',sans-serif", fontWeight: i < 2 ? 700 : 800, fontSize: 'clamp(22px, 2.5vw, 32px)', color: i === 2 ? '#F5F7FA' : '#666A73', lineHeight: 1.2, marginBottom: 4 }}>
                  {line}
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 15, color: '#666A73', lineHeight: 1.75 }}>
              Kaspix is not a chip. It is the layer beneath them — a framework that compiles AI models directly into manufacturable physical circuits. Robust by mathematics. Deployable on any substrate. What every product company gets when they build on Kaspix:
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
            <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>III - The agent</span>
          </div>
          <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F5F7FA', maxWidth: 640, marginBottom: 20, textWrap: 'pretty' }}>
            The Agent — where the framework becomes usable.
          </h2>
          <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 16, color: '#666A73', lineHeight: 1.75, maxWidth: 520 }}>
            The Kaspix Agent is the first place to experience this new way of building AI. Specify the function your product needs. The Agent compiles it into a manufacturable analog circuit — choosing the substrate, mapping the weights, generating the design files. Not a demo. Not a sandbox. The actual entry point to physical AI.
          </p>
        </div>

        {/* 3-step flow */}
        <div className="reveal" style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 48px 1fr 48px 1fr', alignItems: 'center', gap: 0 }}>
            {/* Step 1 */}
            <div style={{ background: '#0E0E10', border: '1px solid rgba(199,203,209,0.1)', borderRadius: 4, padding: '28px 32px' }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#870000', letterSpacing: '0.1em', marginBottom: 14 }}>01</div>
              <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 20, color: '#F5F7FA', marginBottom: 10 }}>Specify</div>
              <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#666A73', lineHeight: 1.6 }}>
                Function · signals · power budget · environment · certification target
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
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginBottom: 14 }}>02</div>
                <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 20, color: '#FFFFFF', marginBottom: 10 }}>Compile</div>
                <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
                  Convex training · pathway selection · physical mapping · variation analysis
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
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#00B7C7', letterSpacing: '0.1em', marginBottom: 14 }}>03</div>
              <div style={{ fontFamily: "'Karla',sans-serif", fontWeight: 700, fontSize: 20, color: '#F5F7FA', marginBottom: 10 }}>Manufacture</div>
              <div style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#666A73', lineHeight: 1.6 }}>
                Design files · manufacturing fit report · ready for production
              </div>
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
      title: 'The energy wall',
      body: 'Frontier training and edge inference both hit thermal and grid limits digital cannot scale past.',
      accent: '#870000',
    },
    {
      num: '02',
      title: 'The foundry wall',
      body: 'Advanced silicon is concentrated in a fragile geography. Every product company knows this. Every government does too.',
      accent: '#870000',
    },
    {
      num: '03',
      title: 'The lifecycle wall',
      body: 'Industrial, defense, and infrastructure systems need decades of supply continuity. Digital chips obsolete in five years cannot serve them.',
      accent: '#870000',
    },
  ];

  return (
    <section data-screen-label="04 Why Kaspix" style={{ background: '#0E0E10', padding: '120px 0', borderTop: '1px solid rgba(199,203,209,0.06)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>
        <div className="reveal" style={{ marginBottom: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ width: 20, height: 1, background: '#870000' }} />
            <span style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#870000' }}>V - Why now</span>
          </div>
          <h2 style={{ fontFamily: "'Karla',sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F5F7FA' }}>Three walls. One paradigm. Closing simultaneously.</h2>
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


// ── FOOTER ─────────────────────────────────────────────────────
function Footer() {
  const cols = {
    Platform: ['Agent', 'Technology', 'Applications'],
    Company: ['About Kaspix', 'Team'],
    Contact: ['hello@kaspix.ai'],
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
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 56 }}>
            <div>
              <img src="assets/kaspix-logo-white.png" alt="Kaspix" style={{ height: 22, marginBottom: 18, display: 'block' }} />
              <p style={{ fontFamily: "'Open Sans',sans-serif", fontSize: 13, color: '#666A73', lineHeight: 1.7, maxWidth: 220 }}>The foundation layer for physical AI that lives in the physical world.</p>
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
export default function Home() {
  useReveal();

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
      <MarketSection />
      <CoreInsightSection />
      <DeploymentSection />
      <WhySection />
      <WaitlistSection />
      <Footer />
    </>
  );
}

