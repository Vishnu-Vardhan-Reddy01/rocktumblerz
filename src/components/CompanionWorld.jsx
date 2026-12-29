import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Rock Tumblerz — Companion Animation System
 * Inspired by "The Secret Little World of Rock Tumblerz" creative brief:
 * - Margins & negative space only (never covers text, faces, links, or buttons)
 * - Calm, graceful 2–5s one-time entrances or scroll-triggered moments
 * - Respects prefers-reduced-motion automatically
 * - Purely decorative (pointer-events-none, aria-hidden)
 */

const EASE_GENTLE = [0.22, 1, 0.36, 1];

/**
 * Butterfly fluttering in along a delicate curved arc, settling lightly
 */
export function ButterflyDrift({ className = '', size = 46, delay = 0.25, flip = false }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <img
        src="/assets/companion-butterfly.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ width: size, transform: flip ? 'scaleX(-1)' : undefined }}
        className={`pointer-events-none select-none object-contain ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, x: flip ? 42 : -42, y: -22, rotate: flip ? 12 : -12 }}
      whileInView={{
        opacity: [0, 1, 1, 1],
        x: [flip ? 42 : -42, flip ? 14 : -14, flip ? -6 : 6, 0],
        y: [-22, -4, -12, 0],
        rotate: [flip ? 12 : -12, flip ? -5 : 5, flip ? 4 : -4, 0],
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 3.2, delay, ease: EASE_GENTLE }}
      className={`pointer-events-none select-none ${className}`}
    >
      <img
        src="/assets/companion-butterfly.png"
        alt=""
        loading="lazy"
        style={{ width: size, transform: flip ? 'scaleX(-1)' : undefined }}
        className="h-auto object-contain drop-shadow-[0_6px_10px_rgba(52,34,19,0.10)]"
      />
    </motion.div>
  );
}

/**
 * Stone bird gliding gracefully into place and resting softly
 */
export function BirdArrive({
  className = '',
  size = 52,
  delay = 0.3,
  flip = false,
  withLeaf = false,
  flutterOnce = false,
}) {
  const reduce = useReducedMotion();

  const inner = (
    <span className="relative inline-flex items-center">
      <img
        src="/assets/companion-bird.png"
        alt=""
        loading="lazy"
        style={{ width: size, transform: flip ? 'scaleX(-1)' : undefined }}
        className="h-auto object-contain drop-shadow-[0_6px_10px_rgba(52,34,19,0.10)]"
      />
      {withLeaf && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className={`absolute top-[28%] ${flip ? '-left-2 -rotate-12' : '-right-2 rotate-12'}`}
        >
          <path
            d="M3 13C4.5 6.5 9.5 3.5 15 4C14.5 9.5 10.5 14 3 13Z"
            fill="#9F2F2B"
            fillOpacity="0.82"
          />
          <path d="M3 13L11.5 6.5" stroke="#F6E7D5" strokeWidth="1" strokeLinecap="round" />
        </svg>
      )}
    </span>
  );

  if (reduce) {
    return (
      <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
        {inner}
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, x: flip ? 50 : -50, y: -24, rotate: flip ? -6 : 6 }}
      whileInView={
        flutterOnce
          ? {
              opacity: [0, 1, 1, 1],
              x: [flip ? 50 : -50, 0, flip ? -12 : 12, flip ? -18 : 18],
              y: [-24, 0, -14, -8],
              rotate: [flip ? -6 : 6, 0, flip ? 8 : -8, 0],
            }
          : {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: 0,
            }
      }
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: flutterOnce ? 4.2 : 2.6, delay, ease: EASE_GENTLE }}
      className={`pointer-events-none select-none ${className}`}
    >
      {inner}
    </motion.div>
  );
}

/**
 * Signature orange banded stone mascot rolling gently into view, standing, and waving once
 */
export function OrangeStoneWave({ className = '', size = 86, delay = 0.2, rollIn = true }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <img
        src="/assets/companion-orange-stone.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ width: size }}
        className={`pointer-events-none select-none h-auto object-contain ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={rollIn ? { opacity: 0, x: -34, rotate: -26, scale: 0.92 } : { opacity: 0, y: 12, scale: 0.94 }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotate: rollIn ? [-26, 6, -5, 4, 0] : [0, -6, 6, -3, 0],
      }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 2.8, delay, ease: EASE_GENTLE }}
      className={`pointer-events-none select-none ${className}`}
    >
      <img
        src="/assets/companion-orange-stone.png"
        alt=""
        loading="lazy"
        style={{ width: size }}
        className="h-auto object-contain drop-shadow-[0_12px_18px_rgba(52,34,19,0.18)]"
      />
    </motion.div>
  );
}

/**
 * Mini-story: Reindeer pauses, tries again, and climbs smoothly to the top of a pebble
 * (For Why Movement Matters beside the closing "I can / I did it" quote)
 */
