import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MOVEMENT_PAGE } from '../data/content';
import { FadeUp, FloatingPebblesStage } from '../components/Playful3D';
import { ReindeerClimbStory } from '../components/CompanionWorld';

export default function MovementMattersSection() {
  const [bodyBalance, tryingAgain, activeWorlds, curiosity] = MOVEMENT_PAGE.stones;
  const curiositySplitMarker = 'Over time, these experiences';
  const [curiosityBody, curiosityClosing] = curiosity.detail.includes(curiositySplitMarker)
    ? [
        curiosity.detail.split(curiositySplitMarker)[0].trim(),
        `${curiositySplitMarker}${curiosity.detail.split(curiositySplitMarker)[1]}`,
      ]
    : [curiosity.detail, ''];

  return (
    <section id="movement" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 overflow-hidden">
      <FloatingPebblesStage />

      {/* Top Hero Band */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 relative z-10">
        <FadeUp>
          <div className="text-center mb-14 sm:mb-16">
            <h1 className="font-display text-[2.45rem] sm:text-[3.35rem] lg:text-[3.75rem] font-bold text-[#342213] leading-[1.08] tracking-tight">
              {MOVEMENT_PAGE.label}
            </h1>
            <span
              aria-hidden="true"
              className="block mx-auto mt-3.5 w-14 h-[3px] rounded-full bg-[#BF440F]"
            />
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <FadeUp delay={0.05}>
              <h2 className="font-display text-[1.95rem] sm:text-[2.45rem] font-semibold text-[#BF440F] leading-[1.15]">
                {MOVEMENT_PAGE.headline}
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="mt-5 font-display italic text-[1.2rem] sm:text-[1.35rem] text-[#342213] leading-relaxed">
                {MOVEMENT_PAGE.subhead}
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p className="mt-5 text-[15.5px] text-[#55534E] leading-[1.82]">
                {bodyBalance.text}
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <FadeUp delay={0.1}>
              <div className="rounded-2xl overflow-hidden border border-[#F6E7D5] shadow-md aspect-[4/3] bg-[#F6E7D5]">
                <img
                  src="/assets/movement-climbing.jpg"
                  alt="Toddler climbing a green textured indoor slope with blue holds"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* From Movement to Self-Belief Band (Soft Sand) */}
      <div className="bg-[#F6E7D5] border-t border-b border-[#E4D2BC] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <h2 className="font-display text-[2rem] sm:text-[2.6rem] font-bold text-[#342213] text-center mb-12 sm:mb-14">
              From Movement to Self-Belief
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Body & Balance */}
            <FadeUp delay={0.05} className="lg:col-span-4">
              <div>
                <h3 className="font-display text-[1.6rem] sm:text-[1.75rem] font-semibold text-[#BF440F] mb-2">
                  {bodyBalance.title}
                </h3>
                <p className="text-[14px] font-bold text-[#342213] mb-4 leading-snug">
                  {bodyBalance.short}
                </p>
                <p className="text-[15px] text-[#55534E] leading-[1.82]">
                  {bodyBalance.detail}
                </p>
              </div>
            </FadeUp>

            {/* Center Photo */}
            <FadeUp delay={0.1} className="lg:col-span-4">
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden border border-[#E4D2BC] shadow-md bg-[#FFFFFF]">
                <img
                  src="/assets/movement-balance.jpg"
                  alt="Smiling toddler holding overhead bar building balance and body control"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>

            {/* Trying Again */}
            <FadeUp delay={0.15} className="lg:col-span-4">
              <div>
                <h3 className="font-display text-[1.6rem] sm:text-[1.75rem] font-semibold text-[#BF440F] mb-2">
                  {tryingAgain.title}
                </h3>
                <p className="text-[14px] font-bold text-[#342213] mb-4 leading-snug">
                  {tryingAgain.short}
                </p>
                <p className="text-[15px] text-[#55534E] leading-[1.82]">
                  {tryingAgain.text} {tryingAgain.detail}
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Active Learning Worlds Band (Pure White) */}
      <div className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <p className="text-center text-[15.5px] sm:text-[16.5px] text-[#55534E] leading-[1.82] max-w-3xl mx-auto mb-14">
              {activeWorlds.text}
            </p>
          </FadeUp>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeUp delay={0.06} className="lg:col-span-5">
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden border border-[#F6E7D5] shadow-md bg-[#F6E7D5]">
                <img
                  src="/assets/movement-active-worlds.jpg"
                  alt="Toddler exploring an active sensory string activity in an indoor playscape"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-7">
              <div>
                <h2 className="font-display text-[2rem] sm:text-[2.5rem] font-bold text-[#342213] leading-tight">
                  {activeWorlds.title}
                </h2>
                <p className="mt-3 font-display italic text-[1.2rem] sm:text-[1.35rem] text-[#BF440F]">
                  {activeWorlds.short}
                </p>
                <p className="mt-5 text-[15.5px] text-[#55534E] leading-[1.82] max-w-xl">
                  {activeWorlds.detail}
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Curiosity & Persistence Band (Soft Sand) */}
      <div className="bg-[#F6E7D5] border-t border-[#E4D2BC] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeUp delay={0.05} className="lg:col-span-7">
              <div>
                <h2 className="font-display text-[2rem] sm:text-[2.45rem] font-bold text-[#342213] mb-5">
                  {curiosity.title}
                </h2>
                <div className="space-y-4 text-[15.5px] text-[#55534E] leading-[1.82]">
                  <p>{curiosity.text}</p>
                  <p>{curiosityBody}</p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.12} className="lg:col-span-5">
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#E4D2BC] shadow-md bg-[#FFFFFF]">
                <img
                  src="/assets/movement-curiosity.jpg"
                  alt="Two curious toddlers looking outside with toy spyglasses beside a sunny window"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Closing Quote Band */}
      <div className="bg-[#F6E7D5] border-t border-[#E4D2BC] py-12 sm:py-14 px-5 text-center">
        <FadeUp>
          {curiosityClosing && (
            <p className="text-[14.5px] sm:text-[15px] text-[#55534E] leading-[1.78] max-w-3xl mx-auto mb-5">
              {curiosityClosing}
            </p>
          )}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 max-w-4xl mx-auto">
            <ReindeerClimbStory className="shrink-0" />
            <blockquote className="font-display text-[1.45rem] sm:text-[1.95rem] font-medium text-[#342213] leading-snug md:text-left">
              {MOVEMENT_PAGE.quote}
            </blockquote>
          </div>
        </FadeUp>
      </div>

      {/* Bottom Prev / Next Navigation */}
      <div className="bg-[#FFFFFF] border-t border-[#F6E7D5] py-6 sm:py-7">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14.5px]">
          <Link
            to="/philosophy"
            className="inline-flex items-center gap-2 font-medium text-[#55534E] hover:text-[#342213] transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            <span>Our Philosophy</span>
          </Link>
          <Link
            to="/day"
            className="inline-flex items-center gap-2 font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
          >
            <span>Next: A Morning at Rock Tumblerz</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
