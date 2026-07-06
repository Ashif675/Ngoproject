import { ArrowRight } from 'lucide-react';
import './Programs.css';

const programs = [
  {
    emoji: '📚',
    gradient: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)',
    iconColor: '#1565C0',
    title: 'Education',
    desc: 'Quality schooling, scholarships, digital literacy and skill development programs for children.',
  },
  {
    emoji: '🏥',
    gradient: 'linear-gradient(135deg, #FCE4EC, #F8BBD0)',
    iconColor: '#AD1457',
    title: 'Healthcare',
    desc: 'Free health camps, mobile clinics, maternal care and preventive medicine for villages.',
  },
  {
    emoji: '👩‍💼',
    gradient: 'linear-gradient(135deg, #F3E5F5, #E1BEE7)',
    iconColor: '#6A1B9A',
    title: 'Women Empowerment',
    desc: 'Skill training, SHG formation, legal awareness and leadership programs for women.',
  },
  {
    emoji: '💼',
    gradient: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
    iconColor: '#2E7D32',
    title: 'Livelihood',
    desc: 'Vocational training, micro-enterprise support and market linkages for rural families.',
  },
  {
    emoji: '🌾',
    gradient: 'linear-gradient(135deg, #FFFDE7, #FFF9C4)',
    iconColor: '#F57F17',
    title: 'Agriculture',
    desc: 'Modern farming techniques, organic certification and farmer cooperatives for income growth.',
  },
  {
    emoji: '🌳',
    gradient: 'linear-gradient(135deg, #E0F2F1, #B2DFDB)',
    iconColor: '#00695C',
    title: 'Environment',
    desc: 'Tree plantation, watershed management and eco-education to protect natural resources.',
  },
  {
    emoji: '👶',
    gradient: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
    iconColor: '#E65100',
    title: 'Child Welfare',
    desc: 'Nutrition programs, child rights protection, early childhood care and development.',
  },
  {
    emoji: '🚰',
    gradient: 'linear-gradient(135deg, #E1F5FE, #B3E5FC)',
    iconColor: '#0277BD',
    title: 'Water & Sanitation',
    desc: 'Clean water access, sanitation facilities and hygiene education for rural communities.',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="programs section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">
            ✨ What We Do
          </div>
          <h2 className="section-title">Our Core Programs</h2>
          <p className="section-subtitle">
            Eight pillars of transformation, each designed to address a fundamental need
            and create lasting change in rural communities.
          </p>
        </div>

        <div className="programs-grid">
          {programs.map((prog, i) => (
            <div
              key={i}
              className={`program-card reveal delay-${Math.min((i % 4 + 1) * 100, 400)}`}
              id={`program-${prog.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="program-icon-wrap" style={{ background: prog.gradient }}>
                <span className="program-emoji">{prog.emoji}</span>
              </div>
              <div className="program-body">
                <h3 className="program-title">{prog.title}</h3>
                <p className="program-desc">{prog.desc}</p>
                <a href="#contact" className="program-link"
                  onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                  Learn More
                  <ArrowRight size={14} />
                </a>
              </div>
              <div className="program-hover-accent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
