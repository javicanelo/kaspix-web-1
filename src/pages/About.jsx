import { usePageEffects } from '../hooks/usePageEffects.js';

const PAGE_CSS = "\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Light.ttf') format('truetype'); font-weight: 300; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Regular.ttf') format('truetype'); font-weight: 400; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Medium.ttf') format('truetype'); font-weight: 500; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-SemiBold.ttf') format('truetype'); font-weight: 600; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Bold.ttf') format('truetype'); font-weight: 700; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-ExtraBold.ttf') format('truetype'); font-weight: 800; }\n\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\nhtml { scroll-behavior: smooth; font-size: 16px; }\nbody { background: #0E0E10; color: #F5F7FA; font-family: 'Open Sans', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }\n::selection { background: rgba(135,0,0,0.4); color: #F5F7FA; }\n::-webkit-scrollbar { width: 5px; }\n::-webkit-scrollbar-track { background: #0E0E10; }\n::-webkit-scrollbar-thumb { background: #2A2C31; border-radius: 3px; }\na { color: inherit; }\n\n.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0,0,0.2,1), transform 0.5s cubic-bezier(0,0,0.2,1); }\n.reveal.visible { opacity: 1; transform: none; }\n\n.grid-texture {\n  position: absolute; inset: 0; pointer-events: none;\n  background-image: linear-gradient(rgba(199,203,209,0.03) 1px, transparent 1px),\n                    linear-gradient(90deg, rgba(199,203,209,0.03) 1px, transparent 1px);\n  background-size: 48px 48px;\n}\n\n/* ── NAV ─────────────────────────────────────────────────── */\n.kx-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 200; background: transparent; border-bottom: 1px solid transparent; transition: all 220ms cubic-bezier(0,0,0.2,1); }\n.kx-nav.scrolled { background: rgba(14,14,16,0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom-color: rgba(199,203,209,0.07); }\n.kx-nav-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; height: 68px; display: flex; align-items: center; justify-content: space-between; }\n.kx-nav-logo { display: block; }\n.kx-nav-logo img { height: 26px; display: block; }\n.kx-nav-links { display: flex; gap: 36px; align-items: center; }\n.kx-nav-links a { font-family: 'Open Sans', sans-serif; font-size: 14px; font-weight: 600; color: #666A73; text-decoration: none; letter-spacing: 0.01em; padding-bottom: 2px; transition: color 150ms; }\n.kx-nav-links a:hover { color: #F5F7FA; }\n.kx-nav-links a.active { color: #F5F7FA; border-bottom: 1px solid #870000; }\n.kx-nav-cta { font-family: 'Karla', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; background: #870000; color: #F5F7FA; border: none; border-radius: 3px; padding: 10px 22px; cursor: pointer; transition: background 150ms; text-decoration: none; }\n.kx-nav-cta:hover { background: #A30000; }\n\n/* ── HERO ────────────────────────────────────────────────── */\n.about-hero {\n  position: relative;\n  padding: 180px 40px 110px;\n  background: #0E0E10;\n  overflow: hidden;\n  border-bottom: 1px solid rgba(199,203,209,0.06);\n}\n.about-hero-svg {\n  position: absolute; inset: 0; z-index: 0;\n  width: 100%; height: 100%;\n  opacity: 0.55;\n}\n.about-hero-overlay {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background:\n    radial-gradient(ellipse 60% 80% at 50% 50%, rgba(14,14,16,0.4), rgba(14,14,16,0.94)),\n    linear-gradient(180deg, rgba(14,14,16,0.7) 0%, rgba(14,14,16,0.4) 40%, rgba(14,14,16,0.96) 100%);\n}\n.about-hero-tint {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background: radial-gradient(ellipse 50% 50% at 50% 60%, rgba(135,0,0,0.16), transparent 70%);\n  mix-blend-mode: screen;\n}\n.about-hero-grid {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0.5;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.04) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.about-hero-inner {\n  position: relative; z-index: 2;\n  max-width: 920px; margin: 0 auto; text-align: center;\n}\n.about-hero-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.about-hero-eyebrow::before, .about-hero-eyebrow::after { content: ''; width: 24px; height: 1px; background: #870000; }\n.about-hero h1 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(34px, 4.4vw, 60px);\n  line-height: 1.06; letter-spacing: -0.025em;\n  color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.about-hero h1 em {\n  font-style: normal; color: #870000; font-weight: 800;\n}\n.about-hero-sub {\n  font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.7;\n  color: #C7CBD1; max-width: 660px; margin: 0 auto 36px;\n}\n.about-hero-meta {\n  display: flex; justify-content: center; gap: 36px; flex-wrap: wrap;\n  margin-top: 36px; padding-top: 28px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #666A73;\n  max-width: 760px; margin-left: auto; margin-right: auto;\n}\n.about-hero-meta span::before { content: '— '; color: #870000; }\n\n/* ── SECTIONS ────────────────────────────────────────────── */\n.kx-section { padding: 120px 0; border-top: 1px solid rgba(199,203,209,0.06); position: relative; }\n.kx-section.alt { background: #1A1B1F; }\n.kx-section-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; position: relative; }\n\n.kx-eyebrow { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }\n.kx-eyebrow::before { content: ''; width: 20px; height: 1px; background: #870000; }\n.kx-eyebrow span { font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.16em; color: #870000; }\n.kx-h2 { font-family: 'Karla', sans-serif; font-weight: 800; font-size: clamp(28px, 3.5vw, 44px); line-height: 1.1; letter-spacing: -0.02em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty; max-width: 820px; }\n.kx-h2 em { font-style: normal; color: #870000; font-weight: 800; }\n.kx-lede { font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.75; color: #666A73; max-width: 620px; }\n.kx-lede strong { color: #C7CBD1; font-weight: 600; }\n\n/* ── MISSION ─────────────────────────────────────────────── */\n.mission-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 64px;\n  margin-top: 56px;\n  align-items: start;\n}\n.mission-prose p {\n  font-family: 'Open Sans', sans-serif; font-size: 15.5px; line-height: 1.85;\n  color: #C7CBD1; margin-bottom: 18px;\n}\n.mission-prose p strong { color: #F5F7FA; font-weight: 600; }\n.mission-prose p:last-child { margin-bottom: 0; }\n\n.mission-side {\n  display: flex; flex-direction: column; gap: 24px;\n  position: sticky; top: 100px;\n}\n.mission-card {\n  background: #0E0E10;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-top: 2px solid #870000;\n  border-radius: 4px;\n  padding: 28px 28px 26px;\n  transition: transform 200ms cubic-bezier(0,0,0.2,1), border-color 200ms;\n}\n.kx-section.alt .mission-card { background: #111113; }\n.mission-card:hover { transform: translateY(-3px); border-color: rgba(199,203,209,0.18); border-top-color: #A30000; }\n.mission-card-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 12px; font-weight: 500;\n}\n.mission-card h4 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 17px;\n  color: #F5F7FA; margin-bottom: 10px; letter-spacing: -0.005em; line-height: 1.3;\n}\n.mission-card p {\n  font-family: 'Open Sans', sans-serif; font-size: 13.5px; line-height: 1.65;\n  color: #C7CBD1;\n}\n\n.mission-pullquote {\n  margin-top: 64px; padding: 36px 40px;\n  background: rgba(135,0,0,0.06);\n  border: 1px solid rgba(135,0,0,0.25);\n  border-left: 3px solid #870000;\n  border-radius: 4px;\n  max-width: 880px;\n}\n.mission-pullquote-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.mission-pullquote p {\n  font-family: 'Karla', sans-serif; font-weight: 600;\n  font-size: clamp(20px, 2.2vw, 28px); line-height: 1.35;\n  color: #F5F7FA; letter-spacing: -0.01em; text-wrap: pretty;\n}\n.mission-pullquote p strong { color: #870000; font-weight: 700; }\n\n/* ── TEAM ────────────────────────────────────────────────── */\n.team-intro {\n  max-width: 620px;\n  margin-bottom: 64px;\n}\n.team-intro p {\n  font-family: 'Open Sans', sans-serif; font-size: 15.5px; line-height: 1.75;\n  color: #C7CBD1;\n}\n\n.team-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 56px 32px;\n}\n.team-grid.advisors {\n  grid-template-columns: repeat(4, 1fr);\n  margin-top: 64px; padding-top: 56px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n}\n.advisors-label {\n  grid-column: 1 / -1;\n  display: flex; align-items: center; gap: 12px;\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #870000;\n  margin-bottom: 0; font-weight: 500;\n}\n.advisors-label::before { content: ''; width: 20px; height: 1px; background: #870000; }\n\n.member {\n  display: flex; flex-direction: column; align-items: center; text-align: center;\n  transition: transform 220ms cubic-bezier(0,0,0.2,1);\n}\n.member-portrait {\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  margin-bottom: 22px;\n  border-radius: 50%;\n  overflow: hidden;\n  background: #1A1B1F;\n  border: 1px solid rgba(199,203,209,0.1);\n  position: relative;\n  transition: border-color 220ms cubic-bezier(0,0,0.2,1), box-shadow 220ms cubic-bezier(0,0,0.2,1);\n}\n.member-portrait::after {\n  content: ''; position: absolute; inset: 0;\n  background: linear-gradient(180deg, transparent 60%, rgba(14,14,16,0.4));\n  pointer-events: none;\n}\n.member-portrait img {\n  width: 100%; height: 100%; object-fit: cover; display: block;\n  transition: filter 220ms cubic-bezier(0,0,0.2,1);\n  filter: saturate(0.92) contrast(1.02);\n}\n.member:hover .member-portrait {\n  border-color: rgba(135,0,0,0.5);\n  box-shadow: 0 0 32px rgba(135,0,0,0.22);\n}\n.member:hover .member-portrait img {\n  filter: saturate(1.04) contrast(1.06);\n}\n.member-role {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  font-weight: 500; text-transform: uppercase; letter-spacing: 0.16em;\n  color: #870000; margin-bottom: 10px;\n}\n.member-name {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 19px;\n  letter-spacing: -0.01em; color: #F5F7FA; margin-bottom: 12px;\n  line-height: 1.2;\n}\n.member-bio {\n  font-family: 'Open Sans', sans-serif; font-size: 13px; line-height: 1.65;\n  color: #666A73; max-width: 280px;\n}\n\n/* ── WHERE WE ARE ────────────────────────────────────────── */\n.where-grid {\n  display: grid;\n  grid-template-columns: 1fr 1.2fr;\n  gap: 64px;\n  margin-top: 56px;\n  align-items: start;\n}\n.where-block {\n  border-top: 1px solid rgba(199,203,209,0.1);\n  padding-top: 22px;\n}\n.where-block-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.where-block h4 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 22px;\n  color: #F5F7FA; margin-bottom: 14px; letter-spacing: -0.005em; line-height: 1.25;\n}\n.where-block p {\n  font-family: 'Open Sans', sans-serif; font-size: 14.5px; line-height: 1.7;\n  color: #C7CBD1;\n}\n.where-block p + p { margin-top: 8px; }\n.where-block a {\n  color: #F5F7FA; text-decoration: none;\n  border-bottom: 1px solid rgba(135,0,0,0.6);\n  padding-bottom: 1px;\n  transition: color 150ms, border-color 150ms;\n  font-family: 'JetBrains Mono', monospace; font-size: 13px;\n}\n.where-block a:hover { color: #FF6868; border-bottom-color: #870000; }\n.where-stack { display: flex; flex-direction: column; gap: 36px; }\n\n/* ── FINAL CTA ──────────────────────────────────────────── */\n.kx-cta {\n  position: relative; padding: 120px 40px;\n  background: #0A0507;\n  border-top: 1px solid rgba(135,0,0,0.3);\n  border-bottom: 1px solid rgba(135,0,0,0.3);\n  overflow: hidden; text-align: center;\n}\n.kx-cta::before {\n  content: ''; position: absolute; inset: 0;\n  background: radial-gradient(ellipse 60% 110% at 50% 50%, rgba(135,0,0,0.22), transparent 70%);\n  pointer-events: none;\n}\n.kx-cta::after {\n  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0.6;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.025) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.025) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.kx-cta-inner { position: relative; max-width: 760px; margin: 0 auto; }\n.kx-cta-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.kx-cta-eyebrow::before, .kx-cta-eyebrow::after { content: ''; width: 22px; height: 1px; background: #870000; }\n.kx-cta h2 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(36px, 5vw, 60px); line-height: 1.05;\n  letter-spacing: -0.03em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.kx-cta h2 em { font-style: normal; color: #870000; }\n.kx-cta p {\n  font-family: 'Open Sans', sans-serif; font-size: 15px; line-height: 1.7;\n  color: #C7CBD1; margin: 0 auto 36px; max-width: 580px;\n}\n.kx-cta-actions {\n  display: flex; justify-content: center; gap: 16px; flex-wrap: wrap;\n  margin-bottom: 24px;\n}\n.kx-cta-button {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 13px;\n  letter-spacing: 0.1em; text-transform: uppercase;\n  background: #870000; color: #F5F7FA; border: none; border-radius: 3px;\n  padding: 16px 32px; cursor: pointer; text-decoration: none;\n  box-shadow: 0 0 32px rgba(135,0,0,0.4);\n  transition: all 200ms;\n}\n.kx-cta-button:hover { background: #A30000; box-shadow: 0 0 48px rgba(135,0,0,0.55); }\n.kx-cta-button::after { content: '→'; transition: transform 200ms; }\n.kx-cta-button:hover::after { transform: translateX(4px); }\n.kx-cta-ghost {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 13px;\n  letter-spacing: 0.1em; text-transform: uppercase;\n  background: transparent; color: #C7CBD1;\n  border: 1px solid rgba(199,203,209,0.18); border-radius: 3px;\n  padding: 15px 28px; cursor: pointer; text-decoration: none;\n  transition: all 200ms;\n}\n.kx-cta-ghost:hover { color: #F5F7FA; border-color: rgba(199,203,209,0.45); }\n.kx-cta-fineprint {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #666A73;\n}\n\n/* ── FOOTER ─────────────────────────────────────────────── */\n.kx-footer { background: #0E0E10; border-top: 1px solid rgba(199,203,209,0.06); }\n.kx-footer-statement { border-bottom: 1px solid rgba(199,203,209,0.06); padding: 64px 40px; }\n.kx-footer-statement-inner { max-width: 1280px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 48px; }\n.kx-footer-statement p { font-family: 'Karla', sans-serif; font-weight: 700; font-size: clamp(20px, 2.4vw, 30px); color: #F5F7FA; line-height: 1.25; max-width: 600px; letter-spacing: -0.01em; text-wrap: pretty; }\n.kx-footer-statement p span { color: #666A73; }\n.kx-footer-links { padding: 56px 40px 40px; }\n.kx-footer-links-inner { max-width: 1280px; margin: 0 auto; }\n.kx-footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 56px; }\n.kx-footer-brand img { height: 22px; margin-bottom: 18px; display: block; }\n.kx-footer-brand p { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; line-height: 1.7; max-width: 220px; }\n.kx-footer-col h4 { font-family: 'Open Sans', sans-serif; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: #666A73; margin-bottom: 16px; }\n.kx-footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }\n.kx-footer-col a { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-col a:hover { color: #C7CBD1; }\n.kx-footer-bottom { border-top: 1px solid rgba(199,203,209,0.07); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; font-family: 'Open Sans', sans-serif; font-size: 12px; color: #666A73; }\n.kx-footer-bottom .legal { display: flex; gap: 24px; }\n.kx-footer-bottom a { color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-bottom a:hover { color: #C7CBD1; }\n\n/* ── RESPONSIVE ─────────────────────────────────────────── */\n@media (max-width: 1100px) {\n  .team-grid { grid-template-columns: repeat(3, 1fr); }\n  .team-grid.advisors { grid-template-columns: repeat(3, 1fr); }\n}\n@media (max-width: 980px) {\n  .kx-nav-inner { padding: 0 20px; }\n  .kx-nav-links { gap: 16px; }\n  .kx-nav-links a:not(.active) { display: none; }\n  .about-hero { padding: 130px 20px 80px; }\n  .kx-section { padding: 80px 0; }\n  .kx-section-inner { padding: 0 20px; }\n  .mission-grid { grid-template-columns: 1fr; gap: 40px; }\n  .mission-side { position: static; }\n  .where-grid { grid-template-columns: 1fr; gap: 40px; }\n  .team-grid { grid-template-columns: repeat(2, 1fr); gap: 48px 24px; }\n  .team-grid.advisors { grid-template-columns: repeat(2, 1fr); }\n  .kx-cta { padding: 80px 20px; }\n  .kx-footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }\n  .kx-footer-statement-inner { flex-direction: column; align-items: flex-start; gap: 24px; }\n  .kx-footer-bottom { flex-direction: column; gap: 12px; align-items: flex-start; }\n}\n@media (max-width: 560px) {\n  .team-grid { grid-template-columns: 1fr; gap: 56px; }\n  .team-grid.advisors { grid-template-columns: 1fr; }\n  .member-bio { max-width: none; }\n  .mission-pullquote { padding: 28px 24px; }\n}\n";

