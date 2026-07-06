import { Eye, Target, Star, ArrowRight, CheckCircle } from 'lucide-react';
import missionImg from '../../assets/mission.png';
import './Mission.css';

const values = [
  { icon: '🤝', title: 'Integrity', desc: 'Transparent operations and accountability in all our actions' },
  { icon: '💚', title: 'Compassion', desc: 'Empathy-driven approach to community service' },
  { icon: '🌱', title: 'Sustainability', desc: 'Long-term solutions rooted in ecological balance' },
  { icon: '⚡', title: 'Empowerment', desc: 'Building local capacity for self-reliance' },
];

export default function Mission() {
  return (
    <section id="about" className="mission section-padding">
      <div className="container">
        <div className="mission-grid">
          {/* Image */}
          <div className="mission-image-wrap reveal-left">
            <div className="mission-img-container">
              <img src={missionImg} alt="SUPPORT NGO community work" />
              <div className="mission-img-badge">
                <span className="badge-number">25+</span>
                <span className="badge-text">Years of Impact</span>
              </div>
            </div>
            <div className="mission-img-card">
              <CheckCircle size={20} className="check-icon" />
              <p>Trusted by <strong>50,000+</strong> beneficiaries across rural India</p>
            </div>
          </div>

          {/* Content */}
          <div className="mission-content reveal-right">
            <div className="section-label">
              <Star size={12} fill="currentColor" />
              Who We Are
            </div>

            <h2 className="section-title">
              Building a <span className="gradient-text">Better Tomorrow</span><br />
              for Every Community
            </h2>

            <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
              SUPPORT NGO has been at the forefront of rural development for over 25 years,
              working tirelessly to uplift communities through education, healthcare, livelihood
              programs and sustainable agriculture.
            </p>

            {/* Vision & Mission */}
            <div className="vision-mission-cards">
              <div className="vm-card">
                <div className="vm-icon">
                  <Eye size={22} />
                </div>
                <div>
                  <h4>Our Vision</h4>
                  <p>A self-reliant, equitable society where every individual lives with dignity and opportunity.</p>
                </div>
              </div>
              <div className="vm-card">
                <div className="vm-icon">
                  <Target size={22} />
                </div>
                <div>
                  <h4>Our Mission</h4>
                  <p>To empower rural communities through sustainable, participatory development programs.</p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="values-grid">
              {values.map((val, i) => (
                <div key={i} className="value-chip">
                  <span className="value-icon">{val.icon}</span>
                  <div>
                    <span className="value-title">{val.title}</span>
                    <span className="value-desc">{val.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <a href="#programs" className="btn btn-primary" id="mission-readmore-btn"
              onClick={(e) => { e.preventDefault(); document.querySelector('#programs')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Explore Our Programs
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
