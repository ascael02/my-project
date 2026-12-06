export const PORTFOLIO_DATA = {
  profile: {
    handle: 'ascael02',
    name: 'Ascael',
    availability: 'Available for select projects & full-time roles',
    bio: 'I’m Ascael, a software engineer focused on fast interfaces, resilient backend architecture, and developer tools that feel effortless to use.',
    location: 'Remote / UTC-5',
    role: 'Full-Stack Engineer',
    focus: 'Web Apps, Systems & DX',
    stack: 'TypeScript, React, Node.js, Go',
    githubUrl: 'https://github.com/ascael02',
    email: 'hello@ascael.dev',
    socials: [
      { label: 'GitHub', url: 'https://github.com/ascael02' },
      { label: 'LinkedIn', url: 'https://linkedin.com' },
      { label: 'X / Twitter', url: 'https://x.com' },
    ],
    metrics: [
      { value: '5+', label: 'Years building' },
      { value: '20+', label: 'Shipped products' },
      { value: '99.9%', label: 'Craft mindset' },
    ],
  },

  navLinks: [
    { id: 'work', label: 'Work' },
    { id: 'capabilities', label: 'Capabilities' },
    { id: 'experience', label: 'Experience' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],

  projectFilters: [
    { id: 'all', label: 'All' },
    { id: 'web', label: 'Web Apps' },
    { id: 'systems', label: 'Systems' },
    { id: 'design', label: 'Design' },
  ],

  projects: [
    {
      id: 'pulseboard',
      title: 'Pulseboard Telemetry',
      category: 'web',
      categoryLabel: 'Web App',
      year: '2026',
      role: 'Lead Frontend & Architecture',
      summary:
        'A real-time service health and latency explorer built for distributed engineering teams, featuring sub-second filtering across tens of thousands of trace spans.',
      highlights: [
        'Virtualised trace waterfall rendering 50,000+ spans at 60 fps using Canvas and Web Workers.',
        'Keyboard-first command palette and shareable URL query state for incident triage.',
        'Reduced initial bundle footprint by 42% through route-level code splitting.',
      ],
      tags: ['TypeScript', 'React', 'Web Workers', 'PostgreSQL'],
      palette: ['#1d4ed8', '#93c5fd', '#dbeafe'],
      artVariant: 'chart',
      liveUrl: 'https://github.com/ascael02',
      repoUrl: 'https://github.com/ascael02',
    },
    {
      id: 'forge-cli',
      title: 'Forge Task Runner',
      category: 'systems',
      categoryLabel: 'Systems',
      year: '2025',
      role: 'Creator & Maintainer',
      summary:
        'A deterministic, content-addressed build and task orchestrator written in Go for polyglot monorepos with local and remote artifact caching.',
      highlights: [
        'DAG scheduler executing independent pipeline stages concurrently with live terminal UI.',
        'SHA-256 input fingerprinting to skip redundant builds across CI runners.',
        'Zero-config workspace discovery for Node, Go, and Python packages.',
      ],
      tags: ['Go', 'CLI', 'DAG Scheduling', 'CI/CD'],
      palette: ['#0f766e', '#5eead4', '#ccfbf1'],
      artVariant: 'nodes',
      liveUrl: 'https://github.com/ascael02',
      repoUrl: 'https://github.com/ascael02',
    },
    {
      id: 'atelier-ui',
      title: 'Atelier Design System',
      category: 'design',
      categoryLabel: 'Design',
      year: '2025',
      role: 'Design Systems Engineer',
      summary:
        'An accessible multi-theme UI primitive library and token pipeline bridging Figma variables directly to production CSS custom properties.',
      highlights: [
        'WCAG AA compliant contrast tokens across light, dark, and high-contrast themes.',
        'Zero-runtime CSS architecture with automated visual regression checks.',
        'Comprehensive documentation with interactive keyboard-accessibility playgrounds.',
      ],
      tags: ['Design Tokens', 'CSS Architecture', 'A11y', 'Storybook'],
      palette: ['#b45309', '#fcd34d', '#fef3c7'],
      artVariant: 'grid',
      liveUrl: 'https://github.com/ascael02',
      repoUrl: 'https://github.com/ascael02',
    },
    {
      id: 'relay-sync',
      title: 'Relay Offline Sync',
      category: 'systems',
      categoryLabel: 'Systems',
      year: '2024',
      role: 'Systems Engineer',
      summary:
        'A lightweight CRDT synchronization engine for local-first web apps, allowing seamless offline edits and conflict-free background reconciliation.',
      highlights: [
        'IndexedDB persistence layer with delta-encoded WebSocket sync.',
        'Deterministic conflict resolution tested against randomized network partitions.',
        'Drop-in React & vanilla TypeScript adapters under 8 KB gzipped.',
      ],
      tags: ['TypeScript', 'CRDT', 'IndexedDB', 'WebSockets'],
      palette: ['#6d28d9', '#c4b5fd', '#ede9fe'],
      artVariant: 'waves',
      liveUrl: 'https://github.com/ascael02',
      repoUrl: 'https://github.com/ascael02',
    },
  ],

  capabilities: [
    {
      title: 'Frontend & Product UI',
      description:
        'Crafting responsive, accessible interfaces with strong typography, crisp state management, and smooth motion.',
      items: ['TypeScript', 'React', 'Next.js', 'Modern CSS', 'Accessibility'],
    },
    {
      title: 'Backend & Systems',
      description:
        'Designing dependable APIs, data pipelines, and concurrent services built to scale cleanly.',
      items: ['Node.js', 'Go', 'PostgreSQL', 'Redis', 'REST & GraphQL'],
    },
    {
      title: 'Tooling & Craft',
      description:
        'Automating testing, CI workflows, and developer ergonomics so teams ship confidently every day.',
      items: ['Docker', 'GitHub Actions', 'Playwright', 'Vite', 'Linux'],
    },
  ],

  experience: [
    {
      period: '2024 — Present',
      org: 'Northstar Labs',
      role: 'Senior Software Engineer',
      summary:
        'Leading architecture across developer analytics dashboards and real-time ingestion pipelines.',
      bullets: [
        'Re-architected query caching layer, cutting p95 dashboard load times from 1.8s to 240ms.',
        'Established a shared UI component library adopted across four product squads.',
      ],
    },
    {
      period: '2022 — 2024',
      org: 'Latticework Studio',
      role: 'Full-Stack Product Engineer',
      summary:
        'Built collaborative web applications and design systems for early-stage SaaS products.',
      bullets: [
        'Delivered end-to-end billing, permissions, and real-time collaborative editing workflows.',
        'Introduced automated end-to-end testing that reduced production regressions by 60%.',
      ],
    },
    {
      period: '2020 — 2022',
      org: 'Open Source & Freelance',
      role: 'Software Developer',
      summary:
        'Partnered with startups and open-source maintainers on web tooling, CLIs, and technical audits.',
      bullets: [
        'Shipped 10+ production web launches with emphasis on Core Web Vitals and SEO.',
        'Maintained open-source utilities for static site optimization and accessibility linting.',
      ],
    },
  ],

  principles: [
    {
      num: '01',
      title: 'Performance as a feature',
      description:
        'Fast load times and snappy interactions shape trust long before a user reads a line of copy.',
    },
    {
      num: '02',
      title: 'Accessible by default',
      description:
        'Semantic markup, keyboard navigation, and legible contrast belong in the foundation, not an audit checklist.',
    },
    {
      num: '03',
      title: 'Boring, reliable foundations',
      description:
        'Simple abstractions and strong tests let teams iterate quickly without accumulating brittle complexity.',
    },
  ],
};
