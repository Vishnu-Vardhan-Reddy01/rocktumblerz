import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PHILOSOPHY_PAGE, BRAND } from '../data/content';
import { FadeUp, FloatingPebblesStage } from '../components/Playful3D';
import { ButterflyDrift } from '../components/CompanionWorld';

const discoveryMoments = [
  {
    id: 'climb',
    label: 'A Climb',
    image: '/assets/movement-climbing.jpg',
    imageAlt: 'Young child climbing a green indoor turf slope with blue holds',
    text: 'Offers opportunities to develop coordination and confidence.',
  },
  {
    id: 'obstacle',
    label: 'An Obstacle',
    photoTitle: 'Child navigating an obstacle course',
    text: 'Becomes a problem to solve.',
  },
  {
    id: 'conversation',
    label: 'A Conversation',
    image: '/assets/philosophy-conversation.jpg',
    imageAlt: 'Toddlers sitting together in a circle sharing wooden musical instruments',
    text: 'Becomes an opportunity to communicate, listen and connect.',
  },
];

function PhotoPlacement({ title, note = 'Use an actual RT photograph', aspect = 'aspect-[4/3]', surface = 'white' }) {
  const bg = surface === 'sand' ? 'bg-[#F6E7D5]' : 'bg-[#FFFFFF]';
  return (
    <div
      className={`w-full ${aspect} rounded-2xl ${bg} border border-[#E4D2BC] flex flex-col items-center justify-center text-center px-6 py-8 select-none shadow-xs`}
    >
      <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#BF440F] mb-2">
        Photo Placement
      </span>
      <p className="font-display text-[1.15rem] sm:text-[1.3rem] font-medium text-[#342213] leading-snug max-w-[230px]">
        {title}
      </p>
      <p className="mt-2.5 text-[12px] text-[#55534E]">{note}</p>
    </div>
  );
}

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 overflow-hidden">
      <FloatingPebblesStage />

      {/* Top Hero Band */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 relative z-10">
        <FadeUp>
          <div className="text-center mb-14 sm:mb-16">
            <h1 className="font-display text-[2.45rem] sm:text-[3.35rem] lg:text-[3.75rem] font-bold text-[#342213] leading-[1.08] tracking-tight">
              {PHILOSOPHY_PAGE.label}
            </h1>
            <span
              aria-hidden="true"
              className="block mx-auto mt-3.5 w-14 h-[3px] rounded-full bg-[#BF440F]"
            />
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <FadeUp delay={0.05}>
              <h2 className="font-display text-[1.95rem] sm:text-[2.45rem] font-semibold text-[#BF440F] leading-[1.15]">
                {PHILOSOPHY_PAGE.headline}
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="mt-5 font-display italic text-[1.18rem] sm:text-[1.32rem] text-[#342213] leading-relaxed">
                {PHILOSOPHY_PAGE.hook}
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="mt-5 space-y-4 text-[15.5px] text-[#55534E] leading-[1.82]">
                <p>{PHILOSOPHY_PAGE.paragraphs[0]}</p>
                <p>{PHILOSOPHY_PAGE.paragraphs[1]}</p>
                <p className="font-bold text-[#342213]">{PHILOSOPHY_PAGE.paragraphs[2]}</p>
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-6 relative">
            <FadeUp delay={0.12}>
              <div>
                <ButterflyDrift
                  size={44}
                  delay={0.6}
                  className="hidden md:block absolute -top-7 -right-5 z-20"
                />
                <div className="rounded-2xl overflow-hidden border border-[#F6E7D5] shadow-md aspect-[4/3] bg-[#F6E7D5]">
                  <img
                    src="/assets/philosophy-hero.jpg"
                    alt="Joyful toddler running across the open green playscape at Rock Tumblerz"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-center text-[13px] font-display italic text-[#55534E]">
                  Open playscape. Not conventional classrooms.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* An Environment Built for Discovery (Soft Sand) */}
      <div className="bg-[#F6E7D5] border-t border-b border-[#E4D2BC] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
              <h2 className="font-display text-[2rem] sm:text-[2.6rem] font-bold text-[#342213] mb-4">
                An Environment Built for Discovery
              </h2>
              <p className="text-[15.5px] text-[#55534E] leading-[1.82]">
                {PHILOSOPHY_PAGE.paragraphs[3]}
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {discoveryMoments.map((m, idx) => (
              <FadeUp key={m.id} delay={idx * 0.07}>
                <div className="text-center">
                  {m.image ? (
                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#E4D2BC] shadow-xs bg-[#FFFFFF]">
                      <img
                        src={m.image}
                        alt={m.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <PhotoPlacement
                      title={m.photoTitle}
                      aspect="aspect-[4/3]"
                      surface="white"
                    />
                  )}
                  <h3 className="font-display text-[1.45rem] sm:text-[1.6rem] font-semibold text-[#BF440F] mt-5 mb-2">
                    {m.label}
                  </h3>
                  <p className="text-[14.5px] text-[#55534E] leading-[1.7] max-w-[260px] mx-auto">
                    {m.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* Play & Purposeful Teaching (Pure White) */}
      <div className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeUp delay={0.06} className="lg:col-span-5">
              <div className="w-full aspect-square rounded-2xl overflow-hidden border border-[#F6E7D5] shadow-md bg-[#F6E7D5]">
                <img
                  src="/assets/philosophy-teaching.jpg"
                  alt="Smiling preschool educator gently guiding a toddler stacking wooden rings"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-7">
              <div>
                <h2 className="font-display text-[2rem] sm:text-[2.5rem] font-bold text-[#342213] mb-5">
                  Play & Purposeful Teaching
                </h2>
                <div className="space-y-4 text-[15.5px] text-[#55534E] leading-[1.82]">
                  <p>{PHILOSOPHY_PAGE.paragraphs[5]}</p>
                  <p className="font-bold text-[#BF440F]">{PHILOSOPHY_PAGE.paragraphs[6]}</p>
                  <p>{PHILOSOPHY_PAGE.paragraphs[7]}</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Closing Quote & Mantra Band */}
      <div className="bg-[#F6E7D5] border-t border-[#E4D2BC] py-12 sm:py-14 px-5 text-center">
        <FadeUp>
          <blockquote className="font-display text-[1.5rem] sm:text-[2rem] font-medium text-[#342213] max-w-3xl mx-auto leading-snug">
            {PHILOSOPHY_PAGE.quote}
          </blockquote>
          <p className="mt-4 text-[13.5px] font-bold text-[#BF440F] tracking-wide">
            {BRAND.mantra}
          </p>
        </FadeUp>
      </div>

      {/* Bottom Prev / Next Navigation */}
      <div className="bg-[#FFFFFF] border-t border-[#F6E7D5] py-6 sm:py-7">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14.5px]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-medium text-[#55534E] hover:text-[#342213] transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/movement"
            className="inline-flex items-center gap-2 font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
          >
            <span>Next: Why Movement Matters</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
