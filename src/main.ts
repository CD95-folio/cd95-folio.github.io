import '@fontsource-variable/lora';
import './styles/main.css';

import {
  renderAreasPanelsHtml,
  renderAreasTabsHtml,
  renderPrivacyBlocksHtml,
  renderWorkPanelsHtml,
  renderWorkTabsHtml,
} from './data/renderHtml';
import { SITE, tr } from './data/site';
import { openExternalConfirm } from './modules/confirm';
import { initContact } from './modules/contact';
import { initDocs } from './modules/docs';
import { getStoredLang, saveLang } from './modules/lang';
import {
  animateAreaItems,
  animateWorkCard,
  initMotion,
  refreshMotion,
  scrollToAreaIndex,
  scrollToSection,
  scrollToWorkIndex,
  setScrollLocked,
} from './modules/motion';
import { initPortraitWebGL } from './modules/portrait';
import { initGlassScrollbar } from './modules/scrollbar';
import { withViewTransition } from './modules/transitions';
import type { BiText, Lang } from './types';

function isBiText(value: unknown): value is BiText {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    typeof value[0] === 'string' &&
    typeof value[1] === 'string'
  );
}

let lang: Lang = getStoredLang();
let activeAreaIndex = 0;
let activeProjectIndex = 0;

const getLang = (): Lang => lang;

const stage = document.querySelector<HTMLElement>('.stage');
const portraitImg = document.querySelector<HTMLImageElement>('img.me');
const portraitController =
  stage && portraitImg
    ? initPortraitWebGL(stage, portraitImg)
    : { ready: Promise.resolve(), startEntry: () => {}, setScrollBlur: () => {}, destroy: () => {} };

const docs = initDocs(getLang);
const contact = initContact(getLang);

function setActiveArea(index: number): void {
  const changed = index !== activeAreaIndex;
  activeAreaIndex = index;
  document.querySelectorAll<HTMLButtonElement>('.area-tab').forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
  });
  document.querySelectorAll<HTMLElement>('.areas-panels article').forEach((article, i) => {
    article.classList.toggle('is-active', i === index);
  });
  const counter = document.getElementById('area-desktop-counter');
  if (counter) {
    const totalStr = String(SITE.areas.length).padStart(2, '0');
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${totalStr}`;
  }
  if (changed) {
    animateAreaItems(index);
  }
}

function setActiveProject(index: number): void {
  const changed = index !== activeProjectIndex;
  activeProjectIndex = index;
  document.querySelectorAll<HTMLButtonElement>('.work-tab').forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
  });
  document.querySelectorAll<HTMLElement>('.work-panels article.project').forEach((article, i) => {
    article.classList.toggle('is-active', i === index);
  });
  const counter = document.getElementById('work-desktop-counter');
  if (counter) {
    const totalStr = String(SITE.projects.length).padStart(2, '0');
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${totalStr}`;
  }
  if (changed) {
    animateWorkCard(index);
  }
}

function render(): void {
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => {
    const key = el.dataset.t as keyof typeof SITE.t | undefined;
    if (!key) return;
    const entry = SITE.t[key];
    if (isBiText(entry)) {
      el.textContent = tr(entry, lang);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-label-t]').forEach((el) => {
    const key = el.dataset.labelT as keyof typeof SITE.t | undefined;
    if (!key) return;
    const entry = SITE.t[key];
    if (isBiText(entry)) {
      const label = tr(entry, lang);
      el.setAttribute('aria-label', label);
      el.dataset.tip = label;
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-p]').forEach((el) => {
    const key = el.dataset.p as keyof typeof SITE.t | undefined;
    if (!key) return;
    const entry = SITE.t[key];
    if (isBiText(entry)) {
      el.placeholder = tr(entry, lang);
    }
  });

  const privacyBody = document.getElementById('privacy-dlg-body');
  if (privacyBody) {
    privacyBody.innerHTML = renderPrivacyBlocksHtml(SITE.t.privacySections, SITE.t.privacyFootnote, lang);
  }

  const msgTextarea = document.querySelector<HTMLTextAreaElement>('#msg textarea');
  if (msgTextarea && (!msgTextarea.value || msgTextarea.dataset.prefilled === 'true')) {
    msgTextarea.value = tr(SITE.t.pre, lang);
    msgTextarea.dataset.prefilled = 'true';
  }

  const areasTabs = document.getElementById('areas-tabs');
  const areasContainer = document.getElementById('areas');

  if (areasTabs) {
    areasTabs.innerHTML = renderAreasTabsHtml(SITE.areas, lang, activeAreaIndex);

    areasTabs.querySelectorAll<HTMLButtonElement>('.area-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.areaIndex);
        setActiveArea(idx);
        scrollToAreaIndex(idx);
      });
    });
  }

  if (areasContainer) {
    areasContainer.innerHTML = renderAreasPanelsHtml(SITE.areas, lang, activeAreaIndex);
  }

  const workTabs = document.getElementById('work-tabs');
  const projectsContainer = document.getElementById('projects');

  if (workTabs) {
    workTabs.innerHTML = renderWorkTabsHtml(SITE.projects, activeProjectIndex);

    workTabs.querySelectorAll<HTMLButtonElement>('.work-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.projectIndex);
        setActiveProject(idx);
        scrollToWorkIndex(idx);
      });
    });
  }

  if (projectsContainer) {
    projectsContainer.innerHTML = renderWorkPanelsHtml(
      SITE.projects,
      lang,
      tr(SITE.t.visit, lang),
      tr(SITE.t.docs, lang),
      activeProjectIndex,
    );

    projectsContainer.querySelectorAll<HTMLAnchorElement>('[data-ext]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const project = SITE.projects.find((p) => p.id === link.dataset.project);
        if (!project) return;
        const kind = link.dataset.ext;
        if (kind === 'visit') {
          let host = project.url;
          try {
            host = new URL(project.url).host;
          } catch {
            // fallback to full URL string
          }
          openExternalConfirm({
            theme: project.id,
            title: tr(SITE.t.extProjectSiteTitle, lang),
            message: tr(SITE.t.extProjectSiteMsg, lang)
              .replace('{name}', project.name)
              .replace('{host}', host),
            cancelLabel: tr(SITE.t.cancel, lang),
            confirmLabel: tr(SITE.t.visit, lang),
            closeAriaLabel: tr(SITE.t.close, lang),
            url: project.url,
            triggerEl: link,
          });
        } else if (kind === 'repo') {
          openExternalConfirm({
            theme: project.id,
            title: tr(SITE.t.extProjectRepoTitle, lang),
            message: tr(SITE.t.extProjectRepoMsg, lang).replace('{name}', project.name),
            cancelLabel: tr(SITE.t.cancel, lang),
            confirmLabel: tr(SITE.t.docLeaveGo, lang),
            closeAriaLabel: tr(SITE.t.close, lang),
            url: project.repo,
            triggerEl: link,
          });
        }
      });
    });

    projectsContainer.querySelectorAll<HTMLButtonElement>('[data-docs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const project = SITE.projects.find((p) => p.id === btn.dataset.docs);
        if (project) docs.openProjectDocs(project);
      });
    });
  }

  initMotion({
    portrait: portraitController,
    onAreaActivate: setActiveArea,
    onWorkActivate: setActiveProject,
  });
  refreshMotion();
}

