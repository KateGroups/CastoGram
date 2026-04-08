import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X, TrendingUp, Play } from 'lucide-react';
import { EXPLORE_POSTS, MOCK_USERS } from '../data/mockData';
import toast from 'react-hot-toast';

const TRENDING = ['#travel', '#aesthetic', '#fashion', '#reels', '#digitalart', '#ocean', '#tokyo', '#minimal', '#portraitphotography', '#sunset'];
const CATEGORIES = ['All', 'Photos', 'Videos', 'Reels', 'People', 'Places'];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  return (
    <div style={{ minHeight: '100vh', padding: '0 0 16px' }}>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(8,8,24,0.9)', backdropFilter: 'blur(20px)',
        padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)', pointerEvents: 'none' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              onFocus={() => {}}
              placeholder="Search CastoGram..."
              className="input"
              style={{ paddingLeft: 40, borderRadius: 99 }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', display: 'flex' }}>
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Categories */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }} className="no-scrollbar">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`filter-chip ${category === c ? 'active' : ''}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px' }}>
        {/* Trending */}
        {!search && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <TrendingUp size={16} color="#a855f7" />
              <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Trending</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {TRENDING.map((t, i) => (
                <motion.button
                  key={t} whileTap={{ scale: 0.93 }}
                  onClick={() => setSearch(t)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  style={{
                    background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.25)',
                    borderRadius: 99, padding: '6px 14px', cursor: 'pointer',
                    color: '#a855f7', fontSize: 13, fontWeight: 500,
                  }}
                >{t}</motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Suggested Creators */}
        {!search && (
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 12 }}>Suggested Creators</p>
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto' }} className="no-scrollbar">
              {MOCK_USERS.slice(0, 5).map((u, i) => (
                <motion.div
                  key={u.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  style={{
                    flexShrink: 0, width: 140,
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 20, padding: '16px 12px', textAlign: 'center',
                  }}
                >
                  <div style={{
                    width: 54, height: 54, borderRadius: '50%', margin: '0 auto 8px',
                    padding: 2, background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                  }}>
                    <div style={{ background: '#080818', borderRadius: '50%', padding: 2 }}>
                      <img src={u.avatar} alt={u.username} style={{ width: 42, height: 42, borderRadius: '50%' }} />
                    </div>
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 2 }}>{u.username}</p>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>
                    {u.followers >= 1000 ? (u.followers / 1000).toFixed(0) + 'K' : u.followers} followers
                  </p>
                  <button
                    onClick={() => toast(`Following @${u.username}!`)}
                    style={{
                      background: 'linear-gradient(135deg,#a855f7,#ec4899)', border: 'none',
                      borderRadius: 99, padding: '6px 16px', color: '#fff',
                      fontSize: 12, fontWeight: 600, cursor: 'pointer', width: '100%',
                    }}
                  >Follow</button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Explore Grid */}
        <p style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 12 }}>Discover</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
          {EXPLORE_POSTS.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ opacity: 0.85 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => toast('Opening post...')}
              style={{
                position: 'relative', aspectRatio: p.tall ? '1/1.5' : '1/1',
                gridRow: p.tall ? 'span 2' : 'span 1',
                overflow: 'hidden', cursor: 'pointer', borderRadius: 4,
              }}
            >
              <img src={p.media} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {p.type === 'video' && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(0,0,0,0.1)',
                }}>
                  <Play size={24} color="#fff" fill="#fff" style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))' }} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
