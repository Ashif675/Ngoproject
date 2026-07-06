import { Heart, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Programs', href: '#programs' },
  { label: 'Projects', href: '#projects' },
  { label: 'Impact', href: '#impact' },
  { label: 'Success Stories', href: '#stories' },
  { label: 'Photo Gallery', href: '#gallery' },
];

const involvedLinks = [
  { label: 'Donate Now', href: '#donate' },
  { label: 'Become a Volunteer', href: '#volunteer' },
  { label: 'Annual Reports', href: '#transparency' },
  { label: 'News & Events', href: '#news' },
  { label: 'Contact Us', href: '#contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Policy', href: '#' },
  { label: 'FCRA Compliance', href: '#' },
];

const socials = [
  { emoji: 'f', href: '#', label: 'Facebook', color: '#1877F2', char: '𝗳' },
  { emoji: '𝕏', href: '#', label: 'Twitter / X', color: '#000000' },
  { emoji: '📷', href: '#', label: 'Instagram', color: '#E1306C' },
  { emoji: '▶', href: '#', label: 'YouTube', color: '#FF0000' },
  { emoji: 'in', href: '#', label: 'LinkedIn', color: '#0A66C2' },
];

const scrollTo = (href) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      {/* Top CTA */}
      <div className="footer-top-cta">
        <div className="container footer-cta-inner">
          <div className="footer-cta-text">
            <h3>Ready to Make a Difference?</h3>
            <p>Join 10,000+ donors who are transforming rural India.</p>
          </div>
          <div className="footer-cta-actions">
            <a href="#donate" className="btn btn-white" onClick={e => { e.preventDefault(); scrollTo('#donate'); }}>
              <Heart size={16} fill="currentColor" style={{ color: '#2E7D32' }} />
              Donate Now
            </a>
            <a href="#volunteer" className="btn btn-secondary" onClick={e => { e.preventDefault(); scrollTo('#volunteer'); }}>
              Become a Volunteer <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon">
                  <Heart size={18} fill="white" />
                </div>
                <div>
                  <span className="footer-logo-name">SUPPORT</span>
                  <span className="footer-logo-tag">NGO</span>
                </div>
              </div>
              <p className="footer-desc">
                Empowering rural communities through sustainable development, education,
                healthcare and livelihood programs since 2000.
              </p>

              <div className="footer-contact-mini">
                <a href="tel:+919876543210" className="footer-contact-item">
                  <Phone size={14} /> +91 98765 43210
                </a>
                <a href="mailto:info@supportngo.org" className="footer-contact-item">
                  <Mail size={14} /> info@supportngo.org
                </a>
                <div className="footer-contact-item">
                  <MapPin size={14} /> Bhubaneswar, Odisha
                </div>
              </div>

              {/* Socials */}
              <div className="footer-socials">
                {socials.map(social => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="footer-social-btn"
                    aria-label={social.label}
                    style={{ '--social-color': social.color }}
                  >
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, fontFamily: 'sans-serif' }}>{social.emoji}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-col-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="footer-link"
                      onClick={e => { e.preventDefault(); scrollTo(link.href); }}
                    >
                      <ArrowRight size={12} />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get Involved */}
            <div className="footer-col">
              <h4 className="footer-col-title">Get Involved</h4>
              <ul className="footer-links">
                {involvedLinks.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="footer-link"
                      onClick={e => { e.preventDefault(); scrollTo(link.href); }}
                    >
                      <ArrowRight size={12} />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="footer-col">
              <h4 className="footer-col-title">Newsletter</h4>
              <p className="footer-newsletter-desc">
                Get monthly updates on our impact, stories, and upcoming events.
              </p>
              <div className="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="Your email address"
                  id="footer-newsletter-email"
                />
                <button className="footer-newsletter-btn" id="footer-newsletter-btn">
                  <ArrowRight size={16} />
                </button>
              </div>
              <div className="footer-badges">
                <div className="footer-badge">🏛️ FCRA Registered</div>
                <div className="footer-badge">📋 80G Certified</div>
                <div className="footer-badge">✅ NGO Darpan</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-copyright">
            <Heart size={13} fill="currentColor" style={{ color: '#A5D6A7' }} />
            © {new Date().getFullYear()} SUPPORT NGO. All rights reserved. Made with love for rural India.
          </div>
          <div className="footer-legal">
            {legalLinks.map(link => (
              <a key={link.label} href={link.href} className="footer-legal-link"
                onClick={e => e.preventDefault()}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
