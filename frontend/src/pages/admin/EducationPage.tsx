import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { useCrud } from '../../hooks/useAdmin';
import type { AdminEducation, Draft } from '../../types';
import {
  CrudPage,
  FormActions,
  VisibilityBadge,
  type FormRenderProps,
} from '../../components/admin/CrudPage';
import { countMissingEn, Field, ForLang, LangTabs, SwitchRow } from '../../components/admin/Fields';
import s from '../../components/admin/Admin.module.css';

const year = z
  .number({ error: 'Indique une année.' })
  .int()
  .min(1950, 'Année invalide.')
  .max(2100, 'Année invalide.');

const schema = z
  .object({
    degreeFr: z.string().trim().min(1, 'Indique le diplôme.').max(160),
    degreeEn: z.string().trim().max(160),
    school: z.string().trim().min(1, 'Indique l’établissement.').max(160),
    startYear: year,
    endYear: year.nullable(),
    visible: z.boolean(),
  })
  .refine((v) => v.endYear === null || v.endYear >= v.startYear, {
    path: ['endYear'],
    message: 'L’année de fin doit être après l’année de début.',
  });

type Values = Draft<AdminEducation>;

const toNumber = (v: unknown) => (v === '' || v === null || v === undefined ? null : Number(v));

function EducationForm({ item, saving, onSubmit, onCancel }: FormRenderProps<AdminEducation>) {
  const initial: Values = item
    ? {
        degreeFr: item.degreeFr,
        degreeEn: item.degreeEn,
        school: item.school,
        startYear: item.startYear,
        endYear: item.endYear,
        visible: item.visible,
      }
    : {
        degreeFr: '',
        degreeEn: '',
        school: '',
        startYear: new Date().getFullYear(),
        endYear: null,
        visible: true,
      };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: initial });

  const values = useWatch({ control }) as Values;

  return (
    <form className={s.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={s.formHead}>
        <h2 className={s.formTitle}>{item ? 'Modifier la formation' : 'Nouvelle formation'}</h2>
      </div>

      <LangTabs
        missingEn={countMissingEn([[values.degreeFr, values.degreeEn]])}
        frHasError={Boolean(errors.degreeFr)}
      >
        <ForLang lang="fr">
          <Field label="Diplôme" required error={errors.degreeFr?.message}>
            {(p) => <input {...p} {...register('degreeFr')} />}
          </Field>
        </ForLang>
        <ForLang lang="en">
          <Field label="Degree" hint={values.degreeFr ? `FR : ${values.degreeFr}` : undefined}>
            {(p) => <input lang="en" {...p} {...register('degreeEn')} />}
          </Field>
        </ForLang>
      </LangTabs>

      <div className={s.section}>
        <Field label="Établissement" required error={errors.school?.message} hint="Nom propre : non traduit.">
          {(p) => <input {...p} {...register('school')} />}
        </Field>
        <div className={s.grid2}>
          <Field label="Année de début" required error={errors.startYear?.message}>
            {(p) => (
              <input
                type="number"
                inputMode="numeric"
                {...p}
                {...register('startYear', { setValueAs: toNumber })}
              />
            )}
          </Field>
          <Field label="Année de fin" error={errors.endYear?.message} hint="Vide si en cours.">
            {(p) => (
              <input
                type="number"
                inputMode="numeric"
                {...p}
                {...register('endYear', { setValueAs: toNumber })}
              />
            )}
          </Field>
        </div>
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

export default function EducationPage() {
  const crud = useCrud('education');

  return (
    <CrudPage<AdminEducation>
      title="Formation"
      addLabel="Ajouter une formation"
      noun="la formation"
      emptyText="Aucune formation pour l’instant."
      crud={crud}
      itemLabel={(e) => e.degreeFr}
      isHidden={(e) => !e.visible}
      renderSummary={(e) => (
        <>
          <span className={s.rowTitle}>{e.degreeFr}</span>
          <span className={s.rowMeta}>
            {e.school} · {e.startYear}
            {e.endYear ? `–${e.endYear}` : ''}
          </span>
          <span className={s.rowBadges}>
            <VisibilityBadge visible={e.visible} />
            {!e.degreeEn && <span className={`${s.badge} ${s.badgeWarn}`}>EN manquant</span>}
          </span>
        </>
      )}
      renderForm={(props) => <EducationForm {...props} />}
    />
  );
}
