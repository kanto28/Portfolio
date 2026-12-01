import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import {
  Controller,
  useFieldArray,
  useForm,
  useWatch,
  type Control,
  type UseFormRegister,
} from 'react-hook-form';
import { z } from 'zod';
import { useCrud } from '../../hooks/useAdmin';
import { SLUG_PATTERN, slugify } from '../../lib/format';
import {
  FEATURE_ICONS,
  PROJECT_CATEGORIES,
  type AdminProject,
  type Draft,
  type FeatureIcon,
  type ProjectCategory,
} from '../../types';
import {
  CrudPage,
  FormActions,
  VisibilityBadge,
  type FormRenderProps,
} from '../../components/admin/CrudPage';
import {
  countMissingEn,
  Field,
  FileField,
  ForLang,
  LangTabs,
  SwitchRow,
  TagInput,
} from '../../components/admin/Fields';
import { Icon } from '../../components/ui/Icon';
import s from '../../components/admin/Admin.module.css';

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  WEB: 'Web',
  MOBILE: 'Mobile',
  DATA: 'Data & BI',
  POWER_PLATFORM: 'Power Platform',
};

const ICON_LABELS: Record<FeatureIcon, string> = {
  box: 'Boîte',
  swap: 'Échange',
  qr: 'QR code',
  shield: 'Bouclier',
  chart: 'Graphique',
  user: 'Utilisateur',
  phone: 'Téléphone',
  spark: 'Étincelle',
  database: 'Base de données',
  flow: 'Flux',
  search: 'Recherche',
  lock: 'Cadenas',
};

const text = (max: number) => z.string().trim().max(max, `${max} caractères maximum.`);
const url = z
  .string()
  .trim()
  .refine(
    (v) => v === '' || /^https?:\/\/\S+$/.test(v),
    'Adresse invalide : elle doit commencer par https://',
  );

const schema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, 'Indique le slug.')
    .regex(SLUG_PATTERN, 'Minuscules, chiffres et tirets uniquement (ex. asset-management).'),
  titleFr: text(120).min(1, 'Indique le titre.'),
  titleEn: text(120),
  badgeFr: text(40),
  badgeEn: text(40),
  categories: z
    .array(z.enum(PROJECT_CATEGORIES as [ProjectCategory, ...ProjectCategory[]]))
    .min(1, 'Choisis au moins une catégorie.'),
  taglineFr: text(300),
  taglineEn: text(300),
  shortDescriptionFr: text(300),
  shortDescriptionEn: text(300),
  stack: z.array(z.string()),
  roleFr: text(120),
  roleEn: text(120),
  periodFr: text(60),
  periodEn: text(60),
  contextLabelFr: text(120),
  contextLabelEn: text(120),
  statusFr: text(80),
  statusEn: text(80),
  contextTextFr: text(5000),
  contextTextEn: text(5000),
  quoteFr: text(300),
  quoteEn: text(300),
  architectureSteps: z.array(
    z.object({
      titleFr: text(80).min(1, 'Titre obligatoire.'),
      titleEn: text(80),
      subtitleFr: text(200),
      subtitleEn: text(200),
    }),
  ),
  features: z.array(
    z.object({
      id: z.number().optional(),
      icon: z.enum(FEATURE_ICONS as [FeatureIcon, ...FeatureIcon[]]),
      titleFr: text(100).min(1, 'Titre obligatoire.'),
      titleEn: text(100),
      descriptionFr: text(400),
      descriptionEn: text(400),
    }),
  ),
  challenges: z.array(
    z.object({
      id: z.number().optional(),
      titleFr: text(120).min(1, 'Titre obligatoire.'),
      titleEn: text(120),
      descriptionFr: text(600),
      descriptionEn: text(600),
    }),
  ),
  images: z.array(
    z.object({
      id: z.number().optional(),
      url: z.string().min(1, 'Ajoute une image.'),
      captionFr: text(80),
      captionEn: text(80),
    }),
  ),
  coverImageUrl: z.string().nullable(),
  codeUrl: url,
  demoUrl: url,
  featured: z.boolean(),
  visible: z.boolean(),
});

type Values = Draft<AdminProject>;

const EMPTY: Values = {
  slug: '',
  titleFr: '',
  titleEn: '',
  badgeFr: '',
  badgeEn: '',
  categories: [],
  taglineFr: '',
  taglineEn: '',
  shortDescriptionFr: '',
  shortDescriptionEn: '',
  stack: [],
  roleFr: '',
  roleEn: '',
  periodFr: '',
  periodEn: '',
  contextLabelFr: '',
  contextLabelEn: '',
  statusFr: '',
  statusEn: '',
  contextTextFr: '',
  contextTextEn: '',
  quoteFr: '',
  quoteEn: '',
  architectureSteps: [],
  features: [],
  challenges: [],
  images: [],
  coverImageUrl: null,
  codeUrl: '',
  demoUrl: '',
  featured: false,
  visible: true,
};

