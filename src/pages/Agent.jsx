import { usePageEffects } from '../hooks/usePageEffects.js';

const PAGE_CSS = "\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Light.ttf') format('truetype'); font-weight: 300; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Regular.ttf') format('truetype'); font-weight: 400; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Medium.ttf') format('truetype'); font-weight: 500; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-SemiBold.ttf') format('truetype'); font-weight: 600; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-Bold.ttf') format('truetype'); font-weight: 700; }\n@font-face { font-family: 'Karla'; src: url('fonts/Karla-ExtraBold.ttf') format('truetype'); font-weight: 800; }\n\n*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\nhtml { scroll-behavior: smooth; font-size: 16px; }\nbody { background: #0E0E10; color: #F5F7FA; font-family: 'Open Sans', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }\n::selection { background: rgba(135,0,0,0.4); color: #F5F7FA; }\n::-webkit-scrollbar { width: 5px; }\n::-webkit-scrollbar-track { background: #0E0E10; }\n::-webkit-scrollbar-thumb { background: #2A2C31; border-radius: 3px; }\n\na { color: inherit; }\n\n.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0,0,0.2,1), transform 0.5s cubic-bezier(0,0,0.2,1); }\n.reveal.visible { opacity: 1; transform: none; }\n\n.grid-texture {\n  position: absolute; inset: 0; pointer-events: none;\n  background-image: linear-gradient(rgba(199,203,209,0.03) 1px, transparent 1px),\n                    linear-gradient(90deg, rgba(199,203,209,0.03) 1px, transparent 1px);\n  background-size: 48px 48px;\n}\n\n/* ── NAV ─────────────────────────────────────────────────── */\n.kx-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 200; background: transparent; border-bottom: 1px solid transparent; transition: all 220ms cubic-bezier(0,0,0.2,1); }\n.kx-nav.scrolled { background: rgba(14,14,16,0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom-color: rgba(199,203,209,0.07); }\n.kx-nav-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; height: 68px; display: flex; align-items: center; justify-content: space-between; }\n.kx-nav-logo { display: block; }\n.kx-nav-logo img { height: 26px; display: block; }\n.kx-nav-links { display: flex; gap: 36px; align-items: center; }\n.kx-nav-links a { font-family: 'Open Sans', sans-serif; font-size: 14px; font-weight: 600; color: #666A73; text-decoration: none; letter-spacing: 0.01em; padding-bottom: 2px; transition: color 150ms; }\n.kx-nav-links a:hover { color: #F5F7FA; }\n.kx-nav-links a.active { color: #F5F7FA; border-bottom: 1px solid #870000; }\n.kx-nav-cta { font-family: 'Karla', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; background: #870000; color: #F5F7FA; border: none; border-radius: 3px; padding: 10px 22px; cursor: pointer; transition: background 150ms; text-decoration: none; }\n.kx-nav-cta:hover { background: #A30000; }\n\n/* ── HERO ────────────────────────────────────────────────── */\n.agent-hero {\n  position: relative;\n  padding: 180px 40px 110px;\n  background: #0E0E10;\n  overflow: hidden;\n  border-bottom: 1px solid rgba(199,203,209,0.06);\n}\n.agent-hero-svg {\n  position: absolute; inset: 0; z-index: 0;\n  width: 100%; height: 100%;\n  opacity: 0.6;\n}\n.agent-hero-overlay {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background:\n    radial-gradient(ellipse 60% 80% at 50% 50%, rgba(14,14,16,0.4), rgba(14,14,16,0.94)),\n    linear-gradient(180deg, rgba(14,14,16,0.7) 0%, rgba(14,14,16,0.4) 40%, rgba(14,14,16,0.96) 100%);\n}\n.agent-hero-tint {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none;\n  background: radial-gradient(ellipse 50% 50% at 50% 60%, rgba(135,0,0,0.18), transparent 70%);\n  mix-blend-mode: screen;\n}\n.agent-hero-grid {\n  position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0.5;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.04) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.agent-hero-inner {\n  position: relative; z-index: 2;\n  max-width: 920px; margin: 0 auto; text-align: center;\n}\n.agent-hero-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.agent-hero-eyebrow::before, .agent-hero-eyebrow::after { content: ''; width: 24px; height: 1px; background: #870000; }\n.agent-hero h1 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(34px, 4.4vw, 60px);\n  line-height: 1.06; letter-spacing: -0.025em;\n  color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.agent-hero h1 em {\n  font-style: normal; color: #870000; font-weight: 800;\n}\n.agent-hero-sub {\n  font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.7;\n  color: #C7CBD1; max-width: 640px; margin: 0 auto 36px;\n}\n.agent-hero-cta {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 13px;\n  letter-spacing: 0.1em; text-transform: uppercase;\n  background: #870000; color: #F5F7FA; border: none; border-radius: 3px;\n  padding: 14px 28px; cursor: pointer; text-decoration: none;\n  box-shadow: 0 0 32px rgba(135,0,0,0.32);\n  transition: all 200ms;\n}\n.agent-hero-cta:hover { background: #A30000; box-shadow: 0 0 48px rgba(135,0,0,0.5); }\n.agent-hero-cta::after { content: '→'; transition: transform 200ms; }\n.agent-hero-cta:hover::after { transform: translateX(4px); }\n.agent-hero-tag {\n  display: block; margin-top: 18px;\n  font-family: 'JetBrains Mono', monospace; font-size: 10.5px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #666A73;\n}\n.agent-hero-tag b { color: #870000; font-weight: 500; }\n.agent-hero-meta {\n  display: flex; justify-content: center; gap: 36px; flex-wrap: wrap;\n  margin-top: 48px; padding-top: 28px;\n  border-top: 1px solid rgba(199,203,209,0.08);\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #666A73;\n  max-width: 760px; margin-left: auto; margin-right: auto;\n}\n.agent-hero-meta span::before { content: '— '; color: #870000; }\n\n/* ── SECTIONS ────────────────────────────────────────────── */\n.kx-section { padding: 120px 0; border-top: 1px solid rgba(199,203,209,0.06); position: relative; }\n.kx-section.alt { background: #1A1B1F; }\n.kx-section-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; position: relative; }\n\n.kx-eyebrow { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }\n.kx-eyebrow::before { content: ''; width: 20px; height: 1px; background: #870000; }\n.kx-eyebrow span { font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.16em; color: #870000; }\n.kx-h2 { font-family: 'Karla', sans-serif; font-weight: 800; font-size: clamp(28px, 3.5vw, 44px); line-height: 1.1; letter-spacing: -0.02em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty; }\n.kx-h2 em { font-style: normal; color: #870000; font-weight: 800; }\n.kx-lede { font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.75; color: #666A73; max-width: 620px; }\n.kx-lede strong { color: #C7CBD1; font-weight: 600; }\n\n/* ── AGENT CONSOLE (after hero) ─────────────────────────── */\n.console-wrap {\n  margin-top: 64px;\n  position: relative;\n  background: #07070A;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 6px;\n  overflow: hidden;\n  box-shadow: 0 24px 80px rgba(0,0,0,0.6), inset 0 0 80px rgba(135,0,0,0.04);\n}\n.console-corner {\n  position: absolute; width: 14px; height: 14px;\n  border: 1px solid rgba(199,203,209,0.18); z-index: 3;\n}\n.console-corner.tl { top: 12px; left: 12px; border-right: 0; border-bottom: 0; }\n.console-corner.tr { top: 12px; right: 12px; border-left: 0; border-bottom: 0; }\n.console-corner.bl { bottom: 12px; left: 12px; border-right: 0; border-top: 0; }\n.console-corner.br { bottom: 12px; right: 12px; border-left: 0; border-top: 0; }\n\n.console-bar {\n  display: flex; align-items: center; justify-content: space-between;\n  padding: 14px 22px;\n  background: #0A0A0D;\n  border-bottom: 1px solid rgba(199,203,209,0.07);\n  font-family: 'JetBrains Mono', monospace;\n  font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: #666A73;\n}\n.console-bar .console-bar-left { display: flex; align-items: center; gap: 14px; }\n.console-bar .console-dot {\n  display: inline-block; width: 7px; height: 7px; border-radius: 50%;\n  background: #870000; box-shadow: 0 0 10px rgba(255,40,40,0.7);\n  animation: pulseDot 2.4s ease-in-out infinite;\n}\n@keyframes pulseDot { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }\n.console-bar b { color: #C7CBD1; font-weight: 500; }\n\n.console-grid {\n  display: grid;\n  grid-template-columns: 1.15fr 1fr;\n  min-height: 540px;\n}\n\n/* — Conversation pane — */\n.console-conv {\n  border-right: 1px solid rgba(199,203,209,0.07);\n  padding: 28px 28px 0;\n  display: flex; flex-direction: column;\n  background:\n    linear-gradient(180deg, rgba(135,0,0,0.04) 0%, transparent 25%),\n    #07070A;\n}\n.conv-label {\n  font-family: 'JetBrains Mono', monospace; font-size: 9.5px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #666A73;\n  margin-bottom: 18px;\n  display: flex; align-items: center; gap: 10px;\n}\n.conv-label::before { content: ''; width: 14px; height: 1px; background: #870000; }\n.msg { display: flex; gap: 14px; margin-bottom: 18px; }\n.msg-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  font-weight: 500; padding-top: 4px; min-width: 56px;\n}\n.msg-body {\n  font-family: 'Open Sans', sans-serif; font-size: 13.5px; line-height: 1.7;\n  color: #C7CBD1; flex: 1;\n}\n.msg.agent .msg-tag { color: #C7CBD1; }\n.msg.agent .msg-body { color: #C7CBD1; }\n.msg.you .msg-body {\n  color: #F5F7FA;\n  border-left: 1.5px solid #870000;\n  padding: 2px 0 2px 14px;\n}\n.msg-body code {\n  font-family: 'JetBrains Mono', monospace; font-size: 11.5px;\n  background: rgba(135,0,0,0.08); border: 1px solid rgba(135,0,0,0.22);\n  padding: 1px 6px; border-radius: 2px; color: #F5F7FA;\n}\n\n.conv-prompt {\n  margin-top: auto; padding: 14px 16px; margin: auto -28px 0;\n  border-top: 1px solid rgba(199,203,209,0.07);\n  background: #0A0A0D;\n  display: flex; align-items: center; gap: 12px;\n  font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: #666A73;\n}\n.conv-prompt-cursor {\n  display: inline-block; width: 7px; height: 13px; background: #870000;\n  animation: blink 1.1s steps(2) infinite;\n}\n@keyframes blink { 0%,50% { opacity: 1; } 50.01%,100% { opacity: 0; } }\n.conv-prompt-text { flex: 1; color: #C7CBD1; }\n.conv-prompt-meta { letter-spacing: 0.14em; text-transform: uppercase; font-size: 9px; color: #666A73; }\n\n/* — Output pane — */\n.console-out {\n  padding: 22px 24px 28px;\n  display: flex; flex-direction: column; gap: 18px;\n  background:\n    linear-gradient(180deg, rgba(135,0,0,0.05) 0%, transparent 30%),\n    #07070A;\n}\n.out-bar {\n  display: flex; justify-content: space-between; align-items: center;\n  font-family: 'JetBrains Mono', monospace; font-size: 9.5px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #666A73;\n  padding-bottom: 12px; border-bottom: 1px solid rgba(199,203,209,0.07);\n}\n.out-bar b { color: #C7CBD1; font-weight: 500; }\n.out-bar .out-status { color: #870000; display: inline-flex; align-items: center; gap: 8px; }\n.out-bar .out-status::before {\n  content: ''; width: 6px; height: 6px; border-radius: 50%; background: #870000;\n  box-shadow: 0 0 8px rgba(255,40,40,0.7);\n}\n\n.out-card {\n  background: #0E0E10;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 4px;\n  padding: 14px 16px;\n  position: relative;\n}\n.out-card-head {\n  display: flex; justify-content: space-between; align-items: center;\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #666A73;\n  margin-bottom: 12px;\n}\n.out-card-head b { color: #870000; font-weight: 500; }\n\n/* schematic mini */\n.schem-wrap { height: 110px; position: relative; }\n.schem-wrap svg { width: 100%; height: 100%; display: block; }\n\n/* BOM list */\n.bom-list { display: flex; flex-direction: column; gap: 6px; }\n.bom-row {\n  display: grid; grid-template-columns: 1fr auto auto; gap: 12px;\n  font-family: 'JetBrains Mono', monospace; font-size: 11px;\n  color: #C7CBD1; padding: 4px 0;\n  border-bottom: 1px dashed rgba(199,203,209,0.08);\n}\n.bom-row:last-child { border-bottom: none; }\n.bom-row .bom-q { color: #666A73; }\n.bom-row .bom-c { color: #F5F7FA; font-weight: 500; }\n\n/* sim bars */\n.sim-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; }\n.sim-cell { display: flex; flex-direction: column; gap: 6px; }\n.sim-label {\n  font-family: 'JetBrains Mono', monospace; font-size: 9px;\n  letter-spacing: 0.14em; text-transform: uppercase; color: #666A73;\n}\n.sim-value {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 17px;\n  color: #F5F7FA; letter-spacing: -0.01em;\n}\n.sim-value em { font-style: normal; color: #870000; font-size: 11px; font-weight: 500; margin-left: 6px; }\n.sim-bar {\n  height: 4px; background: rgba(199,203,209,0.08); border-radius: 2px; overflow: hidden;\n}\n.sim-bar i {\n  display: block; height: 100%; background: linear-gradient(90deg, #870000 0%, #FF2828 100%);\n  box-shadow: 0 0 8px rgba(255,40,40,0.5);\n}\n\n/* ── PIPELINE STEPS (What it does) ──────────────────────── */\n.pipe-grid {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr auto 1fr;\n  gap: 0;\n  margin-top: 56px;\n  align-items: stretch;\n}\n.pipe-step {\n  background: #0E0E10;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-top: 2px solid #870000;\n  padding: 28px 28px 26px;\n  border-radius: 4px;\n  display: flex; flex-direction: column;\n  position: relative;\n  transition: transform 200ms cubic-bezier(0,0,0.2,1), border-color 200ms;\n}\n.kx-section.alt .pipe-step { background: #111113; }\n.pipe-step:hover { transform: translateY(-3px); border-color: rgba(199,203,209,0.18); border-top-color: #A30000; }\n.pipe-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.pipe-step h3 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 22px;\n  color: #F5F7FA; margin-bottom: 10px; letter-spacing: -0.005em;\n}\n.pipe-step p {\n  font-family: 'Open Sans', sans-serif; font-size: 14px; line-height: 1.65;\n  color: #C7CBD1;\n}\n.pipe-step .pipe-detail {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  line-height: 1.6; color: #666A73;\n  margin-top: 18px; padding-top: 14px;\n  border-top: 1px dashed rgba(199,203,209,0.1);\n  letter-spacing: 0.06em; text-transform: uppercase;\n}\n.pipe-arrow {\n  align-self: center; padding: 0 18px;\n  color: #870000; font-family: 'JetBrains Mono', monospace;\n  font-size: 18px; font-weight: 600;\n}\n\n/* ── DELIVERABLES (What you get) ─────────────────────────── */\n.deliv-grid {\n  display: grid; grid-template-columns: repeat(3, 1fr);\n  gap: 20px; margin-top: 48px;\n}\n.deliv-card {\n  background: #0E0E10;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 4px;\n  padding: 28px;\n  display: flex; flex-direction: column;\n  transition: transform 200ms cubic-bezier(0,0,0.2,1), border-color 200ms;\n  position: relative; overflow: hidden;\n}\n.kx-section.alt .deliv-card { background: #111113; }\n.deliv-card:hover { transform: translateY(-3px); border-color: rgba(199,203,209,0.18); }\n.deliv-card .deliv-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.deliv-card h4 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 19px;\n  color: #F5F7FA; margin-bottom: 10px; letter-spacing: -0.005em; line-height: 1.3;\n}\n.deliv-card p {\n  font-family: 'Open Sans', sans-serif; font-size: 14px;\n  line-height: 1.7; color: #666A73; margin-bottom: 20px;\n}\n.deliv-art {\n  margin-top: auto;\n  background: #07070A;\n  border: 1px solid rgba(199,203,209,0.06);\n  border-radius: 3px;\n  height: 110px;\n  position: relative; overflow: hidden;\n}\n.deliv-art svg { width: 100%; height: 100%; display: block; }\n.deliv-detail {\n  margin-top: 14px; padding-top: 12px;\n  border-top: 1px dashed rgba(199,203,209,0.1);\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.06em; text-transform: uppercase; color: #666A73;\n}\n\n/* ── SEE IT IN ACTION ────────────────────────────────────── */\n.action-split {\n  display: grid;\n  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);\n  gap: 56px;\n  align-items: center;\n}\n.action-content {\n  max-width: 620px;\n}\n.action-media {\n  display: flex;\n  justify-content: center;\n}\n.action-media img {\n  display: block;\n  width: min(100%, 680px);\n  height: auto;\n}\n.action-stage {\n  margin-top: 56px;\n  position: relative;\n  background: #07070A;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 6px;\n  overflow: hidden;\n  box-shadow: 0 24px 80px rgba(0,0,0,0.5);\n}\n.action-tabs {\n  display: flex; gap: 0;\n  border-bottom: 1px solid rgba(199,203,209,0.07);\n  background: #0A0A0D;\n}\n.action-tab {\n  flex: 1; padding: 16px 20px; cursor: pointer;\n  border: none; background: transparent;\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #666A73;\n  text-align: left;\n  border-right: 1px solid rgba(199,203,209,0.06);\n  position: relative;\n  transition: color 150ms, background 150ms;\n}\n.action-tab:last-child { border-right: none; }\n.action-tab:hover { color: #C7CBD1; background: rgba(135,0,0,0.04); }\n.action-tab.active { color: #F5F7FA; background: rgba(135,0,0,0.06); }\n.action-tab.active::after {\n  content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: #870000;\n}\n.action-tab b { color: #870000; font-weight: 500; margin-right: 8px; }\n.action-tab.active b { color: #F5F7FA; }\n\n.action-pane {\n  padding: 36px;\n  display: none;\n  min-height: 360px;\n  background:\n    linear-gradient(180deg, rgba(135,0,0,0.04) 0%, transparent 30%),\n    #07070A;\n}\n.action-pane.active { display: block; }\n\n.pane-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: start; }\n.pane-block-label {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px;\n}\n.pane-block h4 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 18px;\n  color: #F5F7FA; margin-bottom: 12px; letter-spacing: -0.005em;\n}\n.pane-block p {\n  font-family: 'Open Sans', sans-serif; font-size: 14px; line-height: 1.7;\n  color: #C7CBD1;\n}\n\n.spec-list {\n  display: flex; flex-direction: column; gap: 10px;\n}\n.spec-row {\n  display: grid; grid-template-columns: 130px 1fr;\n  gap: 16px; padding: 8px 0;\n  border-bottom: 1px dashed rgba(199,203,209,0.08);\n  font-family: 'JetBrains Mono', monospace; font-size: 11.5px;\n}\n.spec-row:last-child { border-bottom: none; }\n.spec-row .sk { color: #666A73; letter-spacing: 0.1em; text-transform: uppercase; font-size: 10px; }\n.spec-row .sv { color: #F5F7FA; font-weight: 500; }\n.spec-row .sv em { font-style: normal; color: #870000; }\n\n.compile-panel {\n  background: #0E0E10; border: 1px solid rgba(199,203,209,0.08); border-radius: 4px;\n  padding: 18px 20px;\n}\n.compile-line {\n  display: grid; grid-template-columns: 18px 1fr auto;\n  align-items: center; gap: 12px;\n  padding: 8px 0;\n  font-family: 'JetBrains Mono', monospace; font-size: 11.5px;\n  color: #C7CBD1;\n  border-bottom: 1px dashed rgba(199,203,209,0.07);\n}\n.compile-line:last-child { border-bottom: none; }\n.compile-line .ck { color: #870000; font-weight: 500; }\n.compile-line .cs {\n  color: #666A73; font-size: 9.5px;\n  letter-spacing: 0.14em; text-transform: uppercase;\n}\n.compile-line .cs.done { color: #C7CBD1; }\n.compile-line .cs.live { color: #870000; }\n.compile-line .cs.live::after {\n  content: '...'; display: inline-block; margin-left: 2px;\n  animation: ellip 1.4s steps(4, end) infinite;\n}\n@keyframes ellip { 0% { opacity: 0; } 50%,100% { opacity: 1; } }\n\n.circuit-render {\n  background: #07070A;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 4px;\n  height: 280px;\n  position: relative; overflow: hidden;\n}\n.circuit-render svg { width: 100%; height: 100%; display: block; }\n\n/* ── ACCESS WORKS ────────────────────────────────────────── */\n.access-grid {\n  display: grid; grid-template-columns: repeat(4, 1fr);\n  gap: 16px; margin-top: 56px;\n}\n.access-card {\n  background: #0E0E10;\n  border: 1px solid rgba(199,203,209,0.08);\n  border-radius: 4px;\n  padding: 24px 22px;\n  position: relative;\n  transition: transform 200ms cubic-bezier(0,0,0.2,1), border-color 200ms;\n}\n.kx-section.alt .access-card { background: #111113; }\n.access-card:hover { transform: translateY(-3px); border-color: rgba(199,203,209,0.18); }\n.access-card-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.16em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.access-card h4 {\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 17px;\n  color: #F5F7FA; margin-bottom: 10px; letter-spacing: -0.005em; line-height: 1.3;\n}\n.access-card p {\n  font-family: 'Open Sans', sans-serif; font-size: 13.5px; line-height: 1.65;\n  color: #666A73;\n}\n\n.access-callout {\n  margin-top: 48px; padding: 28px 32px;\n  background: rgba(135,0,0,0.06);\n  border: 1px solid rgba(135,0,0,0.25);\n  border-left: 3px solid #870000;\n  border-radius: 4px;\n  max-width: 760px;\n}\n.access-callout-tag {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #870000;\n  margin-bottom: 14px; font-weight: 500;\n}\n.access-callout p {\n  font-family: 'Karla', sans-serif; font-weight: 500; font-size: 17px;\n  color: #F5F7FA; line-height: 1.5; letter-spacing: -0.005em;\n}\n.access-callout p strong { color: #870000; font-weight: 700; }\n\n/* ── BRIDGE ─────────────────────────────────────────────── */\n.bridge-inner {\n  max-width: 720px; margin: 0 auto; text-align: center;\n}\n.bridge-inner .kx-eyebrow { justify-content: center; }\n.bridge-inner .kx-eyebrow::after { content: ''; width: 20px; height: 1px; background: #870000; }\n.bridge-inner .kx-h2 { margin-left: auto; margin-right: auto; max-width: none; }\n.bridge-inner p {\n  font-family: 'Open Sans', sans-serif; font-size: 16px; line-height: 1.75;\n  color: #C7CBD1; max-width: 600px; margin: 0 auto 32px;\n}\n.bridge-link {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 600; font-size: 13px;\n  letter-spacing: 0.06em; color: #C7CBD1; text-decoration: none;\n  border-bottom: 1px solid #870000; padding-bottom: 6px;\n  transition: color 150ms;\n}\n.bridge-link:hover { color: #F5F7FA; }\n.bridge-link::after { content: '→'; color: #870000; transition: transform 200ms; }\n.bridge-link:hover::after { transform: translateX(4px); }\n\n/* ── FINAL CTA ──────────────────────────────────────────── */\n.kx-cta {\n  position: relative; padding: 120px 40px;\n  background: #0A0507;\n  border-top: 1px solid rgba(135,0,0,0.3);\n  border-bottom: 1px solid rgba(135,0,0,0.3);\n  overflow: hidden; text-align: center;\n}\n.kx-cta::before {\n  content: ''; position: absolute; inset: 0;\n  background: radial-gradient(ellipse 60% 110% at 50% 50%, rgba(135,0,0,0.22), transparent 70%);\n  pointer-events: none;\n}\n.kx-cta::after {\n  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0.6;\n  background-image:\n    linear-gradient(rgba(199,203,209,0.025) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(199,203,209,0.025) 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.kx-cta-inner { position: relative; max-width: 760px; margin: 0 auto; }\n.kx-cta-eyebrow {\n  display: inline-flex; align-items: center; gap: 12px;\n  font-family: 'Open Sans', sans-serif; font-size: 11px; font-weight: 600;\n  text-transform: uppercase; letter-spacing: 0.18em; color: #870000;\n  margin-bottom: 28px;\n}\n.kx-cta-eyebrow::before, .kx-cta-eyebrow::after { content: ''; width: 22px; height: 1px; background: #870000; }\n.kx-cta h2 {\n  font-family: 'Karla', sans-serif; font-weight: 800;\n  font-size: clamp(36px, 5vw, 60px); line-height: 1.05;\n  letter-spacing: -0.03em; color: #F5F7FA; margin-bottom: 22px; text-wrap: pretty;\n}\n.kx-cta h2 em { font-style: normal; color: #870000; }\n.kx-cta p {\n  font-family: 'Open Sans', sans-serif; font-size: 15px; line-height: 1.7;\n  color: #C7CBD1; margin: 0 auto 36px; max-width: 560px;\n}\n.kx-cta-actions {\n  display: flex; justify-content: center; gap: 16px; flex-wrap: wrap;\n  margin-bottom: 24px;\n}\n.kx-cta-button {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 13px;\n  letter-spacing: 0.1em; text-transform: uppercase;\n  background: #870000; color: #F5F7FA; border: none; border-radius: 3px;\n  padding: 16px 32px; cursor: pointer; text-decoration: none;\n  box-shadow: 0 0 32px rgba(135,0,0,0.4);\n  transition: all 200ms;\n}\n.kx-cta-button:hover { background: #A30000; box-shadow: 0 0 48px rgba(135,0,0,0.55); }\n.kx-cta-button::after { content: '→'; transition: transform 200ms; }\n.kx-cta-button:hover::after { transform: translateX(4px); }\n.kx-cta-ghost {\n  display: inline-flex; align-items: center; gap: 10px;\n  font-family: 'Karla', sans-serif; font-weight: 700; font-size: 13px;\n  letter-spacing: 0.1em; text-transform: uppercase;\n  background: transparent; color: #C7CBD1;\n  border: 1px solid rgba(199,203,209,0.18); border-radius: 3px;\n  padding: 15px 28px; cursor: pointer; text-decoration: none;\n  transition: all 200ms;\n}\n.kx-cta-ghost:hover { color: #F5F7FA; border-color: rgba(199,203,209,0.45); }\n.kx-cta-fineprint {\n  font-family: 'JetBrains Mono', monospace; font-size: 10px;\n  letter-spacing: 0.18em; text-transform: uppercase; color: #666A73;\n}\n\n/* ── FOOTER ─────────────────────────────────────────────── */\n.kx-footer { background: #0E0E10; border-top: 1px solid rgba(199,203,209,0.06); }\n.kx-footer-statement { border-bottom: 1px solid rgba(199,203,209,0.06); padding: 64px 40px; }\n.kx-footer-statement-inner { max-width: 1280px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 48px; }\n.kx-footer-statement p { font-family: 'Karla', sans-serif; font-weight: 700; font-size: clamp(20px, 2.4vw, 30px); color: #F5F7FA; line-height: 1.25; max-width: 600px; letter-spacing: -0.01em; text-wrap: pretty; }\n.kx-footer-statement p span { color: #666A73; }\n.kx-footer-links { padding: 56px 40px 40px; }\n.kx-footer-links-inner { max-width: 1280px; margin: 0 auto; }\n.kx-footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 56px; }\n.kx-footer-brand img { height: 22px; margin-bottom: 18px; display: block; }\n.kx-footer-brand p { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; line-height: 1.7; max-width: 220px; }\n.kx-footer-col h4 { font-family: 'Open Sans', sans-serif; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; color: #666A73; margin-bottom: 16px; }\n.kx-footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }\n.kx-footer-col a { font-family: 'Open Sans', sans-serif; font-size: 13px; color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-col a:hover { color: #C7CBD1; }\n.kx-footer-bottom { border-top: 1px solid rgba(199,203,209,0.07); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; font-family: 'Open Sans', sans-serif; font-size: 12px; color: #666A73; }\n.kx-footer-bottom .legal { display: flex; gap: 24px; }\n.kx-footer-bottom a { color: #666A73; text-decoration: none; transition: color 150ms; }\n.kx-footer-bottom a:hover { color: #C7CBD1; }\n\n/* ── RESPONSIVE ─────────────────────────────────────────── */\n@media (max-width: 980px) {\n  .kx-nav-inner { padding: 0 20px; }\n  .kx-nav-links { gap: 16px; }\n  .kx-nav-links a:not(.active) { display: none; }\n  .agent-hero { padding: 130px 20px 80px; }\n  .kx-section { padding: 80px 0; }\n  .kx-section-inner { padding: 0 20px; }\n  .console-grid { grid-template-columns: 1fr; }\n  .console-conv { border-right: none; border-bottom: 1px solid rgba(199,203,209,0.07); }\n  .pipe-grid { grid-template-columns: 1fr; gap: 12px; }\n  .pipe-arrow { transform: rotate(90deg); padding: 0; }\n  .deliv-grid { grid-template-columns: 1fr; }\n  .access-grid { grid-template-columns: 1fr; }\n  .pane-grid-2 { grid-template-columns: 1fr; gap: 24px; }\n  .action-split { grid-template-columns: 1fr; gap: 36px; }\n  .action-content { max-width: none; }\n  .action-media { justify-content: flex-start; }\n  .action-media img { width: 100%; }\n  .action-tabs { overflow-x: auto; }\n  .action-tab { min-width: 160px; flex: 0 0 auto; }\n  .action-pane { padding: 24px; }\n  .kx-cta { padding: 80px 20px; }\n  .kx-footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }\n  .kx-footer-statement-inner { flex-direction: column; align-items: flex-start; gap: 24px; }\n  .kx-footer-bottom { flex-direction: column; gap: 12px; align-items: flex-start; }\n  .sim-grid { grid-template-columns: 1fr; }\n}\n";

