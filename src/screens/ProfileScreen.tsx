import { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid3X3, Film, Bookmark, Tag, Settings, MoreHorizontal, UserPlus } from 'lucide-react';
import { CURRENT_USER, EXPLORE_POSTS } from '../data/mockData';
import toast from 'react-hot-toast';

const HIGHLIGHT_COVERS = [
  { name: 'Travel', color: '#a855f7' },
  { name: 'Fashion', color: '#ec4899' },
  { name: 'Food', color: '#f97316' },
  { name: 'Art', color: '#3b82f6' },
  { name: 'Music', color: '#06b6d4' },
];

const TABS = [
  { id: 'posts', icon: Grid3X3 },
  { id: 'reels', icon: Film },
  { id: 'saved', icon: Bookmark },
  { id: 'tagged', icon: Tag },
];

function formatNum(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('posts');
  const u = CURRENT_USER;

  return (
    <div style={{ minHeight: '100vh', maxWidth: 700, margin: '0 auto' }}>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(8,8,24,0.9)', backdropFilter: 'blur(20px)',
        padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>@{u.username}</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="icon-btn" onClick={() => toast('More options')}><MoreHorizontal size={22} /></button>
          <button className="icon-btn" onClick={() => toast('Settings')}><Settings size={22} /></button>
        </div>
      </div>

      {/* Profile Hero */}
      <div style={{ padding: '24px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 20 }}>
          {/* Avatar */}
          <div style={{
            width: 86, height: 86, borderRadius: '50%', padding: 3, flexShrink: 0,
            background: 'linear-gradient(135deg,#a855f7,#ec4899,#f97316)',
          }}>
            <div style={{ background: '#080818', borderRadius: '50%', padding: 2 }}>
              <img src={u.avatar} alt={u.username} style={{ width: 72, height: 72, borderRadius: '50%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 24, paddingTop: 8 }}>
            {[
              { label: 'Posts', value: u.posts },
              { label: 'Followers', value: u.followers },
              { label: 'Following', value: u.following },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 18, fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>{formatNum(s.value)}</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{u.displayName}</p>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, marginBottom: 6 }}>{u.bio}</p>
          <div style={{ display: 'flex', gap: 6 }}>
            <span style={{ fontSize: 11, padding: '3px 8px', background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 99, color: '#a855f7' }}>
              {u.plan === 'free' ? '🆓 Free Plan' : u.plan === 'creator' ? '⭐ Creator' : u.plan === 'pro' ? '🚀 Pro' : '🏆 Studio'}
            </span>
            {u.plan === 'free' && (
              <span style={{ fontSize: 11, padding: '3px 8px', background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 99, color: '#f59e0b' }}>
                167 days free
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <button
            onClick={() => toast('Editing profile...')}
            style={{
              flex: 1, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 12, padding: '9px', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer',
            }}
          >Edit Profile</button>
          <button
            onClick={() => toast('Sharing profile...')}
            style={{
              flex: 1, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 12, padding: '9px', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer',
            }}
          >Share Profile</button>
          <button className="icon-btn" onClick={() => toast('Discover people')}>
            <UserPlus size={20} />
          </button>
        </div>

        {/* Highlights */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4 }} className="no-scrollbar">
            {/* Add highlight */}
            <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer' }} onClick={() => toast('New highlight')}>
              <div style={{
                width: 62, height: 62, borderRadius: '50%',
                border: '1px dashed rgba(255,255,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(255,255,255,0.04)',
              }}>
                <span style={{ fontSize: 24, color: 'rgba(255,255,255,0.4)' }}>+</span>
              </div>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>New</span>
            </div>
            {HIGHLIGHT_COVERS.map(h => (
              <motion.div
                key={h.name}
                whileTap={{ scale: 0.93 }}
                onClick={() => toast(`Opening ${h.name} highlights`)}
                style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer' }}
              >
                <div style={{
                  width: 62, height: 62, borderRadius: '50%',
                  background: `${h.color}33`, border: `2px solid ${h.color}55`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                }}>
                  🌟
                </div>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', maxWidth: 62, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'center' }}>{h.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Post Grid Tabs */}
      <div style={{
        position: 'sticky', top: 56, zIndex: 40,
        borderTop: '1px solid rgba(255,255,255,0.07)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(8,8,24,0.8)', backdropFilter: 'blur(16px)',
        display: 'flex',
      }}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              flex: 1, padding: '14px 0', border: 'none', background: 'transparent', cursor: 'pointer',
              color: activeTab === t.id ? '#fff' : 'rgba(255,255,255,0.35)',
              borderBottom: activeTab === t.id ? '2px solid #a855f7' : '2px solid transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            <t.icon size={20} />
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2, padding: 2 }}>
        {EXPLORE_POSTS.slice(0, 12).map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ opacity: 0.8 }}
            onClick={() => toast('Opening post...')}
            style={{ aspectRatio: '1/1', overflow: 'hidden', cursor: 'pointer', borderRadius: 2 }}
          >
            <img src={p.media} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
