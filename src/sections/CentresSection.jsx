import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Clock,
  Navigation as NavIcon,
  Calendar,
  Map as MapIcon,
  Compass,
  ExternalLink,
} from 'lucide-react';
import { CENTRES_DATA, BRAND } from '../data/content';
import {
  FadeUp,
  Tilt3D,
  DepthLayer,
  SectionEyebrow,
  FloatingPebblesStage,
} from '../components/Playful3D';
import { BirdArrive } from '../components/CompanionWorld';

// Coordinates & positioning on the illustrated Hyderabad playscape map
const MAP_META = {
  nanakramguda: {
    x: 56,
    y: 28,
    areaLabel: 'Financial District',
    hours: 'Mon–Fri · 9:00 AM–12:00 PM',
    embedQuery: 'Kidz District Nanakramguda Hyderabad',
  },
  kokapet: {
    x: 28,
    y: 48,
    areaLabel: 'Near Gandipet & ORR',
    hours: 'Mon–Fri · 9:00 AM–12:00 PM',
    embedQuery: 'Peekazoo Kokapet Hyderabad',
  },
  kismathpur: {
    x: 68,
    y: 74,
    areaLabel: 'South-West Hyderabad',
    hours: 'Visits open once the centre opens',
    embedQuery: 'Play Panda Kismathpur Hyderabad',
  },
};

