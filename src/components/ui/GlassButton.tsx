import { forwardRef, type ReactNode, type CSSProperties } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { gradients, glass, radius, shadows, easing } from '../../theme/glassmorphism';

// ─── Types ────────────────────────────────────────────────────────────────────
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'glass' | 'outline' | 'danger' | 'success';
type ButtonSize    = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface GlassButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children?:  ReactNode;
  variant?:   ButtonVariant;
  size?:      ButtonSize;
  fullWidth?: boolean;
  loading?:   boolean;
  disabled?:  boolean;
  iconLeft?:  ReactNode;
  iconRight?: ReactNode;
  pill?:      boolean;
  glow?:      boolean;
  style?:     CSSProperties;
  className?: string;
}

// ─── Variant Definitions ──────────────────────────────────────────────────────
const variantBase: Record<ButtonVariant, CSSProperties> = {
  primary: {
    background: gradients.brand,
    color: '#fff',
    border: 'none',
    boxShadow: shadows.btn,
  },
  secondary: {
    background: gradients.cool,
    color: '#fff',
    border: 'none',
    boxShadow: '0 4px 20px rgba(59,130,246,0.35)',
  },
  ghost: {
    background: 'transparent',
    color: 'rgba(255,255,255,0.75)',
    border: 'none',
  },
  glass: {
    background: glass.bg,
    backdropFilter: glass.blur,
    WebkitBackdropFilter: glass.blur,
    border: `1px solid ${glass.border}`,
    color: '#fff',
  },
  outline: {
    background: 'transparent',
    border: `1.5px solid ${glass.borderBright}`,
    color: '#fff',
  },
  danger: {
    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
    color: '#fff',
    border: 'none',
    boxShadow: '0 4px 20px rgba(239,68,68,0.35)',
  },
  success: {
    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
    color: '#fff',
    border: 'none',
    boxShadow: '0 4px 20px rgba(34,197,94,0.35)',
  },
};

const variantHover: Record<ButtonVariant, CSSProperties> = {
  primary:   { boxShadow: shadows.btnHov, filter: 'brightness(1.08)' },
  secondary: { boxShadow: '0 6px 28px rgba(59,130,246,0.5)', filter: 'brightness(1.08)' },
  ghost:     { background: glass.bg, color: '#fff' },
  glass:     { background: glass.bgHover, borderColor: glass.borderBright },
  outline:   { background: glass.bg, borderColor: '#a855f7' },
  danger:    { boxShadow: '0 6px 28px rgba(239,68,68,0.5)', filter: 'brightness(1.08)' },
  success:   { boxShadow: '0 6px 28px rgba(34,197,94,0.5)', filter: 'brightness(1.08)' },
};

const sizeMap: Record<ButtonSize, CSSProperties> = {
  xs: { padding: '5px 12px',  fontSize: 11, gap: 5,  minHeight: 28 },
  sm: { padding: '7px 14px',  fontSize: 12, gap: 6,  minHeight: 34 },
  md: { padding: '10px 20px', fontSize: 14, gap: 8,  minHeight: 42 },
  lg: { padding: '13px 28px', fontSize: 15, gap: 9,  minHeight: 50 },
  xl: { padding: '16px 36px', fontSize: 17, gap: 10, minHeight: 58 },
};

// ─── Component ────────────────────────────────────────────────────────────────
const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  (
    {
      children,
      variant   = 'primary',
      size      = 'md',
      fullWidth = false,
      loading   = false,
      disabled  = false,
      iconLeft,
      iconRight,
      pill      = true,
      glow      = false,
      style     = {},
      className = '',
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    const baseStyle: CSSProperties = {
      display:        'inline-flex',
      alignItems:     'center',
      justifyContent: 'center',
      fontFamily:     "'Inter', sans-serif",
      fontWeight:     600,
      cursor:         isDisabled ? 'not-allowed' : 'pointer',
      userSelect:     'none',
      whiteSpace:     'nowrap',
      textDecoration: 'none',
      transition:     'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      borderRadius:   pill ? radius.full : radius.md,
      width:          fullWidth ? '100%' : undefined,
      opacity:        isDisabled ? 0.5 : 1,
      outline:        'none',
      position:       'relative',
      overflow:       'hidden',
      ...(glow && { boxShadow: shadows.glow }),
      ...variantBase[variant],
      ...sizeMap[size],
      ...style,
    };

    return (
      <motion.button
        ref={ref}
        style={baseStyle}
        className={className}
        disabled={isDisabled}
        whileHover={!isDisabled ? variantHover[variant] as any : undefined}
        whileTap={!isDisabled ? { scale: 0.96 } : undefined}
        transition={{ duration: 0.2, ease: easing.default }}
        {...rest}
      >
        {/* Ripple shimmer on primary */}
        {variant === 'primary' && (
          <span
            style={{
              position:   'absolute',
              inset:       0,
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
              transform:  'skewX(-20deg) translateX(-200%)',
              animation:  'btnShimmer 3s infinite',
              pointerEvents: 'none',
            }}
          />
        )}

        {loading ? (
          <Loader2 size={parseInt(String(sizeMap[size].fontSize ?? 14)) + 2} style={{ animation: 'spin 0.9s linear infinite' }} />
        ) : (
          <>
            {iconLeft}
            {children}
            {iconRight}
          </>
        )}
      </motion.button>
    );
  }
);

GlassButton.displayName = 'GlassButton';
export default GlassButton;
