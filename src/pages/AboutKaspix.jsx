import { usePageEffects } from '../hooks/usePageEffects.js';

const PAGE_CSS = "\n    * {\n      margin: 0;\n      padding: 0;\n      box-sizing: border-box;\n    }\n\n    body {\n      background: var(--bg-primary);\n      color: var(--fg-primary);\n      font-family: 'Open Sans', -apple-system, BlinkMacSystemFont, sans-serif;\n      -webkit-font-smoothing: antialiased;\n      line-height: 1.6;\n    }\n\n    .page-header {\n      background: var(--bg-secondary);\n      border-bottom: 1px solid rgba(199, 203, 209, 0.1);\n      padding: 24px 0;\n      position: sticky;\n      top: 0;\n      z-index: 100;\n      backdrop-filter: blur(12px);\n    }\n\n    .page-header-inner {\n      max-width: 1280px;\n      margin: 0 auto;\n      padding: 0 32px;\n      display: flex;\n      align-items: center;\n    }\n\n    .logo {\n      height: 28px;\n      opacity: 0.95;\n    }\n\n    .main-content {\n      max-width: 1280px;\n      margin: 0 auto;\n      padding: 96px 32px 128px;\n    }\n\n    .page-title {\n      font-family: 'Karla', sans-serif;\n      font-size: 56px;\n      font-weight: 600;\n      letter-spacing: -0.02em;\n      margin-bottom: 16px;\n      color: var(--fg-primary);\n    }\n\n    .page-subtitle {\n      font-size: 20px;\n      color: var(--fg-muted);\n      max-width: 720px;\n      margin-bottom: 80px;\n    }\n\n    .team-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n      gap: 48px;\n      margin-top: 64px;\n    }\n\n    .team-member {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      text-align: center;\n      opacity: 0;\n      animation: fadeInUp 0.6s ease-out forwards;\n    }\n\n    @keyframes fadeInUp {\n      from {\n        opacity: 0;\n        transform: translateY(20px);\n      }\n      to {\n        opacity: 1;\n        transform: translateY(0);\n      }\n    }\n\n    .team-member:nth-child(1) { animation-delay: 0.05s; }\n    .team-member:nth-child(2) { animation-delay: 0.10s; }\n    .team-member:nth-child(3) { animation-delay: 0.15s; }\n    .team-member:nth-child(4) { animation-delay: 0.20s; }\n    .team-member:nth-child(5) { animation-delay: 0.25s; }\n    .team-member:nth-child(6) { animation-delay: 0.30s; }\n    .team-member:nth-child(7) { animation-delay: 0.35s; }\n\n    .portrait-container {\n      width: 200px;\n      height: 200px;\n      margin-bottom: 24px;\n      position: relative;\n      overflow: hidden;\n      border-radius: 50%;\n      background: var(--bg-tertiary);\n      border: 2px solid rgba(199, 203, 209, 0.15);\n      transition: all 200ms cubic-bezier(0, 0, 0.2, 1);\n    }\n\n    .team-member:hover .portrait-container {\n      border-color: rgba(135, 0, 0, 0.4);\n      box-shadow: 0 0 24px rgba(135, 0, 0, 0.2);\n    }\n\n    .portrait {\n      width: 100%;\n      height: 100%;\n      object-fit: cover;\n      display: block;\n    }\n\n    .member-name {\n      font-family: 'Karla', sans-serif;\n      font-size: 24px;\n      font-weight: 600;\n      letter-spacing: -0.01em;\n      margin-bottom: 4px;\n      color: var(--fg-primary);\n    }\n\n    .member-role {\n      font-size: 14px;\n      font-weight: 600;\n      text-transform: uppercase;\n      letter-spacing: 0.08em;\n      color: var(--brand-primary);\n      margin-bottom: 16px;\n    }\n\n    .member-bio {\n      font-size: 15px;\n      line-height: 1.7;\n      color: var(--fg-secondary);\n      max-width: 400px;\n      margin: 0 auto;\n    }\n\n    @media (max-width: 768px) {\n      .main-content {\n        padding: 64px 24px 96px;\n      }\n\n      .page-title {\n        font-size: 40px;\n      }\n\n      .page-subtitle {\n        font-size: 18px;\n        margin-bottom: 56px;\n      }\n\n      .team-grid {\n        grid-template-columns: 1fr;\n        gap: 56px;\n        margin-top: 48px;\n      }\n\n      .portrait-container {\n        width: 180px;\n        height: 180px;\n      }\n\n      .member-name {\n        font-size: 22px;\n      }\n    }\n\n    @media (min-width: 769px) and (max-width: 1024px) {\n      .team-grid {\n        grid-template-columns: repeat(2, 1fr);\n      }\n    }\n  ";

