import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { HeroSlider } from './components/sections/HeroSlider';
import { TrustStrip } from './components/sections/TrustStrip';
import { Introduction } from './components/sections/Introduction';
import { Services } from './components/sections/Services';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { HowItWorks } from './components/sections/HowItWorks';
import { WorkGallery } from './components/sections/WorkGallery';
import { Reviews } from './components/sections/Reviews';
import { About } from './components/sections/About';
import { AreasCovered } from './components/sections/AreasCovered';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { ScrollToTop } from './components/common/ScrollToTop';
import { ProjectsPage } from './pages/ProjectsPage';
import { scrollToSection } from './utils/scroll';

export const App: React.FC = () => {
  const [route, setRoute] = useState<'home' | 'projects'>(() =>
    window.location.hash === '#/projects' ? 'projects' : 'home'
  );

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    const startRaf = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(raf);
    };

    const stopRaf = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibility = () => {
      if (document.hidden) stopRaf();
      else startRaf();
    };

    if (!document.hidden) startRaf();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopRaf();
      document.removeEventListener('visibilitychange', onVisibility);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/projects') {
        setRoute('projects');
      } else {
        setRoute('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (nextRoute: 'home' | 'projects', sectionHref?: string) => {
    if (nextRoute === 'projects') {
      window.location.hash = '#/projects';
      setRoute('projects');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (route !== 'home') {
      window.history.pushState(null, '', sectionHref || '#top');
      setRoute('home');
      if (sectionHref) {
        setTimeout(() => scrollToSection(sectionHref), 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (sectionHref) {
      scrollToSection(sectionHref);
    }
  };

  return (
    <div id="top" className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      <main id="main-content">
        {route === 'projects' ? (
          <ProjectsPage onBackHome={() => handleNavigate('home')} />
        ) : (
          <>
            <HeroSlider />
            <TrustStrip />
            <Introduction />
            <Services />
            <WhyChooseUs />
            <HowItWorks />
            <WorkGallery />
            <Reviews />
            <About />
            <AreasCovered />
            <ContactSection />
          </>
        )}
      </main>

      <Footer />
      <ScrollToTop />
      <MobileBottomBar />
    </div>
  );
};

export default App;
