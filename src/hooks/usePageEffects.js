import { useEffect } from 'react';

export function usePageEffects(options = {}) {
  useEffect(() => {
    const cleanups = [];

    const nav = document.getElementById('nav');
    if (options.navReveal !== false && nav) {
      const onScroll = () => {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (options.navReveal !== false && revealEls.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }

    if (options.agentTabs) {
      const tabs = Array.from(document.querySelectorAll('.action-tab'));
      const panes = Array.from(document.querySelectorAll('.action-pane'));
      const handlers = tabs.map((tab) => {
        const handler = () => {
          tabs.forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
          panes.forEach((p) => p.classList.remove('active'));
          tab.classList.add('active');
          tab.setAttribute('aria-selected', 'true');
          const id = tab.getAttribute('data-pane');
          const pane = id ? document.getElementById(id) : null;
          if (pane) pane.classList.add('active');
        };
        tab.addEventListener('click', handler);
        return [tab, handler];
      });
      cleanups.push(() => handlers.forEach(([tab, handler]) => tab.removeEventListener('click', handler)));
    }

    function setupStack(config) {
      const stack = document.getElementById(config.stackId);
      if (!stack) return;
      const panels = Array.from(stack.querySelectorAll(config.panelSelector));
      const titles = Array.from(stack.querySelectorAll(config.titleSelector));
      const buttons = Array.from(stack.querySelectorAll(`${config.progressSelector} button`));
      const counterEl = document.getElementById(config.counterId);
      if (!panels.length) return;
      let active = 0;

      const setActive = (idx) => {
        if (idx === active) return;
        active = idx;
        titles.forEach((t, i) => t.classList.toggle('active', i === idx));
        buttons.forEach((b, i) => {
          b.classList.toggle('active', i === idx);
          b.classList.toggle('done', i < idx);
        });
        if (counterEl) counterEl.textContent = String(idx + 1).padStart(2, '0');
      };

      let panelObs = null;
      if ('IntersectionObserver' in window) {
        panelObs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            const i = Number.parseInt(entry.target.dataset.idx, 10);
            if (entry.isIntersecting && panels[i]) panels[i].classList.add('in-view');
          });
          const line = window.innerHeight * 0.38;
          let chosen = 0;
          panels.forEach((panel, i) => {
            const rect = panel.getBoundingClientRect();
            if (rect.top <= line) chosen = i;
          });
          setActive(chosen);
        }, {
          threshold: [0, 0.15, 0.35, 0.6, 0.85],
          rootMargin: '-20% 0px -40% 0px',
        });
        panels.forEach((panel) => panelObs.observe(panel));
      }

      const buttonHandlers = buttons.map((button) => {
        const handler = () => {
          const i = Number.parseInt(button.dataset.target, 10);
          const target = panels[i];
          if (!target) return;
          const top = target.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top, behavior: 'smooth' });
        };
        button.addEventListener('click', handler);
        return [button, handler];
      });

      cleanups.push(() => {
        if (panelObs) panelObs.disconnect();
        buttonHandlers.forEach(([button, handler]) => button.removeEventListener('click', handler));
      });
    }

    if (options.verticals) {
      setupStack({
        stackId: 'verticalsStack',
        panelSelector: '.vertical-panel',
        titleSelector: '.vsticky-title',
        progressSelector: '.vsticky-progress',
        counterId: 'vsCurrent',
      });
    }

    if (options.pillars) {
      setupStack({
        stackId: 'pillarsStack',
        panelSelector: '.pillar-panel',
        titleSelector: '.psticky-title',
        progressSelector: '.psticky-progress',
        counterId: 'psCurrent',
      });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [options.navReveal, options.agentTabs, options.verticals, options.pillars]);
}
