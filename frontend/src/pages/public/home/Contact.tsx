import { useMutation } from '@tanstack/react-query';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { burst } from '../../../lib/fx';
import { useTranslation } from 'react-i18next';
import { publicApi } from '../../../api';
import { useProfile } from '../../../hooks/usePublic';
import { Star } from '../../../components/decor/Decor';
import { PeekingCat } from '../../../components/decor/Cats';
import { Button } from '../../../components/ui/Button';
import { Icon } from '../../../components/ui/Icon';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import type { ContactPayload } from '../../../types';
import styles from './Contact.module.css';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;
const EMPTY: ContactPayload = { name: '', email: '', message: '', website: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { t } = useTranslation();
  const { data: profile } = useProfile();

  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  const submitRef = useRef<HTMLDivElement>(null);
  const send = useMutation({
    mutationFn: publicApi.sendContact,
    onSuccess: () => {
      setValues(EMPTY);
      // Petite pluie de cœurs et d'étincelles pour dire merci
      const rect = submitRef.current?.getBoundingClientRect();
      if (rect) burst(rect.left + 90, rect.top + rect.height / 2, 22);
    },
  });

  // Validation légère côté navigateur ; l'API vérifie aussi tout (Bean Validation).
  const validate = (v: ContactPayload): Errors => {
    const result: Errors = {};
    if (!v.name.trim()) result.name = t('contact.errors.name');
    if (!EMAIL.test(v.email.trim())) result.email = t('contact.errors.email');
    if (v.message.trim().length < 10) result.message = t('contact.errors.message');
    else if (v.message.length > 2000) result.message = t('contact.errors.messageMax');
    return result;
  };

  const onChange =
    (field: keyof ContactPayload) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: e.target.value };
      setValues(next);
      if (errors[field as keyof Errors]) setErrors(validate(next));
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) send.mutate(values);
  };

  const email = profile?.email ?? 'kantoandrianaivosoa28@gmail.com';

  return (
    <section id="contact" className={`container ${styles.section}`} aria-labelledby="contact-title">
      <div className={styles.block}>
        <Star size={40} className={styles.star} />
        <PeekingCat className={styles.cat} />

        <div className={styles.intro}>
          <SectionHeading
            id="contact-title"
            title={t('contact.title')}
            note={t('contact.note')}
            tone="hero"
            size="md"
          />
          <p className={styles.lead}>{t('contact.intro')}</p>
          <a href={`mailto:${email}`} className={styles.mail}>
            <Icon name="mail" />
            {email}
          </a>
          <ul className={styles.links}>
            {profile?.linkedinUrl && (
              <li>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={18} />
                  LinkedIn
                </a>
              </li>
            )}
            {profile?.githubUrl && (
              <li>
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <Icon name="github" size={18} />
                  GitHub
                </a>
              </li>
            )}
            {profile?.cvUrl && (
              <li>
                <a href={profile.cvUrl} target="_blank" rel="noreferrer" download>
                  <Icon name="file" size={18} />
                  {t('contact.cv')}
                </a>
              </li>
            )}
          </ul>
        </div>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <div className={styles.row}>
            <label className={styles.field}>
              {t('contact.name')}
              <input
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'err-name' : undefined}
                value={values.name ?? ''}
                onChange={onChange('name')}
                name="name"
              />
              {errors.name && (
                <span id="err-name" className={styles.error}>
                  {errors.name}
                </span>
              )}
            </label>
            <label className={styles.field}>
              {t('contact.email')}
              <input
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-email' : undefined}
                value={values.email ?? ''}
                onChange={onChange('email')}
                name="email"
              />
              {errors.email && (
                <span id="err-email" className={styles.error}>
                  {errors.email}
                </span>
              )}
            </label>
          </div>

          <label className={styles.field}>
            {t('contact.message')}
            <textarea
              rows={5}
              maxLength={2000}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'err-message' : undefined}
              value={values.message ?? ''}
              onChange={onChange('message')}
              name="message"
            />
            {errors.message && (
              <span id="err-message" className={styles.error}>
                {errors.message}
              </span>
            )}
          </label>

          {/* Champ piège : invisible pour les humains, rempli par les robots */}
          <label className={styles.honeypot} aria-hidden="true">
            {t('contact.honeypot')}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website ?? ''}
              onChange={onChange('website')}
              name="website"
            />
          </label>

          <div className={styles.submitRow} ref={submitRef}>
            <Button type="submit" variant="hero" disabled={send.isPending}>
              {send.isPending ? t('contact.sending') : t('contact.send')}
            </Button>
            <p className={styles.status} role="status" aria-live="polite">
              {send.isSuccess && (
                <>
                  <Icon name="check" size={18} />
                  {t('contact.sent')}
                </>
              )}
              {send.isError && t('contact.error')}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
