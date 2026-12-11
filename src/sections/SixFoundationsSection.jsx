import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { FOUNDATIONS_DATA } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  TactileIcon3D,
  FloatingPebblesStage,
} from '../components/Playful3D';

const iconKinds = ['climb', 'creativity', 'language', 'emotion', 'focus', 'independence'];

export default function SixFoundationsSection() {
  const [selectedTitle, setSelectedTitle] = useState(null);
  const selectedObj = FOUNDATIONS_DATA.items.find((f) => f.title === selectedTitle);

  return (
    <section id="foundations" className="relative bg-[#FFFDF9] pt-28 sm:pt-32 pb-20 lg:pb-24 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <FadeUp>
          <SectionEyebrow label={FOUNDATIONS_DATA.label} color="#8BB4D6" />
        </FadeUp>

        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <FadeUp delay={0.05}>
              <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.5rem] font-bold text-[#2B1E12] leading-[1.08] tracking-tight">
                {FOUNDATIONS_DATA.headline}
              </h1>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="mt-5 text-[15.5px] text-[#5C4E38] leading-[1.8] max-w-2xl">
                {FOUNDATIONS_DATA.intro}
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <FadeUp delay={0.12}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9F6EF] border border-[#E2D6C3] text-[12px] font-semibold text-[#7A6349]">
                <Sparkles size={13} className="text-[#E9A18A]" />
                <span>
                  {selectedObj
                    ? `Showing links for ${selectedObj.title}`
                    : 'Tap any foundation to see connections'}
                </span>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Interactive 3D Six Foundations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {FOUNDATIONS_DATA.items.map((f, i) => {
            const isSelected = selectedTitle === f.title;
            const isConnected = selectedObj?.connectsTo.includes(f.title);
            const dimmed = selectedTitle && !isSelected && !isConnected;

            return (
              <FadeUp key={f.num} delay={i * 0.05}>
                <Tilt3D maxTilt={7} className="rounded-[30px]">
                  <motion.button
                    type="button"
                    onClick={() => setSelectedTitle(isSelected ? null : f.title)}
                    animate={{ opacity: dimmed ? 0.55 : 1 }}
                    className={`w-full text-left clay-card rounded-[30px] p-7 sm:p-8 h-full flex flex-col justify-between transition-all cursor-pointer border-2 ${
                      isSelected
                        ? 'border-[#2B1E12] bg-white ring-4 ring-[#F2D58A]/35'
                        : isConnected
                        ? 'border-[#9A7B4F] bg-[#FFFDF8]'
                        : 'border-[#E6DAC6] bg-white'
                    }`}
                  >
                    <DepthLayer z={24}>
                      <div className="flex items-center justify-between mb-5">
                        <TactileIcon3D kind={iconKinds[i]} color={f.color} size={52} />
                        <span
                          className="px-3 py-1 rounded-full text-[11px] font-bold tracking-widest text-[#2B1E12]"
                          style={{ backgroundColor: `${f.color}30` }}
                        >
                          {f.num}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-[1.25rem] text-[#2B1E12] mb-2.5">
                        {f.title}
                      </h3>
                      <p className="text-[14px] text-[#5C4E38] leading-[1.78]">
                        {f.full}
                      </p>
                    </DepthLayer>

                    <DepthLayer z={28} className="mt-6 pt-4 border-t border-[#EFE7D8] flex flex-wrap gap-1.5 items-center">
                      {isConnected ? (
                        <span className="text-[11px] font-bold text-[#56714D]">
                          ✦ Interconnected with {selectedObj?.title}
                        </span>
                      ) : (
                        f.connectsTo.map((c) => (
                          <span
                            key={c}
                            className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F9F6EF] text-[#7A6349]"
                          >
                            + {c}
                          </span>
                        ))
                      )}
                    </DepthLayer>
                  </motion.button>
                </Tilt3D>
              </FadeUp>
            );
          })}
        </div>

        {/* Readiness Callout Strip */}
        <FadeUp delay={0.1}>
          <Tilt3D maxTilt={4} className="rounded-[30px]">
            <div className="clay-card border border-[#E6DAC6] rounded-[30px] p-8 sm:p-10 bg-[#F9F6EF] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <DepthLayer z={22}>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
                  Foundational Growth
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1E12] leading-tight">
                  {FOUNDATIONS_DATA.mantra}
                </h3>
                <p className="mt-3 text-[15px] text-[#5C4E38] leading-[1.8] max-w-2xl">
                  {FOUNDATIONS_DATA.closing}
                </p>
              </DepthLayer>

              <DepthLayer z={32} className="shrink-0">
                <img
                  src="/assets/hero-section-img.png"
                  alt=""
                  className="h-24 object-contain drop-shadow-md"
                />
              </DepthLayer>
            </div>
          </Tilt3D>
        </FadeUp>
      </div>
    </section>
  );
}
