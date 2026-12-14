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
let activePageObserver: IntersectionObserver | null = null;
let activeLoadingTask: { destroy: () => Promise<void> } | null = null;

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

function cleanupPdfSession(): void {
  activePageObserver?.disconnect();
  activePageObserver = null;
  if (activeLoadingTask) {
    void activeLoadingTask.destroy().catch(() => {});
    activeLoadingTask = null;
  }
}

async function renderPdfInto(
  rawUrl: string,
  container: HTMLElement,
  drawer: HTMLElement,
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
  activeLoadingTask = loadingTask;
  const pdf = await loadingTask.promise;

  if (renderToken !== activeRenderToken) {
    await loadingTask.destroy();
    return;
  }

  container.innerHTML = '';

  const availableWidth = Math.max(260, container.clientWidth || Math.min(window.innerWidth - 40, 640));
  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);

  // Measure page 1 first to pre-size all slots smoothly without exhausting mobile canvas memory
  const firstPage = await pdf.getPage(1);
  if (renderToken !== activeRenderToken) {
    await loadingTask.destroy();
    return;
  }
  const firstViewport = firstPage.getViewport({ scale: 1 });
  const defaultCssWidth = Math.floor(availableWidth);
  const defaultCssHeight = Math.floor((firstViewport.height / firstViewport.width) * availableWidth);

  const pageFigures: HTMLElement[] = [];
  const renderedPages = new Set<number>();

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    const figure = document.createElement('figure');
    figure.className = 'pdf-page';
    figure.dataset.page = String(pageNum);

    const slot = document.createElement('div');
    slot.className = 'pdf-slot';
    slot.style.minHeight = `${defaultCssHeight}px`;
    slot.textContent = `${tr(SITE.t.docPage, lang)} ${pageNum} / ${pdf.numPages}`;

    const caption = document.createElement('figcaption');
    caption.className = 'pdf-cap';
    caption.textContent = `${tr(SITE.t.docPage, lang)} ${pageNum} / ${pdf.numPages}`;

    figure.append(slot, caption);
    container.appendChild(figure);
    pageFigures.push(figure);
  }

  const renderPage = async (pageNum: number, figure: HTMLElement) => {
    if (renderedPages.has(pageNum) || renderToken !== activeRenderToken) return;
    renderedPages.add(pageNum);

    try {
      const page = await pdf.getPage(pageNum);
      if (renderToken !== activeRenderToken) return;

      const unscaledViewport = page.getViewport({ scale: 1 });
      const cssScale = defaultCssWidth / unscaledViewport.width;
      const renderViewport = page.getViewport({ scale: cssScale * dpr });

      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(renderViewport.width);
      canvas.height = Math.floor(renderViewport.height);
      canvas.style.width = `${Math.floor(unscaledViewport.width * cssScale)}px`;
      canvas.style.height = `${Math.floor(unscaledViewport.height * cssScale)}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        await page.render({ canvas, canvasContext: ctx, viewport: renderViewport }).promise;
      }

      if (renderToken !== activeRenderToken) return;
      const slot = figure.querySelector('.pdf-slot');
      slot?.replaceWith(canvas);
    } catch {
      renderedPages.delete(pageNum);
    }
  };

  activePageObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const figure = entry.target as HTMLElement;
        const pageNum = Number(figure.dataset.page);
        if (pageNum) {
          void renderPage(pageNum, figure);
          activePageObserver?.unobserve(figure);
        }
      }
    },
    {
      root: drawer,
      rootMargin: '420px 0px',
      threshold: 0.01,
    },
  );

  // Immediately render page 1, and observe all pages for lazy mobile-safe rendering
  if (pageFigures[0]) {
    void renderPage(1, pageFigures[0]);
  }
  for (let i = 1; i < pageFigures.length; i += 1) {
    activePageObserver.observe(pageFigures[i]);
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
    cleanupPdfSession();
    setScrollLocked(false);
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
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
    cleanupPdfSession();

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
        await renderPdfInto(rawUrl, bodyEl, drawer, lang, token);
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
    const wasAlreadyOpen = drawer.classList.contains('open');
    if (!wasAlreadyOpen) {
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    activeRenderToken += 1;
    cleanupPdfSession();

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

    if (wasAlreadyOpen) {
      withViewTransition(() => show(listHtml));
    } else {
      show(listHtml);
    }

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
