import { useCountUp } from '../../hooks/useCountUp';
import './Impact.css';

const impacts = [
  { value: 45000, suffix: '+', label: 'Children Educated', emoji: '📚', desc: 'Access to quality education' },
  { value: 320, suffix: '+', label: 'Health Camps', emoji: '🏥', desc: 'Free medical services provided' },
  { value: 12000, suffix: '+', label: 'Women Empowered', emoji: '👩‍💼', desc: 'Trained in various skills' },
  { value: 8500, suffix: '+', label: 'Farmers Supported', emoji: '🌾', desc: 'Modern farming adopted' },
  { value: 250000, suffix: '+', label: 'Trees Planted', emoji: '🌳', desc: 'Green cover restored' },
  { value: 3200, suffix: '+', label: 'Scholarships', emoji: '🎓', desc: 'Merit-based awards given' },
];

function ImpactCounter({ value, suffix, label, emoji, desc }) {
  const [count, ref] = useCountUp(value, 2500);
  return (
    <div className="impact-item" ref={ref}>
      <div className="impact-emoji">{emoji}</div>
      <div className="impact-number">
        <span className="count-up">{count.toLocaleString('en-IN')}</span>
        <span className="impact-suffix">{suffix}</span>
      </div>
      <h3 className="impact-label">{label}</h3>
      <p className="impact-desc">{desc}</p>
    </div>
  );
}

export default function Impact() {
  return (
    <section id="impact" className="impact section-padding">
      {/* Background Pattern */}
      <div className="impact-bg" />

      <div className="container">
        <div className="text-center reveal">
          <div className="section-label" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>
            📊 Our Numbers
          </div>
          <h2 className="section-title" style={{ color: 'white' }}>
            The Impact We've Created Together
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.8)', margin: '0 auto' }}>
            Every number represents a transformed life, a dream fulfilled, and a community uplifted.
          </p>
        </div>

        <div className="impact-grid">
          {impacts.map((item, i) => (
            <ImpactCounter key={i} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
