import { type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { gradients, colors, easing } from '../../theme/glassmorphism';

// ─── Types ────────────────────────────────────────────────────────────────────
type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface AvatarProps {
  src?:        string;
  alt?:        string;
  size?:       AvatarSize;
  ring?:       boolean;     // gradient story ring
  ringColor?:  string;      // custom ring gradient
  ringSeen?:   boolean;     // grey ring if already seen
  online?:     boolean;     // green dot indicator
  onClick?:    () => void;
  style?:      CSSProperties;
  className?:  string;
  initials?:   string;      // fallback text
}

// ─── Size Map ─────────────────────────────────────────────────────────────────
const sizeMap: Record<AvatarSize, { img: number; ring: number; dot: number }> = {
  xs:  { img: 24, ring: 28,  dot: 7  },
  sm:  { img: 32, ring: 36,  dot: 9  },
  md:  { img: 42, ring: 47,  dot: 11 },
  lg:  { img: 56, ring: 62,  dot: 13 },
  xl:  { img: 72, ring: 79,  dot: 15 },
  '2xl':{ img: 96, ring: 104, dot: 18 },
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function Avatar({
  src,
  alt        = 'avatar',
  size       = 'md',
  ring       = false,
  ringColor,
  ringSeen   = false,
  online     = false,
  onClick,
  style      = {},
  className  = '',
  initials,
}: AvatarProps) {
  const sz = sizeMap[size];
  const resolvedRing = ringColor ?? (ringSeen ? 'rgba(255,255,255,0.25)' : gradients.brand);

  const wrapStyle: CSSProperties = {
    position:   'relative',
    display:    'inline-flex',
    flexShrink: 0,
    cursor:     onClick ? 'pointer' : undefined,
    ...style,
  };

  const ringStyle: CSSProperties = ring ? {
    width:         sz.ring,
    height:        sz.ring,
    borderRadius:  '50%',
    background:    resolvedRing,
    padding:       2,
    display:       'flex',
    alignItems:    'center',
    justifyContent:'center',
  } : {};

  const innerStyle: CSSProperties = ring ? {
    background:    colors.bgPrimary,
    borderRadius:  '50%',
    padding:       2,
    display:       'flex',
  } : {};

  const imgStyle: CSSProperties = {
    width:        sz.img,
    height:       sz.img,
    borderRadius: '50%',
    objectFit:    'cover',
    display:      'block',
    background:   'rgba(168,85,247,0.15)',
    flexShrink:   0,
  };

  const fallbackStyle: CSSProperties = {
    ...imgStyle,
    background:     gradients.brand,
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    color:          '#fff',
    fontSize:       sz.img * 0.35,
    fontWeight:     700,
    fontFamily:     "'Inter', sans-serif",
  };

  const dotStyle: CSSProperties = {
    position:      'absolute',
    bottom:        3,
    right:         3,
    width:         sz.dot,
    height:        sz.dot,
    borderRadius:  '50%',
    background:    '#22c55e',
    border:        `2px solid ${colors.bgPrimary}`,
    boxShadow:     '0 0 6px rgba(34,197,94,0.6)',
  };

  const imgEl = src ? (
    <img src={src} alt={alt} style={imgStyle} />
  ) : initials ? (
    <div style={fallbackStyle}>{initials.slice(0, 2).toUpperCase()}</div>
  ) : (
    <div style={fallbackStyle}>
      <User size={sz.img * 0.45} color="#fff" />
    </div>
  );

  return (
    <motion.div
      style={wrapStyle}
      className={className}
      onClick={onClick}
      whileHover={onClick ? { scale: 1.06 } : undefined}
      whileTap ={onClick ? { scale: 0.96 } : undefined}
      transition={{ duration: 0.2, ease: easing.spring }}
    >
      {ring ? (
        <div style={ringStyle}>
          <div style={innerStyle}>
            {imgEl}
          </div>
        </div>
      ) : (
        imgEl
      )}
      {online && <div style={dotStyle} />}
    </motion.div>
  );
}
