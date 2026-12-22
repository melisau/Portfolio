import { flushSync } from 'react-dom';

type Transition = { ready: Promise<void>; finished: Promise<void> };
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => Transition };

/*
 * Durum değişikliğini tarayıcının görünüm geçişiyle uygular. Geçiş sürerken <html data-transition="..."> bulunur.
 * Desteklemeyen tarayıcıda ve hareketi azalt tercihinde değişiklik doğrudan uygulanır.
 */
export function runViewTransition(kind: 'theme' | 'filter', update: () => void, onReady?: () => void) {
  const { startViewTransition } = document as TransitionDocument;
  if (!startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { update(); return; }
  const root = document.documentElement;
  root.dataset.transition = kind;
  const transition = startViewTransition.call(document, () => flushSync(update));
  transition.ready.then(() => onReady?.(), () => {});
  const clear = () => { delete root.dataset.transition; };
  transition.finished.then(clear, clear);
}
