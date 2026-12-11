import HeroSection from '../sections/HeroSection';
import HomeOverviewSection from '../sections/HomeOverviewSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function HomePage({ onOpenBooking, onOpenStories }) {
  return (
    <main>
      <HeroSection onOpenBooking={onOpenBooking} onOpenStories={onOpenStories} />
      <HomeOverviewSection onOpenBooking={onOpenBooking} />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
