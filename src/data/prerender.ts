import type { BiText, SiteData } from '../types';
import {
  escapeHtml,
  renderAreasPanelsHtml,
  renderAreasTabsHtml,
  renderPrivacyBlocksHtml,
  renderWorkPanelsHtml,
  renderWorkTabsHtml,
} from './renderHtml';

function isBiText(value: unknown): value is BiText {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    typeof value[0] === 'string' &&
    typeof value[1] === 'string'
  );
}

/**
 * Populates static HTML with the default Italian content from SITE at build/dev time
 * so search engines, AI readers, and no-JS clients receive the complete document immediately,
 * while keeping every runtime data-t / data-p / tab attribute intact for JS hydration & IT/EN toggle.
 * Never embeds any plaintext email address.
 */
export function prerenderIndexHtml(html: string, site: SiteData): string {
  let out = html;

  // 1. Fill leaf [data-t="key"] elements with default Italian text
  out = out.replace(
    /<([a-z0-9-]+)([^>]*\bdata-t=["']([a-zA-Z0-9_]+)["'][^>]*)><\/\1>/g,
    (match, tag: string, attrs: string, key: string) => {
      const entry = site.t[key as keyof typeof site.t];
      if (!isBiText(entry)) return match;
      return `<${tag}${attrs}>${escapeHtml(entry[0])}</${tag}>`;
    },
  );

  // 2. Add placeholder attributes to [data-p="key"] inputs and textareas
  out = out.replace(
    /<(input|textarea)([^>]*\bdata-p=["']([a-zA-Z0-9_]+)["'][^>]*)>/g,
    (match, tag: string, attrs: string, key: string) => {
      const entry = site.t[key as keyof typeof site.t];
      if (!isBiText(entry) || /\bplaceholder=/.test(attrs)) return match;
      return `<${tag}${attrs} placeholder="${escapeHtml(entry[0])}">`;
    },
  );

  // 3. Prefill contact textarea body
  out = out.replace(
    /(<textarea\b[^>]*\bname=["']message["'][^>]*>)(<\/textarea>)/,
    (_, openTag: string, closeTag: string) => {
      const tagged = /\bdata-prefilled=/.test(openTag)
        ? openTag
        : openTag.replace(/>$/, ' data-prefilled="true">');
      return `${tagged}${escapeHtml(site.t.pre[0])}${closeTag}`;
    },
  );

  // 4. Add href to [data-linkedin] anchors
  out = out.replace(/<a\b([^>]*\bdata-linkedin\b[^>]*)>/g, (match, attrs: string) => {
    if (/\bhref=/.test(attrs)) return match;
    return `<a href="${escapeHtml(site.linkedin)}"${attrs}>`;
  });

  // 5. Fill #areas-tabs and #areas
  out = out.replace(
    /(<div\b[^>]*\bid=["']areas-tabs["'][^>]*>)(<\/div>)/,
    `$1${renderAreasTabsHtml(site.areas, 'it', 0)}$2`,
  );
  out = out.replace(
    /(<div\b[^>]*\bid=["']areas["'][^>]*>)(<\/div>)/,
    `$1${renderAreasPanelsHtml(site.areas, 'it', 0)}$2`,
  );

  // 6. Fill #work-tabs and #projects
  out = out.replace(
    /(<div\b[^>]*\bid=["']work-tabs["'][^>]*>)(<\/div>)/,
    `$1${renderWorkTabsHtml(site.projects, 0)}$2`,
  );
  out = out.replace(
    /(<div\b[^>]*\bid=["']projects["'][^>]*>)(<\/div>)/,
    `$1${renderWorkPanelsHtml(site.projects, 'it', site.t.visit[0], site.t.docs[0], 0)}$2`,
  );

  // 7. Fill #privacy-dlg-body
  out = out.replace(
    /(<div\b[^>]*\bid=["']privacy-dlg-body["'][^>]*>)(<\/div>)/,
    `$1${renderPrivacyBlocksHtml(site.t.privacySections, site.t.privacyFootnote, 'it')}$2`,
  );

  return out;
}
