import { m, useInView, useReducedMotion } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { Squiggle } from '../decor/Decor';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  id?: string;
  title: string;
  /** Petit mot manuscrit, posé à côté du titre. */
  note?: string;
  squiggle?: boolean;
  as?: 'h1' | 'h2';
  size?: 'lg' | 'md';
  align?: 'start' | 'center';
  tone?: 'default' | 'hero';
  children?: ReactNode;
}

export function SectionHeading({
  id,
  title,
  note,
  squiggle = false,
  as: Tag = 'h2',
  size = 'lg',
  align = 'start',
  tone = 'default',
  children,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const reduce = useReducedMotion();
  const state = reduce || inView ? 'shown' : 'hidden';

  return (
    <div
      ref={ref}
      className={`${styles.heading} ${styles[size]} ${align === 'center' ? styles.center : ''} ${tone === 'hero' ? styles.hero : ''}`}
    >
      <div className={styles.row}>
        <Tag id={id} className={styles.title}>
          {/* Le titre monte derrière un masque */}
          <span className={styles.mask}>
            <m.span
              className={styles.rise}
              initial={reduce ? false : { y: '105%' }}
              animate={state === 'shown' ? { y: '0%' } : { y: '105%' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {title}
            </m.span>
          </span>
        </Tag>
        {note && (
          // Le petit mot s'écrit de gauche à droite, comme au stylo
          <m.span
            className={`script ${styles.note}`}
            initial={reduce ? false : { clipPath: 'inset(-20% 100% -20% 0)' }}
            animate={
              state === 'shown'
                ? { clipPath: 'inset(-20% 0% -20% 0)' }
                : { clipPath: 'inset(-20% 100% -20% 0)' }
            }
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.45 }}
          >
            {note}
          </m.span>
        )}
      </div>
      {squiggle && <Squiggle drawn={inView} className={styles.squiggle} />}
      {children}
    </div>
  );
}
