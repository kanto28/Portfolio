import { m, useReducedMotion, type Variants } from 'framer-motion';
import { Fragment, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProject } from '../../hooks/usePublic';
import { useDocumentTitle } from '../../hooks/useLang';
import { isNotFound } from '../../api/errors';
import { Bow, Star } from '../../components/decor/Decor';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Shot } from '../../components/ui/Shot';
import { Stamp } from '../../components/ui/Stamp';
import { LoadError, LoadingStatus, Skeleton } from '../../components/ui/Feedback';
import NotFoundPage from './NotFoundPage';
import styles from './ProjectDetailPage.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;
const stagger: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.12 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const GALLERY_TILTS = [-1.4, 1, -0.6, 1.1, -1, 0.5];
const TAPE_TILTS = [2.8, -2, 1.2, -3, 2, -1.5];
const CHALLENGE_COLORS = ['var(--pink)', 'var(--cream)', 'var(--pink)'];
const CHALLENGE_TILTS = [-1, 0.8, -0.6];

export default function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const { data: project, error, isError, refetch } = useProject(slug);

  useDocumentTitle(project ? `${project.title} · Kanto Andrianaivosoa` : undefined);

  if (isError && isNotFound(error)) return <NotFoundPage />;

  if (isError) {
    return (
      <div className={`container ${styles.state}`}>
        <LoadError onRetry={() => void refetch()} />
      </div>
    );
  }

  if (!project) {
    return (
      <div className={`container ${styles.state}`}>
        <LoadingStatus />
        <Skeleton height={20} width={180} />
        <Skeleton height={80} width="70%" />
        <Skeleton height={420} radius={4} />
      </div>
    );
  }

  const facts = [
    { label: t('project.facts.role'), value: project.role },
    { label: t('project.facts.period'), value: project.period },
    { label: t('project.facts.context'), value: project.contextLabel },
    { label: t('project.facts.status'), value: project.status },
  ].filter((f) => f.value);

  const reveal = {
    initial: reduce ? false : ('hidden' as const),
    whileInView: 'shown' as const,
    viewport: { once: true, margin: '0px 0px -12% 0px' },
  };

  return (
    <article>
      {/* ----- En-tête ----- */}
      <m.header
        className={`container ${styles.header}`}
        variants={stagger}
        initial={reduce ? false : 'hidden'}
        animate="shown"
      >
        <m.div variants={rise}>
          <Link to="/projets" className={styles.back}>
            <Icon name="arrowLeft" size={18} className={styles.backArrow} />
            {t('project.back')}
          </Link>
        </m.div>

        <div className={styles.headGrid}>
          <div className={styles.headText}>
            {(project.featured || project.badge) && (
              <m.p variants={rise} className={`script ${styles.kicker}`}>
                {project.featured ? t('projects.featured').toLowerCase() : project.badge}
              </m.p>
            )}
            <m.h1 variants={rise} className={styles.title}>
              {project.title}
            </m.h1>
            {project.tagline && (
              <m.p variants={rise} className={styles.tagline}>
                {project.tagline}
              </m.p>
            )}
            {(project.codeUrl || project.demoUrl) && (
              <m.div variants={rise} className={styles.actions}>
                {project.codeUrl && (
                  <Button href={project.codeUrl} external>
                    <Icon name="github" size={18} />
                    {t('project.code')}
                  </Button>
                )}
                {project.demoUrl && (
                  <Button href={project.demoUrl} external variant="outline">
                    <Icon name="play" size={18} />
                    {t('project.demo')}
                  </Button>
                )}
              </m.div>
            )}
          </div>

          {facts.length > 0 && (
            <m.dl variants={rise} className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label} className={styles.fact}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </m.dl>
          )}
        </div>
      </m.header>

      {/* ----- Grande capture, droite ----- */}
      <m.div
        className={`container ${styles.cover}`}
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.45 }}
      >
        <div className={styles.coverFrame}>
          <Stamp color="var(--stamp-frame)" perforation="lg" innerClassName={styles.coverInner}>
            <Shot
              src={project.coverImageUrl}
              alt={project.title}
              ratio="16 / 8"
              placeholderLabel={project.title}
              eager
            />
          </Stamp>
          <Bow size={84} className={styles.coverBow} />
          <Star size={50} className={styles.coverStar} />
        </div>
      </m.div>

      {/* ----- Contexte ----- */}
      {(project.contextText || project.quote) && (
        <section className={`container ${styles.split}`} aria-labelledby="ctx-title">
          <SectionHeading
            id="ctx-title"
            title={t('project.contextTitle')}
            note={t('project.contextNote')}
            size="md"
          />
          <m.div className={styles.contextBody} variants={rise} {...reveal}>
            {project.contextText &&
              project.contextText.split(/\n{2,}/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            {project.quote && (
              <blockquote className={styles.quote}>
                <p>{project.quote}</p>
              </blockquote>
            )}
          </m.div>
        </section>
      )}

      {/* ----- Fonctionnalités ----- */}
      {project.features.length > 0 && (
        <section className={`container ${styles.block}`} aria-labelledby="features-title">
          <SectionHeading id="features-title" title={t('project.featuresTitle')} size="md" />
          <m.ul className={styles.features} variants={stagger} {...reveal}>
            {project.features.map((feature) => (
              <m.li key={feature.id} className={styles.feature} variants={rise}>
                <span className={styles.featureIcon}>
                  <Icon name={feature.icon} size={22} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </m.li>
            ))}
          </m.ul>
        </section>
      )}

      {/* ----- Architecture ----- */}
      {(project.architectureSteps.length > 0 || project.stack.length > 0) && (
        <section className={styles.archBand} aria-labelledby="arch-title">
          <div className={`container ${styles.archInner}`}>
            <SectionHeading
              id="arch-title"
              title={t('project.archTitle')}
              note={t('project.archNote')}
              size="md"
            />
            {project.architectureSteps.length > 0 && (
              <m.ol className={styles.steps} variants={stagger} {...reveal}>
                {project.architectureSteps.map((step, i) => (
                  <Fragment key={i}>
                    {i > 0 && (
                      <li aria-hidden="true" className={styles.stepArrow}>
                        <Icon name="arrowRight" size={26} />
                      </li>
                    )}
                    <m.li className={styles.step} variants={rise}>
                      <span className={styles.stepTitle}>{step.title}</span>
                      <span className={styles.stepSub}>{step.subtitle}</span>
                    </m.li>
                  </Fragment>
                ))}
              </m.ol>
            )}
            {project.stack.length > 0 && (
              <ul className={styles.stack} aria-label={t('project.stack')}>
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* ----- Défis ----- */}
      {project.challenges.length > 0 && (
        <section className={`container ${styles.block}`} aria-labelledby="challenges-title">
          <SectionHeading
            id="challenges-title"
            title={t('project.challengesTitle')}
            note={t('project.challengesNote')}
            size="md"
          />
          <m.ol className={styles.challenges} variants={stagger} {...reveal}>
            {project.challenges.map((challenge, i) => {
              const color = CHALLENGE_COLORS[i % 3];
              return (
                <m.li key={challenge.id} variants={rise} className={styles.challenge}>
                  <Stamp
                    color={color}
                    tilt={CHALLENGE_TILTS[i % 3]}
                    className={styles.challengeStamp}
                    innerClassName={`${styles.challengeInner} ${color === 'var(--pink)' ? styles.onPink : ''}`}
                  >
                    <span className={`script ${styles.challengeN}`}>
                      {t('project.challengeN', { n: i + 1 })}
                    </span>
                    <h3>{challenge.title}</h3>
                    <p>{challenge.description}</p>
                  </Stamp>
                </m.li>
              );
            })}
          </m.ol>
        </section>
      )}

      {/* ----- Galerie ----- */}
      {project.images.length > 0 && (
        <section className={`container ${styles.block}`} aria-labelledby="gallery-title">
          <SectionHeading
            id="gallery-title"
            title={t('project.galleryTitle')}
            note={t('project.galleryNote')}
            size="md"
          />
          <ul className={styles.gallery}>
            {project.images.map((image, i) => (
              <m.li
                key={image.id}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.08 }}
              >
                <figure
                  className={styles.polaroid}
                  style={
                    {
                      '--r': `${GALLERY_TILTS[i % 6]}deg`,
                      '--tape-r': `${TAPE_TILTS[i % 6]}deg`,
                    } as CSSProperties
                  }
                >
                  <span aria-hidden="true" className={styles.tape} />
                  <Shot src={image.url} alt={image.caption || project.title} ratio="4 / 3" />
                  {image.caption && <figcaption className="script">{image.caption}</figcaption>}
                </figure>
              </m.li>
            ))}
          </ul>
        </section>
      )}

      {/* ----- Précédent / suivant ----- */}
      {(project.previous || project.next) && (
        <nav className={`container ${styles.pager}`} aria-label={t('nav.projects')}>
          {project.previous ? (
            <Link to={`/projets/${project.previous.slug}`} className={styles.pagerLink}>
              <span className={styles.pagerLabel}>
                <Icon name="arrowLeft" size={16} className={styles.pagerArrowLeft} />
                {t('project.previous')}
              </span>
              <span className={styles.pagerTitle}>{project.previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {project.next && (
            <Link to={`/projets/${project.next.slug}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
              <span className={styles.pagerLabel}>
                {t('project.next')}
                <Icon name="arrowRight" size={16} className={styles.pagerArrowRight} />
              </span>
              <span className={styles.pagerTitle}>{project.next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
