import {
  forwardRef,
  useState,
  type ReactNode,
  type CSSProperties,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { glass, radius, colors } from '../../theme/glassmorphism';

// ─── Types ────────────────────────────────────────────────────────────────────
type InputSize  = 'sm' | 'md' | 'lg';
type InputState = 'default' | 'error' | 'success';

interface BaseProps {
  label?:     string;
  hint?:      string;
  error?:     string;
  state?:     InputState;
  size?:      InputSize;
  iconLeft?:  ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  style?:     CSSProperties;
  multiline?: false;
}

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  multiline: true;
  rows?: number;
  label?:     string;
  hint?:      string;
  error?:     string;
  state?:     InputState;
  size?:      InputSize;
  iconLeft?:  ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  style?:     CSSProperties;
}

export type GlassInputProps =
  | (BaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>)
  | TextareaProps;

// ─── Sizes ────────────────────────────────────────────────────────────────────
const sizeMap: Record<InputSize, { padding: string; fontSize: number; height: string }> = {
  sm: { padding: '8px 12px',  fontSize: 12, height: '36px' },
  md: { padding: '11px 16px', fontSize: 14, height: '44px' },
  lg: { padding: '13px 18px', fontSize: 15, height: '52px' },
};

// ─── State Colors ─────────────────────────────────────────────────────────────
const stateBorder: Record<InputState, string> = {
  default: glass.border,
  error:   'rgba(239, 68, 68, 0.6)',
  success: 'rgba(34, 197, 94, 0.6)',
};

const stateFocusShadow: Record<InputState, string> = {
  default: '0 0 0 3px rgba(168, 85, 247, 0.18)',
  error:   '0 0 0 3px rgba(239, 68, 68, 0.18)',
  success: '0 0 0 3px rgba(34, 197, 94, 0.18)',
};

const stateFocusBg: Record<InputState, string> = {
  default: 'rgba(168, 85, 247, 0.07)',
  error:   'rgba(239, 68, 68, 0.07)',
  success: 'rgba(34, 197, 94, 0.07)',
};

// ─── Component ────────────────────────────────────────────────────────────────
const GlassInput = forwardRef<HTMLInputElement | HTMLTextAreaElement, GlassInputProps>(
  (props, ref) => {
    const {
      label,
      hint,
      error,
      state    = error ? 'error' : 'default',
      size     = 'md',
      iconLeft,
      iconRight,
      fullWidth = true,
      className = '',
      style     = {},
      multiline,
      ...rest
    } = props;

    const [focused,   setFocused]   = useState(false);
    const [showPass,  setShowPass]  = useState(false);

    const isPassword = (rest as InputHTMLAttributes<HTMLInputElement>).type === 'password';
    const inputType  = isPassword && showPass ? 'text' : (rest as InputHTMLAttributes<HTMLInputElement>).type;

    const sz  = sizeMap[size];
    const resolvedState = error ? 'error' : state;

    const wrapperStyle: CSSProperties = {
      display:  'flex',
      flexDirection: 'column',
      gap: 6,
      width: fullWidth ? '100%' : undefined,
      ...style,
    };

    const fieldStyle: CSSProperties = {
      position:       'relative',
      display:        'flex',
      alignItems:     'center',
      background:     focused ? stateFocusBg[resolvedState] : 'rgba(255,255,255,0.05)',
      backdropFilter: glass.blur,
      WebkitBackdropFilter: glass.blur,
      border:         `1px solid ${focused ? (resolvedState === 'default' ? colors.purple : stateBorder[resolvedState]) : stateBorder[resolvedState]}`,
      borderRadius:   radius.md,
      boxShadow:      focused ? stateFocusShadow[resolvedState] : 'none',
      transition:     'all 0.22s cubic-bezier(0.4,0,0.2,1)',
      overflow:       'hidden',
    };

    const inputStyle: CSSProperties = {
      flex:           1,
      background:     'transparent',
      border:         'none',
      outline:        'none',
      color:          colors.textPrimary,
      fontFamily:     "'Inter', sans-serif",
      fontSize:       sz.fontSize,
      padding:        sz.padding,
      paddingLeft:    iconLeft  ? 40 : sz.padding.split(' ')[1],
      paddingRight:   (iconRight || isPassword) ? 42 : sz.padding.split(' ')[1],
      width:          '100%',
      resize:         multiline ? 'vertical' : 'none',
      ...(multiline ? {} : { height: sz.height }),
    };

    const iconStyle = (side: 'left' | 'right'): CSSProperties => ({
      position:  'absolute',
      [side]:    12,
      top:       '50%',
      transform: 'translateY(-50%)',
      color:     colors.textMuted,
      display:   'flex',
      alignItems:'center',
      pointerEvents: side === 'right' && isPassword ? 'auto' : 'none',
      cursor:    side === 'right' && isPassword ? 'pointer' : 'default',
      zIndex:    1,
    });

    const sharedHandlers = {
      onFocus: () => setFocused(true),
      onBlur:  () => setFocused(false),
    };

    return (
      <div style={wrapperStyle} className={className}>
        {label && (
          <label style={{
            fontSize:   12,
            fontWeight: 500,
            color:      colors.textSecondary,
            fontFamily: "'Inter', sans-serif",
            marginLeft: 2,
          }}>
            {label}
          </label>
        )}

        <div style={fieldStyle}>
          {iconLeft && <span style={iconStyle('left')}>{iconLeft}</span>}

          {multiline ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              style={{ ...inputStyle, height: 'auto', padding: sz.padding }}
              {...sharedHandlers}
              {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              style={inputStyle}
              type={inputType}
              {...sharedHandlers}
              {...(rest as InputHTMLAttributes<HTMLInputElement>)}
            />
          )}

          {isPassword ? (
            <button
              type="button"
              style={{ ...iconStyle('right'), background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setShowPass(p => !p)}
            >
              {showPass
                ? <EyeOff size={16} color={colors.textMuted} />
                : <Eye    size={16} color={colors.textMuted} />
              }
            </button>
          ) : iconRight ? (
            <span style={iconStyle('right')}>{iconRight}</span>
          ) : null}
        </div>

        {(error || hint) && (
          <p style={{
            fontSize:   11,
            fontFamily: "'Inter', sans-serif",
            color:      error ? '#ef4444' : colors.textMuted,
            marginLeft: 2,
            lineHeight: 1.4,
          }}>
            {error ?? hint}
          </p>
        )}
      </div>
    );
  }
);

GlassInput.displayName = 'GlassInput';
export default GlassInput;
