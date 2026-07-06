import { Play } from 'lucide-react';
import './VideoGallery.css';

const videos = [
  { id: 1, title: 'Annual Impact Report 2024', duration: '8:42', category: 'Impact', thumb: null, emoji: '📊', emojiBg: 'linear-gradient(135deg, #E3F2FD, #90CAF9)' },
  { id: 2, title: 'Women Empowerment Success Story', duration: '5:15', category: 'Stories', thumb: null, emoji: '👩‍💼', emojiBg: 'linear-gradient(135deg, #F3E5F5, #CE93D8)' },
  { id: 3, title: 'Digital Classroom Initiative', duration: '6:30', category: 'Education', thumb: null, emoji: '💻', emojiBg: 'linear-gradient(135deg, #E8F5E9, #A5D6A7)' },
  { id: 4, title: 'Farmer Training & Organic Farming', duration: '10:22', category: 'Agriculture', thumb: null, emoji: '🌾', emojiBg: 'linear-gradient(135deg, #FFFDE7, #FFF9C4)' },
];

export default function VideoGallery() {
  return (
    <section id="videos" className="video-gallery section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">🎬 Video Gallery</div>
          <h2 className="section-title">Watch Our Stories</h2>
          <p className="section-subtitle">
            Experience our work through compelling video stories that showcase
            the impact we're creating in rural communities.
          </p>
        </div>

        <div className="video-grid">
          {videos.map((vid, i) => (
            <div
              key={vid.id}
              className={`video-card reveal delay-${(i + 1) * 100}`}
              id={`video-${vid.id}`}
            >
              <div className="video-thumb" style={{ background: vid.emojiBg }}>
                <span className="video-emoji">{vid.emoji}</span>
                <button className="play-btn" aria-label={`Play ${vid.title}`}>
                  <Play size={24} fill="white" />
                </button>
                <div className="video-duration">{vid.duration}</div>
              </div>
              <div className="video-info">
                <span className="video-category">{vid.category}</span>
                <h4 className="video-title">{vid.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
