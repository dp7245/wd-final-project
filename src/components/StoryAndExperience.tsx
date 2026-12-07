import { useState } from 'react';
import { Coffee, Expand, Flame, Instagram, Leaf, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_INFO,
  EXPERIENCE_FEATURES,
  GALLERY_PHOTOS,
  HERO_MEDIA,
  REAL_PHOTOS,
  STORY_TABS,
  type GalleryPhoto,
} from '../data/cafeData';

interface StoryAndExperienceProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function StorySection({ onOpenLightbox }: StoryAndExperienceProps) {
  const [activeTab, setActiveTab] = useState(STORY_TABS[0].id);
  const currentTab = STORY_TABS.find((t) => t.id === activeTab) ?? STORY_TABS[0];

  const stripPhotos = [
    REAL_PHOTOS.openLiveKitchen,
    REAL_PHOTOS.benneDosaPlate,
    REAL_PHOTOS.masalaDosaCoconutIdli,
    REAL_PHOTOS.miniIdliGheePodi,
    REAL_PHOTOS.thatteIdliPlate,
    REAL_PHOTOS.tirupatiEntrance,
    HERO_MEDIA.cafeInterior,
    HERO_MEDIA.filterCoffee,
  ];

  return (
    <>
      {/* Heritage / Our Story Section */}
      <section id="heritage" className="bg-[#FAF8F3] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Overlapping Photo Stack + Floating Badge */}
            <div className="lg:col-span-5">
              <div className="relative pb-0 lg:pb-12 lg:pr-6">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(GALLERY_PHOTOS, 5)}
                  className="block w-full overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-[#C9A050]"
                >
                  <img
                    src={REAL_PHOTOS.tirupatiEntrance}
                    alt="Lord Tirupati Balaji shrine and daily specials chalkboard at Cafe Bengaluru"
                    referrerPolicy="no-referrer"
                    className="h-[380px] sm:h-[520px] w-full object-cover transition-transform duration-700 hover:scale-103"
                  />
                </button>

                {/* Accent Inset Photo (Desktop) */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(GALLERY_PHOTOS, 1)}
                  aria-label="Enlarge Cafe Bengaluru open kitchen photo"
                  className="hidden lg:block absolute -bottom-2 right-0 w-[56%] h-[230px] overflow-hidden rounded-[24px] border-8 border-[#FAF8F3] shadow-[0_24px_60px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:-translate-y-2 hover:-rotate-1"
                >
                  <img
                    src={REAL_PHOTOS.openLiveKitchen}
                    alt="Master chef pouring dosas in the live open kitchen"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>

                {/* Floating Gold Badge */}
                <div className="animate-float-badge absolute -top-4 left-3 sm:top-6 sm:-left-4 rounded-[22px] bg-[#C9A050] px-6 py-4 text-center text-[#0A2D22] shadow-[0_20px_50px_rgba(201,160,80,0.3)]">
                  <span className="block font-display text-3xl sm:text-4xl font-bold leading-none tabular-nums">
                    4.8★
                  </span>
                  <small className="mt-1 block text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                    Raipur Favorite
                  </small>
                </div>
              </div>
            </div>

