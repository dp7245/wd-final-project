import { Clock, Coffee, Flame, Leaf, MapPin, Navigation, Phone, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, DIFFERENCE_CARDS, HERO_MEDIA, REAL_PHOTOS } from '../data/cafeData';

function DifferenceIcon({ name }: { name: 'flame' | 'coffee' | 'leaf' | 'sparkles' }) {
  switch (name) {
    case 'flame':
      return <Flame className="h-5 w-5" />;
    case 'coffee':
      return <Coffee className="h-5 w-5" />;
    case 'leaf':
      return <Leaf className="h-5 w-5" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" />;
  }
}

export function VisitAndDifference() {
  return (
    <>
      {/* Visit / Location Section */}
      <section id="visit" className="bg-[#FAF8F3] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0.92, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050] mb-3">
              Find Your Table
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold uppercase text-[#1A1A1A]">
              Visit Cafe Bengaluru
            </h2>
            <div
              className="mx-auto my-4 h-0.5 w-16"
              style={{ background: 'linear-gradient(90deg, transparent, #C9A050, transparent)' }}
            />
            <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E3B2D]">
              <Clock className="h-3.5 w-3.5 text-[#C9A050]" />
              <span>{BUSINESS_INFO.hours}</span>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {/* Flagship Location Card */}
            <div className="group relative h-[430px] sm:h-[470px] overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.14)]">
              <img
                src={HERO_MEDIA.cafeInterior}
                alt="Cafe Bengaluru dining space at Mahaveer Nagar Chowk, Raipur"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(10, 45, 34, 0.95) 10%, rgba(10, 45, 34, 0.55) 55%, rgba(0, 0, 0, 0.15) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-7 sm:p-9 text-white">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C9A050]">
                  Flagship Raipur Outlet
                </span>
                <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                  Mahaveer Nagar Chowk
                </h3>
                <p className="mt-2.5 text-sm text-white/80 max-w-md leading-relaxed">
                  {BUSINESS_INFO.addressFull}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/85">
                  <a
                    href={`tel:${BUSINESS_INFO.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#C9A050] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C9A050]" />
                    <span className="tabular-nums">{BUSINESS_INFO.phonePrimary}</span>
                  </a>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#C9A050]" />
                    <span>Ring Road No. 1</span>
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold-sweep inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    <span className="relative z-10 inline-flex items-center gap-2">
                      Get Directions <Navigation className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Open Kitchen & Darshini Atmosphere Card */}
            <div className="group relative h-[430px] sm:h-[470px] overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.14)]">
              <img
                src={REAL_PHOTOS.openLiveKitchen}
                alt="Cafe Bengaluru open live tawa kitchen with master dosa chef"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0, 0, 0, 0.94) 10%, rgba(0, 0, 0, 0.5) 55%, rgba(0, 0, 0, 0.15) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-7 sm:p-9 text-white">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C9A050]">
                  Darshini Speed · Pure Hygiene
                </span>
                <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                  Live Tawa & Takeaway
                </h3>
                <p className="mt-2.5 text-sm text-white/80 max-w-md leading-relaxed">
                  Walk in for morning filter coffee after our daily pooja, family tiffin dinners, or crisp packed parcels ready in minutes.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-white/85">
                  <span>100% Pure Veg</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>Jain (J) Dishes</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="tabular-nums">Landline: {BUSINESS_INFO.phoneSecondary}</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:border-[#C9A050] hover:text-[#C9A050]"
                  >
                    Explore Full Menu
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Cafe Bengaluru Difference */}
      <section className="bg-[#F0ECE3] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0.92, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-14"
          >
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050] mb-3">
              What Sets Us Apart
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold uppercase text-[#1A1A1A]">
              The Cafe Bengaluru Difference
            </h2>
            <div
              className="mx-auto my-4 h-0.5 w-16"
              style={{ background: 'linear-gradient(90deg, transparent, #C9A050, transparent)' }}
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENCE_CARDS.map((card) => (
              <div
                key={card.title}
                className="group relative h-[380px] overflow-hidden rounded-[28px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)]"
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0, 0, 0, 0.92) 8%, rgba(0, 0, 0, 0.42) 60%, transparent 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 z-10 p-7 text-white">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A050]/50 bg-[#C9A050]/20 text-[#C9A050] backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#C9A050] group-hover:text-[#0A2D22]">
                    <DifferenceIcon name={card.iconName} />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
