import { motion } from 'framer-motion';
import { Heart, UserPlus, MessageCircle, AtSign, Tag } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import toast from 'react-hot-toast';

const ICON_MAP = {
  like: { icon: Heart, color: '#ec4899', bg: 'rgba(236,72,153,0.15)' },
  follow: { icon: UserPlus, color: '#a855f7', bg: 'rgba(168,85,247,0.15)' },
  comment: { icon: MessageCircle, color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
  mention: { icon: AtSign, color: '#06b6d4', bg: 'rgba(6,182,212,0.15)' },
  tag: { icon: Tag, color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
};

export default function NotificationsScreen() {
  const { clearNotifs } = useAppStore();

  return (
    <div style={{ minHeight: '100vh' }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(8,8,24,0.9)', backdropFilter: 'blur(20px)',
        padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif' }}>Notifications</h1>
        <button onClick={() => { clearNotifs(); toast('All notifications cleared'); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a855f7', fontSize: 13, fontWeight: 600 }}>
          Mark all read
        </button>
      </div>

      <div style={{ padding: '16px' }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Recent</p>
        {MOCK_NOTIFICATIONS.map((notif, i) => {
          const { icon: NIcon, color, bg } = ICON_MAP[notif.type];
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px', borderRadius: 16, cursor: 'pointer',
                background: !notif.read ? 'rgba(168,85,247,0.06)' : 'transparent',
                marginBottom: 4, transition: 'background 0.2s',
                borderLeft: !notif.read ? '2px solid rgba(168,85,247,0.4)' : '2px solid transparent',
              }}
            >
              {/* Avatar + type icon */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <img src={notif.user.avatar} alt="" style={{ width: 46, height: 46, borderRadius: '50%' }} />
                <div style={{
                  position: 'absolute', bottom: -2, right: -2,
                  width: 20, height: 20, borderRadius: '50%',
                  background: bg, border: '2px solid #080818',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <NIcon size={10} color={color} />
                </div>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, color: '#fff', lineHeight: 1.4 }}>
                  <span style={{ fontWeight: 700 }}>{notif.user.username}</span>{' '}
                  <span style={{ color: 'rgba(255,255,255,0.75)' }}>{notif.text}</span>
                </p>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{notif.timestamp}</p>
                {notif.type === 'follow' && (
                  <button
                    onClick={() => toast(`Following back @${notif.user.username}!`)}
                    style={{
                      marginTop: 6, background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                      border: 'none', borderRadius: 99, padding: '5px 14px',
                      color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                    }}
                  >Follow back</button>
                )}
              </div>

              {notif.postThumb && (
                <img src={notif.postThumb} alt="" style={{ width: 46, height: 46, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
              )}
              {!notif.read && (
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#a855f7', flexShrink: 0 }} />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
