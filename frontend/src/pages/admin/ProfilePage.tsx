import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useFieldArray, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { useAdminProfile } from '../../hooks/useAdmin';
import type { AdminProfile } from '../../types';
import { AdminHeader } from '../../components/admin/AdminLayout';
import { errorText, useToast } from '../../components/admin/Feedback';
import {
  countMissingEn,
  Field,
  FileField,
  ForLang,
  LangTabs,
  SwitchRow,
} from '../../components/admin/Fields';
import { Icon } from '../../components/ui/Icon';
import s from '../../components/admin/Admin.module.css';

const text = (max: number) => z.string().trim().max(max, `${max} caractères maximum.`);
const url = z
  .string()
  .trim()
  .refine(
    (v) => v === '' || /^https?:\/\/\S+$/.test(v),
    'Adresse invalide : elle doit commencer par https://',
  );

const schema = z.object({
  fullName: text(120).min(1, 'Indique ton nom.'),
  titleFr: text(120).min(1, 'Indique ton titre.'),
  titleEn: text(120),
  taglineFr: text(300),
  taglineEn: text(300),
  locationFr: text(120),
  locationEn: text(120),
  photoUrl: z.string().nullable(),
  email: z.email('Adresse email invalide.'),
  linkedinUrl: url,
  githubUrl: url,
  cvUrlFr: z.string().nullable(),
  cvUrlEn: z.string().nullable(),
  availableForWork: z.boolean(),
  aboutCards: z
    .array(
      z.object({
        id: z.number(),
        displayOrder: z.number(),
        titleFr: text(80).min(1, 'Titre obligatoire.'),
        titleEn: text(80),
        textFr: text(600).min(1, 'Texte obligatoire.'),
        textEn: text(600),
      }),
    )
    .max(3),
});

