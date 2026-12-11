import { GraduationCap, HeartHandshake, Sparkles } from 'lucide-react';
import { PEOPLE_DATA } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  FloatingPebblesStage,
} from '../components/Playful3D';

export default function PeopleExpertiseSection() {
  return (
    <section id="people" className="relative bg-[#F9F6EF] pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <FadeUp>
          <SectionEyebrow label={PEOPLE_DATA.label} color="#E9A18A" />
        </FadeUp>

        {/* Headline */}
        <div className="max-w-3xl mb-14">
          <FadeUp delay={0.05}>
            <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.5rem] font-bold text-[#2B1E12] leading-[1.08] tracking-tight">
              {PEOPLE_DATA.headline}
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="mt-6 space-y-4 text-[15.5px] text-[#5C4E38] leading-[1.82]">
              {PEOPLE_DATA.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Academic & Developmental Expertise */}
        <FadeUp delay={0.08}>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A7B4F] mb-6">
            Academic & Developmental Expertise
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {PEOPLE_DATA.advisors.map((adv, i) => (
            <FadeUp key={adv.name} delay={i * 0.08}>
              <Tilt3D maxTilt={6} className="rounded-[32px]">
                <div className="clay-card rounded-[32px] border border-[#E6DAC6] bg-white p-8 sm:p-10 h-full flex flex-col justify-between">
                  <DepthLayer z={24}>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl clay-pebble flex items-center justify-center text-[#2B1E12]"
                        style={{ backgroundColor: `${adv.color}55` }}
                      >
                        {i === 0 ? <GraduationCap size={24} /> : <HeartHandshake size={24} />}
                      </div>
                      <span
                        className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#2B1E12]"
                        style={{ backgroundColor: `${adv.color}30` }}
                      >
                        Advisor
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-2xl text-[#2B1E12] mb-1">
                      {adv.name}
                    </h2>
                    <p className="text-[13.5px] font-semibold text-[#9A7B4F] mb-5">{adv.role}</p>
                    <p className="text-[14.5px] text-[#5C4E38] leading-[1.8]">{adv.desc}</p>
                  </DepthLayer>

                  <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#EFE7D8]">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A7B4F] mb-1">
                      Advisory Focus
                    </p>
                    <p className="text-[13.5px] font-medium text-[#2B1E12]">{adv.focus}</p>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>
          ))}
        </div>

        {/* Our Educators 3D Feature */}
        <FadeUp delay={0.1}>
          <Tilt3D maxTilt={4} className="rounded-[34px]">
            <div className="clay-card rounded-[34px] border border-[#E6DAC6] bg-white p-8 sm:p-12">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <DepthLayer z={22}>
                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B4F] mb-3">
                      <Sparkles size={13} className="text-[#E9A18A]" />
                      <span>Everyday Studio Guidance</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1E12] mb-4">
                      {PEOPLE_DATA.educators.title}
                    </h2>
                    <div className="space-y-4 text-[15px] text-[#5C4E38] leading-[1.82]">
                      <p className="font-semibold text-[#2B1E12]">{PEOPLE_DATA.educators.lead}</p>
                      {PEOPLE_DATA.educators.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </DepthLayer>
                </div>

                <div className="lg:col-span-5">
                  <DepthLayer z={30}>
                    <div className="rounded-[26px] overflow-hidden border-2 border-[#EFE5D4] shadow-md aspect-[4/3]">
                      <img
                        src="/assets/child-hero-img.png"
                        alt="Educators supporting toddlers during discovery"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </DepthLayer>
                </div>
              </div>
            </div>
          </Tilt3D>
        </FadeUp>
      </div>
    </section>
  );
}
