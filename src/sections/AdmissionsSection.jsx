import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, HeartHandshake, Sparkles } from 'lucide-react';
import { ADMISSIONS_DATA } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  FloatingPebblesStage,
} from '../components/Playful3D';

const transitionStages = [
  {
    id: 'welcome',
    badge: 'Stage 01',
    title: 'Explore Together',
    desc: 'Parents and caregivers are welcome to stay with their children throughout the morning as they become familiar with new surroundings, educators and routines.',
    color: '#F2D58A',
  },
  {
    id: 'gradual',
    badge: 'Stage 02',
    title: 'Gradual Transition',
    desc: 'Some children feel comfortable exploring from the beginning, while others benefit from a gradual transition before attending independently.',
    color: '#E9A18A',
  },
  {
    id: 'comfort',
    badge: 'Stage 03',
    title: 'At Each Child’s Pace',
    desc: 'Our educators provide reassurance and support at a pace that respects each child’s comfort and individual needs.',
    color: '#A8B99A',
  },
];

export default function AdmissionsSection({ onOpenBooking }) {
  const [stageIdx, setStageIdx] = useState(0);
  const currentStage = transitionStages[stageIdx];

  return (
    <section id="admissions" className="relative bg-[#F9F6EF] pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <FadeUp>
          <SectionEyebrow label={ADMISSIONS_DATA.label} color="#F2D58A" />
        </FadeUp>

        {/* Top Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-6">
            <FadeUp delay={0.05}>
              <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.5rem] font-bold text-[#2B1E12] leading-[1.08] tracking-tight">
                {ADMISSIONS_DATA.headline}
              </h1>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="mt-6 space-y-4 text-[15.5px] text-[#5C4E38] leading-[1.82]">
                <p>{ADMISSIONS_DATA.paragraphs[0]}</p>
                <p className="font-medium text-[#2B1E12]">{ADMISSIONS_DATA.paragraphs[1]}</p>
                <p>{ADMISSIONS_DATA.paragraphs[2]}</p>
              </div>
            </FadeUp>
          </div>

          {/* Right — Programme at a Glance 3D Card */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.1}>
              <Tilt3D maxTilt={5} className="rounded-[32px]">
                <div className="clay-card rounded-[32px] border-2 border-[#E6DAC6] overflow-hidden bg-white">
                  <div className="bg-[#2B1E12] px-7 py-5 flex items-center justify-between">
                    <DepthLayer z={20}>
                      <h2 className="font-display font-bold text-xl text-white">
                        Programme at a Glance
                      </h2>
                    </DepthLayer>
                    <Sparkles size={16} className="text-[#F2D58A]" />
                  </div>
                  <div className="divide-y divide-[#EFE7D8]">
                    {ADMISSIONS_DATA.glance.map((item) => (
                      <div key={item.label} className="px-7 py-4 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                        <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#9A7B4F] shrink-0 pt-0.5">
                          {item.label}
                        </span>
                        <span className="text-[13.5px] font-semibold text-[#2B1E12] sm:text-right leading-relaxed">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt3D>
            </FadeUp>
          </div>
        </div>

        {/* Interactive 3D Settling-In Journey */}
        <FadeUp delay={0.08}>
          <div className="clay-card rounded-[34px] border border-[#E6DAC6] bg-white p-7 sm:p-11 mb-16">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
                  <HeartHandshake size={14} className="text-[#E9A18A]" />
                  <span>Gentle Settling Process</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1E12]">
                  Supporting Your Child’s Pace
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {transitionStages.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`px-4 py-2 rounded-full text-[12.5px] font-bold transition-all cursor-pointer border ${
                      stageIdx === idx
                        ? 'bg-[#2B1E12] text-white border-[#2B1E12]'
                        : 'bg-[#F9F6EF] text-[#5C4E38] border-[#E6DAC6] hover:bg-white'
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
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-8 rounded-[26px] border border-[#E6DAC6] bg-[#F9F6EF] flex flex-col sm:flex-row items-start sm:items-center gap-5"
              >
                <span
                  className="px-4 py-2 rounded-2xl clay-pebble text-[12px] font-bold text-[#2B1E12] shrink-0"
                  style={{ backgroundColor: currentStage.color }}
                >
                  {currentStage.badge}
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#2B1E12] mb-1">
                    {currentStage.title}
                  </h3>
                  <p className="text-[14.5px] text-[#5C4E38] leading-[1.78]">
                    {currentStage.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeUp>

        {/* Your First Step */}
        <FadeUp delay={0.1}>
          <Tilt3D maxTilt={4} className="rounded-[34px]">
            <div className="bg-[#2B1E12] rounded-[34px] p-8 sm:p-12 text-center text-[#F9F6EF] shadow-xl border border-[#4A3724]">
              <DepthLayer z={24}>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2D58A] mb-3">
                  {ADMISSIONS_DATA.firstStep.title}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold !text-[#FFFDF9] leading-tight max-w-2xl mx-auto mb-4">
                  {ADMISSIONS_DATA.firstStep.desc}
                </h2>
                <p className="text-[14px] text-[#E6DAC6] mb-8">
                  {ADMISSIONS_DATA.firstStep.kismathpurNote}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenBooking?.('nanakramguda')}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#F2D58A] text-[#2B1E12] font-bold text-[14px] tactile-btn-butter cursor-pointer"
                  >
                    <Calendar size={15} />
                    <span>Book a Centre Visit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBooking?.('kismathpur')}
                    className="px-8 py-3.5 rounded-full border border-white/30 text-white font-semibold text-[14px] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Kismathpur Enquiries →
                  </button>
                </div>
              </DepthLayer>
            </div>
          </Tilt3D>
        </FadeUp>
      </div>
    </section>
  );
}
