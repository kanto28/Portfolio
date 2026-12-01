import type { CSSProperties, ReactNode } from 'react';
import styles from './Stamp.module.css';

interface StampProps {
  /** Couleur du timbre (variable CSS). */
  color?: string;
  /** Couleur des trous : celle du fond derrière le timbre. */
  holeColor?: string;
  /** Inclinaison en degrés. */
  tilt?: number;
  /** Taille des perforations. */
  perforation?: 'sm' | 'lg';
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

/** Cadre de timbre : bord perforé + bloc intérieur. */
export function Stamp({
  color = 'var(--pink)',
  holeColor = 'var(--bg)',
  tilt = 0,
  perforation = 'sm',
  className = '',
  innerClassName = '',
  children,
}: StampProps) {
  const style = {
    '--stamp-color': color,
    '--stamp-hole': holeColor,
    '--stamp-tilt': `${tilt}deg`,
  } as CSSProperties;

  return (
    <div className={`${styles.stamp} ${styles[perforation]} ${className}`} style={style}>
      <div className={`${styles.inner} ${innerClassName}`}>{children}</div>
    </div>
  );
}