export default function AboutKaspix() {
  usePageEffects({"navReveal": false});
  return (
    <>
      <style>{PAGE_CSS}</style>
      <header className="page-header">
<div className="page-header-inner">
<img src="assets/kaspix-logo-white.png" alt="Kaspix" className="logo" />
</div>
</header>
<main className="main-content">
<h1 className="page-title">About Kaspix</h1>
<p className="page-subtitle">
      Building the future of physical AI infrastructure. Meet the team compiling intelligence into silicon.
    </p>
<div className="team-grid">

<div className="team-member">
<div className="portrait-container">
<img src="team/andres-valdivieso.png" alt="Andrés Valdivieso" className="portrait" />
</div>
<h2 className="member-name">Andrés Valdivieso</h2>
<p className="member-role">CEO</p>
<p className="member-bio">
          Strategy and scale-up leader with a $2.5B track record in tech investments; former UN AI advisor and award-winning entrepreneur.
        </p>
</div>

<div className="team-member">
<div className="portrait-container">
<img src="team/pablo-zegers.png" alt="Dr. Pablo Zegers" className="portrait" />
</div>
<h2 className="member-name">Dr. Pablo Zegers</h2>
<p className="member-role">Chief AI</p>
<p className="member-bio">
          Architect AI and machine learning expert with 20+ years of experience, former Dean of Engineering, and patented innovator.
        </p>
</div>

<div className="team-member">
<div className="portrait-container">
<img src="team/will-allen.png" alt="Will Allen" className="portrait" />
</div>
<h2 className="member-name">Will Allen</h2>
<p className="member-role">Chief Innovation Officer</p>
<p className="member-bio">
          Inventor and HP Fellow with 30+ years leading innovation in emerging computing, 3D printing, and AI hardware.
        </p>
</div>

<div className="team-member">
<div className="portrait-container">
<img src="team/dr-jorge-gomez.png" alt="Dr. Jorge Gomez" className="portrait" />
</div>
<h2 className="member-name">Dr. Jorge Gomez</h2>
<p className="member-role">Chief Systems Engineer</p>
<p className="member-bio">
          Head of Frontier Hardware Expert in next-generation hardware and physical computing, former Meta researcher and chip design lead.
        </p>
</div>

<div className="team-member">
<div className="portrait-container">
<img src="team/eduardo-izquierdo.png" alt="Eduardo Izquierdo" className="portrait" />
</div>
<h2 className="member-name">Eduardo Izquierdo</h2>
<p className="member-role">Chief Hardware Architect</p>
<p className="member-bio">
          PhD in Mechanical Engineering, University of Michigan — focused on intelligent automotive assembly, design, and material innovation with General Motors, COMAU, and Jaguar Land Rover.
        </p>
</div>

<div className="team-member">
<div className="portrait-container">
<img src="team/andy-pflaum.png" alt="Andy Pflaum" className="portrait" />
</div>
<h2 className="member-name">Andy Pflaum</h2>
<p className="member-role">Chief Growth Officer</p>
<p className="member-bio">
          Former ecosystem VP at Slack. Co-founder &amp; CEO, Astro AI (acquired by Slack). VP GTM, Zimbra (acquired by VMware).
        </p>
</div>

<div className="team-member">
<div className="portrait-container">
<img src="team/ian-bergman.png" alt="Ian Bergman" className="portrait" />
</div>
<h2 className="member-name">Ian Bergman</h2>
<p className="member-role">Advisor</p>
<p className="member-bio">
          Seasoned innovation leader with 20+ years scaling frontier tech and startup ecosystems across Microsoft, VC, and Alchemist.
        </p>
</div>
</div>
</main>
    </>
  );
}
