import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import story1 from '../../assets/story1.png';
import './Stories.css';

const stories = [
  {
    id: 1,
    name: 'Savitri Devi',
    location: 'Koraput, Odisha',
    age: '14 years old',
    program: 'Education Program',
    quote: "Before SUPPORT NGO came to our village, I had never seen a computer. Today I am the top student in my district and dream of becoming a software engineer. This organization gave me hope when I had none.",
    image: story1,
    emoji: '📚',
    category: 'Education',
    before: 'School dropout, helping in fields',
    after: 'District topper, scholarship recipient',
  },
  {
    id: 2,
    name: 'Meena Kumari',
    location: 'Kalahandi, Odisha',
    age: '32 years old',
    program: 'Women Empowerment',
    quote: "The skill training program transformed my life. I now run a small tailoring business and earn ₹15,000 per month. My children go to English medium school. SUPPORT NGO didn't just help me — they helped my entire family.",
    image: null,
    emoji: '👗',
    emojiBg: 'linear-gradient(135deg, #F3E5F5, #E1BEE7)',
    category: 'Women Empowerment',
    before: 'Daily wage worker, ₹150/day',
    after: 'Business owner, ₹15,000/month',
  },
  {
    id: 3,
    name: 'Ramesh Nayak',
    location: 'Rayagada, Odisha',
    age: '45 years old',
    program: 'Agriculture Program',
    quote: "With organic farming training and market linkage support, my income tripled in two years. I was struggling with debt; now I am debt-free and have sent my son to college. Thank you SUPPORT for believing in us.",
    image: null,
    emoji: '🌾',
    emojiBg: 'linear-gradient(135deg, #FFFDE7, #FFF9C4)',
    category: 'Agriculture',
    before: 'In debt, struggling farmer',
    after: 'Debt-free, income tripled',
  },
];

export default function Stories() {
  const [active, setActive] = useState(0);
  const story = stories[active];

  return (
    <section id="stories" className="stories section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">💚 Real Lives, Real Change</div>
          <h2 className="section-title">Stories of Transformation</h2>
          <p className="section-subtitle">
            Behind every statistic is a human story. Meet the people whose lives have been
            forever changed by your support.
          </p>
        </div>

        <div className="stories-layout reveal">
          {/* Image Side */}
          <div className="story-visual">
            {story.image ? (
              <div className="story-img-wrap">
                <img src={story.image} alt={story.name} />
                <div className="story-program-badge">{story.program}</div>
              </div>
            ) : (
              <div className="story-emoji-wrap" style={{ background: story.emojiBg }}>
                <span>{story.emoji}</span>
              </div>
            )}

            {/* Before / After */}
            <div className="before-after">
              <div className="ba-card before">
                <span className="ba-label">Before</span>
                <span className="ba-text">{story.before}</span>
              </div>
              <div className="ba-arrow">→</div>
              <div className="ba-card after">
                <span className="ba-label">After</span>
                <span className="ba-text">{story.after}</span>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="story-content">
            <div className="quote-icon-wrap">
              <Quote size={32} fill="currentColor" />
            </div>

            <blockquote className="story-quote">
              "{story.quote}"
            </blockquote>

            <div className="story-author">
              <div className="author-avatar">
                {story.name.charAt(0)}
              </div>
              <div>
                <div className="author-name">{story.name}</div>
                <div className="author-meta">{story.age} · {story.location}</div>
              </div>
              <div className="author-category">{story.category}</div>
            </div>

            <div className="story-nav">
              <div className="nav-btns">
                <button
                  className="nav-btn"
                  onClick={() => setActive((active - 1 + stories.length) % stories.length)}
                  aria-label="Previous story"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="nav-dots">
                  {stories.map((_, i) => (
                    <button
                      key={i}
                      className={`nav-dot ${i === active ? 'active' : ''}`}
                      onClick={() => setActive(i)}
                      aria-label={`Story ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  className="nav-btn"
                  onClick={() => setActive((active + 1) % stories.length)}
                  aria-label="Next story"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <button className="btn btn-outline btn-sm">
                Read Full Story <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