export default function About() {
  usePageEffects({"navReveal": true});
  return (
    <>
      <style>{PAGE_CSS}</style>
      <header className="kx-nav" id="nav">
<div className="kx-nav-inner">
<a href="index.html" className="kx-nav-logo">
<img src="assets/kaspix-logo-white.png" alt="Kaspix" />
</a>
<nav className="kx-nav-links">
<a href="index.html">Home</a>
<a href="agent.html">Agent</a>
<a href="technology.html">Technology</a>
<a href="applications.html">Applications</a>
<a href="about.html" className="active">About Kaspix</a>
</nav>
<a href="#cta" className="kx-nav-cta">Request Access</a>
</div>
</header>
<main>

<section className="about-hero" data-screen-label="01 Hero">

<svg className="about-hero-svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<radialGradient id="hRedGlow" cx="50%" cy="50%" r="50%">
<stop offset="0%" stopColor="#870000" stopOpacity="0.45"></stop>
<stop offset="100%" stopColor="#870000" stopOpacity="0"></stop>
</radialGradient>
<linearGradient id="hFlow" x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" stopColor="#870000" stopOpacity="0"></stop>
<stop offset="50%" stopColor="#FF3838" stopOpacity="0.55"></stop>
<stop offset="100%" stopColor="#870000" stopOpacity="0"></stop>
</linearGradient>
<filter id="hSoftGlow" x="-50%" y="-50%" width="200%" height="200%">
<feGaussianBlur stdDeviation="2.4" result="b"></feGaussianBlur>
<feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
</filter>
</defs>

<ellipse cx="800" cy="350" rx="640" ry="280" fill="url(#hRedGlow)" opacity="0.55"></ellipse>


<g opacity="0.7">
<circle cx="380" cy="420" r="4" fill="#FF6868"></circle>
<circle cx="320" cy="380" r="3" fill="#C7CBD1"></circle>
<circle cx="430" cy="350" r="3" fill="#C7CBD1"></circle>
<circle cx="360" cy="470" r="3" fill="#C7CBD1"></circle>
<circle cx="280" cy="430" r="3" fill="#C7CBD1"></circle>
<circle cx="450" cy="420" r="3" fill="#C7CBD1"></circle>
<g stroke="rgba(199,203,209,0.15)" strokeWidth="0.6" fill="none">
<line x1="380" y1="420" x2="320" y2="380"></line>
<line x1="380" y1="420" x2="430" y2="350"></line>
<line x1="380" y1="420" x2="360" y2="470"></line>
<line x1="380" y1="420" x2="280" y2="430"></line>
<line x1="380" y1="420" x2="450" y2="420"></line>
<line x1="320" y1="380" x2="430" y2="350"></line>
<line x1="280" y1="430" x2="360" y2="470"></line>
</g>
<text x="280" y="510" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666A73" letterSpacing="2">— LATAM · HW + SW</text>
</g>

<g opacity="0.7">
<circle cx="1220" cy="320" r="4" fill="#FF6868"></circle>
<circle cx="1160" cy="280" r="3" fill="#C7CBD1"></circle>
<circle cx="1290" cy="270" r="3" fill="#C7CBD1"></circle>
<circle cx="1280" cy="370" r="3" fill="#C7CBD1"></circle>
<circle cx="1180" cy="380" r="3" fill="#C7CBD1"></circle>
<circle cx="1320" cy="330" r="3" fill="#C7CBD1"></circle>
<g stroke="rgba(199,203,209,0.15)" strokeWidth="0.6" fill="none">
<line x1="1220" y1="320" x2="1160" y2="280"></line>
<line x1="1220" y1="320" x2="1290" y2="270"></line>
<line x1="1220" y1="320" x2="1280" y2="370"></line>
<line x1="1220" y1="320" x2="1180" y2="380"></line>
<line x1="1220" y1="320" x2="1320" y2="330"></line>
<line x1="1160" y1="280" x2="1290" y2="270"></line>
<line x1="1280" y1="370" x2="1320" y2="330"></line>
</g>
<text x="1180" y="430" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666A73" letterSpacing="2">— US · HW + SW</text>
</g>

<g stroke="url(#hFlow)" strokeWidth="1.2" fill="none" opacity="0.65" filter="url(#hSoftGlow)">
<path d="M 450 420 Q 800 240, 1160 320"></path>
<path d="M 430 350 Q 800 200, 1180 380"></path>
<path d="M 380 420 Q 800 320, 1220 320"></path>
</g>

<g transform="translate(800, 280)">
<circle r="40" fill="#1A0306" stroke="#FF2828" strokeWidth="1" opacity="0.85"></circle>
<circle r="60" fill="none" stroke="rgba(255,40,40,0.2)" strokeWidth="0.6"></circle>
<circle r="80" fill="none" stroke="rgba(255,40,40,0.1)" strokeWidth="0.5"></circle>
<text y="4" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#F5F7FA" letterSpacing="2">MISSION</text>
</g>

<g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666A73" letterSpacing="2" opacity="0.75">
<text x="540" y="160">— AI</text>
<text x="700" y="140">— PHYSICS</text>
<text x="900" y="140">— MATERIALS</text>
<text x="1080" y="160">— MANUFACTURING</text>
<text x="640" y="510">— HARDWARE</text>
<text x="900" y="510">— ECOSYSTEM</text>
</g>

<g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666A73" letterSpacing="2">
<text x="80" y="660" opacity="0.6">— DISTRIBUTED</text>
<text x="760" y="660" opacity="0.6">— ONE MISSION</text>
<text x="1380" y="660" opacity="0.6">— GLOBAL</text>
</g>
</svg>
<div className="about-hero-overlay" aria-hidden="true"></div>
<div className="about-hero-tint" aria-hidden="true"></div>
<div className="about-hero-grid" aria-hidden="true"></div>
<div className="about-hero-inner">
<div className="about-hero-eyebrow">About Kaspix</div>
<h1>The team building the foundation layer for <em>physical AI.</em></h1>
<p className="about-hero-sub">Spanning AI, hardware, physics, materials, manufacturing, and global ecosystem building — compiled into a single mission.</p>
</div>
</section>

<section className="kx-section" data-screen-label="02 Mission">
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>I — Why we exist</span></div>
<h2 className="kx-h2">The products that matter most need intelligence digital <em>cannot deliver.</em></h2>
<div className="mission-grid">
<div className="mission-prose">
<p>The most consequential products of the next decade — in industry, energy, mobility, health — share a problem the digital AI stack cannot solve. They need intelligence that lives where signals are born, runs on milliwatts, survives decades of operation, and ships at the cost of any other manufactured component.</p>
<p>None of those properties are achievable inside the digital paradigm at scale. <strong>Cloud and edge architectures were built to serve apps, not products.</strong> They expanded what AI could touch. They did not complete what AI must become.</p>
<p>Kaspix exists to complete it. We are building the foundation layer where AI becomes a physical component — manufacturable on any substrate, robust by mathematics, deployable wherever the world's intelligent products need to live.</p>
</div>
<aside className="mission-side">
<div className="mission-card">
<div className="mission-card-tag">01 — Where signals are born</div>
<h4>Inference before the ADC.</h4>
<p>Intelligence that runs in microwatts, in microseconds, on the substrate that meets the physical world first.</p>
</div>
<div className="mission-card">
<div className="mission-card-tag">02 — Decades of operation</div>
<h4>Robust by mathematics.</h4>
<p>Survives temperature, vibration, radiation. Certifiable. Deterministic. Built to outlive the product it ships in.</p>
</div>
<div className="mission-card">
<div className="mission-card-tag">03 — Physical component</div>
<h4>Manufactured, not deployed.</h4>
<p>Compiled to silicon, PCB, or hybrid substrates. Priced as a part. Treated as one.</p>
</div>
</aside>
</div>
<div className="mission-pullquote">
<div className="mission-pullquote-tag">— Thesis</div>
<p>We exist to make the products that matter most <strong>possible.</strong></p>
</div>
</div>
</section>

<section className="kx-section alt" id="team" data-screen-label="03 Team">
<div className="grid-texture" style={{"opacity": "0.5"}}></div>
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>II — The team</span></div>
<h2 className="kx-h2">Spanning the disciplines <em>physical AI requires.</em></h2>
<div className="team-intro">
<p>AI architecture, frontier hardware, physics, materials science, advance manufacturing, and global ecosystem building - at Kaspix, these disciplines work as one team toward one outcome.</p>
</div>

<div className="team-grid">
<div className="member">
<div className="member-portrait">
<img src="team/andres-valdivieso.png" alt="Andrés Valdivieso" />
</div>
<div className="member-role">CEO</div>
<h3 className="member-name">Andrés Valdivieso</h3>
<p className="member-bio">Strategy and scale-up leader with a $2.5B track record in tech investments; former UN AI advisor and award-winning entrepreneur.</p>
</div>
<div className="member">
<div className="member-portrait">
<img src="team/pablo-zegers.png" alt="Dr. Pablo Zegers" />
</div>
<div className="member-role">Chief AI</div>
<h3 className="member-name">Dr. Pablo Zegers</h3>
<p className="member-bio">AI and machine learning expert with 20+ years of experience, former Dean of Engineering, and patented innovator.</p>
</div>
<div className="member">
<div className="member-portrait">
<img src="team/will-allen.png" alt="Will Allen" />
</div>
<div className="member-role">Chief Innovation Officer</div>
<h3 className="member-name">Will Allen</h3>
<p className="member-bio">Inventor and HP Fellow with 30+ years leading innovation in emerging computing, 3D printing, and AI hardware.</p>
</div>
<div className="member">
<div className="member-portrait">
<img src="team/dr-jorge-gomez.png" alt="Dr. Jorge Gomez" />
</div>
<div className="member-role">Chief Systems Engineer</div>
<h3 className="member-name">Dr. Jorge Gomez</h3>
<p className="member-bio">Head of Frontier Hardware. Expert in next-generation hardware and physical computing, former Meta researcher and chip design lead.</p>
</div>
<div className="member">
<div className="member-portrait">
<img src="team/eduardo-izquierdo.png" alt="Eduardo Izquierdo" />
</div>
<div className="member-role">Chief Hardware Architect</div>
<h3 className="member-name">Eduardo Izquierdo</h3>
<p className="member-bio">PhD in Mechanical Engineering, University of Michigan — focused on intelligent automotive assembly, design, and material innovation with General Motors, COMAU, and Jaguar Land Rover.</p>
</div>
<div className="member">
<div className="member-portrait">
<img src="team/andy-pflaum.png" alt="Andy Pflaum" />
</div>
<div className="member-role">Chief Growth Officer</div>
<h3 className="member-name">Andy Pflaum</h3>
<p className="member-bio">Former ecosystem VP at Slack. Co-founder &amp; CEO, Astro AI (acquired by Slack). VP GTM, Zimbra (acquired by VMware).</p>
</div>
<div className="member">
<div className="member-portrait">
<img src="team/felipe-gomez.png" alt="Felipe Gómez" />
</div>
<div className="member-role">AI Hardware Engineer</div>
<h3 className="member-name">Felipe Gómez</h3>
<a href="https://www.linkedin.com/in/felipe-g%C3%B3mez-678878171/"><p className="member-bio"><strong>Go to Linkedin</strong></p></a>
</div>
<div className="member">
<div className="member-portrait">
<img src="team/valentina-silva.png" alt="Valentina Silva Budge" />
</div>
<div className="member-role">AI Hardware Engineer</div>
<h3 className="member-name">Valentina Silva Budge</h3>
<a href="https://www.linkedin.com/in/valentina-silva-budge-706928256/"><p className="member-bio"><strong>Go to Linkedin</strong></p></a>
</div>
</div>

<div className="team-grid advisors">
<div className="advisors-label">Advisors</div>
<div className="member">
<div className="member-portrait">
<img src="team/ian-bergman.png" alt="Ian Bergman" />
</div>
<div className="member-role">Advisor</div>
<h3 className="member-name">Ian Bergman</h3>
<p className="member-bio">Seasoned innovation leader with 20+ years scaling frontier tech and startup ecosystems across Microsoft, VC, and Alchemist.</p>
</div>
</div>
</div>
</section>

<section className="kx-section" data-screen-label="04 Where we are">
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>III — Where we are</span></div>
<h2 className="kx-h2">Building between physics and software, on two coasts of <em>one mission.</em></h2>
<div className="where-grid">
<div className="where-block">
<div className="where-block-tag">Physical presence</div>
<h4>Distributed by design.</h4>
<p>Our team operates across the United States and Latin America, with hardware development centers and software engineering hubs working as one. We meet where the work demands — at the lab, at the foundry, at the customer site.</p>
</div>
<div className="where-stack">
<div className="where-block">
<div className="where-block-tag">Get in touch</div>
<h4>Contact</h4>
<p>Partnerships, press, or general inquiries: <a href="mailto:contact@kaspix.io">contact@kaspix.io</a></p>
<p>Agent access requests: <a href="mailto:agent@kaspix.io">agent@kaspix.io</a></p>
</div>
<div className="where-block">
<div className="where-block-tag">Join us</div>
<h4>We are building the team.</h4>
<p>If physics, hardware, AI, manufacturing, or global infrastructure is your domain — and you want to build the foundation layer for the next generation of intelligent products — write to us at <a href="mailto:join@kaspix.io">join@kaspix.io</a>.</p>
</div>
</div>
</div>
</div>
</section>
</main>
<footer className="kx-footer">
<div className="kx-footer-links">
<div className="kx-footer-links-inner">
<div className="kx-footer-grid">
<div className="kx-footer-brand">
<img src="assets/kaspix-logo-white.png" alt="Kaspix" />
<p>The foundation layer for physical AI that lives in the physical world.</p>
</div>
<div className="kx-footer-col">
<h4>Platform</h4>
<ul>
<li><a href="agent.html">Agent</a></li>
<li><a href="technology.html">Technology</a></li>
<li><a href="applications.html">Applications</a></li>
</ul>
</div>
<div className="kx-footer-col">
<h4>Company</h4>
<ul>
<li><a href="about.html">About Kaspix</a></li>
<li><a href="about.html#team">Team</a></li>
</ul>
</div>
<div className="kx-footer-col">
<h4>Contact</h4>
<ul>
<li><a href="mailto:hello@kaspix.ai">hello@kaspix.ai</a></li>
</ul>
</div>
</div>
<div className="kx-footer-bottom">
<span>© 2026 Kaspix, Inc. All rights reserved.</span>
<div className="legal">
<a href="#">Privacy</a>
<a href="#">Terms</a>
<a href="#">Security</a>
</div>
</div>
</div>
</div>
</footer>
    </>
  );
}
