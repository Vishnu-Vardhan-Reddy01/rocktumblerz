import { Calendar, MapPin } from 'lucide-react';
import { FINAL_CTA_CONTENT, BRAND } from '../data/content';
import { FadeUp, Tilt3D, DepthLayer } from '../components/Playful3D';
import { OrangeStoneWave, ButterflyDrift } from '../components/CompanionWorld';

export default function FinalCTASection({ onOpenBooking }) {
  return (
    <section className="bg-[#FFFFFF] py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <FadeUp>
          <Tilt3D maxTilt={4} scaleOnHover={1.008} className="rounded-[36px]">
            <div className="bg-[#342213] rounded-[36px] px-7 sm:px-14 py-14 sm:py-18 text-center relative overflow-hidden shadow-[0_30px_60px_-20px_rgba(52,34,19,0.45)] border border-[#55534E]/35">
              {/* Warm ambient spotlights */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at top right, rgba(191,68,15,0.22), transparent 55%), radial-gradient(ellipse at bottom left, rgba(159,47,43,0.18), transparent 55%)',
                }}
              />

              <DepthLayer z={25} className="relative z-10">
                {/* Orange stone mascot rolls into view and waves; butterfly joins for farewell */}
                <div className="relative mx-auto mb-6 w-36 h-24 flex items-center justify-center">
                  <OrangeStoneWave size={88} delay={0.2} rollIn />
                  <ButterflyDrift
                    size={38}
                    delay={1.0}
                    flip
                    className="absolute -top-2 -right-2"
                  />
                </div>

                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F6E7D5] mb-5">
                  {FINAL_CTA_CONTENT.eyebrow}
                </p>

                <h2 className="font-display text-[2.3rem] sm:text-[3.3rem] lg:text-[3.7rem] font-bold text-[#FFFFFF] leading-[1.07] tracking-tight max-w-2xl mx-auto">
                  {FINAL_CTA_CONTENT.headline}
                </h2>

                <p className="mt-6 text-lg font-display italic text-[#F6E7D5] max-w-xl mx-auto leading-relaxed">
                  {FINAL_CTA_CONTENT.lead}
                </p>

                <p className="mt-4 text-[15px] text-[#F6E7D5]/85 max-w-xl mx-auto leading-[1.78]">
                  {FINAL_CTA_CONTENT.body}
                </p>

                <p className="mt-3 text-[14.5px] font-medium text-[#FFFFFF]/90">
                  {FINAL_CTA_CONTENT.signOff}
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenBooking?.('nanakramguda')}
                    className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#BF440F] text-[#FFFFFF] font-bold text-[14px] tactile-btn-butter cursor-pointer"
                  >
                    <Calendar size={16} />
                    <span>{FINAL_CTA_CONTENT.cta}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBooking?.('kismathpur')}
                    className="px-7 py-4 rounded-full border border-[#F6E7D5]/40 text-[#F6E7D5] font-semibold text-[14px] hover:bg-[#F6E7D5]/10 transition-colors cursor-pointer"
                  >
                    Kismathpur Waitlist →
                  </button>
                </div>

                <div className="mt-10 pt-7 border-t border-white/10 flex flex-wrap items-center justify-center gap-5 text-[12px] text-[#F6E7D5]/80">
                  {[
                    'Nanakramguda (Kidz District)',
                    'Kokapet (Peekazoo)',
                    'Kismathpur (Play Panda · Coming Soon)',
                  ].map((loc) => (
                    <span key={loc} className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#F6E7D5]" />
                      {loc}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-wider uppercase text-[#F6E7D5]/55">
                  {BRAND.mantra}
                </p>
              </DepthLayer>
            </div>
          </Tilt3D>
        </FadeUp>
      </div>
    </section>
  );
}
