import { useTranslation } from 'react-i18next';
import { Heart, Sparkle } from '../decor/Decor';
import styles from './Ribbons.module.css';

function Track({
  items,
  reverse = false,
  tone,
}: {
  items: string[];
  reverse?: boolean;
  tone: 'pink' | 'cream';
}) {
  // Deux copies côte à côte : quand la première sort, la seconde a pris sa place.
  const row = (copy: number) => (
    <span className={styles.row} aria-hidden={copy > 0}>
      {items.map((label, i) => (
        <span key={`${copy}-${i}`} className={styles.item}>
          {label}
          {i % 2 === 0 ? (
            <Sparkle size={16} color={tone === 'pink' ? '#A84F6B' : 'var(--star)'} />
          ) : (
            <Heart size={14} color={tone === 'pink' ? '#A84F6B' : 'var(--bow)'} />
          )}
        </span>
      ))}
    </span>
  );

  return (
    <div className={`${styles.ribbon} ${styles[tone]}`}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}

/** Deux rubans qui se croisent et défilent en sens inverse. */
export function Ribbons() {
  const { t } = useTranslation();
  const first = t('ribbon.first', { returnObjects: true }) as string[];
  const second = t('ribbon.second', { returnObjects: true }) as string[];

  return (
    <div className={styles.wrap}>
      <p className="visually-hidden">{first.join(', ')}</p>
      <Track items={second} reverse tone="cream" />
      <Track items={first} tone="pink" />
    </div>
  );
}