function ProfileForm({ profile }: { profile: AdminProfile }) {
  const { save } = useAdminProfile();
  const toast = useToast();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isDirty },
  } = useForm<AdminProfile>({ resolver: zodResolver(schema), defaultValues: profile });

  const cards = useFieldArray({ control, name: 'aboutCards', keyName: 'key' });
  const values = useWatch({ control }) as AdminProfile;

  const missing = countMissingEn([
    [values.titleFr, values.titleEn],
    [values.taglineFr, values.taglineEn],
    [values.locationFr, values.locationEn],
    ...values.aboutCards.flatMap(
      (c) =>
        [
          [c.titleFr, c.titleEn],
          [c.textFr, c.textEn],
        ] as [string, string][],
    ),
  ]);

  const onSubmit = (data: AdminProfile) => {
    const ordered = { ...data, aboutCards: data.aboutCards.map((c, i) => ({ ...c, displayOrder: i })) };
    save.mutate(ordered, {
      onSuccess: (saved) => {
        reset(saved);
        toast.success('Profil enregistré. Le site est à jour.');
      },
      onError: (error) => toast.error(null, errorText(error)),
    });
  };

  return (
    <form
      className={`${s.form} ${s.panel}`}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      style={{ maxWidth: 860 }}
    >
      <div className={s.section} style={{ borderTop: 0, paddingTop: 0 }}>
        <h2 className={s.sectionTitle}>Identité</h2>
        <div className={s.grid2}>
          <Field label="Nom complet" required error={errors.fullName?.message}>
            {(p) => <input autoComplete="name" {...p} {...register('fullName')} />}
          </Field>
          <Field label="Email de contact" required error={errors.email?.message}>
            {(p) => <input type="email" {...p} {...register('email')} />}
          </Field>
        </div>
        <Controller
          control={control}
          name="photoUrl"
          render={({ field }) => (
            <FileField
              label="Photo"
              accept="image"
              value={field.value}
              onChange={field.onChange}
              hint="Portrait vertical conseillé (4:5). JPEG, PNG ou WebP, 5 Mo maximum."
            />
          )}
        />
        <Controller
          control={control}
          name="availableForWork"
          render={({ field }) => (
            <SwitchRow
              label="Ouverte aux opportunités"
              hint="Affiche la mention sous la présentation."
              checked={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <div className={s.section}>
        <h2 className={s.sectionTitle}>Textes du site</h2>
        <LangTabs missingEn={missing} frHasError={Boolean(errors.titleFr || errors.aboutCards)}>
          <div className={s.form}>
            <ForLang lang="fr">
              <div className={s.form}>
                <Field
                  label="Titre"
                  required
                  error={errors.titleFr?.message}
                  hint="Ex. « Développeuse full stack »."
                >
                  {(p) => <input {...p} {...register('titleFr')} />}
                </Field>
                <Field label="Accroche" hint="La phrase sous ton nom, sur l’accueil.">
                  {(p) => <textarea rows={3} {...p} {...register('taglineFr')} />}
                </Field>
                <Field label="Lieu">{(p) => <input {...p} {...register('locationFr')} />}</Field>
              </div>
            </ForLang>
            <ForLang lang="en">
              <div className={s.form}>
                <Field label="Title">{(p) => <input lang="en" {...p} {...register('titleEn')} />}</Field>
                <Field label="Tagline">
                  {(p) => <textarea lang="en" rows={3} {...p} {...register('taglineEn')} />}
                </Field>
                <Field label="Location">
                  {(p) => <input lang="en" {...p} {...register('locationEn')} />}
                </Field>
              </div>
            </ForLang>

            <h3 className={s.sectionTitle} style={{ marginTop: 8 }}>
              Cartes « À propos »
            </h3>
            {cards.fields.map((card, i) => (
              <div key={card.key} className={s.repeat}>
                <div className={s.repeatHead}>
                  Carte {i + 1}
                  <div className={s.repeatTools}>
                    <button
                      type="button"
                      className={s.iconBtn}
                      aria-label={`Monter la carte ${i + 1}`}
                      disabled={i === 0}
                      onClick={() => cards.move(i, i - 1)}
                    >
                      <span style={{ transform: 'rotate(-90deg)', display: 'inline-flex' }}>
                        <Icon name="arrowRight" size={16} />
                      </span>
                    </button>
                    <button
                      type="button"
                      className={s.iconBtn}
                      aria-label={`Descendre la carte ${i + 1}`}
                      disabled={i === cards.fields.length - 1}
                      onClick={() => cards.move(i, i + 1)}
                    >
                      <span style={{ transform: 'rotate(90deg)', display: 'inline-flex' }}>
                        <Icon name="arrowRight" size={16} />
                      </span>
                    </button>
                    <button
                      type="button"
                      className={s.iconBtn}
                      aria-label={`Retirer la carte ${i + 1}`}
                      onClick={() => cards.remove(i)}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                </div>
                <ForLang lang="fr">
                  <div className={s.form}>
                    <Field label="Titre" required error={errors.aboutCards?.[i]?.titleFr?.message}>
                      {(p) => <input {...p} {...register(`aboutCards.${i}.titleFr`)} />}
                    </Field>
                    <Field label="Texte" required error={errors.aboutCards?.[i]?.textFr?.message}>
                      {(p) => <textarea rows={3} {...p} {...register(`aboutCards.${i}.textFr`)} />}
                    </Field>
                  </div>
                </ForLang>
                <ForLang lang="en">
                  <div className={s.form}>
                    <Field label="Title">
                      {(p) => <input lang="en" {...p} {...register(`aboutCards.${i}.titleEn`)} />}
                    </Field>
                    <Field label="Text">
                      {(p) => <textarea lang="en" rows={3} {...p} {...register(`aboutCards.${i}.textEn`)} />}
                    </Field>
                  </div>
                </ForLang>
              </div>
            ))}
            {cards.fields.length < 3 && (
              <button
                type="button"
                className={s.btnSoft}
                style={{ alignSelf: 'flex-start' }}
                onClick={() =>
                  cards.append({
                    id: Date.now(),
                    displayOrder: cards.fields.length,
                    titleFr: '',
                    titleEn: '',
                    textFr: '',
                    textEn: '',
                  })
                }
              >
                <Icon name="plus" size={16} />
                Ajouter une carte
              </button>
            )}
          </div>
        </LangTabs>
      </div>

      <div className={s.section}>
        <h2 className={s.sectionTitle}>Liens et CV</h2>
        <div className={s.grid2}>
          <Field label="LinkedIn" error={errors.linkedinUrl?.message} hint="Lien masqué si vide.">
            {(p) => (
              <input
                type="url"
                placeholder="https://www.linkedin.com/in/…"
                {...p}
                {...register('linkedinUrl')}
              />
            )}
          </Field>
          <Field label="GitHub" error={errors.githubUrl?.message} hint="Lien masqué si vide.">
            {(p) => <input type="url" placeholder="https://github.com/…" {...p} {...register('githubUrl')} />}
          </Field>
        </div>
        <div className={s.grid2}>
          <Controller
            control={control}
            name="cvUrlFr"
            render={({ field }) => (
              <FileField label="CV en français" accept="pdf" value={field.value} onChange={field.onChange} />
            )}
          />
          <Controller
            control={control}
            name="cvUrlEn"
            render={({ field }) => (
              <FileField
                label="CV en anglais"
                accept="pdf"
                value={field.value}
                onChange={field.onChange}
                hint="Facultatif : le CV français est proposé sinon."
              />
            )}
          />
        </div>
      </div>

      <div className={s.formActions}>
        <button type="button" className={s.btnGhost} disabled={!isDirty} onClick={() => reset(profile)}>
          Annuler les changements
        </button>
        <button type="submit" className={s.btnSave} disabled={save.isPending}>
          {save.isPending ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const { profile } = useAdminProfile();

  return (
    <>
      <AdminHeader title="Profil" />
      {profile.isPending && <p className={s.muted}>Chargement…</p>}
      {profile.isError && (
        <p className={s.fieldError}>
          Le profil n’a pas pu être chargé.{' '}
          <button type="button" className={s.btnText} onClick={() => void profile.refetch()}>
            Réessayer
          </button>
        </p>
      )}
      {profile.data && <ProfileForm profile={profile.data} />}
    </>
  );
}
