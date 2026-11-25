import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { InfiniteMarquee } from '../reactbits/InfiniteMarquee';

const API_URL = 'https://sdc-website-u0qe.onrender.com/event-images';

const galleryFallback = [
  'Circuit Carnival',
  'Code Royale',
  'SIH Workshop',
  'Memeathon',
  'Code Relay',
  'Code Clash',
  'Code Clash Finale',
  'CodePrix',
  'Inauguration',
];

interface GalleryImg { image: string; title?: string; }

export function Gallery() {
  const [images, setImages] = useState<GalleryImg[]>([]);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    fetch(API_URL)
      .then(r => r.json())
      .then((data: GalleryImg[]) => {
        if (Array.isArray(data) && data.length > 0) setImages(data);
      })
      .catch(() => {/* keep empty, marquee fallback text shows */});
  }, []);

  const topRow = images.filter((_, i) => i % 2 === 0);
  const bottomRow = images.filter((_, i) => i % 2 !== 0);

  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-container mb-12">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-medium mb-4">
            Gallery
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Events in{' '}
            <span className="gradient-text">motion</span>
          </h2>
          <p className="text-white/55 max-w-xl mx-auto text-base text-balance">
            A visual journey through SDC's events, workshops, and community moments.
          </p>
        </motion.div>
      </div>

      {/* Marquee gallery */}
      <div className="relative space-y-4">
        {/* Left + right gradient fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-surface-0 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-surface-0 to-transparent" />

        {images.length > 0 ? (
          <>
            {/* Top row */}
            <div className="flex gap-4 overflow-hidden">
              <div className="flex gap-4 animate-marquee" style={{ willChange: 'transform' }}>
                {[...topRow, ...topRow].map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox(img.image)}
                    className="relative flex-none w-64 h-40 rounded-xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105 group"
                  >
                    <img src={img.image} alt={img.title || 'Event'} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom row (reverse) */}
            <div className="flex gap-4 overflow-hidden">
              <div className="flex gap-4 animate-marquee-reverse" style={{ willChange: 'transform' }}>
                {[...bottomRow, ...bottomRow].map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox(img.image)}
                    className="relative flex-none w-64 h-40 rounded-xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105 group"
                  >
                    <img src={img.image} alt={img.title || 'Event'} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Text fallback marquee when images haven't loaded */
          <div className="py-8">
            <InfiniteMarquee
              items={galleryFallback}
              className="text-white/20 text-sm font-medium"
              itemClassName="text-white/20 font-medium tracking-wide"
            />
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
            onClick={() => setLightbox(null)}
          >
            <X size={18} />
          </button>
          <img
            src={lightbox}
            alt="Event"
            className="max-w-full max-h-[90vh] rounded-2xl object-contain shadow-2xl"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
