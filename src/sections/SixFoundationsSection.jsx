import { FOUNDATIONS_DATA } from '../data/content';
import { FadeUp, FloatingPebblesStage } from '../components/Playful3D';
import { FoundationCompanion } from '../components/CompanionWorld';

const foundationImages = [
  '/assets/foundation-body-confidence.png',
  '/assets/foundation-creativity.png',
  '/assets/foundation-language.png',
  '/assets/foundation-emotional-regulation.png',
  '/assets/foundation-focus-attention.png',
  '/assets/foundation-independence.png',
];

export default function SixFoundationsSection() {
  return (
    <section id="foundations" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <FadeUp>
            <h1 className="font-display text-[2.45rem] sm:text-[3.35rem] lg:text-[3.75rem] font-bold text-[#342213] leading-[1.08] tracking-tight">
              {FOUNDATIONS_DATA.label}
            </h1>
            <span
              aria-hidden="true"
              className="block mx-auto mt-3.5 w-14 h-[3px] rounded-full bg-[#BF440F]"
            />
          </FadeUp>

          <FadeUp delay={0.06}>
            <p className="mt-6 font-display text-[1.4rem] sm:text-[1.8rem] font-semibold text-[#BF440F] leading-snug">
              {FOUNDATIONS_DATA.headline}
            </p>
          </FadeUp>

          <FadeUp delay={0.12}>
            <p className="mt-5 text-[15.5px] sm:text-[16px] text-[#55534E] leading-[1.78] max-w-2xl mx-auto">
              {FOUNDATIONS_DATA.intro}
            </p>
          </FadeUp>
        </div>

        {/* Clean 3x2 Stone-Animal Foundations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 sm:gap-y-14">
          {FOUNDATIONS_DATA.items.map((f, i) => (
            <FadeUp key={f.num} delay={i * 0.05}>
              <article className="text-center px-2 flex flex-col items-center group">
                <div className="h-[108px] sm:h-[118px] flex items-end justify-center mb-4">
                  <FoundationCompanion
                    src={foundationImages[i]}
                    alt={`${f.title} stone character illustration`}
                    index={i}
                    className="max-h-[104px] sm:max-h-[114px] w-auto object-contain transition-transform duration-300 group-hover:-translate-y-1"
                  />
                </div>

                <h2 className="font-display text-[1.4rem] sm:text-[1.55rem] font-semibold text-[#BF440F] mb-2.5 leading-snug">
                  {f.title}
                </h2>

                <p className="text-[14.5px] text-[#55534E] leading-[1.75] max-w-[300px]">
                  {f.full}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Soft Sand Readiness Band */}
      <div className="bg-[#F6E7D5] border-t border-b border-[#E4D2BC] py-12 sm:py-14 px-5 text-center">
        <FadeUp>
          <p className="text-[15px] sm:text-[15.5px] text-[#55534E] leading-[1.75] max-w-3xl mx-auto mb-4">
            {FOUNDATIONS_DATA.closing}
          </p>
          <h2 className="font-display text-[1.75rem] sm:text-[2.25rem] font-medium text-[#342213] leading-snug">
            {FOUNDATIONS_DATA.mantra}
          </h2>
        </FadeUp>
      </div>
    </section>
  );
}
