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
              Receipts from the room<span className="text-accent">.</span>
            </>
          }
          intro="The messy, loud, very real side of a tech club — captured between sessions, on campus and online."
        />

        {loading ? (
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={spanClasses[i % spanClasses.length]}>
                <div className="h-full w-full animate-pulse bg-surface-2" />
              </div>
            ))}
          </div>
        ) : images.length ? (
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4">
            {images.slice(0, 6).map((img, i) => (
              <button
                key={`${img.image}-${i}`}
                onClick={() => setActive(i)}
                className={`image-hover group relative flex flex-col border border-line/15 bg-surface text-left ${spanClasses[i % spanClasses.length]}`}
              >
                <img
                  src={img.image}
                  alt={img.title || 'SDC event'}
                  loading="lazy"
                  decoding="async"
                  className="min-h-0 flex-1 w-full object-cover"
                />
                <span className="flex flex-none items-center justify-between gap-2 border-t border-line/15 px-3 py-2">
                  <span className="truncate text-xs text-ink">{img.title || 'SDC event'}</span>
                  <span className="font-mono text-[12px] text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </span>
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink p-4 sm:p-10"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <button
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-canvas/30 bg-canvas/10 text-canvas"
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
                className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center border border-canvas/30 bg-canvas/10 text-canvas sm:left-6"
                aria-label="Previous photo"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                onClick={event => {
                  event.stopPropagation();
                  setActive(i => (i === null ? null : (i + 1) % images.length));
                }}
                className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center border border-canvas/30 bg-canvas/10 text-canvas sm:right-6"
                aria-label="Next photo"
              >
                <ArrowRight size={17} />
              </button>
            </>
          )}
          <figure className="flex max-h-full flex-col items-center gap-3">
            <img
              src={images[active].image}
              alt={images[active].title || 'SDC event'}
              className="max-h-[80vh] max-w-full object-contain"
              onClick={event => event.stopPropagation()}
            />
            <figcaption className="font-mono text-[12px] uppercase tracking-[0.16em] text-canvas/70">
              {images[active].title || 'SDC event'} · {String(active + 1).padStart(2, '0')} /{' '}
              {String(images.length).padStart(2, '0')}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
