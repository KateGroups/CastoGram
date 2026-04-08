import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Post } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import toast from 'react-hot-toast';

function formatNum(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

export default function PostCard({ post }: { post: Post }) {
  const { toggleLike, toggleSave, openComments, openShareSheet } = useAppStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [doubleTapLike, setDoubleTapLike] = useState(false);
  const lastTap = useRef(0);

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      if (!post.liked) {
        toggleLike(post.id);
        setDoubleTapLike(true);
        setTimeout(() => setDoubleTapLike(false), 900);
      }
    }
    lastTap.current = now;
  };

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imgIdx < post.media.length - 1) setImgIdx(imgIdx + 1);
  };
  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imgIdx > 0) setImgIdx(imgIdx - 1);
  };

  return (
    <motion.article
      className="glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ marginBottom: 16, overflow: 'hidden', borderRadius: 20 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px' }}>
        <div className="story-ring" style={{ width: 44, height: 44 }}>
          <div className="story-inner">
            <img src={post.user.avatar} alt={post.user.username} style={{ width: 36, height: 36, borderRadius: '50%' }} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>{post.user.username}</span>
            {post.user.verified && (
              <span style={{
                background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                borderRadius: 99, width: 16, height: 16, display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#fff',
              }}>✓</span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {post.location && <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{post.location}</span>}
            {post.filter && (
              <span style={{
                fontSize: 10, padding: '1px 6px', borderRadius: 99,
                background: 'rgba(168,85,247,0.2)', color: '#a855f7', fontWeight: 500,
              }}>{post.filter}</span>
            )}
          </div>
        </div>
        <button className="icon-btn" onClick={() => toast('Options menu')}>
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Media */}
      <div style={{ position: 'relative', aspectRatio: '1/1', overflow: 'hidden', cursor: 'pointer' }} onClick={handleDoubleTap}>
        <motion.img
          key={imgIdx}
          src={post.media[imgIdx]}
          alt="post"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />

        {/* Carousel arrows */}
        {post.media.length > 1 && (
          <>
            {imgIdx > 0 && (
              <button onClick={prevImg} style={{
                position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%',
                width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#fff',
              }}>
                <ChevronLeft size={18} />
              </button>
            )}
            {imgIdx < post.media.length - 1 && (
              <button onClick={nextImg} style={{
                position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%',
                width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#fff',
              }}>
                <ChevronRight size={18} />
              </button>
            )}
            {/* Dots */}
            <div style={{
              position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)',
              display: 'flex', gap: 5,
            }}>
              {post.media.map((_, i) => (
                <div key={i} style={{
                  width: i === imgIdx ? 16 : 6, height: 6, borderRadius: 3,
                  background: i === imgIdx ? '#a855f7' : 'rgba(255,255,255,0.5)',
                  transition: 'all 0.3s',
                }} />
              ))}
            </div>
          </>
        )}

        {/* Double-tap heart burst */}
        <AnimatePresence>
          {doubleTapLike && (
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 1.4, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              style={{
                position: 'absolute', inset: 0, display: 'flex',
                alignItems: 'center', justifyContent: 'center', pointerEvents: 'none',
              }}
            >
              <Heart size={80} fill="#ec4899" color="#ec4899" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Post type badge */}
        {post.type !== 'photo' && (
          <div style={{
            position: 'absolute', top: 10, right: 10,
            background: 'rgba(0,0,0,0.6)', borderRadius: 8, padding: '2px 8px',
            fontSize: 10, color: '#fff', fontWeight: 600, textTransform: 'uppercase',
          }}>
            {post.type}
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ padding: '12px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
          {/* Like */}
          <motion.button
            whileTap={{ scale: 1.3 }}
            onClick={() => toggleLike(post.id)}
            className="icon-btn"
            style={{ color: post.liked ? '#ec4899' : 'rgba(255,255,255,0.7)', marginRight: 4 }}
          >
            <Heart size={24} fill={post.liked ? '#ec4899' : 'none'} />
          </motion.button>
          {/* Comment */}
          <motion.button whileTap={{ scale: 1.2 }} className="icon-btn" onClick={() => openComments(post.id)} style={{ marginRight: 4 }}>
            <MessageCircle size={24} />
          </motion.button>
          {/* Share */}
          <motion.button whileTap={{ scale: 1.2 }} className="icon-btn" onClick={openShareSheet} style={{ marginRight: 4 }}>
            <Send size={22} />
          </motion.button>
          <div style={{ flex: 1 }} />
          {/* Save */}
          <motion.button
            whileTap={{ scale: 1.2 }}
            className="icon-btn"
            onClick={() => { toggleSave(post.id); toast(post.saved ? 'Removed from saved' : 'Saved!'); }}
            style={{ color: post.saved ? '#a855f7' : 'rgba(255,255,255,0.7)' }}
          >
            <Bookmark size={24} fill={post.saved ? '#a855f7' : 'none'} />
          </motion.button>
        </div>

        {/* Likes count */}
        <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 6 }}>
          {formatNum(post.likes)} likes
        </p>

        {/* Caption */}
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 1.5, marginBottom: 4 }}>
          <span style={{ fontWeight: 600 }}>{post.user.username}</span>{' '}
          {post.caption}
        </p>

        {/* Hashtags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
          {post.hashtags.map(h => (
            <span key={h} style={{ fontSize: 12, color: '#a855f7', cursor: 'pointer' }}>#{h}</span>
          ))}
        </div>

        {/* Comments count */}
        <button onClick={() => openComments(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
          View all {formatNum(post.comments)} comments
        </button>

        {/* Timestamp */}
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{post.timestamp}</p>
      </div>
    </motion.article>
  );
}
