import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ImagePlaceholder } from "./image-placeholder";
import { Reveal } from "./reveal";
import { ScrollRow } from "./scroll-row";
import { SiteImage } from "./site-image";

/** Photo cards for the homepage gallery row. */
const TILE_W = "w-[72%] shrink-0 snap-center sm:w-[40%] lg:w-[26%]";
/** The row always has at least this many cards: with fewer photographs they repeat in turn, so no frame is ever empty. */
const MIN_TILES = 6;

/**
 * Homepage section under the hero: an endless, slowly drifting row of the gallery photographs, with a link to the full gallery.
 * With no photographs uploaded yet it shows labelled grey frames, like the other photograph spaces on the page.
 */
export function GalleryCarousel({ photos }: { photos: Array<{ id: string; alt: string; url: string }> }) {
  const tiles = Array.from({ length: Math.max(photos.length, MIN_TILES) }, (_, n) => ({
    n,
    repeat: photos.length > 0 && n >= photos.length,
    photo: photos.length > 0 ? photos[n % photos.length]! : null,
  }));
  return (
    <section aria-labelledby="gallery-teaser-title" className="sec sec-white pb-0">
      <ScrollRow
        label="Gallery photographs"
        autoplay
        centered
        header={
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal variant="up" className="max-w-xl">
              <p className="eyebrow">Our place</p>
              <h2 id="gallery-teaser-title" className="font-display mt-4 text-headline text-text">
                Inside the workshop
              </h2>
            </Reveal>
            <Link href="/gallery" className="link-arrow shrink-0 pb-1 text-text">
              See the full gallery <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
        }
      >
        {tiles.map((t) => (
          <div key={t.n} aria-hidden={t.repeat || undefined} className={TILE_W}>
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {t.photo ? <SiteImage src={t.photo.url} alt={t.repeat ? "" : t.photo.alt} fill sizes="(min-width: 64rem) 26vw, (min-width: 40rem) 40vw, 72vw" className="object-cover" /> : <ImagePlaceholder label="Gallery photograph" className="absolute inset-0" compact />}
            </div>
          </div>
        ))}
      </ScrollRow>
    </section>
  );
}
