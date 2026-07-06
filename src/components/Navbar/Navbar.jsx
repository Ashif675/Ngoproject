import { useState, useEffect } from 'react';
import {
  Menu, X, Search, Globe, ChevronDown, Heart
} from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Projects', href: '#projects' },
  { label: 'Impact', href: '#impact' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'News', href: '#news' },
  { label: 'Reports', href: '#transparency' },
  { label: 'Volunteer', href: '#volunteer' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner container">
          {/* Logo */}
          <a className="nav-logo" href="#home" onClick={() => handleNavClick('#home')}>
            <div className="logo-icon">
              <Heart size={18} fill="white" />
            </div>
            <div className="logo-text">
              <span className="logo-name">SUPPORT</span>
              <span className="logo-tagline">NGO</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="nav-links">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav-link ${activeLink === link.href ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="nav-actions">
            <button className="nav-icon-btn" aria-label="Search" id="nav-search-btn">
              <Search size={18} />
            </button>
            <button className="nav-icon-btn lang-btn" id="nav-lang-btn">
              <Globe size={16} />
              <span>EN</span>
              <ChevronDown size={12} />
            </button>
            <a
              href="#donate"
              className="btn btn-primary btn-sm nav-donate"
              id="nav-donate-btn"
              onClick={(e) => { e.preventDefault(); handleNavClick('#donate'); }}
            >
              <Heart size={14} fill="white" />
              Donate Now
            </a>
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              id="hamburger-btn"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`mobile-nav-link ${activeLink === link.href ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-cta">
          <a
            href="#donate"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={(e) => { e.preventDefault(); handleNavClick('#donate'); }}
          >
            <Heart size={16} fill="white" />
            Donate Now
          </a>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
