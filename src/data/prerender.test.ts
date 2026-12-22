import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { prerenderIndexHtml } from './prerender';
import { SITE } from './site';

const rawIndexHtml = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

test('prerenderIndexHtml populates all semantic sections without exposing email', () => {
  const rendered = prerenderIndexHtml(rawIndexHtml, SITE);

  // Hero text, contact, skills, projects, and footer are all present in static HTML
  assert.match(rendered, /Professionista amministrativo orientato a informatica e processo/);
  assert.match(rendered, /Utente esperto di Excel e Office\./);
  assert.match(rendered, /Amministrazione, Contabilità e Gestionali/);
  assert.match(rendered, /In corso: formazione per CAF e Patronato/);
  assert.match(rendered, /Strumenti AI, Creazioni Digitali e Collaborazioni/);
  assert.match(rendered, /Mani in Pasta/);
  assert.match(rendered, /Warframe Arsenal/);
  assert.match(rendered, /CV Studio ATS/);
  assert.match(rendered, /01 \/ 03/);
  assert.match(rendered, /Informativa Privacy/);
  assert.match(
    rendered,
    /href="https:\/\/docs\.github\.com\/en\/site-policy\/privacy-policies\/github-general-privacy-statement"/,
  );
  assert.match(rendered, /href="https:\/\/web3forms\.com\/privacy"/);
  assert.match(rendered, /href="https:\/\/policies\.google\.com\/privacy"/);

  // Hydration attributes preserved for runtime IT/EN switching
  assert.match(rendered, /data-t="head"/);
  assert.match(rendered, /data-t="sub"/);
  assert.match(rendered, /placeholder="Nome e cognome"/);
  assert.match(rendered, /data-prefilled="true"/);

  // LinkedIn anchors get href
  assert.match(rendered, new RegExp(SITE.linkedin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

  // Zero plaintext email leaks in static output
  assert.equal(/daniele\.celestino\.1995/i.test(rendered), false);
  assert.equal(/@gmail\.com/i.test(rendered), false);
});
