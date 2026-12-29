import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, BookMarked, Sparkles } from 'lucide-react';
import { FAQS_DATA, FAQ_CATEGORIES } from '../data/content';
import {
  FadeUp,
  SectionEyebrow,
  FloatingPebblesStage,
} from '../components/Playful3D';
import { ButterflyDrift } from '../components/CompanionWorld';

export default function FAQSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openId, setOpenId] = useState(1);

  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQS_DATA
      : FAQS_DATA.filter((f) => f.category === selectedCategory);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
        <FadeUp>
          <div className="flex items-center justify-between gap-4">
            <SectionEyebrow label="Frequently Asked Questions" color="#BF440F" />
            <ButterflyDrift size={40} delay={0.4} className="hidden sm:block mb-4" />
          </div>
        </FadeUp>

        <FadeUp delay={0.05}>
          <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] font-bold text-[#342213] leading-[1.1] tracking-tight mb-5">
            Frequently Asked Questions
          </h1>
          <p className="text-[15.5px] text-[#55534E] leading-relaxed mb-8">
            Explore answers about our philosophy, movement-led approach, school readiness, and how we observe each child.
          </p>
        </FadeUp>

        {/* Interactive Category Tabs */}
        <FadeUp delay={0.08}>
          <div className="flex flex-wrap gap-2 mb-10">
            {FAQ_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    const first =
                      cat === 'All'
                        ? FAQS_DATA[0]
                        : FAQS_DATA.find((f) => f.category === cat);
                    if (first) setOpenId(first.id);
                  }}
                  className={`relative px-4 py-2 rounded-full text-[12px] sm:text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#342213]' : 'text-[#55534E] hover:text-[#342213] bg-[#FFFFFF] border border-[#F6E7D5]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="faq-cat-pill"
                      className="absolute inset-0 rounded-full bg-[#BF440F] border border-[#BF440F] shadow-xs"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* FAQ Cards Accordion */}
        <div className="space-y-3.5">
          {visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                layout
                className={`clay-card rounded-[26px] border transition-colors ${
                  isOpen ? 'border-[#342213] bg-white' : 'border-[#F6E7D5] bg-white/90 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="w-full flex items-start justify-between gap-4 p-6 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1.5">
                    <span className="inline-block text-[10.5px] font-bold uppercase tracking-wider text-[#BF440F]">
                      {faq.category}
                    </span>
                    <h2 className="font-display font-bold text-[1.05rem] sm:text-[1.15rem] text-[#342213] leading-snug">
                      {faq.q}
                    </h2>
                  </div>
                  <span
                    className={`w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#F6E7D5] flex items-center justify-center shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#BF440F]/40' : ''
                    }`}
                  >
                    <ChevronDown size={16} className="text-[#342213]" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-[#F6E7D5] space-y-3.5 text-[14.5px] text-[#55534E] leading-[1.82]">
                        {faq.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}

                        {faq.takeaway && (
                          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#F6E7D5] flex items-start gap-2.5">
                            <Sparkles size={15} className="text-[#BF440F] shrink-0 mt-0.5" />
                            <p className="font-semibold text-[#342213] text-[14px]">
                              {faq.takeaway}
                            </p>
                          </div>
                        )}

                        {faq.reference && (
                          <p className="flex items-center gap-2 text-[12.5px] italic text-[#55534E] pt-1">
                            <BookMarked size={13} className="text-[#BF440F] shrink-0" />
                            <span>{faq.reference}</span>
                          </p>
                        )}

                        {faq.note && (
                          <p className="text-[12px] italic text-[#55534E] bg-[#F6E7D5] p-3 rounded-xl">
                            {faq.note}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
