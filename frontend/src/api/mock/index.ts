// Implémentation de démo : imite l'API Spring Boot avec des données
// enregistrées dans le navigateur (localStorage). Utilisée tant que VITE_API_URL est vide.

import type { AdminApi, PublicApi, Resource } from '../contract';
import { HttpError, UPLOAD_MAX_BYTES, UPLOAD_TYPES } from '../errors';
import { createSeed, type MockDb } from './seed';
import type {
  AdminProject,
  Draft,
  Lang,
  ProjectDetail,
  ProjectSummary,
  ReorderType,
  SkillGroup,
} from '../../types';
import { SKILL_CATEGORIES } from '../../types';

const STORAGE_KEY = 'portfolio-demo-db-v16';

export const DEMO_EMAIL = 'kantoandrianaivosoa28@gmail.com';
export const DEMO_PASSWORD = 'demo1234';

/* ---------- Stockage ---------- */

let cache: MockDb | null = null;

function db(): MockDb {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    cache = raw ? (JSON.parse(raw) as MockDb) : createSeed();
  } catch {
    cache = createSeed();
  }
  return cache;
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db()));
  } catch {
    throw new HttpError(507, 'Le stockage de démo du navigateur est plein. Utilise des images plus légères.');
  }
}

/** Remet les données de démo à zéro. */
export function resetDemoData() {
  cache = createSeed();
  save();
}

const delay = (ms = 220) => new Promise((resolve) => setTimeout(resolve, ms));

/** Copie pour que les composants ne modifient jamais la base directement. */
const clone = <T>(value: T): T => structuredClone(value);

/** Texte dans la langue demandée, ou le français si la traduction manque. */
const pick = (lang: Lang, fr: string, en: string) => (lang === 'en' && en.trim() ? en : fr);

const byOrder = <T extends { displayOrder: number }>(a: T, b: T) => a.displayOrder - b.displayOrder;

/* ---------- Conversion admin → public ---------- */

function toSummary(p: AdminProject, lang: Lang): ProjectSummary {
  return {
    id: p.id,
    slug: p.slug,
    title: pick(lang, p.titleFr, p.titleEn),
    badge: pick(lang, p.badgeFr, p.badgeEn) || null,
    categories: p.categories,
    tagline: pick(lang, p.taglineFr, p.taglineEn),
    shortDescription: pick(lang, p.shortDescriptionFr, p.shortDescriptionEn),
    stack: p.stack,
    coverImageUrl: p.coverImageUrl,
    featured: p.featured,
  };
}

function toDetail(p: AdminProject, lang: Lang, list: AdminProject[]): ProjectDetail {
  const index = list.findIndex((x) => x.id === p.id);
  const prev = list[index - 1];
  const next = list[index + 1];
  return {
    ...toSummary(p, lang),
    role: pick(lang, p.roleFr, p.roleEn),
    period: pick(lang, p.periodFr, p.periodEn),
    contextLabel: pick(lang, p.contextLabelFr, p.contextLabelEn),
    status: pick(lang, p.statusFr, p.statusEn),
    contextText: pick(lang, p.contextTextFr, p.contextTextEn),
    quote: pick(lang, p.quoteFr, p.quoteEn),
    architectureSteps: p.architectureSteps.map((s) => ({
      title: pick(lang, s.titleFr, s.titleEn),
      subtitle: pick(lang, s.subtitleFr, s.subtitleEn),
    })),
    features: p.features.map((f, i) => ({
      id: f.id ?? i,
      icon: f.icon,
      title: pick(lang, f.titleFr, f.titleEn),
      description: pick(lang, f.descriptionFr, f.descriptionEn),
    })),
    challenges: p.challenges.map((c, i) => ({
      id: c.id ?? i,
      title: pick(lang, c.titleFr, c.titleEn),
      description: pick(lang, c.descriptionFr, c.descriptionEn),
    })),
    images: p.images.map((img, i) => ({
      id: img.id ?? i,
      url: img.url,
      caption: pick(lang, img.captionFr, img.captionEn),
    })),
    codeUrl: p.codeUrl || null,
    demoUrl: p.demoUrl || null,
    previous: prev ? { slug: prev.slug, title: pick(lang, prev.titleFr, prev.titleEn) } : null,
    next: next ? { slug: next.slug, title: pick(lang, next.titleFr, next.titleEn) } : null,
  };
}

const visibleProjects = () =>
  db()
    .projects.filter((p) => p.visible)
    .sort(byOrder);

/* ---------- API publique ---------- */

