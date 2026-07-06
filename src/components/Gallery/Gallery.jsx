import { useState } from 'react';
import { X, ZoomIn, Filter } from 'lucide-react';
import gallery1 from '../../assets/gallery1.png';
import gallery2 from '../../assets/gallery2.png';
import gallery3 from '../../assets/gallery3.png';
import './Gallery.css';

const categories = ['All', 'Education', 'Healthcare', 'Women Empowerment', 'Agriculture'];

const photos = [
  { id: 1, img: gallery1, cat: 'Education', title: 'Digital Learning Centre', size: 'tall' },
  { id: 2, img: gallery2, cat: 'Healthcare', title: 'Free Health Camp', size: 'normal' },
  { id: 3, img: gallery3, cat: 'Women Empowerment', title: 'Skill Training Workshop', size: 'normal' },
  { id: 4, img: gallery1, cat: 'Education', title: 'Scholarship Distribution', size: 'wide' },
  { id: 5, img: gallery2, cat: 'Healthcare', title: 'Eye Treatment Camp', size: 'normal' },
  { id: 6, img: gallery3, cat: 'Agriculture', title: 'Farmer Training Program', size: 'tall' },
  { id: 7, img: gallery1, cat: 'Women Empowerment', title: 'Self Help Group Meeting', size: 'normal' },
  { id: 8, img: gallery2, cat: 'Healthcare', title: 'Vaccination Drive', size: 'normal' },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeFilter === 'All'
    ? photos
    : photos.filter(p => p.cat === activeFilter);

  return (
    <section id="gallery" className="gallery section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">📸 Photo Gallery</div>
          <h2 className="section-title">Moments That Matter</h2>
          <p className="section-subtitle">
            A visual journey through our work — capturing the smiles, milestones,
            and transformations we've been part of.
          </p>
        </div>

        {/* Filter */}
        <div className="gallery-filters reveal">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {activeFilter === cat && <Filter size={12} />}
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="gallery-masonry">
          {filtered.map((photo, i) => (
            <div
              key={photo.id}
              className={`gallery-item gallery-${photo.size} reveal`}
              style={{ '--delay': `${i * 0.08}s` }}
              onClick={() => setLightbox(photo)}
              id={`gallery-item-${photo.id}`}
            >
              <img src={photo.img} alt={photo.title} loading="lazy" />
              <div className="gallery-overlay">
                <div className="gallery-overlay-content">
                  <ZoomIn size={28} />
                  <p>{photo.title}</p>
                  <span className="gallery-cat">{photo.cat}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>
              <X size={22} />
            </button>
            <img src={lightbox.img} alt={lightbox.title} />
            <div className="lightbox-info">
              <h4>{lightbox.title}</h4>
              <span className="lightbox-cat">{lightbox.cat}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
