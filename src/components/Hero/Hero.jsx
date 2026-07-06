import { ArrowRight, Heart, Users, ChevronDown } from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import heroBg from '../../assets/hero_bg.png';
import './Hero.css';

const stats = [
  { value: 25, suffix: '+', label: 'Years', subLabel: 'of Service' },
  { value: 18, suffix: '+', label: 'Districts', subLabel: 'Covered' },
  { value: 500, suffix: '+', label: 'Villages', subLabel: 'Reached' },
  { value: 25000, suffix: '+', label: 'Lives', subLabel: 'Impacted' },
];

function StatItem({ value, suffix, label, subLabel }) {
  const [count, ref] = useCountUp(value, 2200);
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">
        <span className="count-up">{count.toLocaleString('en-IN')}</span>
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-sublabel">{subLabel}</div>
    </div>
  );
}

export default function Hero() {
  const handleScrollDown = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      {/* Background */}
      <div className="hero-bg">
        <img src={heroBg} alt="Rural communities empowered by SUPPORT NGO" />
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="hero-content container">
        <div className="hero-badge hero-animate-1">
          <Heart size={12} fill="currentColor" />
          Transforming Lives Since 2000
        </div>

        <h1 className="hero-title hero-animate-2">
          Empowering Rural Communities<br />
          Through{' '}
          <span className="hero-highlight">Sustainable<br />Development</span>
        </h1>

        <p className="hero-subtitle hero-animate-3">
          Helping children, women and rural families through education, healthcare,
          livelihood, agriculture and community development across 18+ districts.
        </p>

        <div className="hero-actions hero-animate-4">
          <a
            href="#donate"
            className="btn btn-primary btn-lg"
            id="hero-donate-btn"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#donate')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Heart size={18} fill="white" />
            Donate Now
          </a>
          <a
            href="#volunteer"
            className="btn btn-secondary btn-lg"
            id="hero-volunteer-btn"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#volunteer')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Users size={18} />
            Become a Volunteer
          </a>
        </div>

        {/* Scroll indicator */}
        <button className="scroll-indicator hero-animate-5" onClick={handleScrollDown} aria-label="Scroll down">
          <ChevronDown size={22} />
        </button>
      </div>

      {/* Stats Bar */}
      <div className="hero-stats hero-animate-5">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <StatItem key={i} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
