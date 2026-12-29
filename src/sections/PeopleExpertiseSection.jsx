import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { PEOPLE_DATA } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  FloatingPebblesStage,
} from '../components/Playful3D';
import { BirdArrive } from '../components/CompanionWorld';

function PortraitPlaceholder({ label = 'Professional portrait', compact = false }) {
  return (
    <div
      className={`mx-auto rounded-2xl border border-[#E4D2BC] bg-[#F6E7D5] flex items-center justify-center text-center px-3 select-none ${
        compact ? 'w-32 h-36 sm:w-36 sm:h-40' : 'w-36 h-40 sm:w-40 sm:h-44'
      }`}
    >
      <span className="text-[12.5px] leading-snug font-medium text-[#55534E]">
        {label}
      </span>
    </div>
  );
}

export default function PeopleExpertiseSection() {
  return (
    <section id="people" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 pb-16 lg:pb-20 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Hero Intro */}
        <div className="relative max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          {/* Two tiny stone birds rest near the page heading; portraits remain completely calm */}
          <div className="hidden md:flex items-end gap-2 absolute -top-4 -right-24">
            <BirdArrive size={42} delay={0.35} />
            <BirdArrive size={34} delay={0.75} flip flutterOnce />
          </div>
          <FadeUp>
            <h1 className="font-display text-[2.4rem] sm:text-[3.2rem] lg:text-[3.6rem] font-bold text-[#342213] leading-[1.08] tracking-tight">
              {PEOPLE_DATA.label}
            </h1>
          </FadeUp>
          <FadeUp delay={0.06}>
            <p className="mt-4 font-display text-[1.35rem] sm:text-[1.75rem] font-semibold text-[#BF440F] leading-snug">
              {PEOPLE_DATA.headline}
            </p>
          </FadeUp>
          <FadeUp delay={0.12}>
            <div className="mt-6 space-y-4 text-[15.5px] text-[#55534E] leading-[1.82]">
              {PEOPLE_DATA.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Academic & Developmental Expertise */}
        <div className="mb-16 sm:mb-20">
          <FadeUp delay={0.06}>
            <h2 className="font-display text-[1.75rem] sm:text-[2.2rem] font-bold text-[#342213] text-center mb-10 sm:mb-12">
              {PEOPLE_DATA.advisorsTitle}
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PEOPLE_DATA.advisors.map((adv, i) => (
              <FadeUp key={adv.name} delay={i * 0.08}>
                <Tilt3D maxTilt={5} className="rounded-[32px]">
                  <div className="clay-card rounded-[32px] border border-[#F6E7D5] bg-[#FFFFFF] p-8 sm:p-10 h-full flex flex-col justify-between">
                    <DepthLayer z={22}>
                      <div className="mb-7">
                        <PortraitPlaceholder label={adv.portraitLabel} />
                      </div>

                      <h3 className="font-display font-bold text-[1.65rem] sm:text-[1.85rem] text-[#342213] mb-2">
                        {adv.name}
                      </h3>

                      <div className="space-y-0.5 mb-3">
                        <p className="text-[14px] font-bold text-[#BF440F]">
                          {adv.highlight}
                        </p>
                        {adv.credentials.map((cred) => (
                          <p key={cred} className="text-[13px] font-medium text-[#9F2F2B]">
                            {cred}
                          </p>
                        ))}
                      </div>

                      <p className="text-[14px] font-bold text-[#342213] pb-4 mb-5 border-b border-[#F6E7D5]">
                        {adv.role}
                      </p>

                      <p className="text-[14.5px] text-[#55534E] leading-[1.78]">
                        {adv.desc}
                      </p>
                    </DepthLayer>

                    <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#F6E7D5]">
                      <p className="text-[13px] font-bold text-[#342213] mb-1.5">
                        At Rock Tumblerz
                      </p>
                      <p className="text-[14px] text-[#55534E] leading-[1.75]">
                        {adv.focus}
                      </p>
                    </DepthLayer>
                  </div>
                </Tilt3D>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Leadership & Strategic Direction */}
        <div className="mb-16 sm:mb-20 pt-4 rounded-[36px] bg-[#F6E7D5]/65 px-5 sm:px-8 lg:px-10 py-12 sm:py-14 border border-[#F6E7D5]">
          <FadeUp delay={0.06}>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <h2 className="font-display text-[1.75rem] sm:text-[2.2rem] font-bold text-[#342213]">
                {PEOPLE_DATA.leadership.title}
              </h2>
              <p className="mt-3 text-[15px] text-[#55534E] leading-[1.75]">
                {PEOPLE_DATA.leadership.subtitle}
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PEOPLE_DATA.leadership.members.map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.08}>
                <Tilt3D maxTilt={5} className="rounded-[30px]">
                  <div className="clay-card rounded-[30px] border border-[#F6E7D5] bg-[#FFFFFF] p-7 sm:p-8 h-full flex flex-col justify-between">
                    <DepthLayer z={22}>
                      <div className="mb-6">
                        <PortraitPlaceholder label={member.portraitLabel} compact />
                      </div>

                      <h3 className="font-display font-bold text-[1.5rem] sm:text-[1.65rem] text-[#342213] mb-1.5">
                        {member.name}
                      </h3>

                      <div className="space-y-0.5 mb-3 min-h-[2.6rem]">
                        <p className="text-[13.5px] font-bold text-[#BF440F]">
                          {member.highlight}
                        </p>
                        {member.credentials.map((cred) => (
                          <p key={cred} className="text-[12.5px] font-medium text-[#9F2F2B]">
                            {cred}
                          </p>
                        ))}
                      </div>

                      <p className="text-[13.5px] font-bold text-[#342213] pb-4 mb-4 border-b border-[#F6E7D5]">
                        {member.role}
                      </p>

                      <p className="text-[14px] text-[#55534E] leading-[1.76]">
                        {member.desc}
                      </p>
                    </DepthLayer>

                    <DepthLayer z={26} className="mt-6 pt-4 border-t border-[#F6E7D5]">
                      <p className="text-[13px] font-bold text-[#342213] mb-1.5">
                        At Rock Tumblerz
                      </p>
                      <p className="text-[13.5px] text-[#55534E] leading-[1.72]">
                        {member.focus}
                      </p>
                    </DepthLayer>
                  </div>
                </Tilt3D>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Our Educators 3D Feature */}
        <FadeUp delay={0.1}>
          <Tilt3D maxTilt={4} className="rounded-[34px]">
            <div className="clay-card rounded-[34px] border border-[#F6E7D5] bg-[#FFFFFF] p-8 sm:p-12">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <DepthLayer z={22}>
                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9F2F2B] mb-3">
                      <Sparkles size={13} className="text-[#BF440F]" />
                      <span>Everyday Studio Guidance</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#342213] mb-2">
                      {PEOPLE_DATA.educators.title}
                    </h2>
                    <p className="font-display text-[1.15rem] sm:text-[1.25rem] font-semibold text-[#BF440F] mb-5">
                      {PEOPLE_DATA.educators.subhead}
                    </p>
                    <div className="space-y-4 text-[15px] text-[#55534E] leading-[1.82]">
                      <p className="font-semibold text-[#342213]">{PEOPLE_DATA.educators.lead}</p>
                      {PEOPLE_DATA.educators.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </DepthLayer>
                </div>

                <div className="lg:col-span-5">
                  <DepthLayer z={30}>
                    <div className="rounded-[26px] overflow-hidden border-2 border-[#F6E7D5] shadow-md aspect-[4/3]">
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

        {/* Bottom Prev/Next Navigation */}
        <FadeUp delay={0.12}>
          <div className="mt-12 pt-6 border-t border-[#F6E7D5] flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px]">
            <Link
              to="/day"
              className="inline-flex items-center gap-2 font-medium text-[#55534E] hover:text-[#342213] transition-colors group"
            >
              <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
              <span>A Morning at Rock Tumblerz</span>
            </Link>
            <Link
              to="/centres"
              className="inline-flex items-center gap-2 font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
            >
              <span>Next: Our Centres</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
