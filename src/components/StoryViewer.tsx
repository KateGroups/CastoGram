import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MOCK_STORIES } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import { useState, useEffect } from 'react';

export default function StoryViewer() {
  const { storyViewerIndex, closeStoryViewer, viewStory } = useAppStore();
  const [idx, setIdx] = useState(storyViewerIndex);
  const [progress, setProgress] = useState(0);
  const story = MOCK_STORIES[idx];

  useEffect(() => {
    viewStory(story.id);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          if (idx < MOCK_STORIES.length - 1) {
            setIdx(i => i + 1);
          } else {
            closeStoryViewer();
          }
          return 0;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [idx]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)',
        zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onClick={closeStoryViewer}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative', width: '100%', maxWidth: 420,
          height: '90vh', borderRadius: 24, overflow: 'hidden',
          background: '#111',
        }}
      >
        {/* Progress bars */}
        <div style={{ position: 'absolute', top: 12, left: 12, right: 12, zIndex: 10, display: 'flex', gap: 4 }}>
          {MOCK_STORIES.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.3)', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div style={{
                height: '100%', borderRadius: 2,
                background: '#fff',
                width: i < idx ? '100%' : i === idx ? `${progress}%` : '0%',
              }} />
            </div>
          ))}
        </div>

        {/* Story image */}
        <img src={story.media} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.6) 100%)',
        }} />

        {/* User info */}
        <div style={{ position: 'absolute', top: 32, left: 16, right: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src={story.user.avatar} alt="" style={{ width: 38, height: 38, borderRadius: '50%', border: '2px solid #fff' }} />
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{story.user.username}</p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{story.timestamp}</p>
          </div>
          <button onClick={closeStoryViewer} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }}>
            <X size={22} />
          </button>
        </div>

        {/* Navigation areas */}
        <button onClick={e => { e.stopPropagation(); if (idx > 0) setIdx(i => i - 1); }} style={{
          position: 'absolute', left: 0, top: 0, width: '40%', height: '100%',
          background: 'transparent', border: 'none', cursor: 'pointer',
        }} />
        <button onClick={e => { e.stopPropagation(); if (idx < MOCK_STORIES.length - 1) setIdx(i => i + 1); else closeStoryViewer(); }} style={{
          position: 'absolute', right: 0, top: 0, width: '60%', height: '100%',
          background: 'transparent', border: 'none', cursor: 'pointer',
        }} />

        {/* Reply input */}
        <div style={{
          position: 'absolute', bottom: 20, left: 16, right: 16,
          display: 'flex', gap: 10, alignItems: 'center',
        }}>
          <input
            placeholder={`Reply to ${story.user.username}...`}
            style={{
              flex: 1, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 99, padding: '10px 16px', color: '#fff', fontSize: 13,
              outline: 'none', backdropFilter: 'blur(10px)',
            }}
          />
          <button style={{
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            border: 'none', borderRadius: 99, padding: '10px 16px',
            color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>Send</button>
        </div>
      </motion.div>
    </motion.div>
  );
}
