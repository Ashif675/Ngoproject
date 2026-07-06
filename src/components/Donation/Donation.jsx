import { useState } from 'react';
import { Heart, Shield, RefreshCw, Lock } from 'lucide-react';
import './Donation.css';

const presets = [500, 1000, 2500, 5000];

const causes = [
  { id: 'education', label: 'Education', emoji: '📚' },
  { id: 'healthcare', label: 'Healthcare', emoji: '🏥' },
  { id: 'women', label: 'Women Empowerment', emoji: '👩‍💼' },
  { id: 'general', label: 'Where Needed Most', emoji: '💚' },
];

export default function Donation() {
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState('');
  const [monthly, setMonthly] = useState(false);
  const [cause, setCause] = useState('general');

  const displayAmount = custom ? Number(custom) : amount;

  const handlePreset = (val) => {
    setAmount(val);
    setCustom('');
  };

  return (
    <section id="donate" className="donation section-padding">
      {/* BG */}
      <div className="donation-bg" />

      <div className="container">
        <div className="donation-layout">
          {/* Left Info */}
          <div className="donation-info reveal-left">
            <div className="section-label" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>
              ❤️ Make a Difference
            </div>
            <h2 className="section-title" style={{ color: 'white' }}>
              Your Donation<br />
              <span style={{ color: '#A5D6A7' }}>Changes Lives</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.8 }}>
              Every rupee you donate goes directly to programs that educate children,
              empower women, improve healthcare and create sustainable livelihoods.
            </p>

            <div className="donation-impact-list">
              <div className="impact-row">
                <div className="impact-amount">₹500</div>
                <div className="impact-desc">Provides school supplies for one child for a year</div>
              </div>
              <div className="impact-row">
                <div className="impact-amount">₹1,000</div>
                <div className="impact-desc">Funds a week of healthcare for a rural family</div>
              </div>
              <div className="impact-row">
                <div className="impact-amount">₹2,500</div>
                <div className="impact-desc">Trains one woman in income-generating skills</div>
              </div>
              <div className="impact-row">
                <div className="impact-amount">₹5,000</div>
                <div className="impact-desc">Supports a farmer's transition to organic farming</div>
              </div>
            </div>

            <div className="donation-badges">
              <div className="don-badge"><Shield size={16} /><span>80G Tax Benefits</span></div>
              <div className="don-badge"><Lock size={16} /><span>Secure & Encrypted</span></div>
              <div className="don-badge"><Heart size={16} fill="currentColor" /><span>100% Transparent</span></div>
            </div>
          </div>

          {/* Right: Donation Form */}
          <div className="donation-card reveal-right">
            {/* Monthly Toggle */}
            <div className="monthly-toggle">
              <button
                className={`toggle-option ${!monthly ? 'active' : ''}`}
                onClick={() => setMonthly(false)}
                id="one-time-btn"
              >
                One-Time
              </button>
              <button
                className={`toggle-option ${monthly ? 'active' : ''}`}
                onClick={() => setMonthly(true)}
                id="monthly-btn"
              >
                <RefreshCw size={13} /> Monthly
              </button>
            </div>

            {/* Cause selector */}
            <div className="cause-selector">
              <label className="don-label">Support a Cause</label>
              <div className="cause-grid">
                {causes.map(c => (
                  <button
                    key={c.id}
                    className={`cause-btn ${cause === c.id ? 'active' : ''}`}
                    onClick={() => setCause(c.id)}
                    id={`cause-${c.id}`}
                  >
                    <span>{c.emoji}</span>
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount */}
            <div className="amount-section">
              <label className="don-label">Select Amount</label>
              <div className="preset-grid">
                {presets.map(p => (
                  <button
                    key={p}
                    className={`preset-btn ${amount === p && !custom ? 'active' : ''}`}
                    onClick={() => handlePreset(p)}
                    id={`preset-${p}`}
                  >
                    ₹{p.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
              <div className="custom-amount">
                <span className="custom-rupee">₹</span>
                <input
                  id="custom-amount"
                  type="number"
                  placeholder="Enter custom amount"
                  value={custom}
                  onChange={e => { setCustom(e.target.value); setAmount(0); }}
                  min="100"
                />
              </div>
            </div>

            {/* Summary */}
            {displayAmount > 0 && (
              <div className="donation-summary">
                <div className="summary-row">
                  <span>Donation Amount</span>
                  <span>₹{displayAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="summary-row">
                  <span>Frequency</span>
                  <span>{monthly ? 'Monthly' : 'One-Time'}</span>
                </div>
                <div className="summary-row muted">
                  <span>Tax Benefit (80G)</span>
                  <span>₹{Math.round(displayAmount * 0.5).toLocaleString('en-IN')} saved</span>
                </div>
              </div>
            )}

            <button className="btn btn-primary btn-lg donate-submit-btn" id="donate-now-btn">
              <Heart size={18} fill="white" />
              Donate ₹{displayAmount > 0 ? displayAmount.toLocaleString('en-IN') : '___'}{monthly ? '/month' : ''}
            </button>

            {/* Payment icons */}
            <div className="payment-icons">
              <span className="payment-icon">🏦</span>
              <span className="payment-icon">💳</span>
              <span className="payment-icon">📱</span>
              <span className="payment-text">UPI | Net Banking | Cards | Wallets</span>
            </div>

            <p className="don-legal">
              <Lock size={11} /> Your payment is 100% secure. SUPPORT is registered under FCRA & 80G.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
