import CentresSection from '../sections/CentresSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function CentresPage({ onOpenBooking }) {
  return (
    <main>
      <CentresSection onOpenBooking={onOpenBooking} />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
