import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { IS_DEMO } from '../../api';
import { HttpError } from '../../api/errors';
import { DEMO_EMAIL, DEMO_PASSWORD } from '../../api/mock';
import { useAuth } from '../../context/AuthContext';
import { Bow, Flower, Star } from '../../components/decor/Decor';
import { PeekingCat } from '../../components/decor/Cats';
import { Field } from '../../components/admin/Fields';
import admin from '../../components/admin/Admin.module.css';
import styles from './LoginPage.module.css';

const schema = z.object({
  email: z.email('Indique une adresse email valide.'),
  password: z.string().min(1, 'Indique ton mot de passe.'),
});
type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const from = (location.state as { from?: string } | null)?.from ?? '/admin';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (isAuthenticated) return <Navigate to={from} replace />;

  const onSubmit = async ({ email, password }: FormValues) => {
    setError(null);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (e) {
      // Message volontairement générique : on ne dit pas lequel des deux est faux.
      if (e instanceof HttpError && e.status === 429) {
        setError('Trop de tentatives. Patiente une minute avant de réessayer.');
      } else if (e instanceof HttpError && e.status === 0) {
        setError('Le serveur ne répond pas. Réessaie dans quelques secondes.');
      } else {
        setError('Email ou mot de passe incorrect.');
      }
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <Bow size={70} className={styles.bow} />
        <Star size={34} className={styles.star} />
        <PeekingCat className={styles.cat} />

        <div className={styles.head}>
          <p className={`script ${styles.note}`}>espace admin</p>
          <h1 className={styles.title}>Connexion</h1>
        </div>

        <form className={admin.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <Field label="Email" error={errors.email?.message}>
            {(p) => <input type="email" autoComplete="username" autoFocus {...p} {...register('email')} />}
          </Field>
          <Field label="Mot de passe" error={errors.password?.message}>
            {(p) => (
              <input type="password" autoComplete="current-password" {...p} {...register('password')} />
            )}
          </Field>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="submit" className={`${admin.btnSave} ${styles.submit}`} disabled={isSubmitting}>
            {isSubmitting ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        {IS_DEMO && (
          <p className={styles.demo}>
            Mode démo : <strong>{DEMO_EMAIL}</strong> / <strong>{DEMO_PASSWORD}</strong>
          </p>
        )}

        <Link to="/" className={styles.back}>
          Retour au site
        </Link>
      </div>
      <Flower size={80} className={styles.flower} />
    </div>
  );
}
