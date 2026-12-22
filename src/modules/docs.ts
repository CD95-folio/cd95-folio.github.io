import { SITE, tr } from '../data/site';
import type { Lang, Project, ProjectDoc } from '../types';
import { closeExternalConfirm, isExternalConfirmOpen, openExternalConfirm } from './confirm';
import { setScrollLocked } from './motion';
import { withViewTransition } from './transitions';

interface DrawerElements {
  drawer: HTMLElement;
  doc: HTMLElement;
  closeBtn: HTMLButtonElement;
}

let lastFocusedEl: HTMLElement | null = null;

function getElements(): DrawerElements {
  return {
    drawer: document.getElementById('drawer') as HTMLElement,
    doc: document.getElementById('doc') as HTMLElement,
    closeBtn: document.getElementById('dx') as HTMLButtonElement,
  };
}

function buildGithubBlobUrl(project: Project, file: string): string {
  return new URL(`${project.dir}${file}`, `${project.repo}/blob/main/`).href;
}

function renderBrandHeader(project: Project): string {
  if (project.id === 'mip') {
    return `
      <div class="doc-brand">
        <img class="doc-brand-mip" src="/assets/mip-lockup.svg" alt="${project.name}" />
        <h2 class="sr-only">${project.name}</h2>
      </div>
    `;
  }
  if (project.id === 'ats') {
    return `
      <div class="doc-brand">
        <img class="doc-brand-ats" src="/assets/cv-ats-icon.svg" alt="${project.name}" />
        <h2>${project.name}</h2>
      </div>
    `;
  }
  return `
    <div class="doc-brand">
      <img class="doc-brand-wf" src="/assets/wf.ico" alt="${project.name}" />
      <h2>${project.name}</h2>
    </div>
  `;
}

function renderDocItem(docEntry: ProjectDoc, index: number, lang: Lang): string {
  const title = tr(docEntry.title, lang);
  const metaText = docEntry.meta ? tr(docEntry.meta, lang) : '';
  return `
    <li>
      <button class="btn doc-item-btn" type="button" data-doc-index="${index}">
        <span class="doc-item-main">
          <span class="doc-item-title">${title}</span>
          ${metaText ? `<span class="doc-item-meta">${metaText}</span>` : ''}
        </span>
        <span class="doc-format">${docEntry.format}</span>
      </button>
    </li>
  `;
}

export function initDocs(getLang: () => Lang): {
  openProjectDocs: (project: Project) => void;
  closeDrawer: () => void;
} {
  const { drawer, doc, closeBtn } = getElements();

  const show = (html: string) => {
    doc.innerHTML = html;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.scrollTop = 0;
    setScrollLocked(true);
  };

  const closeDrawer = () => {
    closeExternalConfirm();
    if (!drawer.classList.contains('open')) return;
    setScrollLocked(false);
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    delete drawer.dataset.theme;
    lastFocusedEl?.focus();
    lastFocusedEl = null;
  };

  closeBtn.addEventListener('click', closeDrawer);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open') && !isExternalConfirmOpen()) {
      closeDrawer();
    }
  });

  const openProjectDocs = (project: Project) => {
    const lang = getLang();
    const wasAlreadyOpen = drawer.classList.contains('open');
    if (!wasAlreadyOpen) {
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }

    drawer.dataset.theme = project.id;

    const featured = project.docs
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => Boolean(entry.featured));
    const archive = project.docs
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => !entry.featured);

    const listHtml = `
      ${renderBrandHeader(project)}
      ${
        featured.length
          ? `<h3 class="doc-group-title">${tr(SITE.t.docFeatured, lang)}</h3>
             <ul class="doc-list">
               ${featured.map(({ entry, idx }) => renderDocItem(entry, idx, lang)).join('')}
             </ul>`
          : ''
      }
      ${
        archive.length
          ? `<h3 class="doc-group-title">${tr(SITE.t.docArchive, lang)}</h3>
             <ul class="doc-list">
               ${archive.map(({ entry, idx }) => renderDocItem(entry, idx, lang)).join('')}
             </ul>`
          : ''
      }
    `;

    if (wasAlreadyOpen) {
      withViewTransition(() => show(listHtml));
    } else {
      show(listHtml);
    }

    doc.querySelectorAll<HTMLButtonElement>('[data-doc-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.docIndex);
        const docEntry = project.docs[idx];
        if (!docEntry) return;
        const currentLang = getLang();
        const title = tr(docEntry.title, currentLang);
        openExternalConfirm({
          theme: project.id,
          title: tr(SITE.t.docLeaveTitle, currentLang),
          message: tr(SITE.t.docLeaveMsg, currentLang).replace(
            '{doc}',
            `${title} (${docEntry.format})`,
          ),
          cancelLabel: tr(SITE.t.cancel, currentLang),
          confirmLabel: tr(SITE.t.docLeaveGo, currentLang),
          closeAriaLabel: tr(SITE.t.close, currentLang),
          url: buildGithubBlobUrl(project, docEntry.file),
          triggerEl: btn,
        });
      });
    });

    closeBtn.focus();
  };

  return { openProjectDocs, closeDrawer };
}
