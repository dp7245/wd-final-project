import { useState } from 'react';
import { CateringAndGallery } from './components/CateringAndGallery';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { Lightbox } from './components/Lightbox';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReviewsContactFooter } from './components/ReviewsContactFooter';
import { ExperienceSection, StorySection } from './components/StoryAndExperience';
import { VisitAndDifference } from './components/VisitAndDifference';
import type { GalleryPhoto } from './data/cafeData';

export default function App() {
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenLightbox = (photos: GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1A1A] selection:bg-[#C9A050] selection:text-[#0A2D22]">
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection />
        <VisitAndDifference />
        <CateringAndGallery onOpenLightbox={handleOpenLightbox} />
        <StorySection onOpenLightbox={handleOpenLightbox} />
        <MenuSection onOpenLightbox={handleOpenLightbox} />
        <ExperienceSection onOpenLightbox={handleOpenLightbox} />
        <ReviewsContactFooter onOpenLightbox={handleOpenLightbox} />
      </main>

      <Lightbox
        photos={lightboxPhotos}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
