import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOVEMENT_PAGE } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  FloatingPebblesStage,
} from '../components/Playful3D';

export default function MovementMattersSection() {
  const [activeStone, setActiveStone] = useState(0);
  const current = MOVEMENT_PAGE.stones[activeStone];

  return (
    <section id="movement" className="relative bg-[#F9F6EF] pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <FadeUp>
          <SectionEyebrow label={MOVEMENT_PAGE.label} color="#A8B99A" />
        </FadeUp>

        {/* Hero Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <div className="lg:col-span-6">
            <FadeUp delay={0.06}>
              <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.6rem] font-bold text-[#2B1E12] leading-[1.08] tracking-tight">
                {MOVEMENT_PAGE.headline}
              </h1>
            </FadeUp>

            <FadeUp delay={0.12}>
              <p className="mt-6 font-display italic text-xl text-[#7A6349] leading-relaxed">
                {MOVEMENT_PAGE.subhead}
              </p>
            </FadeUp>

            <FadeUp delay={0.18}>
              <p className="mt-5 text-[15px] text-[#5C4E38] leading-[1.8]">
                {MOVEMENT_PAGE.stones[0].text}
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <FadeUp delay={0.1}>
              <Tilt3D maxTilt={7} className="rounded-[34px]">
                <div className="clay-card rounded-[34px] border-2 border-[#E6DAC6] p-6 bg-white relative">
                  <DepthLayer z={24}>
                    <div className="rounded-[24px] overflow-hidden aspect-[4/3] bg-[#F9F6EF] flex items-center justify-center p-4">
                      <img
                        src="/assets/hero-section-img.png"
                        alt="3D clay characters balancing on stones"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </DepthLayer>
                  <DepthLayer z={40} className="mt-4 flex items-center justify-between px-2">
                    <span className="text-[12.5px] font-bold text-[#2B1E12]">
                      Movement → Persistence → Self-Belief
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#A8B99A]/30 text-[11px] font-bold text-[#2B1E12]">
                      “I did it!”
                    </span>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>
          </div>
        </div>

        {/* Interactive 3D Stepping Stones Explorer */}
        <FadeUp>
          <div className="mb-16">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
                Interactive Journey
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1E12]">
                Step Across the Movement Path
              </h2>
            </div>

            {/* 4 Bouncy 3D Stepping Stones */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {MOVEMENT_PAGE.stones.map((stone, idx) => {
                const active = activeStone === idx;
                return (
                  <motion.button
                    key={stone.step}
                    type="button"
                    whileHover={{ y: -5, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveStone(idx)}
                    className={`relative p-5 rounded-[28px] border-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-white border-[#2B1E12] shadow-lg'
                        : 'bg-white/75 border-[#E6DAC6] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="w-9 h-9 rounded-full clay-pebble flex items-center justify-center text-[12px] font-bold text-[#2B1E12]"
                        style={{ backgroundColor: stone.color }}
                      >
                        {stone.step}
                      </span>
                      {active && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#2B1E12]" />
                      )}
                    </div>
                    <h3 className="font-display font-bold text-[1.05rem] text-[#2B1E12] mb-1">
                      {stone.title}
                    </h3>
                    <p className="text-[12px] text-[#7A6349]">{stone.short}</p>
                  </motion.button>
                );
              })}
            </div>

            {/* Expanded 3D Stone Detail Card */}
            <Tilt3D maxTilt={4} className="rounded-[32px]">
              <div className="clay-card rounded-[32px] border border-[#E6DAC6] bg-white p-8 sm:p-11">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid md:grid-cols-12 gap-8 items-center"
                  >
                    <div className="md:col-span-4">
                      <DepthLayer z={26}>
                        <div
                          className="w-16 h-16 rounded-2xl clay-pebble flex items-center justify-center font-display text-2xl font-bold text-[#2B1E12] mb-4"
                          style={{ backgroundColor: current.color }}
                        >
                          {current.step}
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[#2B1E12]">
                          {current.title}
                        </h3>
                        <p className="text-[13px] font-medium text-[#9A7B4F] mt-1">{current.short}</p>
                      </DepthLayer>
                    </div>
                    <div className="md:col-span-8 space-y-4 text-[15px] text-[#5C4E38] leading-[1.82]">
                      <p className="font-medium text-[#2B1E12]">{current.text}</p>
                      <p>{current.detail}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Tilt3D>
          </div>
        </FadeUp>

        {/* Verbatim Quote */}
        <FadeUp>
          <div className="border-t border-b border-[#E0D5C5] py-12 text-center">
            <div className="flex items-center justify-center gap-6 mb-4">
              <span className="flex-1 h-px bg-[#D8C9AD] max-w-[80px] ml-auto" />
              <span className="text-[#9A7B4F]">✦</span>
              <span className="flex-1 h-px bg-[#D8C9AD] max-w-[80px] mr-auto" />
            </div>
            <blockquote className="font-display italic text-xl sm:text-2xl lg:text-3xl text-[#2B1E12] max-w-3xl mx-auto leading-snug">
              “{MOVEMENT_PAGE.quote}”
            </blockquote>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
