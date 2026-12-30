import AdmissionsSection from '../sections/AdmissionsSection';

export default function AdmissionsPage({ onOpenBooking }) {
  return (
    <main>
      <AdmissionsSection onOpenBooking={onOpenBooking} />
    </main>
  );
}
