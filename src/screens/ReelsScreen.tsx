import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, Bookmark, Music2, Play, Volume2, VolumeX } from 'lucide-react';
import { MOCK_REELS } from '../data/mockData';
import toast from 'react-hot-toast';

function formatNum(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

export default function ReelsScreen() {
  const [likes, setLikes] = useState(MOCK_REELS.map(r => ({ liked: false, count: r.likes })));
  const [muted, setMuted] = useState(false);

  const toggleLike = (i: number) => {
    setLikes(prev => prev.map((l, idx) =>
      idx === i ? { liked: !l.liked, count: l.liked ? l.count - 1 : l.count + 1 } : l
    ));
  };

  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#000' }}>
      {/* Reels Stack */}
      <div
        style={{ height: '100%', overflowY: 'scroll', scrollSnapType: 'y mandatory' }}
        className="no-scrollbar"
      >
        {MOCK_REELS.map((reel, i) => (
          <div
            key={reel.id}
            style={{
              height: '100vh', scrollSnapAlign: 'start', position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
            }}
          >
            {/* Background */}
            <img src={reel.thumb} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 40%, transparent 50%, rgba(0,0,0,0.7) 100%)',
            }} />

            {/* Play icon overlay */}
            <div style={{
              position: 'absolute', inset: 0, display: 'flex',
              alignItems: 'center', justifyContent: 'center', zIndex: 2,
            }}>
              <div style={{
                width: 60, height: 60, borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Play size={28} color="#fff" fill="#fff" />
              </div>
            </div>

            {/* Mute button */}
            <button
              onClick={() => setMuted(!muted)}
              style={{
                position: 'absolute', top: 20, right: 16, zIndex: 10,
                background: 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%',
                width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#fff',
              }}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            {/* Bottom: User + Caption + Music */}
            <div style={{ position: 'absolute', bottom: 80, left: 16, right: 80, zIndex: 5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <img src={reel.user.avatar} alt="" style={{ width: 38, height: 38, borderRadius: '50%', border: '2px solid #fff' }} />
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{reel.user.username}</p>
                </div>
                <button
                  onClick={() => toast(`Following @${reel.user.username}`)}
                  style={{
                    background: 'transparent', border: '1.5px solid #fff',
                    borderRadius: 99, padding: '4px 14px', color: '#fff',
                    fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  }}
                >Follow</button>
              </div>
              <p style={{ fontSize: 13, color: '#fff', lineHeight: 1.5, marginBottom: 10 }}>{reel.caption}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Music2 size={14} color="#fff" />
                <div style={{ overflow: 'hidden', flex: 1 }}>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', animation: 'marquee 8s linear infinite', whiteSpace: 'nowrap' }}>
                    🎵 Original Audio · {reel.user.username}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side Actions */}
            <div style={{
              position: 'absolute', right: 12, bottom: 100, zIndex: 5,
              display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center',
            }}>
              {/* Like */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <motion.button
                  whileTap={{ scale: 1.4 }}
                  onClick={() => toggleLike(i)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <Heart size={30} color={likes[i].liked ? '#ec4899' : '#fff'} fill={likes[i].liked ? '#ec4899' : 'none'} />
                </motion.button>
                <span style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>{formatNum(likes[i].count)}</span>
              </div>

              {/* Comment */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <motion.button whileTap={{ scale: 1.2 }} style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => toast('Comments...')}>
                  <MessageCircle size={30} color="#fff" />
                </motion.button>
                <span style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>{formatNum(reel.comments)}</span>
              </div>

              {/* Share */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <motion.button whileTap={{ scale: 1.2 }} style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => toast('Sharing...')}>
                  <Share2 size={28} color="#fff" />
                </motion.button>
                <span style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>Share</span>
              </div>

              {/* Save */}
              <motion.button whileTap={{ scale: 1.2 }} style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => toast('Saved!')}>
                <Bookmark size={28} color="#fff" />
              </motion.button>

              {/* Music disc */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                style={{
                  width: 48, height: 48, borderRadius: '50%', overflow: 'hidden',
                  border: '3px solid rgba(255,255,255,0.4)',
                }}
              >
                <img src={reel.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
