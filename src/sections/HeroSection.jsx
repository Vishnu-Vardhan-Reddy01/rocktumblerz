import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { HERO_CONTENT } from '../data/content';
import {
  FadeUp,
  FloatingPebblesStage,
  Interactive3DPlayscape,
} from '../components/Playful3D';

export default function HeroSection({ onOpenBooking, onOpenStories }) {
  return (
    <section
      id="home"
      className="relative bg-[#F9F6EF] pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-24 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <FloatingPebblesStage />

      {/* Warm sunlit radial washes */}
      <div
        className="absolute -top-24 right-0 w-[60%] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(242,213,138,0.22) 0%, rgba(233,161,138,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left — clear, minimal, warm parent-friendly copy from PDF */}
          <div className="lg:col-span-6">
            <FadeUp>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E6DAC6] shadow-xs mb-6">
                <Sparkles size={13} className="text-[#E9A18A]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A6349]">
                  An Exploratory Studio for Toddlers
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.06}>
              <h1
                id="hero-heading"
                className="font-display text-[2.6rem] sm:text-[3.5rem] lg:text-[4.25rem] font-bold text-[#2B1E12] leading-[1.06] tracking-tight"
              >
                {HERO_CONTENT.headline}
              </h1>
            </FadeUp>

            <FadeUp delay={0.12}>
              <p className="mt-5 text-lg sm:text-xl font-display italic text-[#7A6349] leading-relaxed max-w-[490px]">
                {HERO_CONTENT.subhead}
              </p>
            </FadeUp>

            <FadeUp delay={0.18}>
              <div className="mt-5 space-y-3.5 text-[15px] sm:text-[15.5px] text-[#5C4E38] leading-[1.78] max-w-[500px]">
                <p className="font-medium text-[#2B1E12]">{HERO_CONTENT.lead}</p>
                <p>{HERO_CONTENT.body}</p>
              </div>
            </FadeUp>

            <FadeUp delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-4 items-center">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.('nanakramguda')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2B1E12] text-[#F9F6EF] text-[14px] font-semibold tactile-btn-dark cursor-pointer"
                >
                  <Calendar size={15} className="text-[#F2D58A]" />
                  <span>{HERO_CONTENT.primaryCta}</span>
                </button>

                <Link
                  to="/philosophy"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#D8C9AD] text-[14px] font-semibold text-[#2B1E12] hover:bg-[#F5F0E7] transition-colors shadow-xs group"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowRight size={14} className="text-[#9A7B4F] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="mt-9 pt-6 border-t border-[#E2D6C3] flex flex-wrap items-center gap-3">
                {['Ages 1–4', 'Monday–Friday', '9 AM–12 PM'].map((pill, i) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#E6DAC6] text-[12.5px] font-semibold text-[#5C4E38]"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: i === 0 ? '#E9A18A' : i === 1 ? '#A8B99A' : '#F2D58A' }}
                    />
                    {pill}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right — Interactive 3D Playscape Diorama */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.14}>
              <Interactive3DPlayscape onOpenStories={onOpenStories} />
            </FadeUp>
          </div>

        </div>
      </div>
    </section>
  );
}
