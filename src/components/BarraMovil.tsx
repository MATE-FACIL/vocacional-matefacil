'use client';

import { useEffect, useState } from 'react';
import { sitio } from '@/data/sitio';
import BotonSeparar from './BotonSeparar';

// Botón fijo en móvil. Se oculta mientras el hero, que ya tiene el formulario, está en pantalla.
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
      <BotonSeparar className="w-full bg-rosa text-white">Separa tu cupo con S/ {sitio.separacion.toFixed(2)}</BotonSeparar>
    </div>
  );
}
