import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

interface Props { onLogin: () => void; onGoRegister: () => void; }

export default function LoginScreen({ onLogin, onGoRegister }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { toast.error('Fill in all fields'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    toast.success('Welcome back to CastoGram! ✨');
    onLogin();
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }}>
      {/* Animated blobs */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}>
        <motion.div animate={{ x: [0, 30, 0], y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity }}
          style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.2), transparent 70%)', top: '-10%', left: '-10%' }} />
        <motion.div animate={{ x: [0, -20, 0], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity }}
          style={{ position: 'absolute', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.15), transparent 70%)', bottom: '10%', right: '-5%' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: '100%', maxWidth: 400, position: 'relative', zIndex: 1,
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 28, padding: '40px 36px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{
              width: 64, height: 64, borderRadius: 20, margin: '0 auto 14px',
              background: 'linear-gradient(135deg,#a855f7,#ec4899,#f97316)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(168,85,247,0.45)',
            }}
          >
            <Zap size={32} color="#fff" fill="#fff" />
          </motion.div>
          <h1 style={{
            fontSize: 28, fontWeight: 900, fontFamily: 'Outfit, sans-serif',
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: 4,
          }}>CastoGram</h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>Share your world in stunning style</p>
        </div>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
          <div style={{ position: 'relative' }}>
            <Mail size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" type="email" className="input" style={{ paddingLeft: 44 }} />
          </div>
          <div style={{ position: 'relative' }}>
            <Lock size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} />
            <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type={showPw ? 'text' : 'password'} className="input" style={{ paddingLeft: 44, paddingRight: 44 }} />
            <button onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', display: 'flex' }}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'right', marginBottom: 20 }}>
          <button onClick={() => toast('Reset link sent!')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a855f7', fontSize: 13 }}>Forgot password?</button>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: '100%', padding: '14px', borderRadius: 14, border: 'none', cursor: loading ? 'wait' : 'pointer',
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            color: '#fff', fontSize: 15, fontWeight: 700, marginBottom: 20,
            boxShadow: '0 6px 24px rgba(168,85,247,0.4)',
            opacity: loading ? 0.8 : 1,
          }}
        >
          {loading ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
              Signing in...
            </div>
          ) : 'Sign In'}
        </motion.button>

        <div className="divider" style={{ marginBottom: 20 }}>or continue with</div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
          {[
            { label: 'Google', icon: '🔵', color: '#4285f4' },
            { label: 'Apple', icon: '🍎', color: '#fff' },
          ].map(p => (
            <motion.button
              key={p.label}
              whileTap={{ scale: 0.95 }}
              onClick={() => { toast(`Signing in with ${p.label}...`); setTimeout(onLogin, 800); }}
              style={{
                flex: 1, padding: '12px', borderRadius: 12, cursor: 'pointer',
                background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
                color: '#fff', fontSize: 14, fontWeight: 600, display: 'flex',
                alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              <span>{p.icon}</span> {p.label}
            </motion.button>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
          Don't have an account?{' '}
          <button onClick={onGoRegister} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a855f7', fontWeight: 700, fontSize: 13 }}>Sign Up</button>
        </p>
      </motion.div>
    </div>
  );
}
