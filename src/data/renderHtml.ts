import type { BiText, Lang, Project, SkillArea } from '../types';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const pick = (pair: BiText, lang: Lang): string => pair[lang === 'it' ? 0 : 1];

export function renderAreasTabsHtml(
  areas: readonly SkillArea[],
  lang: Lang,
  activeIndex: number,
): string {
  return areas
    .map((area, idx) => {
      const title = escapeHtml(pick(area.title, lang));
      return `<button class="area-tab" type="button" role="tab" aria-selected="${String(
        idx === activeIndex,
      )}" data-area-index="${idx}" data-label="${title}"><span>${title}</span></button>`;
    })
    .join('');
}

export function renderAreasPanelsHtml(
  areas: readonly SkillArea[],
  lang: Lang,
  activeIndex: number,
): string {
  const totalStr = String(areas.length).padStart(2, '0');
  const activeCount = `${String(activeIndex + 1).padStart(2, '0')} / ${totalStr}`;

  return `
      <div class="areas-counter-bar" aria-hidden="true">
        <span class="area-index is-shown" id="area-desktop-counter">${activeCount}</span>
      </div>
      ${areas
        .map(
          (area, idx) => `
            <article class="${idx === activeIndex ? 'is-active' : ''}">
              <span class="area-index" aria-hidden="true">${String(idx + 1).padStart(2, '0')} / ${totalStr}</span>
              <h3>${escapeHtml(pick(area.title, lang))}</h3>
              <ul>${area.items.map((item) => `<li>${escapeHtml(pick(item, lang))}</li>`).join('')}</ul>
            </article>
          `,
        )
        .join('')}
    `;
}

export function renderWorkTabsHtml(projects: readonly Project[], activeIndex: number): string {
  return projects
    .map(
      (project, idx) =>
        `<button class="work-tab" type="button" role="tab" data-theme="${escapeHtml(project.id)}" aria-selected="${String(
          idx === activeIndex,
        )}" data-project-index="${idx}">${escapeHtml(project.name)}</button>`,
    )
    .join('');
}

export function renderWorkPanelsHtml(
  projects: readonly Project[],
  lang: Lang,
  visitLabel: string,
  docsLabel: string,
  activeIndex: number,
): string {
  const totalProjectsStr = String(projects.length).padStart(2, '0');
  const activeProjectCount = `${String(activeIndex + 1).padStart(2, '0')} / ${totalProjectsStr}`;

  return `
      <div class="work-counter-bar" aria-hidden="true">
        <span class="area-index is-shown" id="work-desktop-counter">${activeProjectCount}</span>
      </div>
      ${projects
        .map((project, idx) => {
          let headerRowHtml: string;
          if (project.id === 'mip') {
            headerRowHtml = `<div class="project-logo-wrap">
                   <img class="mip-lockup" src="/assets/mip-lockup.svg" alt="${escapeHtml(project.name)}">
                   <h3 class="sr-only">${escapeHtml(project.name)}</h3>
                 </div>`;
          } else if (project.id === 'ats') {
            headerRowHtml = `<div class="project-logo-wrap ats-lockup">
                   <img class="logo" src="/assets/cv-ats-icon.svg" alt="">
                   <h3>${escapeHtml(project.name)}</h3>
                 </div>`;
          } else {
            headerRowHtml = `<div class="project-logo-wrap wf-lockup">
                   <img class="logo" src="/assets/wf.ico" alt="">
                   <h3>${escapeHtml(project.name)}</h3>
                 </div>`;
          }

          return `
            <article class="project ${escapeHtml(project.id)}${idx === activeIndex ? ' is-active' : ''}">
              ${headerRowHtml}
              <p class="project-badges">${escapeHtml(pick(project.badges, lang))}</p>
              <p class="project-desc">${escapeHtml(pick(project.text, lang))}</p>
              <div class="actions">
                <a class="btn main" href="${escapeHtml(project.url)}" data-ext="visit" data-project="${escapeHtml(project.id)}" target="_blank" rel="noopener">${escapeHtml(visitLabel)}</a>
                <a class="btn" href="${escapeHtml(project.repo)}" data-ext="repo" data-project="${escapeHtml(project.id)}" target="_blank" rel="noopener">Repository</a>
                <button class="btn" type="button" data-docs="${escapeHtml(project.id)}">${escapeHtml(docsLabel)} (${project.docs.length})</button>
              </div>
            </article>
          `;
        })
        .join('')}
    `;
}

export function renderRichPrivacyText(text: string): string {
  const linkPattern = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g;
  let result = '';
  let lastIndex = 0;

  for (const match of text.matchAll(linkPattern)) {
    const index = match.index ?? 0;
    result += escapeHtml(text.slice(lastIndex, index));
    const label = escapeHtml(match[1]);
    const url = escapeHtml(match[2]);
    result += `<a class="privacy-link" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    lastIndex = index + match[0].length;
  }

  result += escapeHtml(text.slice(lastIndex));
  return result;
}

export function renderPrivacyBlocksHtml(
  sections: readonly { heading: BiText; text: BiText }[],
  footnote: BiText,
  lang: Lang,
): string {
  const blocks = sections
    .map(
      (sec) =>
        `<div class="privacy-block"><h4>${escapeHtml(pick(sec.heading, lang))}</h4><p>${renderRichPrivacyText(pick(sec.text, lang))}</p></div>`,
    )
    .join('');

  return `${blocks}<p class="privacy-footnote">${renderRichPrivacyText(pick(footnote, lang))}</p>`;
}
