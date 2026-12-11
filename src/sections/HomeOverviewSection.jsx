import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Clock, Users, HelpCircle, Sparkles } from 'lucide-react';
import {
  HOME_PREVIEWS,
  FOUNDATIONS_DATA,
  CHILD_UNDERSTANDING,
  PEOPLE_DATA,
  CENTRES_DATA,
  ADMISSIONS_DATA,
  FAQS_DATA,
} from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  TactileIcon3D,
} from '../components/Playful3D';

export default function HomeOverviewSection({ onOpenBooking }) {
  return (
    <div className="bg-[#FFFDF9] relative">

      {/* 1. OUR PHILOSOPHY + WHY MOVEMENT MATTERS — 3D Split Preview */}
      <section className="py-20 lg:py-28 border-t border-[#E9DFCE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">

            {/* Philosophy 3D Card */}
            <FadeUp>
              <Tilt3D maxTilt={6} className="rounded-[32px]">
                <div className="clay-card rounded-[32px] border border-[#E6DAC6] p-8 sm:p-10 h-full flex flex-col justify-between bg-white">
                  <DepthLayer z={22}>
                    <SectionEyebrow label={HOME_PREVIEWS.philosophy.label} color="#E9A18A" />
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1E12] leading-snug mb-5">
                      {HOME_PREVIEWS.philosophy.headline}
                    </h2>
                    <div className="space-y-3.5 text-[14.5px] text-[#5C4E38] leading-[1.78]">
                      {HOME_PREVIEWS.philosophy.points.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    <blockquote className="mt-6 pl-4 border-l-3 border-[#E9A18A] font-display italic text-[16px] text-[#2B1E12]">
                      “{HOME_PREVIEWS.philosophy.quote}”
                    </blockquote>
                  </DepthLayer>

                  <DepthLayer z={28} className="mt-8 pt-6 border-t border-[#EEE6D8]">
                    <Link
                      to={HOME_PREVIEWS.philosophy.to}
                      className="inline-flex items-center gap-2 text-[14px] font-bold text-[#2B1E12] hover:text-[#7A6349] group"
                    >
                      <span>{HOME_PREVIEWS.philosophy.cta}</span>
                      <ArrowRight size={15} className="text-[#E9A18A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>

            {/* Why Movement Matters 3D Card */}
            <FadeUp delay={0.08}>
              <Tilt3D maxTilt={6} className="rounded-[32px]">
                <div
                  className="clay-card rounded-[32px] border border-[#E6DAC6] p-8 sm:p-10 h-full flex flex-col justify-between"
                  style={{ background: 'linear-gradient(155deg, #FFFDF9 0%, #F7EFE2 100%)' }}
                >
                  <DepthLayer z={22}>
                    <SectionEyebrow label={HOME_PREVIEWS.movement.label} color="#A8B99A" />
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B1E12] leading-snug mb-3">
                      {HOME_PREVIEWS.movement.headline}
                    </h2>
                    <p className="font-display italic text-[16px] text-[#7A6349] mb-5">
                      {HOME_PREVIEWS.movement.subhead}
                    </p>
                    <div className="space-y-3.5 text-[14.5px] text-[#5C4E38] leading-[1.78]">
                      {HOME_PREVIEWS.movement.points.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    {/* Playful 3D "I did it" -> "I can" badge */}
                    <div className="mt-6 p-4 rounded-2xl bg-white/90 border border-[#E6DAC6] flex items-center gap-3.5 shadow-xs">
                      <TactileIcon3D kind="climb" color="#A8B99A" size={44} />
                      <p className="font-display italic text-[15.5px] text-[#2B1E12]">
                        {HOME_PREVIEWS.movement.quote}
                      </p>
                    </div>
                  </DepthLayer>

                  <DepthLayer z={28} className="mt-8 pt-6 border-t border-[#E2D6C3]">
                    <Link
                      to={HOME_PREVIEWS.movement.to}
                      className="inline-flex items-center gap-2 text-[14px] font-bold text-[#2B1E12] hover:text-[#7A6349] group"
                    >
                      <span>{HOME_PREVIEWS.movement.cta}</span>
                      <ArrowRight size={15} className="text-[#6F8B61] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>

          </div>
        </div>
      </section>

      {/* 2. THE ROCK TUMBLERZ EXPERIENCE + MORNING PREVIEW */}
      <section className="py-20 lg:py-24 bg-[#F9F6EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <Tilt3D maxTilt={4} className="rounded-[36px]">
              <div className="clay-card rounded-[36px] border border-[#E6DAC6] bg-white p-8 sm:p-12 grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <DepthLayer z={22}>
                    <SectionEyebrow label={HOME_PREVIEWS.experience.label} color="#F2D58A" />
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1E12] leading-tight mb-5">
                      {HOME_PREVIEWS.experience.headline}
                    </h2>
                    <div className="space-y-3.5 text-[15px] text-[#5C4E38] leading-[1.8]">
                      {HOME_PREVIEWS.experience.points.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    <p className="mt-5 font-display italic text-lg text-[#2B1E12]">
                      {HOME_PREVIEWS.experience.quote}
                    </p>
                    <div className="mt-7">
                      <Link
                        to={HOME_PREVIEWS.experience.to}
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#2B1E12] text-[#F9F6EF] text-[13.5px] font-semibold tactile-btn-dark"
                      >
                        <Clock size={14} className="text-[#F2D58A]" />
                        <span>{HOME_PREVIEWS.experience.cta}</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </DepthLayer>
                </div>

                {/* Right interactive clay artwork card */}
                <div className="lg:col-span-5">
                  <DepthLayer z={32}>
                    <div className="rounded-[28px] overflow-hidden border-2 border-[#EFE5D4] bg-[#F9F6EF] p-5 text-center shadow-inner">
                      <motion.img
                        src="/assets/rocktumblerz-hero-artwork.png"
                        alt="Protecting the extraordinary experience of being little"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-full max-w-[290px] mx-auto rounded-2xl shadow-sm"
                      />
                      <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {['Movement', 'Learning Worlds', 'Storytelling', 'Music', 'Routines'].map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-white border border-[#E6DAC6] text-[11.5px] font-semibold text-[#5C4E38]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </DepthLayer>
                </div>
              </div>
            </Tilt3D>
          </FadeUp>
        </div>
      </section>

      {/* 3. GROWING IN EVERY WAY (6 Foundations Preview) + UNDERSTANDING EVERY CHILD */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <FadeUp>
              <SectionEyebrow label={FOUNDATIONS_DATA.label} color="#8BB4D6" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2B1E12] max-w-2xl leading-tight">
                Six interconnected areas we nurture in early childhood.
              </h2>
              <p className="mt-3 text-[15px] text-[#5C4E38] max-w-xl leading-relaxed">
                {FOUNDATIONS_DATA.intro}
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <Link
                to="/curriculum"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F9F6EF] border border-[#D8C9AD] text-[13.5px] font-bold text-[#2B1E12] hover:bg-[#F2ECE0] transition-colors shrink-0"
              >
                <span>Explore the Six Foundations</span>
                <ArrowRight size={14} />
              </Link>
            </FadeUp>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {FOUNDATIONS_DATA.items.map((item, i) => {
              const iconKinds = ['climb', 'creativity', 'language', 'emotion', 'focus', 'independence'];
              return (
                <FadeUp key={item.num} delay={i * 0.05}>
                  <Tilt3D maxTilt={7} className="rounded-[26px]">
                    <div className="clay-card rounded-[26px] border border-[#E6DAC6] p-6 h-full bg-[#FFFDF9]">
                      <DepthLayer z={20} className="flex items-start gap-4">
                        <TactileIcon3D kind={iconKinds[i]} color={item.color} size={48} />
                        <div>
                          <span className="text-[11px] font-bold tracking-widest text-[#9A7B4F]">{item.num}</span>
                          <h3 className="font-display text-lg font-bold text-[#2B1E12] mt-0.5 mb-1.5">
                            {item.title}
                          </h3>
                          <p className="text-[13.5px] text-[#6B5B3E] leading-relaxed">{item.short}</p>
                        </div>
                      </DepthLayer>
                    </div>
                  </Tilt3D>
                </FadeUp>
              );
            })}
          </div>

          {/* Understanding Every Child + People & Expertise quick cards */}
          <div className="grid lg:grid-cols-2 gap-8">
            <FadeUp>
              <Tilt3D maxTilt={5} className="rounded-[28px]">
                <div className="clay-card rounded-[28px] border border-[#E6DAC6] p-7 sm:p-8 bg-[#F9F6EF] h-full flex flex-col justify-between">
                  <DepthLayer z={20}>
                    <SectionEyebrow label={CHILD_UNDERSTANDING.label} color="#A8B99A" />
                    <h3 className="font-display text-2xl font-bold text-[#2B1E12] mb-2">
                      {CHILD_UNDERSTANDING.headline}
                    </h3>
                    <p className="font-display italic text-[15px] text-[#7A6349] mb-3">
                      {CHILD_UNDERSTANDING.subhead}
                    </p>
                    <p className="text-[14px] text-[#5C4E38] leading-[1.75]">
                      {CHILD_UNDERSTANDING.paragraphs[1]}
                    </p>
                  </DepthLayer>
                  <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#E2D6C3]">
                    <Link
                      to="/curriculum#understanding"
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#2B1E12] group"
                    >
                      <span>Understanding Every Child</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>

            <FadeUp delay={0.08}>
              <Tilt3D maxTilt={5} className="rounded-[28px]">
                <div className="clay-card rounded-[28px] border border-[#E6DAC6] p-7 sm:p-8 bg-[#FFFDF9] h-full flex flex-col justify-between">
                  <DepthLayer z={20}>
                    <SectionEyebrow label={PEOPLE_DATA.label} color="#E9A18A" />
                    <h3 className="font-display text-2xl font-bold text-[#2B1E12] mb-3">
                      {PEOPLE_DATA.headline}
                    </h3>
                    <p className="text-[14px] text-[#5C4E38] leading-[1.75] mb-4">
                      {PEOPLE_DATA.paragraphs[0]}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PEOPLE_DATA.advisors.map((a) => (
                        <span
                          key={a.name}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F9F6EF] border border-[#E6DAC6] text-[12px] font-semibold text-[#2B1E12]"
                        >
                          <Users size={12} className="text-[#9A7B4F]" />
                          {a.name}
                        </span>
                      ))}
                    </div>
                  </DepthLayer>
                  <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#EEE6D8]">
                    <Link
                      to="/people"
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#2B1E12] group"
                    >
                      <span>Meet Our People & Expertise</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 4. OUR CENTRES + ADMISSIONS + FAQ QUICK LINKS */}
      <section className="py-20 lg:py-24 bg-[#F5EFE3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-7">

            {/* Centres Preview */}
            <FadeUp>
              <Tilt3D maxTilt={6} className="rounded-[28px]">
                <div className="clay-card rounded-[28px] border border-[#E6DAC6] bg-white p-7 h-full flex flex-col justify-between">
                  <DepthLayer z={20}>
                    <SectionEyebrow label={CENTRES_DATA.label} color="#A8B99A" />
                    <h3 className="font-display text-2xl font-bold text-[#2B1E12] mb-2">
                      {CENTRES_DATA.headline}
                    </h3>
                    <p className="text-[13.5px] text-[#5C4E38] mb-5">{CENTRES_DATA.subhead}</p>
                    <div className="space-y-2.5">
                      {CENTRES_DATA.centres.map((c) => (
                        <div key={c.id} className="flex items-center justify-between p-3 rounded-2xl bg-[#F9F6EF] border border-[#EAE0CF]">
                          <div>
                            <div className="text-[13.5px] font-bold text-[#2B1E12] flex items-center gap-1.5">
                              <MapPin size={12} className="text-[#9A7B4F]" />
                              {c.name}
                            </div>
                            <div className="text-[11.5px] text-[#7A6349]">{c.venue}</div>
                          </div>
                          <span
                            className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full"
                            style={{ backgroundColor: `${c.color}30`, color: '#2B1E12' }}
                          >
                            {c.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </DepthLayer>
                  <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#EEE6D8]">
                    <Link
                      to="/centres"
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#2B1E12] group"
                    >
                      <span>Discover Our Centres</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>

            {/* Admissions Preview */}
            <FadeUp delay={0.07}>
              <Tilt3D maxTilt={6} className="rounded-[28px]">
                <div className="clay-card rounded-[28px] border border-[#E6DAC6] bg-white p-7 h-full flex flex-col justify-between">
                  <DepthLayer z={20}>
                    <SectionEyebrow label={ADMISSIONS_DATA.label} color="#F2D58A" />
                    <h3 className="font-display text-2xl font-bold text-[#2B1E12] mb-3">
                      {ADMISSIONS_DATA.headline}
                    </h3>
                    <p className="text-[13.5px] text-[#5C4E38] leading-relaxed mb-5">
                      {ADMISSIONS_DATA.paragraphs[1]}
                    </p>
                    <div className="rounded-2xl bg-[#F9F6EF] border border-[#EAE0CF] p-4 space-y-2 text-[13px]">
                      <div className="flex justify-between">
                        <span className="text-[#9A7B4F] font-semibold">Ages</span>
                        <span className="font-bold text-[#2B1E12]">1–4 years</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#9A7B4F] font-semibold">Days</span>
                        <span className="font-bold text-[#2B1E12]">Monday to Friday</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#9A7B4F] font-semibold">Timings</span>
                        <span className="font-bold text-[#2B1E12]">9:00 AM–12:00 PM</span>
                      </div>
                    </div>
                  </DepthLayer>
                  <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#EEE6D8] flex items-center justify-between">
                    <Link
                      to="/admissions"
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#2B1E12] group"
                    >
                      <span>Explore Admissions</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenBooking?.('nanakramguda')}
                      className="text-[12px] font-bold px-3.5 py-1.5 rounded-full bg-[#2B1E12] text-[#F9F6EF] cursor-pointer"
                    >
                      Book Visit
                    </button>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>

            {/* FAQ Preview */}
            <FadeUp delay={0.14}>
              <Tilt3D maxTilt={6} className="rounded-[28px]">
                <div className="clay-card rounded-[28px] border border-[#E6DAC6] bg-white p-7 h-full flex flex-col justify-between">
                  <DepthLayer z={20}>
                    <SectionEyebrow label="Frequently Asked Questions" color="#E9A18A" />
                    <h3 className="font-display text-2xl font-bold text-[#2B1E12] mb-4">
                      Parent Questions Answered
                    </h3>
                    <div className="space-y-3">
                      {FAQS_DATA.slice(0, 3).map((faq) => (
                        <div key={faq.id} className="p-3.5 rounded-2xl bg-[#F9F6EF] border border-[#EAE0CF]">
                          <div className="flex items-start gap-2">
                            <HelpCircle size={14} className="text-[#E9A18A] shrink-0 mt-0.5" />
                            <p className="text-[13px] font-semibold text-[#2B1E12] leading-snug">
                              {faq.q.replace(/^\d+\.\s*/, '')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DepthLayer>
                  <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#EEE6D8]">
                    <Link
                      to="/faq"
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#2B1E12] group"
                    >
                      <Sparkles size={14} className="text-[#E9A18A]" />
                      <span>Explore All Frequently Asked Questions</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </DepthLayer>
                </div>
              </Tilt3D>
            </FadeUp>

          </div>
        </div>
      </section>

    </div>
  );
}
