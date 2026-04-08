import { motion } from 'framer-motion';
import {
  User, Bell, Shield, Eye, Moon, Sun, Download, HelpCircle,
  LogOut, ChevronRight, Palette, Globe, CreditCard,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import toast from 'react-hot-toast';

const SECTIONS = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Edit Profile', desc: 'Update your info and photo' },
      { icon: CreditCard, label: 'Subscription & Plans', desc: 'Manage your CastoGram plan' },
      { icon: Globe, label: 'Linked Accounts', desc: 'Google, Apple, Twitter' },
    ],
  },
  {
    title: 'Privacy & Security',
    items: [
      { icon: Eye, label: 'Account Privacy', desc: 'Public or private account' },
      { icon: Shield, label: 'Two-Factor Auth', desc: 'Secure your account' },
      { icon: Shield, label: 'Blocked Accounts', desc: 'Manage blocked users' },
    ],
  },
  {
    title: 'Content',
    items: [
      { icon: Palette, label: 'Content Preferences', desc: 'What you see on your feed' },
      { icon: Bell, label: 'Notifications', desc: 'Customize push notifications' },
      { icon: Globe, label: 'Language', desc: 'App display language' },
    ],
  },
  {
    title: 'Data & Legal',
    items: [
      { icon: Download, label: 'Download Your Data', desc: 'Export all your data (GDPR)' },
      { icon: HelpCircle, label: 'Help & Support', desc: 'FAQs and contact us' },
      { icon: HelpCircle, label: 'Privacy Policy', desc: 'How we use your data' },
    ],
  },
];

export default function SettingsScreen() {
  const { theme, toggleTheme, currentUser } = useAppStore();

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 32 }}>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(8,8,24,0.9)', backdropFilter: 'blur(20px)',
        padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif' }}>Settings</h1>
      </div>

      <div style={{ padding: '16px' }}>
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{ padding: '20px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }}
          onClick={() => toast('Editing profile...')}
        >
          <div style={{ position: 'relative' }}>
            <img src={currentUser.avatar} alt="" style={{ width: 60, height: 60, borderRadius: '50%', border: '3px solid rgba(168,85,247,0.4)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>{currentUser.displayName}</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>@{currentUser.username}</p>
            <span style={{ fontSize: 11, color: '#a855f7' }}>View and edit profile →</span>
          </div>
        </motion.div>

        {/* Theme toggle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass-card"
          style={{ padding: '16px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {theme === 'dark' ? <Moon size={20} color="#a855f7" /> : <Sun size={20} color="#f59e0b" />}
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Appearance</p>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{theme === 'dark' ? 'Dark Glassmorphism' : 'Light Mode'}</p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            style={{
              width: 50, height: 28, borderRadius: 14,
              background: theme === 'dark' ? 'linear-gradient(135deg,#a855f7,#ec4899)' : 'rgba(255,255,255,0.2)',
              border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.3s',
            }}
          >
            <motion.div
              animate={{ x: theme === 'dark' ? 24 : 2 }}
              style={{ width: 22, height: 22, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3 }}
            />
          </motion.button>
        </motion.div>

        {/* Settings Sections */}
        {SECTIONS.map((section, si) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + si * 0.06 }}
            style={{ marginBottom: 20 }}
          >
            <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10, paddingLeft: 8 }}>
              {section.title}
            </p>
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
              {section.items.map((item, ii) => (
                <motion.button
                  key={item.label}
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => toast(`${item.label} opened`)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 18px', border: 'none', background: 'transparent', cursor: 'pointer',
                    borderBottom: ii < section.items.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(168,85,247,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={18} color="#a855f7" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 500, color: '#fff', marginBottom: 1 }}>{item.label}</p>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{item.desc}</p>
                  </div>
                  <ChevronRight size={16} color="rgba(255,255,255,0.25)" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Sign Out */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => toast('Signing out...')}
          style={{
            width: '100%', padding: '14px', borderRadius: 16,
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
            color: '#ef4444', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          <LogOut size={18} />
          Sign Out
        </motion.button>
      </div>
    </div>
  );
}