/** Paires FR / EN simples, affichées selon l'onglet actif. */
const TEXT_FIELDS: { name: string; fr: string; en: string; long?: boolean; hint?: string }[] = [
  { name: 'title', fr: 'Titre', en: 'Title' },
  {
    name: 'badge',
    fr: 'Badge',
    en: 'Badge',
    hint: 'Petit mot sur la carte, ex. « Académique ». Remplacé par « Projet phare » si le projet est phare.',
  },
  {
    name: 'tagline',
    fr: 'Accroche',
    en: 'Tagline',
    long: true,
    hint: 'Une phrase sous le titre, sur la page du projet.',
  },
  {
    name: 'shortDescription',
    fr: 'Description courte',
    en: 'Short description',
    long: true,
    hint: 'Affichée sur la carte polaroid.',
  },
  { name: 'role', fr: 'Rôle', en: 'Role' },
  { name: 'period', fr: 'Période', en: 'Period' },
  {
    name: 'contextLabel',
    fr: 'Contexte (court)',
    en: 'Context (short)',
    hint: 'Ex. « Stage PNUD Madagascar ».',
  },
  { name: 'status', fr: 'Statut', en: 'Status', hint: 'Ex. « Prototype fonctionnel ».' },
  {
    name: 'contextText',
    fr: 'Texte du contexte',
    en: 'Context text',
    long: true,
    hint: 'Une ligne vide sépare deux paragraphes.',
  },
  { name: 'quote', fr: 'Citation mise en avant', en: 'Highlighted quote', long: true },
];

type Reg = UseFormRegister<Values>;

/** Projet existant → valeurs du formulaire (sans id ni ordre). */
function toValues(project: AdminProject): Values {
  const { id, displayOrder, ...rest } = project;
  void id;
  void displayOrder;
  return { ...EMPTY, ...rest };
}

/** Boutons monter / descendre / retirer d'un bloc répétable. */
function RepeatTools({
  index,
  count,
  onMove,
  onRemove,
  label,
}: {
  index: number;
  count: number;
  onMove: (from: number, to: number) => void;
  onRemove: () => void;
  label: string;
}) {
  return (
    <div className={s.repeatTools}>
      <button
        type="button"
        className={s.iconBtn}
        aria-label={`Monter ${label}`}
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
      >
        <span style={{ transform: 'rotate(-90deg)', display: 'inline-flex' }}>
          <Icon name="arrowRight" size={16} />
        </span>
      </button>
      <button
        type="button"
        className={s.iconBtn}
        aria-label={`Descendre ${label}`}
        disabled={index === count - 1}
        onClick={() => onMove(index, index + 1)}
      >
        <span style={{ transform: 'rotate(90deg)', display: 'inline-flex' }}>
          <Icon name="arrowRight" size={16} />
        </span>
      </button>
      <button type="button" className={s.iconBtn} aria-label={`Retirer ${label}`} onClick={onRemove}>
        <Icon name="trash" size={16} />
      </button>
    </div>
  );
}

/** Champ FR/EN dans un bloc répétable. */
function BiInput({
  register,
  base,
  labelFr,
  labelEn,
  long,
  error,
}: {
  register: Reg;
  base: string;
  labelFr: string;
  labelEn: string;
  long?: boolean;
  error?: string;
}) {
  const fr = `${base}Fr` as Parameters<Reg>[0];
  const en = `${base}En` as Parameters<Reg>[0];
  return (
    <>
      <ForLang lang="fr">
        <Field label={labelFr} error={error}>
          {(p) =>
            long ? <textarea rows={3} {...p} {...register(fr)} /> : <input {...p} {...register(fr)} />
          }
        </Field>
      </ForLang>
      <ForLang lang="en">
        <Field label={labelEn}>
          {(p) =>
            long ? (
              <textarea lang="en" rows={3} {...p} {...register(en)} />
            ) : (
              <input lang="en" {...p} {...register(en)} />
            )
          }
        </Field>
      </ForLang>
    </>
  );
}

