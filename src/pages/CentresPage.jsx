import CentresSection from '../sections/CentresSection';

export default function CentresPage({ onOpenBooking }) {
  return (
    <main>
      <CentresSection onOpenBooking={onOpenBooking} />
    </main>
  );
}
