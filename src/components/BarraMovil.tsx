'use client';

import { useEffect, useState } from 'react';
import { sitio, whatsappLink } from '@/data/sitio';
import Icono from './Icono';

const monto = sitio.separacion.toFixed(2);

// Botón fijo en móvil: abre WhatsApp con el pedido ya escrito. Se oculta mientras el hero, que ya tiene el formulario, está en pantalla.
export default function BarraMovil() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('inicio');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  if (!visible) return null;
  return (
    <div className="barra-movil entra fixed inset-x-0 bottom-0 z-40 border-t-[2.5px] border-tinta bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:hidden">
      <a href={whatsappLink(`Hola, vengo de la web de Orientación Vocacional. Quiero separar mi primera sesión de asesoría vocacional con S/ ${monto}.`)} target="_blank" rel="noopener" className="btn w-full bg-rosa leading-tight text-white">
        <Icono nombre="whatsapp" className="size-6 shrink-0" />
        <span className="text-balance">Separa tu primera sesión de asesoría con S/&nbsp;{monto}</span>
      </a>
    </div>
  );
}