            {/* Right Editorial Prose + Story Tabs + Dark Green Quote Box */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0.92, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050]">
                  Our Story
                </span>
                <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.3rem)] font-bold uppercase text-[#1A1A1A]">
                  Where Bengaluru
                  <br />
                  Meets Raipur
                </h2>
                <div
                  className="my-5 h-0.5 w-16"
                  style={{ background: 'linear-gradient(90deg, #C9A050, transparent)' }}
                />
              </motion.div>

              {/* Story Tab Bar */}
              <div
                role="tablist"
                aria-label="Brand story sections"
                className="mb-6 flex gap-7 overflow-x-auto border-b border-[#C9A050]/30 pb-1"
              >
                {STORY_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`whitespace-nowrap shrink-0 border-b-2 pb-2.5 text-lg font-semibold transition-colors duration-200 ${
                        active
                          ? 'border-[#C9A050] text-[#1A1A1A]'
                          : 'border-transparent text-[#1A1A1A]/45 hover:text-[#C9A050]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Content */}
              <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#6B6B6B]">
                {currentTab.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {/* Deep Green Quote Box */}
              <div className="relative mt-8 overflow-hidden rounded-[26px] bg-[#0E3B2D] p-7 sm:p-9 text-white shadow-[0_24px_60px_rgba(14,59,45,0.2)] transition-transform duration-500 hover:-translate-y-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 left-4 font-display text-[9rem] leading-none text-[#C9A050]/15 select-none"
                >
                  &ldquo;
                </span>
                <p className="relative z-10 font-accent text-base sm:text-lg italic leading-relaxed text-white/90">
                  &ldquo;Every morning begins with a prayer at the entrance, fresh batter on the tawa, and filter coffee poured hot—bringing the honest darshini warmth of Bengaluru right to Mahaveer Nagar.&rdquo;
                </p>
                <span className="relative z-10 mt-4 block font-display text-xs font-bold uppercase tracking-[0.2em] text-[#C9A050]">
                  — Cafe Bengaluru · Taste of South
                </span>
              </div>

              <div className="mt-6">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0E3B2D] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-[#174D3B] hover:-translate-y-0.5"
                >
                  <span>Follow {BUSINESS_INFO.instagramHandle}</span>
                  <Instagram className="h-4 w-4 text-[#C9A050]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Scrolling Interior & Kitchen Strip */}
      <section aria-label="Cafe Bengaluru photo strip" className="interior-strip-wrapper overflow-hidden bg-[#FAF8F3] py-6">
        <div className="animate-interior-strip gap-4">
          {[...stripPhotos, ...stripPhotos].map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="h-[220px] sm:h-[270px] w-[320px] sm:w-[400px] shrink-0 overflow-hidden rounded-[20px]"
            >
              <img
                src={src}
                alt={`Cafe Bengaluru glimpse ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover brightness-90 transition-all duration-500 hover:scale-105 hover:brightness-100"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function ExperienceSection({ onOpenLightbox }: StoryAndExperienceProps) {
  const icons = [
    <Flame key="f" className="h-4 w-4" />,
    <Sparkles key="s" className="h-4 w-4" />,
    <Leaf key="l" className="h-4 w-4" />,
    <Coffee key="c" className="h-4 w-4" />,
  ];

  return (
    <section id="experience" className="bg-[#0E3B2D] py-20 lg:py-28 text-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0.92, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050] mb-3">
            The Bengaluru Way
          </span>
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold uppercase text-white">
            The Polished Path
            <br />
            to Tradition
          </h2>
          <div
            className="mx-auto my-4 h-0.5 w-16"
            style={{ background: 'linear-gradient(90deg, transparent, #C9A050, transparent)' }}
          />
          <p className="mx-auto max-w-xl text-sm sm:text-base text-white/65">
            Quick darshini energy paired with unhurried authenticity — freshly griddled dosas, pure ghee podi idlis, and warm Raipur hospitality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left 4 Feature Rows */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {EXPERIENCE_FEATURES.map((feat, idx) => (
              <div
                key={feat.title}
                className="group flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-6 py-4 transition-all duration-300 hover:translate-x-1.5 hover:border-[#C9A050]/45 hover:bg-white/10"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C9A050]/15 text-[#C9A050] transition-colors duration-300 group-hover:bg-[#C9A050] group-hover:text-[#0A2D22]">
                  {icons[idx]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-white">
                    {feat.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/60">{feat.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Live Kitchen Feature Photo with Lightbox Zoom */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onOpenLightbox(GALLERY_PHOTOS, 1)}
              className="group relative block w-full overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-[#C9A050]"
            >
              <img
                src={REAL_PHOTOS.openLiveKitchen}
                alt="Live tawa kitchen at Cafe Bengaluru, Mahaveer Nagar"
                referrerPolicy="no-referrer"
                className="h-[340px] sm:h-[430px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 transition-colors duration-300 group-hover:bg-black/50">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#C9A050] text-[#0A2D22] shadow-[0_0_45px_rgba(201,160,80,0.4)] transition-transform duration-300 group-hover:scale-110">
                  <Expand className="h-6 w-6" />
                </span>
                <span className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                  Inside Our Open Tawa Kitchen
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
