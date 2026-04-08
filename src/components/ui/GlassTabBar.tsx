import { type ReactNode, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { glass, gradients, colors, easing } from '../../theme/glassmorphism';

// ─── Types ────────────────────────────────────────────────────────────────────
export interface TabItem {
  id:       string;
  label?:   string;
  icon?:    ReactNode;
  badge?:   number;
  special?: boolean;    // renders the gradient create button
}

export interface GlassTabBarProps {
  tabs:       TabItem[];
  activeTab:  string;
  onChange:   (id: string) => void;
  position?:  'bottom' | 'top';
  showLabels?: boolean;
  style?:     CSSProperties;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function GlassTabBar({
  tabs,
  activeTab,
  onChange,
  position   = 'bottom',
  showLabels = false,
  style      = {},
}: GlassTabBarProps) {
  const barStyle: CSSProperties = {
    position:       'fixed',
    left:           0,
    right:          0,
    [position]:     0,
    height:         64,
    background:     'rgba(8, 8, 24, 0.92)',
    backdropFilter: glass.blur,
    WebkitBackdropFilter: glass.blur,
    borderTop:      position === 'bottom' ? `1px solid ${glass.border}` : undefined,
    borderBottom:   position === 'top'    ? `1px solid ${glass.border}` : undefined,
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'space-around',
    padding:        '0 8px',
    zIndex:         200,
    ...style,
  };

  return (
    <motion.nav
      style={barStyle}
      initial={{ y: position === 'bottom' ? 80 : -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: easing.spring }}
    >
      {tabs.map(({ id, label, icon, badge, special }) => {
        const active = activeTab === id;

        if (special) {
          return (
            <motion.button
              key={id}
              onClick={() => onChange(id)}
              whileTap={{ scale: 0.88 }}
              style={{
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                flex:           1,
                height:         '100%',
                border:         'none',
                background:     'transparent',
                cursor:         'pointer',
              }}
            >
              <div style={{
                width:        44,
                height:       44,
                borderRadius: 14,
                background:   gradients.brand,
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
                boxShadow:    '0 4px 16px rgba(168,85,247,0.45)',
              }}>
                {icon}
              </div>
            </motion.button>
          );
        }

        return (
          <motion.button
            key={id}
            onClick={() => onChange(id)}
            whileTap={{ scale: 0.88 }}
            style={{
              display:        'flex',
              flexDirection:  'column',
              alignItems:     'center',
              justifyContent: 'center',
              flex:           1,
              height:         '100%',
              border:         'none',
              background:     'transparent',
              cursor:         'pointer',
              color:          active ? colors.purple : 'rgba(255,255,255,0.5)',
              position:       'relative',
              gap:            showLabels ? 3 : 0,
              transition:     'color 0.2s',
            }}
          >
            {/* Icon + badge */}
            <div style={{ position: 'relative' }}>
              {icon}
              <AnimatePresence>
                {(badge ?? 0) > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    style={{
                      position:  'absolute',
                      top:       -5,
                      right:     -6,
                      background: gradients.brand,
                      borderRadius: 99,
                      minWidth:  15,
                      height:    15,
                      fontSize:  9,
                      fontWeight:700,
                      color:     '#fff',
                      display:   'flex',
                      alignItems:'center',
                      justifyContent: 'center',
                      padding:   '0 3px',
                      border:    '1.5px solid rgba(8,8,24,0.9)',
                    }}
                  >
                    {(badge ?? 0) > 99 ? '99+' : badge}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Label */}
            {showLabels && label && (
              <span style={{
                fontSize:   9,
                fontFamily: "'Inter', sans-serif",
                fontWeight: active ? 600 : 400,
                lineHeight: 1,
              }}>
                {label}
              </span>
            )}

            {/* Active dot indicator */}
            <AnimatePresence>
              {active && !showLabels && (
                <motion.div
                  layoutId="tabDot"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  style={{
                    width:        4,
                    height:       4,
                    borderRadius: 2,
                    marginTop:    3,
                    background:   gradients.brand,
                  }}
                />
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </motion.nav>
  );
}
