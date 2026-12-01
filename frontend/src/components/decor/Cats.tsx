// Petits chats dessinés à la main (formes simples, aucun personnage existant).
// Tous sont décoratifs : aria-hidden.

import { m, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import styles from './Cats.module.css';

const FUR = 'var(--cat-fur)';
const LINE = 'var(--cat-line)';
const INNER = 'var(--petal)';

/** Tête de chat ronde, pour les autocollants. */
export function CatFace({
  size = 48,
  className = '',
  style,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 64 60"
      className={className}
      style={style}
    >
      <g stroke={LINE} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M10 24 L8 4 L26 14 Z" fill={FUR} />
        <path d="M54 24 L56 4 L38 14 Z" fill={FUR} />
        <ellipse cx="32" cy="34" rx="26" ry="22" fill={FUR} />
      </g>
      <path d="M12 20 L11 9 L21 15 Z" fill={INNER} />
      <path d="M52 20 L53 9 L43 15 Z" fill={INNER} />
      <g fill={LINE}>
        <path d="M19 33 q4 -4 8 0" stroke={LINE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M37 33 q4 -4 8 0" stroke={LINE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M29.5 39 h5 l-2.5 3 z" />
      </g>
      <path
        d="M32 42 q-3 4 -7 2 M32 42 q3 4 7 2"
        stroke={LINE}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="15" cy="41" r="3.2" fill={INNER} opacity="0.8" />
      <circle cx="49" cy="41" r="3.2" fill={INNER} opacity="0.8" />
    </svg>
  );
}

/** Empreinte de patte. */
export function Paw({
  size = 22,
  className = '',
  style,
  color = 'var(--accent-text)',
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      style={style}
    >
      <g fill={color}>
        <ellipse cx="12" cy="16" rx="5.2" ry="4.4" />
        <ellipse cx="5.2" cy="10.5" rx="2.2" ry="2.8" transform="rotate(-20 5.2 10.5)" />
        <ellipse cx="9.4" cy="6.4" rx="2.2" ry="2.9" transform="rotate(-8 9.4 6.4)" />
        <ellipse cx="14.6" cy="6.4" rx="2.2" ry="2.9" transform="rotate(8 14.6 6.4)" />
        <ellipse cx="18.8" cy="10.5" rx="2.2" ry="2.8" transform="rotate(20 18.8 10.5)" />
      </g>
    </svg>
  );
}

/** Les yeux suivent la souris (un peu). */
function useEyeFollow(enabled: boolean) {
  const ref = useRef<SVGSVGElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / 300);
      setOffset({ x: (dx / dist) * 2.6 * reach, y: (dy / dist) * 2.2 * reach });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enabled]);

  return { ref, offset };
}

/**
 * Chat qui passe la tête par-dessus le bord d'un bloc.
 * À placer dans un parent en position relative ; il se pose sur son bord haut.
 */