export function ReindeerClimbStory({ className = '' }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative w-[138px] h-[108px] mx-auto pointer-events-none select-none ${className}`}
    >
      {/* Smooth pebble hill */}
      <svg
        width="138"
        height="48"
        viewBox="0 0 138 48"
        fill="none"
        className="absolute bottom-0 left-0 right-0"
      >
        <ellipse cx="78" cy="40" rx="54" ry="20" fill="#E4D2BC" />
        <ellipse cx="78" cy="42" rx="48" ry="16" fill="#FFFFFF" fillOpacity="0.65" />
        <ellipse cx="26" cy="43" rx="14" ry="6" fill="#E4D2BC" />
      </svg>

      {reduce ? (
        <img
          src="/assets/foundation-independence.png"
          alt=""
          loading="lazy"
          className="absolute w-[62px] h-auto object-contain"
          style={{ left: 48, bottom: 26 }}
        />
      ) : (
        <motion.img
          src="/assets/foundation-independence.png"
          alt=""
          loading="lazy"
          initial={{ x: 0, y: 30, rotate: -6, opacity: 0 }}
          whileInView={{
            opacity: [0, 1, 1, 1, 1, 1],
            x: [0, 16, 12, 26, 38, 46],
            y: [30, 18, 22, 10, 4, 0],
            rotate: [-6, -9, -3, -8, -4, 0],
          }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 4.0, delay: 0.2, ease: EASE_GENTLE }}
          className="absolute w-[62px] h-auto object-contain left-0 bottom-[26px]"
          style={{ mixBlendMode: 'multiply' }}
        />
      )}
    </div>
  );
}

/**
 * Quiet attentive rabbit tilt beside "Understanding Every Child"
 */
export function BunnyAttentive({ className = '', size = 66 }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <img
        src="/assets/foundation-focus-attention.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ width: size }}
        className={`pointer-events-none select-none h-auto object-contain ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{
        opacity: 1,
        y: [12, -3, 0],
        rotate: [0, -5, 3, 0],
      }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 2.8, delay: 0.25, ease: EASE_GENTLE }}
      className={`pointer-events-none select-none ${className}`}
    >
      <img
        src="/assets/foundation-focus-attention.png"
        alt=""
        loading="lazy"
        style={{ width: size }}
        className="h-auto object-contain"
      />
    </motion.div>
  );
}

/**
 * Scroll-linked companion bunny travelling gently alongside the morning timeline
 */
export function TimelineScrollCompanion({ targetRef }) {
  const fallbackRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef || fallbackRef,
    offset: ['start 75%', 'end 65%'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 320]);
  const rotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, -5, 4, -4, 0]);

  if (reduce) {
    return null;
  }

  return (
    <div ref={fallbackRef} aria-hidden="true" className="hidden lg:block pointer-events-none select-none">
      <motion.div style={{ y, rotate }} className="w-12 h-auto opacity-90">
        <img
          src="/assets/foundation-focus-attention.png"
          alt=""
          loading="lazy"
          className="w-12 h-auto object-contain"
          style={{ mixBlendMode: 'multiply' }}
        />
      </motion.div>
    </div>
  );
}

/**
 * Individual personality gesture for each of the six original developmental characters
 */
const FOUNDATION_GESTURES = [
  // 0: Hedgehog — tiny exploratory step
  { x: [-10, 4, 0], y: [4, -3, 0], rotate: [-3, 2, 0] },
  // 1: Snail — gentle stretch & glide
  { x: [-12, 2, 0], scaleX: [0.95, 1.04, 1], rotate: [0, 2, 0] },
  // 2: Crab — lively little claw tilt
  { y: [6, -4, 0], rotate: [-5, 5, -3, 0] },
  // 3: Dolphin — gentle rise & settle
  { y: [14, -8, 0], rotate: [-6, 4, 0] },
  // 4: Rabbit — soft hop & attentive settle
  { y: [12, -10, 0], rotate: [0, -4, 2, 0] },
  // 5: Deer — confident step forward
  { x: [-10, 3, 0], y: [8, -4, 0], rotate: [-3, 2, 0] },
];

export function FoundationCompanion({ src, alt, index = 0, className = '' }) {
  const reduce = useReducedMotion();
  const gesture = FOUNDATION_GESTURES[index % FOUNDATION_GESTURES.length];

  if (reduce) {
    return <img src={src} alt={alt} className={className} />;
  }

  return (
    <motion.img
      src={src}
      alt={alt}
      initial={{ opacity: 0, ...Object.fromEntries(Object.entries(gesture).map(([k, v]) => [k, v[0]])) }}
      whileInView={{ opacity: 1, ...gesture }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.5, delay: index * 0.14, ease: EASE_GENTLE }}
      className={className}
    />
  );
}
