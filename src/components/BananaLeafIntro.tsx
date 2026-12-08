import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import bananaLeafImg from '../assets/images/banana_leaf_intro.png';
import { BrandEmblem } from './OrnamentalMotifs';

export function BananaLeafIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>('closed');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const openTimer = setTimeout(() => setPhase('opening'), 750);
    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2200);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="banana-leaf-intro"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'opening' ? 0 : 1 }}
        transition={{ duration: 0.5, delay: phase === 'opening' ? 0.9 : 0, ease: 'easeOut' }}
        className="fixed inset-0 z-50 pointer-events-auto overflow-hidden flex items-center justify-center"
        aria-label="Opening Pasi Virundhu banana leaf animation"
      >
        {/* Dark courtyard backdrop that fades as the leaves open */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'opening' ? 0 : 1 }}
          transition={{ duration: 0.95, delay: phase === 'opening' ? 0.2 : 0, ease: 'easeOut' }}
          className="absolute inset-0 bg-[#102615]"
        />

        {/* Warm golden light emerging from center as the leaves part */}
        <motion.div
          initial={{ opacity: 0.2, scale: 0.7 }}
          animate={{
            opacity: phase === 'opening' ? [0.25, 0.9, 0] : 0.25,
            scale: phase === 'opening' ? 1.65 : 0.85,
          }}
          transition={{ duration: 1.15, ease: 'easeOut' }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,160,23,0.5)_0%,rgba(253,247,222,0.16)_45%,transparent_75%)] pointer-events-none"
        />

        {/* Left Banana Leaf Image Curtain */}
        <motion.div
          initial={{ x: '4%', rotate: 28, scale: 1.02 }}
          animate={
            phase === 'opening'
              ? { x: '-110%', rotate: -14, scale: 1.1, opacity: 0.85 }
              : { x: '4%', rotate: 28, scale: 1.05 }
          }
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'bottom left' }}
          className="absolute inset-y-[-14%] left-[-12%] w-[78%] sm:w-[68%] lg:w-[58%] flex items-center justify-center pointer-events-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)]"
        >
          <img
            src={bananaLeafImg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain select-none"
          />
        </motion.div>

        {/* Right Banana Leaf Image Curtain (mirrored) */}
        <motion.div
          initial={{ x: '-4%', rotate: -28, scale: 1.02 }}
          animate={
            phase === 'opening'
              ? { x: '110%', rotate: 14, scale: 1.1, opacity: 0.85 }
              : { x: '-4%', rotate: -28, scale: 1.05 }
          }
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'bottom right' }}
          className="absolute inset-y-[-14%] right-[-12%] w-[78%] sm:w-[68%] lg:w-[58%] flex items-center justify-center pointer-events-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)]"
        >
          <img
            src={bananaLeafImg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain -scale-x-100 select-none"
          />
        </motion.div>

        {/* Center Crest & Welcome Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 10 }}
          animate={
            phase === 'opening'
              ? { opacity: 0, scale: 1.06, y: -14 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center text-center px-7 py-7 rounded-2xl bg-[#142D19]/88 backdrop-blur-sm border border-[#D4A017]/70 shadow-2xl"
        >
          <BrandEmblem className="w-14 h-14 mb-3" />
          <p className="font-tamil text-xs sm:text-sm font-medium text-[#D4A017] tracking-wider">
            வாழை இலை விருந்து · நல்வரவு
          </p>
          <p className="mt-1 font-serif-display text-3xl sm:text-4xl font-bold text-[#FDF7DE] tracking-tight">
            Pasi Virundhu
          </p>
          <div className="mt-3 h-0.5 w-16 bg-gradient-to-r from-transparent via-[#D4A017] to-transparent" />
        </motion.div>

        {/* Skip Button */}
        <button
          type="button"
          onClick={() => {
            setPhase('done');
            onComplete();
          }}
          className="absolute bottom-6 right-6 z-20 px-4 py-1.5 rounded-full text-xs font-medium text-[#FDF7DE]/85 hover:text-[#FDF7DE] bg-[#142D19]/80 hover:bg-[#142D19] border border-[#D4A017]/45 transition-colors cursor-pointer"
        >
          Skip →
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
