import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Edit3 } from 'lucide-react';
import { MOCK_MESSAGES } from '../data/mockData';
import toast from 'react-hot-toast';

export default function MessagesScreen() {
  const [search, setSearch] = useState('');
  const filtered = MOCK_MESSAGES.filter(m =>
    m.user.username.toLowerCase().includes(search.toLowerCase()) ||
    m.user.displayName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(8,8,24,0.9)', backdropFilter: 'blur(20px)',
        padding: '14px 20px 12px', borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif' }}>Messages</h1>
          <div style={{ display: 'flex', gap: 4 }}>
            <button className="icon-btn" onClick={() => toast('New group DM')}><Edit3 size={20} /></button>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="input"
            style={{ paddingLeft: 38, borderRadius: 99, fontSize: 13 }}
          />
        </div>
      </div>

      {/* Active Now */}
      <div style={{ padding: '16px 16px 0', marginBottom: 4 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>Active Now</p>
        <div style={{ display: 'flex', gap: 14, overflowX: 'auto' }} className="no-scrollbar">
          {MOCK_MESSAGES.filter(m => m.online).map(m => (
            <motion.div key={m.id} whileTap={{ scale: 0.93 }} onClick={() => toast(`Chat with ${m.user.displayName}`)} style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
              <div style={{ position: 'relative' }}>
                <img src={m.user.avatar} alt="" style={{ width: 50, height: 50, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.1)' }} />
                <div style={{ position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: '50%', background: '#22c55e', border: '2px solid #080818' }} />
              </div>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', maxWidth: 52, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.user.username}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Message List */}
      <div style={{ padding: '16px' }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>All Messages</p>
        {filtered.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toast(`Opening chat with ${msg.user.displayName}`)}
            style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '12px 12px',
              borderRadius: 16, cursor: 'pointer', transition: 'background 0.2s',
              background: msg.unread > 0 ? 'rgba(168,85,247,0.05)' : 'transparent',
              marginBottom: 4,
            }}
          >
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <img src={msg.user.avatar} alt="" style={{ width: 54, height: 54, borderRadius: '50%' }} />
              {msg.online && <div style={{ position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: '50%', background: '#22c55e', border: '2px solid #080818' }} />}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                <span style={{ fontSize: 14, fontWeight: msg.unread > 0 ? 700 : 500, color: '#fff' }}>{msg.user.displayName}</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{msg.timestamp}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: 13,
                  color: msg.unread > 0 ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.4)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1,
                }}>{msg.lastMessage}</span>
                {msg.unread > 0 && (
                  <span style={{
                    background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                    borderRadius: 99, minWidth: 20, height: 20, fontSize: 11,
                    fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', padding: '0 5px', flexShrink: 0, marginLeft: 8,
                  }}>{msg.unread}</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
