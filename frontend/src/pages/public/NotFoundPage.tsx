import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../../hooks/useLang';
import { Bow, Star } from '../../components/decor/Decor';
import { SleepingCat } from '../../components/decor/Cats';
import { Button } from '../../components/ui/Button';
import { Stamp } from '../../components/ui/Stamp';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const { t } = useTranslation();
  useDocumentTitle(t('meta.notFoundTitle'));

  return (
    <section className={`container ${styles.page}`} aria-labelledby="nf-title">
      <div className={styles.visual} aria-hidden="true">
        <Stamp color="var(--pink)" tilt={-4} perforation="lg" innerClassName={styles.stampInner}>
          <span className={styles.code}>404</span>
        </Stamp>
        <Bow size={70} className={styles.bow} />
        <Star size={40} className={styles.star} />
        <SleepingCat className={styles.cat} />
      </div>
      <div className={styles.text}>
        <p className={`script ${styles.note}`}>{t('notFound.note')}</p>
        <h1 id="nf-title" className={styles.title}>
          {t('notFound.title')}
        </h1>
        <p className={styles.desc}>{t('notFound.text')}</p>
        <div className={styles.actions}>
          <Button to="/">{t('notFound.back')}</Button>
          <Button to="/projets" variant="outline">
            {t('notFound.projects')}
          </Button>
        </div>
      </div>
    </section>
  );
}
