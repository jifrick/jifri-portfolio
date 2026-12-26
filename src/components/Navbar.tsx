import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScroll } from '../hooks/useScroll';
import { NAV_ITEMS } from '../data/navigation';
import { MobileMenu } from './MobileMenu';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const isScrolled = useScroll(12);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleOpenMenu = React.useCallback(() => {
    setMobileMenuOpen(true);
  }, []);

  const handleCloseMenu = React.useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  if (location.pathname === '/') {
    return (
      <nav className="studio-nav" aria-label="Portfolio navigation">
        <Link to="/" aria-label="Jifri C.K. Home" className="studio-mark"><img src="/assets/jifri-signature.webp" width="2048" height="682" alt="Jifri C.K." /></Link>
        <div className="studio-links">
          <Link to="/work">Work</Link>
          <Link to="/about">About</Link>
          <Link to="/creative">Creative</Link>
        </div>
        <Link to="/contact" className="studio-cta">Let’s talk <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11"/></svg></Link>
      </nav>
    );
  }

  return (
    <>
      <nav id="navbar" className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="logo" aria-label="Jifri C.K. Home">
            <img src="/assets/jifri-signature.webp" width="2048" height="682" alt="Jifri C.K." />
          </Link>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={location.pathname === item.path ? 'active' : ''}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            className="menu-btn"
            onClick={handleOpenMenu}
            aria-label="Open mobile navigation menu"
          >
            MENU
          </button>
        </div>
      </nav>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={handleCloseMenu}
      />
    </>
  );
};
