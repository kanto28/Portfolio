import { m, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useEducation, useExperiences } from '../../../hooks/usePublic';
import { useLang } from '../../../hooks/useLang';
import { formatPeriod } from '../../../lib/format';
import { Flower } from '../../../components/decor/Decor';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { LoadError, Skeleton } from '../../../components/ui/Feedback';
import styles from './Experience.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const { t } = useTranslation();
  const lang = useLang();
  const reduce = useReducedMotion();
  const { data: experiences, isError, refetch } = useExperiences();
  const { data: education } = useEducation();

  return (
    <section id="experience" className={`container ${styles.section}`} aria-labelledby="experience-title">
      <div className={styles.side}>
        <SectionHeading
          id="experience-title"
          title={t('experience.title')}
          note={t('experience.note')}
          squiggle
        />
        <Flower size={70} leafSide="right" className={styles.flower} />
      </div>

      <div className={styles.content}>
        {isError && <LoadError onRetry={() => void refetch()} />}
        {!experiences && !isError && <Skeleton height={260} radius={22} />}

        {experiences && (
          <ol className={styles.timeline}>
            {experiences.map((exp, i) => {
              const last = i === experiences.length - 1;
              return (
                <m.li
                  key={exp.id}
                  className={styles.item}
                  initial={reduce ? false : { opacity: 0, x: 70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <div className={styles.rail} aria-hidden="true">
                    {/* L'apparition est sur le parent, le survol sur la pastille */}
                    <m.span
                      className={styles.dotWrap}
                      initial={reduce ? false : { scale: 0 }}
                      whileInView={{ scale: [0, 1.5, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.25 }}
                    >
                      <span className={`${styles.dot} ${exp.current ? styles.dotLive : ''}`} />
                    </m.span>
                    {!last && (
                      <m.span
                        className={styles.line}
                        initial={reduce ? false : { scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
                      />
                    )}
                  </div>

                  <div className={styles.body}>
                    <p className={styles.date}>
                      {formatPeriod(exp.startDate, exp.endDate, t('experience.present'), lang)}
                      {exp.current && (
                        <span className={styles.live}>
                          <span aria-hidden="true" className={styles.liveDot} />
                          {t('experience.current')}
                        </span>
                      )}
                    </p>
                    <h3 className={styles.position}>{exp.position}</h3>
                    <p className={styles.org}>
                      {exp.organization}
                      {exp.location && <span className={styles.place}>, {exp.location}</span>}
                    </p>
                    <p className={styles.desc}>{exp.description}</p>
                    {exp.technologies.length > 0 && (
                      <ul className={styles.tags}>
                        {exp.technologies.map((tech, j) => (
                          <m.li
                            key={tech}
                            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.6 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1], delay: 0.4 + j * 0.08 }}
                          >
                            {tech}
                          </m.li>
                        ))}
                      </ul>
                    )}
                  </div>
                </m.li>
              );
            })}
          </ol>
        )}

        {education && education.length > 0 && (
          <div className={styles.education}>
            <h3 className={styles.eduTitle}>{t('experience.educationTitle')}</h3>
            <ul className={styles.eduList}>
              {education.map((edu) => (
                <li key={edu.id} className={styles.eduItem}>
                  <span className={styles.eduYears}>
                    {edu.startYear}
                    {edu.endYear && edu.endYear !== edu.startYear ? `–${edu.endYear}` : ''}
                  </span>
                  <span className={styles.eduDegree}>{edu.degree}</span>
                  <span className={styles.eduSchool}>{edu.school}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
