import { eventsSnapshot } from '../../data/eventsSnapshot';
import { SectionHeading } from '../layout/SectionHeading';
import { StoryCarousel } from '../ui/Carousels';
import type { StorySlide } from '../ui/Carousels';
import { asset } from '../../utils/assets';

const stories: StorySlide[] = [
  {
    image: asset('/assets/team-1.jpg'),
    kicker: 'From the room · July 2025',
    title: 'The beginning',
    meta: eventsSnapshot[0].title,
    body: eventsSnapshot[0].description,
  },
  {
    image: asset('/assets/team-2.jpg'),
    kicker: 'From the room · July 2025',
    title: 'A first crowd',
    meta: `${eventsSnapshot[1].title} · ${eventsSnapshot[1].tags?.join(' / ')}`,
    body: eventsSnapshot[1].description,
  },
  {
    image: asset('/assets/team-1.jpg'),
    kicker: 'From the room · July 2025',
    title: 'Problems worth solving',
    meta: eventsSnapshot[2].title,
    body: eventsSnapshot[2].description,
  },
];

export function Stories() {
  return (
    <section id="stories" className="section-block border-y-2 border-line bg-surface/40">
      <div className="container-page">
        <SectionHeading
          variant="split"
          index="08"
          eyebrow="Stories"
          title={<>Notes from the room<span className="text-accent">.</span></>}
          intro="Real events, real descriptions from our archive — the parts that don't fit in a calendar tile."
        />
        <StoryCarousel items={stories} className="mt-14" />
      </div>
    </section>
  );
}
