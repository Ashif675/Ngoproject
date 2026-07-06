import { ArrowRight, CheckCircle, Clock, MapPin, Award } from 'lucide-react';
import volunteerBg from '../../assets/volunteer_bg.png';
import './Volunteer.css';

const benefits = [
  { icon: '🌱', title: 'Make Real Impact', desc: 'Work directly with rural communities and see your contribution changing lives.' },
  { icon: '🎓', title: 'Learn & Grow', desc: 'Gain hands-on experience in development work, leadership and community engagement.' },
  { icon: '🤝', title: 'Build Connections', desc: 'Join a network of passionate change-makers across India and around the world.' },
  { icon: '🏆', title: 'Recognition', desc: 'Receive certificates, references and recognition for your valuable contribution.' },
];

export default function Volunteer() {
  return (
    <section id="volunteer" className="volunteer section-padding">
      {/* Background image with dark overlay */}
      <div className="vol-bg">
        <img src={volunteerBg} alt="Volunteers working in community" />
        <div className="vol-overlay" />
      </div>

      <div className="container vol-container">
        <div className="vol-header reveal">
          <div className="section-label" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>
            🤝 Join the Movement
          </div>
          <h2 className="section-title" style={{ color: 'white' }}>
            Be the Change<br />
            <span style={{ color: '#A5D6A7' }}>You Wish to See</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '560px' }}>
            Join thousands of volunteers who are dedicating their time, skills and passion
            to build a better India. Every hour you give transforms lives.
          </p>
        </div>

        <div className="vol-grid">
          {/* Benefits */}
          <div className="vol-benefits reveal-left">
            {benefits.map((b, i) => (
              <div key={i} className="vol-benefit">
                <div className="vol-benefit-icon">{b.icon}</div>
                <div>
                  <h4 className="vol-benefit-title">{b.title}</h4>
                  <p className="vol-benefit-desc">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Card */}
          <div className="vol-cta-card reveal-right">
            <div className="vol-cta-header">
              <h3>Become a Volunteer</h3>
              <p>Fill your details and our team will contact you within 48 hours.</p>
            </div>

            <form className="vol-form" onSubmit={e => e.preventDefault()}>
              <div className="vol-form-row">
                <div className="vol-form-group">
                  <label htmlFor="vol-name">Full Name</label>
                  <input id="vol-name" type="text" placeholder="Your full name" />
                </div>
                <div className="vol-form-group">
                  <label htmlFor="vol-phone">Phone</label>
                  <input id="vol-phone" type="tel" placeholder="+91 98765 43210" />
                </div>
              </div>
              <div className="vol-form-group">
                <label htmlFor="vol-email">Email Address</label>
                <input id="vol-email" type="email" placeholder="your@email.com" />
              </div>
              <div className="vol-form-group">
                <label htmlFor="vol-skill">Your Skills / Expertise</label>
                <select id="vol-skill">
                  <option value="">Select your area</option>
                  <option>Teaching / Education</option>
                  <option>Healthcare / Medical</option>
                  <option>Technology / IT</option>
                  <option>Agriculture</option>
                  <option>Social Work</option>
                  <option>Photography / Media</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="vol-form-group">
                <label htmlFor="vol-message">Why do you want to volunteer?</label>
                <textarea id="vol-message" placeholder="Tell us about your motivation..." rows="3" />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" id="vol-submit-btn" style={{ width: '100%', justifyContent: 'center' }}>
                Submit Application <ArrowRight size={16} />
              </button>
            </form>

            <div className="vol-info-chips">
              <span><Clock size={13} /> Flexible hours</span>
              <span><MapPin size={13} /> Remote & on-site</span>
              <span><Award size={13} /> Certificate awarded</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
