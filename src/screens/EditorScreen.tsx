import { useState } from 'react';
import { motion } from 'framer-motion';
import { FILTERS } from '../data/mockData';
import { Download, X, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';

const SAMPLE_IMAGE = 'https://picsum.photos/seed/editor/600/600';

const ADJUSTMENTS = [
  { label: 'Brightness', min: -100, max: 100, default: 0 },
  { label: 'Contrast', min: -100, max: 100, default: 0 },
  { label: 'Saturation', min: -100, max: 100, default: 0 },
  { label: 'Highlights', min: -100, max: 100, default: 0 },
  { label: 'Shadows', min: -100, max: 100, default: 0 },
  { label: 'Sharpness', min: 0, max: 100, default: 0 },
  { label: 'Vignette', min: 0, max: 100, default: 0 },
];

const TOOLS = [
  { id: 'filters', icon: '🎨', label: 'Filters' },
  { id: 'adjust', icon: '⚡', label: 'Adjust' },
  { id: 'text', icon: '✏️', label: 'Text' },
  { id: 'stickers', icon: '😄', label: 'Stickers' },
  { id: 'music', icon: '🎵', label: 'Music' },
];

const FILTER_CSS: Record<string, string> = {
  'filter-clarendon': 'contrast(1.2) saturate(1.35)',
  'filter-gingham': 'brightness(1.05) hue-rotate(-10deg) sepia(0.15)',
  'filter-juno': 'saturate(1.4) contrast(1.05) sepia(0.1)',
  'filter-lark': 'brightness(1.1) contrast(0.9) saturate(1.2)',
  'filter-neon': 'saturate(2) contrast(1.1) hue-rotate(15deg)',
  'filter-holo': 'saturate(1.5) brightness(1.1) hue-rotate(30deg)',
  'filter-cinema': 'contrast(1.3) saturate(0.85) sepia(0.2)',
  'filter-vapor': 'hue-rotate(200deg) saturate(1.8) brightness(0.9)',
  'filter-vintage': 'sepia(0.5) contrast(0.9) brightness(0.95)',
  'filter-chrome': 'saturate(0.3) contrast(1.4) brightness(1.1)',
  'filter-fade': 'opacity(0.85) brightness(1.1) saturate(0.7)',
};

export default function EditorScreen() {
  const [tool, setTool] = useState('filters');
  const [selectedFilter, setSelectedFilter] = useState('');
  const [adjusts, setAdjusts] = useState(ADJUSTMENTS.map(a => a.default));

  const filterStyle = FILTER_CSS[selectedFilter] || 'none';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px',
        background: 'rgba(8,8,24,0.9)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <button className="icon-btn" onClick={() => toast('Discarding changes...')}><X size={22} /></button>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>Editor</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="icon-btn" onClick={() => toast('Rotating...')}><RotateCcw size={18} /></button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => toast('✅ Changes applied!')}
            style={{ background: 'linear-gradient(135deg,#a855f7,#ec4899)', border: 'none', borderRadius: 99, padding: '8px 20px', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >Next</motion.button>
        </div>
      </div>

      {/* Preview */}
      <div style={{ flex: '0 0 auto', padding: '0', position: 'relative', background: '#000', maxHeight: '50vw', overflow: 'hidden' }}>
        <img
          src={SAMPLE_IMAGE}
          alt="edit"
          style={{
            width: '100%', aspectRatio: '1/1', objectFit: 'cover', display: 'block',
            filter: filterStyle,
            transition: 'filter 0.3s',
          }}
        />
        <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: 8 }}>
          <button onClick={() => toast('Export at 4K (Pro feature!)')} style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 99, padding: '5px 12px', color: '#fff', fontSize: 11, fontWeight: 600, cursor: 'pointer', backdropFilter: 'blur(8px)' }}>
            <Download size={12} style={{ display: 'inline', marginRight: 4 }} />4K Export
          </button>
        </div>
      </div>

      {/* Tool Tabs */}
      <div style={{
        display: 'flex', overflowX: 'auto', padding: '12px 16px',
        gap: 8, background: 'rgba(8,8,24,0.8)',
        borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)',
      }} className="no-scrollbar">
        {TOOLS.map(t => (
          <motion.button
            key={t.id}
            whileTap={{ scale: 0.92 }}
            onClick={() => setTool(t.id)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              padding: '8px 16px', borderRadius: 14, border: 'none',
              background: tool === t.id ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.05)',
              cursor: 'pointer', flexShrink: 0, color: tool === t.id ? '#a855f7' : 'rgba(255,255,255,0.6)',
              outline: tool === t.id ? '1px solid rgba(168,85,247,0.4)' : 'none',
            }}
          >
            <span style={{ fontSize: 18 }}>{t.icon}</span>
            <span style={{ fontSize: 11, fontWeight: 600 }}>{t.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Tool Panel */}
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto' }} className="no-scrollbar">
        {/* Filters */}
        {tool === 'filters' && (
          <div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 14 }}>70+ premium filters</p>
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }} className="no-scrollbar">
              {FILTERS.map(f => (
                <motion.div
                  key={f.name}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setSelectedFilter(f.class)}
                  style={{
                    flexShrink: 0, textAlign: 'center', cursor: 'pointer',
                  }}
                >
                  <div style={{
                    width: 80, height: 80, borderRadius: 14, overflow: 'hidden',
                    border: selectedFilter === f.class ? '2px solid #a855f7' : '2px solid transparent',
                    boxShadow: selectedFilter === f.class ? '0 0 0 2px rgba(168,85,247,0.3)' : 'none',
                    transition: 'all 0.2s',
                  }}>
                    <img src={SAMPLE_IMAGE} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: FILTER_CSS[f.class] || 'none' }} />
                  </div>
                  <p style={{ fontSize: 11, color: selectedFilter === f.class ? '#a855f7' : 'rgba(255,255,255,0.6)', marginTop: 4, fontWeight: selectedFilter === f.class ? 700 : 400 }}>{f.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Adjust */}
        {tool === 'adjust' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {ADJUSTMENTS.map((adj, i) => (
              <div key={adj.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{adj.label}</span>
                  <span style={{ fontSize: 13, color: '#a855f7', fontWeight: 700 }}>{adjusts[i]}</span>
                </div>
                <input
                  type="range"
                  min={adj.min} max={adj.max} value={adjusts[i]}
                  onChange={e => setAdjusts(a => a.map((v, j) => j === i ? Number(e.target.value) : v))}
                  style={{
                    width: '100%', accentColor: '#a855f7', height: 4,
                    background: `linear-gradient(to right, #a855f7 ${((adjusts[i] - adj.min) / (adj.max - adj.min)) * 100}%, rgba(255,255,255,0.15) 0%)`,
                    borderRadius: 2, outline: 'none', cursor: 'pointer',
                  }}
                />
              </div>
            ))}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setAdjusts(ADJUSTMENTS.map(a => a.default))}
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '10px', color: 'rgba(255,255,255,0.6)', fontSize: 13, cursor: 'pointer' }}
            >Reset All</motion.button>
          </div>
        )}

        {/* Text / Stickers / Music placeholders */}
        {(tool === 'text' || tool === 'stickers' || tool === 'music') && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 200, gap: 12 }}>
            <span style={{ fontSize: 48 }}>{TOOLS.find(t2 => t2.id === tool)?.icon}</span>
            <p style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>{TOOLS.find(t2 => t2.id === tool)?.label}</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>
              Tap to add {tool} to your photo or video
            </p>
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => toast(`${tool} panel opened!`)}
              style={{ background: 'linear-gradient(135deg,#a855f7,#ec4899)', border: 'none', borderRadius: 99, padding: '10px 24px', color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
            >Open {TOOLS.find(t2 => t2.id === tool)?.label}</motion.button>
          </div>
        )}
      </div>
    </div>
  );
}
