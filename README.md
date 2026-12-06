# Personal Portfolio — `ascael02`

A responsive, accessible personal portfolio built with **React 19** and **Vite**.

## Structure

- `index.html` — Vite entry HTML with metadata and anti-flash theme initializer
- `src/App.jsx` — Root application shell and scroll-reveal / modal orchestration
- `src/data/portfolioData.js` — Centralized profile, projects, capabilities, experience, and principles
- `src/hooks/` — `useTheme.js` (persisted light/dark theme) & `useActiveSection.js` (scroll spy)
- `src/components/` — Modular UI sections (`Header`, `Hero`, `ProjectsSection`, `ProjectModal`, `ProjectArt`, `CapabilitiesSection`, `ExperienceSection`, `AboutSection`, `ContactSection`, `Footer`, `Toast`)
- `src/index.css` — Design tokens, responsive grids, and light/dark theme styling

## Customize

Edit `src/data/portfolioData.js` to update your profile, bio, email, social links, projects, capabilities, and experience.

## Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production bundle in dist/
npm run preview  # Preview production build locally
```
