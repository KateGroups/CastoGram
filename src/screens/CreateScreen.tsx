import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, X, RotateCcw, Timer, Grid3X3 } from 'lucide-react';
import toast from 'react-hot-toast';

const MODES = ['Photo', 'Video', 'Reel', 'Snap'];

export default function CreateScreen({ onClose }: { onClose?: () => void }) {
  const [mode, setMode] = useState('Photo');
  const [flash, setFlash] = useState(false);
  const [timer, setTimer] = useState(0);
  const [grid, setGrid] = useState(false);

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#000', zIndex: 300, display: 'flex', flexDirection: 'column' }}>
      {/* Camera viewfinder */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <img
          src="https://picsum.photos/seed/camera/800/900"
          alt="viewfinder"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
        />

        {/* Grid overlay */}
        {grid && (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(3,1fr)' }}>
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} style={{ border: '0.5px solid rgba(255,255,255,0.25)' }} />
            ))}
          </div>
        )}

        {/* Top controls */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, padding: '16px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)',
        }}>
          <button onClick={onClose} style={{ background: 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
            <X size={20} />
          </button>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => setFlash(!flash)} style={{ background: flash ? 'rgba(245,158,11,0.3)' : 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: flash ? '#f59e0b' : '#fff' }}>
              <Zap size={18} fill={flash ? '#f59e0b' : 'none'} />
            </button>
            <button onClick={() => setTimer(t => (t + 3) % 12)} style={{ background: timer > 0 ? 'rgba(168,85,247,0.3)' : 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: timer > 0 ? '#a855f7' : '#fff', fontSize: 12, fontWeight: 700 }}>
              {timer > 0 ? `${timer}s` : <Timer size={18} />}
            </button>
            <button onClick={() => setGrid(!grid)} style={{ background: grid ? 'rgba(59,130,246,0.3)' : 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: grid ? '#3b82f6' : '#fff' }}>
              <Grid3X3 size={18} />
            </button>
          </div>
        </div>

        {/* Mode Selector */}
        <div style={{
          position: 'absolute', bottom: 130, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 8,
        }}>
          {MODES.map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                padding: '6px 16px', borderRadius: 99, border: 'none', cursor: 'pointer',
                background: mode === m ? '#fff' : 'rgba(255,255,255,0.15)',
                color: mode === m ? '#000' : '#fff',
                fontSize: 13, fontWeight: mode === m ? 700 : 500,
                backdropFilter: 'blur(8px)',
                transition: 'all 0.2s',
              }}
            >{m}</button>
          ))}
        </div>
      </div>

      {/* Bottom Controls */}
      <div style={{
        background: '#000', padding: '20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Gallery */}
        <motion.button whileTap={{ scale: 0.9 }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }} onClick={() => toast('Opening gallery...')}>
          <div style={{ width: 52, height: 52, borderRadius: 14, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.3)' }}>
            <img src="https://picsum.photos/seed/gallery/100/100" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </motion.button>

        {/* Capture Button */}
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={() => toast(`📸 ${mode} captured!`)}
          style={{
            width: 76, height: 76, borderRadius: '50%', border: '4px solid #fff',
            background: mode === 'Video' || mode === 'Reel' ? '#ef4444' : '#fff',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 0 6px rgba(255,255,255,0.2)',
          }}
        >
          {(mode === 'Video' || mode === 'Reel') && (
            <div style={{ width: 28, height: 28, borderRadius: 6, background: '#fff' }} />
          )}
        </motion.button>

        {/* Flip Camera */}
        <motion.button
          whileTap={{ scale: 0.9, rotate: 180 }}
          style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}
          onClick={() => toast('Camera flipped')}
        >
          <RotateCcw size={22} />
        </motion.button>
      </div>
    </div>
  );
}
