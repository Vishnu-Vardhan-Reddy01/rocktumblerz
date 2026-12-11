import PeopleExpertiseSection from '../sections/PeopleExpertiseSection';
import FinalCTASection from '../sections/FinalCTASection';

export default function PeoplePage({ onOpenBooking }) {
  return (
    <main>
      <PeopleExpertiseSection />
      <FinalCTASection onOpenBooking={onOpenBooking} />
    </main>
  );
}
