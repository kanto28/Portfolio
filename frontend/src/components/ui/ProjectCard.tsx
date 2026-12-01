import { m, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ProjectSummary } from '../../types';
import { Bow, Flower, Star } from '../decor/Decor';
import { CatFace } from '../decor/Cats';
import { Shot } from './Shot';
import styles from './ProjectCard.module.css';

// Trois variantes, qui tournent d'une carte à l'autre.
const TILTS = [-1.2, 1, -0.6, 1.1, -1.4, 0.6];
const TAPES = [-4, 3, -2, 2.5, -3, 1.5];
const HOVERS = [styles.swing, styles.tilt, styles.zoom];

const ENTRANCES: Variants[] = [
  { hidden: { opacity: 0, y: 48, rotate: -3 }, shown: { opacity: 1, y: 0, rotate: 0 } },
  { hidden: { opacity: 0, x: -36, y: 32 }, shown: { opacity: 1, x: 0, y: 0 } },
  { hidden: { opacity: 0, y: 40, scale: 0.94 }, shown: { opacity: 1, y: 0, scale: 1 } },
];

interface ProjectCardProps {
  project: ProjectSummary;
  index: number;
  /** « scroll » : apparaît au défilement ; « filter » : réapparaît au changement de filtre. */
  appear?: 'scroll' | 'filter';
  headingLevel?: 'h2' | 'h3';
  /** Léger décalage au défilement : les cartes semblent à des profondeurs différentes. */
  parallax?: boolean;
}

const DEPTHS = [-26, 18, -12];

export function ProjectCard({
  project,
  index,
  appear = 'scroll',
  headingLevel = 'h3',
  parallax = false,
}: ProjectCardProps) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const variant = index % 3;
  const Heading = headingLevel;
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const depth = parallax && !reduce ? DEPTHS[index % DEPTHS.length] : 0;
  const parallaxY = useTransform(scrollYProgress, [0, 1], [depth, -depth]);

  const cardStyle = {
    '--r': `${TILTS[index % TILTS.length]}deg`,
    '--tape-r': `${TAPES[index % TAPES.length]}deg`,
  } as CSSProperties;

  const motionProps =
    appear === 'scroll'
      ? {
          variants: ENTRANCES[variant],
          initial: reduce ? false : ('hidden' as const),
          whileInView: 'shown' as const,
          viewport: { once: true, margin: '0px 0px -12% 0px' },
          transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: (index % 3) * 0.08 },
        }
      : {
          initial: reduce ? false : { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, scale: 0.96 },
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const, delay: index * 0.06 },
        };

  return (
    // L'entrée se fait sur ce cadre parent, le survol sur la carte : les deux ne se battent pas.
    <m.div ref={frameRef} className={styles.frame} {...motionProps}>
      <m.div style={{ y: parallaxY }} className={styles.depth}>
        <article className={`${styles.card} ${HOVERS[variant]}`} style={cardStyle}>
          <span aria-hidden="true" className={styles.tape} />
          <span className={styles.sticker} aria-hidden="true">
            {index % 4 === 0 && <Star size={44} animated={false} />}
            {index % 4 === 1 && <CatFace size={52} />}
            {index % 4 === 2 && <Bow size={58} />}
            {index % 4 === 3 && <Flower size={50} animated={false} />}
          </span>

          <div className={styles.photo}>
            <Shot src={project.coverImageUrl} alt="" placeholderLabel={project.title} />
            <span className={styles.shine} aria-hidden="true" />
          </div>

          <div className={styles.body}>
            {(project.featured || project.badge) && (
              <span className={`${styles.badge} ${project.featured ? styles.badgeGlow : ''}`}>
                {project.featured ? t('projects.featured') : project.badge}
              </span>
            )}
            <Heading className={styles.title}>{project.title}</Heading>
            <p className={styles.desc}>{project.shortDescription}</p>
            {project.stack.length > 0 && (
              <ul className={styles.stack} aria-label={t('project.stack')}>
                {project.stack.slice(0, 4).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
                {project.stack.length > 4 && <li>+{project.stack.length - 4}</li>}
              </ul>
            )}
            <Link
              to={`/projets/${project.slug}`}
              className={styles.link}
              aria-label={t('projects.seeAria', { title: project.title })}
            >
              {t('projects.see')}
            </Link>
          </div>
        </article>
      </m.div>
    </m.div>
  );
}
