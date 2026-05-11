import { usePageEffects } from '../hooks/usePageEffects.js';

const PAGE_CSS = "\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Light.ttf') format('truetype'); font-weight: 300; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Regular.ttf') format('truetype'); font-weight: 400; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Medium.ttf') format('truetype'); font-weight: 500; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-SemiBold.ttf') format('truetype'); font-weight: 600; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Bold.ttf') format('truetype'); font-weight: 700; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-ExtraBold.ttf') format('truetype'); font-weight: 800; }\n\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\nhtml { scroll-behavior: smooth; font-size: 16px; }\nbody { background: #0E0E10; color: #F5F7FA; font-family: 'Open Sans', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }\n::selection { background: rgba(135,0,0,0.4); color: #F5F7FA; }\n::-webkit-scrollbar { width: 5px; }\n::-webkit-scrollbar-track { background: #0E0E10; }\n::-webkit-scrollbar-thumb { background: #2A2C31; border-radius: 3px; }\n\na { color: inherit; }\n\n.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0,0,0.2,1), transform 0.5s cubic-bezier(0,0,0.2,1); }\n.reveal.visible { opacity: 1; transform: none; }\n\n.grid-texture {\n  position: absolute; inset: 0; pointer-events: none;\n  background-image: linear-gradient(rgba(199,203,209,0.03) 1px, transparent 1px),\n                    linear-gradient(90deg, rgba(199,203,209,0.03) 1px, transparent 1px);\n  background-size: 48px 48px;\n}\n\n/* ── NAV ─────────────────────────────────────────────────── */\n.kx-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 200; background: transparent; border-bottom: 1px solid transparent; transition: all 220ms cubic-bezier(0,0,0.2,1); }\n.kx-nav.scrolled { background: rgba(14,14,16,0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom-color: rgba(199,203,209,0.07); }\n.kx-nav-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; height: 68px; display: flex; align-items: center; justify-content: space-between; }\n.kx-nav-logo { display: block; }\n.kx-nav-logo img { height: 26px; display: block; }\n.kx-nav-links { display: flex; gap: 36px; align-items: center; }\n.kx-nav-links a { font-family: 'Open Sans', sans-serif; font-size: 14px; font-weight: 600; color: #666A73; text-decoration: none; letter-spacing: 0.01em; padding-bottom: 2px; transition: color 150ms; }\n.kx-nav-links a:hover { color: #F5F7FA; }\n.kx-nav-links a.active { color: #F5F7FA; border-bottom: 1px solid #870000; }\n.kx-nav-cta { font-family: 'Karla', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; background: #870000; color: #F5F7FA; border: none; border-radius: 3px; padding: 10px 22px; cursor: pointer; transition: background 150ms; text-decoration: none; }\n.kx-nav-cta:hover { background: #A30000; }\n\n/* ── HERO ────────────────────────────────────────────────── */\n.tech-hero {\n  position: relative;\n  padding: 180px 40px 110px;\n  background: #0E0E10;\n  overflow: hidden;\n  border-bottom: 1px solid rgba(199,203,209,0.06);\n}\n.tech-hero-svg {\n  position: absolute; inset: 0; z-index: 0;\n  width: 100%; height: 100%;\n  opacity: 0.55;\n}\n.tech-hero-overlay {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background:\n    radial-gradient(ellipse 70% 80% at 50% 50%, rgba(14,14,16,0.45), rgba(14,14,16,0.92)),\n    linear-gradient(180deg, rgba(14,14,16,0.7) 0%, rgba(14,14,16,0.45) 40%, rgba(14,14,16,0.96) 100%);\n}\n.tech-hero-tint {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background: radial-gradient(ellipse 50% 50% at 50% 60%, rgba(135,0,0,0.18), transparent 70%);\n  mix-blend-mode: screen;\n}\n.tech-hero-grid {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0.5;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.04) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.tech-hero-inner {\n  position: relative; z-index: 2;\n  max-width: 920px; margin: 0 auto; text-align: center;\n}\n.tech-hero-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.tech-hero-eyebrow::before, .tech-hero-eyebrow::after { content: ''; width: 24px; height: 1px; background: #870000; }\n.tech-hero h1 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(34px, 4.4vw, 60px);\n  line-height: 1.06; letter-spacing: -0.025em;\n  color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.tech-hero h1 em {\n  font-style: normal; color: #870000; font-weight: 800;\n}\n.tech-hero-sub {\n  font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.7;\n  color: #C7CBD1; max-width: 640px; margin: 0 auto;\n}\n.tech-hero-meta {\n  display: flex; justify-content: center; gap: 36px; flex-wrap: wrap;\n  margin-top: 48px; padding-top: 28px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #666A73;\n  max-width: 720px; margin-left: auto; margin-right: auto;\n}\n.tech-hero-meta span::before { content: '— '; color: #870000; }\n\n/* ── SECTIONS ────────────────────────────────────────────── */\n.kx-section { padding: 120px 0; border-top: 1px solid rgba(199,203,209,0.06); position: relative; }\n.kx-section.alt { background: #1A1B1F; }\n.kx-section-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; position: relative; }\n\n.kx-eyebrow { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }\n.kx-eyebrow::before { content: ''; width: 20px; height: 1px; background: #870000; }\n.kx-eyebrow span { font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.16em; color: #870000; }\n.kx-h2 { font-family: 'Karla', sans-serif; font-weight: 800; font-size: clamp(28px, 3.5vw, 44px); line-height: 1.1; letter-spacing: -0.02em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty; }\n.kx-h2 em { font-style: normal; color: #870000; font-weight: 800; }\n.kx-lede { font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.75; color: #666A73; max-width: 580px; }\n.kx-lede strong { color: #C7CBD1; font-weight: 600; }\n\n/* ── PIPELINE: Specify → Compile → Manufacture ──────────── */\n.pipe-grid {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr auto 1fr;\n  gap: 0;\n  margin-top: 56px;\n  align-items: stretch;\n}\n.pipe-step {\n  background: #0E0E10;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-top: 2px solid #870000;\n  padding: 28px 28px 26px;\n  border-radius: 4px;\n  display: flex; flex-direction: column;\n  position: relative;\n  transition: transform 200ms cubic-bezier(0,0,0.2,1), border-color 200ms;\n}\n.kx-section.alt .pipe-step { background: #111113; }\n.pipe-step:hover { transform: translateY(-3px); border-color: rgba(199,203,209,0.18); border-top-color: #A30000; }\n.pipe-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.pipe-step h3 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 22px;\n  color: #F5F7FA; margin-bottom: 10px; letter-spacing: -0.005em;\n}\n.pipe-step p {\n  font-family: 'Open Sans', sans-serif; font-size: 14px; line-height: 1.65;\n  color: #C7CBD1;\n}\n.pipe-step .pipe-detail {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  line-height: 1.6; color: #666A73;\n  margin-top: 18px; padding-top: 14px;\n  border-top: 1px dashed rgba(199,203,209,0.1);\n  letter-spacing: 0.06em; text-transform: uppercase;\n}\n.pipe-arrow {\n  align-self: center; padding: 0 18px;\n  color: #870000; font-family: 'JetBrains Mono', monospace;\n  font-size: 18px; font-weight: 600;\n}\n\n/* ── COMPILER VISUAL (math → compiler → circuit) ────────── */\n.compiler-stage {\n  position: relative;\n  background: #07070A;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 6px;\n  padding: 40px 32px 56px;\n  overflow: hidden;\n  margin-top: 48px;\n  box-shadow: 0 24px 80px rgba(0,0,0,0.6), inset 0 0 80px rgba(135,0,0,0.04);\n}\n.compiler-stage-corner {\n  position: absolute; width: 14px; height: 14px;\n  border: 1px solid rgba(199,203,209,0.18);\n}\n.compiler-stage-corner.tl { top: 12px; left: 12px; border-right: 0; border-bottom: 0; }\n.compiler-stage-corner.tr { top: 12px; right: 12px; border-left: 0; border-bottom: 0; }\n.compiler-stage-corner.bl { bottom: 12px; left: 12px; border-right: 0; border-top: 0; }\n.compiler-stage-corner.br { bottom: 12px; right: 12px; border-left: 0; border-top: 0; }\n.compiler-stage-label {\n  position: absolute; top: 16px; left: 32px;\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.18em; color: #666A73; text-transform: uppercase;\n}\n.compiler-stage-meta {\n  position: absolute; top: 16px; right: 32px;\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.12em; color: #666A73; text-transform: uppercase;\n}\n\n.compiler-axis {\n  display: grid; grid-template-columns: 1fr 1fr 1fr;\n  gap: 0; margin-top: 28px;\n  font-family: 'JetBrains Mono', monospace; font-size: 9.5px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #666A73;\n  padding: 14px 0 0;\n  border-top: 1px solid rgba(199,203,209,0.08);\n}\n.compiler-axis div { display: flex; align-items: center; gap: 10px; }\n.compiler-axis div::before { content: ''; width: 14px; height: 1px; background: #870000; }\n.compiler-axis div b { color: #C7CBD1; font-weight: 500; }\n\n/* ── CLOSURE THEOREM ────────────────────────────────────── */\n.closure-grid { display: grid; grid-template-columns: 1fr 1.05fr; gap: 80px; align-items: start; }\n.closure-prose p {\n  font-family: 'Open Sans', sans-serif; font-size: 15px; line-height: 1.75; color: #666A73; margin-bottom: 18px;\n}\n.closure-prose p strong { color: #F5F7FA; font-weight: 600; }\n.closure-pull {\n  margin-top: 28px; padding: 22px 24px;\n  background: rgba(135,0,0,0.06); border-left: 2px solid #870000;\n  font-family: 'Karla', sans-serif; font-weight: 600; font-size: 17px;\n  color: #F5F7FA; line-height: 1.45;\n}\n.closure-pull em { font-style: normal; color: #870000; }\n\n.closure-card {\n  background: #0E0E10; border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 6px; padding: 36px 36px 32px; position: relative;\n  box-shadow: 0 24px 80px rgba(0,0,0,0.5);\n}\n.closure-card::before {\n  content: ''; position: absolute; top: 0; left: 0;\n  width: 3px; height: 100%; background: #870000;\n  border-top-left-radius: 6px; border-bottom-left-radius: 6px;\n}\n.closure-card-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 20px; font-weight: 500;\n}\n.closure-card h3 {\n  font-family: 'Karla', sans-serif; font-weight: 700;\n  font-size: 22px; line-height: 1.3; letter-spacing: -0.005em;\n  color: #F5F7FA; margin-bottom: 24px;\n}\n.closure-card h3 em { font-style: normal; color: #870000; font-weight: 700; }\n.closure-card p {\n  font-family: 'Open Sans', sans-serif; font-size: 14px; line-height: 1.7;\n  color: #C7CBD1; margin-bottom: 14px;\n}\n.closure-card p strong { color: #F5F7FA; font-weight: 600; }\n\n.closure-formula {\n  margin-top: 22px; padding: 16px 18px;\n  background: rgba(135,0,0,0.07);\n  border: 1px solid rgba(135,0,0,0.25);\n  border-radius: 3px;\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 13px; line-height: 1.55; color: #F5F7FA;\n}\n.closure-formula b { color: #870000; font-weight: 500; }\n\n/* ── PILLARS (5 commitments — sticky-scroll) ────────────── */\n.pillars-stack {\n  position: relative;\n  display: grid;\n  grid-template-columns: 0.9fr 1.4fr;\n  gap: 64px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n}\n.pillars-sticky {\n  position: sticky; top: 120px; align-self: start;\n  height: calc(100vh - 200px); max-height: 560px;\n  display: flex; flex-direction: column;\n  padding-top: 48px;\n}\n.psticky-counter {\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #666A73;\n  display: flex; align-items: center; gap: 12px; margin-bottom: 32px;\n}\n.psticky-counter::before { content: ''; width: 18px; height: 1px; background: rgba(199,203,209,0.25); }\n.psticky-counter b { color: #870000; font-weight: 600; }\n.psticky-titles { position: relative; flex: 1; }\n.psticky-title {\n  position: absolute; inset: 0;\n  opacity: 0; transform: translateY(14px);\n  transition: opacity 450ms cubic-bezier(0,0,0.2,1), transform 450ms cubic-bezier(0,0,0.2,1);\n  pointer-events: none;\n}\n.psticky-title.active { opacity: 1; transform: none; pointer-events: auto; }\n.psticky-title h3 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(26px, 3vw, 38px); line-height: 1.1;\n  letter-spacing: -0.025em; color: #F5F7FA; margin-bottom: 18px;\n  text-wrap: balance;\n}\n.psticky-title p {\n  font-family: 'Open Sans', sans-serif; font-size: 14.5px; line-height: 1.65;\n  color: #666A73; max-width: 360px;\n}\n.psticky-progress {\n  display: flex; gap: 6px; margin-top: auto; padding-top: 32px;\n}\n.psticky-progress button {\n  flex: 1; height: 3px; padding: 10px 0; background: transparent;\n  border: none; cursor: pointer; position: relative;\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #444;\n  text-align: left; transition: color 250ms;\n}\n.psticky-progress button::before {\n  content: ''; position: absolute; left: 0; right: 0; top: 0;\n  height: 1px; background: rgba(199,203,209,0.12);\n  transition: background 250ms, height 250ms;\n}\n.psticky-progress button::after {\n  content: ''; position: absolute; left: 0; top: 0;\n  height: 1px; width: 0; background: #870000;\n  transition: width 600ms cubic-bezier(0,0,0.2,1);\n}\n.psticky-progress button.active { color: #C7CBD1; }\n.psticky-progress button.active::after, .psticky-progress button.done::after { width: 100%; }\n.psticky-progress button span { display: block; padding-top: 14px; }\n\n.pillars-content { display: flex; flex-direction: column; }\n.pillar-panel {\n  padding: 64px 0 80px;\n  border-bottom: 1px solid rgba(199,203,209,0.08);\n}\n.pillar-panel:last-child { border-bottom: none; }\n.pillar-marker {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #870000;\n  margin-bottom: 18px; display: flex; align-items: center; gap: 12px;\n  opacity: 0; transform: translateY(10px);\n  transition: opacity 600ms cubic-bezier(0,0,0.2,1), transform 600ms cubic-bezier(0,0,0.2,1);\n}\n.pillar-marker::before { content: ''; width: 18px; height: 1px; background: #870000; }\n.pillar-panel.in-view .pillar-marker { opacity: 1; transform: none; }\n.pillar-mobile-head { display: none; }\n.p-blocks { display: flex; flex-direction: column; gap: 28px; }\n.p-block-label {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #870000;\n  margin-bottom: 8px;\n}\n.p-block h4 {\n  font-family: 'Karla', sans-serif; font-weight: 700;\n  font-size: 17px; color: #F5F7FA; line-height: 1.35;\n  margin-bottom: 10px;\n}\n.p-block p {\n  font-family: 'Open Sans', sans-serif; font-size: 14px;\n  line-height: 1.7; color: #666A73;\n}\n.p-block p strong { color: #F5F7FA; font-weight: 600; }\n.p-spec {\n  margin-top: 10px;\n  padding: 12px 14px;\n  background: rgba(135,0,0,0.05);\n  border-left: 1.5px solid #870000;\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  letter-spacing: 0.06em; color: #C7CBD1;\n  text-transform: uppercase; line-height: 1.55;\n}\n\n/* ── MODEL = CIRCUIT TABLE ──────────────────────────────── */\n.mc-grid {\n  display: grid; grid-template-columns: 1fr 1.2fr; gap: 64px;\n  align-items: start; margin-top: 48px;\n}\n.mc-prose p {\n  font-family: 'Open Sans', sans-serif; font-size: 15px; line-height: 1.75;\n  color: #666A73; margin-bottom: 18px;\n}\n.mc-prose p strong { color: #F5F7FA; font-weight: 600; }\n.mc-claim {\n  margin-top: 28px; padding: 20px 24px;\n  background: rgba(135,0,0,0.06); border-left: 2px solid #870000;\n  font-family: 'Karla', sans-serif; font-weight: 600; font-size: 17px;\n  color: #F5F7FA; line-height: 1.45;\n}\n.mc-claim em { font-style: normal; color: #870000; }\n\n.mc-table {\n  background: #0E0E10; border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 4px; overflow: hidden;\n}\n.kx-section.alt .mc-table { background: #111113; }\n.mc-table-head {\n  display: grid; grid-template-columns: 1fr 32px 1fr;\n  align-items: center;\n  background: #1A1B1F;\n  padding: 14px 24px;\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase;\n  border-bottom: 1px solid rgba(199,203,209,0.08);\n}\n.mc-table-head .h-from { color: #666A73; }\n.mc-table-head .h-arrow { color: #870000; text-align: center; }\n.mc-table-head .h-to { color: #870000; }\n.mc-row {\n  display: grid; grid-template-columns: 1fr 32px 1fr;\n  align-items: center; padding: 18px 24px;\n  border-bottom: 1px solid rgba(199,203,209,0.06);\n  transition: background 200ms;\n}\n.mc-row:last-child { border-bottom: none; }\n.mc-row:hover { background: rgba(135,0,0,0.04); }\n.mc-from-label, .mc-to-label {\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #666A73;\n  margin-bottom: 4px; display: block;\n}\n.mc-from {\n  font-family: 'Open Sans', sans-serif; font-size: 14px; color: #C7CBD1;\n}\n.mc-to {\n  font-family: 'Open Sans', sans-serif; font-size: 14px; color: #F5F7FA; font-weight: 600;\n}\n.mc-arrow {\n  color: #870000; text-align: center;\n  font-family: 'JetBrains Mono', monospace; font-size: 14px;\n}\n\n/* ── BUILT (3 cards) ────────────────────────────────────── */\n.built-grid {\n  display: grid; grid-template-columns: repeat(3, 1fr);\n  gap: 20px; margin-top: 48px;\n}\n.built-card {\n  background: #0E0E10; border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 4px; padding: 28px; display: flex; flex-direction: column;\n  transition: transform 200ms cubic-bezier(0,0,0.2,1), border-color 200ms;\n  position: relative;\n}\n.kx-section.alt .built-card { background: #111113; }\n.built-card:hover { transform: translateY(-3px); border-color: rgba(199,203,209,0.18); }\n.built-card .built-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.built-card h4 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 19px;\n  color: #F5F7FA; margin-bottom: 10px; letter-spacing: -0.005em; line-height: 1.3;\n}\n.built-card p {\n  font-family: 'Open Sans', sans-serif; font-size: 14px;\n  line-height: 1.7; color: #666A73;\n}\n.built-pull {\n  margin-top: 56px; padding-top: 32px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n  text-align: center;\n  font-family: 'Karla', sans-serif; font-weight: 700;\n  font-size: clamp(20px, 2.4vw, 28px);\n  color: #F5F7FA; letter-spacing: -0.01em;\n}\n.built-pull em { font-style: normal; color: #870000; }\n\n/* ── BRIDGE ─────────────────────────────────────────────── */\n.bridge-inner {\n  max-width: 720px; margin: 0 auto; text-align: center;\n}\n.bridge-inner .kx-eyebrow {\n  justify-content: center;\n}\n.bridge-inner .kx-eyebrow::after {\n  content: ''; width: 20px; height: 1px; background: #870000;\n}\n.bridge-inner .kx-h2 {\n  margin-left: auto; margin-right: auto; max-width: none;\n}\n.bridge-inner p {\n  font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.75;\n  color: #C7CBD1; max-width: 600px; margin: 0 auto;\n}\n\n/* ── FINAL CTA ──────────────────────────────────────────── */\n.kx-cta {\n  position: relative; padding: 120px 40px;\n  background: #0A0507; border-top: 1px solid rgba(135,0,0,0.3); border-bottom: 1px solid rgba(135,0,0,0.3);\n  overflow: hidden; text-align: center;\n}\n.kx-cta::before {\n  content: ''; position: absolute; inset: 0;\n  background: radial-gradient(ellipse 60% 110% at 50% 50%, rgba(135,0,0,0.22), transparent 70%);\n  pointer-events: none;\n}\n.kx-cta::after {\n  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0.6;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.025) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.025) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.kx-cta-inner { position: relative; max-width: 720px; margin: 0 auto; }\n.kx-cta-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.kx-cta-eyebrow::before, .kx-cta-eyebrow::after { content: ''; width: 22px; height: 1px; background: #870000; }\n.kx-cta h2 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(36px, 5vw, 60px); line-height: 1.05;\n  letter-spacing: -0.03em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.kx-cta h2 em { font-style: normal; color: #870000; }\n.kx-cta p {\n  font-family: 'Open Sans', sans-serif; font-size: 15px; line-height: 1.7;\n  color: #C7CBD1; margin: 0 auto 40px; max-width: 560px;\n}\n.kx-cta-button {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 13px;\n  letter-spacing: 0.1em; text-transform: uppercase;\n  background: #870000; color: #F5F7FA; border: none; border-radius: 3px;\n  padding: 16px 32px; cursor: pointer; text-decoration: none;\n  box-shadow: 0 0 32px rgba(135,0,0,0.4);\n  transition: all 200ms;\n}\n.kx-cta-button:hover { background: #A30000; box-shadow: 0 0 48px rgba(135,0,0,0.55); }\n.kx-cta-button::after { content: '→'; transition: transform 200ms; }\n.kx-cta-button:hover::after { transform: translateX(4px); }\n\n/* ── FOOTER ─────────────────────────────────────────────── */\n.kx-footer { background: #0E0E10; border-top: 1px solid rgba(199,203,209,0.06); }\n.kx-footer-statement { border-bottom: 1px solid rgba(199,203,209,0.06); padding: 64px 40px; }\n.kx-footer-statement-inner { max-width: 1280px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 48px; }\n.kx-footer-statement p { font-family: 'Karla', sans-serif; font-weight: 700; font-size: clamp(20px, 2.4vw, 30px); color: #F5F7FA; line-height: 1.25; max-width: 600px; letter-spacing: -0.01em; text-wrap: pretty; }\n.kx-footer-statement p span { color: #666A73; }\n.kx-footer-links { padding: 56px 40px 40px; }\n.kx-footer-links-inner { max-width: 1280px; margin: 0 auto; }\n.kx-footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 56px; }\n.kx-footer-brand img { height: 22px; margin-bottom: 18px; display: block; }\n.kx-footer-brand p { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; line-height: 1.7; max-width: 220px; }\n.kx-footer-col h4 { font-family: 'Open Sans', sans-serif; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: #666A73; margin-bottom: 16px; }\n.kx-footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }\n.kx-footer-col a { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-col a:hover { color: #C7CBD1; }\n.kx-footer-bottom { border-top: 1px solid rgba(199,203,209,0.07); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; font-family: 'Open Sans', sans-serif; font-size: 12px; color: #666A73; }\n.kx-footer-bottom .legal { display: flex; gap: 24px; }\n.kx-footer-bottom a { color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-bottom a:hover { color: #C7CBD1; }\n\n/* ── RESPONSIVE ─────────────────────────────────────────── */\n@media (max-width: 980px) {\n  .kx-nav-inner { padding: 0 20px; }\n  .kx-nav-links { gap: 16px; }\n  .kx-nav-links a:not(.active) { display: none; }\n  .tech-hero { padding: 130px 20px 80px; }\n  .kx-section { padding: 80px 0; }\n  .kx-section-inner { padding: 0 20px; }\n  .pipe-grid { grid-template-columns: 1fr; gap: 12px; }\n  .pipe-arrow { transform: rotate(90deg); padding: 0; }\n  .closure-grid { grid-template-columns: 1fr; gap: 32px; }\n  .pillars-stack { grid-template-columns: 1fr; gap: 0; border-top: none; }\n  .pillars-sticky { display: none; }\n  .pillar-panel { padding: 48px 0 56px; border-top: 1px solid rgba(199,203,209,0.08); border-bottom: none; }\n  .pillar-panel:first-child { border-top: none; padding-top: 16px; }\n  .pillar-mobile-head { display: block; margin-bottom: 28px; }\n  .pillar-mobile-head .pillar-num { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #870000; margin-bottom: 14px; display: flex; align-items: center; gap: 12px; }\n  .pillar-mobile-head .pillar-num::before { content: ''; width: 18px; height: 1px; background: #870000; }\n  .pillar-mobile-head h3 { font-family: 'Karla', sans-serif; font-weight: 800; font-size: clamp(24px, 6vw, 30px); line-height: 1.1; letter-spacing: -0.02em; color: #F5F7FA; margin-bottom: 14px; }\n  .pillar-mobile-head p { font-family: 'Open Sans', sans-serif; font-size: 14px; line-height: 1.65; color: #666A73; }\n  .mc-grid { grid-template-columns: 1fr; gap: 32px; }\n  .built-grid { grid-template-columns: 1fr; gap: 14px; }\n  .kx-footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }\n  .kx-footer-statement-inner { flex-direction: column; align-items: flex-start; gap: 24px; }\n  .kx-footer-bottom { flex-direction: column; gap: 12px; align-items: flex-start; }\n  .kx-cta { padding: 80px 20px; }\n  .compiler-stage { padding: 32px 16px 40px; }\n  .compiler-axis { grid-template-columns: 1fr; gap: 8px; }\n}\n";

