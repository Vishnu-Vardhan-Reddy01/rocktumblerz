import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles } from 'lucide-react';
import { CHILD_UNDERSTANDING } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
} from '../components/Playful3D';

export default function ChildUnderstandingSection() {
  const [activeTab, setActiveTab] = useState(CHILD_UNDERSTANDING.reportPillars[0].id);
  const current =
    CHILD_UNDERSTANDING.reportPillars.find((p) => p.id === activeTab) ||
    CHILD_UNDERSTANDING.reportPillars[0];

  return (
    <section id="understanding" className="bg-[#F9F6EF] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeUp>
          <SectionEyebrow label={CHILD_UNDERSTANDING.label} color="#A8B99A" />
        </FadeUp>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — Verbatim Narrative */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.05}>
              <h2 className="font-display text-[2.2rem] sm:text-[2.9rem] font-bold text-[#2B1E12] leading-[1.1] tracking-tight">
                {CHILD_UNDERSTANDING.headline}
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="mt-5 font-display italic text-xl text-[#7A6349] leading-relaxed">
                {CHILD_UNDERSTANDING.subhead}
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="mt-6 space-y-4 text-[15px] text-[#5C4E38] leading-[1.82]">
                <p>{CHILD_UNDERSTANDING.intro}</p>
                <p>{CHILD_UNDERSTANDING.paragraphs[0]}</p>
                <p className="font-medium text-[#2B1E12]">{CHILD_UNDERSTANDING.paragraphs[1]}</p>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="mt-8 p-5 rounded-2xl bg-white border border-[#E6DAC6] space-y-2">
                <p className="text-[12.5px] font-semibold text-[#5C4E38]">
                  {CHILD_UNDERSTANDING.reference}
                </p>
                <p className="text-[12px] text-[#8B7355] italic leading-relaxed">
                  {CHILD_UNDERSTANDING.note}
                </p>
              </div>
            </FadeUp>
          </div>

          {/* Right — Interactive 3D Child Understanding Report Storybook */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.1}>
              <Tilt3D maxTilt={6} className="rounded-[32px]">
                <div className="clay-card rounded-[32px] border-2 border-[#E6DAC6] overflow-hidden bg-white">
                  {/* Dark Header */}
                  <div className="bg-[#2B1E12] px-7 py-6 text-[#F9F6EF] flex items-center justify-between gap-4">
                    <DepthLayer z={22}>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2D58A] mb-1">
                        <BookOpen size={12} />
                        <span>Parent Observation Tool</span>
                      </div>
                      <h3 className="font-display font-bold text-2xl text-white">
                        Child Understanding Report
                      </h3>
                    </DepthLayer>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-[#F2D58A] shrink-0">
                      NCF-FS Aligned
                    </span>
                  </div>

                  {/* Interactive 3D Pillar Tabs */}
                  <div className="px-6 pt-5 pb-3 bg-[#F9F6EF] border-b border-[#EAE0CF] flex flex-wrap gap-2">
                    {CHILD_UNDERSTANDING.reportPillars.map((tab) => {
                      const active = tab.id === activeTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`relative px-3.5 py-2 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                            active
                              ? 'text-[#2B1E12]'
                              : 'text-[#7A6349] hover:text-[#2B1E12] bg-white/60'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="report-tab-pill"
                              className="absolute inset-0 rounded-full bg-white border border-[#D8C9AD] shadow-xs"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            />
                          )}
                          <span className="relative z-10 flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: tab.color }}
                            />
                            {tab.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tab Content */}
                  <div className="p-7 min-h-[250px] flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                      >
                        <DepthLayer z={24}>
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles size={14} style={{ color: current.color }} />
                            <h4 className="font-display font-bold text-xl text-[#2B1E12]">
                              {current.title}
                            </h4>
                          </div>
                          <p className="text-[14.5px] text-[#5C4E38] leading-[1.78] mb-5">
                            {current.summary}
                          </p>
                          <div
                            className="p-4 rounded-2xl border-l-4 bg-[#F9F6EF]"
                            style={{ borderColor: current.color }}
                          >
                            <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#9A7B4F] mb-1">
                              Everyday Observation Example
                            </p>
                            <p className="text-[13.5px] italic text-[#2B1E12] leading-relaxed">
                              “{current.observation}”
                            </p>
                          </div>
                        </DepthLayer>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </Tilt3D>
            </FadeUp>
          </div>
        </div>

        {/* Pull Quote */}
        <FadeUp delay={0.1}>
          <div className="mt-20 border-t border-b border-[#E0D5C5] py-12 text-center">
            <div className="flex items-center justify-center gap-6 mb-4">
              <span className="flex-1 h-px bg-[#D8C9AD] max-w-[80px] ml-auto" />
              <span className="text-[#9A7B4F]">✦</span>
              <span className="flex-1 h-px bg-[#D8C9AD] max-w-[80px] mr-auto" />
            </div>
            <blockquote className="font-display italic text-xl sm:text-2xl lg:text-3xl text-[#2B1E12] max-w-3xl mx-auto leading-snug">
              “{CHILD_UNDERSTANDING.quote}”
            </blockquote>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
