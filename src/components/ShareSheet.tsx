import { motion } from 'framer-motion';
import { Share2, Send, Copy, AtSign } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import toast from 'react-hot-toast';

const SHARE_OPTIONS = [
  { label: 'Copy Link', icon: Copy, action: () => toast('Link copied!') },
  { label: 'Send as DM', icon: Send, action: () => toast('Opening DMs...') },
  { label: 'Share Story', icon: Share2, action: () => toast('Opening story creator...') },
  { label: 'Mention', icon: AtSign, action: () => toast('Sharing...') },
];

export default function ShareSheet() {
  const { closeShareSheet } = useAppStore();
  return (
    <div className="modal-overlay" onClick={closeShareSheet}>
      <motion.div
        className="modal"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ width: 40, height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 2, margin: '-8px auto 20px' }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 20 }}>Share Post</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
          {SHARE_OPTIONS.map(o => (
            <motion.button
              key={o.label} whileTap={{ scale: 0.92 }}
              onClick={() => { o.action(); closeShareSheet(); }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 16, padding: '14px 8px', cursor: 'pointer', color: '#fff',
              }}
            >
              <o.icon size={22} />
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{o.label}</span>
            </motion.button>
          ))}
        </div>
        <button className="btn btn-glass" onClick={closeShareSheet} style={{ width: '100%' }}>Cancel</button>
      </motion.div>
    </div>
  );
}
