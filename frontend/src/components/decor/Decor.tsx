// Décorations dessinées à la main (repris de la maquette).
// Toutes sont décoratives : aria-hidden.

import type { CSSProperties } from 'react';

interface DecorProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
  animated?: boolean;
}

const STAR_POINTS = '12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6';

export function Star({
  size = 24,
  className = '',
  style,
  animated = true,
  outlined = true,
}: DecorProps & { outlined?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`${animated ? 'twinkle' : ''} ${className}`}
      style={style}
    >
      <polygon
        points={STAR_POINTS}
        fill="var(--star)"
        stroke={outlined ? 'var(--star-stroke)' : 'none'}
        strokeWidth="0.8"
      />
    </svg>
  );
}

export function Bow({ size = 72, className = '', style }: DecorProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={(size * 52) / 64}
      viewBox="0 0 64 52"
      className={className}
      style={style}
    >
      <g stroke="var(--bow-stroke)" strokeWidth="2" strokeLinejoin="round" fill="var(--bow)">
        <path d="M32 22 C20 4, 2 6, 7 22 C10 33, 24 31, 32 22Z" />
        <path d="M32 22 C44 4, 62 6, 57 22 C54 33, 40 31, 32 22Z" />
        <path d="M30 25 L21 49 L27 45 L30 51 L33 27Z" />
        <path d="M34 25 L43 49 L37 45 L34 51 L31 27Z" />
        <circle cx="32" cy="22" r="5.5" fill="var(--bow-knot)" />
      </g>
    </svg>
  );
}

export function Flower({
  size = 70,
  className = '',
  style,
  animated = true,
  stem = 'var(--stem)',
  leafSide = 'left',
}: DecorProps & { stem?: string; leafSide?: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={(size * 90) / 70}
      viewBox="0 0 70 90"
      className={`${animated ? 'sway' : ''} ${className}`}
      style={style}
    >
      <path d="M35 40 V88" stroke={stem} strokeWidth="4" strokeLinecap="round" />
      <path
        d={
          leafSide === 'left'
            ? 'M35 70 C25 60 14 63 13 72 C23 76 30 74 35 70Z'
            : 'M35 70 C45 60 56 63 57 72 C47 76 40 74 35 70Z'
        }
        fill="var(--leaf)"
      />
      <g fill="var(--petal)">
        <circle cx="35" cy="15" r="11" />
        <circle cx="50" cy="26" r="11" />
        <circle cx="44" cy="43" r="11" />
        <circle cx="26" cy="43" r="11" />
        <circle cx="20" cy="26" r="11" />
      </g>
      <circle cx="35" cy="30" r="8" fill="var(--star)" />
    </svg>
  );
}

/** Petite flèche manuscrite, pour les annotations. */
export function HandArrow({ className = '', style }: DecorProps) {
  return (
    <svg
      aria-hidden="true"
      width="64"
      height="46"
      viewBox="0 0 64 46"
      fill="none"
      className={className}
      style={style}
    >
      <path
        d="M4 6 C 18 4, 34 10, 42 24 C 46 31, 48 36, 50 41"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M42 36 L50 42 L55 33"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ligne ondulée sous un titre, qui se dessine quand elle apparaît. */
export function Squiggle({
  width = 150,
  className = '',
  style,
  drawn = true,
}: {
  width?: number;
  className?: string;
  style?: CSSProperties;
  drawn?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height="16"
      viewBox="0 0 150 16"
      fill="none"
      className={className}
      style={style}
    >
      <path
        d="M2 10 C 20 2, 30 14, 48 8 S 78 2, 96 9 S 128 14, 148 6"
        stroke="var(--accent-text)"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={drawn ? 0 : 1}
        style={{ transition: 'stroke-dashoffset 1.4s var(--ease) .2s' }}
      />
    </svg>
  );
}

/** Petit cœur arrondi. */
export function Heart({
  size = 22,
  className = '',
  style,
  color = 'var(--petal)',
}: DecorProps & { color?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      style={style}
    >
      <path
        d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 5 6.6 5c2 0 3.4 1.1 4.4 2.6C12 6.1 13.4 5 15.4 5 18.8 5 21 8.3 19.5 11.8 17.5 16.4 12 21 12 21z"
        fill={color}
      />
    </svg>
  );
}

/** Étincelle à quatre branches. */
export function Sparkle({
  size = 18,
  className = '',
  style,
  color = 'var(--star)',
}: DecorProps & { color?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      style={style}
    >
      <path
        d="M12 1.5C13 8 16 11 22.5 12 16 13 13 16 12 22.5 11 16 8 13 1.5 12 8 11 11 8 12 1.5Z"
        fill={color}
      />
    </svg>
  );
}
