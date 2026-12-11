import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PHILOSOPHY_PAGE, HOME_PREVIEWS } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  TactileIcon3D,
  FloatingPebblesStage,
} from '../components/Playful3D';

const momentCards = [
  {
    id: 'climb',
    kind: 'climb',
    label: 'A Climb',
    text: 'Offers opportunities to develop coordination and confidence.',
    color: '#E9A18A',
  },
  {
    id: 'obstacle',
    kind: 'focus',
    label: 'An Obstacle',
    text: 'Becomes a problem to solve.',
    color: '#F2D58A',
  },
  {
    id: 'conversation',
    kind: 'language',
    label: 'A Conversation',
    text: 'Becomes an opportunity to communicate, listen and connect.',
    color: '#A8B99A',
  },
];

export default function PhilosophySection() {
  const [selectedPillar, setSelectedPillar] = useState(PHILOSOPHY_PAGE.methodology[0].id);
  const activePillar =
    PHILOSOPHY_PAGE.methodology.find((m) => m.id === selectedPillar) || PHILOSOPHY_PAGE.methodology[0];

  return (
    <section id="philosophy" className="relative bg-[#FFFDF9] pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <FadeUp>
          <SectionEyebrow label={PHILOSOPHY_PAGE.label} color="#E9A18A" />
        </FadeUp>

        {/* Hero Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <div className="lg:col-span-6">
            <FadeUp delay={0.05}>
              <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.6rem] font-bold text-[#2B1E12] leading-[1.08] tracking-tight">
                {PHILOSOPHY_PAGE.headline}
              </h1>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="mt-6 text-xl font-display italic text-[#7A6349] leading-relaxed">
                {PHILOSOPHY_PAGE.hook}
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="mt-6 space-y-4 text-[15px] text-[#5C4E38] leading-[1.82]">
                <p>{PHILOSOPHY_PAGE.paragraphs[0]}</p>
                <p>{PHILOSOPHY_PAGE.paragraphs[1]}</p>
                <p className="font-medium text-[#2B1E12]">{PHILOSOPHY_PAGE.paragraphs[2]}</p>
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <FadeUp delay={0.12}>
              <Tilt3D maxTilt={7} className="rounded-[34px]">
                <div className="clay-card rounded-[34px] border-2 border-[#E6DAC6] p-5 bg-[#F9F6EF] relative">
                  <DepthLayer z={24}>
                    <div className="rounded-[24px] overflow-hidden aspect-[4/3] border-2 border-white shadow-md">
                      <img
                        src="/assets/child-hero-img.png"
                        alt="Children exploring and building together at Rock Tumblerz"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </DepthLayer>
                  <DepthLayer z={42} className="mt-4 flex items-center justify-between gap-4 px-2">
                    <p className="text-[13px] font-semibold text-[#2B1E12]">
                      Open Playscape · Not Conventional Classrooms
                    </p>
                    <motion.img
                      src="/assets/hero-section-img.png"
                      alt=""
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-14 object-contain shrink-0"
                    />
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>
          </div>
        </div>

        {/* Interactive 3D Everyday Moments */}
        <FadeUp delay={0.08}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {momentCards.map((m, i) => (
              <FadeUp key={m.id} delay={i * 0.06}>
                <Tilt3D maxTilt={8} className="rounded-[28px]">
                  <div className="clay-card rounded-[28px] border border-[#E6DAC6] p-7 h-full bg-white">
                    <DepthLayer z={24}>
                      <TactileIcon3D kind={m.kind} color={m.color} size={52} />
                      <h3 className="font-display font-bold text-xl text-[#2B1E12] mt-5 mb-2">
                        {m.label}
                      </h3>
                      <p className="text-[14.5px] text-[#5C4E38] leading-[1.75]">{m.text}</p>
                    </DepthLayer>
                  </div>
                </Tilt3D>
              </FadeUp>
            ))}
          </div>
        </FadeUp>

        {/* Verbatim Core Philosophy Narrative */}
        <FadeUp>
          <div className="clay-card rounded-[32px] border border-[#E6DAC6] bg-[#F9F6EF] p-8 sm:p-12 mb-20">
            <div className="grid lg:grid-cols-2 gap-10 text-[15px] text-[#5C4E38] leading-[1.82]">
              <div className="space-y-4">
                <p>{PHILOSOPHY_PAGE.paragraphs[3]}</p>
                <p>{PHILOSOPHY_PAGE.paragraphs[4]}</p>
              </div>
              <div className="space-y-4">
                <p>{PHILOSOPHY_PAGE.paragraphs[5]}</p>
                <p className="font-semibold text-[#2B1E12]">{PHILOSOPHY_PAGE.paragraphs[6]}</p>
                <p>{PHILOSOPHY_PAGE.paragraphs[7]}</p>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Interactive 3D Methodology Explorer (from PDF) */}
        <FadeUp>
          <div className="mb-20">
            <div className="max-w-2xl mb-10">
              <SectionEyebrow label={HOME_PREVIEWS.experience.label} color="#F2D58A" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1E12] leading-tight">
                {HOME_PREVIEWS.experience.headline}
              </h2>
              <p className="mt-3 text-[15px] text-[#5C4E38]">
                {HOME_PREVIEWS.experience.quote}
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              {/* Interactive Selector Buttons */}
              <div className="lg:col-span-5 space-y-3">
                {PHILOSOPHY_PAGE.methodology.map((item, idx) => {
                  const active = item.id === selectedPillar;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedPillar(item.id)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-center gap-4 ${
                        active
                          ? 'bg-white border-[#2B1E12] shadow-md'
                          : 'bg-white/60 border-[#E6DAC6] hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-9 h-9 rounded-xl clay-pebble flex items-center justify-center text-[12px] font-bold text-[#2B1E12] shrink-0"
                        style={{ backgroundColor: item.color }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display font-bold text-[1.08rem] text-[#2B1E12]">
                        {item.title}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Active 3D Display Panel */}
              <div className="lg:col-span-7">
                <Tilt3D maxTilt={5} className="rounded-[32px]">
                  <div className="clay-card rounded-[32px] border border-[#E6DAC6] bg-white p-8 sm:p-12 h-full flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePillar.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                      >
                        <DepthLayer z={26}>
                          <span
                            className="inline-block px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#2B1E12] mb-5 clay-pebble"
                            style={{ backgroundColor: activePillar.color }}
                          >
                            Learning Element
                          </span>
                          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1E12] mb-4">
                            {activePillar.title}
                          </h3>
                          <p className="text-[16px] text-[#5C4E38] leading-[1.82]">
                            {activePillar.desc}
                          </p>
                        </DepthLayer>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </Tilt3D>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Pull Quote */}
        <FadeUp>
          <div className="border-t border-b border-[#E0D5C5] py-12 text-center">
            <div className="flex items-center justify-center gap-6 mb-4">
              <span className="flex-1 h-px bg-[#D8C9AD] max-w-[80px] ml-auto" />
              <span className="text-[#9A7B4F]">✦</span>
              <span className="flex-1 h-px bg-[#D8C9AD] max-w-[80px] mr-auto" />
            </div>
            <blockquote className="font-display italic text-xl sm:text-2xl lg:text-3xl text-[#2B1E12] max-w-3xl mx-auto leading-snug">
              “{PHILOSOPHY_PAGE.quote}”
            </blockquote>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
