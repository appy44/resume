/* Standalone showcase loader. No dependencies. */
(() => {
  'use strict';
  const loader = document.currentScript;
  const mount = document.getElementById('portfolio-showcase');
  if (!loader || !mount || mount.dataset.psLoaded) return;
  mount.dataset.psLoaded = 'true';
  const base = new URL('./', loader.src);
  const configScript = document.createElement('script');
  configScript.src = new URL('projects.config.js', base).href;
  configScript.onload = () => {
    const config = window.PORTFOLIO_SHOWCASE_CONFIG;
    if (!config || config.enabled !== true) return;
    const projects = Array.isArray(config.projects)
      ? config.projects.filter(p => p && p.visible === true && typeof p.name === 'string' && p.name.trim()) : [];
    if (config.showComingSoon === true) {
      const next = config.comingSoon || {};
      projects.push({name: next.name || 'More projects coming soon', description: next.description || 'New projects will be added here.', status: 'coming-soon'});
    }
    if (!projects.length) return;
    const el = (tag, className, value) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (value != null) node.textContent = String(value);
      return node;
    };
    const statuses = {live: 'Live', beta: 'Beta', 'in-development': 'In Development', 'coming-soon': 'Coming Soon', archived: 'Archived'};
    const safeUrl = value => {
      if (typeof value !== 'string' || !value.trim()) return null;
      try {
        const url = new URL(value, document.baseURI);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
      } catch { return null; }
    };
    const section = el('section', 'ps-section');
    section.setAttribute('aria-labelledby', 'ps-heading');
    const heading = el('h2', 'ps-heading', config.title || 'Selected Projects');
    heading.id = 'ps-heading';
    section.append(heading);
    if (config.subtitle) section.append(el('p', 'ps-subtitle', config.subtitle));
    const grid = el('div', 'ps-grid');
    for (const project of projects) {
      const status = Object.hasOwn(statuses, project.status) ? project.status : '';
      const card = el('article', 'ps-card');
      if (status === 'coming-soon') card.classList.add('ps-coming-soon');
      const top = el('div', 'ps-card-top');
      top.append(el('h3', 'ps-name', project.name));
      if (status) top.append(el('span', 'ps-status', statuses[status]));
      card.append(top);
      if (project.category) card.append(el('p', 'ps-category', project.category));
      if (project.description) card.append(el('p', 'ps-description', project.description));
      if (Array.isArray(project.tags) && project.tags.length) {
        const tags = el('ul', 'ps-tags');
        for (const tag of project.tags.filter(t => typeof t === 'string' && t.trim())) tags.append(el('li', '', tag));
        if (tags.children.length) card.append(tags);
      }
      const href = safeUrl(project.url);
      if (href && status !== 'coming-soon') {
        const link = el('a', 'ps-link', project.linkLabel || 'Explore project');
        link.href = href;
        link.setAttribute('aria-label', `${link.textContent}: ${project.name}`);
        card.append(link);
      }
      grid.append(card);
    }
    section.append(grid);
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = new URL('showcase.css', base).href;
    css.onload = () => {
      // Match the existing Skills panel, without changing any of its styles.
      const referenceHeading = [...document.querySelectorAll('h1,h2,h3,h4')]
        .find(node => !mount.contains(node) && node.textContent.trim().toLowerCase() === 'skills');
      const reference = referenceHeading?.closest('section') || referenceHeading?.parentElement;
      const syncPanel = () => {
        if (!reference || !reference.offsetWidth) return;
        const style = getComputedStyle(reference);
        section.style.setProperty('--ps-panel-width', `${reference.offsetWidth}px`);
        section.style.maxWidth = '100%';
        for (const name of ['padding-top', 'padding-right', 'padding-bottom', 'padding-left',
          'margin-top', 'margin-bottom', 'border-radius', 'box-shadow', 'border', 'color', 'background-color']) {
          const value = style.getPropertyValue(name);
          if (name === 'background-color' && (value === 'transparent' || value === 'rgba(0, 0, 0, 0)')) continue;
          section.style.setProperty(name, value);
        }
        if (style.zIndex !== 'auto') section.style.zIndex = style.zIndex;
        if (referenceHeading) {
          const headingStyle = getComputedStyle(referenceHeading);
          for (const name of ['font-size','font-weight','font-family','line-height','color']) {
            heading.style.setProperty(name, headingStyle.getPropertyValue(name));
          }
        }
      };
      syncPanel();
      mount.replaceChildren(section);
      mount.style.removeProperty('display');
      mount.hidden = false;
      if (reference) {
        if (typeof ResizeObserver !== 'undefined') new ResizeObserver(syncPanel).observe(reference);
        window.addEventListener('resize', syncPanel, {passive: true});
        const observer = new MutationObserver(syncPanel);
        for (let node = reference; node; node = node.parentElement) {
          observer.observe(node, {attributes: true, attributeFilter: ['class','style','data-theme','data-bs-theme']});
        }
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncPanel);
      }
    };
    css.onerror = () => console.warn('Portfolio showcase: stylesheet unavailable; section left hidden.');
    document.head.append(css);
  };
  configScript.onerror = () => console.warn('Portfolio showcase: configuration unavailable; section left hidden.');
  document.head.append(configScript);
})();
