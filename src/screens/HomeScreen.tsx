import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import { MOCK_STORIES, MOCK_POSTS } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import PostCard from '../components/PostCard';
import { CURRENT_USER } from '../data/mockData';

export default function HomeScreen() {
  const { openStoryViewer, storiesViewed } = useAppStore();

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '0 0 16px' }}>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(8,8,24,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{
          fontSize: 26, fontWeight: 800, fontFamily: 'Outfit, sans-serif',
          background: 'linear-gradient(135deg,#a855f7,#ec4899)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>CastoGram</span>
        <button className="icon-btn">
          <Search size={22} />
        </button>
      </div>

      {/* Stories Bar */}
      <div style={{
        padding: '14px 0 14px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(8,8,24,0.6)',
      }}>
        <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingRight: 16 }} className="no-scrollbar">
          {/* Add story */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer', flexShrink: 0 }}>
            <div style={{ position: 'relative', width: 64, height: 64 }}>
              <img src={CURRENT_USER.avatar} alt="me" style={{ width: 64, height: 64, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.15)', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', bottom: 0, right: 0,
                width: 22, height: 22, borderRadius: '50%',
                background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '2px solid #080818',
              }}>
                <Plus size={12} color="#fff" strokeWidth={3} />
              </div>
            </div>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', textAlign: 'center', maxWidth: 64, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Your story</span>
          </div>

          {/* User stories */}
          {MOCK_STORIES.map((story, i) => {
            const seen = storiesViewed.includes(story.id) || story.seen;
            return (
              <motion.div
                key={story.id}
                whileTap={{ scale: 0.93 }}
                onClick={() => openStoryViewer(i)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer', flexShrink: 0 }}
              >
                <div style={{
                  width: 68, height: 68, borderRadius: '50%', padding: 2,
                  background: seen ? 'rgba(255,255,255,0.2)' : 'linear-gradient(135deg,#a855f7,#ec4899,#f97316)',
                }}>
                  <div style={{ background: '#080818', borderRadius: '50%', padding: 2 }}>
                    <img src={story.user.avatar} alt={story.user.username} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }} />
                  </div>
                </div>
                <span style={{
                  fontSize: 11, color: seen ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.85)',
                  textAlign: 'center', maxWidth: 64, overflow: 'hidden',
                  textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>{story.user.username}</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Suggested for you banner */}
      <div style={{
        margin: '12px 16px',
        padding: '12px 16px',
        background: 'linear-gradient(135deg, rgba(168,85,247,0.12), rgba(236,72,153,0.08))',
        border: '1px solid rgba(168,85,247,0.2)',
        borderRadius: 16,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 2 }}>✨ Suggested for You</p>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Based on your interests & activity</p>
        </div>
        <span style={{
          fontSize: 11, padding: '4px 10px',
          background: 'rgba(168,85,247,0.2)', border: '1px solid rgba(168,85,247,0.4)',
          borderRadius: 99, color: '#a855f7', fontWeight: 600,
        }}>AI Curated</span>
      </div>

      {/* Posts Feed */}
      <div style={{ padding: '0 16px' }}>
        {MOCK_POSTS.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <PostCard post={post} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
