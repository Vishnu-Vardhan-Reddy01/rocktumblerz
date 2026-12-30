import HeroSection from '../sections/HeroSection';
import HomeOverviewSection from '../sections/HomeOverviewSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function HomePage({ onOpenBooking }) {
  return (
    <main>
      <HeroSection onOpenBooking={onOpenBooking} />
      <HomeOverviewSection />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
