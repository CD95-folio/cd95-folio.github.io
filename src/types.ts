export type Lang = 'it' | 'en';

export type BiText = readonly [it: string, en: string];

export interface SkillArea {
  id: string;
  title: BiText;
  items: readonly BiText[];
}

export type DocFormat = 'PDF' | 'MD';

export interface ProjectDoc {
  file: string;
  title: BiText;
  format: DocFormat;
  featured?: boolean;
  meta?: BiText;
}

export interface Project {
  id: 'mip' | 'wf';
  name: string;
  url: string;
  repo: string;
  badges: BiText;
  text: BiText;
  dir: string;
  docs: readonly ProjectDoc[];
}

export interface SiteStrings {
  skip: BiText;
  profile: BiText;
  projects: BiText;
  contact: BiText;
  head: BiText;
  sub: BiText;
  availabilityLine: BiText;
  write: BiText;
  book: BiText;
  areas: BiText;
  work: BiText;
  visit: BiText;
  docs: BiText;
  end: BiText;
  msg: BiText;
  name: BiText;
  mailf: BiText;
  subj: BiText;
  body: BiText;
  send: BiText;
  copyEmail: BiText;
  copiedShort: BiText;
  copied: BiText;
  mailLaunch: BiText;
  pre: BiText;
  facts: BiText;
  ai: BiText;
  privacy: BiText;
  note: BiText;
  newtab: BiText;
  close: BiText;
  back: BiText;
  docLoading: BiText;
  docError: BiText;
  docPage: BiText;
  docFeatured: BiText;
  docArchive: BiText;
  calHint: BiText;
  calLoading: BiText;
  calFallback: BiText;
}

export interface SiteData {
  email: string;
  linkedin: string;
  booking: string;
  bookingShort: string;
  showNote: boolean;
  t: SiteStrings;
  areas: readonly SkillArea[];
  projects: readonly Project[];
}

export type FallbackBrandBookPages = Record<string, readonly string[]>;