export default function CentresSection({ onOpenBooking }) {
  const [selectedId, setSelectedId] = useState('nanakramguda');
  const [mapMode, setMapMode] = useState('illustrated'); // 'illustrated' | 'google'

  const activeCentre =
    CENTRES_DATA.centres.find((c) => c.id === selectedId) || CENTRES_DATA.centres[0];
  const activeMeta = MAP_META[activeCentre.id];

  const openMaps = (q) => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="centres" className="relative bg-[#FFFFFF] pt-28 sm:pt-32 pb-20 lg:pb-28 overflow-hidden">
      <FloatingPebblesStage />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <FadeUp>
          <div className="flex items-center justify-between gap-4">
            <SectionEyebrow label={CENTRES_DATA.label} color="#9F2F2B" />
            <BirdArrive size={42} delay={0.35} flip className="hidden sm:block mb-4" />
          </div>
        </FadeUp>

        {/* Headline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <FadeUp delay={0.05}>
              <h1 className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.5rem] font-bold text-[#342213] leading-[1.08] tracking-tight">
                {CENTRES_DATA.headline}
              </h1>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="mt-4 font-display italic text-xl text-[#55534E]">
                {CENTRES_DATA.subhead}
              </p>
              <p className="mt-2.5 text-[15px] text-[#55534E] leading-[1.8]">
                {CENTRES_DATA.note}
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.12}>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-[#F6E7D5] text-[12.5px] font-semibold text-[#55534E] shrink-0">
              <Clock size={14} className="text-[#BF440F]" />
              <span>{BRAND.scheduleShort}</span>
            </div>
          </FadeUp>
        </div>

        {/* ─── INTERACTIVE 3-LOCATIONS MAP EXPLORER ─── */}
        <FadeUp delay={0.08}>
          <div className="clay-card rounded-[36px] border-2 border-[#F6E7D5] bg-white p-5 sm:p-8 mb-14 shadow-lg">
            {/* Top Toolbar: Location Pills + Map View Toggle */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#F6E7D5]">
              <div className="flex flex-wrap items-center gap-2">
                {CENTRES_DATA.centres.map((c) => {
                  const isSelected = c.id === selectedId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedId(c.id)}
                      className={`relative px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
                        isSelected
                          ? 'text-[#342213]'
                          : 'text-[#55534E] hover:text-[#342213] bg-[#FFFFFF] border border-[#F6E7D5]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="centre-map-pill"
                          className="absolute inset-0 rounded-full border-2 border-[#342213] shadow-xs"
                          style={{ backgroundColor: `${c.color}40` }}
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        />
                      )}
                      <span
                        className="relative z-10 w-2.5 h-2.5 rounded-full clay-pebble"
                        style={{ backgroundColor: c.color }}
                      />
                      <span className="relative z-10">{c.name}</span>
                      <span className="relative z-10 text-[10px] font-bold uppercase tracking-wider opacity-75">
                        · {c.status}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Switch between Illustrated All-3-Pins Map & Live Google Maps */}
              <div className="inline-flex p-1 rounded-full bg-[#FFFFFF] border border-[#F6E7D5] self-start">
                <button
                  type="button"
                  onClick={() => setMapMode('illustrated')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                    mapMode === 'illustrated'
                      ? 'bg-[#342213] text-white shadow-xs'
                      : 'text-[#55534E] hover:text-[#342213]'
                  }`}
                >
                  <Compass size={13} />
                  <span>All 3 Centres Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapMode('google')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
                    mapMode === 'google'
                      ? 'bg-[#342213] text-white shadow-xs'
                      : 'text-[#55534E] hover:text-[#342213]'
                  }`}
                >
                  <MapIcon size={13} />
                  <span>Live Google Map</span>
                </button>
              </div>
            </div>

            {/* Map Canvas + Active Pin Details */}
            <div className="grid lg:grid-cols-12 gap-7 items-stretch">
              {/* Left: Map Visual Stage */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {mapMode === 'illustrated' ? (
                    <motion.div
                      key="illustrated-map"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative rounded-[28px] border-2 border-[#F6E7D5] overflow-hidden h-[360px] sm:h-[420px] select-none"
                      style={{
                        background:
                          'radial-gradient(circle at 22% 45%, #F6E7D5 0%, #FFFFFF 42%, #F6E7D5 100%)',
                      }}
                    >
                      {/* Scenic SVG Map Terrain (Gandipet Lake, ORR Arc & Connecting Pebble Trail) */}
                      <svg
                        viewBox="0 0 800 460"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                        preserveAspectRatio="xMidYMid slice"
                        aria-hidden="true"
                      >
                        {/* Gandipet / Osman Sagar water contour on left */}
                        <path
                          d="M-30 160 C 55 150, 120 190, 130 250 C 142 320, 75 370, -20 355 Z"
                          fill="#F6E7D5"
                          opacity="0.7"
                        />
                        <text
                          x="28"
                          y="265"
                          fill="#9F2F2B"
                          fontSize="12"
                          fontWeight="600"
                          fontFamily="DM Sans, sans-serif"
                          opacity="0.85"
                        >
                          Gandipet Lake
                        </text>

                        {/* Soft Green Landscape Zones */}
                        <ellipse cx="640" cy="120" rx="140" ry="85" fill="#F6E7D5" opacity="0.55" />
                        <ellipse cx="470" cy="370" rx="160" ry="80" fill="#F6E7D5" opacity="0.45" />

                        {/* Outer Ring Road gentle curved ribbon */}
                        <path
                          d="M 140 -10 Q 175 230 390 475"
                          stroke="#F6E7D5"
                          strokeWidth="16"
                          fill="none"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 140 -10 Q 175 230 390 475"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          strokeDasharray="8 8"
                          fill="none"
                        />

                        {/* Exploratory Dotted Trail Connecting the 3 Rock Tumblerz Centres */}
                        <motion.path
                          d="M 224 220 Q 330 140 448 128 Q 520 230 544 340"
                          stroke="#BF440F"
                          strokeWidth="3.5"
                          strokeDasharray="8 8"
                          fill="none"
                          initial={{ pathLength: 0.4 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                        />

                        {/* Compass Rose */}
                        <g transform="translate(730, 60)" opacity="0.6">
                          <circle cx="0" cy="0" r="20" fill="#FFFFFF" stroke="#F6E7D5" strokeWidth="1.5" />
                          <text x="-4" y="4" fontSize="11" fontWeight="700" fill="#342213">N</text>
                        </g>
                      </svg>

                      {/* Map Watermark Title */}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#F6E7D5] text-[11px] font-bold uppercase tracking-wider text-[#55534E] shadow-xs">
                        Hyderabad Exploratory Centres
                      </div>

                      {/* 3 Interactive 3D Location Pins */}
                      {CENTRES_DATA.centres.map((c) => {
                        const pos = MAP_META[c.id];
                        const isSelected = c.id === selectedId;
                        return (
                          <motion.button
                            key={c.id}
                            type="button"
                            onClick={() => setSelectedId(c.id)}
                            animate={{
                              scale: isSelected ? 1.12 : 1,
                              y: isSelected ? [0, -6, 0] : 0,
                            }}
                            transition={
                              isSelected
                                ? { y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } }
                                : { duration: 0.25 }
                            }
                            whileHover={{ scale: 1.15 }}
                            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center cursor-pointer group"
                          >
                            {/* Ping halo for active */}
                            {isSelected && (
                              <span
                                className="absolute top-2 w-12 h-12 rounded-full animate-ping opacity-35 pointer-events-none"
                                style={{ backgroundColor: c.color }}
                              />
                            )}

                            {/* 3D Clay Pin Head */}
                            <div
                              className={`relative w-11 h-11 rounded-2xl clay-pebble flex items-center justify-center border-2 transition-all ${
                                isSelected
                                  ? 'border-[#342213] shadow-xl'
                                  : 'border-white shadow-md'
                              }`}
                              style={{ backgroundColor: c.color }}
                            >
                              <MapPin size={19} className="text-[#FFFFFF]" />
                            </div>

                            {/* Floating Label */}
                            <div
                              className={`mt-1.5 px-3 py-1 rounded-full text-[11.5px] font-bold shadow-md whitespace-nowrap transition-all border ${
                                isSelected
                                  ? 'bg-[#342213] text-white border-[#342213]'
                                  : 'bg-white/95 text-[#342213] border-[#F6E7D5]'
                              }`}
                            >
                              {c.name}
                              {c.comingSoon && (
                                <span className="ml-1 text-[9.5px] opacity-80">· Soon</span>
                              )}
                            </div>
                          </motion.button>
                        );
                      })}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`google-${activeCentre.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative rounded-[28px] border-2 border-[#F6E7D5] overflow-hidden h-[360px] sm:h-[420px] bg-[#FFFFFF]"
                    >
                      <iframe
                        title={`Map of ${activeCentre.venue}`}
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(
                          activeMeta.embedQuery
                        )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Selected Centre Spotlight Card */}
              <div className="lg:col-span-4 flex flex-col">
                <Tilt3D maxTilt={5} className="rounded-[28px]">
                  <div className="rounded-[28px] border border-[#F6E7D5] bg-[#FFFFFF] p-6 sm:p-7 h-full flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCentre.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                      >
                        <DepthLayer z={22}>
                          <div className="flex items-center justify-between mb-4">
                            <span
                              className="px-3.5 py-1 rounded-full clay-pebble text-[11px] font-bold uppercase tracking-wider text-[#342213]"
                              style={{ backgroundColor: `${activeCentre.color}55` }}
                            >
                              {activeCentre.status}
                            </span>
                            <span className="text-[11px] font-semibold text-[#55534E]">
                              {activeMeta.areaLabel}
                            </span>
                          </div>

                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#342213] mb-1">
                            {activeCentre.name}
                          </h2>
                          <p className="text-[14px] font-semibold text-[#BF440F] mb-4">
                            {activeCentre.venue}
                          </p>

                          <div className="space-y-3 text-[13.5px] text-[#55534E] bg-white rounded-2xl p-4 border border-[#F6E7D5]">
                            <div className="flex items-start gap-2.5">
                              <Clock size={15} className="text-[#BF440F] shrink-0 mt-0.5" />
                              <span>{activeMeta.hours}</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                              <MapPin size={15} className="text-[#BF440F] shrink-0 mt-0.5" />
                              <span>Hyderabad, Telangana</span>
                            </div>
                          </div>
                        </DepthLayer>
                      </motion.div>
                    </AnimatePresence>

                    <DepthLayer z={26} className="mt-6 pt-5 border-t border-[#F6E7D5] space-y-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenBooking?.(activeCentre.id)}
                        className="w-full py-3 px-5 rounded-full bg-[#342213] text-[#FFFFFF] text-[13.5px] font-semibold tactile-btn-dark flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Calendar size={14} className="text-[#BF440F]" />
                        <span>{activeCentre.comingSoon ? 'Enquire Now' : 'Book a Centre Visit'}</span>
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setMapMode(mapMode === 'illustrated' ? 'google' : 'illustrated')}
                          className="py-2.5 px-3 rounded-full bg-white border border-[#F6E7D5] text-[#342213] text-[12px] font-semibold hover:bg-[#FFFFFF] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <MapIcon size={12} />
                          <span>{mapMode === 'illustrated' ? 'Street Map' : 'Trail Map'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openMaps(activeCentre.mapQuery)}
                          className="py-2.5 px-3 rounded-full bg-white border border-[#F6E7D5] text-[#342213] text-[12px] font-semibold hover:bg-[#FFFFFF] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <ExternalLink size={12} />
                          <span>Google Maps</span>
                        </button>
                      </div>
                    </DepthLayer>
                  </div>
                </Tilt3D>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Interactive 3D Centre Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {CENTRES_DATA.centres.map((c, i) => {
            const isSelected = c.id === selectedId;
            return (
              <FadeUp key={c.id} delay={i * 0.08}>
                <Tilt3D maxTilt={7} className="rounded-[32px]">
                  <div
                    onClick={() => setSelectedId(c.id)}
                    className={`clay-card rounded-[32px] border-2 overflow-hidden bg-white flex flex-col h-full cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#342213] ring-4 ring-[#BF440F]/30'
                        : 'border-[#F6E7D5]'
                    }`}
                  >
                    <div className="h-2.5 w-full" style={{ backgroundColor: c.color }} />

                    <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                      <DepthLayer z={24}>
                        <div className="flex items-center justify-between mb-6">
                          <span
                            className="text-[11px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full clay-pebble"
                            style={{ backgroundColor: `${c.color}40`, color: '#342213' }}
                          >
                            {c.status}
                          </span>
                          <div
                            className="w-10 h-10 rounded-2xl flex items-center justify-center border border-[#F6E7D5]"
                            style={{ backgroundColor: `${c.color}20` }}
                          >
                            <MapPin size={17} className="text-[#342213]" />
                          </div>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#342213] mb-1.5">
                          {c.name}
                        </h2>
                        <p className="text-[14px] font-semibold text-[#BF440F] mb-5">{c.venue}</p>

                        <div className="rounded-2xl bg-[#FFFFFF] border border-[#F6E7D5] p-4 text-[13px] text-[#55534E]">
                          {c.comingSoon
                            ? 'Enquire Now — visits available once the centre opens.'
                            : 'Open morning visits available Monday to Friday, 9:00 AM–12:00 PM.'}
                        </div>
                      </DepthLayer>

                      <DepthLayer z={28} className="mt-8 pt-6 border-t border-[#F6E7D5] flex flex-wrap gap-2.5">
                        {!c.comingSoon ? (
                          <>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenBooking?.(c.id);
                              }}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-[#342213] text-[#FFFFFF] text-[13px] font-semibold tactile-btn-dark cursor-pointer whitespace-nowrap"
                            >
                              <Calendar size={13} className="text-[#BF440F]" />
                              <span>Book a Centre Visit</span>
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openMaps(c.mapQuery);
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[#F6E7D5] bg-white text-[#342213] text-[13px] font-semibold hover:bg-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <NavIcon size={13} />
                              <span>Get Directions</span>
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenBooking?.('kismathpur');
                            }}
                            className="w-full py-3 rounded-full bg-[#BF440F] text-[#FFFFFF] text-[13px] font-bold tactile-btn-butter cursor-pointer"
                          >
                            Enquire Now
                          </button>
                        )}
                      </DepthLayer>
                    </div>
                  </div>
                </Tilt3D>
              </FadeUp>
            );
          })}
        </div>

        {/* Help Card */}
        <FadeUp delay={0.1}>
          <div className="clay-card rounded-[28px] border border-[#F6E7D5] bg-[#FFFFFF] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <h3 className="font-display font-bold text-xl text-[#342213] mb-1">
                We invite you to experience Rock Tumblerz in person.
              </h3>
              <p className="text-[14px] text-[#55534E]">
                Step into our open playscape, meet our educators and discover our learning environment.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking?.('nanakramguda')}
              className="shrink-0 px-6 py-3 rounded-full bg-[#342213] text-[#FFFFFF] text-[13px] font-semibold tactile-btn-dark cursor-pointer whitespace-nowrap"
            >
              Book a Centre Visit
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
