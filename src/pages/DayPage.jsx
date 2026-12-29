import DailyRhythmSection from '../sections/DailyRhythmSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function DayPage({ onOpenBooking }) {
  return (
    <main>
      <DailyRhythmSection />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
