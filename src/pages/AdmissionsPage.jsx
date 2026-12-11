import AdmissionsSection from '../sections/AdmissionsSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function AdmissionsPage({ onOpenBooking }) {
  return (
    <main>
      <AdmissionsSection onOpenBooking={onOpenBooking} />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
