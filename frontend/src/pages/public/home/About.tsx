import { m, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useProfile, useSkills } from '../../../hooks/usePublic';
import { Heart, Star } from '../../../components/decor/Decor';
import { Icon, type IconName } from '../../../components/ui/Icon';
import type { SkillCategory } from '../../../types';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Stamp } from '../../../components/ui/Stamp';
import { LoadError, Skeleton } from '../../../components/ui/Feedback';
import styles from './About.module.css';

const TILTS = [-1, 0.8, -0.6];
const COLORS = ['var(--pink)', 'var(--cream)', 'var(--pink)'];

export function About() {
  const { t } = useTranslation();
  const { data: profile, isError, refetch } = useProfile();
  const reduce = useReducedMotion();

  return (
    <section id="apropos" className={`container ${styles.section}`} aria-labelledby="about-title">
      <div className={styles.layout}>
        <div className={styles.side}>
          <SectionHeading id="about-title" title={t('about.title')} note={t('about.note')} />
        </div>

        <div className={styles.cards}>
          {isError && <LoadError onRetry={() => void refetch()} />}
          {!profile && !isError && [0, 1, 2].map((i) => <Skeleton key={i} height={190} radius={4} />)}
          {profile?.aboutCards.map((card, i) => (
            <m.div
              key={card.id}
              className={`${styles.cardWrap} ${i === 0 ? styles.first : ''}`}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
            >
              <Stamp
                color={COLORS[i % COLORS.length]}
                tilt={TILTS[i % TILTS.length]}
                className={styles.card}
                innerClassName={`${styles.cardInner} ${COLORS[i % 3] === 'var(--pink)' ? styles.onPink : ''}`}
              >
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.text}</p>
              </Stamp>
              {i === 0 && <Star size={34} className={styles.cardStar} />}
              <Heart size={30} className={styles.cardHeart} color="var(--bow)" />
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILL_ICONS: Record<SkillCategory, IconName> = {
  BACKEND: 'database',
  FRONTEND: 'grid',
  MOBILE: 'phone',
  DATA_BI: 'chart',
  POWER_PLATFORM: 'flow',
  TOOLS_DESIGN: 'tool',
};

const cardIn = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Skills() {
  const { t } = useTranslation();
  const { data: groups, isError, refetch } = useSkills();
  const reduce = useReducedMotion();

  return (
    <section className={`container ${styles.skills}`} aria-labelledby="skills-title">
      <div className={styles.skillsHead}>
        <SectionHeading id="skills-title" title={t('skills.title')} note={t('skills.note')} size="md" />
        <p className={styles.skillsIntro}>{t('skills.intro')}</p>
      </div>
      {isError && <LoadError onRetry={() => void refetch()} />}

      {/* Une petite carte par catégorie : on parcourt d'un coup d'œil */}
      <m.ul
        className={styles.toolGrid}
        initial={reduce ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.08 } } }}
      >
        {!groups && !isError && [0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} height={150} radius={20} />)}
        {groups?.map((group, i) => (
          <m.li key={group.category} variants={cardIn} className={styles.toolWrap}>
            <div className={`${styles.tool} ${styles[`tone${i % 3}`]}`}>
              <span aria-hidden="true" className={styles.toolTape} />
              <div className={styles.toolHead}>
                <span className={styles.toolIcon}>
                  <Icon name={SKILL_ICONS[group.category]} size={20} />
                </span>
                <h3 className={styles.toolName}>{t(`skills.categories.${group.category}`)}</h3>
              </div>
              <ul className={styles.toolChips}>
                {group.skills.map((skill) => (
                  <li key={skill.id} className={styles.chip}>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </m.li>
        ))}
      </m.ul>
    </section>
  );
}
