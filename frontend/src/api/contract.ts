// Ce que le frontend attend de l'API.
// Deux implémentations : `real.ts` (Spring Boot via Axios) et `mock/` (données de test).

import type {
  AdminEducation,
  AdminExperience,
  AdminProfile,
  AdminProject,
  AdminSkill,
  ContactMessage,
  ContactPayload,
  Draft,
  Education,
  Experience,
  Lang,
  Profile,
  ProjectCategory,
  ProjectDetail,
  ProjectSummary,
  ReorderType,
  SkillGroup,
} from '../types';

export interface ProjectQuery {
  featured?: boolean;
  category?: ProjectCategory;
}

export interface PublicApi {
  getProfile(lang: Lang): Promise<Profile>;
  getExperiences(lang: Lang): Promise<Experience[]>;
  getEducation(lang: Lang): Promise<Education[]>;
  getSkills(lang: Lang): Promise<SkillGroup[]>;
  getProjects(lang: Lang, query?: ProjectQuery): Promise<ProjectSummary[]>;
  getProject(slug: string, lang: Lang): Promise<ProjectDetail>;
  sendContact(payload: ContactPayload): Promise<void>;
}

export interface Resource<T extends { id: number }> {
  list(): Promise<T[]>;
  create(data: Draft<T>): Promise<T>;
  update(id: number, data: Draft<T>): Promise<T>;
  remove(id: number): Promise<void>;
}

export interface AdminApi {
  login(email: string, password: string): Promise<{ token: string }>;
  getProfile(): Promise<AdminProfile>;
  updateProfile(data: AdminProfile): Promise<AdminProfile>;
  experiences: Resource<AdminExperience>;
  projects: Resource<AdminProject>;
  skills: Resource<AdminSkill>;
  education: Resource<AdminEducation>;
  reorder(type: ReorderType, ids: number[]): Promise<void>;
  getMessages(): Promise<ContactMessage[]>;
  setMessageRead(id: number, read: boolean): Promise<void>;
  deleteMessage(id: number): Promise<void>;
  upload(file: File): Promise<{ url: string }>;
}
