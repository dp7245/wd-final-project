import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cafeData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#heritage' },
  { label: 'Menu', href: '#menu' },
  { label: 'Catering', href: '#catering' },
  { label: 'Visit Us', href: '#visit' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      const ids = ['home', 'visit', 'catering', 'menu', 'heritage', 'contact'];
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="mainNav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F0ECE3]/95 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(0,0,0,0.16)]'
          : 'bg-[#0A2D22]/90 lg:bg-transparent py-3.5 lg:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark / Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A050]"
          aria-label="Cafe Bengaluru Home"
        >
          <img
            src={BUSINESS_INFO.logo}
            alt="Cafe Bengaluru"
            referrerPolicy="no-referrer"
            className={`h-9 sm:h-11 w-auto object-contain transition-all duration-300 ${
              scrolled ? 'brightness-100' : 'brightness-0 invert'
            }`}
          />
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const targetId = link.href.replace('#', '');
            const isActive = activeSection === targetId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-underline-link text-[12px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A050] ${
                  scrolled
                    ? isActive
                      ? 'active text-[#C9A050]'
                      : 'text-[#1A1A1A] hover:text-[#C9A050]'
                    : isActive
                      ? 'active text-[#C9A050]'
                      : 'text-white/90 hover:text-[#C9A050]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#C9A050] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A2D22] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E8C88A] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A050]"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
              scrolled
                ? 'border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A2D22] px-6 py-5 shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 transition-colors hover:text-[#C9A050]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#C9A050] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0A2D22]"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
