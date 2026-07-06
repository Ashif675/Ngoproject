import { Phone, Mail, Clock, MessageCircle, MapPin, Send } from 'lucide-react';
import './Contact.css';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210', color: '#2E7D32' },
  { icon: Mail, label: 'Email', value: 'info@supportngo.org', href: 'mailto:info@supportngo.org', color: '#1565C0' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210', href: 'https://wa.me/919876543210', color: '#25D366' },
  { icon: Clock, label: 'Office Hours', value: 'Mon–Sat: 9 AM – 6 PM', href: null, color: '#E65100' },
];

export default function Contact() {
  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">💬 Get in Touch</div>
          <h2 className="section-title">We'd Love to Hear from You</h2>
          <p className="section-subtitle">
            Whether you want to donate, volunteer, partner with us or just learn more —
            our team is here to help you make a difference.
          </p>
        </div>

        <div className="contact-layout">
          {/* Info */}
          <div className="contact-info reveal-left">
            <div className="contact-info-cards">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <div key={i} className="contact-info-card">
                    <div className="contact-info-icon" style={{ background: `${info.color}18`, color: info.color }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="contact-info-label">{info.label}</div>
                      {info.href ? (
                        <a href={info.href} className="contact-info-value link">{info.value}</a>
                      ) : (
                        <div className="contact-info-value">{info.value}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map */}
            <div className="contact-map">
              <div className="map-placeholder">
                <div className="map-content">
                  <MapPin size={36} />
                  <h4>SUPPORT NGO Head Office</h4>
                  <p>Plot No. 42, Sahid Nagar,<br />Bhubaneswar – 751 007<br />Odisha, India</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap reveal-right">
            <div className="contact-form-card">
              <h3>Send Us a Message</h3>
              <form className="contact-form" onSubmit={e => e.preventDefault()}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input id="contact-name" type="text" placeholder="Your full name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email *</label>
                    <input id="contact-email" type="email" placeholder="your@email.com" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone</label>
                    <input id="contact-phone" type="tel" placeholder="+91 98765 43210" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <select id="contact-subject">
                      <option value="">Select a topic</option>
                      <option>General Enquiry</option>
                      <option>Donation</option>
                      <option>Volunteering</option>
                      <option>Partnership</option>
                      <option>Media / Press</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    placeholder="Tell us how we can help you..."
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg contact-submit" id="contact-submit">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
