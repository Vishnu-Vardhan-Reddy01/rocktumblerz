import PhilosophySection from '../sections/PhilosophySection';
import FinalCTASection from '../sections/FinalCTASection';

export default function PhilosophyPage({ onOpenBooking }) {
  return (
    <main>
      <PhilosophySection />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
