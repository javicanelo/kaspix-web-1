import { usePageEffects } from '../hooks/usePageEffects.js';
import DiagramTransition from '../components/DiagramTransition.jsx';

const PAGE_CSS = "\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Light.ttf') format('truetype'); font-weight: 300; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Regular.ttf') format('truetype'); font-weight: 400; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Medium.ttf') format('truetype'); font-weight: 500; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-SemiBold.ttf') format('truetype'); font-weight: 600; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Bold.ttf') format('truetype'); font-weight: 700; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-ExtraBold.ttf') format('truetype'); font-weight: 800; }\n\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\nhtml { scroll-behavior: smooth; font-size: 16px; }\nbody { background: #0E0E10; color: #F5F7FA; font-family: 'Open Sans', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }\n::selection { background: rgba(135,0,0,0.4); color: #F5F7FA; }\n::-webkit-scrollbar { width: 5px; }\n::-webkit-scrollbar-track { background: #0E0E10; }\n::-webkit-scrollbar-thumb { background: #2A2C31; border-radius: 3px; }\n\na { color: inherit; }\n\n.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0,0,0.2,1), transform 0.5s cubic-bezier(0,0,0.2,1); }\n.reveal.visible { opacity: 1; transform: none; }\n\n.grid-texture {\n  position: absolute; inset: 0; pointer-events: none;\n  background-image: linear-gradient(rgba(199,203,209,0.03) 1px, transparent 1px),\n                    linear-gradient(90deg, rgba(199,203,209,0.03) 1px, transparent 1px);\n  background-size: 48px 48px;\n}\n\n/* ── NAV ─────────────────────────────────────────────────── */\n.kx-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 200; background: transparent; border-bottom: 1px solid transparent; transition: all 220ms cubic-bezier(0,0,0.2,1); }\n.kx-nav.scrolled { background: rgba(14,14,16,0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom-color: rgba(199,203,209,0.07); }\n.kx-nav-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; height: 68px; display: flex; align-items: center; justify-content: space-between; }\n.kx-nav-logo { display: block; }\n.kx-nav-logo img { height: 26px; display: block; }\n.kx-nav-links { display: flex; gap: 36px; align-items: center; }\n.kx-nav-links a { font-family: 'Open Sans', sans-serif; font-size: 14px; font-weight: 600; color: #666A73; text-decoration: none; letter-spacing: 0.01em; padding-bottom: 2px; transition: color 150ms; }\n.kx-nav-links a:hover { color: #F5F7FA; }\n.kx-nav-links a.active { color: #F5F7FA; border-bottom: 1px solid #870000; }\n.kx-nav-cta { font-family: 'Karla', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; background: #870000; color: #F5F7FA; border: none; border-radius: 3px; padding: 10px 22px; cursor: pointer; transition: background 150ms; text-decoration: none; }\n.kx-nav-cta:hover { background: #A30000; }\n\n/* ── HERO ────────────────────────────────────────────────── */\n.app-hero {\n  position: relative;\n  padding: 180px 40px 110px;\n  background: #0E0E10;\n  overflow: hidden;\n  border-bottom: 1px solid rgba(199,203,209,0.06);\n}\n.app-hero-bg {\n  position: absolute; inset: 0; z-index: 0;\n  display: grid; grid-template-columns: 1fr 1fr 1fr;\n}\n.app-hero-bg > div {\n  position: relative; overflow: hidden;\n}\n.app-hero-bg img {\n  width: 100%; height: 100%; object-fit: cover; display: block;\n  filter: saturate(0.35) brightness(0.45) contrast(1.05);\n}\n.app-hero-overlay {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background:\n    radial-gradient(ellipse 60% 80% at 50% 50%, rgba(14,14,16,0.55), rgba(14,14,16,0.92)),\n    linear-gradient(180deg, rgba(14,14,16,0.85) 0%, rgba(14,14,16,0.6) 40%, rgba(14,14,16,0.95) 100%);\n}\n.app-hero-tint {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background: radial-gradient(ellipse 50% 50% at 50% 60%, rgba(135,0,0,0.18), transparent 70%);\n  mix-blend-mode: screen;\n}\n.app-hero-grid {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0.5;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.04) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.app-hero-inner {\n  position: relative; z-index: 2;\n  max-width: 880px; margin: 0 auto; text-align: center;\n}\n.app-hero-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.app-hero-eyebrow::before, .app-hero-eyebrow::after { content: ''; width: 24px; height: 1px; background: #870000; }\n.app-hero h1 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(34px, 4.4vw, 60px);\n  line-height: 1.06; letter-spacing: -0.025em;\n  color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.app-hero h1 em {\n  font-style: normal; color: #870000; font-weight: 800;\n}\n.app-hero-sub {\n  font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.7;\n  color: #C7CBD1; max-width: 600px; margin: 0 auto;\n}\n.app-hero-meta {\n  display: flex; justify-content: center; gap: 32px; flex-wrap: wrap;\n  margin-top: 48px; padding-top: 28px; border-top: 1px solid rgba(199,203,209,0.08);\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  letter-spacing: 0.1em; text-transform: uppercase; color: #666A73;\n}\n.app-hero-meta span::before { content: '— '; color: #870000; }\n\n/* ── DIAGRAM TRANSITION FROM HOME ───────────────────────── */\n.app-diagram-transition {\n  position: relative;\n  background: #0E0E10;\n  border-top: 1px solid rgba(199,203,209,0.06);\n  overflow: hidden;\n}\n\n\n\n/* ── SECTIONS ────────────────────────────────────────────── */\n.app-section { padding: 120px 0; border-top: 1px solid rgba(199,203,209,0.06); position: relative; }\n.app-section.alt { background: #1A1B1F; }\n.app-section-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; position: relative; }\n\n.app-eyebrow { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }\n.app-eyebrow::before { content: ''; width: 20px; height: 1px; background: #870000; }\n.app-eyebrow span { font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.16em; color: #870000; }\n.app-h2 { font-family: 'Karla', sans-serif; font-weight: 800; font-size: clamp(28px, 3.5vw, 44px); line-height: 1.1; letter-spacing: -0.02em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty; }\n.app-h2 em { font-style: normal; color: #870000; font-weight: 800; }\n.app-lede { font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.75; color: #666A73; max-width: 540px; }\n.app-lede strong { color: #C7CBD1; font-weight: 600; }\n\n/* ── ARCHITECTURE: 2-col with exploded view ─────────────── */\n.arch-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: center; }\n.arch-prose p { font-family: 'Open Sans', sans-serif; font-size: 15px; line-height: 1.75; color: #666A73; margin-bottom: 18px; }\n.arch-prose p strong { color: #F5F7FA; font-weight: 600; }\n.arch-pull {\n  margin-top: 28px; padding: 22px 24px;\n  background: rgba(135,0,0,0.06); border-left: 2px solid #870000;\n  font-family: 'Karla', sans-serif; font-weight: 600; font-size: 17px;\n  color: #F5F7FA; line-height: 1.45;\n}\n.arch-pull em { font-style: normal; color: #870000; }\n\n/* exploded SVG container */\n.arch-stage {\n  position: relative;\n  background: #07070A;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 6px;\n  padding: 32px 24px;\n  overflow: hidden;\n  min-height: 460px;\n  box-shadow: 0 24px 80px rgba(0,0,0,0.6), inset 0 0 80px rgba(135,0,0,0.04);\n}\n.arch-stage-corner {\n  position: absolute; width: 14px; height: 14px;\n  border: 1px solid rgba(199,203,209,0.18);\n}\n.arch-stage-corner.tl { top: 10px; left: 10px; border-right: 0; border-bottom: 0; }\n.arch-stage-corner.tr { top: 10px; right: 10px; border-left: 0; border-bottom: 0; }\n.arch-stage-corner.bl { bottom: 10px; left: 10px; border-right: 0; border-top: 0; }\n.arch-stage-corner.br { bottom: 10px; right: 10px; border-left: 0; border-top: 0; }\n.arch-stage-label {\n  position: absolute; top: 14px; left: 30px;\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.18em; color: #666A73; text-transform: uppercase;\n}\n.arch-stage-meta {\n  position: absolute; top: 14px; right: 30px;\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.12em; color: #666A73; text-transform: uppercase;\n}\n\n/* ── BEFORE / AFTER ─────────────────────────────────────── */\n.ba-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 48px; }\n.ba-card { background: #0E0E10; border: 1px solid rgba(199,203,209,0.08); border-radius: 4px; padding: 32px; position: relative; }\n.app-section.alt .ba-card { background: #111113; }\n.ba-card.with { border-top: 2px solid #870000; box-shadow: 0 0 32px rgba(135,0,0,0.06); }\n.ba-card.without { border-top: 2px solid #2A2C31; }\n.ba-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; margin-bottom: 14px;\n}\n.ba-card.with .ba-tag { color: #870000; }\n.ba-card.without .ba-tag { color: #666A73; }\n.ba-card h3 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 20px;\n  color: #F5F7FA; margin-bottom: 10px; letter-spacing: -0.005em;\n}\n.ba-card p.ba-sub {\n  font-family: 'Open Sans', sans-serif; font-size: 13px; line-height: 1.65;\n  color: #666A73; margin-bottom: 24px; padding-bottom: 18px;\n  border-bottom: 1px dashed rgba(199,203,209,0.08);\n}\n.ba-svg-wrap { margin: 8px 0 18px; }\n.ba-card p.ba-foot {\n  font-family: 'Open Sans', sans-serif; font-size: 13px; line-height: 1.65; color: #C7CBD1;\n}\n.ba-card p.ba-foot strong { color: #F5F7FA; font-weight: 600; }\n\n.ba-summary {\n  margin-top: 56px; padding-top: 32px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n  text-align: center;\n  font-family: 'Karla', sans-serif; font-weight: 700;\n  font-size: clamp(20px, 2.4vw, 28px);\n  color: #F5F7FA; letter-spacing: -0.01em;\n}\n.ba-summary em { font-style: normal; color: #870000; }\n\n\n/* ── VERTICALS ──────────────────────────────────────────── */\n.verticals-intro { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: end; margin-bottom: 80px; }\n.verticals-intro .app-lede { max-width: 480px; }\n\n/* Sticky-scroll architecture */\n.verticals-stack {\n  position: relative;\n  display: grid;\n  grid-template-columns: 0.9fr 1.4fr;\n  gap: 64px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n}\n\n/* sticky left column with stacked vertical headers (cross-fade) */\n.verticals-sticky {\n  position: sticky;\n  top: 120px;\n  align-self: start;\n  height: calc(100vh - 200px);\n  max-height: 560px;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-start;\n  padding-top: 48px;\n}\n.vsticky-counter {\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #666A73;\n  display: flex; align-items: center; gap: 12px; margin-bottom: 32px;\n}\n.vsticky-counter::before { content: ''; width: 18px; height: 1px; background: rgba(199,203,209,0.25); }\n.vsticky-counter b { color: #870000; font-weight: 600; }\n\n.vsticky-titles {\n  position: relative;\n  flex: 1;\n}\n.vsticky-title {\n  position: absolute; inset: 0;\n  opacity: 0; transform: translateY(14px);\n  transition: opacity 450ms cubic-bezier(0,0,0.2,1), transform 450ms cubic-bezier(0,0,0.2,1);\n  pointer-events: none;\n}\n.vsticky-title.active { opacity: 1; transform: none; pointer-events: auto; }\n.vsticky-title h3 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(28px, 3.2vw, 44px); line-height: 1.05;\n  letter-spacing: -0.025em; color: #F5F7FA; margin-bottom: 20px;\n  text-wrap: balance;\n}\n.vsticky-title p {\n  font-family: 'Open Sans', sans-serif; font-size: 14.5px; line-height: 1.65;\n  color: #666A73; max-width: 360px;\n}\n.vsticky-title img {\n  display: block;\n  width: 100%;\n  max-width: 360px;\n  height: auto;\n  margin-top: 24px;\n}\n\n/* progress nav: 3 segmented bars */\n.vsticky-progress {\n  display: flex; gap: 8px; margin-top: auto; padding-top: 32px;\n}\n.vsticky-progress button {\n  flex: 1; height: 3px; padding: 10px 0; background: transparent;\n  border: none; cursor: pointer; position: relative;\n  font-family: 'JetBrains Mono', monospace; font-size: 9.5px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #444;\n  text-align: left; transition: color 250ms;\n}\n.vsticky-progress button::before {\n  content: ''; position: absolute; left: 0; right: 0; top: 0;\n  height: 1px; background: rgba(199,203,209,0.12);\n  transition: background 250ms, height 250ms;\n}\n.vsticky-progress button::after {\n  content: ''; position: absolute; left: 0; top: 0;\n  height: 1px; width: 0; background: #870000;\n  transition: width 600ms cubic-bezier(0,0,0.2,1);\n}\n.vsticky-progress button.active { color: #C7CBD1; }\n.vsticky-progress button.active::after { width: 100%; }\n.vsticky-progress button.done::after { width: 100%; }\n.vsticky-progress button span { display: block; padding-top: 14px; }\n\n/* right column: stacked content panels */\n.verticals-content {\n  display: flex;\n  flex-direction: column;\n}\n.vertical-panel {\n  padding: 80px 0 96px;\n  border-bottom: 1px solid rgba(199,203,209,0.08);\n}\n.vertical-panel:last-child { border-bottom: none; }\n.vertical-panel-marker {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #870000;\n  margin-bottom: 18px; display: flex; align-items: center; gap: 12px;\n  opacity: 0; transform: translateY(10px);\n  transition: opacity 600ms cubic-bezier(0,0,0.2,1), transform 600ms cubic-bezier(0,0,0.2,1);\n}\n.vertical-panel-marker::before { content: ''; width: 18px; height: 1px; background: #870000; }\n.vertical-panel.in-view .vertical-panel-marker { opacity: 1; transform: none; }\n\n/* mobile-only inline header (shown when sticky disabled) */\n.vertical-panel-mobile-head { display: none; }\n\n.v-blocks { display: flex; flex-direction: column; gap: 28px; }\n.v-block-label { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: #870000; margin-bottom: 8px; }\n.v-block h4 { font-family: 'Karla', sans-serif; font-weight: 700; font-size: 17px; color: #F5F7FA; line-height: 1.35; margin-bottom: 10px; }\n.v-block p { font-family: 'Open Sans', sans-serif; font-size: 14px; line-height: 1.7; color: #666A73; }\n.v-block p strong { color: #F5F7FA; font-weight: 600; }\n.build-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 24px; margin-top: 6px; }\n.build-list li { font-family: 'Open Sans', sans-serif; font-size: 13px; line-height: 1.55; color: #C7CBD1; padding-left: 16px; position: relative; }\n.build-list li::before { content: ''; position: absolute; left: 0; top: 9px; width: 8px; height: 1px; background: #870000; }\n\n.v-bridge {\n  margin-top: 8px; padding-top: 18px;\n  border-top: 1px dashed rgba(199,203,209,0.1);\n}\n.v-bridge a {\n  display: inline-flex; align-items: center; gap: 8px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 12px;\n  letter-spacing: 0.08em; text-transform: uppercase; color: #870000;\n  text-decoration: none; transition: color 150ms;\n}\n.v-bridge a::after { content: '→'; transition: transform 200ms; }\n.v-bridge a:hover { color: #A30000; }\n.v-bridge a:hover::after { transform: translateX(3px); }\n\n/* ── FINAL CTA ──────────────────────────────────────────── */\n.app-cta {\n  position: relative; padding: 120px 40px;\n  background: #0A0507; border-top: 1px solid rgba(135,0,0,0.3); border-bottom: 1px solid rgba(135,0,0,0.3);\n  overflow: hidden; text-align: center;\n}\n.app-cta::before {\n  content: ''; position: absolute; inset: 0;\n  background: radial-gradient(ellipse 60% 110% at 50% 50%, rgba(135,0,0,0.22), transparent 70%);\n  pointer-events: none;\n}\n.app-cta::after {\n  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0.6;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.025) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.025) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.app-cta-inner { position: relative; max-width: 720px; margin: 0 auto; }\n.app-cta-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.app-cta-eyebrow::before, .app-cta-eyebrow::after { content: ''; width: 22px; height: 1px; background: #870000; }\n.app-cta h2 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(36px, 5vw, 60px); line-height: 1.05;\n  letter-spacing: -0.03em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.app-cta h2 em { font-style: normal; color: #870000; }\n.app-cta p {\n  font-family: 'Open Sans', sans-serif; font-size: 15px; line-height: 1.7;\n  color: #C7CBD1; margin: 0 auto 40px; max-width: 540px;\n}\n.app-cta-button {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 13px;\n  letter-spacing: 0.1em; text-transform: uppercase;\n  background: #870000; color: #F5F7FA; border: none; border-radius: 3px;\n  padding: 16px 32px; cursor: pointer; text-decoration: none;\n  box-shadow: 0 0 32px rgba(135,0,0,0.4);\n  transition: all 200ms;\n}\n.app-cta-button:hover { background: #A30000; box-shadow: 0 0 48px rgba(135,0,0,0.55); }\n.app-cta-button::after { content: '→'; transition: transform 200ms; }\n.app-cta-button:hover::after { transform: translateX(4px); }\n\n/* ── FOOTER ─────────────────────────────────────────────── */\n.kx-footer { background: #0E0E10; border-top: 1px solid rgba(199,203,209,0.06); }\n.kx-footer-statement { border-bottom: 1px solid rgba(199,203,209,0.06); padding: 64px 40px; }\n.kx-footer-statement-inner { max-width: 1280px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 48px; }\n.kx-footer-statement p { font-family: 'Karla', sans-serif; font-weight: 700; font-size: clamp(20px, 2.4vw, 30px); color: #F5F7FA; line-height: 1.25; max-width: 600px; letter-spacing: -0.01em; text-wrap: pretty; }\n.kx-footer-statement p span { color: #666A73; }\n.kx-footer-links { padding: 56px 40px 40px; }\n.kx-footer-links-inner { max-width: 1280px; margin: 0 auto; }\n.kx-footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 56px; }\n.kx-footer-brand img { height: 22px; margin-bottom: 18px; display: block; }\n.kx-footer-brand p { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; line-height: 1.7; max-width: 220px; }\n.kx-footer-col h4 { font-family: 'Open Sans', sans-serif; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: #666A73; margin-bottom: 16px; }\n.kx-footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }\n.kx-footer-col a { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-col a:hover { color: #C7CBD1; }\n.kx-footer-bottom { border-top: 1px solid rgba(199,203,209,0.07); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; font-family: 'Open Sans', sans-serif; font-size: 12px; color: #666A73; }\n.kx-footer-bottom .legal { display: flex; gap: 24px; }\n.kx-footer-bottom a { color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-bottom a:hover { color: #C7CBD1; }\n\n/* ── RESPONSIVE ─────────────────────────────────────────── */\n@media (max-width: 980px) {\n  .kx-nav-inner { padding: 0 20px; }\n  .kx-nav-links { gap: 18px; }\n  .kx-nav-links a:not(.active) { display: none; }\n  .app-hero { padding: 130px 20px 80px; }\n  .app-hero-bg { grid-template-columns: 1fr; }\n  .app-hero-bg > div:nth-child(2),\n  .app-hero-bg > div:nth-child(3) { display: none; }\n  .app-section-inner { padding: 0 20px; }\n  .arch-grid, .verticals-intro { grid-template-columns: 1fr; gap: 32px; }\n  /* disable sticky on small screens — flatten to inline panels */\n  .verticals-stack { grid-template-columns: 1fr; gap: 0; border-top: none; }\n  .verticals-sticky { display: none; }\n  .vertical-panel { padding: 48px 0 56px; border-top: 1px solid rgba(199,203,209,0.08); border-bottom: none; }\n  .vertical-panel:first-child { border-top: none; padding-top: 16px; }\n  .vertical-panel-mobile-head { display: block; margin-bottom: 28px; }\n  .vertical-panel-mobile-head .vertical-num { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #870000; margin-bottom: 14px; display: flex; align-items: center; gap: 12px; }\n  .vertical-panel-mobile-head .vertical-num::before { content: ''; width: 18px; height: 1px; background: #870000; }\n  .vertical-panel-mobile-head h3 { font-family: 'Karla', sans-serif; font-weight: 800; font-size: clamp(24px, 6vw, 30px); line-height: 1.1; letter-spacing: -0.02em; color: #F5F7FA; margin-bottom: 14px; }\n  .vertical-panel-mobile-head p { font-family: 'Open Sans', sans-serif; font-size: 14px; line-height: 1.65; color: #666A73; }\n  .ba-grid { grid-template-columns: 1fr; }\n  .build-list { grid-template-columns: 1fr; }\n  .kx-footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }\n  .kx-footer-statement-inner { flex-direction: column; align-items: flex-start; gap: 24px; }\n  .kx-footer-bottom { flex-direction: column; gap: 12px; align-items: flex-start; }\n  .app-cta { padding: 80px 20px; }\n}\n";

