import { parseRoute } from './routes.mjs';

/* Sayfalar arası geçişte aynı projeye ait iki görseli eşleştirir; desteklemeyen tarayıcıda olaylar hiç çalışmaz. */
type Transition = { finished: Promise<unknown> };
type SwapEvent = Event & { viewTransition?: Transition | null; activation?: { entry?: { url?: string | null } } | null };
type RevealEvent = Event & { viewTransition?: Transition | null };
type NavigationWindow = Window & { navigation?: { activation?: { from?: { url?: string | null } | null } | null } };

function slugOf(url?: string | null) {
  return url ? parseRoute(new URL(url).pathname).slug : undefined;
}

const previousUrl = () => (window as NavigationWindow).navigation?.activation?.from?.url;

/* Önceki sayfanın adresi yalnızca aynı siteden gelindiğinde bilinir. */
export const arrivedFromSite = () => Boolean(previousUrl());

function visible(element: HTMLElement | null) {
  if (!element) return undefined;
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight ? element : undefined;
}

const cover = () => visible(document.querySelector<HTMLElement>('.detail-cover > img'));
const preview = (slug?: string) => slug
  ? visible(document.querySelector<HTMLElement>(`[data-project-preview="${CSS.escape(slug)}"]`))
  : undefined;

function mark(element: HTMLElement | undefined, transition: Transition) {
  if (!element) return;
  element.style.setProperty('view-transition-name', 'project-cover');
  const clear = () => element.style.removeProperty('view-transition-name');
  transition.finished.then(clear, clear);
}

export function setupPageTransitions() {
  window.addEventListener('pageswap', event => {
    const { viewTransition, activation } = event as SwapEvent;
    if (viewTransition) mark(preview(slugOf(activation?.entry?.url)) ?? cover(), viewTransition);
  });
  window.addEventListener('pagereveal', event => {
    const { viewTransition } = event as RevealEvent;
    if (viewTransition) mark(cover() ?? preview(slugOf(previousUrl())), viewTransition);
  });
}