export default function Agent() {
  usePageEffects({"navReveal": true, "agentTabs": true});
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
<a href="agent.html" className="active">Agent</a>
<a href="technology.html">Technology</a>
<a href="applications.html">Applications</a>
<a href="about.html">About Kaspix</a>
</nav>
<a href="#cta" className="kx-nav-cta">Request Access</a>
</div>
</header>
<main>

<section className="agent-hero" data-screen-label="01 Hero">

<svg className="agent-hero-svg" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<radialGradient id="aRedGlow" cx="50%" cy="50%" r="50%">
<stop offset="0%" stopColor="#870000" stopOpacity="0.55"></stop>
<stop offset="100%" stopColor="#870000" stopOpacity="0"></stop>
</radialGradient>
<linearGradient id="aFlow" x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" stopColor="#870000" stopOpacity="0"></stop>
<stop offset="50%" stopColor="#FF3838" stopOpacity="0.7"></stop>
<stop offset="100%" stopColor="#870000" stopOpacity="0"></stop>
</linearGradient>
<filter id="aSoftGlow" x="-50%" y="-50%" width="200%" height="200%">
<feGaussianBlur stdDeviation="3.5" result="b"></feGaussianBlur>
<feMerge><feMergeNode in="b"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
</filter>
</defs>

<ellipse cx="800" cy="380" rx="540" ry="280" fill="url(#aRedGlow)" opacity="0.55"></ellipse>

<g opacity="0.65">

<rect x="80" y="220" width="320" height="200" rx="3" fill="#0A0A0D" stroke="rgba(199,203,209,0.18)" strokeWidth="0.7"></rect>
<text x="96" y="246" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#870000" letterSpacing="2">— PROMPT</text>
<g fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#C7CBD1" letterSpacing="0.5">
<text x="96" y="276">&gt; battery cell anomaly</text>
<text x="96" y="294">  detection, &lt;5 µW,</text>
<text x="96" y="312">  −40 °C to +85 °C,</text>
<text x="96" y="330">  AEC-Q100 Grade 2.</text>
</g>
<line x1="96" y1="350" x2="384" y2="350" stroke="rgba(199,203,209,0.1)" strokeWidth="0.5" strokeDasharray="2 3"></line>
<g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666A73" letterSpacing="1.5">
<text x="96" y="372">SIGNALS · CELL_V, CELL_I, T</text>
<text x="96" y="390">SUBSTRATE · MIXED-SIGNAL</text>
<text x="96" y="408">TARGET · ON-PACK BMS</text>
</g>
</g>
<text x="80" y="200" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#870000" letterSpacing="2" opacity="0.85">INPUT · NATURAL LANGUAGE</text>

<g stroke="url(#aFlow)" strokeWidth="1.2" fill="none" opacity="0.6" filter="url(#aSoftGlow)">
<path d="M 410 290 Q 540 290, 700 380"></path>
<path d="M 410 330 Q 540 330, 700 380"></path>
<path d="M 410 370 Q 540 370, 700 380"></path>
</g>

<g transform="translate(700, 280)">
<rect x="-12" y="-12" width="224" height="200" rx="6" fill="#FF2828" opacity="0.18" filter="url(#aSoftGlow)"></rect>
<rect x="0" y="0" width="200" height="176" rx="4" fill="#1A0306" stroke="#3D0608" strokeWidth="0.8"></rect>
<rect x="0" y="0" width="200" height="176" rx="4" fill="none" stroke="#FF2828" strokeWidth="1.2" opacity="0.85"></rect>
<text x="100" y="28" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#F5F7FA" letterSpacing="2">KX-COMPILE</text>
<line x1="20" y1="40" x2="180" y2="40" stroke="#3D0608" strokeWidth="0.7"></line>

<g fill="#1A1B1F" stroke="#FF6868" strokeWidth="0.7">
<circle cx="40" cy="76" r="5"></circle><circle cx="40" cy="116" r="5"></circle><circle cx="40" cy="156" r="5"></circle>
<circle cx="100" cy="60" r="5"></circle><circle cx="100" cy="98" r="5"></circle><circle cx="100" cy="136" r="5"></circle><circle cx="100" cy="174" r="5"></circle>
<circle cx="160" cy="76" r="5"></circle><circle cx="160" cy="116" r="5"></circle><circle cx="160" cy="156" r="5"></circle>
</g>
<g stroke="#FF3838" strokeWidth="0.4" opacity="0.5">
<line x1="40" y1="76" x2="100" y2="60"></line><line x1="40" y1="76" x2="100" y2="98"></line><line x1="40" y1="76" x2="100" y2="136"></line>
<line x1="40" y1="116" x2="100" y2="98"></line><line x1="40" y1="116" x2="100" y2="136"></line>
<line x1="40" y1="156" x2="100" y2="136"></line><line x1="40" y1="156" x2="100" y2="174"></line>
<line x1="100" y1="60" x2="160" y2="76"></line><line x1="100" y1="98" x2="160" y2="76"></line><line x1="100" y1="98" x2="160" y2="116"></line>
<line x1="100" y1="136" x2="160" y2="116"></line><line x1="100" y1="136" x2="160" y2="156"></line>
<line x1="100" y1="174" x2="160" y2="156"></line>
</g>
<text x="100" y="200" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#666A73" letterSpacing="1.5">CONVEX · LOWER · MAP · VERIFY</text>
</g>
<text x="800" y="240" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#870000" letterSpacing="2" opacity="0.85">AGENT · COMPILER PIPELINE</text>

<g stroke="url(#aFlow)" strokeWidth="1.2" fill="none" opacity="0.6" filter="url(#aSoftGlow)">
<path d="M 920 320 Q 1080 320, 1180 380"></path>
<path d="M 920 360 Q 1080 360, 1180 380"></path>
<path d="M 920 400 Q 1080 400, 1180 380"></path>
<path d="M 920 440 Q 1080 440, 1180 380"></path>
</g>

<g transform="translate(1200, 220)" opacity="0.85">

<rect x="0" y="0" width="200" height="100" rx="3" fill="#0A0A0D" stroke="rgba(199,203,209,0.18)" strokeWidth="0.7"></rect>
<text x="14" y="20" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#870000" letterSpacing="1.6">CIRCUIT · v1.2</text>

<g transform="translate(14, 30)" stroke="#FF3838" strokeWidth="0.8" fill="none" opacity="0.85">
<line x1="0" y1="20" x2="40" y2="20"></line>
<rect x="40" y="14" width="20" height="12" fill="#0E0E10" stroke="#FF6868"></rect>
<line x1="60" y1="20" x2="100" y2="20"></line>
<circle cx="110" cy="20" r="6" fill="#0E0E10" stroke="#FF6868"></circle>
<line x1="116" y1="20" x2="160" y2="20"></line>
<line x1="80" y1="20" x2="80" y2="50"></line>
<rect x="74" y="50" width="12" height="14" fill="#0E0E10" stroke="#FF6868"></rect>
<line x1="80" y1="64" x2="80" y2="74"></line>
<line x1="60" y1="74" x2="100" y2="74"></line>
<text x="0" y="64" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="#666A73">VIN</text>
<text x="148" y="14" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="#666A73">VOUT</text>
</g>

<rect x="0" y="120" width="200" height="80" rx="3" fill="#0A0A0D" stroke="rgba(199,203,209,0.18)" strokeWidth="0.7"></rect>
<text x="14" y="140" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#870000" letterSpacing="1.6">BOM · 24 PARTS</text>
<g fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#C7CBD1" letterSpacing="0.5">
<text x="14" y="158">R0402  ×8     $0.04</text>
<text x="14" y="172">C0402  ×6     $0.06</text>
<text x="14" y="186">OPA189 ×2     $1.82</text>
</g>

<rect x="0" y="220" width="200" height="80" rx="3" fill="#0A0A0D" stroke="rgba(199,203,209,0.18)" strokeWidth="0.7"></rect>
<text x="14" y="240" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#870000" letterSpacing="1.6">SIMULATIONS</text>
<g fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#C7CBD1" letterSpacing="0.5">
<text x="14" y="258">P_avg     4.7 µW</text>
<text x="14" y="272">τ_resp    0.9 µs</text>
<text x="14" y="286">σ_yield   97.4 %</text>
</g>
</g>
<text x="1300" y="200" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#870000" letterSpacing="2" opacity="0.85">OUTPUT · MANUFACTURABLE</text>

<g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#666A73" letterSpacing="2">
<text x="80" y="660" opacity="0.6">— PROMPT</text>
<text x="760" y="660" opacity="0.6">— COMPILE</text>
<text x="1240" y="660" opacity="0.6">— DESIGN · BOM · SIMS</text>
</g>
</svg>
<div className="agent-hero-overlay" aria-hidden="true"></div>
<div className="agent-hero-tint" aria-hidden="true"></div>
<div className="agent-hero-grid" aria-hidden="true"></div>
<div className="agent-hero-inner">
<div className="agent-hero-eyebrow">The Agent</div>
<h1>From idea to <em>physical AI circuits.</em></h1>
<p className="agent-hero-sub">Big vision or quick experiment — describe what your product needs, and the Agent compiles it into a manufacturable analog circuit.</p>
<a href="#cta" className="agent-hero-cta">Request access to the Agent</a>
<span className="agent-hero-tag"><b>—</b> Curated · Joint pilot · Engineering teams only</span>
<div className="agent-hero-meta">
<span>Idea</span>
<span>Conversation</span>
<span>Compile</span>
<span>Circuit · BOM · Sims</span>
</div>
</div>
</section>

<section className="kx-section alt" data-screen-label="03 What it does">
<div className="grid-texture" style={{"opacity": "0.5"}}></div>
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>I — What it does</span></div>
<h2 className="kx-h2">Describe what you want to build. The Agent does <em>the rest.</em></h2>
<p className="kx-lede">The Kaspix Agent is the conversational interface to physical AI. You describe the function your product needs in plain language — a sensor fusion circuit, a battery monitoring block, an automotive perception module — and the Agent compiles it into a deployable analog circuit.
    No DSP expertise. No analog design background. No DSP expertise required. No analog circuit design background needed. <strong>You bring the product knowledge. The Agent brings the framework.</strong></p>
<div className="pipe-grid">
<div className="pipe-step">
<div className="pipe-tag">01</div>
<h3>Describe</h3>
<p>Type your function in natural language. Sensors, signals, environment, power budget, certification target.</p>
<div className="pipe-detail">Input · functional spec</div>
</div>
<div className="pipe-arrow">→</div>
<div className="pipe-step">
<div className="pipe-tag">02</div>
<h3>Iterate</h3>
<p>Manufacturable circuit design, full bill of materials, and performance simulations — ready for production decisions.</p>
<div className="pipe-detail">Process · agent + kx-compile</div>
</div>
<div className="pipe-arrow">→</div>
<div className="pipe-step">
<div className="pipe-tag">03</div>
<h3>Receive</h3>
<p>The Agent asks the right questions, proposes architectures, and refines with you in conversation.</p>
<div className="pipe-detail">Output · design · BOM · sims</div>
</div>
</div>
</div>
</section>

<section className="kx-section" data-screen-label="04 Deliverables">
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>II — What you get</span></div>
<h2 className="kx-h2">Three deliverables. <em>Everything you need to decide.</em></h2>
<p className="kx-lede">The Agent does not return a concept paper. It returns the engineering artifacts your product team uses to make production decisions.</p>
<div className="deliv-grid">
<div className="deliv-card">
<div className="deliv-tag">01 · Design</div>
<h4>Circuit design</h4>
<p>The full physical circuit specification — analog AI block, interconnects, manufacturing pathway, design files ready for production.</p>
<div className="deliv-art">
<svg viewBox="0 0 280 110" aria-hidden="true">
<rect x="0.5" y="0.5" width="279" height="109" fill="none" stroke="rgba(199,203,209,0.06)" strokeWidth="0.5"></rect>

<g stroke="#FF3838" strokeWidth="0.9" fill="none" opacity="0.85">
<path d="M 12 30 L 60 30 L 60 50 L 100 50"></path>
<path d="M 12 60 L 50 60 L 50 80 L 130 80"></path>
<path d="M 100 50 L 140 50 L 140 28 L 200 28"></path>
<path d="M 130 80 L 200 80"></path>
<path d="M 200 28 L 240 28 L 240 60 L 268 60"></path>
<path d="M 200 80 L 240 80 L 240 100"></path>
</g>

<g fill="#0E0E10" stroke="#FF6868" strokeWidth="0.8">
<rect x="50" y="24" width="14" height="12" rx="1"></rect>
<rect x="92" y="44" width="14" height="12" rx="1"></rect>
<rect x="124" y="74" width="14" height="12" rx="1"></rect>
<rect x="194" y="22" width="14" height="12" rx="1"></rect>
<rect x="194" y="74" width="14" height="12" rx="1"></rect>
<rect x="234" y="54" width="14" height="12" rx="1"></rect>
</g>

<g fill="#FF6868">
<circle cx="140" cy="50" r="1.6"></circle>
<circle cx="200" cy="28" r="1.6"></circle>
<circle cx="200" cy="80" r="1.6"></circle>
<circle cx="240" cy="60" r="1.6"></circle>
</g>
<text x="12" y="103" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill="#666A73" letterSpacing="0.6">LAYOUT · 4-LAYER · 12.4 × 9.8 MM</text>
</svg>
</div>
<div className="deliv-detail">Schematic · layout · gerbers · netlist</div>
</div>
<div className="deliv-card">
<div className="deliv-tag">02 · BOM</div>
<h4>Bill of materials</h4>
<p>Complete component list with sourcing, cost analysis, and manufacturing fit — across multiple substrates and supply chains.</p>
<div className="deliv-art">
<svg viewBox="0 0 280 110" aria-hidden="true">
<rect x="0.5" y="0.5" width="279" height="109" fill="none" stroke="rgba(199,203,209,0.06)" strokeWidth="0.5"></rect>

<g fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill="#C7CBD1" letterSpacing="0.4">
<text x="12" y="20" fill="#870000">REF</text>
<text x="80" y="20" fill="#870000">PART</text>
<text x="190" y="20" fill="#870000">QTY</text>
<text x="232" y="20" fill="#870000">$</text>
<line x1="12" y1="24" x2="268" y2="24" stroke="rgba(199,203,209,0.12)" strokeWidth="0.4"></line>
<text x="12" y="38">R1–R8</text>
<text x="80" y="38">R0402 100 kΩ</text>
<text x="190" y="38" fill="#666A73">8</text>
<text x="232" y="38">$0.04</text>
<text x="12" y="52">C1–C6</text>
<text x="80" y="52">C0402 100 nF</text>
<text x="190" y="52" fill="#666A73">6</text>
<text x="232" y="52">$0.06</text>
<text x="12" y="66">U1–U2</text>
<text x="80" y="66">OPA189 prec.</text>
<text x="190" y="66" fill="#666A73">2</text>
<text x="232" y="66">$1.82</text>
<text x="12" y="80">D1–D3</text>
<text x="80" y="80">BAT54 schottky</text>
<text x="190" y="80" fill="#666A73">3</text>
<text x="232" y="80">$0.21</text>
<line x1="12" y1="86" x2="268" y2="86" stroke="rgba(199,203,209,0.12)" strokeWidth="0.4"></line>
<text x="12" y="100" fill="#666A73">TOTAL · 24 PARTS</text>
<text x="232" y="100" fill="#F5F7FA">$3.41</text>
</g>
</svg>
</div>
<div className="deliv-detail">Components · cost · sourcing · alternates</div>
</div>
<div className="deliv-card">
<div className="deliv-tag">03 · Performance</div>
<h4>Benefit simulations</h4>
<p>Quantified analysis of power consumption, latency, robustness under variation, and lifecycle behavior — versus your current architecture.</p>
<div className="deliv-art">
<svg viewBox="0 0 280 110" aria-hidden="true">
<rect x="0.5" y="0.5" width="279" height="109" fill="none" stroke="rgba(199,203,209,0.06)" strokeWidth="0.5"></rect>

<line x1="20" y1="86" x2="265" y2="86" stroke="rgba(199,203,209,0.18)" strokeWidth="0.5"></line>
<line x1="20" y1="20" x2="20" y2="86" stroke="rgba(199,203,209,0.18)" strokeWidth="0.5"></line>

<path d="M 20 30 Q 80 30, 110 36 T 180 56 T 260 78" fill="none" stroke="#666A73" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.85"></path>

<path d="M 20 80 Q 80 80, 110 78 T 180 76 T 260 72" fill="none" stroke="#FF3838" strokeWidth="1.1"></path>

<g fill="#FF6868">
<circle cx="60" cy="80" r="1.8"></circle>
<circle cx="120" cy="78" r="1.8"></circle>
<circle cx="190" cy="76" r="1.8"></circle>
<circle cx="250" cy="73" r="1.8"></circle>
</g>

<g fontFamily="JetBrains Mono, monospace" fontSize="6.5">
<line x1="160" y1="14" x2="174" y2="14" stroke="#FF3838" strokeWidth="1.1"></line>
<text x="178" y="17" fill="#C7CBD1">KASPIX</text>
<line x1="218" y1="14" x2="232" y2="14" stroke="#666A73" strokeWidth="0.9" strokeDasharray="2 2"></line>
<text x="236" y="17" fill="#666A73">MCU</text>
</g>
<text x="20" y="103" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill="#666A73" letterSpacing="0.6">P_AVG · LATENCY · TEMPERATURE · YIELD</text>
</svg>
</div>
<div className="deliv-detail">Power · latency · robustness · σ-yield</div>
</div>
</div>
</div>
</section>

<section className="kx-section alt" data-screen-label="05 In action">
<div className="grid-texture" style={{"opacity": "0.4"}}></div>
<div className="kx-section-inner reveal action-split">
<div className="action-content">
<div className="kx-eyebrow"><span>III — See it in action</span></div>
<h2 className="kx-h2">The Agent at <em>work</em></h2>
<p className="kx-lede">The Agent operates as a conversation. You start with an idea. It guides you through specification, architectural choices, and design decisions — surfacing what matters and hiding what does not.</p>
</div>
<div className="action-media">
<img src="assets/agent-mockup.png" alt="kaspix agent" loading="lazy" decoding="async" />
</div>
</div>
</section>

<section className="kx-section" data-screen-label="06 Access">
<div className="kx-section-inner reveal">
<div className="kx-eyebrow"><span>IV — How access works</span></div>
<h2 className="kx-h2">Curated access. <em>Joint pilot project.</em></h2>
<p className="kx-lede">The Agent is not open self-service. We work with a small number of selected engineering teams on joint pilots — building a real circuit for a real product, end-to-end. Access is granted by our team after a short conversation about fit.</p>
<div className="access-grid">
<div className="access-card">
<div className="access-card-tag">01 — Apply</div>
<h4>Request access</h4>
<p>Tell us what you are building, your engineering context, and the function you want to compile.</p>
</div>
<div className="access-card">
<div className="access-card-tag">02 — Conversation</div>
<h4>Fit assessment</h4>
<p>A short technical call to understand your product, timeline, and whether the Agent is the right tool now.</p>
</div>
<div className="access-card">
<div className="access-card-tag">03 — Pilot</div>
<h4>Joint build</h4>
<p>If we move forward, we work alongside your team — Agent + Kaspix engineers + your engineers — on a real circuit for your product.</p>
</div>
<div className="access-card">
<div className="access-card-tag">04 — Outcome</div>
<h4>Manufacturable result</h4>
<p>You leave with a designed, simulated, BOM-priced circuit ready for the next stage of your product roadmap.</p>
</div>
</div>
<div className="access-callout">
<div className="access-callout-tag">Why curated, not open</div>
<p>The Agent is the entry point to a new way of building AI. <strong>Pilots produce real circuits, not demos.</strong> Working closely with the first generation of partners is how the framework lands well — for them, and for everyone who comes after.</p>
</div>
</div>
</section>

<section className="kx-section alt" data-screen-label="07 Bridge">
<div className="kx-section-inner reveal">
<div className="bridge-inner">
<div className="kx-eyebrow"><span>V — The framework behind</span></div>
<h2 className="kx-h2">What runs in the <em>background.</em></h2>
<p>The Agent is the operational layer of a mathematical framework — five commitments and one closure theorem that make the compilation guaranteed, robust, and physically realizable. The math runs invisibly. The circuit comes out.</p>
<a href="technology.html" className="bridge-link">Read the framework</a>
</div>
</div>
</section>

</main>
<footer className="kx-footer">
<div className="kx-footer-statement">
<div className="kx-footer-statement-inner">
<p>From a single sentence, a manufacturable circuit.<br /><span>The Agent is where Kaspix begins.</span></p>
<a href="#cta" className="kx-nav-cta">Request Access</a>
</div>
</div>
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
