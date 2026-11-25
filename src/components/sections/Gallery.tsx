import { useEffect, useState } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../layout/SectionHeading';

const API_URL = 'https://sdc-website-u0qe.onrender.com/event-images';

interface GalleryImg {
  image: string;
  title?: string;
}

const spanClasses = [
  'col-span-2 row-span-2',
  'col-span-2',
  'col-span-1',
  'col-span-1',
  'col-span-1',
  'col-span-1',
];

export function Gallery() {
  const [images, setImages] = useState<GalleryImg[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) throw new Error('API error');
        return response.json();
      })
      .then((data: GalleryImg[]) => {
        if (Array.isArray(data) && data.length) setImages(data);
      })
      .catch(() => setImages([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive(i => (i === null ? null : (i + 1) % images.length));
      if (e.key === 'ArrowLeft') setActive(i => (i === null ? null : (i - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, images.length]);

  return (
    <section id="gallery" className="section-block bg-canvas">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="04 / Gallery"
          title={
            <>
              Receipts from the room<span className="text-brand-text">.</span>
            </>
          }
          intro="The messy, loud, very real side of a tech club — captured between sessions, on campus and online."
        />

        {loading ? (
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={spanClasses[i % spanClasses.length]}
                style={{ gridColumn: 'span ' + (i === 0 ? 2 : i === 1 ? 2 : 1) }}
              >
                <div className="h-full w-full animate-pulse bg-surface-2" />
              </div>
            ))}
          </div>
        ) : images.length ? (
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
            {images.slice(0, 6).map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`image-hover group relative border border-line/15 ${spanClasses[i % spanClasses.length]}`}
              >
                <img
                  src={img.image}
                  alt={img.title || 'SDC event'}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" />
                <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-2 p-4">
                  <span className="text-left text-sm font-semibold text-white">
                    {img.title || 'SDC event'}
                  </span>
                  <span className="font-mono text-[10px] text-white/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="card mt-12 flex flex-col items-start gap-3 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">Gallery</p>
              <p className="mt-2 text-sm text-muted">
                Photos are being sorted out right now. Meanwhile, our Instagram has the good stuff.
              </p>
            </div>
            <a
              href="https://www.instagram.com/sdc_cit/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !py-2 text-xs"
            >
              See Instagram
            </a>
          </div>
        )}
      </div>

      {active !== null && images[active] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <button
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-line/20 bg-surface text-ink"
            aria-label="Close photo"
          >
            <X size={17} />
          </button>
          {images.length > 1 && (
            <>
              <button
                onClick={event => {
                  event.stopPropagation();
                  setActive(i => (i === null ? null : (i - 1 + images.length) % images.length));
                }}
                className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center border border-line/20 bg-surface text-ink sm:left-6"
                aria-label="Previous photo"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                onClick={event => {
                  event.stopPropagation();
                  setActive(i => (i === null ? null : (i + 1) % images.length));
                }}
                className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center border border-line/20 bg-surface text-ink sm:right-6"
                aria-label="Next photo"
              >
                <ArrowRight size={17} />
              </button>
            </>
          )}
          <img
            src={images[active].image}
            alt={images[active].title || 'SDC event'}
            className="max-h-[88vh] max-w-full object-contain"
            onClick={event => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
