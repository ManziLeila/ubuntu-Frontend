'use client';

/** Circular logo badge — same pattern as landing nav / sidebar */
export default function LogoBadge({ size = 44, gold = '#B89040', alt = 'Ubuntu International Exchange' }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        flexShrink: 0,
        border: `2px solid ${gold}`,
        boxShadow: `0 0 0 3px ${gold}33`,
        background: '#07111f',
      }}
    >
      <img
        src="/logo.png"
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}
