import { useState } from 'react';
import { ArrowRight, CalendarHeart, Expand, Plus, Sparkles, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CATERING_CARDS,
  GALLERY_PHOTOS,
  HERO_MEDIA,
  MARQUEE_ITEMS,
  type GalleryPhoto,
} from '../data/cafeData';

interface CateringAndGalleryProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function CateringAndGallery({ onOpenLightbox }: CateringAndGalleryProps) {
  const [visibleCount, setVisibleCount] = useState(6);
  const shownPhotos = GALLERY_PHOTOS.slice(0, visibleCount);
  const hasMore = visibleCount < GALLERY_PHOTOS.length;

  return (
    <>
      {/* Catering Section */}
      <section id="catering" className="bg-[#FAF8F3] pb-20 lg:pb-28">
        {/* Parallax Feast Hero Banner */}
        <div
          className="relative flex min-h-[480px] items-center bg-cover bg-center py-24"
          style={{ backgroundImage: `url(${HERO_MEDIA.cateringFeast})` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.64) 55%, rgba(14, 59, 45, 0.65) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            <div className="max-w-[740px]">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050]">
                Events & Celebrations · Raipur
              </span>
              <h2 className="mt-3 font-display text-[clamp(2.3rem,5vw,4rem)] font-bold uppercase leading-[1.08] text-white">
                Elevated for Your{' '}
                <em className="font-accent italic font-semibold normal-case text-[#C9A050]">
                  Occasion
                </em>
              </h2>
              <p className="mt-4 max-w-[580px] text-base leading-relaxed text-white/75">
                From intimate morning pujas to weddings and corporate gatherings across Raipur — we bring live benne dosa counters and authentic Bengaluru hospitality straight to your celebration.
              </p>
            </div>

            {/* Frosted Catering Stats Bar */}
            <div className="mt-10 grid grid-cols-3 gap-4 rounded-[26px] border border-white/15 bg-white/5 p-6 sm:p-8 backdrop-blur-md max-w-3xl">
              <div className="text-center">
                <span className="block font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#C9A050]">
                  500+
                </span>
                <span className="mt-1 block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                  Events Catered
                </span>
              </div>
              <div className="border-x border-white/10 text-center px-2">
                <span className="block font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#C9A050]">
                  100%
                </span>
                <span className="mt-1 block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                  Pure Vegetarian
                </span>
              </div>
              <div className="text-center">
                <span className="block font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#C9A050]">
                  35+
                </span>
                <span className="mt-1 block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                  Dish Varieties
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Catering Cards Overlapping Row */}
        <div className="relative z-20 mx-auto -mt-10 max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATERING_CARDS.map((card, idx) => (
              <div
                key={card.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-black/5 bg-white p-7 shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_rgba(0,0,0,0.16)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-400 group-hover:scale-x-100"
                  style={{ background: 'linear-gradient(90deg, #C9A050, #E8C88A, transparent)' }}
                />

                <div>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E3B2D]/10 text-[#0E3B2D] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-[#C9A050] group-hover:text-[#0A2D22]">
                    {idx === 0 && <CalendarHeart className="h-5 w-5" />}
                    {idx === 1 && <UtensilsCrossed className="h-5 w-5" />}
                    {idx === 2 && <Sparkles className="h-5 w-5" />}
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#1A1A1A]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6B6B6B]">
                    {card.description}
                  </p>
                </div>

                <span className="mt-5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#C9A050]">
                  {card.accent}
                </span>
              </div>
            ))}

            {/* 4th Card: Deep Green Catering CTA */}
            <div className="flex flex-col justify-between rounded-[26px] bg-[#0E3B2D] p-7 text-white shadow-[0_20px_50px_rgba(14,59,45,0.25)] transition-all duration-500 hover:-translate-y-2 hover:bg-[#174D3B]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A050]">
                  Custom Spreads
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white">
                  Book Live Dosa Counters
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  Planning a celebration in Raipur? Request a tailored tasting and live-counter quote.
                </p>
              </div>
              <a
                href="#contact"
                className="btn-gold-sweep mt-6 inline-flex items-center justify-between rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.14em]"
              >
                <span className="relative z-10 inline-flex w-full items-center justify-between gap-2">
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Food & Beverage Real Photo Masonry Gallery */}
      <section id="gallery" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0.92, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050] mb-3">
              From Our Kitchen & Guests
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold uppercase text-[#1A1A1A]">
              Food &amp; Beverage
            </h2>
            <div
              className="mx-auto my-4 h-0.5 w-16"
              style={{ background: 'linear-gradient(90deg, transparent, #C9A050, transparent)' }}
            />
            <p className="text-[15px] text-[#6B6B6B]">
              Real plates, golden benne dosas, and live tawa moments at Cafe Bengaluru, Raipur.
            </p>
          </motion.div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {shownPhotos.map((photo, index) => (
              <button
                key={photo.src + index}
                type="button"
                onClick={() => onOpenLightbox(GALLERY_PHOTOS, index)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-[22px] bg-[#F0ECE3] text-left shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A050]"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  className="block w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="self-end flex h-10 w-10 items-center justify-center rounded-full bg-[#C9A050] text-[#0A2D22]">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A050]">
                      {photo.category}
                    </span>
                    <p className="mt-1 text-sm font-medium text-white">{photo.caption}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount(GALLERY_PHOTOS.length)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#1A1A1A] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1A1A1A] transition-all duration-300 hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
              >
                <Plus className="h-4 w-4" />
                <span>More Photos ({GALLERY_PHOTOS.length - visibleCount})</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Gold Marquee Banner */}
      <div className="marquee-wrapper w-full overflow-hidden bg-[#C9A050] py-4">
        <div className="animate-marquee items-center gap-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 whitespace-nowrap font-body text-base sm:text-lg font-semibold uppercase tracking-[0.12em] text-[#0A2D22]"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#0A2D22]/40" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
