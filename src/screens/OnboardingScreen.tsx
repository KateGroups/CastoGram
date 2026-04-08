import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ChevronRight } from 'lucide-react';

interface Props { onDone: () => void; }

const SLIDES = [
  {
    icon: String.fromCodePoint(0x1F4F8),
    title: 'Share Your World',
    subtitle: 'Photos, videos, reels and snaps - all in one stunning glassmorphism app',
    gradient: 'linear-gradient(135deg,#a855f7,#ec4899)',
    bg: 'rgba(168,85,247,0.08)',
  },
  {
    icon: String.fromCodePoint(0x1F3A8),
    title: '70+ Premium Filters',
    subtitle: 'Edit like a pro with LUT-based filters, adjustments and 4K exports. Free for 6 months!',
    gradient: 'linear-gradient(135deg,#3b82f6,#a855f7)',
    bg: 'rgba(59,130,246,0.08)',
  },
  {
    icon: String.fromCodePoint(0x1F916),
    title: 'AI-Powered Feed',
    subtitle: "Content you'll love, curated by AI. Discover creators and trending sounds.",
    gradient: 'linear-gradient(135deg,#ec4899,#f97316)',
    bg: 'rgba(236,72,153,0.08)',
  },
];

export default function OnboardingScreen({ onDone }: Props) {
  const [idx, setIdx] = useState(0);
  const slide = SLIDES[idx];

  const next = () => {
    if (idx < SLIDES.length - 1) setIdx(i => i + 1);
    else onDone();
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: '40px 24px',
      position: 'relative',
    }}>
      {/* Animated background blobs */}
      <motion.div
        key={idx}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'fixed', inset: 0, background: slide.bg,
          zIndex: 0, pointerEvents: 'none',
        }}
      />

      {/* Skip */}
      <button
        onClick={onDone}
        style={{
          position: 'absolute', top: 24, right: 24,
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 99, padding: '7px 16px', color: 'rgba(255,255,255,0.6)',
          fontSize: 13, cursor: 'pointer', zIndex: 2,
        }}
      >Skip</button>

      {/* Logo */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', marginBottom: 48 }}>
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{
            width: 80, height: 80, borderRadius: 26, margin: '0 auto 16px',
            background: 'linear-gradient(135deg,#a855f7,#ec4899,#f97316)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 12px 40px rgba(168,85,247,0.5)',
          }}
        >
          <Zap size={40} color="#fff" fill="#fff" />
        </motion.div>
        <span style={{
          fontSize: 32, fontWeight: 900, fontFamily: 'Outfit, sans-serif',
          background: 'linear-gradient(135deg,#a855f7,#ec4899)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>CastoGram</span>
      </div>

      {/* Slide content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'relative', zIndex: 2, textAlign: 'center',
            maxWidth: 380, marginBottom: 56,
            background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.12)', borderRadius: 28,
            padding: '40px 32px', boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: 72, marginBottom: 20, display: 'block', lineHeight: 1 }}
          >
            {slide.icon}
          </motion.div>
          <h2 style={{
            fontSize: 26, fontWeight: 900, color: '#fff', marginBottom: 12,
            fontFamily: 'Outfit, sans-serif', lineHeight: 1.2,
          }}>{slide.title}</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{slide.subtitle}</p>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, position: 'relative', zIndex: 2 }}>
        {SLIDES.map((_, i) => (
          <motion.div
            key={i}
            onClick={() => setIdx(i)}
            animate={{
              width: i === idx ? 28 : 8,
              background: i === idx ? 'linear-gradient(135deg,#a855f7,#ec4899)' : 'rgba(255,255,255,0.2)',
            }}
            style={{ height: 8, borderRadius: 4, cursor: 'pointer' }}
          />
        ))}
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={next}
        style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '16px 40px', borderRadius: 99, border: 'none', cursor: 'pointer',
          background: slide.gradient,
          color: '#fff', fontSize: 17, fontWeight: 800,
          boxShadow: '0 8px 32px rgba(168,85,247,0.45)',
          position: 'relative', zIndex: 2,
        }}
      >
        {idx === SLIDES.length - 1 ? 'Get Started 🚀' : 'Next'}
        {idx < SLIDES.length - 1 && <ChevronRight size={20} />}
      </motion.button>

      {/* Free badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          position: 'relative', zIndex: 2, marginTop: 20,
          background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.35)',
          borderRadius: 99, padding: '8px 20px', textAlign: 'center',
        }}
      >
        <span style={{ fontSize: 12, color: '#f59e0b', fontWeight: 600 }}>
          🎁 ALL premium features FREE for 6 months — no credit card needed
        </span>
      </motion.div>
    </div>
  );
}