const msgTextarea = document.querySelector<HTMLTextAreaElement>('#msg textarea');
msgTextarea?.addEventListener('input', () => {
  msgTextarea.dataset.prefilled = 'false';
});

document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLang: Lang = btn.dataset.lang === 'en' ? 'en' : 'it';
    if (nextLang === lang) return;
    lang = nextLang;
    saveLang(lang);
    withViewTransition(() => {
      render();
    });
  });
});

document.querySelectorAll<HTMLAnchorElement>('[data-linkedin]').forEach((anchor) => {
  anchor.href = SITE.linkedin;
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const currentLang = getLang();
    openExternalConfirm({
      theme: 'site',
      title: tr(SITE.t.extSiteTitle, currentLang),
      message: tr(SITE.t.extLinkedinMsg, currentLang),
      cancelLabel: tr(SITE.t.cancel, currentLang),
      confirmLabel: tr(SITE.t.extLinkedinGo, currentLang),
      closeAriaLabel: tr(SITE.t.close, currentLang),
      url: SITE.linkedin,
      triggerEl: anchor,
    });
  });
});

const contactSection = document.getElementById('contatti');
document.querySelectorAll<HTMLButtonElement>('[data-fab-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.fabTab === 'cal' ? 'cal' : 'msg';
    contact.activateTab(tab);
    if (contactSection) scrollToSection(contactSection);
    if (tab === 'msg') {
      const nameInput = document.querySelector<HTMLInputElement>('#msg input[name="name"]');
      setTimeout(() => nameInput?.focus({ preventScroll: true }), 450);
    }
  });
});

render();
initGlassScrollbar();

const privacyDlg = document.getElementById('privacy-dlg') as HTMLDialogElement | null;
const privacyOpenBtns = document.querySelectorAll<HTMLButtonElement>('#privacy-open, #msg-privacy-open');
const privacyCloseX = document.getElementById('privacy-dlg-x') as HTMLButtonElement | null;
const privacyCloseBtn = document.getElementById('privacy-dlg-close') as HTMLButtonElement | null;

const closePrivacyDialog = () => {
  if (!privacyDlg?.open) return;
  setScrollLocked(false);
  withViewTransition(() => {
    if (privacyDlg.open) privacyDlg.close();
  });
};

privacyOpenBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!privacyDlg) return;
    setScrollLocked(true);
    withViewTransition(() => {
      if (!privacyDlg.open) privacyDlg.showModal();
    });
  });
});

privacyCloseX?.addEventListener('click', closePrivacyDialog);
privacyCloseBtn?.addEventListener('click', closePrivacyDialog);
privacyDlg?.addEventListener('close', () => setScrollLocked(false));
privacyDlg?.addEventListener('click', (e) => {
  if (e.target === privacyDlg) closePrivacyDialog();
});

const dinoOpenBtn = document.getElementById('dino-open') as HTMLButtonElement | null;
dinoOpenBtn?.addEventListener('click', async () => {
  const { openDinoGame } = await import('./modules/dinoGame');
  openDinoGame({ getLang, triggerEl: dinoOpenBtn });
});

const fabDock = document.querySelector<HTMLElement>('.fab-dock');

window.addEventListener(
  'scroll',
  () => {
    if (!fabDock || !contactSection) return;
    const rect = contactSection.getBoundingClientRect();
    const inContactView = rect.top < window.innerHeight * 0.55 && rect.bottom > window.innerHeight * 0.45;
    fabDock.classList.toggle('on', window.scrollY > window.innerHeight * 0.5 && !inContactView);
  },
  { passive: true },
);
