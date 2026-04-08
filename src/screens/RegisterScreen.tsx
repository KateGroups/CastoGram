import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Camera, Zap, AtSign } from 'lucide-react';
import toast from 'react-hot-toast';

interface Props { onRegister: () => void; onGoLogin: () => void; }

export default function RegisterScreen({ onRegister, onGoLogin }: Props) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', bio: '' });
  const [loading, setLoading] = useState(false);

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const next = async () => {
    if (step === 1) {
      if (!form.name || !form.email) { toast.error('Fill in all fields'); return; }
      setStep(2);
    } else if (step === 2) {
      if (!form.username || !form.password) { toast.error('Fill in all fields'); return; }
      setStep(3);
    } else {
      setLoading(true);
      await new Promise(r => setTimeout(r, 1200));
      setLoading(false);
      toast.success('Account created! Welcome to CastoGram 🎉');
      onRegister();
    }
  };

  const STEPS = ['Info', 'Account', 'Profile'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      {/* Blobs */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}>
        <motion.div animate={{ x: [0, -30, 0], y: [0, 20, 0] }} transition={{ duration: 9, repeat: Infinity }}
          style={{ position: 'absolute', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.18), transparent 70%)', top: '-5%', right: '-5%' }} />
        <motion.div animate={{ x: [0, 20, 0], y: [0, -30, 0] }} transition={{ duration: 11, repeat: Infinity }}
          style={{ position: 'absolute', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)', bottom: '5%', left: '-5%' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          width: '100%', maxWidth: 420, position: 'relative', zIndex: 1,
          background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,255,255,0.12)', borderRadius: 28,
          padding: '40px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 18, margin: '0 auto 12px',
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 24px rgba(168,85,247,0.4)',
          }}>
            <Zap size={28} color="#fff" fill="#fff" />
          </div>
          <h1 style={{
            fontSize: 24, fontWeight: 900, fontFamily: 'Outfit, sans-serif',
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 4,
          }}>Create Account</h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Join millions on CastoGram</p>
        </div>

        {/* Step Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 28 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                background: i + 1 <= step ? 'linear-gradient(135deg,#a855f7,#ec4899)' : 'rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: '#fff', transition: 'all 0.3s',
                boxShadow: i + 1 === step ? '0 2px 12px rgba(168,85,247,0.5)' : 'none',
              }}>{i + 1 < step ? '✓' : i + 1}</div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i + 1 < step ? 'linear-gradient(to right,#a855f7,#ec4899)' : 'rgba(255,255,255,0.1)', transition: 'background 0.3s' }} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} />
                <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Full Name" className="input" style={{ paddingLeft: 44 }} />
              </div>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} />
                <input value={form.email} onChange={e => update('email', e.target.value)} placeholder="Email address" type="email" className="input" style={{ paddingLeft: 44 }} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ position: 'relative' }}>
                <AtSign size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} />
                <input value={form.username} onChange={e => update('username', e.target.value.toLowerCase().replace(/\s/g, '_'))} placeholder="Username (e.g. cool_user)" className="input" style={{ paddingLeft: 44 }} />
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} />
                <input value={form.password} onChange={e => update('password', e.target.value)} placeholder="Create password (8+ chars)" type="password" className="input" style={{ paddingLeft: 44 }} />
              </div>
              {form.password && (
                <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', transition: 'all 0.3s', borderRadius: 2,
                    width: form.password.length > 10 ? '100%' : form.password.length > 6 ? '60%' : '30%',
                    background: form.password.length > 10 ? '#22c55e' : form.password.length > 6 ? '#f59e0b' : '#ef4444',
                  }} />
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
              <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => toast('Photo picker opened')}>
                <div style={{
                  width: 90, height: 90, borderRadius: '50%',
                  background: 'linear-gradient(135deg,rgba(168,85,247,0.2),rgba(236,72,153,0.2))',
                  border: '2px dashed rgba(168,85,247,0.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Camera size={30} color="rgba(168,85,247,0.7)" />
                </div>
                <div style={{
                  position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid #080818',
                }}>
                  <span style={{ fontSize: 14, color: '#fff' }}>+</span>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Tap to add profile photo</p>
              <textarea
                value={form.bio}
                onChange={e => update('bio', e.target.value)}
                placeholder="Write a bio (optional)..."
                className="input"
                rows={3}
                style={{ width: '100%', resize: 'none', borderRadius: 14 }}
              />
            </div>
          )}
        </motion.div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={next}
          disabled={loading}
          style={{
            width: '100%', padding: '14px', borderRadius: 14, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            color: '#fff', fontSize: 15, fontWeight: 700, marginTop: 24,
            boxShadow: '0 6px 24px rgba(168,85,247,0.35)',
          }}
        >
          {loading ? 'Creating account...' : step < 3 ? 'Continue →' : 'Create Account 🎉'}
        </motion.button>

        <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 20 }}>
          Already have an account?{' '}
          <button onClick={onGoLogin} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a855f7', fontWeight: 700, fontSize: 13 }}>Sign In</button>
        </p>
      </motion.div>
    </div>
  );
}
