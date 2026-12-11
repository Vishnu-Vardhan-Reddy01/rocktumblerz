import FAQSection from '../sections/FAQSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function FAQPage({ onOpenBooking }) {
  return (
    <main>
      <FAQSection />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
