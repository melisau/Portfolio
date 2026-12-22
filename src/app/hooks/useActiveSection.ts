import { useEffect, useState } from 'react';

/* Ekranın ortasındaki bölümün bağlantısını döndürür. */
export function useActiveSection(hrefs: readonly string[], enabled: boolean) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    if (!enabled) { setActive(undefined); return; }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const href = `#${entry.target.id}`;
        setActive(current => entry.isIntersecting ? href : current === href ? undefined : current);
      }
    }, { rootMargin: '-45% 0px -54% 0px' });
    for (const href of hrefs) {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [hrefs, enabled]);
  return active;
}
