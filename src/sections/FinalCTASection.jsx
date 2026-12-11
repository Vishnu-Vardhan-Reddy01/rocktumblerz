import { motion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';
import { FINAL_CTA_CONTENT, BRAND } from '../data/content';
import { FadeUp, Tilt3D, DepthLayer } from '../components/Playful3D';

export default function FinalCTASection({ onOpenBooking }) {
  return (
    <section className="bg-[#F9F6EF] py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <FadeUp>
          <Tilt3D maxTilt={4} scaleOnHover={1.008} className="rounded-[36px]">
            <div className="bg-[#2B1E12] rounded-[36px] px-7 sm:px-14 py-14 sm:py-18 text-center relative overflow-hidden shadow-[0_30px_60px_-20px_rgba(43,30,18,0.45)] border border-[#4A3724]">
              {/* Warm ambient spotlights */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at top right, rgba(242,213,138,0.16), transparent 55%), radial-gradient(ellipse at bottom left, rgba(168,185,154,0.14), transparent 55%)',
                }}
              />

              <DepthLayer z={25} className="relative z-10">
                {/* Floating mini 3D mascot crest */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mx-auto mb-6 w-28 h-20 flex items-center justify-center"
                >
                  <img
                    src="/assets/hero-section-img.png"
                    alt="Rock Tumblerz clay mascots"
                    className="h-20 object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
                  />
                </motion.div>

                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2D58A] mb-5">
                  {FINAL_CTA_CONTENT.eyebrow}
                </p>

                <h2 className="font-display text-[2.3rem] sm:text-[3.3rem] lg:text-[3.7rem] font-bold text-white leading-[1.07] tracking-tight max-w-2xl mx-auto">
                  {FINAL_CTA_CONTENT.headline}
                </h2>

                <p className="mt-6 text-lg font-display italic text-[#F2D58A]/90 max-w-xl mx-auto leading-relaxed">
                  {FINAL_CTA_CONTENT.lead}
                </p>

                <p className="mt-4 text-[15px] text-[#D8C9AD]/90 max-w-xl mx-auto leading-[1.78]">
                  {FINAL_CTA_CONTENT.body}
                </p>

                <p className="mt-3 text-[14.5px] font-medium text-white/90">
                  {FINAL_CTA_CONTENT.signOff}
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenBooking?.('nanakramguda')}
                    className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#F2D58A] text-[#2B1E12] font-bold text-[14px] tactile-btn-butter cursor-pointer"
                  >
                    <Calendar size={16} />
                    <span>{FINAL_CTA_CONTENT.cta}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBooking?.('kismathpur')}
                    className="px-7 py-4 rounded-full border border-white/25 text-white font-semibold text-[14px] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Kismathpur Waitlist →
                  </button>
                </div>

                <div className="mt-10 pt-7 border-t border-white/10 flex flex-wrap items-center justify-center gap-5 text-[12px] text-[#D8C9AD]/75">
                  {[
                    'Nanakramguda (Kidz District)',
                    'Kokapet (Peekazoo)',
                    'Kismathpur (Play Panda · Coming Soon)',
                  ].map((loc) => (
                    <span key={loc} className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#F2D58A]" />
                      {loc}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-wider uppercase text-white/40">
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
