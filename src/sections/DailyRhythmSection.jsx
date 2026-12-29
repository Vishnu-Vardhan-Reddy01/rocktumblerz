import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MORNING_RHYTHM } from '../data/content';
import { FadeUp, FloatingPebblesStage } from '../components/Playful3D';
import { OrangeStoneWave, TimelineScrollCompanion } from '../components/CompanionWorld';

export default function DailyRhythmSection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const timelineRef = useRef(null);
  const slots = MORNING_RHYTHM.slots;

  return (
    <section id="daily-rhythm" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 overflow-hidden">
      <FloatingPebblesStage />

      {/* Header */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16 text-center relative z-10">
        <FadeUp>
          <h1 className="font-display text-[2.45rem] sm:text-[3.35rem] lg:text-[3.85rem] font-bold text-[#342213] leading-[1.08] tracking-tight">
            A Morning at{' '}
            <span className="relative inline-block">
              <span className="relative inline-block">
                Rock
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-2 h-[3.5px] rounded-full bg-[#BF440F]"
                />
              </span>{' '}
              Tumblerz
            </span>
          </h1>
        </FadeUp>

        <FadeUp delay={0.06}>
          <p className="mt-7 font-display text-[1.45rem] sm:text-[1.9rem] font-medium text-[#BF440F] leading-snug">
            {MORNING_RHYTHM.headline}
          </p>
        </FadeUp>

        <FadeUp delay={0.12}>
          <p className="mt-5 text-[16px] sm:text-[17.5px] text-[#55534E] leading-[1.7] max-w-2xl mx-auto">
            {MORNING_RHYTHM.intro}
          </p>
        </FadeUp>
      </div>

      {/* Soft Sand Timeline Band */}
      <div className="relative bg-[#F6E7D5] border-t border-[#E4D2BC] py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Timeline */}
            <div ref={timelineRef} className="lg:col-span-7 relative">
              <div className="hidden lg:block absolute -left-14 top-2 bottom-2">
                <TimelineScrollCompanion targetRef={timelineRef} />
              </div>
              <ol className="relative space-y-6 sm:space-y-7">
                {slots.map((slot, idx) => {
                  const isOpen = selectedIndex === idx;
                  const isFirst = idx === 0;
                  const isLast = idx === slots.length - 1;

                  return (
                    <FadeUp key={slot.time} delay={idx * 0.04}>
                      <li className="relative">
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full text-left flex items-start group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF440F]/50 rounded-xl py-1"
                        >
                          {/* Time */}
                          <span className="w-[82px] sm:w-[98px] shrink-0 text-right pr-5 sm:pr-6 pt-1 text-[14.5px] sm:text-[16.5px] font-bold text-[#BF440F] tabular-nums tracking-tight">
                            {slot.time}
                          </span>

                          {/* Dot + vertical line */}
                          <span className="relative flex justify-center w-6 shrink-0 self-stretch">
                            {!isFirst && (
                              <span
                                aria-hidden="true"
                                className="absolute -top-7 bottom-1/2 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#9F2F2B]/45"
                              />
                            )}
                            {!isLast && (
                              <span
                                aria-hidden="true"
                                className="absolute top-[18px] -bottom-7 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#9F2F2B]/45"
                              />
                            )}
                            <span
                              className={`relative z-10 mt-2.5 w-2.5 h-2.5 rounded-full bg-[#BF440F] transition-transform duration-200 ${
                                isOpen ? 'scale-125 ring-4 ring-[#BF440F]/20 bg-[#9F2F2B]' : 'group-hover:scale-125 group-hover:bg-[#9F2F2B]'
                              }`}
                            />
                          </span>

                          {/* Title + optional expandable description */}
                          <div className="flex-1 pl-4 sm:pl-6">
                            <span className="block font-display text-[1.28rem] sm:text-[1.58rem] font-medium text-[#342213] leading-snug group-hover:text-[#BF440F] transition-colors">
                              {slot.title}
                            </span>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.p
                                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                  animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
                                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                  transition={{ duration: 0.22, ease: 'easeOut' }}
                                  className="overflow-hidden text-[14.5px] text-[#55534E] leading-[1.65]"
                                >
                                  {slot.desc}
                                </motion.p>
                              )}
                            </AnimatePresence>
                          </div>
                        </button>
                      </li>
                    </FadeUp>
                  );
                })}
              </ol>
            </div>

            {/* Right Mascot Visual */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <OrangeStoneWave size={300} delay={0.2} rollIn={false} />
            </div>
          </div>
        </div>
      </div>

      {/* Days & Hours Strip */}
      <div className="bg-[#FFFFFF] border-b border-[#F6E7D5] py-6 sm:py-7 text-center px-5">
        <FadeUp>
          <p className="font-display text-[1.25rem] sm:text-[1.5rem] font-medium text-[#342213] tracking-tight">
            {MORNING_RHYTHM.hours}
          </p>
        </FadeUp>
      </div>

      {/* Bottom Prev / Next Navigation */}
      <div className="bg-[#F6E7D5]/45 py-6 sm:py-7">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14.5px]">
          <Link
            to="/curriculum"
            className="inline-flex items-center gap-2 font-medium text-[#55534E] hover:text-[#342213] transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            <span>Growing in Every Way</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
          >
            <span>Back to Home</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