export default function Applications() {
  usePageEffects({"navReveal": true, "verticals": true});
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
<a href="applications.html" className="active">Applications</a>
<a href="about.html">About Kaspix</a>
</nav>
<a href="#cta" className="kx-nav-cta">Request Access</a>
</div>
</header>
<main>

<section className="app-hero" data-screen-label="01 Hero">
<div className="app-hero-bg" aria-hidden="true">
<div><img src="assets/hero-industrial.png" alt="" /></div>
<div><img src="assets/hero-battery.png" alt="" /></div>
<div><img src="assets/hero-sensing.png" alt="" /></div>
</div>
<div className="app-hero-overlay" aria-hidden="true"></div>
<div className="app-hero-tint" aria-hidden="true"></div>
<div className="app-hero-grid" aria-hidden="true"></div>
<div className="app-hero-inner">
<div className="app-hero-eyebrow">Applications</div>
<h1>Built for the products digital AI <em>cannot reach.</em></h1>
<p className="app-hero-sub">Three industries where Kaspix is changing what physical products can do.</p>
</div>
</section>

<section className="app-section" data-screen-label="02 Architecture">
<div className="app-section-inner">
<div className="reveal" style={{"marginBottom": "64px"}}>
<div className="app-eyebrow"><span>I — The architectural shift</span></div>
<h2 className="app-h2">Move intelligence to where the <em>signal</em> is.</h2>
</div>
<div className="arch-grid reveal">

<div className="arch-prose">
<p>Most physical products today follow the same architecture. Sensors generate raw signals. An ADC digitizes everything. A central processor analyzes downstream. And somewhere along the way, AI runs on top.</p>
<p>That architecture forces every byte of sensor data to travel through power, latency, and bandwidth before intelligence can act on it.</p>
<p><strong>Kaspix collapses that chain.</strong> AI becomes a physical layer that sits between the sensor and the ADC — processing in the analog domain, before digitization.</p>
<div className="arch-pull">
          Same intelligence. <em>A fraction of the power.</em> None of the bandwidth.
        </div>
</div>

<div className="arch-stage" aria-label="Exploded view: sensor, Kaspix Physical AI Layer, ADC, processor">
<div className="arch-stage-corner tl"></div>
<div className="arch-stage-corner tr"></div>
<div className="arch-stage-corner bl"></div>
<div className="arch-stage-corner br"></div>
<div className="arch-stage-label">Signal Path · Exploded View</div>
<div className="arch-stage-meta">REV — A1</div>
<svg viewBox="0 0 760 520" width="100%" height="100%" style={{"display": "block"}} preserveAspectRatio="xMidYMid meet">
<defs>

<radialGradient id="redGlow" cx="50%" cy="50%" r="50%">
<stop offset="0%" stopColor="#FF2424" stopOpacity="0.85"></stop>
<stop offset="35%" stopColor="#A50000" stopOpacity="0.45"></stop>
<stop offset="100%" stopColor="#870000" stopOpacity="0"></stop>
</radialGradient>

<linearGradient id="kxSlabFace" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stopColor="#2C0407"></stop>
<stop offset="50%" stopColor="#150203"></stop>
<stop offset="100%" stopColor="#080001"></stop>
</linearGradient>
<linearGradient id="kxSlabEdge" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stopColor="#FF3838"></stop>
<stop offset="100%" stopColor="#5A0000"></stop>
</linearGradient>

<linearGradient id="pcbFace" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stopColor="#1E1F22"></stop>
<stop offset="55%" stopColor="#131418"></stop>
<stop offset="100%" stopColor="#0A0B0E"></stop>
</linearGradient>
<linearGradient id="pcbEdge" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stopColor="#2D2E33"></stop>
<stop offset="100%" stopColor="#0A0B0D"></stop>
</linearGradient>
<linearGradient id="metalFace" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stopColor="#4A4843"></stop>
<stop offset="40%" stopColor="#2E2C28"></stop>
<stop offset="100%" stopColor="#15140F"></stop>
</linearGradient>
<linearGradient id="metalRim" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stopColor="#6A675F"></stop>
<stop offset="100%" stopColor="#1A1812"></stop>
</linearGradient>
<linearGradient id="brassFace" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stopColor="#A88438"></stop>
<stop offset="50%" stopColor="#5E481E"></stop>
<stop offset="100%" stopColor="#2A1F0C"></stop>
</linearGradient>
<linearGradient id="chipFace" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stopColor="#222428"></stop>
<stop offset="100%" stopColor="#0C0D10"></stop>
</linearGradient>
<radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
<stop offset="0%" stopColor="#000" stopOpacity="0.7"></stop>
<stop offset="100%" stopColor="#000" stopOpacity="0"></stop>
</radialGradient>
<filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
<feGaussianBlur stdDeviation="5" result="b"></feGaussianBlur>
<feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
</filter>
<filter id="hardGlow" x="-50%" y="-50%" width="200%" height="200%">
<feGaussianBlur stdDeviation="9" result="b"></feGaussianBlur>
<feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
</filter>
</defs>

<ellipse cx="380" cy="270" rx="280" ry="200" fill="url(#redGlow)" opacity="0.95"></ellipse>
<ellipse cx="380" cy="270" rx="160" ry="120" fill="url(#redGlow)" opacity="0.7"></ellipse>

<ellipse cx="120" cy="455" rx="60" ry="9" fill="url(#floorShadow)"></ellipse>
<ellipse cx="240" cy="465" rx="40" ry="7" fill="url(#floorShadow)"></ellipse>
<ellipse cx="380" cy="475" rx="160" ry="14" fill="url(#floorShadow)" opacity="0.9"></ellipse>
<ellipse cx="560" cy="465" rx="48" ry="8" fill="url(#floorShadow)"></ellipse>
<ellipse cx="680" cy="460" rx="55" ry="9" fill="url(#floorShadow)"></ellipse>

<g transform="translate(60,170) rotate(-14, 60, 110)">

<ellipse cx="60" cy="208" rx="38" ry="11" fill="#1A1812"></ellipse>
<ellipse cx="60" cy="206" rx="38" ry="11" fill="url(#metalRim)"></ellipse>

<path d="M 28 100 L 22 200 L 98 200 L 92 100 Z" fill="url(#metalFace)" stroke="#0A0907" strokeWidth="0.6"></path>

<path d="M 32 100 L 28 198 L 38 198 L 42 100 Z" fill="rgba(255,255,255,0.06)"></path>

<rect x="22" y="170" width="76" height="6" fill="#0A0907"></rect>
<rect x="22" y="180" width="76" height="4" fill="#0A0907"></rect>

<ellipse cx="60" cy="100" rx="34" ry="14" fill="url(#metalRim)"></ellipse>
<path d="M 28 100 Q 60 60 92 100 Z" fill="url(#metalFace)"></path>

<ellipse cx="50" cy="80" rx="10" ry="4" fill="rgba(255,255,255,0.1)"></ellipse>

<ellipse cx="60" cy="200" rx="36" ry="9" fill="none" stroke="#0A0907" strokeWidth="0.8"></ellipse>
</g>

<line x1="125" y1="160" x2="125" y2="100" stroke="rgba(199,203,209,0.35)" strokeWidth="0.6"></line>
<circle cx="125" cy="160" r="2.2" fill="#C7CBD1"></circle>
<text x="125" y="90" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#C7CBD1" letterSpacing="2">SENSOR</text>

<g transform="translate(165, 285)">
<path d="M 0 0 Q 6 -16, 12 0 T 24 0 T 36 0 T 48 0 T 60 0" fill="none" stroke="#FF2A2A" strokeWidth="2" filter="url(#softGlow)" opacity="0.55"></path>
<path d="M 0 0 Q 6 -16, 12 0 T 24 0 T 36 0 T 48 0 T 60 0" fill="none" stroke="#FF6868" strokeWidth="1.1" opacity="0.95"></path>
</g>
<text x="195" y="315" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#666A73" letterSpacing="1.5">ANALOG SIGNAL</text>

<g transform="translate(232, 248) rotate(-12, 30, 24)">

<g fill="#C9A050">
<rect x="-2" y="6" width="6" height="2"></rect>
<rect x="-2" y="14" width="6" height="2"></rect>
<rect x="-2" y="22" width="6" height="2"></rect>
<rect x="-2" y="30" width="6" height="2"></rect>
<rect x="-2" y="38" width="6" height="2"></rect>
<rect x="56" y="6" width="6" height="2"></rect>
<rect x="56" y="14" width="6" height="2"></rect>
<rect x="56" y="22" width="6" height="2"></rect>
<rect x="56" y="30" width="6" height="2"></rect>
<rect x="56" y="38" width="6" height="2"></rect>
</g>

<rect x="2" y="0" width="56" height="50" rx="2" fill="url(#chipFace)" stroke="#000" strokeWidth="0.5"></rect>

<rect x="3" y="1" width="54" height="2" fill="rgba(255,255,255,0.08)"></rect>

<rect x="2" y="48" width="56" height="3" fill="#000" opacity="0.7"></rect>

<circle cx="9" cy="7" r="1.4" fill="#3A3A40" stroke="#1A1B1F" strokeWidth="0.3"></circle>

<text x="30" y="32" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="5" fill="#3A3A40" letterSpacing="1">AFE</text>
</g>


<g transform="translate(295, 130) rotate(-6, 70, 130)">

<path d="M 0 12 L -7 18 L -7 250 L 0 244 Z" fill="#0A0B0D"></path>

<path d="M 0 244 L -7 250 L 134 250 L 140 244 Z" fill="#08090B"></path>

<rect x="0" y="12" width="140" height="232" rx="3" fill="url(#pcbFace)" stroke="#2D2E33" strokeWidth="0.7"></rect>

<rect x="2" y="14" width="136" height="1.2" fill="rgba(255,255,255,0.06)"></rect>

<g>
<circle cx="10" cy="22" r="3" fill="#000"></circle>
<circle cx="10" cy="22" r="2" fill="#1A1B1F"></circle>
<circle cx="130" cy="22" r="3" fill="#000"></circle>
<circle cx="130" cy="22" r="2" fill="#1A1B1F"></circle>
<circle cx="10" cy="234" r="3" fill="#000"></circle>
<circle cx="10" cy="234" r="2" fill="#1A1B1F"></circle>
<circle cx="130" cy="234" r="3" fill="#000"></circle>
<circle cx="130" cy="234" r="2" fill="#1A1B1F"></circle>
</g>

<g stroke="#5A2818" strokeWidth="0.7" fill="none" opacity="0.85">
<path d="M 12 56 L 50 56 L 50 78 L 96 78"></path>
<path d="M 12 96 L 38 96 L 38 122 L 96 122"></path>
<path d="M 12 140 L 50 140 L 50 166 L 96 166"></path>
<path d="M 12 184 L 38 184 L 38 210 L 96 210"></path>
</g>

<g>
<rect x="42" y="48" width="60" height="22" rx="1.5" fill="#16171A" stroke="#000" strokeWidth="0.4"></rect>
<polygon points="50,52 70,59 50,66" fill="#0A0B0D" stroke="#3A3A40" strokeWidth="0.3"></polygon>
<rect x="76" y="50" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="50" width="6" height="3" fill="#5A4818"></rect>
<rect x="76" y="64" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="64" width="6" height="3" fill="#5A4818"></rect>
<rect x="42" y="92" width="60" height="22" rx="1.5" fill="#16171A" stroke="#000" strokeWidth="0.4"></rect>
<polygon points="50,96 70,103 50,110" fill="#0A0B0D" stroke="#3A3A40" strokeWidth="0.3"></polygon>
<rect x="76" y="94" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="94" width="6" height="3" fill="#5A4818"></rect>
<rect x="76" y="108" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="108" width="6" height="3" fill="#5A4818"></rect>
<rect x="42" y="136" width="60" height="22" rx="1.5" fill="#16171A" stroke="#000" strokeWidth="0.4"></rect>
<polygon points="50,140 70,147 50,154" fill="#0A0B0D" stroke="#3A3A40" strokeWidth="0.3"></polygon>
<rect x="76" y="138" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="138" width="6" height="3" fill="#5A4818"></rect>
<rect x="76" y="152" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="152" width="6" height="3" fill="#5A4818"></rect>
<rect x="42" y="180" width="60" height="22" rx="1.5" fill="#16171A" stroke="#000" strokeWidth="0.4"></rect>
<polygon points="50,184 70,191 50,198" fill="#0A0B0D" stroke="#3A3A40" strokeWidth="0.3"></polygon>
<rect x="76" y="182" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="182" width="6" height="3" fill="#5A4818"></rect>
<rect x="76" y="196" width="6" height="3" fill="#5A4818"></rect>
<rect x="86" y="196" width="6" height="3" fill="#5A4818"></rect>
</g>

<rect x="138" y="12" width="6" height="232" fill="#FF1818" opacity="0.18" filter="url(#softGlow)"></rect>
</g>

<g transform="translate(420, 110) rotate(-6, 70, 140)">

<rect x="-18" y="-12" width="166" height="284" rx="10" fill="#FF1010" opacity="0.32" filter="url(#hardGlow)"></rect>
<rect x="-10" y="-6" width="150" height="272" rx="6" fill="#FF2828" opacity="0.45" filter="url(#softGlow)"></rect>

<path d="M 0 12 L -8 20 L -8 252 L 0 244 Z" fill="#1F0204"></path>

<path d="M 0 244 L -8 252 L 134 252 L 142 244 Z" fill="#150103"></path>

<rect x="0" y="12" width="142" height="232" rx="4" fill="url(#kxSlabFace)" stroke="#3D0608" strokeWidth="0.7"></rect>

<rect x="0" y="12" width="142" height="232" rx="4" fill="none" stroke="#FF2828" strokeWidth="1.6" opacity="0.85" filter="url(#softGlow)"></rect>
<rect x="2" y="14" width="138" height="228" rx="3" fill="none" stroke="#FF6868" strokeWidth="0.5" opacity="0.8"></rect>

<g>
<circle cx="10" cy="22" r="3" fill="#000"></circle>
<circle cx="10" cy="22" r="1.8" fill="#FF2828" opacity="0.6"></circle>
<circle cx="132" cy="22" r="3" fill="#000"></circle>
<circle cx="132" cy="22" r="1.8" fill="#FF2828" opacity="0.6"></circle>
<circle cx="10" cy="234" r="3" fill="#000"></circle>
<circle cx="10" cy="234" r="1.8" fill="#FF2828" opacity="0.6"></circle>
<circle cx="132" cy="234" r="3" fill="#000"></circle>
<circle cx="132" cy="234" r="1.8" fill="#FF2828" opacity="0.6"></circle>
</g>

<g stroke="#FF6464" strokeWidth="0.7" opacity="0.75" filter="url(#softGlow)">
<line x1="24" y1="32" x2="24" y2="224"></line>
<line x1="44" y1="32" x2="44" y2="224"></line>
<line x1="64" y1="32" x2="64" y2="224"></line>
<line x1="84" y1="32" x2="84" y2="224"></line>
<line x1="104" y1="32" x2="104" y2="224"></line>
<line x1="124" y1="32" x2="124" y2="224"></line>
</g>
<g stroke="#FF6464" strokeWidth="0.7" opacity="0.75" filter="url(#softGlow)">
<line x1="14" y1="44" x2="134" y2="44"></line>
<line x1="14" y1="68" x2="134" y2="68"></line>
<line x1="14" y1="92" x2="134" y2="92"></line>
<line x1="14" y1="116" x2="134" y2="116"></line>
<line x1="14" y1="140" x2="134" y2="140"></line>
<line x1="14" y1="164" x2="134" y2="164"></line>
<line x1="14" y1="188" x2="134" y2="188"></line>
<line x1="14" y1="212" x2="134" y2="212"></line>
</g>

<g fill="#FFE0E0" filter="url(#softGlow)">
<circle cx="24" cy="44" r="2.1"></circle><circle cx="44" cy="44" r="2.1"></circle><circle cx="64" cy="44" r="2.1"></circle><circle cx="84" cy="44" r="2.1"></circle><circle cx="104" cy="44" r="2.1"></circle><circle cx="124" cy="44" r="2.1"></circle>
<circle cx="24" cy="68" r="2.1"></circle><circle cx="44" cy="68" r="2.1"></circle><circle cx="64" cy="68" r="2.1"></circle><circle cx="84" cy="68" r="2.1"></circle><circle cx="104" cy="68" r="2.1"></circle><circle cx="124" cy="68" r="2.1"></circle>
<circle cx="24" cy="92" r="2.1"></circle><circle cx="44" cy="92" r="2.1"></circle><circle cx="64" cy="92" r="2.1"></circle><circle cx="84" cy="92" r="2.1"></circle><circle cx="104" cy="92" r="2.1"></circle><circle cx="124" cy="92" r="2.1"></circle>
<circle cx="24" cy="116" r="2.1"></circle><circle cx="44" cy="116" r="2.1"></circle><circle cx="64" cy="116" r="2.1"></circle><circle cx="84" cy="116" r="2.1"></circle><circle cx="104" cy="116" r="2.1"></circle><circle cx="124" cy="116" r="2.1"></circle>
<circle cx="24" cy="140" r="2.1"></circle><circle cx="44" cy="140" r="2.1"></circle><circle cx="64" cy="140" r="2.1"></circle><circle cx="84" cy="140" r="2.1"></circle><circle cx="104" cy="140" r="2.1"></circle><circle cx="124" cy="140" r="2.1"></circle>
<circle cx="24" cy="164" r="2.1"></circle><circle cx="44" cy="164" r="2.1"></circle><circle cx="64" cy="164" r="2.1"></circle><circle cx="84" cy="164" r="2.1"></circle><circle cx="104" cy="164" r="2.1"></circle><circle cx="124" cy="164" r="2.1"></circle>
<circle cx="24" cy="188" r="2.1"></circle><circle cx="44" cy="188" r="2.1"></circle><circle cx="64" cy="188" r="2.1"></circle><circle cx="84" cy="188" r="2.1"></circle><circle cx="104" cy="188" r="2.1"></circle><circle cx="124" cy="188" r="2.1"></circle>
<circle cx="24" cy="212" r="2.1"></circle><circle cx="44" cy="212" r="2.1"></circle><circle cx="64" cy="212" r="2.1"></circle><circle cx="84" cy="212" r="2.1"></circle><circle cx="104" cy="212" r="2.1"></circle><circle cx="124" cy="212" r="2.1"></circle>
</g>

<g fill="#3A0608" fontFamily="JetBrains Mono, monospace" fontSize="5" letterSpacing="1">
<text x="30" y="232">K01</text>
<text x="60" y="232">K02</text>
<text x="90" y="232">K03</text>
<text x="115" y="232">K04</text>
</g>

<rect x="2" y="13" width="138" height="1.5" fill="rgba(255,200,200,0.35)"></rect>
</g>

<g>
<line x1="490" y1="92" x2="490" y2="56" stroke="#FF3838" strokeWidth="0.8"></line>
<circle cx="490" cy="92" r="3" fill="#FF3838" filter="url(#softGlow)"></circle>
<text x="490" y="44" textAnchor="middle" fontFamily="Karla, sans-serif" fontWeight="700" fontSize="11" fill="#F5F7FA" letterSpacing="2.5">KASPIX PHYSICAL AI LAYER</text>
<text x="490" y="30" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#FF3838" letterSpacing="1.5">6×8 CROSSBAR · 48 ANALOG SYNAPSES</text>
</g>

<g transform="translate(580, 235) rotate(8, 36, 36)">

<ellipse cx="36" cy="42" rx="34" ry="11" fill="#0A0B0D"></ellipse>

<ellipse cx="36" cy="36" rx="34" ry="11" fill="url(#metalRim)"></ellipse>
<ellipse cx="36" cy="36" rx="34" ry="11" fill="none" stroke="#000" strokeWidth="0.5"></ellipse>

<ellipse cx="36" cy="36" rx="26" ry="8.5" fill="none" stroke="#0A0907" strokeWidth="0.6"></ellipse>

<circle cx="14" cy="35" r="1.4" fill="#0A0907"></circle>

<ellipse cx="32" cy="31" rx="14" ry="3" fill="rgba(255,255,255,0.1)"></ellipse>

<ellipse cx="20" cy="34" rx="12" ry="6" fill="#FF2828" opacity="0.12" filter="url(#softGlow)"></ellipse>

<text x="36" y="40" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="#0A0907" letterSpacing="1">ADC</text>
</g>

<line x1="615" y1="225" x2="615" y2="170" stroke="rgba(199,203,209,0.35)" strokeWidth="0.6"></line>
<circle cx="615" cy="225" r="2" fill="#C7CBD1"></circle>
<text x="615" y="160" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#C7CBD1" letterSpacing="2">ADC</text>

<g transform="translate(660, 200) rotate(20, 35, 95)" opacity="0.78">

<ellipse cx="35" cy="190" rx="22" ry="6.5" fill="#0A0907"></ellipse>
<ellipse cx="35" cy="186" rx="22" ry="6.5" fill="url(#brassFace)"></ellipse>
<rect x="13" y="170" width="44" height="18" fill="url(#brassFace)"></rect>

<line x1="13" y1="174" x2="57" y2="174" stroke="#0A0907" strokeWidth="0.8"></line>
<line x1="13" y1="180" x2="57" y2="180" stroke="#0A0907" strokeWidth="0.8"></line>
<line x1="13" y1="184" x2="57" y2="184" stroke="#0A0907" strokeWidth="0.8"></line>

<path d="M 16 80 L 13 170 L 57 170 L 54 80 Z" fill="url(#metalFace)"></path>

<path d="M 18 80 L 16 168 L 24 168 L 26 80 Z" fill="rgba(255,255,255,0.05)"></path>

<ellipse cx="35" cy="80" rx="22" ry="7" fill="url(#metalRim)"></ellipse>

<ellipse cx="35" cy="80" rx="16" ry="5" fill="#020203"></ellipse>

<rect x="40" y="88" width="14" height="20" rx="1" fill="url(#chipFace)" stroke="#000" strokeWidth="0.4"></rect>
<g fill="#3A3A40">
<rect x="42" y="92" width="2" height="0.6"></rect>
<rect x="42" y="95" width="2" height="0.6"></rect>
<rect x="42" y="98" width="2" height="0.6"></rect>
<rect x="42" y="101" width="2" height="0.6"></rect>
<rect x="50" y="92" width="2" height="0.6"></rect>
<rect x="50" y="95" width="2" height="0.6"></rect>
<rect x="50" y="98" width="2" height="0.6"></rect>
<rect x="50" y="101" width="2" height="0.6"></rect>
</g>
</g>

<line x1="700" y1="305" x2="700" y2="395" stroke="rgba(199,203,209,0.25)" strokeWidth="0.6" strokeDasharray="1 3"></line>
<text x="700" y="412" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#666A73" letterSpacing="1.5">PROCESSOR</text>
<text x="700" y="424" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill="#444" letterSpacing="1">DOWNSTREAM · REDUCED LOAD</text>

<g transform="translate(40, 495)">
<line x1="0" y1="0" x2="680" y2="0" stroke="rgba(199,203,209,0.1)"></line>
<text x="0" y="14" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#666A73" letterSpacing="1">SIGNAL ORIGIN</text>
<text x="680" y="14" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#666A73" letterSpacing="1">DIGITAL DOMAIN →</text>
</g>
</svg>
</div>
</div>
</div>
</section>

<section className="app-diagram-transition" data-screen-label="03 Diagram Transition">
<DiagramTransition />
</section>

<section className="app-section" data-screen-label="04 Verticals">
<div className="app-section-inner">
<div className="verticals-intro reveal">
<div>
<div className="app-eyebrow"><span>II — Where this changes products today</span></div>
<h2 className="app-h2">Three industries where the shift is most direct.</h2>
</div>
<p className="app-lede">The same architectural change applies wherever sensors, signals, and decisions meet. These are three of the markets where Kaspix is most directly useful today.</p>
</div>

<div className="verticals-stack" id="verticalsStack">

<aside className="verticals-sticky" aria-hidden="true">
<div className="vsticky-counter"><span><b id="vsCurrent">01</b> / 03 — Verticals</span></div>
<div className="vsticky-titles">
<div className="vsticky-title active" data-idx="0">
<h3>Industrial Systems</h3>
<p>Continuous monitoring, predictive control, and signal-level intelligence — at the cost economics of an industrial component.</p>
<img src="assets/industrial_systems.jpeg" alt="industrial system" />
</div>
<div className="vsticky-title" data-idx="1">
<h3>Battery Management Systems</h3>
<p>Cell-level intelligence at the per-cell economics modern packs demand — milliwatts, microseconds, no central processing.</p>
<img src="assets/automotive-example.jpeg" alt="Battery Management Systems" />
</div>
<div className="vsticky-title" data-idx="2">
<h3>Automotive Sensors</h3>
<p>Perception, fusion, and decision-making at the sensor — not in a centralized ECU two pipelines downstream.</p>
<img src="assets/battery_ms.jpeg" alt="Automotive Sensors" />
</div>
</div>
<div className="vsticky-progress" role="tablist">
<button type="button" className="active" data-target="0"><span>Industrial</span></button>
<button type="button" data-target="1"><span>BMS</span></button>
<button type="button" data-target="2"><span>Automotive</span></button>
</div>
</aside>

<div className="verticals-content">

<article className="vertical-panel" id="vp-0" data-idx="0" data-screen-label="04a Industrial">
<div className="vertical-panel-mobile-head">
<div className="vertical-num">01 / Vertical</div>
<h3>Industrial Systems</h3>
<p>Continuous monitoring, predictive control, and signal-level intelligence — at the cost economics of an industrial component.</p>
</div>
<div className="vertical-panel-marker">01 / Vertical</div>
<div className="v-blocks">
<div className="v-block">
<div className="v-block-label">The problem</div>
<h4>Industrial intelligence runs into power, latency, and connectivity walls.</h4>
<p>Modern industrial systems need smarter local decisions — predictive maintenance, anomaly detection, adaptive control — but the digital path forces every signal through ADCs, microcontrollers, and gateways. Power budgets balloon. Latency breaks real-time control loops. Connectivity becomes a single point of failure in environments where it shouldn't exist.</p>
</div>
<div className="v-block">
<div className="v-block-label">What Kaspix enables</div>
<h4>Intelligence as a peripheral layer — analog, deterministic, and always on.</h4>
<p>Move signal fusion, anomaly detection, and trigger logic into a physical AI layer that runs at the analog level. <strong>No central processor required for routine intelligence.</strong> No firmware updates for adaptive behavior. Decision latency in microseconds, not milliseconds.</p>
</div>
<div className="v-block">
<div className="v-block-label">What you can build</div>
<ul className="build-list">
<li>Predictive maintenance modules embedded in machine sensors</li>
<li>Real-time anomaly detection in vibration, acoustic, or thermal signals</li>
<li>Adaptive control loops that respond at signal speed, without an MCU</li>
<li>Multi-sensor fusion with deterministic latency for safety-critical systems</li>
<li>Always-on monitoring on energy harvested from the environment</li>
</ul>
</div>
<div className="v-bridge"><a href="#cta">Designed with the Agent</a></div>
</div>
</article>

<article className="vertical-panel" id="vp-1" data-idx="1" data-screen-label="04b BMS">
<div className="vertical-panel-mobile-head">
<div className="vertical-num">02 / Vertical</div>
<h3>Battery Management Systems</h3>
<p>Cell-level intelligence at the per-cell economics modern packs demand — milliwatts, microseconds, no central processing.</p>
</div>
<div className="vertical-panel-marker">02 / Vertical</div>
<div className="v-blocks">
<div className="v-block">
<div className="v-block-label">The problem</div>
<h4>BMS need ever-smarter intelligence — but per-cell economics don't allow it.</h4>
<p>Modern battery packs demand cell-level monitoring, fault prediction, and adaptive balancing. The digital path to that intelligence is too power-hungry, too slow, or too expensive once multiplied across hundreds or thousands of cells. The result: most cells are still dumb measurement points reporting up to a centralized BMS that processes everything in software.</p>
</div>
<div className="v-block">
<div className="v-block-label">What Kaspix enables</div>
<h4>AI as a physical component embedded directly in the cell architecture.</h4>
<p>Cell-level intelligence that lives on milliwatts. Fault detection that runs at signal speed, before digitization. Adaptive balancing that learns local cell behavior without firmware updates. <strong>Each cell becomes its own decision-maker</strong>, with the central BMS becoming an aggregator rather than a bottleneck.</p>
</div>
<div className="v-block">
<div className="v-block-label">What you can build</div>
<ul className="build-list">
<li>Per-cell predictive health monitoring for EV battery packs</li>
<li>Real-time anomaly detection in grid-scale storage</li>
<li>Adaptive thermal management without central processing</li>
<li>Self-calibrating impedance tracking across cell aging</li>
<li>Sub-millisecond fault isolation for safety-critical applications</li>
</ul>
</div>
<div className="v-bridge"><a href="#cta">Designed with the Agent</a></div>
</div>
</article>

<article className="vertical-panel" id="vp-2" data-idx="2" data-screen-label="04c Automotive">
<div className="vertical-panel-mobile-head">
<div className="vertical-num">03 / Vertical</div>
<h3>Automotive Sensors</h3>
<p>Perception, fusion, and decision-making at the sensor — not in a centralized ECU two pipelines downstream.</p>
</div>
<div className="vertical-panel-marker">03 / Vertical</div>
<div className="v-blocks">
<div className="v-block">
<div className="v-block-label">The problem</div>
<h4>Modern vehicles drown in raw sensor data — and the bandwidth tax keeps growing.</h4>
<p>Cameras, radar, LiDAR, IMUs, microphones, environmental sensors — every new generation of vehicles adds more signal sources that all funnel raw data into ECUs and SoCs through saturated buses. Latency, power consumption, harness complexity, and computational cost grow faster than the perception capabilities they enable.</p>
</div>
<div className="v-block">
<div className="v-block-label">What Kaspix enables</div>
<h4>Decisions made where the signal is born.</h4>
<p>Sensor-level inference that pre-processes, fuses, and triggers locally — sending downstream only the events that matter. <strong>The bus carries decisions, not raw data.</strong> Latency drops. Power drops. Harness complexity drops. And perception scales without overwhelming the central compute architecture.</p>
</div>
<div className="v-block">
<div className="v-block-label">What you can build</div>
<ul className="build-list">
<li>Smart sensors that fuse vision, radar, and IMU locally</li>
<li>Pre-processing layers that compress raw data into actionable events</li>
<li>Always-on driver and cabin monitoring at sub-milliwatt power</li>
<li>Tire, wheel, and suspension sensors with embedded anomaly detection</li>
<li>Safety-critical trigger logic with deterministic latency, sensor-side</li>
</ul>
</div>
<div className="v-bridge"><a href="#cta">Designed with the Agent</a></div>
</div>
</article>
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
