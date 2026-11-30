import React from 'react';

// "Center Diamond" — the classic Lancaster/Amish quilt block, drawn as SVG. Used as the site's decorative
// motif (curtain, section accents, footer). Purely decorative: aria-hidden.
export default function Quilt({ size = 120, className = '', tone = 'default', style }) {
  const c = {
    default: { border: 'var(--ink)', band: 'var(--barn)', corner: 'var(--oak)', field: 'var(--ink-900)', diamond: 'var(--barn)', square: 'var(--oak)', heart: 'var(--paper)' },
    light: { border: 'var(--paper-2)', band: 'var(--barn)', corner: 'var(--oak)', field: 'var(--paper)', diamond: 'var(--ink)', square: 'var(--oak)', heart: 'var(--barn)' },
  }[tone];
  return (
    <svg className={`quilt ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false" style={style}>
      <rect width="100" height="100" fill={c.border} />
      <rect x="8" y="8" width="84" height="84" fill={c.band} />
      {[[8, 8], [80, 8], [8, 80], [80, 80]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="12" height="12" fill={c.corner} />)}
      <rect x="20" y="20" width="60" height="60" fill={c.field} />
      <polygon points="50,22 78,50 50,78 22,50" fill={c.diamond} />
      <rect x="38" y="38" width="24" height="24" fill={c.square} transform="rotate(45 50 50)" />
      <polygon points="50,43 57,50 50,57 43,50" fill={c.heart} />
      <rect x="4" y="4" width="92" height="92" fill="none" stroke={c.heart} strokeOpacity=".35" strokeWidth=".6" strokeDasharray="2 1.6" />
    </svg>
  );
}

// A row of tiny quilt squares used as a stitched divider.
export function QuiltRule({ className = '' }) {
  return <div className={`quilt-rule ${className}`} aria-hidden="true"><span /><span /><span /><span /><span /></div>;
}
