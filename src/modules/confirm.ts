import { setScrollLocked } from './motion';

export type ConfirmTheme = 'site' | 'mip' | 'wf' | 'ats';

export interface ExternalConfirmOptions {
  theme: ConfirmTheme;
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  closeAriaLabel: string;
  url: string;
  triggerEl?: HTMLElement | null;
}

let listenersBound = false;
let lastTriggerEl: HTMLElement | null = null;

function getConfirmElements() {
  return {
    dlg: document.getElementById('doc-confirm') as HTMLDialogElement,
    title: document.getElementById('doc-confirm-title') as HTMLElement,
    msg: document.getElementById('doc-confirm-msg') as HTMLElement,
    closeBtn: document.getElementById('doc-confirm-x') as HTMLButtonElement,
    cancelBtn: document.getElementById('doc-confirm-cancel') as HTMLButtonElement,
    goLink: document.getElementById('doc-confirm-go') as HTMLAnchorElement,
  };
}

function isDrawerOpen(): boolean {
  return Boolean(document.getElementById('drawer')?.classList.contains('open'));
}

export function closeExternalConfirm(): void {
  const { dlg } = getConfirmElements();
  if (dlg?.open) {
    dlg.close();
  }
}

export function isExternalConfirmOpen(): boolean {
  return Boolean(document.getElementById('doc-confirm')?.hasAttribute('open'));
}

export function openExternalConfirm(options: ExternalConfirmOptions): void {
  const { dlg, title, msg, closeBtn, cancelBtn, goLink } = getConfirmElements();
  if (!dlg) return;

  if (!listenersBound) {
    listenersBound = true;
    closeBtn.addEventListener('click', closeExternalConfirm);
    cancelBtn.addEventListener('click', closeExternalConfirm);
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) closeExternalConfirm();
    });
    goLink.addEventListener('click', () => {
      setTimeout(closeExternalConfirm, 80);
    });
    dlg.addEventListener('close', () => {
      if (!isDrawerOpen()) {
        const calendarDlg = document.getElementById('dlg') as HTMLDialogElement | null;
        if (!calendarDlg?.open) {
          setScrollLocked(false);
        }
      }
      lastTriggerEl?.focus();
      lastTriggerEl = null;
    });
  }

  lastTriggerEl =
    options.triggerEl ??
    (document.activeElement instanceof HTMLElement ? document.activeElement : null);

  dlg.dataset.theme = options.theme;
  title.textContent = options.title;
  closeBtn.setAttribute('aria-label', options.closeAriaLabel);
  msg.textContent = options.message;
  cancelBtn.textContent = options.cancelLabel;
  goLink.textContent = options.confirmLabel;
  goLink.href = options.url;

  setScrollLocked(true);
  if (!dlg.open) {
    dlg.showModal();
  }
  goLink.focus();
}
