import SixFoundationsSection from '../sections/SixFoundationsSection';
import ChildUnderstandingSection from '../sections/ChildUnderstandingSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function CurriculumPage({ onOpenBooking }) {
  return (
    <main>
      <SixFoundationsSection />
      <ChildUnderstandingSection />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
