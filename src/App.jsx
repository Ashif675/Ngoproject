import { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Mission from './components/Mission/Mission';
import Programs from './components/Programs/Programs';
import Projects from './components/Projects/Projects';
import Impact from './components/Impact/Impact';
import Stories from './components/Stories/Stories';
import Gallery from './components/Gallery/Gallery';
import VideoGallery from './components/VideoGallery/VideoGallery';
import News from './components/News/News';
import Volunteer from './components/Volunteer/Volunteer';
import Donation from './components/Donation/Donation';
import Transparency from './components/Transparency/Transparency';
import Partners from './components/Partners/Partners';
import Team from './components/Team/Team';
import SecretaryMessage from './components/SecretaryMessage/SecretaryMessage';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  // Initialize scroll reveal for all .reveal, .reveal-left, .reveal-right elements
  useEffect(() => {
    const selectors = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];
    const elements = document.querySelectorAll(selectors.join(','));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app page-enter">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Programs />
        <Projects />
        <Impact />
        <Stories />
        <Gallery />
        <VideoGallery />
        <News />
        <Volunteer />
        <Donation />
        <Transparency />
        <Partners />
        <Team />
        <SecretaryMessage />
        <Contact />
      </main>
      <Footer />

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/919876543210"
        className="whatsapp-fab"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        id="whatsapp-fab"
      >
        <span style={{ fontSize: '1.6rem' }}>💬</span>
      </a>

      {/* Scroll-to-top button */}
      <button
        className="scroll-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        id="scroll-top-btn"
      >
        ↑
      </button>
    </div>
  );
}

export default App;
