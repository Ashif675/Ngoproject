import './Partners.css';

const partners = [
  { name: 'UNICEF', emoji: '🇺🇳', type: 'International' },
  { name: 'Ministry of Rural Dev', emoji: '🏛️', type: 'Government' },
  { name: 'NABARD', emoji: '🌾', type: 'Government' },
  { name: 'Tata Trusts', emoji: '🏭', type: 'CSR' },
  { name: 'UNDP India', emoji: '🌍', type: 'International' },
  { name: 'Infosys Foundation', emoji: '💻', type: 'CSR' },
  { name: 'Govt of Odisha', emoji: '🏛️', type: 'Government' },
  { name: 'CRY India', emoji: '❤️', type: 'NGO' },
  { name: 'Bill & Melinda Gates', emoji: '💊', type: 'International' },
  { name: 'HDFC Foundation', emoji: '🏦', type: 'CSR' },
  { name: 'ActionAid', emoji: '🤝', type: 'International' },
  { name: 'Plan India', emoji: '📋', type: 'NGO' },
];

const partnerTypes = ['All', 'Government', 'CSR', 'NGO', 'International'];
const typeColors = {
  Government: '#1565C0',
  CSR: '#2E7D32',
  NGO: '#AD1457',
  International: '#E65100',
};

export default function Partners() {
  const doubled = [...partners, ...partners];

  return (
    <section id="partners" className="partners section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">🤝 Our Network</div>
          <h2 className="section-title">Partners in Progress</h2>
          <p className="section-subtitle">
            Collaborating with government agencies, corporate partners, and international
            organizations to amplify our impact.
          </p>
        </div>

        <div className="partner-categories reveal">
          {partnerTypes.map(type => (
            <span key={type} className="partner-type-chip">{type}</span>
          ))}
        </div>

        {/* Marquee */}
        <div className="marquee-container">
          <div className="marquee-fade-left" />
          <div className="marquee-fade-right" />
          <div className="marquee-track">
            {doubled.map((partner, i) => (
              <div key={i} className="partner-card">
                <div className="partner-emoji">{partner.emoji}</div>
                <div className="partner-name">{partner.name}</div>
                <div
                  className="partner-type"
                  style={{ color: typeColors[partner.type] || '#666' }}
                >
                  {partner.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
