import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { FALLBACK_BRAND_PAGES, SITE, tr } from '../data/site';
import type { Lang, Project, ProjectDoc } from '../types';
import { setScrollLocked } from './motion';
import { withViewTransition } from './transitions';

interface DrawerElements {
  drawer: HTMLElement;
  doc: HTMLElement;
  closeBtn: HTMLButtonElement;
}

let pdfWorkerConfigured = false;
let lastFocusedEl: HTMLElement | null = null;
let activeRenderToken = 0;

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

function buildRawUrl(project: Project, file: string): string {
  return new URL(`${project.dir}${file}`, `${project.repo}/raw/main/`).href;
}

async function renderPdfInto(
  rawUrl: string,
  container: HTMLElement,
  lang: Lang,
  renderToken: number,
): Promise<void> {
  const [pdfjs, workerModule] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]);

  if (!pdfWorkerConfigured) {
    pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
    pdfWorkerConfigured = true;
  }

  const loadingTask = pdfjs.getDocument({ url: rawUrl, withCredentials: false });
  const pdf = await loadingTask.promise;

  if (renderToken !== activeRenderToken) {
    await loadingTask.destroy();
    return;
  }

  container.innerHTML = '';

  const availableWidth = Math.max(280, container.clientWidth || 640);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    if (renderToken !== activeRenderToken) {
      await loadingTask.destroy();
      return;
    }

    const page = await pdf.getPage(pageNum);
    const unscaledViewport = page.getViewport({ scale: 1 });
    const cssScale = availableWidth / unscaledViewport.width;
    const renderViewport = page.getViewport({ scale: cssScale * dpr });

    const figure = document.createElement('figure');
    figure.className = 'pdf-page';

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(renderViewport.width);
    canvas.height = Math.floor(renderViewport.height);
    canvas.style.width = `${Math.floor(unscaledViewport.width * cssScale)}px`;
    canvas.style.height = `${Math.floor(unscaledViewport.height * cssScale)}px`;

    const caption = document.createElement('figcaption');
    caption.className = 'pdf-cap';
    caption.textContent = `${tr(SITE.t.docPage, lang)} ${pageNum} / ${pdf.numPages}`;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      await page.render({ canvas, canvasContext: ctx, viewport: renderViewport }).promise;
    }

    figure.append(canvas, caption);
    container.appendChild(figure);
  }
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
    if (!drawer.classList.contains('open')) return;
    activeRenderToken += 1;
    setScrollLocked(false);
    withViewTransition(() => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    });
    lastFocusedEl?.focus();
    lastFocusedEl = null;
  };

  closeBtn.addEventListener('click', closeDrawer);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  const openDocument = async (project: Project, index: number) => {
    const lang = getLang();
    const docEntry = project.docs[index];
    if (!docEntry) return;

    const title = tr(docEntry.title, lang);
    const githubUrl = buildGithubBlobUrl(project, docEntry.file);
    const rawUrl = buildRawUrl(project, docEntry.file);
    const token = ++activeRenderToken;

    const headerHtml = `
      <div class="doc-bar">
        <button class="btn" id="doc-back" type="button">← ${tr(SITE.t.back, lang)}</button>
        <a class="btn" href="${githubUrl}" target="_blank" rel="noopener">GitHub</a>
      </div>
      <h3>${title} <span class="doc-format">${docEntry.format}</span></h3>
      <div id="doc-body"><p class="doc-status">${tr(SITE.t.docLoading, lang)}</p></div>
    `;

    withViewTransition(() => {
      show(headerHtml);
    });

    const backBtn = document.getElementById('doc-back');
    backBtn?.addEventListener('click', () => openProjectDocs(project));
    backBtn?.focus();

    const bodyEl = document.getElementById('doc-body');
    if (!bodyEl) return;

    if (docEntry.format === 'PDF') {
      try {
        await renderPdfInto(rawUrl, bodyEl, lang, token);
      } catch {
        if (token !== activeRenderToken) return;
        const fallback = /brand.book/i.test(docEntry.file)
          ? FALLBACK_BRAND_PAGES[project.id]
          : undefined;
        if (fallback?.length) {
          bodyEl.innerHTML = fallback
            .map((src, i) => `<img loading="lazy" src="${src}" alt="${title} — ${i + 1}">`)
            .join('');
        } else {
          bodyEl.innerHTML = `<p class="doc-status">${tr(SITE.t.docError, lang)}</p>`;
        }
      }
      return;
    }

    try {
      const response = await fetch(rawUrl);
      if (!response.ok) throw new Error('Fetch failed');
      const markdown = await response.text();
      if (token !== activeRenderToken) return;
      const rawHtml = await marked.parse(markdown);
      bodyEl.innerHTML = DOMPurify.sanitize(rawHtml);
    } catch {
      if (token !== activeRenderToken) return;
      bodyEl.innerHTML = `<p class="doc-status">${tr(SITE.t.docError, lang)}</p>`;
    }
  };

  const openProjectDocs = (project: Project) => {
    const lang = getLang();
    if (!drawer.classList.contains('open')) {
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    activeRenderToken += 1;

    const featured = project.docs
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => Boolean(entry.featured));
    const archive = project.docs
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => !entry.featured);

    const listHtml = `
      <h2>${project.name}</h2>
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

    withViewTransition(() => {
      show(listHtml);
    });

    doc.querySelectorAll<HTMLButtonElement>('[data-doc-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.docIndex);
        void openDocument(project, idx);
      });
    });

    closeBtn.focus();
  };

  return { openProjectDocs, closeDrawer };
}
