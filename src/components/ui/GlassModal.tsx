import { type ReactNode, useEffect, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { glass, radius, zIndex, easing } from '../../theme/glassmorphism';

// ─── Types ────────────────────────────────────────────────────────────────────
type ModalVariant = 'bottom-sheet' | 'center' | 'full';

export interface GlassModalProps {
  open:        boolean;
  onClose:     () => void;
  children:    ReactNode;
  title?:      string;
  variant?:    ModalVariant;
  maxWidth?:   number | string;
  showClose?:  boolean;
  closeOnOverlay?: boolean;
  style?:      CSSProperties;
  contentStyle?: CSSProperties;
}

// ─── Animations ───────────────────────────────────────────────────────────────
const animations: Record<ModalVariant, { initial: object; animate: object; exit: object }> = {
  'bottom-sheet': {
    initial: { y: '100%', opacity: 0 },
    animate: { y: 0,       opacity: 1 },
    exit:    { y: '100%', opacity: 0 },
  },
  center: {
    initial: { scale: 0.90, opacity: 0, y: 20 },
    animate: { scale: 1,    opacity: 1, y: 0  },
    exit:    { scale: 0.90, opacity: 0, y: 20 },
  },
  full: {
    initial: { y: '100%' },
    animate: { y: 0       },
    exit:    { y: '100%' },
  },
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function GlassModal({
  open,
  onClose,
  children,
  title,
  variant          = 'bottom-sheet',
  maxWidth         = 520,
  showClose        = true,
  closeOnOverlay   = true,
  style            = {},
  contentStyle     = {},
}: GlassModalProps) {
  // Lock body scroll while open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Keyboard ESC to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const overlayStyle: CSSProperties = {
    position:       'fixed',
    inset:          0,
    background:     'rgba(0, 0, 0, 0.72)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    zIndex:         zIndex.modal,
    display:        'flex',
    alignItems:     variant === 'bottom-sheet' ? 'flex-end' : 'center',
    justifyContent: 'center',
    padding:        variant === 'center' ? 16 : 0,
  };

  const panelBase: CSSProperties = {
    width:          '100%',
    maxWidth:       variant === 'full' ? '100%' : maxWidth,
    background:     'rgba(10, 10, 26, 0.96)',
    backdropFilter: glass.blurLg,
    WebkitBackdropFilter: glass.blurLg,
    border:         `1px solid ${glass.borderBright}`,
    borderRadius:
      variant === 'bottom-sheet'
        ? `${radius.xl}px ${radius.xl}px 0 0`
        : variant === 'full'
        ? 0
        : radius.xl,
    padding:        24,
    position:       'relative',
    maxHeight:      variant === 'full' ? '100dvh' : '90dvh',
    overflowY:      'auto',
    ...style,
  };

  const anim = animations[variant];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          style={overlayStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeOnOverlay ? onClose : undefined}
        >
          {/* Drag handle (bottom-sheet only) */}
          {variant === 'bottom-sheet' && (
            <div style={{
              position: 'absolute',
              top: 0, left: '50%', transform: 'translateX(-50%)',
              paddingTop: 10,
            }}>
              <div style={{
                width: 36, height: 4, borderRadius: 2,
                background: 'rgba(255,255,255,0.25)',
              }} />
            </div>
          )}

          <motion.div
            style={panelBase}
            initial={anim.initial as any}
            animate={anim.animate as any}
            exit={anim.exit as any}
            transition={{ duration: 0.3, ease: easing.spring }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Shine overlay */}
            <div style={{
              position:   'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.035) 0%, transparent 50%)',
              borderRadius: 'inherit', pointerEvents: 'none',
            }} />

            {/* Header */}
            {(title || showClose) && (
              <div style={{
                display: 'flex', alignItems: 'center',
                justifyContent: title ? 'space-between' : 'flex-end',
                marginBottom: title ? 20 : 0,
              }}>
                {title && (
                  <h3 style={{
                    fontSize: 17, fontWeight: 700,
                    color: '#fff', fontFamily: "'Inter', sans-serif",
                  }}>
                    {title}
                  </h3>
                )}
                {showClose && (
                  <button
                    onClick={onClose}
                    style={{
                      width: 32, height: 32, borderRadius: '50%',
                      border: 'none', background: 'rgba(255,255,255,0.08)',
                      cursor: 'pointer', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: 'rgba(255,255,255,0.7)', transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.14)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            )}

            {/* Content */}
            <div style={contentStyle}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
