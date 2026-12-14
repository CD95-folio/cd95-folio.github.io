type ViewTransitionCapableDocument = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => {
    finished: Promise<void>;
    ready: Promise<void>;
    updateCallbackDone: Promise<void>;
  };
};

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function withViewTransition(update: () => void): void {
  const doc = document as ViewTransitionCapableDocument;
  if (typeof doc.startViewTransition === 'function' && !prefersReducedMotion()) {
    try {
      doc.startViewTransition(() => {
        update();
      });
      return;
    } catch {
      // Fallback to direct DOM update if transition is interrupted
    }
  }
  update();
}
