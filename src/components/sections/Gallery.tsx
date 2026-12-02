import { useEffect, useState } from 'react';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../layout/SectionHeading';
import { useDialog } from '../../hooks/useDialog';

const API_URL = 'https://sdc-website-u0qe.onrender.com/event-images';
const VISIBLE_COUNT = 6;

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
  const [error, setError] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const visible = images.slice(0, VISIBLE_COUNT);
  const activeImage = active === null ? undefined : visible[active];
  const dialogRef = useDialog<HTMLDivElement>(Boolean(activeImage), () => setActive(null));

  useEffect(() => {
    let cancelled = false;

    fetch(API_URL)
      .then(response => {
        if (!response.ok) throw new Error('API error');
        return response.json();
      })
      .then((data: GalleryImg[]) => {
        if (cancelled) return;
        if (Array.isArray(data) && data.length) setImages(data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (active === null || visible.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActive(i => (i === null ? null : (i + 1) % visible.length));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActive(i => (i === null ? null : (i - 1 + visible.length) % visible.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, visible.length]);

  const retry = () => {
    setLoading(true);
    setError(false);
    fetch(API_URL)
      .then(response => {
        if (!response.ok) throw new Error('API error');
        return response.json();
      })
      .then((data: GalleryImg[]) => {
        if (Array.isArray(data) && data.length) setImages(data);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  return (
    <section id="gallery" className="section-block">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="06 / Gallery"
          title={<>Receipts from the room<span className="text-accent">.</span></>}
          intro="The messy, loud, very real side of a tech club — captured between sessions, on campus and online."
        />

        {loading ? (
          <div className="mt-14 grid auto-rows-[150px] grid-cols-2 gap-6 md:auto-rows-[190px] md:grid-cols-4">
            {Array.from({ length: VISIBLE_COUNT }).map((_, i) => (
              <div key={i} className={spanClasses[i % spanClasses.length]}>
                <div className="h-full w-full animate-pulse bg-surface-2" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="th-card th-paper th-tilt-left mt-14 flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="th-pixel text-xs">Gallery</p>
              <p className="mt-2 text-sm text-muted">
                We couldn&apos;t load the photos right now. Our Instagram has the latest ones.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={retry} className="btn-ghost !py-2 text-xs">
                Try again
              </button>
              <a
                href="https://www.instagram.com/sdc_cit/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !py-2 text-xs"
              >
                See Instagram <ArrowUpRight size={14} className="th-arrow" />
              </a>
            </div>
          </div>
        ) : visible.length ? (
          <div className="mt-14 grid auto-rows-[150px] grid-cols-2 gap-6 md:auto-rows-[190px] md:grid-cols-4">
            {visible.map((img, i) => (
              <button
                key={`${img.image.slice(0, 80)}-${i}`}
                onClick={() => setActive(i)}
                className={`th-card th-paper group flex flex-col text-left ${
                  i % 2 === 0 ? 'th-tilt-left' : 'th-tilt-right'
                } ${spanClasses[i % spanClasses.length]}`}
              >
                <img
                  src={img.image}
                  alt={img.title || 'SDC event'}
                  loading="lazy"
                  decoding="async"
                  className="min-h-0 w-full flex-1 object-cover"
                />
                <span className="flex flex-none items-center justify-between gap-2 border-t-2 border-line px-3 py-2">
                  <span className="truncate text-xs text-ink">{img.title || 'SDC event'}</span>
                  <span className="th-pixel text-xs">{String(i + 1).padStart(2, '0')}</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="th-card th-paper th-tilt-left mt-14 flex flex-col items-start gap-3 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="th-pixel text-xs">Gallery</p>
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
              See Instagram <ArrowUpRight size={14} className="th-arrow" />
            </a>
          </div>
        )}
      </div>

      {activeImage && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title || 'SDC event photo'}
          tabIndex={-1}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black p-4 sm:p-10"
          onClick={() => setActive(null)}
        >
          <button
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border-2 border-white bg-black text-white"
            aria-label="Close photo"
          >
            <X size={17} />
          </button>
          {visible.length > 1 && (
            <>
              <button
                onClick={event => {
                  event.stopPropagation();
                  setActive(i => (i === null ? null : (i - 1 + visible.length) % visible.length));
                }}
                className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center border-2 border-white bg-black text-white sm:left-6"
                aria-label="Previous photo"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                onClick={event => {
                  event.stopPropagation();
                  setActive(i => (i === null ? null : (i + 1 + visible.length) % visible.length));
                }}
                className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center border-2 border-white bg-black text-white sm:right-6"
                aria-label="Next photo"
              >
                <ArrowRight size={17} />
              </button>
            </>
          )}
          <figure className="flex max-h-full flex-col items-center gap-3">
            <img
              src={activeImage.image}
              alt={activeImage.title || 'SDC event'}
              className="max-h-[80vh] max-w-full object-contain"
              onClick={event => event.stopPropagation()}
            />
            <figcaption className="th-note text-white">
              {activeImage.title || 'SDC event'} · {String((active ?? 0) + 1).padStart(2, '0')} /{' '}
              {String(visible.length).padStart(2, '0')}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
