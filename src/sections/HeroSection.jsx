import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/content';
import { FadeUp } from '../components/Playful3D';
import { ButterflyDrift } from '../components/CompanionWorld';

export default function HeroSection({ onOpenBooking }) {
  return (
    <section
      id="home"
      className="relative bg-[#FFFFFF] pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left — Calm, clear headline & CTA */}
          <div className="lg:col-span-6">
            <FadeUp>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#BF440F] mb-4">
                An Exploratory Studio for Toddlers
              </p>
            </FadeUp>

            <FadeUp delay={0.06}>
              <h1
                id="hero-heading"
                className="font-display text-[2.7rem] sm:text-[3.5rem] lg:text-[4.15rem] font-bold text-[#342213] leading-[1.06] tracking-tight"
              >
                {HERO_CONTENT.headline}
              </h1>
            </FadeUp>

            <FadeUp delay={0.12}>
              <p className="mt-5 font-display italic text-[1.25rem] sm:text-[1.45rem] text-[#BF440F] leading-snug max-w-[440px]">
                {HERO_CONTENT.subhead}
              </p>
            </FadeUp>

            <FadeUp delay={0.18}>
              <p className="mt-4 text-[15.5px] text-[#55534E] leading-[1.78] max-w-[460px]">
                {HERO_CONTENT.lead}
              </p>
            </FadeUp>

            <FadeUp delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.('nanakramguda')}
                  className="px-7 py-3.5 rounded-full bg-[#BF440F] hover:bg-[#9F2F2B] text-[#FFFFFF] text-[14px] font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  {HERO_CONTENT.primaryCta}
                </button>

                <Link
                  to="/philosophy"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#342213] hover:text-[#BF440F] transition-colors group"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="mt-8 text-[13px] font-medium text-[#55534E]">
                Ages 1–4 <span className="mx-2 text-[#E4D2BC]">·</span> Mon–Fri, 9 AM–12 PM <span className="mx-2 text-[#E4D2BC]">·</span> Hyderabad
              </p>
            </FadeUp>
          </div>

          {/* Right — Single joyful real photograph with quiet butterfly companion */}
          <div className="lg:col-span-6 relative">
            <FadeUp delay={0.12}>
              <div className="relative">
                <ButterflyDrift
                  size={44}
                  delay={0.6}
                  className="hidden md:block absolute -top-6 -left-5 z-20"
                />
                <div className="rounded-[28px] overflow-hidden border border-[#F6E7D5] shadow-[0_24px_60px_-24px_rgba(52,34,19,0.22)] aspect-[4/3] bg-[#F6E7D5]">
                  <img
                    src="/assets/philosophy-hero.jpg"
                    alt="Joyful toddler running across the open green playscape at Rock Tumblerz"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
