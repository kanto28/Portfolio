import type { MouseEvent, PointerEvent, ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';
import { burst } from '../../lib/fx';
import styles from './Button.module.css';

/** Le bouton suit légèrement la souris (effet « magnétique »). */
function onMagnetMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
  const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
  el.style.setProperty('--mx', `${dx * 5}px`);
  el.style.setProperty('--my', `${dy * 4}px`);
}

function onMagnetLeave(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--mx', '0px');
  e.currentTarget.style.setProperty('--my', '0px');
}

/** Étincelles au clic (au centre du bouton si on l'active au clavier). */
function sparkle(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const fromKeyboard = e.clientX === 0 && e.clientY === 0;
  burst(
    fromKeyboard ? rect.left + rect.width / 2 : e.clientX,
    fromKeyboard ? rect.top + rect.height / 2 : e.clientY,
  );
}

const fx = { onPointerMove: onMagnetMove, onPointerLeave: onMagnetLeave };

type Variant = 'primary' | 'outline' | 'hero' | 'heroOutline' | 'ghost';

interface CommonProps {
  variant?: Variant;
  size?: 'md' | 'sm';
  children: ReactNode;
  className?: string;
}

type ButtonProps = CommonProps &
  (
    | { to: To; href?: never; onClick?: never; type?: never; disabled?: never }
    | { href: string; to?: never; onClick?: never; type?: never; disabled?: never; external?: boolean }
    | { to?: never; href?: never; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean }
  );

/** Bouton ou lien en forme de pilule. */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', children, className = '' } = props;
  const cls = `${styles.btn} ${styles[variant]} ${size === 'sm' ? styles.sm : ''} ${className}`;

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={cls} {...fx} onClick={sparkle}>
        {children}
      </Link>
    );
  }
  if (props.href !== undefined) {
    const external = 'external' in props && props.external;
    return (
      <a
        href={props.href}
        className={cls}
        {...fx}
        onClick={sparkle}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type={props.type ?? 'button'}
      onClick={(e) => {
        sparkle(e);
        props.onClick?.();
      }}
      disabled={props.disabled}
      className={cls}
      {...fx}
    >
      {children}
    </button>
  );
}
