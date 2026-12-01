import { useTranslation } from 'react-i18next';
import type { CSSProperties } from 'react';
import styles from './Feedback.module.css';

/** Bloc gris qui respire pendant le chargement. */
export function Skeleton({
  height = 20,
  width = '100%',
  radius = 12,
  style,
}: {
  height?: number | string;
  width?: number | string;
  radius?: number;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={styles.skeleton}
      style={{ height, width, borderRadius: radius, ...style }}
    />
  );
}

/** Message clair quand l'API ne répond pas. */
export function LoadError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <div className={styles.error} role="alert">
      <p>{t('common.apiDown')}</p>
      <button type="button" className={styles.retry} onClick={onRetry}>
        {t('common.retry')}
      </button>
    </div>
  );
}

/** Annonce discrète pour les lecteurs d'écran pendant un chargement. */
export function LoadingStatus() {
  const { t } = useTranslation();
  return (
    <span className="visually-hidden" role="status">
      {t('common.loading')}
    </span>
  );
}
