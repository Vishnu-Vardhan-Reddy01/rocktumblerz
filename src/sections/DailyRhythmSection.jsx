import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Play, Pause, Calendar } from 'lucide-react';
import { MORNING_RHYTHM } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  FloatingPebblesStage,
} from '../components/Playful3D';

export default function DailyRhythmSection({ onOpenBooking }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const slots = MORNING_RHYTHM.slots;
  const activeSlot = slots[activeIndex];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slots.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [autoPlay, slots.length]);

  const progressPct = ((activeIndex + 1) / slots.length) * 100;

  return (
    <section id="daily-rhythm" className="relative bg-[#FFFDF9] pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <FadeUp>
          <SectionEyebrow label={MORNING_RHYTHM.label} color="#F2D58A" />
        </FadeUp>

        {/* Top Header */}
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <FadeUp delay={0.05}>
              <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.6rem] font-bold text-[#2B1E12] leading-[1.08] tracking-tight">
                {MORNING_RHYTHM.headline}
              </h1>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="mt-5 text-[15.5px] text-[#5C4E38] leading-[1.8] max-w-2xl">
                {MORNING_RHYTHM.intro}
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#D8C9AD] text-[13px] font-bold text-[#2B1E12] hover:bg-[#F9F6EF] transition-colors shadow-xs cursor-pointer"
            >
              {autoPlay ? <Pause size={14} className="text-[#E9A18A]" /> : <Play size={14} className="text-[#6F8B61]" />}
              <span>{autoPlay ? 'Pause Morning Tour' : 'Play Morning Journey'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking?.('nanakramguda')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B1E12] text-[#F9F6EF] text-[13px] font-semibold tactile-btn-dark cursor-pointer"
            >
              <Calendar size={14} className="text-[#F2D58A]" />
              <span>Book a Visit</span>
            </button>
          </div>
        </div>

        {/* Interactive Morning Sun Progress Bar */}
        <FadeUp delay={0.08}>
          <div className="clay-card rounded-[28px] border border-[#E6DAC6] bg-[#F9F6EF] p-5 sm:p-7 mb-10">
            <div className="flex items-center justify-between text-[12px] font-bold text-[#7A6349] mb-3">
              <span className="flex items-center gap-1.5">
                <Sun size={14} className="text-[#E2A53B]" />
                <span>{MORNING_RHYTHM.hours}</span>
              </span>
              <span>
                Moment {activeIndex + 1} of {slots.length}
              </span>
            </div>

            {/* Sun track */}
            <div className="h-3 rounded-full bg-white border border-[#E6DAC6] overflow-hidden mb-5 p-0.5">
              <motion.div
                animate={{ width: `${progressPct}%` }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                className="h-full rounded-full bg-gradient-to-r from-[#F2D58A] via-[#E9A18A] to-[#A8B99A]"
              />
            </div>

            {/* 7 Interactive Time Pills */}
            <div className="flex flex-wrap gap-2">
              {slots.map((slot, idx) => {
                const active = idx === activeIndex;
                return (
                  <motion.button
                    key={slot.time}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    className={`relative px-4 py-2.5 rounded-2xl text-left transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#2B1E12] text-white border-[#2B1E12] shadow-md'
                        : 'bg-white text-[#5C4E38] border-[#E6DAC6] hover:border-[#B9A17D]'
                    }`}
                  >
                    <div className={`text-[10.5px] font-bold ${active ? 'text-[#F2D58A]' : 'text-[#9A7B4F]'}`}>
                      {slot.time}
                    </div>
                    <div className="text-[12.5px] font-semibold leading-tight mt-0.5">{slot.title}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </FadeUp>

        {/* Active Moment 3D Spotlight + Full Timeline */}
        <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Active 3D Spotlight */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <Tilt3D maxTilt={6} className="rounded-[34px]">
              <div className="clay-card rounded-[34px] border-2 border-[#E6DAC6] bg-white p-8 sm:p-11 min-h-[340px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlot.time}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.28 }}
                  >
                    <DepthLayer z={26}>
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <span
                          className="px-4 py-1.5 rounded-full clay-pebble text-[12px] font-bold text-[#2B1E12]"
                          style={{ backgroundColor: activeSlot.color }}
                        >
                          {activeSlot.time}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B4F]">
                          {activeSlot.tag}
                        </span>
                      </div>

                      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1E12] mb-4">
                        {activeSlot.title}
                      </h2>
                      <p className="text-[16px] text-[#5C4E38] leading-[1.82]">
                        {activeSlot.desc}
                      </p>
                    </DepthLayer>
                  </motion.div>
                </AnimatePresence>

                <DepthLayer z={20} className="mt-8 pt-6 border-t border-[#EFE7D8] flex items-center justify-between text-[12px] text-[#8B7355]">
                  <span>{MORNING_RHYTHM.scheduleNote}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev - 1 + slots.length) % slots.length)}
                      className="px-3 py-1 rounded-full border border-[#D8C9AD] hover:bg-[#F9F6EF] text-[#2B1E12] font-semibold cursor-pointer"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % slots.length)}
                      className="px-3 py-1 rounded-full bg-[#2B1E12] text-white font-semibold cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </DepthLayer>
              </div>
            </Tilt3D>
          </div>

          {/* Interactive Timeline Stack */}
          <div className="lg:col-span-6 space-y-3">
            {slots.map((slot, i) => {
              const isSelected = i === activeIndex;
              return (
                <motion.button
                  key={slot.time}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex(i);
                  }}
                  className={`w-full text-left flex items-start gap-4 p-5 rounded-[24px] border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F9F6EF] border-[#2B1E12] shadow-sm'
                      : 'bg-white border-[#E6DAC6] hover:bg-[#FFFDF9]'
                  }`}
                >
                  <div
                    className="w-11 h-11 rounded-2xl clay-pebble flex items-center justify-center text-[11px] font-bold text-[#2B1E12] shrink-0"
                    style={{ backgroundColor: slot.color }}
                  >
                    0{i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#9A7B4F]">
                        {slot.time}
                      </span>
                      <span className="text-[11px] text-[#8B7355]">{slot.tag}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#2B1E12] mt-0.5">
                      {slot.title}
                    </h3>
                    <p className="text-[13.5px] text-[#5C4E38] leading-relaxed mt-1">
                      {slot.desc}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Quote */}
        <FadeUp>
          <div className="border-t border-b border-[#E0D5C5] py-10 text-center">
            <p className="font-display italic text-xl sm:text-2xl text-[#2B1E12]">
              “{MORNING_RHYTHM.quote}”
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
