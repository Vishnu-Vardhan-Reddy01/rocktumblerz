import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, HeartHandshake } from 'lucide-react';
import { ADMISSIONS_DATA } from '../data/content';
import { FadeUp } from '../components/Playful3D';
import { BirdArrive } from '../components/CompanionWorld';

const transitionStages = [
  {
    id: 'welcome',
    badge: 'Stage 01',
    title: 'Explore Together',
    desc: 'Parents and caregivers are welcome to stay with their children throughout the morning as they become familiar with new surroundings, educators and routines.',
  },
  {
    id: 'gradual',
    badge: 'Stage 02',
    title: 'Gradual Transition',
    desc: 'Some children feel comfortable exploring from the beginning, while others benefit from a gradual transition before attending independently.',
  },
  {
    id: 'comfort',
    badge: 'Stage 03',
    title: 'At Each Child’s Pace',
    desc: 'Our educators provide reassurance and support at a pace that respects each child’s comfort and individual needs.',
  },
];

export default function AdmissionsSection({ onOpenBooking }) {
  const [stageIdx, setStageIdx] = useState(0);
  const currentStage = transitionStages[stageIdx];

  return (
    <section id="admissions" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 overflow-hidden">
      {/* Header + Top Split */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20">
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h1 className="font-display text-[2.45rem] sm:text-[3.35rem] lg:text-[3.75rem] font-bold text-[#342213] leading-[1.08] tracking-tight">
              {ADMISSIONS_DATA.label}
            </h1>
            <span
              aria-hidden="true"
              className="block mx-auto mt-3.5 w-14 h-[3px] rounded-full bg-[#BF440F]"
            />
            <p className="mt-5 font-display text-[1.35rem] sm:text-[1.75rem] font-semibold text-[#BF440F] leading-snug">
              {ADMISSIONS_DATA.headline}
            </p>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <FadeUp delay={0.08}>
              <div className="space-y-4 text-[15.5px] text-[#55534E] leading-[1.82]">
                <p>{ADMISSIONS_DATA.paragraphs[0]}</p>
                <p className="font-semibold text-[#342213]">{ADMISSIONS_DATA.paragraphs[1]}</p>
                <p>{ADMISSIONS_DATA.paragraphs[2]}</p>
              </div>
            </FadeUp>
          </div>

          {/* Right — Clean Editorial Programme at a Glance */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.12}>
              <div className="rounded-[26px] border border-[#E4D2BC] overflow-hidden bg-[#FFFFFF] shadow-xs">
                <div className="bg-[#342213] px-7 py-5">
                  <h2 className="font-display font-bold text-xl !text-[#FFFFFF]">
                    Programme at a Glance
                  </h2>
                </div>
                <div className="divide-y divide-[#F6E7D5]">
                  {ADMISSIONS_DATA.glance.map((item) => (
                    <div key={item.label} className="px-7 py-4 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#BF440F] shrink-0 pt-0.5">
                        {item.label}
                      </span>
                      <span className="text-[13.5px] font-medium text-[#342213] sm:text-right leading-relaxed">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Gentle Settling Process (Soft Sand Band) */}
      <div className="bg-[#F6E7D5] border-t border-b border-[#E4D2BC] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#BF440F] mb-2">
                  <HeartHandshake size={14} />
                  <span>Gentle Settling Process</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#342213]">
                  Supporting Your Child’s Pace
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {transitionStages.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`px-4 py-2 rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer border ${
                      stageIdx === idx
                        ? 'bg-[#342213] text-[#FFFFFF] border-[#342213]'
                        : 'bg-[#FFFFFF] text-[#55534E] border-[#E4D2BC] hover:border-[#BF440F]'
                    }`}
                  >
                    {s.badge}: {s.title}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="p-6 sm:p-8 rounded-[24px] border border-[#E4D2BC] bg-[#FFFFFF] flex flex-col sm:flex-row items-start sm:items-center gap-5"
              >
                <span className="px-4 py-2 rounded-full text-[11.5px] font-bold uppercase tracking-wider bg-[#BF440F] text-[#FFFFFF] shrink-0">
                  {currentStage.badge}
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#342213] mb-1">
                    {currentStage.title}
                  </h3>
                  <p className="text-[14.5px] text-[#55534E] leading-[1.78]">
                    {currentStage.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </FadeUp>
        </div>
      </div>

      {/* Your First Step (flat card — reliable button clicks) */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <FadeUp delay={0.08}>
          <div className="relative bg-[#342213] rounded-[32px] p-8 sm:p-12 text-center text-[#FFFFFF] shadow-[0_24px_55px_-20px_rgba(52,34,19,0.4)] overflow-hidden">
            <BirdArrive
              size={44}
              delay={0.35}
              withLeaf
              className="hidden sm:block absolute top-6 right-8"
            />
            <div className="relative z-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F6E7D5] mb-3">
                {ADMISSIONS_DATA.firstStep.title}
              </p>
              <h2 className="font-display text-2xl sm:text-[2.1rem] font-bold !text-[#FFFFFF] leading-snug max-w-2xl mx-auto mb-4">
                {ADMISSIONS_DATA.firstStep.desc}
              </h2>
              <p className="text-[14px] text-[#F6E7D5]/85 mb-8">
                {ADMISSIONS_DATA.firstStep.kismathpurNote}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.('nanakramguda')}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#BF440F] hover:bg-[#9F2F2B] text-[#FFFFFF] font-semibold text-[14px] shadow-sm transition-colors cursor-pointer"
                >
                  <Calendar size={15} />
                  <span>Book a Centre Visit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBooking?.('kismathpur')}
                  className="px-8 py-3.5 rounded-full border border-[#F6E7D5]/35 text-[#F6E7D5] font-semibold text-[14px] hover:bg-[#F6E7D5]/10 transition-colors cursor-pointer"
                >
                  Kismathpur Enquiries →
                </button>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