export default function Technology() {
  usePageEffects({"navReveal": true, "pillars": true});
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
<a href="technology.html" className="active">Technology</a>
<a href="applications.html">Applications</a>
<a href="about.html">About Kaspix</a>
</nav>
<a href="#cta" className="kx-nav-cta">Request Access</a>
</div>
</header>
<main>

<section className="tech-hero" data-screen-label="01 Hero">

<svg className="tech-hero-svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<radialGradient id="hRedGlow" cx="50%" cy="50%" r="50%">
<stop offset="0%" stopColor="#870000" stopOpacity="0.6"></stop>
<stop offset="100%" stopColor="#870000" stopOpacity="0"></stop>
</radialGradient>
<linearGradient id="hFlow" x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" stopColor="#870000" stopOpacity="0"></stop>
<stop offset="50%" stopColor="#FF3838" stopOpacity="0.7"></stop>
<stop offset="100%" stopColor="#870000" stopOpacity="0"></stop>
</linearGradient>
<filter id="hSoftGlow" x="-50%" y="-50%" width="200%" height="200%">
<feGaussianBlur stdDeviation="3.5" result="b"></feGaussianBlur>
<feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
</filter>
</defs>

<ellipse cx="800" cy="380" rx="520" ry="280" fill="url(#hRedGlow)" opacity="0.55"></ellipse>

<g opacity="0.45" fontFamily="JetBrains Mono, monospace" fill="#666A73">
<text x="80" y="120" fontSize="14" letterSpacing="2">∂L/∂W = ∇·(W·x)</text>
<text x="60" y="170" fontSize="11" letterSpacing="1.5">f: ℝⁿ → ℝᵐ</text>
<text x="120" y="220" fontSize="12" letterSpacing="1.5">y = σ(Wx + b)</text>
<text x="80" y="540" fontSize="11" letterSpacing="1.5">‖∇f(x*)‖ ≤ ε</text>
<text x="140" y="590" fontSize="13" letterSpacing="1.8">argmin  L(θ)</text>
<text x="100" y="640" fontSize="10" letterSpacing="1.5">θ ∈ Θ_convex</text>
</g>

<g transform="translate(180, 290)" opacity="0.55">
<g stroke="rgba(199,203,209,0.18)" strokeWidth="0.7" fill="none">
<line x1="0" y1="0" x2="0" y2="120"></line>
<line x1="40" y1="0" x2="40" y2="120"></line>
<line x1="80" y1="0" x2="80" y2="120"></line>
<line x1="120" y1="0" x2="120" y2="120"></line>
<line x1="0" y1="0" x2="120" y2="0"></line>
<line x1="0" y1="40" x2="120" y2="40"></line>
<line x1="0" y1="80" x2="120" y2="80"></line>
<line x1="0" y1="120" x2="120" y2="120"></line>
</g>
<g fill="#C7CBD1">
<circle cx="0" cy="0" r="2"></circle><circle cx="40" cy="0" r="2"></circle><circle cx="80" cy="0" r="2"></circle><circle cx="120" cy="0" r="2"></circle>
<circle cx="0" cy="40" r="2"></circle><circle cx="40" cy="40" r="2"></circle><circle cx="80" cy="40" r="2"></circle><circle cx="120" cy="40" r="2"></circle>
<circle cx="0" cy="80" r="2"></circle><circle cx="40" cy="80" r="2"></circle><circle cx="80" cy="80" r="2"></circle><circle cx="120" cy="80" r="2"></circle>
<circle cx="0" cy="120" r="2"></circle><circle cx="40" cy="120" r="2"></circle><circle cx="80" cy="120" r="2"></circle><circle cx="120" cy="120" r="2"></circle>
</g>
</g>
<text x="180" y="270" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#870000" letterSpacing="2" opacity="0.85">MODEL · W ∈ ℝⁿˣⁿ</text>

<g stroke="url(#hFlow)" strokeWidth="1.2" fill="none" opacity="0.55" filter="url(#hSoftGlow)">
<path d="M 320 310 Q 540 310, 700 380"></path>
<path d="M 320 350 Q 540 350, 700 380"></path>
<path d="M 320 390 Q 540 390, 700 380"></path>
<path d="M 320 430 Q 540 430, 700 380"></path>
</g>

<g opacity="0.7">

<g fill="#1A1B1F" stroke="#870000" strokeWidth="0.8">
<circle cx="700" cy="280" r="6"></circle><circle cx="700" cy="340" r="6"></circle><circle cx="700" cy="400" r="6"></circle><circle cx="700" cy="460" r="6"></circle>
<circle cx="800" cy="260" r="6"></circle><circle cx="800" cy="320" r="6"></circle><circle cx="800" cy="380" r="6"></circle><circle cx="800" cy="440" r="6"></circle><circle cx="800" cy="500" r="6"></circle>
<circle cx="900" cy="290" r="6"></circle><circle cx="900" cy="350" r="6"></circle><circle cx="900" cy="410" r="6"></circle><circle cx="900" cy="470" r="6"></circle>
</g>

<g stroke="#870000" strokeWidth="0.5" opacity="0.4">
<line x1="700" y1="280" x2="800" y2="260"></line><line x1="700" y1="280" x2="800" y2="320"></line><line x1="700" y1="280" x2="800" y2="380"></line>
<line x1="700" y1="340" x2="800" y2="260"></line><line x1="700" y1="340" x2="800" y2="320"></line><line x1="700" y1="340" x2="800" y2="380"></line><line x1="700" y1="340" x2="800" y2="440"></line>
<line x1="700" y1="400" x2="800" y2="320"></line><line x1="700" y1="400" x2="800" y2="380"></line><line x1="700" y1="400" x2="800" y2="440"></line><line x1="700" y1="400" x2="800" y2="500"></line>
<line x1="700" y1="460" x2="800" y2="380"></line><line x1="700" y1="460" x2="800" y2="440"></line><line x1="700" y1="460" x2="800" y2="500"></line>
<line x1="800" y1="260" x2="900" y2="290"></line><line x1="800" y1="260" x2="900" y2="350"></line>
<line x1="800" y1="320" x2="900" y2="290"></line><line x1="800" y1="320" x2="900" y2="350"></line><line x1="800" y1="320" x2="900" y2="410"></line>
<line x1="800" y1="380" x2="900" y2="350"></line><line x1="800" y1="380" x2="900" y2="410"></line><line x1="800" y1="380" x2="900" y2="470"></line>
<line x1="800" y1="440" x2="900" y2="410"></line><line x1="800" y1="440" x2="900" y2="470"></line>
<line x1="800" y1="500" x2="900" y2="470"></line>
</g>
</g>
<text x="800" y="220" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#870000" letterSpacing="2" opacity="0.85">COMPILE · kx-compile</text>

<g stroke="url(#hFlow)" strokeWidth="1.2" fill="none" opacity="0.55" filter="url(#hSoftGlow)">
<path d="M 920 310 Q 1080 310, 1180 380"></path>
<path d="M 920 360 Q 1080 360, 1180 380"></path>
<path d="M 920 410 Q 1080 410, 1180 380"></path>
<path d="M 920 460 Q 1080 460, 1180 380"></path>
</g>

<g transform="translate(1200, 280)" opacity="0.85">

<rect x="0" y="0" width="180" height="200" rx="3" fill="#0E0E10" stroke="#3D0608" strokeWidth="0.7"></rect>

<g stroke="#FF3838" strokeWidth="0.6" opacity="0.7" filter="url(#hSoftGlow)">
<line x1="22" y1="20" x2="22" y2="180"></line>
<line x1="46" y1="20" x2="46" y2="180"></line>
<line x1="70" y1="20" x2="70" y2="180"></line>
<line x1="94" y1="20" x2="94" y2="180"></line>
<line x1="118" y1="20" x2="118" y2="180"></line>
<line x1="142" y1="20" x2="142" y2="180"></line>
</g>
<g stroke="#FF3838" strokeWidth="0.6" opacity="0.7" filter="url(#hSoftGlow)">
<line x1="14" y1="36" x2="170" y2="36"></line>
<line x1="14" y1="60" x2="170" y2="60"></line>
<line x1="14" y1="84" x2="170" y2="84"></line>
<line x1="14" y1="108" x2="170" y2="108"></line>
<line x1="14" y1="132" x2="170" y2="132"></line>
<line x1="14" y1="156" x2="170" y2="156"></line>
</g>

<g fill="#FFE0E0" filter="url(#hSoftGlow)">
<circle cx="22" cy="36" r="1.6"></circle><circle cx="46" cy="36" r="1.6"></circle><circle cx="70" cy="36" r="1.6"></circle><circle cx="94" cy="36" r="1.6"></circle><circle cx="118" cy="36" r="1.6"></circle><circle cx="142" cy="36" r="1.6"></circle>
<circle cx="22" cy="60" r="1.6"></circle><circle cx="46" cy="60" r="1.6"></circle><circle cx="70" cy="60" r="1.6"></circle><circle cx="94" cy="60" r="1.6"></circle><circle cx="118" cy="60" r="1.6"></circle><circle cx="142" cy="60" r="1.6"></circle>
<circle cx="22" cy="84" r="1.6"></circle><circle cx="46" cy="84" r="1.6"></circle><circle cx="70" cy="84" r="1.6"></circle><circle cx="94" cy="84" r="1.6"></circle><circle cx="118" cy="84" r="1.6"></circle><circle cx="142" cy="84" r="1.6"></circle>
<circle cx="22" cy="108" r="1.6"></circle><circle cx="46" cy="108" r="1.6"></circle><circle cx="70" cy="108" r="1.6"></circle><circle cx="94" cy="108" r="1.6"></circle><circle cx="118" cy="108" r="1.6"></circle><circle cx="142" cy="108" r="1.6"></circle>
<circle cx="22" cy="132" r="1.6"></circle><circle cx="46" cy="132" r="1.6"></circle><circle cx="70" cy="132" r="1.6"></circle><circle cx="94" cy="132" r="1.6"></circle><circle cx="118" cy="132" r="1.6"></circle><circle cx="142" cy="132" r="1.6"></circle>
<circle cx="22" cy="156" r="1.6"></circle><circle cx="46" cy="156" r="1.6"></circle><circle cx="70" cy="156" r="1.6"></circle><circle cx="94" cy="156" r="1.6"></circle><circle cx="118" cy="156" r="1.6"></circle><circle cx="142" cy="156" r="1.6"></circle>
</g>

<rect x="-4" y="-4" width="188" height="208" rx="5" fill="none" stroke="#FF2828" strokeWidth="0.8" opacity="0.4" filter="url(#hSoftGlow)"></rect>
</g>
<text x="1290" y="260" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#870000" letterSpacing="2" opacity="0.85">CIRCUIT · 6×6 CROSSBAR</text>

<g stroke="rgba(199,203,209,0.18)" strokeWidth="0.6" fill="none">
<path d="M 1380 310 L 1430 310 L 1430 270 L 1500 270"></path>
<path d="M 1380 360 L 1450 360 L 1450 340 L 1520 340"></path>
<path d="M 1380 410 L 1450 410 L 1450 430 L 1520 430"></path>
<path d="M 1380 460 L 1430 460 L 1430 500 L 1500 500"></path>
</g>

<g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666A73" letterSpacing="2">
<text x="180" y="660" opacity="0.6">— MATHEMATICS</text>
<text x="760" y="660" opacity="0.6">— TOPOLOGY</text>
<text x="1240" y="660" opacity="0.6">— PHYSICAL CIRCUIT</text>
</g>
</svg>
<div className="tech-hero-overlay" aria-hidden="true"></div>
<div className="tech-hero-tint" aria-hidden="true"></div>
<div className="tech-hero-grid" aria-hidden="true"></div>
<div className="tech-hero-inner">
<div className="tech-hero-eyebrow">Technology</div>
<h1>The mathematical framework for <em>physical AI.</em></h1>
<p className="tech-hero-sub">Five commitments. One closure theorem. One compiled object — model and circuit, the same.</p>
</div>
</section>

<section className="kx-section" data-screen-label="02 Pipeline">
<div className="kx-section-inner">
<div className="reveal" style={{"marginBottom": "32px"}}>
<div className="kx-eyebrow"><span>I — How it works</span></div>
<h2 className="kx-h2">From specification to manufacturable circuit, in <em>one pipeline.</em></h2>
<p className="kx-lede">Kaspix is a compiler from intelligence to matter. Engineers describe the function their product needs. The framework produces a manufacturable physical circuit that <strong>is</strong> that function.</p><br />
<p className="kx-lede">No coprocessor pipeline. No firmware certification cycle. No silicon supply chain dependency. Just three steps from specification to design files.</p>
</div>
<div className="pipe-grid reveal">
<div className="pipe-step">
<div className="pipe-tag">01 — Specify</div>
<h3>Describe the function</h3>
<p>Function · signals · power budget · environment · certification target.</p>
<div className="pipe-detail">The engineer's input — a functional description, not source code.</div>
</div>
<div className="pipe-arrow">→</div>
<div className="pipe-step">
<div className="pipe-tag">02 — Compile</div>
<h3>Solve, don't search</h3>
<p>Convex training · pathway selection · physical mapping · variation analysis.</p>
<div className="pipe-detail">A deterministic compile, not a hyperparameter expedition.</div>
</div>
<div className="pipe-arrow">→</div>
<div className="pipe-step">
<div className="pipe-tag">03 — Manufacture</div>
<h3>Ship the circuit</h3>
<p>Design files · manufacturing fit report · production-ready output.</p>
<div className="pipe-detail">The same model that trained is the circuit that ships.</div>
</div>
</div>
</div>
</section>

<section className="kx-section alt" data-screen-label="05 Five Commitments">
<div className="grid-texture" style={{"opacity": "0.4"}}></div>
<div className="kx-section-inner">
<div className="reveal" style={{"marginBottom": "64px"}}>
<div className="kx-eyebrow"><span>II — The five commitments</span></div>
<h2 className="kx-h2">Five mathematical commitments, unified <em>for the first time.</em></h2>
<p className="kx-lede">Each is restrictive on its own. Each has been studied in isolation across analog computation, neural networks, optimization, and circuit design. The framework that closes them simultaneously did not exist — until now.</p>
</div>
<div className="pillars-stack" id="pillarsStack">
<aside className="pillars-sticky" aria-hidden="true">
<div className="psticky-counter"><span><b id="psCurrent">01</b> / 05 — Commitments</span></div>
<div className="psticky-titles">
<div className="psticky-title active" data-idx="0">
<h3>Bounded physical domains</h3>
</div>
<div className="psticky-title" data-idx="1">
<h3>Error-tolerant neural families</h3>
</div>
<div className="psticky-title" data-idx="2">
<h3>Convex training</h3>
</div>
<div className="psticky-title" data-idx="3">
<h3>Composable dynamic blocks</h3>
</div>
<div className="psticky-title" data-idx="4">
<h3>Physical instantiation</h3>
</div>
</div>
</aside>
<div className="pillars-content">

<article className="pillar-panel" id="pp-0" data-idx="0" data-screen-label="05a Convexity">
<div className="pillar-mobile-head">
<div className="pillar-num">01 / Commitment</div>
<h3>Bounded <em>physical domains</em></h3>
</div>
<div className="pillar-marker">01 / Commitment</div>
<div className="p-blocks">
<div className="p-block">
<p>Intelligence is designed within finite signal ranges, finite energy budgets, real material tolerances, and physically realizable parameter envelopes — from the first equation, not as a post-hoc projection.</p>
<p>The search space is constrained to what matter can hold. <strong> Any network the framework produces is realizable physically by construction.</strong> No approximation step exists between training and deployment.</p>
</div>
</div>
</article>

<article className="pillar-panel" id="pp-1" data-idx="1" data-screen-label="05b Robustness">
<div className="pillar-mobile-head">
<div className="pillar-num">02 / Commitment</div>
<h3>Error-tolerant <em>neural families</em></h3>
</div>
<div className="pillar-marker">02 / Commitment</div>
<div className="p-blocks">
<div className="p-block">
<p>Architectures are restricted to classes provably stable under parameter perturbation, in the lineage of Funahashi–Nakamura's universal approximation results for continuous-time recurrent networks.</p>
<p>Component drift, aging, and thermal noise become training inputs, not field failures. A 5–10% deviation in any weight does not break the function. The robustness is structural, not statistical.</p>
</div>
</div>
</article>

<article className="pillar-panel" id="pp-2" data-idx="2" data-screen-label="05c Manufacturability">
<div className="pillar-mobile-head">
<div className="pillar-num">03 / Commitment</div>
<h3>Convex training</h3>
</div>
<div className="pillar-marker">03 / Commitment</div>
<div className="p-blocks">
<div className="p-block">
<p>Training is reformulated such that the error surface is convex by construction. The optimum is global, unique, and reached in few iterations of a convex solver — not searched for via gradient descent.</p>
<p>This relates to but extends recent work on convex reformulations of recurrent network training (CORNN, Dinc et al., NeurIPS 2023). Training becomes a solve, not a search. Predictable in cost, time, and quality.</p>
</div>
</div>
</article>

<article className="pillar-panel" id="pp-3" data-idx="3" data-screen-label="05d Certifiability">
<div className="pillar-mobile-head">
<div className="pillar-num">04 / Commitment</div>
<h3>Composable dynamic blocks</h3>
</div>
<div className="pillar-marker">04 / Commitment</div>
<div className="p-blocks">
<div className="p-block">
<p>Modules with individually convex and robust properties combine into systems that inherit both. Depth, complexity, and heterogeneity do not break trainability or robustness.</p>
<p>Specific composition rules govern which interconnections preserve the framework's guarantees. The result: deep, complex AI systems that train and degrade with the same predictability as a single module.</p>
</div>
</div>
</article>

<article className="pillar-panel" id="pp-4" data-idx="4" data-screen-label="05e Composability">
<div className="pillar-mobile-head">
<div className="pillar-num">05 / Commitment</div>
<h3>Physical <em>instantiation</em></h3>
</div>
<div className="pillar-marker">05 / Commitment</div>
<div className="p-blocks">
<div className="p-block">
<p>Trained networks map isomorphically into analog substrates. Weights become conductances. Matrix-vector multiplication becomes Kirchhoff's current law. Non-linearities become simple analog circuits.</p> <br />
<p><strong>The model and the circuit are the same mathematical object,</strong> expressed in two languages. There is no compression step. No quantization gap. What trained is what runs.</p>
</div>
</div>
</article>
</div>
</div>
</div>
</section>

<section className="kx-section" data-screen-label="04 Closure">
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>III — The non-trivial result</span></div>
<h2 className="kx-h2">The closure theorem.</h2>
<div className="closure-grid" style={{"marginTop": "32px"}}>
<div className="closure-prose">
<p>The five pillars are powerful individually. What makes them a framework — rather than a list of techniques — is that they remain true when modules combine.</p>
<p>This is the result that took years to prove. It is the result that no other group in the analog, neuromorphic, or photonic AI space has produced.</p>
<div className="closure-pull">
          Scalability comes by <em>mathematics</em>, not by force.
        </div>
</div>
<div className="closure-card">
<div className="closure-card-tag">The theorem · in one sentence</div>
<h3>Modules that are individually convex and robust combine into systems that <em>inherit both properties.</em></h3>
<p>Standard deep learning re-introduces non-convexity every time you stack a layer. Each additional layer is a new source of fragility — vanishing gradients, error propagation, training instability. This is why training deep networks is harder than training shallow ones, even when each layer is simple.</p>
<p>Kaspix proves that under specific composition rules — governing which feedback structures are allowed, which junctions are compensated, which interactions are forbidden<strong>the properties of individual modules survive composition</strong>.</p>
<p>The consequence is decisive. Complex, heterogeneous, deep AI systems can be built on the framework with the same mathematical guarantees of trainability and robustness as a single module.</p>
</div>
</div>
</div>
</section>

<section className="kx-section" data-screen-label="06 Model = Circuit">
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>IV — Model = circuit</span></div>
<h2 className="kx-h2">What trains is <em>what ships.</em></h2>
<div className="mc-grid">
<div className="mc-prose">
<p>In digital AI, the trained model and the deployed system are different mathematical objects. One lives in floating-point precision, the other in quantized silicon. The path between them is a chain of approximations — quantization, pruning, distillation, hardware mapping — each losing fidelity.</p>
<p>Kaspix removes that gap. <strong>Mathematical operations in the trained model map directly to physical phenomena in the manufactured circuit.</strong> The translation is exact, not approximate.</p>
<div className="mc-claim">
          The model and the circuit are the <em>same object.</em>
</div>
</div>
<div className="mc-table">
<div className="mc-table-head">
<div className="h-from">Mathematics</div>
<div className="h-arrow">→</div>
<div className="h-to">Physics</div>
</div>
<div className="mc-row">
<div>
<span className="mc-from-label">In the model</span>
<div className="mc-from">Weight value</div>
</div>
<div className="mc-arrow">→</div>
<div>
<span className="mc-to-label">In the circuit</span>
<div className="mc-to">Conductance</div>
</div>
</div>
<div className="mc-row">
<div>
<span className="mc-from-label">In the model</span>
<div className="mc-from">Matrix-vector multiplication</div>
</div>
<div className="mc-arrow">→</div>
<div>
<span className="mc-to-label">In the circuit</span>
<div className="mc-to">Kirchhoff's current law</div>
</div>
</div>
<div className="mc-row">
<div>
<span className="mc-from-label">In the model</span>
<div className="mc-from">Activation function</div>
</div>
<div className="mc-arrow">→</div>
<div>
<span className="mc-to-label">In the circuit</span>
<div className="mc-to">Analog non-linear element</div>
</div>
</div>
<div className="mc-row">
<div>
<span className="mc-from-label">In the model</span>
<div className="mc-from">Forward pass</div>
</div>
<div className="mc-arrow">→</div>
<div>
<span className="mc-to-label">In the circuit</span>
<div className="mc-to">Signal propagation</div>
</div>
</div>
<div className="mc-row">
<div>
<span className="mc-from-label">In the model</span>
<div className="mc-from">Inference latency</div>
</div>
<div className="mc-arrow">→</div>
<div>
<span className="mc-to-label">In the circuit</span>
<div className="mc-to">Speed of physics</div>
</div>
</div>
</div>
</div>
</div>
</section>

<section className="kx-section alt" data-screen-label="07 Built">
<div className="grid-texture" style={{"opacity": "0.4"}}></div>
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>V — What we have built</span></div>
<h2 className="kx-h2">Not theorizing. <em>Compiling.</em></h2>
<p className="kx-lede">The framework is not a paper waiting to be implemented. It is a working compiler with hardware reference designs and a closed loop from customer specification to deployable physical block.</p>
<div className="built-grid">
<div className="built-card">
<div className="built-tag">01 · Toolchain</div>
<h4>A working compiler</h4>
<p>From model specification to manufacturing artifacts — Gerber-grade output, test plans, tolerance analysis. End-to-end, today.</p>
</div>
<div className="built-card">
<div className="built-tag">02 · Hardware</div>
<h4>Reference designs</h4>
<p>Development boards with interchangeable crossbar tiles, where any trained network can be programmed, tested, and reconfigured.</p>
</div>
<div className="built-card">
<div className="built-tag">03 · Loop</div>
<h4>Closed pipeline</h4>
<p>From a customer's functional specification to a deployable physical block. Verified across multiple substrates and pathways.</p>
</div>
</div>
<p className="built-pull">
      We are not waiting to prove this works. <em>We are compiling now.</em>
</p>
</div>
</section>

<section className="kx-section" data-screen-label="08 Bridge">
<div className="kx-section-inner reveal">
<div className="bridge-inner">
<div className="kx-eyebrow"><span>VI — From framework to use</span></div>
<h2 className="kx-h2">The framework, made <em>usable.</em></h2>
<p>Everything on this page lives inside the Kaspix Agent. Specify the function. Compile to a manufacturable circuit. The math runs in the background; the design files come out the other side. Not a demo. Not a sandbox. The actual entry point to physical AI.</p>
</div>
</div>
</section>

<section className="kx-cta" id="cta" data-screen-label="09 CTA">
<div className="kx-cta-inner reveal">
<div className="kx-cta-eyebrow">A new way to build AI</div>
<h2>Intelligence, <em>manufactured.</em></h2>
<p>The Agent is how you experience the framework. We are working with select partners — engineering teams, investors, and strategic technology groups — to bring the first generation of physical AI infrastructure to deployment.</p>
<a href="mailto:agent@kaspix.io?subject=Request%20Access%20to%20the%20Agent%20%E2%80%94%20Technology" className="kx-cta-button">Request access to the Agent</a>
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
