import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { NAV_ITEMS, type NavItem } from '../../data/navigation';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { scrollToSection } from '../../utils/scroll';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { TopBar } from './TopBar';
import { MobileMenu } from './MobileMenu';
import './Navbar.css';

interface NavbarProps {
  currentRoute: 'home' | 'projects';
  onNavigate: (route: 'home' | 'projects', sectionHref?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 24;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    if (item.route === 'projects') {
      onNavigate('projects');
    } else {
      onNavigate('home', item.href);
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <TopBar />
        <div className="navbar">
          <Container className="navbar__inner">
            <a
              href="#top"
              className="navbar__brand"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="navbar__wordmark">{BUSINESS_INFO.shortName}</span>
              <span className="navbar__subtitle">{BUSINESS_INFO.subtitle}</span>
            </a>

            <nav className="navbar__nav" aria-label="Main navigation">
              <ul className="navbar__list">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.route === 'projects' && currentRoute === 'projects';
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className={`navbar__link nav-link-underline ${isActive ? 'is-active' : ''}`}
                        onClick={(e) => handleNavClick(e, item)}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="navbar__actions">
              <Button
                variant="primary"
                size="sm"
                href="#contact"
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="navbar__cta"
              >
                Get a Quote
              </Button>

              <button
                type="button"
                className="navbar__menu-btn"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
              >
                <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </Container>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={onNavigate} />
    </>
  );
};
