import { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from 'motion/react';
import { Sparkles, Play, Film, Compass, Heart } from 'lucide-react';

/**
 * Smooth entrance reveal on scroll
 */
export function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated Stacked-Pebble Brand Logo inspired by Rock Tumblerz visual identity
 */
export function RockTumblerzLogo({ size = 38, darkText = true }) {
  const [hovered, setHovered] = useState(false);

  const pebbles = [
    { cx: 11, cy: 10, rx: 4.4, ry: 3.4, fill: '#E25E4D', delay: 0 },
    { cx: 11, cy: 17, rx: 4.8, ry: 3.3, fill: '#F2C94C', delay: 0.04 },
    { cx: 11, cy: 24, rx: 5.0, ry: 3.4, fill: '#79B473', delay: 0.08 },
    { cx: 11, cy: 31, rx: 5.4, ry: 3.3, fill: '#5DA9E9', delay: 0.12 },
  ];

  return (
    <div
      className="flex items-center gap-3 group select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
      >
        {/* Warm pebble shadow */}
        <ellipse cx="19" cy="36.5" rx="14" ry="2.2" fill="#2B1E12" opacity={darkText ? 0.12 : 0.3} />

        {/* Colorful stacked 3D pebbles forming the spine of R */}
        {pebbles.map((p, idx) => (
          <motion.g
            key={idx}
            animate={
              hovered
                ? {
                    y: [0, -3.5, 0],
                    scaleX: [1, 1.08, 1],
                    scaleY: [1, 0.92, 1],
                  }
                : { y: 0, scaleX: 1, scaleY: 1 }
            }
            transition={{ duration: 0.45, delay: p.delay, ease: 'easeOut' }}
            style={{ originX: '11px', originY: `${p.cy}px` }}
          >
            <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={p.fill} />
            <ellipse
              cx={p.cx - 1.2}
              cy={p.cy - 1}
              rx={p.rx * 0.45}
              ry={p.ry * 0.38}
              fill="#FFFFFF"
              opacity="0.45"
            />
          </motion.g>
        ))}

        {/* Playful rounded R bowl & leg */}
        <motion.path
          d="M17.5 9.5H24.5C28.5 9.5 31.5 12 31.5 15.8C31.5 19.3 29 21.6 25.2 22.1L31.8 32.5"
          stroke={darkText ? '#2B1E12' : '#F9F6EF'}
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={hovered ? { x: [0, 1.5, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
        />
        {/* Tiny happy pebble buddy */}
        <motion.circle
          cx="34"
          cy="10"
          r="2.4"
          fill="#F2D58A"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      <div>
        <div
          className={`font-display text-[17px] sm:text-[19px] font-bold leading-none tracking-tight transition-colors ${
            darkText ? 'text-[#2B1E12] group-hover:text-[#6B5341]' : 'text-white'
          }`}
        >
          Rock Tumblerz
        </div>
        <div
          className={`text-[9px] sm:text-[10px] uppercase tracking-[0.17em] font-semibold mt-0.5 ${
            darkText ? 'text-[#9A7B4F]' : 'text-[#D8C9AD]'
          }`}
        >
          Exploratory Studio for Toddlers
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 3D Perspective Tilt Card with dynamic warm cursor glare
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 8,
  scaleOnHover = 1.018,
  glare = true,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), springConfig);

  const glareX = useSpring(useTransform(mouseX, [0, 1], ['0%', '100%']), springConfig);
  const glareY = useSpring(useTransform(mouseY, [0, 1], ['0%', '100%']), springConfig);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 280px at ${gx} ${gy}, rgba(255, 248, 231, 0.55), transparent 70%)`
  );
  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="perspective-1000 h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={
          reduce
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={reduce ? undefined : { scale: scaleOnHover }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`relative preserve-3d h-full ${className}`}
      >
        {children}

        {glare && !reduce && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: hovered ? 0.55 : 0,
              background: glareBg,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * 3D Depth Layer inside a Tilt3D card
 */
export function DepthLayer({ children, z = 24, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <div
      className={className}
      style={reduce ? undefined : { transform: `translateZ(${z}px)`, transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}

/**
 * Editorial section eyebrow with warm 3D pebble dot
 */
export function SectionEyebrow({ label, color = '#E9A18A' }) {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/85 border border-[#E6DAC6] shadow-sm mb-6">
      <span
        className="w-2.5 h-2.5 rounded-full clay-pebble shrink-0"
        style={{ backgroundColor: color }}
      />
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A6349]">
        {label}
      </span>
    </div>
  );
}

/**
 * Ambient gently floating 3D clay pebbles & leaves background layer
 */
export function FloatingPebblesStage() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  const shapes = [
    { top: '8%', left: '4%', size: 44, color: '#F2D58A', duration: 9, delay: 0 },
    { top: '22%', right: '5%', size: 32, color: '#E9A18A', duration: 11, delay: 1.2 },
    { top: '65%', left: '3%', size: 28, color: '#A8B99A', duration: 10, delay: 0.6 },
    { top: '78%', right: '6%', size: 38, color: '#8BB4D6', duration: 12, delay: 1.8 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {shapes.map((s, idx) => (
        <motion.div
          key={idx}
          animate={{
            y: [0, -16, 0],
            x: [0, idx % 2 === 0 ? 8 : -8, 0],
            rotate: [0, idx % 2 === 0 ? 10 : -10, 0],
          }}
          transition={{ duration: s.duration, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
          className="absolute clay-pebble opacity-45"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size * 0.82,
            backgroundColor: s.color,
            borderRadius: idx % 2 === 0 ? '56% 44% 60% 40% / 48% 55% 45% 52%' : '45% 55% 42% 58% / 58% 42% 56% 44%',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Tactile 3D Clay / Wooden Icon Pill for sections & foundations
 */
export function TactileIcon3D({ kind = 'climb', color = '#E9A18A', size = 54 }) {
  return (
    <div
      className="relative flex items-center justify-center rounded-2xl clay-pebble shrink-0"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${color}38, ${color}18)`,
        border: `1.5px solid ${color}75`,
      }}
    >
      {kind === 'climb' && (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M5 21C5 13.8 9.2 8 14 8C18.8 8 23 13.8 23 21" stroke="#2B1E12" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8.5 21C8.5 16 10.9 12 14 12C17.1 12 19.5 16 19.5 21" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="14" cy="5.5" r="2.2" fill="#F2D58A" stroke="#2B1E12" strokeWidth="1.4" />
        </svg>
      )}
      {kind === 'creativity' && (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="8" fill="#FFF" stroke="#2B1E12" strokeWidth="2" />
          <circle cx="11" cy="12" r="1.8" fill="#E9A18A" />
          <circle cx="16.5" cy="11" r="1.8" fill="#F2D58A" />
          <circle cx="16" cy="16.5" r="1.8" fill="#8BB4D6" />
          <circle cx="11" cy="16.5" r="1.6" fill="#A8B99A" />
        </svg>
      )}
      {kind === 'language' && (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M5 12C5 8.7 8.4 6 12.8 6H16.2C20.6 6 24 8.7 24 12C24 15.3 20.6 18 16.2 18H11.5L7 22V17C5.7 15.7 5 14 5 12Z"
            fill="#FFF"
            stroke="#2B1E12"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="11.5" cy="12" r="1.3" fill="#2B1E12" />
          <circle cx="15" cy="12" r="1.3" fill="#2B1E12" />
          <circle cx="18.5" cy="12" r="1.3" fill="#2B1E12" />
        </svg>
      )}
      {kind === 'emotion' && (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M14 22.5C14 22.5 6 17.4 6 11.4C6 8.8 8 6.8 10.4 6.8C12 6.8 13.3 7.7 14 8.9C14.7 7.7 16 6.8 17.6 6.8C20 6.8 22 8.8 22 11.4C22 17.4 14 22.5 14 22.5Z"
            fill={color}
            stroke="#2B1E12"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {kind === 'focus' && (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="8.5" fill="#FFF" stroke="#2B1E12" strokeWidth="2" />
          <circle cx="14" cy="14" r="4.5" fill={color} stroke="#2B1E12" strokeWidth="1.6" />
          <circle cx="14" cy="14" r="1.5" fill="#2B1E12" />
        </svg>
      )}
      {kind === 'independence' && (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 22V11" stroke="#2B1E12" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14 14C14 9.5 18 7 21.5 7.5C21.5 11 19 14.5 14 14Z" fill="#A8B99A" stroke="#2B1E12" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 16.5C14 12.5 10.5 10 7 10.5C7 14 9.5 17 14 16.5Z" fill="#F2D58A" stroke="#2B1E12" strokeWidth="1.8" strokeLinejoin="round" />
          <ellipse cx="14" cy="22.5" rx="5.5" ry="2" fill="#D8C9AD" stroke="#2B1E12" strokeWidth="1.6" />
        </svg>
      )}
    </div>
  );
}

/**
 * Interactive Hero 3D Playscape Stage
 * Lets parents & children interact with 3D pebbles, switch studio views, and trigger tactile reactions!
 */
const HERO_MODES = [
  {
    id: 'friends',
    label: '3D Clay Friends',
    badge: 'Exploratory Studio',
    caption: 'Meet our smiling pebble, gentle tortoise & curious elephant.',
  },
  {
    id: 'playscape',
    label: 'Playscape in Action',
    badge: 'Ages 1–4',
    caption: 'Open wooden playscapes & hands-on discovery every morning.',
  },
  {
    id: 'motion',
    label: 'Watch Motion',
    badge: 'Studio Peek',
    caption: 'Childhood in motion — climbing, exploring, smiling.',
  },
];

const INTERACTIVE_PEBBLES = [
  { id: 'move', label: 'Move', word: 'Climb & Balance', color: '#E9A18A', pos: 'top-4 left-4 sm:top-6 sm:left-6' },
  { id: 'explore', label: 'Explore', word: 'Open Playscape', color: '#F2D58A', pos: 'top-4 right-4 sm:top-6 sm:right-6' },
  { id: 'discover', label: 'Discover', word: '“I Did It!”', color: '#A8B99A', pos: 'bottom-20 left-4 sm:bottom-24 sm:left-6' },
  { id: 'imagine', label: 'Imagine', word: 'Learning Worlds', color: '#8BB4D6', pos: 'bottom-20 right-4 sm:bottom-24 sm:right-6' },
];

export function Interactive3DPlayscape({ onOpenStories }) {
  const [mode, setMode] = useState('friends');
  const [activeWord, setActiveWord] = useState('Children are born to move, explore and discover.');
  const [bouncedId, setBouncedId] = useState(null);

  const handlePebbleTap = (p) => {
    setBouncedId(p.id);
    setActiveWord(p.word);
    setTimeout(() => setBouncedId(null), 500);
  };

  return (
    <div className="relative select-none">
      {/* Mode selector tabs above the 3D stage */}
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4">
        {HERO_MODES.map((m) => {
          const isActive = mode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`relative px-3.5 py-2 rounded-full text-[12px] font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive ? 'text-[#2B1E12]' : 'text-[#7A6349] hover:text-[#2B1E12] bg-white/60 border border-[#E5DAC8]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-stage-pill"
                  className="absolute inset-0 rounded-full bg-white border border-[#D8C9AD] shadow-sm"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {m.id === 'motion' ? <Film size={12} className="text-[#E9A18A]" /> : m.id === 'friends' ? <Sparkles size={12} className="text-[#9A7B4F]" /> : <Compass size={12} className="text-[#6F8B61]" />}
                {m.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive 3D Diorama Card */}
      <Tilt3D maxTilt={7} scaleOnHover={1.01} className="rounded-[36px]">
        <div
          className="relative rounded-[36px] clay-card border-2 border-[#E6DAC6] p-4 sm:p-6 overflow-hidden min-h-[400px] sm:min-h-[470px] flex flex-col justify-between"
          style={{
            background:
              'radial-gradient(circle at 25% 20%, #FFFDF8 0%, #F7EFE0 55%, #EFE3CD 100%)',
          }}
        >
          {/* Soft 3D sun glow behind */}
          <div
            className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-50"
            style={{ background: 'radial-gradient(circle, #F2D58A 0%, transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-40"
            style={{ background: 'radial-gradient(circle, #A8B99A 0%, transparent 70%)' }}
          />

          {/* Interactive 3D Floating Discovery Pebbles (tappable & bouncy!) */}
          <DepthLayer z={42} className="relative z-20 flex-1 flex flex-col items-center justify-center py-6">
            {INTERACTIVE_PEBBLES.map((p, idx) => (
              <motion.button
                key={p.id}
                type="button"
                onClick={() => handlePebbleTap(p)}
                drag
                dragConstraints={{ top: -18, bottom: 18, left: -18, right: 18 }}
                dragElastic={0.4}
                animate={
                  bouncedId === p.id
                    ? { scale: [1, 1.28, 0.9, 1.06, 1], rotate: [0, -10, 10, 0] }
                    : { y: [0, idx % 2 === 0 ? -6 : 6, 0] }
                }
                transition={
                  bouncedId === p.id
                    ? { duration: 0.45 }
                    : { duration: 3.5 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }
                }
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                className={`absolute ${p.pos} px-3.5 py-2 rounded-full clay-pebble text-[11.5px] font-bold text-[#2B1E12] cursor-grab active:cursor-grabbing flex items-center gap-1.5 z-30 border border-white/70`}
                style={{ backgroundColor: p.color }}
                title="Tap or drag pebble!"
              >
                <span className="w-2 h-2 rounded-full bg-white/80" />
                {p.label}
              </motion.button>
            ))}

            {/* Center 3D Media Stage */}
            <AnimatePresence mode="wait">
              {mode === 'friends' && (
                <motion.div
                  key="friends"
                  initial={{ opacity: 0, scale: 0.9, rotateY: -8 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotateY: 8 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full max-w-[390px] mx-auto flex flex-col items-center"
                >
                  <motion.img
                    src="/assets/hero-section-img.png"
                    alt="Rock Tumblerz 3D clay mascots — pebble, tortoise and elephant"
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-full max-h-[290px] object-contain drop-shadow-[0_24px_28px_rgba(43,30,18,0.18)]"
                  />
                  {/* Floating butterfly accent */}
                  <motion.img
                    src="/assets/rocktumblerz-hero-artwork.png"
                    alt=""
                    animate={{ y: [0, -10, 0], rotate: [-3, 4, -3] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="hidden sm:block w-20 h-20 object-contain rounded-full border-2 border-white shadow-md absolute -top-2 right-4 bg-white/80"
                  />
                </motion.div>
              )}

              {mode === 'playscape' && (
                <motion.div
                  key="playscape"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-[430px] mx-auto"
                >
                  <div className="rounded-[28px] overflow-hidden border-4 border-white shadow-xl aspect-[4/3]">
                    <img
                      src="/assets/child-hero-img.png"
                      alt="Young children happily building with wooden blocks at Rock Tumblerz"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              )}

              {mode === 'motion' && (
                <motion.div
                  key="motion"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-[430px] mx-auto"
                >
                  <div className="rounded-[28px] overflow-hidden border-4 border-white shadow-xl aspect-[4/3] bg-[#2B1E12]">
                    <video
                      src="/assets/rocktumblerz-hero.mp4"
                      poster="/assets/rocktumblerz-hero.jpg"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </DepthLayer>

          {/* Bottom interactive discovery readout + 60-sec story tour trigger */}
          <DepthLayer z={30} className="relative z-20 pt-3">
            <div className="bg-white/92 backdrop-blur-md rounded-2xl px-4 py-3 border border-[#E6DAC6] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-center sm:text-left">
                <span className="w-7 h-7 rounded-full bg-[#F2D58A]/45 flex items-center justify-center shrink-0">
                  <Heart size={13} className="text-[#2B1E12]" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B4F]">
                    Tap or drag a pebble above
                  </p>
                  <p className="text-[13px] font-semibold text-[#2B1E12] leading-snug">
                    {activeWord}
                  </p>
                </div>
              </div>

              {onOpenStories && (
                <button
                  type="button"
                  onClick={onOpenStories}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B1E12] text-[#F9F6EF] text-[12px] font-semibold hover:bg-[#3D2F1F] transition-colors cursor-pointer"
                >
                  <Play size={11} className="text-[#F2D58A] fill-[#F2D58A]" />
                  <span>60-Sec Tour</span>
                </button>
              )}
            </div>
          </DepthLayer>
        </div>
      </Tilt3D>
    </div>
  );
}
