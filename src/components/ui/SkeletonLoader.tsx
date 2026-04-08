import { type CSSProperties } from 'react';
import { radius } from '../../theme/glassmorphism';

// ─── Base Skeleton ────────────────────────────────────────────────────────────
interface SkeletonProps {
  width?:  number | string;
  height?: number | string;
  circle?: boolean;
  radius?: number;
  style?:  CSSProperties;
}

export function Skeleton({ width = '100%', height = 16, circle = false, radius: r = radius.md, style = {} }: SkeletonProps) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: circle ? '50%' : r,
        background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.10) 50%, rgba(255,255,255,0.05) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.6s infinite',
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

// ─── Post Card Skeleton ───────────────────────────────────────────────────────
export function PostSkeleton() {
  return (
    <div style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Skeleton width={42} height={42} circle />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Skeleton width="45%" height={13} />
          <Skeleton width="30%" height={11} />
        </div>
      </div>
      {/* Image */}
      <Skeleton width="100%" height={320} radius={radius.lg} />
      {/* Actions */}
      <div style={{ display: 'flex', gap: 16 }}>
        <Skeleton width={60} height={22} />
        <Skeleton width={60} height={22} />
        <Skeleton width={60} height={22} />
      </div>
      {/* Caption */}
      <Skeleton width="80%" height={12} />
      <Skeleton width="60%" height={12} />
    </div>
  );
}

// ─── Story Row Skeleton ───────────────────────────────────────────────────────
export function StoriesSkeleton() {
  return (
    <div style={{ display: 'flex', gap: 12, padding: '12px 16px' }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <Skeleton width={60} height={60} circle />
          <Skeleton width={50} height={10} />
        </div>
      ))}
    </div>
  );
}

// ─── Profile Header Skeleton ──────────────────────────────────────────────────
export function ProfileSkeleton() {
  return (
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <Skeleton width={88} height={88} circle />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Skeleton width="55%" height={16} />
          <Skeleton width="35%" height={12} />
          <div style={{ display: 'flex', gap: 20, marginTop: 4 }}>
            <Skeleton width={48} height={36} radius={radius.md} />
            <Skeleton width={48} height={36} radius={radius.md} />
            <Skeleton width={48} height={36} radius={radius.md} />
          </div>
        </div>
      </div>
      <Skeleton width="100%" height={12} />
      <Skeleton width="75%"  height={12} />
      <div style={{ display: 'flex', gap: 8 }}>
        <Skeleton width="50%" height={36} radius={radius.full} />
        <Skeleton width="50%" height={36} radius={radius.full} />
      </div>
    </div>
  );
}

// ─── Grid Skeleton ────────────────────────────────────────────────────────────
export function GridSkeleton({ cols = 3, count = 9 }: { cols?: number; count?: number }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 2 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} width="100%" height={120} radius={0} />
      ))}
    </div>
  );
}

// ─── Notification Skeleton ────────────────────────────────────────────────────
export function NotifSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 16px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
          <Skeleton width={46} height={46} circle />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Skeleton width="70%" height={12} />
            <Skeleton width="40%" height={10} />
          </div>
          <Skeleton width={44} height={44} radius={radius.sm} />
        </div>
      ))}
    </div>
  );
}

// ─── Default export ───────────────────────────────────────────────────────────
export default Skeleton;
