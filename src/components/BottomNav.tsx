import { motion } from 'framer-motion';
import { Home, Compass, Film, Plus, User } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const TABS = [
  { id: 'home', icon: Home },
  { id: 'explore', icon: Compass },
  { id: 'create', icon: Plus, special: true },
  { id: 'reels', icon: Film },
  { id: 'profile', icon: User },
];

export default function BottomNav({ onTabChange }: { onTabChange: (t: string) => void }) {
  const { activeTab, setActiveTab } = useAppStore();

  const go = (tab: string) => { setActiveTab(tab); onTabChange(tab); };

  return (
    <motion.nav
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: 64,
        background: 'rgba(8,8,24,0.92)',
        backdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-around',
        padding: '0 8px', zIndex: 200,
      }}
    >
      {TABS.map(({ id, icon: Icon, special }) => {
        const active = activeTab === id;
        return (
          <motion.button
            key={id}
            onClick={() => go(id)}
            whileTap={{ scale: 0.88 }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', flex: 1, height: '100%',
              border: 'none', background: 'transparent', cursor: 'pointer',
              color: active ? '#a855f7' : 'rgba(255,255,255,0.5)',
              position: 'relative',
            }}
          >
            {special ? (
              <div style={{
                width: 44, height: 44, borderRadius: 14,
                background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(168,85,247,0.5)',
              }}>
                <Icon size={22} color="#fff" />
              </div>
            ) : (
              <>
                <Icon size={24} strokeWidth={active ? 2.5 : 2} />
                {active && (
                  <motion.div
                    layoutId="navDot"
                    style={{
                      width: 4, height: 4, borderRadius: 2, marginTop: 3,
                      background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                    }}
                  />
                )}
              </>
            )}
          </motion.button>
        );
      })}
    </motion.nav>
  );
}
