import { useEffect, useRef, useState } from 'react';

type Connection = Navigator & { connection?: { saveData?: boolean } };

/*
 * Fareyle kartın üzerine gelince kısa, sessiz videoyu oynatır. Video yalnızca o anda indirilir;
 * dokunmatik ekranda, veri tasarrufunda ve hareketi azalt tercihinde hiç istenmez.
 */
export function ProjectPreview({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const card = ref.current?.closest('.project-card');
    if (!card) return;
    let timer = 0;
    const enter = (event: Event) => {
      if ((event as PointerEvent).pointerType !== 'mouse' || (navigator as Connection).connection?.saveData
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      window.clearTimeout(timer);
      // Kartların üzerinden hızla geçerken indirme başlamasın.
      timer = window.setTimeout(() => setMounted(true), 120);
    };
    const leave = () => {
      window.clearTimeout(timer);
      setVisible(false);
      timer = window.setTimeout(() => setMounted(false), 300);
    };
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    return () => {
      window.clearTimeout(timer);
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <div className={`project-preview${visible ? ' project-preview--visible' : ''}`} ref={ref} aria-hidden="true">
    {mounted && <video src={src} autoPlay muted loop playsInline tabIndex={-1} onPlaying={() => setVisible(true)} />}
  </div>;
}