export function PeekingCat({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: '0px 0px -15% 0px' });
  const { ref, offset } = useEyeFollow(!reduce);
  const shown = reduce || inView;

  return (
    <span ref={wrapRef} className={`${styles.peek} ${className}`} style={style} aria-hidden="true">
      {/* La tête est dans une fenêtre qui coupe tout ce qui dépasse sous le bord */}
      <span className={styles.window}>
        <m.span
          className={styles.head}
          initial={reduce ? false : { y: '100%' }}
          animate={shown ? { y: '6%' } : { y: '100%' }}
          transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.25 }}
        >
          <svg ref={ref} viewBox="0 0 120 84" width="120" height="84">
            <g stroke={LINE} strokeWidth="2.6" strokeLinejoin="round">
              <path d="M22 44 L20 8 L50 26 Z" fill={FUR} className={styles.earLeft} />
              <path d="M98 44 L100 8 L70 26 Z" fill={FUR} />
              <path d="M12 84 C12 46 32 24 60 24 C88 24 108 46 108 84 Z" fill={FUR} />
            </g>
            <path d="M25 37 L24 17 L41 27 Z" fill={INNER} />
            <path d="M95 37 L96 17 L79 27 Z" fill={INNER} />
            {/* Yeux qui clignent et suivent la souris */}
            <g className={styles.eyes}>
              <ellipse cx="42" cy="56" rx="7" ry="8.5" fill="#fff" stroke={LINE} strokeWidth="2" />
              <ellipse cx="78" cy="56" rx="7" ry="8.5" fill="#fff" stroke={LINE} strokeWidth="2" />
              <g
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px)`,
                  transition: 'transform 0.15s ease-out',
                }}
              >
                <circle cx="42" cy="57" r="4.2" fill={LINE} />
                <circle cx="78" cy="57" r="4.2" fill={LINE} />
                <circle cx="43.4" cy="55.2" r="1.4" fill="#fff" />
                <circle cx="79.4" cy="55.2" r="1.4" fill="#fff" />
              </g>
            </g>
            <path d="M57 68 h6 l-3 3.5 z" fill={LINE} />
            <path
              d="M60 71.5 q-3 4 -7 2.5 M60 71.5 q3 4 7 2.5"
              stroke={LINE}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="28" cy="70" r="4.5" fill={INNER} opacity="0.75" />
            <circle cx="92" cy="70" r="4.5" fill={INNER} opacity="0.75" />
            <path
              d="M24 64 L6 61 M24 68 L7 70 M96 64 L114 61 M96 68 L113 70"
              stroke={LINE}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </m.span>
      </span>
      {/* Les pattes s'accrochent au bord, par-dessus le bloc */}
      <m.span
        className={styles.paws}
        initial={reduce ? false : { opacity: 0, y: -6 }}
        animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
        transition={{ duration: 0.3, delay: 0.55 }}
      >
        <svg viewBox="0 0 120 20" width="120" height="20">
          <g fill={FUR} stroke={LINE} strokeWidth="2.4">
            <path d="M24 2 C24 -2 44 -2 44 2 L44 12 C44 18 24 18 24 12 Z" />
            <path d="M76 2 C76 -2 96 -2 96 2 L96 12 C96 18 76 18 76 12 Z" />
          </g>
          <g stroke={LINE} strokeWidth="1.6" strokeLinecap="round">
            <path d="M31 11 v4 M37 11 v4 M83 11 v4 M89 11 v4" />
          </g>
        </svg>
      </m.span>
    </span>
  );
}

/** Traces de pattes qui traversent la page, une à une. */
export function PawTrail({ count = 7, className = '' }: { count?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={`${styles.trail} ${className}`}
      aria-hidden="true"
      initial={reduce ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.22 } } }}
    >
      {Array.from({ length: count }, (_, i) => (
        <m.span
          key={i}
          className={styles.step}
          style={{ '--i': i } as CSSProperties}
          variants={{
            hidden: { opacity: 0, scale: 0.3 },
            shown: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 500, damping: 18 } },
          }}
        >
          <Paw size={30} color="var(--paw)" />
        </m.span>
      ))}
    </m.div>
  );
}

/** Chat endormi en boule, pour la page 404. */
export function SleepingCat({ className = '' }: { className?: string }) {
  return (
    <span className={`${styles.sleeping} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 96" width="160" height="96" className={styles.breathe}>
        <g stroke={LINE} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M138 70 C156 64 156 40 140 36" fill="none" className={styles.tail} />
          <path
            d="M18 86 C10 60 34 34 78 34 C120 34 146 54 142 76 C140 88 120 92 80 92 C46 92 22 92 18 86 Z"
            fill={FUR}
          />
          <path d="M28 52 L22 30 L44 42 Z" fill={FUR} />
          <path d="M58 40 L62 20 L74 38 Z" fill={FUR} />
          <path d="M20 70 C20 52 34 42 50 42 C66 42 76 54 74 70 C72 84 24 86 20 70 Z" fill={FUR} />
        </g>
        <path d="M28 49 L25 35 L38 42 Z" fill={INNER} />
        <path
          d="M30 64 q5 4 10 0 M52 64 q5 4 10 0"
          stroke={LINE}
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M44 71 h5 l-2.5 3 z" fill={LINE} />
        <circle cx="30" cy="74" r="3.6" fill={INNER} opacity="0.8" />
        <circle cx="64" cy="74" r="3.6" fill={INNER} opacity="0.8" />
      </svg>
      <span className={`script ${styles.z1}`}>z</span>
      <span className={`script ${styles.z2}`}>z</span>
      <span className={`script ${styles.z3}`}>z</span>
    </span>
  );
}
