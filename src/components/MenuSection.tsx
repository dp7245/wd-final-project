import { useState } from 'react';
import { BookOpen, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import {
  MENU_CARD_PAGES,
  MENU_ITEMS,
  type GalleryPhoto,
  type MenuCategory,
} from '../data/cafeData';

const CATEGORIES: MenuCategory[] = [
  'All',
  'Benne & Set Dose',
  'Thatte & Special Idli',
  'Idli, Vade & Upma',
  'Uttapam & Rice',
  'Sweets & Beverages',
];

interface MenuSectionProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function MenuSection({ onOpenLightbox }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="bg-[#F0ECE3] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0.92, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C9A050] mb-3">
            Taste of South
          </span>
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold uppercase text-[#1A1A1A]">
            Our Signature Menu
          </h2>
          <div
            className="mx-auto my-4 h-0.5 w-16"
            style={{ background: 'linear-gradient(90deg, transparent, #C9A050, transparent)' }}
          />
          <p className="mx-auto max-w-xl text-[15px] text-[#6B6B6B]">
            Freshly fermented Karnataka batters, pure Nandini ghee, and aromatic filter coffee — prepared live every day in Mahaveer Nagar.
          </p>
        </motion.div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 ${
                  active
                    ? 'bg-[#0E3B2D] text-[#C9A050] shadow-md'
                    : 'bg-white text-[#1A1A1A]/70 hover:bg-white/90 hover:text-[#1A1A1A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clean Menu Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-[22px] border border-black/5 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
            >
              {item.photo && (
                <div className="relative h-52 overflow-hidden bg-[#F0ECE3]">
                  <img
                    src={item.photo}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-[0.03em] text-[#1A1A1A]">
                      {item.name}
                    </h3>
                    <span className="font-body text-base font-bold tabular-nums text-[#0E3B2D] shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6B6B6B]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-black/5 pt-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                  <span className="text-[#C9A050]">{item.category}</span>
                  {item.mustTry && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0E3B2D]">House Favourite</span>
                    </>
                  )}
                  {item.jain && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Jain Available</span>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full Menu Card CTA Banner (adapted directly from Sashwatha's dark green menu CTA banner) */}
        <div className="mt-14 rounded-[28px] bg-[#0E3B2D] p-8 sm:p-12 text-white shadow-[0_30px_70px_rgba(0,0,0,0.18)]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C9A050]">
                Official Printed Menu Cards
              </span>
              <h3 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold uppercase text-white">
                Browse All <em className="font-accent italic font-semibold normal-case text-[#C9A050]">35+ Signature Dishes</em>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/70">
                Inspect our full 4-page printed menu card from Cafe Bengaluru, complete with Jain (J) options and spice add-ons.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenLightbox(MENU_CARD_PAGES, 1)}
                className="btn-gold-sweep inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  View Menu Card <BookOpen className="h-4 w-4" />
                </span>
              </button>
              <a
                href="#visit"
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-white/35 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#C9A050] hover:text-[#C9A050]"
              >
                Visit Us <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
