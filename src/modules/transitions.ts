type ViewTransitionCapableDocument = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => {
    finished?: Promise<void>;
    ready?: Promise<void>;
    updateCallbackDone?: Promise<void>;
  };
};

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function withViewTransition(update: () => void): void {
  const doc = document as ViewTransitionCapableDocument;
  if (typeof doc.startViewTransition === 'function' && !prefersReducedMotion()) {
    let ran = false;
    try {
      const transition = doc.startViewTransition(() => {
        ran = true;
        update();
      });
      transition?.ready?.catch(() => {});
      transition?.finished?.catch(() => {});
      transition?.updateCallbackDone?.catch(() => {});
      return;
    } catch {
      if (ran) return;
      // Fallback to direct DOM update if transition could not start
    }
  }
  update();
}
