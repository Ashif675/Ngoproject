import { Calendar, ArrowRight, Clock, Tag } from 'lucide-react';
import './News.css';

const newsItems = [
  {
    id: 1,
    type: 'featured',
    category: 'Impact',
    date: 'June 28, 2026',
    readTime: '5 min read',
    title: 'SUPPORT NGO Celebrates 25 Years of Rural Transformation',
    excerpt: 'Marking a quarter century of dedicated service, we reflect on 25 years of transforming rural communities. From educating the first batch of 200 students to now reaching 45,000+ children annually, our journey continues with renewed purpose.',
    emoji: '🎉',
    emojiBg: 'linear-gradient(135deg, #E8F5E9, #A5D6A7)',
  },
  {
    id: 2,
    category: 'Education',
    date: 'June 15, 2026',
    readTime: '3 min read',
    title: '500 Scholarships Awarded to Tribal Students',
    excerpt: 'This year, we awarded 500 merit-based scholarships to tribal students across Odisha, enabling them to pursue higher education.',
    emoji: '🎓',
    emojiBg: 'linear-gradient(135deg, #E3F2FD, #90CAF9)',
  },
  {
    id: 3,
    category: 'Healthcare',
    date: 'June 5, 2026',
    readTime: '4 min read',
    title: 'Free Eye Care Camps Restore Vision for 800 Patients',
    excerpt: 'Our mobile eye care unit conducted 12 camps across 8 districts, providing free cataract surgeries and eyeglasses to 800 patients.',
    emoji: '👁️',
    emojiBg: 'linear-gradient(135deg, #FCE4EC, #F8BBD0)',
  },
  {
    id: 4,
    category: 'Agriculture',
    date: 'May 20, 2026',
    readTime: '3 min read',
    title: 'Organic Farming Initiative Doubles Farmer Incomes',
    excerpt: 'Farmers trained under our organic farming program reported average income growth of 115% after switching to sustainable practices.',
    emoji: '🌱',
    emojiBg: 'linear-gradient(135deg, #E0F2F1, #B2DFDB)',
  },
];

const events = [
  { date: 'Jul 15', month: 'Jul', title: 'Annual Volunteers Meet 2026', location: 'Bhubaneswar', emoji: '🤝' },
  { date: 'Aug 2', month: 'Aug', title: 'Rural Health Awareness Drive', location: 'Koraput District', emoji: '🏥' },
  { date: 'Aug 20', month: 'Aug', title: 'Scholarship Distribution Ceremony', location: 'Rayagada', emoji: '🎓' },
];

export default function News() {
  const [featured, ...rest] = newsItems;

  return (
    <section id="news" className="news section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">📰 News & Events</div>
          <h2 className="section-title">Stay Informed, Stay Inspired</h2>
          <p className="section-subtitle">
            The latest stories, announcements, and upcoming events from SUPPORT NGO.
          </p>
        </div>

        <div className="news-layout">
          {/* Left: News */}
          <div className="news-column">
            {/* Featured */}
            <article className="news-featured reveal" id="news-featured">
              <div className="news-feat-thumb" style={{ background: featured.emojiBg }}>
                <span>{featured.emoji}</span>
                <div className="news-featured-badge">Featured Story</div>
              </div>
              <div className="news-feat-body">
                <div className="news-meta">
                  <span className="news-category">{featured.category}</span>
                  <span className="news-date"><Calendar size={12} />{featured.date}</span>
                  <span className="news-read"><Clock size={12} />{featured.readTime}</span>
                </div>
                <h3 className="news-title">{featured.title}</h3>
                <p className="news-excerpt">{featured.excerpt}</p>
                <a href="#" className="btn btn-primary btn-sm" onClick={e => e.preventDefault()}>
                  Read Full Story <ArrowRight size={13} />
                </a>
              </div>
            </article>

            {/* Latest News */}
            <div className="news-latest">
              <h4 className="news-sub-heading">Latest News</h4>
              {rest.map((item, i) => (
                <article
                  key={item.id}
                  className={`news-card reveal delay-${(i + 1) * 100}`}
                  id={`news-${item.id}`}
                >
                  <div className="news-card-thumb" style={{ background: item.emojiBg }}>
                    <span>{item.emoji}</span>
                  </div>
                  <div className="news-card-body">
                    <div className="news-meta">
                      <span className="news-category">{item.category}</span>
                      <span className="news-date"><Calendar size={11} />{item.date}</span>
                    </div>
                    <h4 className="news-card-title">{item.title}</h4>
                    <p className="news-card-excerpt">{item.excerpt}</p>
                    <a href="#" className="news-link" onClick={e => e.preventDefault()}>
                      Read More <ArrowRight size={12} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Events */}
          <div className="events-column reveal-right">
            <h4 className="news-sub-heading">Upcoming Events</h4>
            <div className="events-list">
              {events.map((evt, i) => (
                <div key={i} className="event-item" id={`event-${i + 1}`}>
                  <div className="event-date-box">
                    <span className="event-day">{evt.date.split(' ')[0]}</span>
                    <span className="event-month">{evt.month}</span>
                  </div>
                  <div className="event-info">
                    <span className="event-emoji">{evt.emoji}</span>
                    <div>
                      <h5 className="event-title">{evt.title}</h5>
                      <p className="event-location">📍 {evt.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter CTA */}
            <div className="newsletter-card">
              <h4>📬 Subscribe for Updates</h4>
              <p>Get the latest news and event notifications delivered to your inbox.</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Your email address" id="newsletter-email" />
                <button className="btn btn-primary btn-sm" id="newsletter-submit">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
