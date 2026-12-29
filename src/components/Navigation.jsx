import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Calendar, ChevronDown, Sparkles, Menu, X, ArrowRight } from 'lucide-react';
import { RockTumblerzLogo } from './Playful3D';

const approachDropdown = [
  { label: 'Our Philosophy', to: '/philosophy', desc: 'Open playscape & purposeful teaching', dot: '#BF440F' },
  { label: 'Why Movement Matters', to: '/movement', desc: 'From “I did it!” to “I can”', dot: '#9F2F2B' },
  { label: 'Growing in Every Way', to: '/curriculum', desc: 'Six foundations & Child Report', dot: '#342213' },
];

const desktopLinks = [
  { label: 'A Morning Here', to: '/day', special: true },
  { label: 'Our People', to: '/people' },
  { label: 'Centres', to: '/centres' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'FAQ', to: '/faq' },
];

const mobileGroups = [
  {
    group: 'Discover',
    items: [
      { label: 'Home', to: '/', note: 'A Different Way to Begin' },
      { label: 'Our Philosophy', to: '/philosophy', note: 'Open playscape & purposeful teaching' },
      { label: 'Why Movement Matters', to: '/movement', note: 'Confidence begins before words' },
    ],
  },
  {
    group: 'Curriculum & Daily Rhythm',
    items: [
      { label: 'Growing in Every Way', to: '/curriculum', note: 'Six foundations & Child Understanding Report' },
      { label: 'A Morning at Rock Tumblerz', to: '/day', note: 'Three little hours · 9 AM – 12 PM', special: true },
      { label: 'People & Expertise', to: '/people', note: 'Advisors, leadership & educators' },
    ],
  },
  {
    group: 'Visit & Enrol',
    items: [
      { label: 'Our Centres', to: '/centres', note: 'Nanakramguda · Kokapet · Kismathpur' },
      { label: 'Admissions', to: '/admissions', note: 'Every child begins differently' },
      { label: 'Frequently Asked Questions', to: '/faq', note: '13 parent questions answered' },
    ],
  },
];

