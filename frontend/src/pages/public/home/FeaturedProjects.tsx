import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProjects } from '../../../hooks/usePublic';
import { ProjectCard } from '../../../components/ui/ProjectCard';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Icon } from '../../../components/ui/Icon';
import { LoadError, Skeleton } from '../../../components/ui/Feedback';
import styles from './FeaturedProjects.module.css';

export function FeaturedProjects() {
  const { t } = useTranslation();
  const { data: projects, isError, refetch } = useProjects({ featured: true });

  return (
    <section id="projets" className={styles.band} aria-labelledby="featured-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <SectionHeading
            id="featured-title"
            title={t('projects.title')}
            note={t('projects.note')}
            squiggle
          />
          <Link to="/projets" className={styles.all}>
            {t('projects.seeAll')}
            <Icon name="arrowRight" size={18} className={styles.arrow} />
          </Link>
        </div>

        {isError && <LoadError onRetry={() => void refetch()} />}

        <div className={styles.grid}>
          {!projects && !isError && [0, 1, 2].map((i) => <Skeleton key={i} height={420} radius={6} />)}
          {projects?.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} parallax />
          ))}
        </div>
      </div>
    </section>
  );
}
