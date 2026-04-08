import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Star, Rocket, Crown, Clock } from 'lucide-react';
import { PLAN_FEATURES } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import toast from 'react-hot-toast';

const PLAN_ICONS = { free: Clock, creator: Star, pro: Rocket, studio: Crown };
const PLAN_ORDER = ['free', 'creator', 'pro', 'studio'] as const;

export default function PlansScreen() {
  const { currentUser, planDaysLeft } = useAppStore();
  const [selectedPlan, setSelected] = useState<string>(currentUser.plan || 'free');
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div style={{ minHeight: '100vh', padding: '0 0 40px' }}>
      {/* Header */}
      <div style={{
        padding: '40px 20px 20px', textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(168,85,247,0.1) 0%, transparent 100%)',
      }}>
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ marginBottom: 12, display: 'inline-block' }}
        >
          <div style={{
            width: 64, height: 64, borderRadius: 20, margin: '0 auto',
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(168,85,247,0.4)',
          }}>
            <Zap size={32} color="#fff" fill="#fff" />
          </div>
        </motion.div>
        <h1 style={{
          fontSize: 30, fontWeight: 900, color: '#fff', marginBottom: 8, fontFamily: 'Outfit, sans-serif',
          background: 'linear-gradient(135deg,#a855f7,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Choose Your Plan</h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', maxWidth: 400, margin: '0 auto 16px' }}>
          All features free for 6 months. Upgrade anytime to unlock more power.
        </p>

        {/* Free period banner */}
        {currentUser.plan === 'free' && planDaysLeft > 0 && (
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.4)',
              borderRadius: 99, padding: '8px 20px', marginBottom: 20,
            }}
          >
            <Clock size={14} color="#f59e0b" />
            <span style={{ fontSize: 13, color: '#f59e0b', fontWeight: 600 }}>
              {planDaysLeft} days of free premium remaining!
            </span>
          </motion.div>
        )}

        {/* Billing toggle */}
        <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 99, padding: 4, gap: 4 }}>
          {(['monthly', 'yearly'] as const).map(b => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              style={{
                padding: '7px 18px', borderRadius: 99, border: 'none', cursor: 'pointer',
                background: billing === b ? 'linear-gradient(135deg,#a855f7,#ec4899)' : 'transparent',
                color: billing === b ? '#fff' : 'rgba(255,255,255,0.5)',
                fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
              }}
            >
              {b === 'yearly' ? '📅 Yearly (Save 20%)' : '📆 Monthly'}
            </button>
          ))}
        </div>
      </div>

      {/* Plans Grid */}
      <div style={{ padding: '0 16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {PLAN_ORDER.map((planKey, i) => {
          const plan = PLAN_FEATURES[planKey];
          const Icon = PLAN_ICONS[planKey];
          const isCurrent = planKey === currentUser.plan;
          const isSelected = planKey === selectedPlan;
          const isPop = planKey === 'pro';
          const priceNum = billing === 'yearly' && planKey !== 'free'
            ? parseFloat(plan.price.replace('$', '').replace('/mo', '')) * 0.8
            : parseFloat(plan.price.replace('$', '').replace('/mo', ''));

          return (
            <motion.div
              key={planKey}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ translateY: -4 }}
              onClick={() => setSelected(planKey)}
              className={isPop ? 'plan-card featured' : 'plan-card'}
              style={{ cursor: 'pointer', outline: isSelected ? `2px solid ${plan.color}` : 'none', outlineOffset: 2 }}
            >
              {isPop && (
                <div style={{
                  position: 'absolute', top: -1, right: 20,
                  background: 'linear-gradient(135deg,#a855f7,#ec4899)',
                  borderRadius: '0 0 12px 12px', padding: '4px 12px',
                  fontSize: 11, fontWeight: 700, color: '#fff',
                }}>MOST POPULAR</div>
              )}

              <div style={{
                width: 44, height: 44, borderRadius: 14, marginBottom: 14,
                background: `${plan.color}22`, border: `1px solid ${plan.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={22} color={plan.color} />
              </div>

              <p style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 4, fontFamily: 'Outfit, sans-serif' }}>{plan.label}</p>
              <div style={{ marginBottom: 16 }}>
                {planKey === 'free' ? (
                  <span style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>Free</span>
                ) : (
                  <>
                    <span style={{ fontSize: 28, fontWeight: 900, color: '#fff' }}>
                      ${billing === 'yearly' ? priceNum.toFixed(2) : priceNum}
                    </span>
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>/mo</span>
                    {billing === 'yearly' && <span style={{ fontSize: 11, color: '#22c55e', marginLeft: 8, fontWeight: 600 }}>Save 20%</span>}
                  </>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Check size={14} color={plan.color} strokeWidth={3} />
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>{f}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={e => { e.stopPropagation(); toast(isCurrent ? 'This is your current plan!' : `Upgrading to ${plan.label}!`); }}
                style={{
                  width: '100%', padding: '11px', border: 'none', borderRadius: 12, cursor: 'pointer',
                  background: isCurrent ? 'rgba(255,255,255,0.08)' : `linear-gradient(135deg,${plan.color},${plan.color}99)`,
                  color: '#fff', fontSize: 14, fontWeight: 700, transition: 'all 0.2s',
                  boxShadow: isCurrent ? 'none' : `0 4px 20px ${plan.color}44`,
                }}
              >{isCurrent ? '✓ Current Plan' : planKey === 'free' ? 'Downgrade' : `Upgrade to ${plan.label}`}</button>
            </motion.div>
          );
        })}
      </div>

      {/* Feature comparison note */}
      <div style={{ textAlign: 'center', padding: '24px 20px 0', color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
        All plans include unlimited posts, reels, and messaging. Cancel anytime.
      </div>
    </div>
  );
}
