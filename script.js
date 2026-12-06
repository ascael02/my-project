(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ========================================================================
     DOM Helpers
     ======================================================================== */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    return node;
  }

  function buildProjectArtwork(project) {
    const [primary, mid, soft] = project.palette;
    const svg = svgEl('svg', {
      viewBox: '0 0 640 360',
      fill: 'none',
      role: 'img',
      'aria-label': `${project.title} preview illustration`,
    });

    svg.appendChild(svgEl('rect', { width: 640, height: 360, fill: soft, opacity: 0.45 }));

    // Subtle grid backdrop
    for (let x = 40; x < 640; x += 40) {
      svg.appendChild(
        svgEl('line', {
          x1: x,
          y1: 0,
          x2: x,
          y2: 360,
          stroke: primary,
          'stroke-opacity': 0.08,
          'stroke-width': 1,
        })
      );
    }
    for (let y = 40; y < 360; y += 40) {
      svg.appendChild(
        svgEl('line', {
          x1: 0,
          y1: y,
          x2: 640,
          y2: y,
          stroke: primary,
          'stroke-opacity': 0.08,
          'stroke-width': 1,
        })
      );
    }

    // Browser/app frame
    svg.appendChild(
      svgEl('rect', {
        x: 56,
        y: 42,
        width: 528,
        height: 276,
        rx: 14,
        fill: '#ffffff',
        'fill-opacity': 0.88,
        stroke: primary,
        'stroke-opacity': 0.25,
        'stroke-width': 1.5,
      })
    );
    svg.appendChild(
      svgEl('line', {
        x1: 56,
        y1: 78,
        x2: 584,
        y2: 78,
        stroke: primary,
        'stroke-opacity': 0.16,
      })
    );

    [80, 96, 112].forEach((cx, i) => {
      svg.appendChild(
        svgEl('circle', {
          cx,
          cy: 60,
          r: 4.5,
          fill: primary,
          'fill-opacity': 0.35 + i * 0.15,
        })
      );
    });

    if (project.artVariant === 'chart') {
      const bars = [90, 145, 115, 175, 130, 195, 160];
      bars.forEach((h, i) => {
        svg.appendChild(
          svgEl('rect', {
            x: 96 + i * 66,
            y: 280 - h,
            width: 38,
            height: h,
            rx: 6,
            fill: i % 2 === 0 ? primary : mid,
            'fill-opacity': i === 5 ? 0.95 : 0.72,
          })
        );
      });
    } else if (project.artVariant === 'nodes') {
      const coords = [
        [130, 195],
        [265, 135],
        [265, 255],
        [405, 135],
        [405, 255],
        [515, 195],
      ];
      const edges = [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 4],
        [1, 4],
        [3, 5],
        [4, 5],
      ];
      edges.forEach(([a, b]) => {
        svg.appendChild(
          svgEl('line', {
            x1: coords[a][0],
            y1: coords[a][1],
            x2: coords[b][0],
            y2: coords[b][1],
            stroke: primary,
            'stroke-width': 2.5,
            'stroke-opacity': 0.5,
          })
        );
      });
      coords.forEach(([cx, cy], idx) => {
        svg.appendChild(
          svgEl('circle', {
            cx,
            cy,
            r: 18,
            fill: idx === 0 || idx === 5 ? primary : mid,
            stroke: '#ffffff',
            'stroke-width': 3,
          })
        );
      });
    } else if (project.artVariant === 'grid') {
      const cards = [
        [88, 104, 140, 84, primary, 0.85],
        [248, 104, 140, 84, mid, 0.9],
        [408, 104, 144, 84, soft, 1],
        [88, 206, 224, 86, mid, 0.55],
        [332, 206, 220, 86, primary, 0.2],
      ];
      cards.forEach(([x, y, w, h, fill, op]) => {
        svg.appendChild(
          svgEl('rect', {
            x,
            y,
            width: w,
            height: h,
            rx: 10,
            fill,
            'fill-opacity': op,
            stroke: primary,
            'stroke-opacity': 0.25,
          })
        );
      });
    } else {
      svg.appendChild(
        svgEl('path', {
          d: 'M84 220 C 160 120, 240 280, 320 190 C 400 100, 480 260, 556 165',
          stroke: primary,
          'stroke-width': 5,
          'stroke-linecap': 'round',
        })
      );
      svg.appendChild(
        svgEl('path', {
          d: 'M84 250 C 170 165, 255 295, 340 215 C 425 135, 485 270, 556 195',
          stroke: mid,
          'stroke-width': 4,
          'stroke-linecap': 'round',
          'stroke-dasharray': '8 8',
        })
      );
      [
        [190, 198],
        [320, 190],
        [455, 182],
      ].forEach(([cx, cy]) => {
        svg.appendChild(
          svgEl('circle', {
            cx,
            cy,
            r: 8,
            fill: '#ffffff',
            stroke: primary,
            'stroke-width': 3.5,
          })
        );
      });
    }

    return svg;
  }

  /* ========================================================================
     Hydrate Profile, Projects, Capabilities & Experience
     ======================================================================== */
  function hydrateProfile() {
    const p = data.profile;
    const setText = (id, value) => {
      const node = document.getElementById(id);
      if (node && value) node.textContent = value;
    };

    setText('brand-handle', p.handle);
    setText('hero-availability', p.availability);
    setText('hero-bio', p.bio);
    setText('profile-location', p.location);
    setText('fact-role', p.role);
    setText('fact-focus', p.focus);
    setText('fact-stack', p.stack);
    setText('contact-email', p.email);

    const ghLink = document.getElementById('fact-github');
    if (ghLink && p.githubUrl) {
      ghLink.href = p.githubUrl;
      ghLink.textContent = `${p.githubUrl.replace(/^https?:\/\//, '')} ↗`;
    }

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function renderProjects(filter = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    grid.replaceChildren();

    const filtered =
      filter === 'all'
        ? data.projects
        : data.projects.filter((project) => project.category === filter);

    filtered.forEach((project) => {
      const card = el('article', 'project-card');

      const art = el('div', 'project-art');
      art.appendChild(buildProjectArtwork(project));
      card.appendChild(art);

      const body = el('div', 'project-body');

      const top = el('div', 'project-top');
      top.appendChild(el('span', 'project-category', project.categoryLabel));
      top.appendChild(el('span', 'project-year', project.year));
      body.appendChild(top);

      body.appendChild(el('h3', 'project-title', project.title));
      body.appendChild(el('p', 'project-desc', project.summary));

      const tags = el('div', 'tag-list');
      project.tags.forEach((t) => tags.appendChild(el('span', 'tag', t)));
      body.appendChild(tags);

      const actions = el('div', 'project-actions');
      const detailsBtn = el('button', 'card-action-btn', 'View case study →');
      detailsBtn.type = 'button';
      detailsBtn.addEventListener('click', () => openProjectModal(project, detailsBtn));
      actions.appendChild(detailsBtn);

      const repoLink = el('a', 'project-ext-link', 'Source ↗');
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      actions.appendChild(repoLink);

      body.appendChild(actions);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderCapabilities() {
    const grid = document.getElementById('capabilities-grid');
    if (!grid) return;
    grid.replaceChildren();

    data.capabilities.forEach((cap) => {
      const card = el('article', 'capability-card reveal');
      card.appendChild(el('h3', '', cap.title));
      card.appendChild(el('p', '', cap.description));

      const tags = el('div', 'tag-list');
      cap.items.forEach((item) => tags.appendChild(el('span', 'tag', item)));
      card.appendChild(tags);
      grid.appendChild(card);
    });
  }

  function renderExperience() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;
    timeline.replaceChildren();

    data.experience.forEach((entry) => {
      const item = el('article', 'timeline-item reveal');

      const left = el('div');
      left.appendChild(el('div', 'timeline-period', entry.period));
      left.appendChild(el('div', 'timeline-org', entry.org));
      item.appendChild(left);

      const right = el('div');
      right.appendChild(el('h3', 'timeline-role', entry.role));
      right.appendChild(el('p', 'timeline-summary', entry.summary));

      const bullets = el('ul', 'timeline-bullets');
      entry.bullets.forEach((b) => bullets.appendChild(el('li', '', b)));
      right.appendChild(bullets);

      item.appendChild(right);
      timeline.appendChild(item);
    });
  }

  /* ========================================================================
     Theme Toggle
     ======================================================================== */
  function setupThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', theme === 'dark' ? '#111110' : '#f7f6f2');
      }
      toggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }

    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current);

    toggle.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme') || 'light';
      const next = active === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (_) {}
    });
  }

  /* ========================================================================
     Mobile Navigation
     ======================================================================== */
  function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-nav');
    if (!btn || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    }

    btn.addEventListener('click', () => {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  /* ========================================================================
     Project Filters
     ======================================================================== */
  function setupFilters() {
    const container = document.getElementById('project-filters');
    if (!container) return;

    const buttons = Array.from(container.querySelectorAll('.filter-tab'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderProjects(btn.dataset.filter || 'all');
      });
    });
  }

  /* ========================================================================
     Project Modal
     ======================================================================== */
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  let lastTriggerEl = null;

  function openProjectModal(project, triggerEl) {
    if (!modal) return;
    lastTriggerEl = triggerEl || document.activeElement;

    document.getElementById('modal-category').textContent = project.categoryLabel;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-summary').textContent = project.summary;
    document.getElementById('modal-role').textContent = project.role;
    document.getElementById('modal-year').textContent = project.year;

    const preview = document.getElementById('modal-preview');
    preview.replaceChildren(buildProjectArtwork(project));

    const highlights = document.getElementById('modal-highlights');
    highlights.replaceChildren();
    project.highlights.forEach((h) => highlights.appendChild(el('li', '', h)));

    const tags = document.getElementById('modal-tags');
    tags.replaceChildren();
    project.tags.forEach((t) => tags.appendChild(el('span', 'tag', t)));

    const links = document.getElementById('modal-links');
    links.replaceChildren();

    if (project.liveUrl) {
      const live = el('a', 'btn btn-primary btn-sm', 'Live Demo ↗');
      live.href = project.liveUrl;
      live.target = '_blank';
      live.rel = 'noopener noreferrer';
      links.appendChild(live);
    }
    if (project.repoUrl) {
      const repo = el('a', 'btn btn-secondary btn-sm', 'View Repository ↗');
      repo.href = project.repoUrl;
      repo.target = '_blank';
      repo.rel = 'noopener noreferrer';
      links.appendChild(repo);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function setupModal() {
    if (!modal || !modalCloseBtn) return;

    modalCloseBtn.addEventListener('click', closeProjectModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeProjectModal();
    });

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;
      if (event.key === 'Escape') {
        closeProjectModal();
        return;
      }

      if (event.key === 'Tab') {
        const focusables = modal.querySelectorAll(
          'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ========================================================================
     Toast, Clipboard & Contact Form
     ======================================================================== */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function setupCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    if (!btn) return;

    btn.addEventListener('click', async () => {
      const email = data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch (_) {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(`Copied ${email} to clipboard`);
      }
    });
  }

  function setupContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Please complete all fields before sending.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'Please enter a valid email address.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;

      status.textContent = 'Opening your mail client with your drafted message.';
      showToast('Draft opened in your email client');
      form.reset();
    });
  }

  /* ========================================================================
     Scroll Reveal & Active Nav Highlighting
     ======================================================================== */
  function setupObservers() {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((node) => revealObserver.observe(node));

      const sections = document.querySelectorAll('main section[id]');
      const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    } else {
      revealEls.forEach((node) => node.classList.add('is-visible'));
    }
  }

  /* ========================================================================
     Init
     ======================================================================== */
  hydrateProfile();
  renderProjects('all');
  renderCapabilities();
  renderExperience();
  setupThemeToggle();
  setupMobileMenu();
  setupFilters();
  setupModal();
  setupCopyEmail();
  setupContactForm();
  setupObservers();
})();
