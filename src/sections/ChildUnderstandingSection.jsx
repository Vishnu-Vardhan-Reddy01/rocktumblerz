import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CHILD_UNDERSTANDING } from '../data/content';
import { FadeUp } from '../components/Playful3D';
import { BunnyAttentive } from '../components/CompanionWorld';

export default function ChildUnderstandingSection() {
  const reportText = CHILD_UNDERSTANDING.paragraphs[1];
  const reportPhrase = 'Child Understanding Report';
  const [beforeReport, afterReport] = reportText.includes(reportPhrase)
    ? reportText.split(reportPhrase)
    : [reportText, ''];

  return (
    <section id="understanding" className="bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <FadeUp>
          <div className="text-center mb-12 sm:mb-14">
            <h2 className="font-display text-[2.1rem] sm:text-[2.75rem] font-bold text-[#342213] leading-tight">
              {CHILD_UNDERSTANDING.label}
            </h2>
            <span
              aria-hidden="true"
              className="block mx-auto mt-3 w-14 h-[3px] rounded-full bg-[#BF440F]"
            />
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left — Educator & Child Photograph */}
          <div className="lg:col-span-5">
            <FadeUp delay={0.06}>
              <div className="rounded-2xl overflow-hidden border border-[#F6E7D5] shadow-md aspect-square bg-[#F6E7D5]">
                <img
                  src="/assets/philosophy-teaching.jpg"
                  alt="Educator carefully observing and guiding a toddler during hands-on play"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>
          </div>

          {/* Right — Editorial Narrative */}
          <div className="lg:col-span-7 relative">
            <FadeUp delay={0.12}>
              <div className="space-y-5 text-[15.5px] sm:text-[16px] text-[#55534E] leading-[1.82]">
                <p>{CHILD_UNDERSTANDING.intro}</p>
                <p>{CHILD_UNDERSTANDING.paragraphs[0]}</p>
                <p>
                  {beforeReport}
                  {reportText.includes(reportPhrase) && (
                    <strong className="font-bold text-[#342213]">{reportPhrase}</strong>
                  )}
                  {afterReport}
                </p>
              </div>
              <div className="mt-6 flex justify-end">
                <BunnyAttentive size={62} />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Closing Quote Band */}
      <div className="bg-[#F6E7D5] border-t border-b border-[#E4D2BC] py-12 sm:py-14 px-5 text-center">
        <FadeUp>
          <blockquote className="font-display text-[1.5rem] sm:text-[2rem] font-medium text-[#342213] max-w-3xl mx-auto leading-snug">
            {CHILD_UNDERSTANDING.quote}
          </blockquote>
        </FadeUp>
      </div>

      {/* Bottom Prev / Next Navigation */}
      <div className="bg-[#FFFFFF] border-b border-[#F6E7D5] py-6 sm:py-7">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14.5px]">
          <Link
            to="/movement"
            className="inline-flex items-center gap-2 font-medium text-[#55534E] hover:text-[#342213] transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            <span>Why Movement Matters</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
          >
            <span>Back to Home</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
