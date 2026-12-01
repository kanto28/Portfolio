import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { useCrud } from '../../hooks/useAdmin';
import { formatMonth } from '../../lib/format';
import type { AdminExperience, Draft } from '../../types';
import {
  CrudPage,
  FormActions,
  VisibilityBadge,
  type FormRenderProps,
} from '../../components/admin/CrudPage';
import { countMissingEn, Field, ForLang, LangTabs, SwitchRow, TagInput } from '../../components/admin/Fields';
import s from '../../components/admin/Admin.module.css';

const month = /^\d{4}-\d{2}$/;

const schema = z
  .object({
    positionFr: z.string().trim().min(1, 'Indique le poste.').max(160),
    positionEn: z.string().trim().max(160),
    organization: z.string().trim().min(1, 'Indique l’organisation.').max(160),
    locationFr: z.string().trim().max(120),
    locationEn: z.string().trim().max(120),
    startDate: z.string().regex(month, 'Indique le mois de début.'),
    endDate: z.string().nullable(),
    current: z.boolean(),
    descriptionFr: z.string().trim().max(2000),
    descriptionEn: z.string().trim().max(2000),
    technologies: z.array(z.string()),
    visible: z.boolean(),
  })
  .superRefine((v, ctx) => {
    if (!v.current && !(v.endDate && month.test(v.endDate))) {
      ctx.addIssue({
        code: 'custom',
        path: ['endDate'],
        message: 'Indique le mois de fin, ou coche « En cours ».',
      });
    }
    if (!v.current && v.endDate && v.endDate < v.startDate) {
      ctx.addIssue({ code: 'custom', path: ['endDate'], message: 'La fin doit être après le début.' });
    }
  });

type Values = Draft<AdminExperience>;

const EMPTY: Values = {
  positionFr: '',
  positionEn: '',
  organization: '',
  locationFr: '',
  locationEn: '',
  startDate: '',
  endDate: null,
  current: false,
  descriptionFr: '',
  descriptionEn: '',
  technologies: [],
  visible: true,
};

function ExperienceForm({ item, saving, onSubmit, onCancel }: FormRenderProps<AdminExperience>) {
  const initial: Values = item ? { ...EMPTY, ...item } : EMPTY;
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: initial });

  const values = useWatch({ control }) as Values;
  const missing = countMissingEn([
    [values.positionFr, values.positionEn],
    [values.locationFr, values.locationEn],
    [values.descriptionFr, values.descriptionEn],
  ]);

  // Règle métier : la date de fin est vide quand « En cours » est coché.
  const submit = (data: Values) => onSubmit({ ...data, endDate: data.current ? null : data.endDate });

  return (
    <form className={s.form} onSubmit={handleSubmit(submit)} noValidate>
      <div className={s.formHead}>
        <h2 className={s.formTitle}>{item ? 'Modifier l’expérience' : 'Nouvelle expérience'}</h2>
        <span className={s.formNote}>le site se met à jour tout seul</span>
      </div>

      <LangTabs missingEn={missing} frHasError={Boolean(errors.positionFr)}>
        <ForLang lang="fr">
          <div className={s.form}>
            <Field label="Poste" required error={errors.positionFr?.message}>
              {(p) => <input {...p} {...register('positionFr')} />}
            </Field>
            <Field label="Lieu">{(p) => <input {...p} {...register('locationFr')} />}</Field>
            <Field label="Description">
              {(p) => <textarea rows={4} {...p} {...register('descriptionFr')} />}
            </Field>
          </div>
        </ForLang>
        <ForLang lang="en">
          <div className={s.form}>
            <Field label="Position" hint={values.positionFr ? `FR : ${values.positionFr}` : undefined}>
              {(p) => <input lang="en" {...p} {...register('positionEn')} />}
            </Field>
            <Field label="Location">{(p) => <input lang="en" {...p} {...register('locationEn')} />}</Field>
            <Field label="Description">
              {(p) => <textarea lang="en" rows={4} {...p} {...register('descriptionEn')} />}
            </Field>
          </div>
        </ForLang>
      </LangTabs>

      <div className={s.section}>
        <Field
          label="Organisation"
          required
          error={errors.organization?.message}
          hint="Nom propre : non traduit."
        >
          {(p) => <input {...p} {...register('organization')} />}
        </Field>

        <div className={s.grid3}>
          <Field label="Début" required error={errors.startDate?.message}>
            {(p) => <input type="month" {...p} {...register('startDate')} />}
          </Field>
          <Field label="Fin" error={errors.endDate?.message}>
            {(p) => (
              <input
                type="month"
                disabled={values.current}
                {...p}
                {...register('endDate', { setValueAs: (v) => (v ? v : null) })}
              />
            )}
          </Field>
          <label className={s.checkInline}>
            <input
              type="checkbox"
              {...register('current', {
                onChange: (e) => e.target.checked && setValue('endDate', null),
              })}
            />
            En cours
          </label>
        </div>

        <Controller
          control={control}
          name="technologies"
          render={({ field }) => (
            <TagInput label="Technologies" value={field.value} onChange={field.onChange} />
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

      <FormActions saving={saving} onCancel={onCancel} isNew={!item} />
    </form>
  );
}

export default function ExperiencesPage() {
  const crud = useCrud('experiences');

  return (
    <CrudPage<AdminExperience>
      title="Expériences"
      addLabel="Ajouter une expérience"
      noun="l’expérience"
      emptyText="Aucune expérience pour l’instant."
      crud={crud}
      itemLabel={(e) => e.positionFr || 'Sans titre'}
      isHidden={(e) => !e.visible}
      renderSummary={(e) => (
        <>
          <span className={s.rowTitle}>{e.positionFr || 'Sans titre'}</span>
          <span className={s.rowMeta}>
            {e.organization}
            {e.startDate &&
              ` · ${formatMonth(e.startDate, 'fr')} – ${e.current ? 'en cours' : e.endDate ? formatMonth(e.endDate, 'fr') : '?'}`}
          </span>
          <span className={s.rowBadges}>
            <VisibilityBadge visible={e.visible} />
            {e.positionFr && !e.positionEn && (
              <span className={`${s.badge} ${s.badgeWarn}`}>EN manquant</span>
            )}
          </span>
        </>
      )}
      renderForm={(props) => <ExperienceForm {...props} />}
    />
  );
}
