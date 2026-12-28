'use client';

import type { CSSProperties } from 'react';
import { audiencias } from '@/data/sitio';
import { usePagina } from './Contexto';
import Dibujo from './Dibujo';

const tonos = ['#d3611b', '#a86b00', '#59167d'];
const dibujos = { padres: ['podio', 'puertas', 'monedas'], jovenes: ['caminos', 'reloj', 'calendario'] };

export default function Dudas() {
  const { audiencia } = usePagina();
  const { tituloDudas, dudas } = audiencias[audiencia];
  return (
    <section className="seccion fondo-morado">
      <div className="contenedor">
        <h2 data-ap className="titulo max-w-3xl">{tituloDudas}</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {/* La clave es la posición: al cambiar de público la tarjeta se reutiliza y conserva su estado de aparición */}
          {dudas.map((d, i) => (
            <article key={i} data-ap style={{ '--d': i, '--t': tonos[i] } as CSSProperties} className="borde tarjeta grid grid-rows-[auto_1fr] overflow-hidden rounded-3xl bg-white sm:max-lg:grid-cols-[260px_1fr] sm:max-lg:grid-rows-1">
              <div className="escena"><Dibujo key={audiencia} nombre={dibujos[audiencia][i]} className="entra" /></div>
              <div className="flex flex-col p-6 sm:p-7">
                <h3 className="text-[1.7rem]">{d.p}</h3>
                <p className="mt-3 mb-6 text-tinta-suave">{d.r}</p>
                <p className="mt-auto border-t border-tinta/15 pt-3 text-[.92rem] font-extrabold">{d.sesion}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
