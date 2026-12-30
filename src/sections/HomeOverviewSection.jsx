import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { CENTRES_DATA } from '../data/content';
import { FadeUp } from '../components/Playful3D';
import { FoundationCompanion, BirdArrive } from '../components/CompanionWorld';

const FOUNDATIONS_PREVIEW = [
  { title: 'Body Confidence', img: '/assets/foundation-body-confidence.png', note: 'Strength & balance' },
  { title: 'Creativity', img: '/assets/foundation-creativity.png', note: 'Curiosity & wonder' },
  { title: 'Language', img: '/assets/foundation-language.png', note: 'Listening & expression' },
  { title: 'Emotional Regulation', img: '/assets/foundation-emotional-regulation.png', note: 'Feelings & calm' },
  { title: 'Focus & Attention', img: '/assets/foundation-focus-attention.png', note: 'Observation & play' },
  { title: 'Independence', img: '/assets/foundation-independence.png', note: 'Choices & confidence' },
];

const MORNING_MOMENTS = [
  { time: '9:00 AM', label: 'Welcome & Explore' },
  { time: '9:45 AM', label: 'Movement & Body Awareness' },
  { time: '11:20 AM', label: 'Purposeful Learning' },
];

export default function HomeOverviewSection() {
  return (
    <div className="relative">
      {/* CHAPTER 2 — Philosophy & Movement (Soft Sand, open editorial split) */}
      <section className="bg-[#F6E7D5] border-t border-b border-[#E4D2BC] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 space-y-20 lg:space-y-24">
          {/* Philosophy */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeUp className="lg:col-span-6">
              <div className="rounded-[24px] overflow-hidden border border-[#E4D2BC] shadow-sm aspect-[4/3] bg-[#FFFFFF]">
                <img
                  src="/assets/movement-climbing.jpg"
                  alt="Toddler climbing safely inside the Rock Tumblerz open playscape"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.08} className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#BF440F] mb-3">
                Our Philosophy
              </p>
              <h2 className="font-display text-[1.95rem] sm:text-[2.4rem] font-bold text-[#342213] leading-[1.15]">
                An open playscape, not conventional classrooms.
              </h2>
              <p className="mt-4 text-[15.5px] text-[#55534E] leading-[1.8] max-w-lg">
                Young children learn by moving, climbing and investigating. Our approach pairs that freedom with short, purposeful teaching so school readiness never rushes childhood.
              </p>
              <Link
                to="/philosophy"
                className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
              >
                <span>Read Our Philosophy</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeUp>
          </div>

          {/* Why Movement Matters */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <FadeUp className="lg:col-span-6 order-2 lg:order-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F2F2B] mb-3">
                Why Movement Matters
              </p>
              <h2 className="font-display text-[1.95rem] sm:text-[2.4rem] font-bold text-[#342213] leading-[1.15]">
                A child’s belief in “I can” begins with “I did it.”
              </h2>
              <p className="mt-4 text-[15.5px] text-[#55534E] leading-[1.8] max-w-lg">
                When children climb, balance, try again and explore imaginative Learning Worlds, they build far more than strength — they build quiet self-belief.
              </p>
              <Link
                to="/movement"
                className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
              >
                <span>Discover Why Movement Matters</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeUp>

            <FadeUp delay={0.08} className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-[24px] overflow-hidden border border-[#E4D2BC] shadow-sm aspect-[4/3] bg-[#FFFFFF]">
                <img
                  src="/assets/movement-curiosity.jpg"
                  alt="Two toddlers looking outside curiously with toy spyglasses"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CHAPTER 3 — Six Foundations (Pure White, breathing room + stone animals) */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#BF440F] mb-3">
                Growing in Every Way
              </p>
              <h2 className="font-display text-[2rem] sm:text-[2.6rem] font-bold text-[#342213] leading-tight">
                Readiness before academics.
              </h2>
              <p className="mt-3 text-[15px] text-[#55534E] leading-relaxed">
                Six interconnected foundations nurtured at each child’s own pace.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
            {FOUNDATIONS_PREVIEW.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.04}>
                <div className="text-center flex flex-col items-center">
                  <div className="h-[88px] flex items-end justify-center mb-3">
                    <FoundationCompanion
                      src={item.img}
                      alt={item.title}
                      index={i}
                      className="max-h-[84px] w-auto object-contain"
                    />
                  </div>
                  <h3 className="font-display text-[1rem] font-semibold text-[#342213] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-[#55534E]">{item.note}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.1}>
            <div className="mt-12 text-center">
              <Link
                to="/curriculum"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
              >
                <span>Explore the Six Foundations & Child Report</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeUp>

          {/* Subtle credibility line for parents */}
          <FadeUp delay={0.14}>
            <div className="mt-14 pt-8 border-t border-[#F6E7D5] flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center text-[13.5px] text-[#55534E]">
              <span>
                Guided by <strong className="text-[#342213]">Dr. Saroj Arya</strong> (National Awardee, 2024) &amp; <strong className="text-[#342213]">Dr. Ritika Srivastava</strong> (PhD, TISS)
              </span>
              <Link
                to="/people"
                className="font-bold text-[#BF440F] hover:text-[#9F2F2B] whitespace-nowrap inline-flex items-center gap-1 transition-colors"
              >
                <span>Meet Our People</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CHAPTER 4 — Morning Preview & Centres (Soft Sand, clean scannable split) */}
      <section className="relative bg-[#F6E7D5] border-t border-b border-[#E4D2BC] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative">
          <BirdArrive
            size={42}
            delay={0.35}
            flip
            withLeaf
            className="hidden md:block absolute -top-12 right-8"
          />

          <div className="grid lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Morning Preview */}
            <FadeUp className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#BF440F] mb-3">
                A Morning Here
              </p>
              <h2 className="font-display text-[1.9rem] sm:text-[2.25rem] font-bold text-[#342213] leading-tight">
                Three little hours. A whole world of experiences.
              </h2>

              <ul className="mt-7 space-y-4">
                {MORNING_MOMENTS.map((m) => (
                  <li key={m.time} className="flex items-center gap-5 pb-4 border-b border-[#E4D2BC] last:border-b-0 last:pb-0">
                    <span className="w-20 shrink-0 text-[13.5px] font-bold text-[#BF440F] tabular-nums">
                      {m.time}
                    </span>
                    <span className="font-display text-[1.2rem] font-medium text-[#342213]">
                      {m.label}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/day"
                className="mt-7 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
              >
                <span>See the Full Morning Rhythm</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeUp>

            {/* Centres Preview */}
            <FadeUp delay={0.08} className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F2F2B] mb-3">
                Our Centres
              </p>
              <h2 className="font-display text-[1.9rem] sm:text-[2.25rem] font-bold text-[#342213] leading-tight">
                Find your Rock Tumblerz.
              </h2>

              <ul className="mt-7 space-y-4">
                {CENTRES_DATA.centres.map((c) => (
                  <li
                    key={c.id}
                    className="flex items-center justify-between gap-4 pb-4 border-b border-[#E4D2BC] last:border-b-0 last:pb-0"
                  >
                    <div>
                      <p className="font-display text-[1.15rem] font-semibold text-[#342213] flex items-center gap-1.5">
                        <MapPin size={14} className="text-[#BF440F]" />
                        {c.name}
                      </p>
                      <p className="text-[13px] text-[#55534E] ml-5">{c.venue}</p>
                    </div>
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shrink-0 ${
                        c.comingSoon
                          ? 'bg-[#FFFFFF] text-[#9F2F2B] border border-[#E4D2BC]'
                          : 'bg-[#BF440F] text-[#FFFFFF]'
                      }`}
                    >
                      {c.status}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-6 text-[14px] font-bold">
                <Link
                  to="/centres"
                  className="inline-flex items-center gap-1.5 text-[#BF440F] hover:text-[#9F2F2B] transition-colors group"
                >
                  <span>Explore Centres</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/admissions"
                  className="text-[#342213] hover:text-[#BF440F] transition-colors"
                >
                  Admissions
                </Link>
                <Link
                  to="/faq"
                  className="text-[#342213] hover:text-[#BF440F] transition-colors"
                >
                  FAQs
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
