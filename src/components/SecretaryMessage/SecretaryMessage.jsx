import { Quote } from 'lucide-react';
import secretaryImg from '../../assets/secretary.png';
import './SecretaryMessage.css';

export default function SecretaryMessage() {
  return (
    <section id="secretary" className="secretary section-padding">
      <div className="container">
        <div className="secretary-layout reveal">
          {/* Portrait */}
          <div className="secretary-portrait-wrap">
            <div className="secretary-img-bg" />
            <div className="secretary-img-container">
              <img src={secretaryImg} alt="Secretary, SUPPORT NGO" />
            </div>
            <div className="secretary-title-card">
              <span className="sec-name">Dr. Ramakrishna Panda</span>
              <span className="sec-role">Secretary & Founder, SUPPORT NGO</span>
              <span className="sec-exp">22+ Years in Rural Development</span>
            </div>
          </div>

          {/* Message */}
          <div className="secretary-message">
            <div className="section-label">
              <Quote size={12} />
              From the Secretary's Desk
            </div>

            <h2 className="section-title">
              A Word from Our<br />
              <span className="gradient-text">Founder</span>
            </h2>

            <div className="quote-card">
              <Quote size={42} className="quote-bg-icon" />
              <blockquote className="secretary-quote">
                "When we started SUPPORT in 2000, we had a simple belief: every child deserves an
                education, every woman deserves dignity, and every family deserves a chance.
                <br /><br />
                Twenty-five years later, the faces of the 25,000+ lives we've touched remind us why
                we do this every day. We are not just an organization — we are a movement. And you,
                our supporters and volunteers, are the heartbeat of that movement.
                <br /><br />
                Together, we are not just changing lives — we are changing the future."
              </blockquote>
              <div className="quote-signature">
                <div className="sig-avatar">RP</div>
                <div>
                  <div className="sig-name">Dr. Ramakrishna Panda</div>
                  <div className="sig-role">Secretary, SUPPORT NGO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
