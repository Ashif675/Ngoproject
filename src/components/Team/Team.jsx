import { Mail, ExternalLink } from 'lucide-react';
import team1 from '../../assets/team1.png';
import team2 from '../../assets/team2.png';
import './Team.css';

const team = [
  {
    name: 'Dr. Ramakrishna Panda',
    designation: 'Executive Director',
    experience: '22 years',
    speciality: 'Rural Development & Policy',
    img: team1,
    social: { linkedin: '#', twitter: '#', email: '#' },
  },
  {
    name: 'Smt. Priya Mahapatra',
    designation: 'Program Director',
    experience: '18 years',
    speciality: 'Women Empowerment',
    img: team2,
    social: { linkedin: '#', twitter: '#', email: '#' },
  },
  {
    name: 'Shri Suresh Biswal',
    designation: 'Field Operations Head',
    experience: '15 years',
    speciality: 'Community Mobilization',
    img: null,
    emoji: '👨‍💼',
    social: { linkedin: '#', twitter: '#', email: '#' },
  },
  {
    name: 'Dr. Anita Sahoo',
    designation: 'Health Program Lead',
    experience: '12 years',
    speciality: 'Public Health',
    img: null,
    emoji: '👩‍⚕️',
    social: { linkedin: '#', twitter: '#', email: '#' },
  },
];

export default function Team() {
  return (
    <section id="team" className="team section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">👥 The People</div>
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            Passionate professionals dedicated to creating lasting change in rural communities.
          </p>
        </div>

        <div className="team-grid">
          {team.map((member, i) => (
            <div
              key={i}
              className={`team-card reveal delay-${(i + 1) * 100}`}
              id={`team-${i + 1}`}
            >
              <div className="team-photo">
                {member.img ? (
                  <img src={member.img} alt={member.name} />
                ) : (
                  <div className="team-emoji-placeholder">
                    <span>{member.emoji}</span>
                  </div>
                )}
                <div className="team-social">
                  <a href={member.social.linkedin} className="social-btn" aria-label="LinkedIn">
                    <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>in</span>
                  </a>
                  <a href={member.social.twitter} className="social-btn" aria-label="Twitter">
                    <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>𝕏</span>
                  </a>
                  <a href={member.social.email} className="social-btn" aria-label="Email">
                    <Mail size={14} />
                  </a>
                </div>
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <div className="team-designation">{member.designation}</div>
                <div className="team-chips">
                  <span className="team-exp-chip">
                    ⏱ {member.experience}
                  </span>
                  <span className="team-spec-chip">
                    {member.speciality}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
