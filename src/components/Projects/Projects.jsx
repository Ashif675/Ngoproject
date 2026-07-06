import { useState, useEffect, useRef } from 'react';
import { MapPin, Calendar, Users, ArrowRight, Heart } from 'lucide-react';
import project1Img from '../../assets/project1.png';
import './Projects.css';

const projects = [
  {
    id: 1,
    img: project1Img,
    category: 'Water & Sanitation',
    title: 'Clean Water for 50 Villages',
    location: 'Rayagada District, Odisha',
    raised: 875000,
    goal: 1200000,
    daysLeft: 42,
    beneficiaries: 8500,
    desc: 'Providing clean drinking water access to 50 remote villages through bore wells and piped water systems.',
  },
  {
    id: 2,
    img: null,
    category: 'Education',
    emoji: '📚',
    emojiColor: 'linear-gradient(135deg, #E3F2FD, #90CAF9)',
    title: 'Digital Learning Centers',
    location: 'Koraput District, Odisha',
    raised: 420000,
    goal: 600000,
    daysLeft: 28,
    beneficiaries: 2400,
    desc: 'Setting up 15 digital learning centers equipped with computers, internet and e-learning resources.',
  },
  {
    id: 3,
    img: null,
    category: 'Women Empowerment',
    emoji: '👩‍💼',
    emojiColor: 'linear-gradient(135deg, #F3E5F5, #CE93D8)',
    title: 'Women Skill Development Hub',
    location: 'Kalahandi District, Odisha',
    raised: 310000,
    goal: 500000,
    daysLeft: 65,
    beneficiaries: 1200,
    desc: 'Training 1,200 women in tailoring, handicrafts, food processing and digital literacy for sustainable income.',
  },
];

function formatINR(amount) {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
}

function ProgressBar({ raised, goal }) {
  const pct = Math.min((raised / goal) * 100, 100);
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth(pct), 200);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [pct]);

  return (
    <div className="progress-bar-wrap" ref={ref}>
      <div className="progress-bar-fill" style={{ width: `${width}%` }} />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">🎯 Active Projects</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Join us in funding these impactful projects that are transforming communities right now.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((proj, i) => (
            <article
              key={proj.id}
              className={`project-card reveal delay-${(i + 1) * 200}`}
              id={`project-${proj.id}`}
            >
              <div className="project-image">
                {proj.img ? (
                  <img src={proj.img} alt={proj.title} />
                ) : (
                  <div className="project-img-placeholder" style={{ background: proj.emojiColor }}>
                    <span>{proj.emoji}</span>
                  </div>
                )}
                <div className="project-category">{proj.category}</div>
                <div className="project-days">
                  <Calendar size={12} />
                  {proj.daysLeft} days left
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{proj.title}</h3>
                <div className="project-location">
                  <MapPin size={13} />
                  {proj.location}
                </div>
                <p className="project-desc">{proj.desc}</p>

                <div className="project-stats">
                  <div className="project-stat">
                    <span className="pstat-value">{formatINR(proj.raised)}</span>
                    <span className="pstat-label">Raised</span>
                  </div>
                  <div className="project-stat text-right">
                    <span className="pstat-value">{formatINR(proj.goal)}</span>
                    <span className="pstat-label">Goal</span>
                  </div>
                </div>

                <ProgressBar raised={proj.raised} goal={proj.goal} />

                <div className="project-meta">
                  <div className="project-beneficiaries">
                    <Users size={13} />
                    {proj.beneficiaries.toLocaleString('en-IN')} beneficiaries
                  </div>
                  <div className="project-pct">
                    {Math.round((proj.raised / proj.goal) * 100)}% funded
                  </div>
                </div>

                <div className="project-actions">
                  <a href="#donate" className="btn btn-primary btn-sm"
                    onClick={(e) => { e.preventDefault(); document.querySelector('#donate')?.scrollIntoView({ behavior: 'smooth' }); }}>
                    <Heart size={13} fill="white" /> Donate
                  </a>
                  <button className="btn btn-outline btn-sm">
                    View Details <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center" style={{ marginTop: '3rem' }}>
          <button className="btn btn-outline btn-lg">
            View All Projects <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
