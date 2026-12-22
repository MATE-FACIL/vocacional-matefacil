'use client';

import { useEffect } from 'react';

// Aparición al bajar: todo elemento con data-ap entra cuando llega a la pantalla.
// Solo se oculta lo que está más abajo de lo visible, y lo oculta este mismo script:
// sin JavaScript o con «reducir movimiento», la página se ve completa.
export default function Animador() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach(({ isIntersecting, boundingClientRect, target }) => {
        // También se muestra lo que quedó arriba tras saltar con el menú
        if (!isIntersecting && boundingClientRect.top > 0) return;
        (target as HTMLElement).dataset.ver = 'visto';
        io.unobserve(target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll<HTMLElement>('[data-ap]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
      el.dataset.ver = 'oculto';
      io.observe(el);
    });
    return () => {
      io.disconnect();
      document.querySelectorAll<HTMLElement>('[data-ver=oculto]').forEach((el) => delete el.dataset.ver);
    };
  }, []);
  return null;
}
