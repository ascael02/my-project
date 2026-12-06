import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => PORTFOLIO_DATA.navLinks.map((link) => link.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const lastTriggerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleOpenProject = useCallback((project, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        handle={PORTFOLIO_DATA.profile.handle}
        navLinks={PORTFOLIO_DATA.navLinks}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main">
        <Hero profile={PORTFOLIO_DATA.profile} />

        <ProjectsSection
          projects={PORTFOLIO_DATA.projects}
          filters={PORTFOLIO_DATA.projectFilters}
          onSelectProject={handleOpenProject}
        />

        <CapabilitiesSection capabilities={PORTFOLIO_DATA.capabilities} />

        <ExperienceSection experience={PORTFOLIO_DATA.experience} />

        <AboutSection principles={PORTFOLIO_DATA.principles} />

        <ContactSection profile={PORTFOLIO_DATA.profile} onToast={showToast} />
      </main>

      <Footer profile={PORTFOLIO_DATA.profile} />

      <ProjectModal project={selectedProject} onClose={handleCloseProject} />

      <Toast message={toastMessage} />
    </>
  );
}
