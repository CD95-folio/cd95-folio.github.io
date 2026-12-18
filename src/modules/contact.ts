import { SITE, tr } from '../data/site';
import type { Lang } from '../types';
import { openExternalConfirm } from './confirm';
import { getContactEmail, injectContactEmail } from './emailGuard';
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

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below when Clipboard API is restricted
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

export interface ContactController {
  activateTab: (targetTab: 'msg' | 'cal') => void;
}

export function initContact(getLang: () => Lang): ContactController {
  const tabButtons = document.querySelectorAll<HTMLButtonElement>('[data-tab]');
  const msgForm = document.getElementById('msg') as HTMLFormElement;
  const calPane = document.getElementById('cal2') as HTMLElement;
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

  const decodedEmail = getContactEmail();
  if (footerCopyBtn) {
    footerCopyBtn.textContent = decodedEmail;
  }

  newTabLink.href = SITE.bookingShort;
  if (inlineNewTabLink) inlineNewTabLink.href = SITE.bookingShort;
  [newTabLink, inlineNewTabLink].forEach((anchor) => {
    anchor?.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = getLang();
      openExternalConfirm({
        theme: 'site',
        title: tr(SITE.t.extSiteTitle, lang),
        message: tr(SITE.t.extCalendarMsg, lang),
        cancelLabel: tr(SITE.t.cancel, lang),
        confirmLabel: tr(SITE.t.extCalendarGo, lang),
        closeAriaLabel: tr(SITE.t.close, lang),
        url: SITE.bookingShort,
        triggerEl: anchor,
      });
    });
  });

  noteEl.hidden = !SITE.showNote;
  noteInlineEl.hidden = !SITE.showNote;

  let calLoadTimer: number | undefined;
  let calLoaded = false;

  dlgCal.addEventListener('load', () => {
    calLoaded = true;
    if (calLoadTimer !== undefined) {
      window.clearTimeout(calLoadTimer);
      calLoadTimer = undefined;
    }
    if (calLoadingEl) calLoadingEl.hidden = true;
    if (calFallbackEl) calFallbackEl.hidden = true;
  });

  dlgCal.addEventListener('error', () => {
    if (calLoadTimer !== undefined) {
      window.clearTimeout(calLoadTimer);
      calLoadTimer = undefined;
    }
    if (calLoadingEl) calLoadingEl.hidden = true;
    if (calFallbackEl) calFallbackEl.hidden = false;
  });

  const ensureDialogCalendarLoaded = () => {
    if (!dlgCal.getAttribute('src')) {
      if (calLoadingEl) calLoadingEl.hidden = false;
      if (calFallbackEl) calFallbackEl.hidden = true;
      dlgCal.src = SITE.booking;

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
    setTimeout(refreshMotion, 250);
  };

  const msgSubmitBtn = document.getElementById('msg-submit') as HTMLButtonElement | null;
  const privacyCheck = document.getElementById('msg-privacy-check') as HTMLInputElement | null;
  const msgTextarea = msgForm.querySelector('textarea') as HTMLTextAreaElement | null;

  const MIN_SUBMIT_DELAY_MS = 4000;
  const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let formArmedAt = Date.now();
  let isSubmitting = false;

  const resetConsentState = () => {
    if (privacyCheck) privacyCheck.checked = false;
  };
  resetConsentState();
  window.addEventListener('pageshow', resetConsentState);

  const setOutputStatus = (
    text: string,
    tone: 'neutral' | 'success' | 'warn' | 'error' = 'neutral',
  ) => {
    msgOutput.classList.remove('is-success', 'is-warn', 'is-error');
    if (tone !== 'neutral') msgOutput.classList.add(`is-${tone}`);
    msgOutput.textContent = text;
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab === 'cal' ? 'cal' : 'msg';
      activateTab(targetTab);
    });
  });

  msgForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const lang = getLang();
    const data = new FormData(msgForm);

    // Dual honeypot check (client non-autofillable field + Web3Forms botcheck)
    const hpText = String(data.get('hp_x9q_verify') || '').trim();
    const hpChecked = data.get('botcheck') !== null;
    if (hpText !== '' || hpChecked) {
      return;
    }

    // Anti-rush delay check (allows autofill + human interaction, blocks instant bots)
    if (Date.now() - formArmedAt < MIN_SUBMIT_DELAY_MS) {
      setOutputStatus(tr(SITE.t.sendTooFast, lang), 'warn');
      return;
    }

    const name = String(data.get('name') || '').trim();
    const senderEmail = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const bodyText = String(data.get('message') || '').trim();

    if (
      !name ||
      name.length > 120 ||
      !EMAIL_RE.test(senderEmail) ||
      senderEmail.length > 160 ||
      !subject ||
      subject.length > 200 ||
      !bodyText ||
      bodyText.length > 5000
    ) {
      setOutputStatus(tr(SITE.t.sendValidationError, lang), 'warn');
      const firstInvalid = msgForm.querySelector<HTMLElement>(
        'input[name="name"]:invalid, input[name="email"]:invalid, input[name="subject"]:invalid, textarea[name="message"]:invalid',
      );
      firstInvalid?.focus();
      return;
    }

    if (!privacyCheck || !privacyCheck.checked) {
      setOutputStatus(tr(SITE.t.sendPrivacyRequired, lang), 'warn');
      privacyCheck?.focus();
      return;
    }

    isSubmitting = true;
    if (msgSubmitBtn) {
      msgSubmitBtn.disabled = true;
      msgSubmitBtn.setAttribute('aria-busy', 'true');
      msgSubmitBtn.textContent = tr(SITE.t.sending, lang);
    }
    setOutputStatus(tr(SITE.t.sending, lang), 'neutral');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          name,
          email: senderEmail,
          replyto: senderEmail,
          from_name: 'Portfolio Daniele Celestino',
          subject: `[cd95-folio] ${subject}`,
          message: `Oggetto / Subject: ${subject}\n\n${bodyText}`,
          botcheck: false,
        }),
        signal: controller.signal,
      });

      let result: { success?: boolean } | null = null;
      try {
        result = (await response.json()) as { success?: boolean };
      } catch {
        result = null;
      }

      if (!response.ok || !result?.success) {
        throw new Error('web3forms_rejected');
      }

      msgForm.reset();
      resetConsentState();
      if (msgTextarea) {
        msgTextarea.value = tr(SITE.t.pre, lang);
        msgTextarea.dataset.prefilled = 'true';
      }
      formArmedAt = Date.now();
      setOutputStatus(tr(SITE.t.sendSuccess, lang), 'success');
    } catch {
      setOutputStatus(tr(SITE.t.sendError, lang), 'error');
    } finally {
      window.clearTimeout(timeoutId);
      isSubmitting = false;
      if (msgSubmitBtn) {
        msgSubmitBtn.disabled = false;
        msgSubmitBtn.removeAttribute('aria-busy');
        msgSubmitBtn.textContent = tr(SITE.t.send, getLang());
      }
    }
  });

  copyBtn?.addEventListener('click', async () => {
    const lang = getLang();
    const targetEmail = getContactEmail();
    const copied = await copyTextWithFallback(targetEmail);
    if (copied) {
      setOutputStatus(injectContactEmail(tr(SITE.t.copied, lang)), 'neutral');
      flashCopied(copyBtn, tr(SITE.t.copiedShort, lang), tr(SITE.t.copyEmail, lang));
    } else {
      setOutputStatus(targetEmail, 'neutral');
    }
  });

  footerCopyBtn?.addEventListener('click', async () => {
    const lang = getLang();
    const targetEmail = getContactEmail();
    const copied = await copyTextWithFallback(targetEmail);
    if (copied) {
      flashCopied(footerCopyBtn, tr(SITE.t.copiedShort, lang), targetEmail);
    } else {
      footerCopyBtn.textContent = targetEmail;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ensureDialogCalendarLoaded();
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