export default function Navigation({ onOpenBooking, onOpenStories }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isApproachActive = ['/philosophy', '/movement', '/curriculum'].includes(location.pathname);

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  const bookVisit = () => {
    setMobileOpen(false);
    onOpenBooking?.('nanakramguda');
  };

  const handleNavClick = (to) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  const transition = reduceMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFFFF]/95 backdrop-blur-xl border-b border-[#F6E7D5] shadow-[0_8px_30px_rgba(52,34,19,0.06)]'
            : 'bg-[#FFFFFF]/90 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-16 sm:h-[74px]">

            {/* Brand Logo */}
            <Link
              to="/"
              onClick={() => { setMobileOpen(false); setDropdownOpen(false); }}
              className="shrink-0"
            >
              <RockTumblerzLogo size={48} />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              <DesktopNavLink
                label="Home"
                active={isActive('/')}
                onClick={() => handleNavClick('/')}
              />

              {/* Approach Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((p) => !p)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                    isApproachActive || dropdownOpen
                      ? 'text-[#342213] bg-[#F6E7D5] border border-[#E4D2BC] shadow-xs'
                      : 'text-[#342213]/80 hover:text-[#BF440F] hover:bg-[#F6E7D5]/60'
                  }`}
                >
                  <span>Our Approach</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={transition}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80"
                    >
                      <div className="bg-[#FFFFFF] rounded-3xl border border-[#F6E7D5] shadow-[0_20px_50px_rgba(52,34,19,0.12)] overflow-hidden p-2">
                        {approachDropdown.map((item) => {
                          const active = isActive(item.to);
                          return (
                            <button
                              key={item.to}
                              type="button"
                              onClick={() => handleNavClick(item.to)}
                              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left transition-all group cursor-pointer ${
                                active ? 'bg-[#F6E7D5]' : 'hover:bg-[#F6E7D5]/60'
                              }`}
                            >
                              <span
                                className="w-3 h-3 rounded-full clay-pebble shrink-0"
                                style={{ backgroundColor: item.dot }}
                              />
                              <div className="flex-1">
                                <div className="text-[13.5px] font-semibold text-[#342213]">{item.label}</div>
                                <div className="text-[11.5px] text-[#55534E] mt-0.5">{item.desc}</div>
                              </div>
                              <ArrowRight
                                size={13}
                                className="text-[#55534E]/60 group-hover:text-[#BF440F] group-hover:translate-x-0.5 shrink-0 transition-all"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {desktopLinks.map((item) => (
                <DesktopNavLink
                  key={item.to}
                  label={item.label}
                  special={item.special}
                  active={isActive(item.to)}
                  onClick={() => handleNavClick(item.to)}
                />
              ))}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={bookVisit}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#BF440F] text-[#FFFFFF] text-[13px] font-semibold tactile-btn-dark cursor-pointer"
              >
                <Calendar size={14} className="text-[#F6E7D5]" />
                <span>Book a Visit</span>
              </button>
            </div>

            {/* Mobile Right */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={bookVisit}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#BF440F] hover:bg-[#9F2F2B] text-[#FFFFFF] text-[12px] font-semibold cursor-pointer shadow-sm transition-colors"
              >
                <Calendar size={12} className="text-[#F6E7D5]" />
                <span>Visit</span>
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileOpen(true)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#FFFFFF] border border-[#E4D2BC] text-[#342213] cursor-pointer shadow-xs"
                aria-label="Open navigation menu"
              >
                <Menu size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── MOBILE DRAWER ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-[#342213]/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 310, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[86vw] max-w-sm bg-[#FFFFFF] overflow-y-auto lg:hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 pt-5 pb-5 border-b border-[#F6E7D5]">
                <RockTumblerzLogo size={40} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#E4D2BC] flex items-center justify-center cursor-pointer"
                  aria-label="Close menu"
                >
                  <X size={16} className="text-[#55534E]" />
                </button>
              </div>

              <div className="px-6 py-4 flex gap-3 border-b border-[#F6E7D5]">
                <button
                  type="button"
                  onClick={bookVisit}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#BF440F] text-[#FFFFFF] text-[13px] font-semibold cursor-pointer"
                >
                  <Calendar size={13} className="text-[#F6E7D5]" />
                  <span>Book a Visit</span>
                </button>
                {onOpenStories && (
                  <button
                    type="button"
                    onClick={() => { setMobileOpen(false); onOpenStories?.(); }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#FFFFFF] border border-[#E4D2BC] text-[#342213] text-[13px] font-semibold cursor-pointer"
                  >
                    <Sparkles size={13} className="text-[#BF440F]" />
                    <span>60-Sec Tour</span>
                  </button>
                )}
              </div>

              <div className="flex-1 px-6 py-5">
                {mobileGroups.map((section, si) => (
                  <motion.div
                    key={section.group}
                    initial={reduceMotion ? {} : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: si * 0.05 + 0.06 }}
                    className="mb-6"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#BF440F] mb-2.5">
                      {section.group}
                    </p>
                    <div className="space-y-1.5">
                      {section.items.map((item) => {
                        const active = isActive(item.to);
                        return (
                          <button
                            key={item.to}
                            type="button"
                            onClick={() => handleNavClick(item.to)}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#F6E7D5] border border-[#E4D2BC]'
                                : 'bg-[#FFFFFF] hover:bg-[#F6E7D5]/55 border border-transparent'
                            }`}
                          >
                            <div>
                              <div className="text-[14px] font-semibold text-[#342213] flex items-center gap-1.5">
                                {item.label}
                                {item.special && (
                                  <span className="inline-block w-2 h-2 rounded-full bg-[#BF440F]" />
                                )}
                              </div>
                              <div className="text-[11.5px] text-[#55534E] mt-0.5">{item.note}</div>
                            </div>
                            <ArrowRight size={14} className="text-[#BF440F] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="px-6 pb-8 pt-4 border-t border-[#F6E7D5] bg-[#F6E7D5]/55">
                <button
                  type="button"
                  onClick={bookVisit}
                  className="w-full py-3.5 rounded-full bg-[#BF440F] text-[#FFFFFF] font-bold text-[14px] cursor-pointer tactile-btn-dark"
                >
                  Book a Centre Visit
                </button>
                <p className="text-center text-[11px] text-[#55534E] mt-3">
                  Ages 1–4 · Monday–Friday · 9 AM–12 PM
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function DesktopNavLink({ label, active, special, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
        active ? 'text-[#BF440F] font-semibold' : 'text-[#342213]/85 hover:text-[#BF440F] hover:bg-[#F6E7D5]/60'
      }`}
    >
      {active && (
        <motion.span
          layoutId="desktop-nav-pill"
          className="absolute inset-0 rounded-full bg-[#F6E7D5] border border-[#E4D2BC] shadow-xs"
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
        />
      )}
      <span className="relative z-10 flex items-center gap-1.5">
        {label}
        {special && <span className="w-1.5 h-1.5 rounded-full bg-[#BF440F]" />}
      </span>
    </button>
  );
}
