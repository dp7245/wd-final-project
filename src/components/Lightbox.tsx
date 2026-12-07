import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/cafeData';

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ photos, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null && photos.length > 0;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const current = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
      className="fixed inset-0 z-[9900] flex items-center justify-center bg-black/92 p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="fixed top-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A050] text-[#0A2D22] transition-transform duration-200 hover:scale-110 hover:rotate-90"
      >
        <X className="h-5 w-5" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % photos.length);
            }}
            aria-label="Next photo"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#C9A050] hover:bg-[#C9A050] hover:text-[#0A2D22]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] max-w-[90vw] flex-col items-center"
      >
        <img
          src={current.src}
          alt={current.caption}
          referrerPolicy="no-referrer"
          className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
        />
        <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.14em] text-white/75">
          {current.caption} · {activeIndex + 1} / {photos.length}
        </p>
      </div>
    </div>
  );
}
