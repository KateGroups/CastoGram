import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';
import { gradients, colors, easing } from '../theme/glassmorphism';

interface SplashScreenProps {
  onDone: () => void;
}

// ─── Particle ─────────────────────────────────────────────────────────────────
function Particle({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
      animate={{
        opacity: [0, 0.8, 0],
        scale:   [0, 1, 0.5],
        x:       [0, parseFloat(x) * 2],
        y:       [0, parseFloat(y) * 2],
      }}
      transition={{ delay, duration: 1.8, ease: 'easeOut', repeat: Infinity, repeatDelay: 1.2 }}
      style={{
        position:     'absolute',
        width:        size,
        height:       size,
        borderRadius: '50%',
        background:   gradients.brand,
        top:          '50%',
        left:         '50%',
        marginTop:    -(size / 2),
        marginLeft:   -(size / 2),
        pointerEvents:'none',
      }}
    />
  );
}

const PARTICLES = [
  { delay: 0.1, x: '-80',  y: '-60',  size: 6 },
  { delay: 0.2, x: '90',   y: '-50',  size: 4 },
  { delay: 0.3, x: '-60',  y: '80',   size: 5 },
  { delay: 0.15,x: '70',   y: '70',   size: 7 },
  { delay: 0.4, x: '-110', y: '20',   size: 3 },
  { delay: 0.25,x: '110',  y: '-10',  size: 5 },
  { delay: 0.35,x: '40',   y: '-100', size: 4 },
  { delay: 0.05,x: '-40',  y: '100',  size: 6 },
];

// ─── Animated Ring ────────────────────────────────────────────────────────────
function RingPulse({ delay, scale }: { delay: number; scale: number }) {
  return (
    <motion.div
      initial={{ opacity: 0.6, scale: 0.8 }}
      animate={{ opacity: 0, scale }}
      transition={{ delay, duration: 2, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.5 }}
      style={{
        position:     'absolute',
        inset:        0,
        borderRadius: '50%',
        border:       '1.5px solid rgba(168,85,247,0.5)',
        pointerEvents:'none',
      }}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function SplashScreen({ onDone }: SplashScreenProps) {
  const [phase, setPhase] = useState<'logo' | 'tagline' | 'out'>('logo');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('tagline'), 1200);
    const t2 = setTimeout(() => setPhase('out'),     2800);
    const t3 = setTimeout(() => onDone(),             3300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <AnimatePresence>
      {phase !== 'out' && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: easing.default }}
          style={{
            position:       'fixed',
            inset:          0,
            background:     colors.bgPrimary,
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            justifyContent: 'center',
            zIndex:         9999,
            overflow:       'hidden',
          }}
        >
          {/* Ambient glow blobs */}
          <div style={{
            position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
          }}>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', width: 500, height: 500,
                borderRadius: '50%', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
            />
            <motion.div
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              style={{
                position: 'absolute', width: 400, height: 400,
                borderRadius: '50%', top: '40%', left: '60%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)',
                filter: 'blur(50px)',
              }}
            />
          </div>

          {/* Logo container */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Pulse rings */}
            <div style={{ position: 'absolute', width: 100, height: 100 }}>
              <RingPulse delay={0}   scale={2.5} />
              <RingPulse delay={0.4} scale={3.2} />
              <RingPulse delay={0.8} scale={4.0} />
            </div>

            {/* Particles */}
            {PARTICLES.map((p, i) => (
              <Particle key={i} {...p} />
            ))}

            {/* Main logo */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0,    opacity: 1 }}
              transition={{ duration: 0.7, ease: easing.spring, delay: 0.1 }}
              style={{
                width:         80,
                height:        80,
                borderRadius:  24,
                background:    gradients.brand,
                display:       'flex',
                alignItems:    'center',
                justifyContent:'center',
                boxShadow:     '0 0 60px rgba(168,85,247,0.6), 0 0 120px rgba(236,72,153,0.3)',
                position:      'relative',
                zIndex:        1,
              }}
            >
              {/* Shine */}
              <div style={{
                position:     'absolute', inset: 0, borderRadius: 24,
                background:   'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%)',
                pointerEvents:'none',
              }} />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <Zap size={40} color="#fff" fill="#fff" />
              </motion.div>
            </motion.div>
          </div>

          {/* Wordmark */}
          <AnimatePresence>
            {phase !== 'logo' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0  }}
                transition={{ duration: 0.5, ease: easing.default }}
                style={{ marginTop: 28, textAlign: 'center' }}
              >
                <h1 style={{
                  fontSize:   42,
                  fontWeight: 900,
                  fontFamily: "'Outfit', sans-serif",
                  background: gradients.brand,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor:  'transparent',
                  backgroundClip:       'text',
                  letterSpacing:        '-0.5px',
                  lineHeight:           1,
                  margin:               0,
                }}>
                  CastoGram
                </h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.4 }}
                  style={{
                    marginTop:  10,
                    fontSize:   13,
                    color:      colors.textMuted,
                    fontFamily: "'Inter', sans-serif",
                    letterSpacing: 3,
                    textTransform: 'uppercase',
                  }}
                >
                  Share Your World
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            style={{
              position: 'absolute', bottom: 60,
              width: 120, height: 3, borderRadius: 2,
              background: 'rgba(255,255,255,0.1)',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, ease: 'easeInOut', repeat: Infinity }}
              style={{
                width: '60%', height: '100%',
                background: gradients.brand,
                borderRadius: 2,
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
