import { AnimatePresence, m } from 'framer-motion';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProjects } from '../../hooks/usePublic';
import { useDocumentTitle } from '../../hooks/useLang';
import { PROJECT_CATEGORIES, type ProjectCategory } from '../../types';
import { Flower, Star } from '../../components/decor/Decor';
import { Button } from '../../components/ui/Button';
import { ProjectCard } from '../../components/ui/ProjectCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { LoadError, LoadingStatus, Skeleton } from '../../components/ui/Feedback';
import styles from './ProjectsPage.module.css';

// Valeur lisible dans l'adresse : /projets?categorie=power-platform
const toParam = (c: ProjectCategory) => c.toLowerCase().replace('_', '-');
const fromParam = (value: string | null): ProjectCategory | null =>
  PROJECT_CATEGORIES.find((c) => toParam(c) === value) ?? null;

export default function ProjectsPage() {
  const { t } = useTranslation();
  useDocumentTitle(t('meta.projectsTitle'));

  const [params, setParams] = useSearchParams();
  const active = fromParam(params.get('categorie'));
  const { data: all, isError, isPending, refetch } = useProjects();

  const counts = useMemo(() => {
    const result: Record<string, number> = { ALL: all?.length ?? 0 };
    for (const c of PROJECT_CATEGORIES) {
      result[c] = all?.filter((p) => p.categories.includes(c)).length ?? 0;
    }
    return result;
  }, [all]);

  const shown = useMemo(
    () => (all ?? []).filter((p) => !active || p.categories.includes(active)),
    [all, active],
  );

  const choose = (category: ProjectCategory | null) => {
    setParams(category ? { categorie: toParam(category) } : {}, { replace: true, preventScrollReset: true });
  };

  const filters: (ProjectCategory | null)[] = [null, ...PROJECT_CATEGORIES];

  return (
    <>
      <section className={`container ${styles.header}`} aria-labelledby="projects-title">
        <div className={styles.titleRow}>
          <div className={styles.titleText}>
            <SectionHeading
              id="projects-title"
              as="h1"
              title={t('projects.title')}
              note={t('projects.pageNote')}
            />
            <p className={styles.intro}>{t('projects.pageIntro')}</p>
          </div>
          <Flower size={70} className={styles.flower} />
        </div>

        <div role="group" aria-label={t('projects.filterLabel')} className={styles.filters}>
          {filters.map((category) => {
            const key = category ?? 'ALL';
            const on = active === category;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                className={`${styles.filter} ${on ? styles.filterOn : ''}`}
                onClick={() => choose(category)}
              >
                {on && (
                  <m.span
                    layoutId="filter-pill"
                    className={styles.filterPill}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={styles.filterLabel}>{t(`projects.filters.${key}`)}</span>
                <span className={styles.count}>{counts[key]}</span>
              </button>
            );
          })}
        </div>

        <p className={styles.counter} aria-live="polite">
          {all ? t('projects.count', { count: shown.length }) : ''}
        </p>
      </section>

      <section className={`container ${styles.gridSection}`}>
        {isError && <LoadError onRetry={() => void refetch()} />}
        {isPending && <LoadingStatus />}

        <div className={styles.grid}>
          {isPending && [0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} height={420} radius={6} />)}
          <AnimatePresence mode="popLayout">
            {shown.map((project, i) => (
              <ProjectCard
                key={`${active ?? 'all'}-${project.id}`}
                project={project}
                index={i}
                appear="filter"
                headingLevel="h2"
              />
            ))}
          </AnimatePresence>
        </div>

        {all && shown.length === 0 && (
          <div className={styles.empty}>
            <p>{t('projects.empty')}</p>
            <Button variant="outline" size="sm" onClick={() => choose(null)}>
              {t('projects.showAll')}
            </Button>
          </div>
        )}
      </section>

      <section className={`container ${styles.ctaSection}`}>
        <div className={styles.cta}>
          <Star size={40} className={styles.ctaStar} />
          <SectionHeading title={t('projects.ctaTitle')} note={t('projects.ctaNote')} tone="hero" size="md" />
          <Button to={{ pathname: '/', hash: '#contact' }} variant="hero">
            {t('projects.ctaButton')}
          </Button>
        </div>
      </section>
    </>
  );
}
