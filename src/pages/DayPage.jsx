import DailyRhythmSection from '../sections/DailyRhythmSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function DayPage({ onOpenBooking }) {
  return (
    <main>
      <DailyRhythmSection onOpenBooking={onOpenBooking} />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
