import { SITE, tr } from '../data/site';
import type { Lang } from '../types';
import { refreshMotion, setScrollLocked } from './motion';
import { withViewTransition } from './transitions';

function flashCopied(btn: HTMLButtonElement, label: string, restoreText: string): void {
  const previousTimer = Number(btn.dataset.copyTimer || 0);
  if (previousTimer) window.clearTimeout(previousTimer);

  btn.textContent = label;
  btn.dataset.copied = 'true';

  const timer = window.setTimeout(() => {
    btn.textContent = restoreText;
    delete btn.dataset.copied;
    delete btn.dataset.copyTimer;
  }, 2000);

  btn.dataset.copyTimer = String(timer);
}

export interface ContactController {
  activateTab: (targetTab: 'msg' | 'cal') => void;
}

export function initContact(getLang: () => Lang): ContactController {
  const tabButtons = document.querySelectorAll<HTMLButtonElement>('[data-tab]');
  const msgForm = document.getElementById('msg') as HTMLFormElement;
  const calPane = document.getElementById('cal2') as HTMLElement;
  const calEmbedFrame = document.getElementById('cal-inline') as HTMLIFrameElement;
  const calLoadingEl = document.getElementById('cal-loading') as HTMLElement | null;
  const calFallbackEl = document.getElementById('cal-fallback-note') as HTMLElement | null;
  const copyBtn = document.getElementById('copy-email') as HTMLButtonElement | null;
  const footerCopyBtn = document.getElementById('footer-copy-email') as HTMLButtonElement | null;
  const msgOutput = msgForm.querySelector('output') as HTMLOutputElement;
  const dlg = document.getElementById('dlg') as HTMLDialogElement;
  const dlgCal = document.getElementById('cal') as HTMLIFrameElement;
  const dlgClose = document.getElementById('x') as HTMLButtonElement;
  const newTabLink = document.getElementById('newtab') as HTMLAnchorElement;
  const inlineNewTabLink = document.getElementById('newtab-inline') as HTMLAnchorElement | null;
  const noteEl = document.getElementById('note') as HTMLElement;
  const noteInlineEl = document.getElementById('note2') as HTMLElement;

  newTabLink.href = SITE.bookingShort;
  if (inlineNewTabLink) inlineNewTabLink.href = SITE.bookingShort;
  noteEl.hidden = !SITE.showNote;
  noteInlineEl.hidden = !SITE.showNote;

  let calLoadTimer: number | undefined;
  let calLoaded = false;

  calEmbedFrame.addEventListener('load', () => {
    calLoaded = true;
    if (calLoadTimer !== undefined) {
      window.clearTimeout(calLoadTimer);
      calLoadTimer = undefined;
    }
    if (calLoadingEl) calLoadingEl.hidden = true;
    if (calFallbackEl) calFallbackEl.hidden = true;
  });

  calEmbedFrame.addEventListener('error', () => {
    if (calLoadTimer !== undefined) {
      window.clearTimeout(calLoadTimer);
      calLoadTimer = undefined;
    }
    if (calLoadingEl) calLoadingEl.hidden = true;
    if (calFallbackEl) calFallbackEl.hidden = false;
  });

  const ensureInlineCalendarLoaded = () => {
    if (!calEmbedFrame.getAttribute('src')) {
      if (calLoadingEl) calLoadingEl.hidden = false;
      if (calFallbackEl) calFallbackEl.hidden = true;
      calEmbedFrame.src = SITE.booking;

      calLoadTimer = window.setTimeout(() => {
        if (!calLoaded) {
          if (calLoadingEl) calLoadingEl.hidden = true;
          if (calFallbackEl) calFallbackEl.hidden = false;
        }
      }, 4500);
    }
  };

  const activateTab = (targetTab: 'msg' | 'cal') => {
    withViewTransition(() => {
      tabButtons.forEach((other) => {
        other.setAttribute('aria-pressed', String(other.dataset.tab === targetTab));
      });
      msgForm.hidden = targetTab !== 'msg';
      calPane.hidden = targetTab !== 'cal';
    });
    if (targetTab === 'cal') {
      ensureInlineCalendarLoaded();
    }
    setTimeout(refreshMotion, 250);
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab === 'cal' ? 'cal' : 'msg';
      activateTab(targetTab);
    });
  });

  msgForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = getLang();
    const data = new FormData(msgForm);
    if (String(data.get('web') || '').trim()) return;

    const name = String(data.get('name') || '').trim();
    const senderEmail = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const bodyText = String(data.get('message') || '').trim();

    const fullBody = `${bodyText}\n\n—\n${name}${senderEmail ? ` <${senderEmail}>` : ''}`;
    const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;

    msgOutput.textContent = tr(SITE.t.mailLaunch, lang);

    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  });

  copyBtn?.addEventListener('click', async () => {
    const lang = getLang();
    try {
      await navigator.clipboard.writeText(SITE.email);
      msgOutput.textContent = tr(SITE.t.copied, lang);
      flashCopied(copyBtn, tr(SITE.t.copiedShort, lang), tr(SITE.t.copyEmail, lang));
    } catch {
      msgOutput.textContent = SITE.email;
    }
  });

  footerCopyBtn?.addEventListener('click', async () => {
    const lang = getLang();
    try {
      await navigator.clipboard.writeText(SITE.email);
      flashCopied(footerCopyBtn, tr(SITE.t.copiedShort, lang), SITE.email);
    } catch {
      footerCopyBtn.textContent = SITE.email;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!dlgCal.getAttribute('src')) {
        dlgCal.src = SITE.booking;
      }
      setScrollLocked(true);
      withViewTransition(() => {
        if (!dlg.open) dlg.showModal();
      });
    });
  });

  const closeModal = () => {
    if (!dlg.open) return;
    setScrollLocked(false);
    withViewTransition(() => {
      dlg.close();
    });
  };

  dlgClose.addEventListener('click', closeModal);
  dlg.addEventListener('close', () => setScrollLocked(false));
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) closeModal();
  });

  return { activateTab };
}
