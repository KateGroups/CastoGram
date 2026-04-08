import { forwardRef, type CSSProperties, type ReactNode, type MouseEvent } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { glass, radius, shadows, easing } from '../../theme/glassmorphism';

// ─── Types ────────────────────────────────────────────────────────────────────
type GlassCardVariant = 'default' | 'bright' | 'dark' | 'accent' | 'flat';
type GlassCardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';
type GlassCardRadius   = 'sm' | 'md' | 'lg' | 'xl';

export interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children?: ReactNode;
  variant?:  GlassCardVariant;
  padding?:  GlassCardPadding;
  rounded?:  GlassCardRadius;
  hover?:    boolean;
  glow?:     boolean;
  active?:   boolean;
  onClick?:  (e: MouseEvent<HTMLDivElement>) => void;
  className?: string;
  style?:    CSSProperties;
}

// ─── Variant Styles ───────────────────────────────────────────────────────────
const variantStyles: Record<GlassCardVariant, CSSProperties> = {
  default: {
    background:       glass.bg,
    backdropFilter:   glass.blur,
    WebkitBackdropFilter: glass.blur,
    border:           `1px solid ${glass.border}`,
    boxShadow:        glass.shadow,
  },
  bright: {
    background:       glass.bgStrong,
    backdropFilter:   glass.blurLg,
    WebkitBackdropFilter: glass.blurLg,
    border:           `1px solid ${glass.borderBright}`,
    boxShadow:        glass.shadowLg,
  },
  dark: {
    background:       glass.bgDark,
    backdropFilter:   glass.blurLg,
    WebkitBackdropFilter: glass.blurLg,
    border:           `1px solid ${glass.border}`,
    boxShadow:        glass.shadowLg,
  },
  accent: {
    background:       'rgba(168, 85, 247, 0.1)',
    backdropFilter:   glass.blur,
    WebkitBackdropFilter: glass.blur,
    border:           `1px solid ${glass.borderAccent}`,
    boxShadow:        `${glass.shadow}, 0 0 30px rgba(168, 85, 247, 0.15)`,
  },
  flat: {
    background:       'rgba(255,255,255,0.03)',
    backdropFilter:   'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    border:           `1px solid ${glass.border}`,
    boxShadow:        'none',
  },
};

const paddingMap: Record<GlassCardPadding, string> = {
  none: '0',
  sm:   '12px',
  md:   '16px',
  lg:   '24px',
  xl:   '32px',
};

const radiusMap: Record<GlassCardRadius, number> = {
  sm: radius.sm,
  md: radius.md,
  lg: radius.lg,
  xl: radius.xl,
};

// ─── Component ────────────────────────────────────────────────────────────────
const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      children,
      variant   = 'default',
      padding   = 'md',
      rounded   = 'lg',
      hover     = false,
      glow      = false,
      active    = false,
      onClick,
      className = '',
      style = {},
      ...rest
    },
    ref
  ) => {
    const baseStyle: CSSProperties = {
      ...variantStyles[variant],
      borderRadius:  radiusMap[rounded],
      padding:       paddingMap[padding],
      transition:    'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      position:      'relative',
      overflow:      'hidden',
      cursor:        onClick ? 'pointer' : undefined,
      ...(active && {
        border:     `1px solid rgba(168, 85, 247, 0.5)`,
        background: 'rgba(168, 85, 247, 0.12)',
      }),
      ...(glow && {
        boxShadow: `${variantStyles[variant].boxShadow ?? ''}, ${shadows.glow}`,
      }),
      ...style,
    };

    const hoverAnim = hover || !!onClick
      ? { y: -2, boxShadow: shadows.cardHov }
      : undefined;

    return (
      <motion.div
        ref={ref}
        style={baseStyle}
        className={className}
        whileHover={hoverAnim}
        whileTap={onClick ? { scale: 0.99 } : undefined}
        transition={{ duration: 0.25, ease: easing.default }}
        onClick={onClick}
        {...rest}
      >
        {/* Shine overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
            borderRadius: 'inherit',
            pointerEvents: 'none',
          }}
        />
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = 'GlassCard';
export default GlassCard;
