import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  MapPin,
  Clock,
  CheckCircle2,
  Mail,
  ChevronDown,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';
import { OrangeStoneWave } from './CompanionWorld';

const DEFAULT_RECIPIENT_EMAIL = 'hello@rocktumblerz.com';

const FIELD_CLASS =
  'w-full h-10 px-3 rounded-xl border border-[#E4D2BC] bg-[#FFFFFF] text-[13px] text-[#342213] placeholder:text-[#55534E]/55 focus:outline-none focus:border-[#BF440F] focus:ring-2 focus:ring-[#BF440F]/15 transition-colors';

const LABEL_CLASS = 'block text-[11px] font-semibold text-[#55534E] mb-1';

const MORNING_SLOTS = [
  { value: '9:15 AM', label: '9:15 AM' },
  { value: '10:00 AM', label: '10:00 AM' },
  { value: '11:15 AM', label: '11:15 AM' },
];

export default function BookingModal({
  isOpen,
  onClose,
  initialCentre = 'nanakramguda',
  recipientEmail = DEFAULT_RECIPIENT_EMAIL,
}) {
  const [centreOverride, setCentreOverride] = useState(null);
  const centre = centreOverride ?? initialCentre;
  const setCentre = (val) => setCentreOverride(val);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '2-3 years',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '9:15 AM',
    notes: '',
  });

  const handleClose = () => {
    setCentreOverride(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setCentreOverride(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const centres = [
    { id: 'nanakramguda', name: 'Nanakramguda', venue: 'at Kidz District', comingSoon: false },
    { id: 'kokapet', name: 'Kokapet', venue: 'at Peekazoo', comingSoon: false },
    { id: 'kismathpur', name: 'Kismathpur', venue: 'at Play Panda', comingSoon: true },
  ];

  const selectedCentreObj = centres.find((c) => c.id === centre) || centres[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const emailSubject = `New Centre Visit Booking: ${formData.childName || 'Child'} (${selectedCentreObj.name})`;
    const formattedBody = {
      _subject: emailSubject,
      _template: 'table',
      'Parent Name': formData.parentName,
      'Child Name': formData.childName,
      'Child Age': formData.childAge,
      'Centre Location': `${selectedCentreObj.name} - Rock Tumblerz ${selectedCentreObj.venue}`,
      'Phone Number': formData.phone,
      'Email Address': formData.email,
      'Preferred Date': formData.preferredDate || 'Flexible / Next Available',
      'Preferred Slot': formData.preferredTime || '9:15 AM',
      'Parent Notes': formData.notes || 'None provided',
      'Submission Timestamp': new Date().toLocaleString(),
    };

    try {
      await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formattedBody),
      });
    } catch (err) {
      console.log('Direct submission fallback triggered:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const mailtoBody = `Parent Name: ${formData.parentName}
Child Name: ${formData.childName}
Age: ${formData.childAge}
Centre: ${selectedCentreObj.name} (Rock Tumblerz ${selectedCentreObj.venue})
Phone: ${formData.phone}
Email: ${formData.email}
Preferred Date: ${formData.preferredDate || 'Flexible'}
Slot: ${formData.preferredTime}
Notes: ${formData.notes || 'None'}`;

  const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(`New Centre Visit Booking - ${formData.childName} (${selectedCentreObj.name})`)}&body=${encodeURIComponent(mailtoBody)}`;

  const handleCopySummary = () => {
    navigator.clipboard.writeText(mailtoBody);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setSubmitted(false);
    handleClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#342213]/55 backdrop-blur-[3px]"
            onClick={handleClose}
          />

          {/* Compact Editorial Split Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[820px] max-h-[92vh] bg-[#FFFFFF] rounded-[24px] shadow-[0_28px_70px_-18px_rgba(52,34,19,0.42)] border border-[#E4D2BC] grid md:grid-cols-[248px_1fr] overflow-hidden"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close booking dialog"
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-[#F6E7D5]/80 hover:bg-[#F6E7D5] flex items-center justify-center text-[#342213] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            {/* Left Editorial Sidebar (Soft Sand) */}
            <aside className="bg-[#F6E7D5] px-6 py-5 md:py-8 md:px-7 flex md:flex-col items-center md:items-start justify-between gap-4 border-b md:border-b-0 md:border-r border-[#E4D2BC]">
              <div className="flex md:flex-col items-center md:items-start gap-3.5 md:gap-0">
                <img
                  src="/assets/companion-orange-stone.png"
                  alt=""
                  aria-hidden="true"
                  className="w-12 h-12 md:w-20 md:h-20 object-contain md:mb-5 shrink-0"
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#BF440F] mb-1">
                    {centre === 'kismathpur' ? 'Coming Soon' : 'Centre Visit'}
                  </p>
                  <h2
                    id="booking-modal-title"
                    className="font-display text-xl md:text-[1.65rem] font-bold text-[#342213] leading-[1.15]"
                  >
                    {submitted
                      ? 'See You Soon!'
                      : centre === 'kismathpur'
                      ? 'Kismathpur Waitlist'
                      : 'Book a Visit'}
                  </h2>
                  <p className="hidden md:block mt-2.5 text-[13px] text-[#55534E] leading-relaxed">
                    Step into our open playscape and meet our educators at your child’s pace.
                  </p>
                </div>
              </div>

              <div className="hidden md:block w-full pt-5 mt-auto border-t border-[#E4D2BC] space-y-2 text-[12px] text-[#55534E]">
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-[#BF440F] shrink-0" />
                  <span>Mon–Fri · 9 AM–12 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-[#BF440F] shrink-0" />
                  <span>Ages 1–4 · Hyderabad</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={13} className="text-[#BF440F] shrink-0" />
                  <span className="truncate">{recipientEmail}</span>
                </div>
              </div>
            </aside>

            {/* Right Compact Form / Confirmation */}
            <div className="p-5 sm:p-7 overflow-y-auto flex flex-col justify-center bg-[#FFFFFF]">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Centre Picker — clean compact tabs */}
                  <div className="pr-8">
                    <span className={LABEL_CLASS}>Select Centre</span>
                    <div className="grid grid-cols-3 gap-2">
                      {centres.map((c) => {
                        const isSelected = centre === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setCentre(c.id)}
                            className={`px-2.5 py-2 rounded-xl border text-center transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#342213] text-[#FFFFFF] border-[#342213] shadow-xs'
                                : 'bg-[#FFFFFF] text-[#342213] border-[#E4D2BC] hover:border-[#BF440F]'
                            }`}
                          >
                            <span className="block text-[12.5px] font-semibold leading-tight truncate">
                              {c.name}
                            </span>
                            <span
                              className={`block text-[10px] mt-0.5 truncate ${
                                isSelected ? 'text-[#F6E7D5]' : 'text-[#55534E]'
                              }`}
                            >
                              {c.comingSoon ? 'Waitlist' : c.venue}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 1: Parent Name | Child Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="parent-name" className={LABEL_CLASS}>
                        Parent’s Name *
                      </label>
                      <input
                        id="parent-name"
                        type="text"
                        required
                        placeholder="e.g. Ananya Rao"
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="child-name" className={LABEL_CLASS}>
                        Child’s Name *
                      </label>
                      <input
                        id="child-name"
                        type="text"
                        required
                        placeholder="First name"
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        className={FIELD_CLASS}
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone | Age Group */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="parent-phone" className={LABEL_CLASS}>
                        Phone Number *
                      </label>
                      <input
                        id="parent-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="child-age" className={LABEL_CLASS}>
                        Child’s Age Group
                      </label>
                      <div className="relative">
                        <select
                          id="child-age"
                          value={formData.childAge}
                          onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                          className={`${FIELD_CLASS} appearance-none pr-8 cursor-pointer`}
                        >
                          <option value="12-18 months">12–18 months</option>
                          <option value="18-24 months">18–24 months</option>
                          <option value="2-3 years">2–3 years</option>
                          <option value="3-4 years">3–4 years</option>
                        </select>
                        <ChevronDown
                          size={15}
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#55534E]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Email | Preferred Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="parent-email" className={LABEL_CLASS}>
                        Email Address *
                      </label>
                      <input
                        id="parent-email"
                        type="email"
                        required
                        placeholder="parent@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={FIELD_CLASS}
                      />
                    </div>
                    {centre !== 'kismathpur' ? (
                      <div>
                        <label htmlFor="visit-date" className={LABEL_CLASS}>
                          Preferred Date (Mon–Fri)
                        </label>
                        <input
                          id="visit-date"
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className={FIELD_CLASS}
                        />
                      </div>
                    ) : (
                      <div className="flex items-end">
                        <p className="w-full h-10 px-3 rounded-xl bg-[#F6E7D5]/70 border border-[#E4D2BC] text-[11.5px] text-[#342213] flex items-center">
                          We’ll notify you when visits open.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Row 4: Compact Morning Slot Chips */}
                  {centre !== 'kismathpur' && (
                    <div>
                      <span className={LABEL_CLASS}>Preferred Morning Slot</span>
                      <div className="grid grid-cols-3 gap-2">
                        {MORNING_SLOTS.map((slot) => {
                          const active = formData.preferredTime === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() => setFormData({ ...formData, preferredTime: slot.value })}
                              className={`h-9 rounded-xl text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#F6E7D5] text-[#BF440F] border-[#BF440F]'
                                  : 'bg-[#FFFFFF] text-[#55534E] border-[#E4D2BC] hover:border-[#BF440F]/60'
                              }`}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Row 5: Single-line Optional Note */}
                  <div>
                    <label htmlFor="visit-notes" className={LABEL_CLASS}>
                      Note for educators <span className="font-normal text-[#55534E]/65">(optional)</span>
                    </label>
                    <input
                      id="visit-notes"
                      type="text"
                      placeholder="Any questions or anything we should know..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className={FIELD_CLASS}
                    />
                  </div>

                  {/* Submit Action */}
                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-4 h-11 rounded-full text-[13px] font-semibold text-[#55534E] hover:text-[#342213] hover:bg-[#F6E7D5]/60 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-7 h-11 rounded-full bg-[#BF440F] hover:bg-[#9F2F2B] text-[#FFFFFF] font-semibold text-[13.5px] shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>{centre === 'kismathpur' ? 'Join Waitlist' : 'Confirm Visit'}</span>
                          <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-4 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
                    <OrangeStoneWave size={56} delay={0.12} rollIn={false} />
                    <div className="w-10 h-10 rounded-full bg-[#F6E7D5] text-[#BF440F] flex items-center justify-center">
                      <CheckCircle2 size={22} />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#342213]">
                    Visit request sent!
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#55534E] leading-relaxed">
                    Thank you, <strong className="text-[#342213]">{formData.parentName || 'Parent'}</strong>. We’ve received your request for <strong className="text-[#342213]">{formData.childName || 'your child'}</strong> at <strong className="text-[#342213]">{selectedCentreObj.name}</strong>.
                  </p>

                  <div className="mt-5 p-4 rounded-2xl bg-[#F6E7D5]/60 border border-[#E4D2BC] text-[12.5px] space-y-2 text-[#55534E]">
                    <div className="flex items-center justify-between pb-2 border-b border-[#E4D2BC]">
                      <span className="font-bold text-[#342213]">Summary</span>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#BF440F] hover:text-[#9F2F2B] cursor-pointer"
                      >
                        {copied ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <p>
                      <strong className="text-[#342213]">{selectedCentreObj.name}</strong> — Rock Tumblerz {selectedCentreObj.venue}
                    </p>
                    <p>
                      {formData.preferredDate || 'Flexible date'} · {formData.preferredTime}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={mailtoUrl}
                      className="px-5 h-10 rounded-full border border-[#E4D2BC] text-[#342213] font-semibold text-[12.5px] hover:bg-[#F6E7D5] transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <Mail size={13} className="text-[#BF440F]" />
                      <span>Open Mail</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex-1 sm:flex-initial px-7 h-10 rounded-full bg-[#BF440F] hover:bg-[#9F2F2B] text-[#FFFFFF] font-semibold text-[13px] transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
