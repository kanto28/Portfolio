import { useTranslation } from 'react-i18next';
import styles from './Shot.module.css';

interface ShotProps {
  src: string | null | undefined;
  alt: string;
  ratio?: string;
  className?: string;
  /** Lettre ou mot affiché quand il n'y a pas encore d'image. */
  placeholderLabel?: string;
  eager?: boolean;
}

/** Image de projet, ou zone d'attente si la capture n'existe pas encore. */
export function Shot({ src, alt, ratio = '16 / 10', className = '', placeholderLabel, eager }: ShotProps) {
  const { t } = useTranslation();

  return (
    <div className={`${styles.shot} ${className}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={styles.img} />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt}>
          {placeholderLabel && <span className={styles.initial}>{placeholderLabel}</span>}
          <span className={`script ${styles.pending}`}>{t('projects.shotPending')}</span>
        </div>
      )}
    </div>
  );
}
