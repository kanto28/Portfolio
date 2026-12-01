import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useCrud } from '../../hooks/useAdmin';
import { SKILL_CATEGORIES, type AdminSkill, type Draft, type SkillCategory } from '../../types';
import { CrudPage, FormActions, type FormRenderProps } from '../../components/admin/CrudPage';
import { Field } from '../../components/admin/Fields';
import s from '../../components/admin/Admin.module.css';
import styles from './SkillsPage.module.css';

const LABELS: Record<SkillCategory, string> = {
  BACKEND: 'Backend',
  FRONTEND: 'Frontend',
  MOBILE: 'Mobile',
  DATA_BI: 'Données & BI',
  POWER_PLATFORM: 'Power Platform',
  TOOLS_DESIGN: 'Outils & design',
};

const schema = z.object({
  nameFr: z.string().trim().min(1, 'Indique le nom.').max(80),
  nameEn: z.string().trim().max(80),
  category: z.enum(SKILL_CATEGORIES as [SkillCategory, ...SkillCategory[]]),
});

type Values = Draft<AdminSkill>;

function SkillForm({
  item,
  saving,
  onSubmit,
  onCancel,
  defaultCategory,
}: FormRenderProps<AdminSkill> & { defaultCategory: SkillCategory }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: item
      ? { nameFr: item.nameFr, nameEn: item.nameEn, category: item.category }
      : { nameFr: '', nameEn: '', category: defaultCategory },
  });

  return (
    <form className={s.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={s.formHead}>
        <h2 className={s.formTitle}>{item ? 'Modifier la compétence' : 'Nouvelle compétence'}</h2>
      </div>
      <div className={s.grid2}>
        <Field label="Nom (français)" required error={errors.nameFr?.message}>
          {(p) => <input {...p} {...register('nameFr')} />}
        </Field>
        <Field label="Nom (anglais)" hint="Souvent identique : laisse vide pour reprendre le français.">
          {(p) => <input lang="en" {...p} {...register('nameEn')} />}
        </Field>
      </div>
      <Field label="Catégorie" required>
        {(p) => (
          <select {...p} {...register('category')}>
            {SKILL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {LABELS[c]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <FormActions saving={saving} onCancel={onCancel} isNew={!item} />
    </form>
  );
}

export default function SkillsPage() {
  const crud = useCrud('skills');
  const [category, setCategory] = useState<SkillCategory>('BACKEND');
  const all = crud.list.data ?? [];

  return (
    <CrudPage<AdminSkill>
      title="Compétences"
      addLabel="Ajouter une compétence"
      noun="la compétence"
      emptyText="Aucune compétence dans cette catégorie."
      crud={crud}
      filter={(sk) => sk.category === category}
      listHint="Glisse les étiquettes pour changer leur ordre dans la catégorie."
      toolbar={
        <div className={styles.cats} role="group" aria-label="Catégorie affichée">
          {SKILL_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              className={`${styles.cat} ${category === c ? styles.catOn : ''}`}
              onClick={() => setCategory(c)}
            >
              {LABELS[c]}
              <span className={styles.catCount}>{all.filter((sk) => sk.category === c).length}</span>
            </button>
          ))}
        </div>
      }
      itemLabel={(sk) => sk.nameFr}
      renderSummary={(sk) => (
        <>
          <span className={s.rowTitle}>{sk.nameFr}</span>
          {sk.nameEn && sk.nameEn !== sk.nameFr && <span className={s.rowMeta}>EN : {sk.nameEn}</span>}
        </>
      )}
      renderForm={(props) => <SkillForm {...props} defaultCategory={category} />}
    />
  );
}
