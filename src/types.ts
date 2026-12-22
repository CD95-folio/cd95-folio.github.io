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
  id: 'mip' | 'wf' | 'ats';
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
  sending: BiText;
  sendSuccess: BiText;
  sendError: BiText;
  sendTooFast: BiText;
  sendPrivacyRequired: BiText;
  sendValidationError: BiText;
  consentBeforeLink: BiText;
  consentLink: BiText;
  consentAfterLink: BiText;
  consentAltPrefix: BiText;
  copyEmail: BiText;
  copiedShort: BiText;
  copied: BiText;
  pre: BiText;
  facts: BiText;
  ai: BiText;
  note: BiText;
  newtab: BiText;
  close: BiText;
  docLeaveTitle: BiText;
  docLeaveMsg: BiText;
  docLeaveGo: BiText;
  extSiteTitle: BiText;
  extProjectSiteTitle: BiText;
  extProjectRepoTitle: BiText;
  extProjectSiteMsg: BiText;
  extProjectRepoMsg: BiText;
  extLinkedinMsg: BiText;
  extLinkedinGo: BiText;
  extCalendarMsg: BiText;
  extCalendarGo: BiText;
  cancel: BiText;
  docFeatured: BiText;
  docArchive: BiText;
  calHint: BiText;
  calLoading: BiText;
  calFallback: BiText;
  privacyBtn: BiText;
  privacyTitle: BiText;
  privacySections: readonly { heading: BiText; text: BiText }[];
  privacyFootnote: BiText;
  dinoBtn: BiText;
}

export interface SiteData {
  linkedin: string;
  booking: string;
  bookingShort: string;
  web3formsKey: string;
  showNote: boolean;
  t: SiteStrings;
  areas: readonly SkillArea[];
  projects: readonly Project[];
}
