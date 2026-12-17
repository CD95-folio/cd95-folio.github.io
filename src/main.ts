import '@fontsource-variable/lora';
import './styles/main.css';

import { SITE, tr } from './data/site';
import { initContact } from './modules/contact';
import { initDocs } from './modules/docs';
import { getStoredLang, saveLang } from './modules/lang';
import { animateAreaItems, initMotion, refreshMotion, scrollToAreaIndex, scrollToSection } from './modules/motion';
import { initPortraitWebGL } from './modules/portrait';
import { withViewTransition } from './modules/transitions';
import type { Lang, Project } from './types';

let lang: Lang = getStoredLang();
let activeAreaIndex = 0;

const getLang = (): Lang => lang;

const stage = document.querySelector<HTMLElement>('.stage');
const portraitImg = document.querySelector<HTMLImageElement>('img.me');
const portraitController =
  stage && portraitImg
    ? initPortraitWebGL(stage, portraitImg)
    : { setScrollBlur: () => {}, destroy: () => {} };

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

function render(): void {
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => {
    const key = el.dataset.t as keyof typeof SITE.t | undefined;
    if (key && SITE.t[key]) {
      el.textContent = tr(SITE.t[key], lang);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-label-t]').forEach((el) => {
    const key = el.dataset.labelT as keyof typeof SITE.t | undefined;
    if (key && SITE.t[key]) {
      const label = tr(SITE.t[key], lang);
      el.setAttribute('aria-label', label);
      el.dataset.tip = label;
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-p]').forEach((el) => {
    const key = el.dataset.p as keyof typeof SITE.t | undefined;
    if (key && SITE.t[key]) {
      el.placeholder = tr(SITE.t[key], lang);
    }
  });

  const msgTextarea = document.querySelector<HTMLTextAreaElement>('#msg textarea');
  if (msgTextarea && (!msgTextarea.value || msgTextarea.dataset.prefilled === 'true')) {
    msgTextarea.value = tr(SITE.t.pre, lang);
    msgTextarea.dataset.prefilled = 'true';
  }

  const areasTabs = document.getElementById('areas-tabs');
  const areasContainer = document.getElementById('areas');

  if (areasTabs) {
    areasTabs.innerHTML = SITE.areas
      .map(
        (area, idx) =>
          `<button class="area-tab" type="button" role="tab" aria-selected="${String(
            idx === activeAreaIndex,
          )}" data-area-index="${idx}">${tr(area.title, lang)}</button>`,
      )
      .join('');

    areasTabs.querySelectorAll<HTMLButtonElement>('.area-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.areaIndex);
        setActiveArea(idx);
        scrollToAreaIndex(idx);
      });
    });
  }

  if (areasContainer) {
    const totalStr = String(SITE.areas.length).padStart(2, '0');
    const activeCount = `${String(activeAreaIndex + 1).padStart(2, '0')} / ${totalStr}`;
    areasContainer.innerHTML = `
      <div class="areas-counter-bar" aria-hidden="true">
        <span class="area-index is-shown" id="area-desktop-counter">${activeCount}</span>
      </div>
      ${SITE.areas
        .map(
          (area, idx) => `
            <article class="${idx === activeAreaIndex ? 'is-active' : ''}">
              <span class="area-index" aria-hidden="true">${String(idx + 1).padStart(2, '0')} / ${totalStr}</span>
              <h3>${tr(area.title, lang)}</h3>
              <ul>${area.items.map((item) => `<li>${tr(item, lang)}</li>`).join('')}</ul>
            </article>
          `,
        )
        .join('')}
    `;
  }

  const projectsContainer = document.getElementById('projects');
  if (projectsContainer) {
    projectsContainer.innerHTML = SITE.projects
      .map((project: Project) => {
        const logoHtml =
          project.id === 'mip'
            ? `<img class="mip-lockup" src="/assets/mip-lockup.svg" alt="${project.name}">`
            : `<img class="logo" src="/assets/wf.ico" alt="${project.name}">`;

        return `
          <article class="project ${project.id}">
            ${logoHtml}
            <div>
              <h3>${project.name}</h3>
              <p class="project-badges">${tr(project.badges, lang)}</p>
              <p>${tr(project.text, lang)}</p>
              <div class="actions">
                <a class="btn main" href="${project.url}" target="_blank" rel="noopener">${tr(SITE.t.visit, lang)}</a>
                <a class="btn" href="${project.repo}" target="_blank" rel="noopener">Repository</a>
                <button class="btn" type="button" data-docs="${project.id}">${tr(SITE.t.docs, lang)} (${project.docs.length})</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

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