export const mockPublicApi: PublicApi = {
  async getProfile(lang) {
    await delay();
    const p = db().profile;
    return clone({
      fullName: p.fullName,
      title: pick(lang, p.titleFr, p.titleEn),
      tagline: pick(lang, p.taglineFr, p.taglineEn),
      location: pick(lang, p.locationFr, p.locationEn),
      photoUrl: p.photoUrl,
      email: p.email,
      linkedinUrl: p.linkedinUrl || null,
      githubUrl: p.githubUrl || null,
      cvUrl: lang === 'en' ? p.cvUrlEn || p.cvUrlFr : p.cvUrlFr,
      availableForWork: p.availableForWork,
      aboutCards: [...p.aboutCards].sort(byOrder).map((c) => ({
        id: c.id,
        title: pick(lang, c.titleFr, c.titleEn),
        text: pick(lang, c.textFr, c.textEn),
      })),
    });
  },

  async getExperiences(lang) {
    await delay();
    return db()
      .experiences.filter((e) => e.visible)
      .sort(byOrder)
      .map((e) => ({
        id: e.id,
        position: pick(lang, e.positionFr, e.positionEn),
        organization: e.organization,
        location: pick(lang, e.locationFr, e.locationEn),
        startDate: e.startDate,
        endDate: e.current ? null : e.endDate,
        current: e.current,
        description: pick(lang, e.descriptionFr, e.descriptionEn),
        technologies: [...e.technologies],
      }));
  },

  async getEducation(lang) {
    await delay();
    return db()
      .education.filter((e) => e.visible)
      .sort(byOrder)
      .map((e) => ({
        id: e.id,
        degree: pick(lang, e.degreeFr, e.degreeEn),
        school: e.school,
        startYear: e.startYear,
        endYear: e.endYear,
      }));
  },

  async getSkills(lang) {
    await delay();
    const groups: SkillGroup[] = SKILL_CATEGORIES.map((category) => ({
      category,
      skills: db()
        .skills.filter((s) => s.category === category)
        .sort(byOrder)
        .map((s) => ({ id: s.id, name: pick(lang, s.nameFr, s.nameEn) })),
    }));
    return groups.filter((g) => g.skills.length > 0);
  },

  async getProjects(lang, query = {}) {
    await delay();
    let list = visibleProjects();
    if (query.category) list = list.filter((p) => p.categories.includes(query.category!));
    if (query.featured) list = list.filter((p) => p.featured).slice(0, 3);
    return list.map((p) => toSummary(p, lang));
  },

  async getProject(slug, lang) {
    await delay();
    const list = visibleProjects();
    const project = list.find((p) => p.slug === slug);
    if (!project) throw new HttpError(404, 'Projet introuvable');
    return clone(toDetail(project, lang, list));
  },

  async sendContact(payload) {
    await delay(500);
    if (payload.website) return; // robot : on ignore sans le dire
    db().messages.unshift({
      id: db().nextId++,
      name: payload.name.trim(),
      email: payload.email.trim(),
      message: payload.message.trim(),
      read: false,
      createdAt: new Date().toISOString(),
    });
    save();
  },
};

/* ---------- API admin ---------- */

type Collection = 'experiences' | 'projects' | 'skills' | 'education';

function mockResource<K extends Collection>(key: K): Resource<MockDb[K][number]> {
  type T = MockDb[K][number];
  const items = () => db()[key] as T[];

  return {
    async list() {
      await delay();
      return clone([...items()].sort(byOrder));
    },
    async create(data: Draft<T>) {
      await delay();
      checkSlug(key, data, null);
      const list = items();
      const created = {
        ...clone(data),
        id: db().nextId++,
        displayOrder: list.length ? Math.max(...list.map((i) => i.displayOrder)) + 1 : 0,
      } as T;
      list.push(created);
      save();
      return clone(created);
    },
    async update(id: number, data: Draft<T>) {
      await delay();
      const list = items();
      const index = list.findIndex((i) => i.id === id);
      if (index < 0) throw new HttpError(404, 'Élément introuvable');
      checkSlug(key, data, id);
      list[index] = { ...clone(data), id, displayOrder: list[index].displayOrder } as T;
      save();
      return clone(list[index]);
    },
    async remove(id: number) {
      await delay();
      (db()[key] as T[]) = items().filter((i) => i.id !== id) as MockDb[K];
      save();
    },
  };
}

/** Règle métier : un slug de projet est unique. */
function checkSlug(key: Collection, data: unknown, id: number | null) {
  if (key !== 'projects') return;
  const slug = (data as AdminProject).slug;
  if (db().projects.some((p) => p.slug === slug && p.id !== id)) {
    throw new HttpError(400, 'Validation', { slug: 'Ce slug est déjà utilisé par un autre projet.' });
  }
}

function reorderList(type: ReorderType, ids: number[]) {
  const list =
    type === 'about-cards' ? db().profile.aboutCards : (db()[type] as { id: number; displayOrder: number }[]);
  ids.forEach((id, order) => {
    const item = list.find((i) => i.id === id);
    if (item) item.displayOrder = order;
  });
}

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new HttpError(400, 'Lecture du fichier impossible'));
    reader.readAsDataURL(file);
  });
}

export const mockAdminApi: AdminApi = {
  async login(email, password) {
    await delay(500);
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      throw new HttpError(401, 'Identifiants incorrects');
    }
    return { token: `demo.${Date.now()}` };
  },

  async getProfile() {
    await delay();
    const p = clone(db().profile);
    p.aboutCards.sort(byOrder);
    return p;
  },

  async updateProfile(data) {
    await delay();
    db().profile = clone(data);
    save();
    return clone(data);
  },

  experiences: mockResource('experiences'),
  projects: mockResource('projects'),
  skills: mockResource('skills'),
  education: mockResource('education'),

  async reorder(type, ids) {
    await delay(120);
    reorderList(type, ids);
    save();
  },

  async getMessages() {
    await delay();
    return clone([...db().messages].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  },

  async setMessageRead(id, read) {
    await delay(120);
    const message = db().messages.find((m) => m.id === id);
    if (message) message.read = read;
    save();
  },

  async deleteMessage(id) {
    await delay();
    db().messages = db().messages.filter((m) => m.id !== id);
    save();
  },

  async upload(file) {
    await delay(400);
    if (!UPLOAD_TYPES.includes(file.type)) {
      throw new HttpError(400, 'Format non accepté. Utilise JPEG, PNG, WebP ou PDF.');
    }
    if (file.size > UPLOAD_MAX_BYTES) {
      throw new HttpError(400, 'Fichier trop lourd : 5 Mo maximum.');
    }
    return { url: await readFile(file) };
  },
};
