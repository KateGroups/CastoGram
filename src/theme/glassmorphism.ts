/**
 * CastoGram Design System – Glassmorphism Theme Tokens
 * Centralised design tokens for consistent styling across the app.
 * Use these in component styles to ensure design consistency.
 */

// ─── Brand Colors ─────────────────────────────────────────────────────────────
export const colors = {
  purple:  '#a855f7',
  pink:    '#ec4899',
  blue:    '#3b82f6',
  cyan:    '#06b6d4',
  orange:  '#f97316',
  gold:    '#f59e0b',
  green:   '#22c55e',
  red:     '#ef4444',

  // Backgrounds
  bgPrimary:   '#080818',
  bgSecondary: '#0f0f23',
  bgCard:      'rgba(255, 255, 255, 0.04)',

  // Text
  textPrimary:   '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.70)',
  textMuted:     'rgba(255, 255, 255, 0.40)',
  textAccent:    '#a855f7',
} as const;

// ─── Gradients ────────────────────────────────────────────────────────────────
export const gradients = {
  brand:     'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #f97316 100%)',
  brandHoriz:'linear-gradient(90deg,  #a855f7 0%, #ec4899 100%)',
  cool:      'linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)',
  warm:      'linear-gradient(135deg, #ec4899 0%, #f97316 100%)',
  dark:      'linear-gradient(135deg, #0f0f23 0%, #1a0a2e 50%, #0f1a2e 100%)',
  gold:      'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  neon:      'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #a855f7 100%)',
  subtle:    'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(236,72,153,0.10))',
} as const;

// ─── Glass Styles ─────────────────────────────────────────────────────────────
export const glass = {
  bg:           'rgba(255, 255, 255, 0.05)',
  bgHover:      'rgba(255, 255, 255, 0.09)',
  bgStrong:     'rgba(255, 255, 255, 0.12)',
  bgDark:       'rgba(8, 8, 24, 0.90)',
  border:       'rgba(255, 255, 255, 0.12)',
  borderBright: 'rgba(255, 255, 255, 0.25)',
  borderAccent: 'rgba(168, 85, 247, 0.40)',
  shadow:       '0 8px 32px rgba(0, 0, 0, 0.40)',
  shadowLg:     '0 16px 64px rgba(0, 0, 0, 0.60)',
  shadowGlow:   '0 0 40px rgba(168, 85, 247, 0.30)',
  blur:         'blur(20px)',
  blurLg:       'blur(40px)',
} as const;

// ─── Spacing ──────────────────────────────────────────────────────────────────
export const spacing = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  '2xl': 48,
  '3xl': 64,
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────
export const radius = {
  sm:   8,
  md:   14,
  lg:   20,
  xl:   28,
  full: 9999,
} as const;

// ─── Typography ───────────────────────────────────────────────────────────────
export const typography = {
  fontPrimary: "'Inter', -apple-system, sans-serif",
  fontDisplay: "'Outfit', 'Inter', sans-serif",

  // Font sizes (px)
  size: {
    xs:  11,
    sm:  12,
    base:14,
    md:  16,
    lg:  18,
    xl:  22,
    '2xl': 28,
    '3xl': 36,
    '4xl': 48,
    '5xl': 64,
  },

  // Font weights
  weight: {
    light:     300,
    regular:   400,
    medium:    500,
    semibold:  600,
    bold:      700,
    extrabold: 800,
    black:     900,
  },
} as const;

// ─── Shadows ──────────────────────────────────────────────────────────────────
export const shadows = {
  card:    '0 4px 24px rgba(0, 0, 0, 0.30)',
  cardHov: '0 8px 40px rgba(0, 0, 0, 0.50)',
  glow:    '0 0 30px rgba(168, 85, 247, 0.40)',
  glowPink:'0 0 30px rgba(236, 72, 153, 0.40)',
  btn:     '0 4px 20px rgba(168, 85, 247, 0.40)',
  btnHov:  '0 6px 28px rgba(168, 85, 247, 0.60)',
  inner:   'inset 0 1px 0 rgba(255,255,255,0.08)',
} as const;

// ─── Animation Timing ─────────────────────────────────────────────────────────
export const easing = {
  default: [0.4, 0, 0.2, 1]    as [number,number,number,number],
  spring:  [0.175, 0.885, 0.32, 1.275] as [number,number,number,number],
  bounce:  [0.34, 1.56, 0.64, 1]       as [number,number,number,number],
  ease:    [0.25, 0.46, 0.45, 0.94]    as [number,number,number,number],
} as const;

// ─── Z-Index ──────────────────────────────────────────────────────────────────
export const zIndex = {
  base:      0,
  raised:    10,
  sticky:    50,
  sidebar:   100,
  navbar:    200,
  overlay:   500,
  modal:     600,
  toast:     700,
  splash:    1000,
} as const;

// ─── Breakpoints ──────────────────────────────────────────────────────────────
export const breakpoints = {
  sm:   640,
  md:   768,
  lg:   1024,
  xl:   1280,
  '2xl':1536,
} as const;

// ─── Compound Helpers ─────────────────────────────────────────────────────────
/** Returns the base glass card style object for inline styles */
export const glassCardStyle = {
  background: glass.bg,
  backdropFilter: glass.blur,
  WebkitBackdropFilter: glass.blur,
  border: `1px solid ${glass.border}`,
  borderRadius: radius.lg,
  boxShadow: glass.shadow,
} as const;

/** Returns a bright glass style (for active / prominent cards) */
export const glassBrightStyle = {
  background: glass.bgStrong,
  backdropFilter: glass.blurLg,
  WebkitBackdropFilter: glass.blurLg,
  border: `1px solid ${glass.borderBright}`,
  boxShadow: glass.shadowLg,
} as const;

/** Returns gradient text CSS-in-JS style */
export const gradientTextStyle = (gradient: string = gradients.brand) => ({
  background: gradient,
  WebkitBackgroundClip: 'text' as const,
  WebkitTextFillColor: 'transparent' as const,
  backgroundClip: 'text' as const,
});

// ─── Theme Object (full export) ───────────────────────────────────────────────
export const theme = {
  colors,
  gradients,
  glass,
  spacing,
  radius,
  typography,
  shadows,
  easing,
  zIndex,
  breakpoints,
} as const;

export type Theme = typeof theme;
export default theme;