function FeaturesEditor({
  control,
  register,
  errors,
}: {
  control: Control<Values>;
  register: Reg;
  errors: { titleFr?: { message?: string } }[] | undefined;
}) {
  const { fields, append, remove, move } = useFieldArray({ control, name: 'features' });
  return (
    <div className={s.section}>
      <h3 className={s.sectionTitle}>Fonctionnalités</h3>
      <p className={s.sectionHint}>Cartes « Ce que fait l’application ».</p>
      {fields.map((f, i) => (
        <div key={f.id} className={s.repeat}>
          <div className={s.repeatHead}>
            Fonctionnalité {i + 1}
            <RepeatTools
              index={i}
              count={fields.length}
              onMove={move}
              onRemove={() => remove(i)}
              label={`la fonctionnalité ${i + 1}`}
            />
          </div>
          <Field label="Icône">
            {(p) => (
              <select {...p} {...register(`features.${i}.icon`)}>
                {FEATURE_ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {ICON_LABELS[icon]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <BiInput
            register={register}
            base={`features.${i}.title`}
            labelFr="Titre"
            labelEn="Title"
            error={errors?.[i]?.titleFr?.message}
          />
          <BiInput
            register={register}
            base={`features.${i}.description`}
            labelFr="Texte"
            labelEn="Text"
            long
          />
        </div>
      ))}
      <button
        type="button"
        className={s.btnSoft}
        style={{ alignSelf: 'flex-start' }}
        onClick={() =>
          append({ icon: 'box', titleFr: '', titleEn: '', descriptionFr: '', descriptionEn: '' })
        }
      >
        <Icon name="plus" size={16} />
        Ajouter une fonctionnalité
      </button>
    </div>
  );
}

function StepsEditor({
  control,
  register,
  errors,
}: {
  control: Control<Values>;
  register: Reg;
  errors: { titleFr?: { message?: string } }[] | undefined;
}) {
  const { fields, append, remove, move } = useFieldArray({ control, name: 'architectureSteps' });
  return (
    <div className={s.section}>
      <h3 className={s.sectionTitle}>Architecture</h3>
      <p className={s.sectionHint}>Les étapes du schéma, dans l’ordre (ex. React → API → PostgreSQL).</p>
      {fields.map((f, i) => (
        <div key={f.id} className={s.repeat}>
          <div className={s.repeatHead}>
            Étape {i + 1}
            <RepeatTools
              index={i}
              count={fields.length}
              onMove={move}
              onRemove={() => remove(i)}
              label={`l’étape ${i + 1}`}
            />
          </div>
          <BiInput
            register={register}
            base={`architectureSteps.${i}.title`}
            labelFr="Titre"
            labelEn="Title"
            error={errors?.[i]?.titleFr?.message}
          />
          <BiInput
            register={register}
            base={`architectureSteps.${i}.subtitle`}
            labelFr="Sous-titre"
            labelEn="Subtitle"
          />
        </div>
      ))}
      <button
        type="button"
        className={s.btnSoft}
        style={{ alignSelf: 'flex-start' }}
        onClick={() => append({ titleFr: '', titleEn: '', subtitleFr: '', subtitleEn: '' })}
      >
        <Icon name="plus" size={16} />
        Ajouter une étape
      </button>
    </div>
  );
}

function ChallengesEditor({
  control,
  register,
  errors,
}: {
  control: Control<Values>;
  register: Reg;
  errors: { titleFr?: { message?: string } }[] | undefined;
}) {
  const { fields, append, remove, move } = useFieldArray({ control, name: 'challenges' });
  return (
    <div className={s.section}>
      <h3 className={s.sectionTitle}>Défis et solutions</h3>
      {fields.map((f, i) => (
        <div key={f.id} className={s.repeat}>
          <div className={s.repeatHead}>
            Défi n°{i + 1}
            <RepeatTools
              index={i}
              count={fields.length}
              onMove={move}
              onRemove={() => remove(i)}
              label={`le défi ${i + 1}`}
            />
          </div>
          <BiInput
            register={register}
            base={`challenges.${i}.title`}
            labelFr="Titre"
            labelEn="Title"
            error={errors?.[i]?.titleFr?.message}
          />
          <BiInput
            register={register}
            base={`challenges.${i}.description`}
            labelFr="Texte"
            labelEn="Text"
            long
          />
        </div>
      ))}
      <button
        type="button"
        className={s.btnSoft}
        style={{ alignSelf: 'flex-start' }}
        onClick={() => append({ titleFr: '', titleEn: '', descriptionFr: '', descriptionEn: '' })}
      >
        <Icon name="plus" size={16} />
        Ajouter un défi
      </button>
    </div>
  );
}

function GalleryEditor({
  control,
  register,
  errors,
}: {
  control: Control<Values>;
  register: Reg;
  errors: { url?: { message?: string } }[] | undefined;
}) {
  const { fields, append, remove, move } = useFieldArray({ control, name: 'images' });
  return (
    <div className={s.section}>
      <h3 className={s.sectionTitle}>Galerie</h3>
      <p className={s.sectionHint}>Captures affichées en polaroids, avec une légende manuscrite.</p>
      {fields.map((f, i) => (
        <div key={f.id} className={s.repeat}>
          <div className={s.repeatHead}>
            Capture {i + 1}
            <RepeatTools
              index={i}
              count={fields.length}
              onMove={move}
              onRemove={() => remove(i)}
              label={`la capture ${i + 1}`}
            />
          </div>
          <Controller
            control={control}
            name={`images.${i}.url`}
            render={({ field }) => (
              <FileField
                label="Image"
                accept="image"
                value={field.value || null}
                onChange={(v) => field.onChange(v ?? '')}
              />
            )}
          />
          {errors?.[i]?.url?.message && <span className={s.fieldError}>{errors[i].url?.message}</span>}
          <BiInput register={register} base={`images.${i}.caption`} labelFr="Légende" labelEn="Caption" />
        </div>
      ))}
      <button
        type="button"
        className={s.btnSoft}
        style={{ alignSelf: 'flex-start' }}
        onClick={() => append({ url: '', captionFr: '', captionEn: '' })}
      >
        <Icon name="plus" size={16} />
        Ajouter une capture
      </button>
    </div>
  );
}

function ProjectForm({
  item,
  saving,
  onSubmit,
  onCancel,
  otherFeatured,
}: FormRenderProps<AdminProject> & { otherFeatured: number }) {
  const initial: Values = item ? toValues(item) : EMPTY;
  // Le slug suit le titre à la création, jusqu'à ce qu'on le modifie à la main.
  const [slugTouched, setSlugTouched] = useState(Boolean(item));

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: initial });

  const values = useWatch({ control }) as Values;
  const missing = countMissingEn([
    ...TEXT_FIELDS.map(
      (f) =>
        [
          values[`${f.name}Fr` as keyof Values] as string,
          values[`${f.name}En` as keyof Values] as string,
        ] as [string, string],
    ),
    ...values.features.flatMap(
      (f) =>
        [
          [f.titleFr, f.titleEn],
          [f.descriptionFr, f.descriptionEn],
        ] as [string, string][],
    ),
    ...values.challenges.flatMap(
      (c) =>
        [
          [c.titleFr, c.titleEn],
          [c.descriptionFr, c.descriptionEn],
        ] as [string, string][],
    ),
    ...values.architectureSteps.flatMap(
      (a) =>
        [
          [a.titleFr, a.titleEn],
          [a.subtitleFr, a.subtitleEn],
        ] as [string, string][],
    ),
    ...values.images.map((img) => [img.captionFr, img.captionEn] as [string, string]),
  ]);

  const frError = Boolean(errors.titleFr || errors.features || errors.challenges || errors.architectureSteps);

  return (
    <form className={s.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={s.formHead}>
        <h2 className={s.formTitle}>{item ? 'Modifier le projet' : 'Nouveau projet'}</h2>
        <span className={s.formNote}>le site se met à jour tout seul</span>
      </div>

      <LangTabs missingEn={missing} frHasError={frError}>
        <div className={s.form}>
          {TEXT_FIELDS.map((f) => {
            const fr = `${f.name}Fr` as keyof Values;
            const en = `${f.name}En` as keyof Values;
            const error = (errors[fr] as { message?: string } | undefined)?.message;
            return (
              <div key={f.name}>
                <ForLang lang="fr">
                  <Field label={f.fr} required={f.name === 'title'} error={error} hint={f.hint}>
                    {(p) =>
                      f.long ? (
                        <textarea rows={f.name === 'contextText' ? 6 : 3} {...p} {...register(fr)} />
                      ) : (
                        <input
                          {...p}
                          {...register(fr, {
                            onChange: (e) => {
                              if (f.name === 'title' && !slugTouched)
                                setValue('slug', slugify(e.target.value));
                            },
                          })}
                        />
                      )
                    }
                  </Field>
                </ForLang>
                <ForLang lang="en">
                  <Field
                    label={f.en}
                    hint={(values[fr] as string) ? `FR : ${(values[fr] as string).slice(0, 90)}` : undefined}
                  >
                    {(p) =>
                      f.long ? (
                        <textarea
                          lang="en"
                          rows={f.name === 'contextText' ? 6 : 3}
                          {...p}
                          {...register(en)}
                        />
                      ) : (
                        <input lang="en" {...p} {...register(en)} />
                      )
                    }
                  </Field>
                </ForLang>
              </div>
            );
          })}

          <div className={s.section}>
            <h3 className={s.sectionTitle}>Adresse et classement</h3>
            <Field
              label="Slug (adresse de la page)"
              required
              error={errors.slug?.message}
              hint={`/projets/${values.slug || '…'}${item ? ' · Changer le slug casse les liens déjà partagés.' : ''}`}
            >
              {(p) => <input {...p} {...register('slug', { onChange: () => setSlugTouched(true) })} />}
            </Field>
            <fieldset className={s.field} style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className={s.label}>Catégories *</legend>
              <div className={s.checks}>
                {PROJECT_CATEGORIES.map((c) => (
                  <label key={c} className={s.checkInline}>
                    <input type="checkbox" value={c} {...register('categories')} />
                    {CATEGORY_LABELS[c]}
                  </label>
                ))}
              </div>
              {errors.categories && <span className={s.fieldError}>{errors.categories.message}</span>}
            </fieldset>
            <Controller
              control={control}
              name="stack"
              render={({ field }) => (
                <TagInput label="Stack technique" value={field.value} onChange={field.onChange} />
              )}
            />
          </div>

          <div className={s.section}>
            <h3 className={s.sectionTitle}>Images et liens</h3>
            <Controller
              control={control}
              name="coverImageUrl"
              render={({ field }) => (
                <FileField
                  label="Capture principale"
                  accept="image"
                  value={field.value}
                  onChange={field.onChange}
                  hint="Sur la carte et en grand sur la page du projet. Format paysage conseillé."
                />
              )}
            />
            <div className={s.grid2}>
              <Field label="Lien vers le code" error={errors.codeUrl?.message} hint="Bouton masqué si vide.">
                {(p) => (
                  <input type="url" placeholder="https://github.com/…" {...p} {...register('codeUrl')} />
                )}
              </Field>
              <Field label="Lien vers la démo" error={errors.demoUrl?.message} hint="Bouton masqué si vide.">
                {(p) => <input type="url" placeholder="https://…" {...p} {...register('demoUrl')} />}
              </Field>
            </div>
          </div>

          <FeaturesEditor control={control} register={register} errors={errors.features as never} />
          <StepsEditor control={control} register={register} errors={errors.architectureSteps as never} />
          <ChallengesEditor control={control} register={register} errors={errors.challenges as never} />
          <GalleryEditor control={control} register={register} errors={errors.images as never} />

          <div className={s.section}>
            <Controller
              control={control}
              name="featured"
              render={({ field }) => (
                <SwitchRow
                  label="Projet phare"
                  hint={
                    field.value && otherFeatured >= 3
                      ? 'Il y a déjà 3 projets phares : seuls les 3 premiers dans l’ordre s’afficheront sur l’accueil.'
                      : `Affiché sur l’accueil (3 au maximum). Actuellement : ${otherFeatured + (field.value ? 1 : 0)} sur 3.`
                  }
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            <Controller
              control={control}
              name="visible"
              render={({ field }) => (
                <SwitchRow
                  label="Visible sur le site"
                  hint="Décoche pour garder en brouillon."
                  checked={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>
        </div>
      </LangTabs>

      <FormActions saving={saving} onCancel={onCancel} isNew={!item} />
    </form>
  );
}

export default function ProjectsAdminPage() {
  const crud = useCrud('projects');
  const all = crud.list.data ?? [];

  return (
    <CrudPage<AdminProject>
      title="Projets"
      addLabel="Ajouter un projet"
      noun="le projet"
      emptyText="Aucun projet pour l’instant."
      crud={crud}
      itemLabel={(p) => p.titleFr}
      isHidden={(p) => !p.visible}
      renderSummary={(p) => (
        <>
          <span className={s.rowTitle}>{p.titleFr}</span>
          <span className={s.rowMeta}>
            /projets/{p.slug} · {p.categories.map((c) => CATEGORY_LABELS[c]).join(', ')}
          </span>
          <span className={s.rowBadges}>
            <VisibilityBadge visible={p.visible} />
            {p.featured && <span className={`${s.badge} ${s.badgePink}`}>Phare</span>}
            {!p.titleEn && <span className={`${s.badge} ${s.badgeWarn}`}>EN manquant</span>}
          </span>
        </>
      )}
      renderForm={(props) => (
        <ProjectForm
          {...props}
          otherFeatured={all.filter((p) => p.featured && p.visible && p.id !== props.item?.id).length}
        />
      )}
    />
  );
}
