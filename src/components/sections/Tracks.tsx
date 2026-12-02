import { ArrowUpRight } from 'lucide-react';
import { tracksData } from '../../data/tracksData';
import { SectionHeading } from '../layout/SectionHeading';

const tones = ['', 'th-sticker-pink', 'th-sticker-lime', 'th-sticker-purple'];
const tilts = ['th-tilt-left', 'th-tilt-right'];

export function Tracks() {
  return (
    <section id="tracks" className="section-block">
      <div className="container-page">
        <SectionHeading
          variant="split"
          eyebrow="03 / What we do"
          title={<>Eight ways we show up<span className="text-accent">.</span></>}
          intro="Not just events on a calendar — different ways to learn, build, meet people and figure out what comes next."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tracksData.map((track, i) => (
            <article
              key={track.id}
              className={`th-card th-paper ${tilts[i % 2]} group flex min-h-[280px] flex-col justify-between p-5 transition-transform duration-200 hover:translate-y-[-4px]`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`th-sticker ${tones[i % tones.length]}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <ArrowUpRight size={18} className="th-arrow text-accent" />
              </div>
              <div>
                <h3 className="font-display text-3xl uppercase leading-[0.95]">{track.title}</h3>
                <p className="mt-4 border-t-2 border-line pt-3 text-sm leading-relaxed text-muted">
                  {track.description}
                </p>
              </div>
              <p className="th-note mt-4 text-muted">count us in</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
