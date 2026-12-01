import type { ApiError } from '../types';

/** Erreur unique côté frontend, quelle que soit la source (API ou démo). */
export class HttpError extends Error implements ApiError {
  status: number;
  errors?: Record<string, string>;

  constructor(status: number, message: string, errors?: Record<string, string>) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.errors = errors;
  }
}

export function isNotFound(error: unknown): boolean {
  return error instanceof HttpError && error.status === 404;
}

export const AUTH_EXPIRED_EVENT = 'auth:expired';
export const TOKEN_KEY = 'admin-token';

export const UPLOAD_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
export const UPLOAD_MAX_BYTES = 5 * 1024 * 1024;
