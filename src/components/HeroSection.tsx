import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { HERO_SLIDES, STATS_BAR } from '../data/cafeData';

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <>
      <section
        id="home"
        className="relative h-screen min-h-[680px] max-h-[960px] w-full overflow-hidden bg-[#0A2D22]"
      >
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.imageAlt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover ${
                  isActive ? 'animate-ken-burns' : 'scale-105'
                }`}
              />
            </div>
          );
        })}

        {/* Measured Diagonal Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2]"
          style={{
            background:
              'linear-gradient(135deg, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.56) 46%, rgba(0, 0, 0, 0.28) 100%)',
          }}
        />

        {/* Hero Foreground Copy */}
        <div className="relative z-[3] flex h-full items-center">
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 pt-16">
            <div className="max-w-[780px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050]">
                {current.eyebrow}
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.75rem,6.5vw,5.4rem)] font-bold uppercase leading-[1.03] text-white">
                {current.titlePrefix}
                <em className="font-accent italic font-semibold normal-case text-[#C9A050]">
                  {current.titleHighlight}
                </em>
                {current.titleSuffix}
              </h1>

              <p className="mt-5 max-w-[540px] text-base sm:text-lg leading-relaxed text-white/85">
                {current.subtitle}
              </p>

              <p className="mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/70">
                <MapPin className="h-3.5 w-3.5 text-[#C9A050] shrink-0" />
                <span>In Front of Udyog Bhawan · Mahaveer Nagar Chowk · Raipur</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={current.primaryCta.href}
                  className="btn-gold-sweep inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {current.primaryCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>

                <a
                  href={current.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-all duration-300 hover:border-[#C9A050] hover:text-[#C9A050] hover:-translate-y-0.5"
                >
                  {current.secondaryCta.label}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Prev / Next Arrows */}
        <div className="hidden md:flex absolute right-8 bottom-10 z-[4] items-center gap-3">
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            aria-label="Previous hero slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm transition-colors hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next hero slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm transition-colors hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-5 sm:left-8 lg:left-auto lg:right-36 z-[4] flex items-center gap-2.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeSlide ? 'w-8 bg-[#C9A050]' : 'w-3 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Vertical Scroll Indicator */}
        <div
          aria-hidden="true"
          className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-[4] flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45"
        >
          <span>Scroll</span>
          <div className="h-8 w-px bg-white/15 overflow-hidden">
            <div className="h-full w-full bg-[#C9A050] animate-scroll-line" />
          </div>
        </div>
      </section>

      {/* Deep Pine Stats Bar */}
      <div className="bg-[#0A2D22] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-8 md:flex md:items-center md:justify-between md:gap-6">
            {STATS_BAR.map((stat, idx) => (
              <div key={stat.label} className="contents">
                <div className="text-center flex-1">
                  <span className="block font-display text-4xl sm:text-5xl font-bold uppercase tabular-nums text-[#C9A050] leading-none">
                    {stat.display}
                  </span>
                  <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                    {stat.label}
                  </span>
                </div>
                {idx < STATS_BAR.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:block h-14 w-px bg-white/10 shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
