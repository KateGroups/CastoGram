import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Heart, Send } from 'lucide-react';
import { MOCK_COMMENTS, CURRENT_USER } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export default function CommentsSheet() {
  const { closeComments } = useAppStore();
  const [text, setText] = useState('');
  const [comments, setComments] = useState(MOCK_COMMENTS);

  const submit = () => {
    if (!text.trim()) return;
    setComments(c => [{
      id: `c${Date.now()}`, user: CURRENT_USER, text, likes: 0, timestamp: 'just now',
    }, ...c]);
    setText('');
  };

  return (
    <div className="modal-overlay" onClick={closeComments}>
      <motion.div
        className="modal"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        style={{ maxHeight: '75vh', display: 'flex', flexDirection: 'column' }}
      >
        {/* Handle */}
        <div style={{ width: 40, height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 2, margin: '-8px auto 20px' }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>Comments</h3>
          <button className="icon-btn" onClick={closeComments}><X size={18} /></button>
        </div>

        {/* Comments list */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }} className="no-scrollbar">
          {comments.map(c => (
            <div key={c.id} style={{ display: 'flex', gap: 10 }}>
              <img src={c.user.avatar} alt="" style={{ width: 34, height: 34, borderRadius: '50%', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: '10px 12px' }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{c.user.username} </span>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>{c.text}</span>
                </div>
                <div style={{ display: 'flex', gap: 14, marginTop: 5, padding: '0 4px' }}>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{c.timestamp}</span>
                  <button style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer' }}>Reply</button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginLeft: 'auto' }}>
                    <Heart size={12} color="rgba(255,255,255,0.4)" />
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{c.likes}</span>
                  </div>
                </div>
                {/* Replies */}
                {c.replies?.map(r => (
                  <div key={r.id} style={{ display: 'flex', gap: 8, marginTop: 8, paddingLeft: 8 }}>
                    <img src={r.user.avatar} alt="" style={{ width: 26, height: 26, borderRadius: '50%', flexShrink: 0 }} />
                    <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: '8px 10px' }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>{r.user.username} </span>
                      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{r.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <img src={CURRENT_USER.avatar} alt="" style={{ width: 34, height: 34, borderRadius: '50%', flexShrink: 0 }} />
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="Add a comment..."
            className="input"
            style={{ flex: 1, borderRadius: 99, padding: '9px 16px' }}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={submit}
            disabled={!text.trim()}
            style={{
              background: text.trim() ? 'linear-gradient(135deg,#a855f7,#ec4899)' : 'transparent',
              border: 'none', borderRadius: '50%', width: 36, height: 36,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: text.trim() ? 'pointer' : 'default', color: '#fff', flexShrink: 0,
            }}
          >
            <Send size={16} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
