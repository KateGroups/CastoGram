import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Compass, Film, MessageCircle, Bell, Plus,
  Zap, Settings
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'explore', icon: Compass, label: 'Explore' },
  { id: 'reels', icon: Film, label: 'Reels' },
  { id: 'messages', icon: MessageCircle, label: 'Messages' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
];

export default function Sidebar({ onTabChange }: { onTabChange: (t: string) => void }) {
  const { activeTab, setActiveTab, currentUser, notifCount, dmCount } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);

  const go = (tab: string) => { setActiveTab(tab); onTabChange(tab); };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'sticky', top: 0, height: '100vh', flexShrink: 0,
        display: 'flex', flexDirection: 'column',
        background: 'rgba(8,8,24,0.85)',
        backdropFilter: 'blur(24px)',
        borderRight: '1px solid rgba(255,255,255,0.08)',
        padding: '20px 12px',
        zIndex: 100, overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32, paddingLeft: 4 }}>
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
          style={{
            width: 38, height: 38, borderRadius: 12,
            background: 'linear-gradient(135deg,#a855f7,#ec4899,#f97316)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, cursor: 'pointer', boxShadow: '0 4px 16px rgba(168,85,247,0.4)',
          }}
          onClick={() => setCollapsed(!collapsed)}
        >
          <Zap size={20} color="#fff" fill="#fff" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              style={{
                fontSize: 22, fontWeight: 800, fontFamily: 'Outfit, sans-serif',
                background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                whiteSpace: 'nowrap',
              }}
            >
              CastoGram
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
          const active = activeTab === id;
          const badge = id === 'notifications' ? notifCount : id === 'messages' ? dmCount : 0;
          return (
            <motion.button
              key={id}
              onClick={() => go(id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '11px 14px', borderRadius: 14, border: 'none',
                background: active ? 'rgba(168,85,247,0.2)' : 'transparent',
                cursor: 'pointer', color: active ? '#a855f7' : 'rgba(255,255,255,0.6)',
                transition: 'all 0.2s', position: 'relative',
                fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: active ? 600 : 400,
                width: '100%', textAlign: 'left',
                borderLeft: active ? '2px solid #a855f7' : '2px solid transparent',
              }}
            >
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <Icon size={22} />
                {badge > 0 && (
                  <span style={{
                    position: 'absolute', top: -6, right: -6,
                    background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                    borderRadius: 99, minWidth: 16, height: 16,
                    fontSize: 9, fontWeight: 700, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '0 4px',
                  }}>{badge}</span>
                )}
              </div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}

        {/* Create Post */}
        <motion.button
          onClick={() => go('create')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '11px 14px', borderRadius: 14, border: 'none',
            background: 'linear-gradient(135deg,rgba(168,85,247,0.3),rgba(236,72,153,0.2))',
            cursor: 'pointer', color: '#fff',
            transition: 'all 0.2s', marginTop: 8,
            fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600,
            width: '100%', textAlign: 'left',
            borderLeft: '2px solid rgba(168,85,247,0.5)',
          }}
        >
          <Plus size={22} style={{ flexShrink: 0 }} />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Create
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>

      {/* Bottom: Profile + Settings */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <motion.button
          onClick={() => go('settings')}
          whileHover={{ x: 4 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '10px 14px', borderRadius: 14, border: 'none',
            background: 'transparent', cursor: 'pointer',
            color: 'rgba(255,255,255,0.5)', fontSize: 14,
            fontFamily: 'Inter, sans-serif', width: '100%', textAlign: 'left',
          }}
        >
          <Settings size={20} style={{ flexShrink: 0 }} />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <motion.button
          onClick={() => go('profile')}
          whileHover={{ x: 4 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 14, border: 'none',
            background: activeTab === 'profile' ? 'rgba(168,85,247,0.15)' : 'transparent',
            cursor: 'pointer', width: '100%', textAlign: 'left',
          }}
        >
          <img src={currentUser.avatar} alt="me" style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, border: '2px solid rgba(168,85,247,0.5)' }} />
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#fff', margin: 0, lineHeight: 1.2 }}>{currentUser.displayName}</p>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', margin: 0 }}>@{currentUser.username}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.aside>
  );
}
