import { type CSSProperties, type ElementType, type ReactNode } from 'react';
import { gradients, typography } from '../../theme/glassmorphism';

// ─── Types ────────────────────────────────────────────────────────────────────
type GradientPreset = 'brand' | 'cool' | 'warm' | 'gold' | 'neon';
type TextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label';

export interface GradientTextProps {
  children:   ReactNode;
  preset?:    GradientPreset;
  gradient?:  string;         // custom gradient string, overrides preset
  as?:        TextTag;
  size?:      number | string;
  weight?:    number;
  font?:      'primary' | 'display';
  className?: string;
  style?:     CSSProperties;
  animate?:   boolean;        // animated gradient sweep
}

// ─── Gradient Map ─────────────────────────────────────────────────────────────
const presetMap: Record<GradientPreset, string> = {
  brand: gradients.brand,
  cool:  gradients.cool,
  warm:  gradients.warm,
  gold:  gradients.gold,
  neon:  gradients.neon,
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function GradientText({
  children,
  preset    = 'brand',
  gradient,
  as        = 'span',
  size,
  weight    = typography.weight.bold,
  font      = 'primary',
  className = '',
  style     = {},
  animate   = false,
}: GradientTextProps) {
  const Tag = as as ElementType;
  const resolvedGradient = gradient ?? presetMap[preset];

  const gradStyle: CSSProperties = {
    background:               animate
      ? `${resolvedGradient}, linear-gradient(90deg, #a855f7, #ec4899, #f97316, #a855f7)`
      : resolvedGradient,
    backgroundSize:           animate ? '200% auto' : undefined,
    WebkitBackgroundClip:     'text',
    WebkitTextFillColor:      'transparent',
    backgroundClip:           'text',
    display:                  'inline-block',
    fontFamily:               font === 'display'
      ? typography.fontDisplay
      : typography.fontPrimary,
    fontWeight:               weight,
    fontSize:                 size,
    animation:                animate ? 'gradientSweep 4s linear infinite' : undefined,
    ...style,
  };

  return (
    <Tag className={className} style={gradStyle}>
      {children}
    </Tag>
  );
}
