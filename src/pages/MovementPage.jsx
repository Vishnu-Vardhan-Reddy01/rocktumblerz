import MovementMattersSection from '../sections/MovementMattersSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function MovementPage({ onOpenBooking }) {
  return (
    <main>
      <MovementMattersSection />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
