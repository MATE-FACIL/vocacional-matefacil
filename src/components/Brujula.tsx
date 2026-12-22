'use client';

import { useRef, useState } from 'react';
import { areas } from '@/data/sitio';
import { usePagina } from './Contexto';
import Icono, { trazo } from './Icono';

const PASO = 360 / areas.length;
// Redondeado para que el servidor y el navegador escriban el mismo trazo
const punto = (grados: number, r: number) => {
  const a = ((grados - 90) * Math.PI) / 180;
  return [+(200 + r * Math.cos(a)).toFixed(2), +(200 + r * Math.sin(a)).toFixed(2)];
};
const sector = (i: number) => {
  const desde = i * PASO - PASO / 2;
  const hasta = desde + PASO;
  const [x1, y1] = punto(desde, 178);
  const [x2, y2] = punto(hasta, 178);
  const [x3, y3] = punto(hasta, 104);
  const [x4, y4] = punto(desde, 104);
  return `M${x1} ${y1}A178 178 0 0 1 ${x2} ${y2}L${x3} ${y3}A104 104 0 0 0 ${x4} ${y4}z`;
};

export default function Brujula() {
  const { area, setArea } = usePagina();
  const [giro, setGiro] = useState(PASO);
  const previo = useRef(1);
  const indice = area ? areas.findIndex((a) => a.id === area) : 1;
  const actual = areas[indice];

  const elegir = (i: number) => {
    // Camino más corto: la aguja no da la vuelta completa al pasar del último al primero
    const salto = ((i - previo.current + areas.length * 1.5) % areas.length) - areas.length / 2;
    previo.current = i;
    setGiro((g) => g + salto * PASO);
    setArea(areas[i].id);
  };

  return (
    <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-7">
      <svg viewBox="0 0 400 400" aria-hidden="true" className="mx-auto w-full max-w-68 overflow-visible drop-shadow-[6px_6px_0_#16213a]">
        <circle cx="200" cy="200" r="194" fill="#fff" stroke="#16213a" strokeWidth="6" />
        {areas.map((a, i) => {
          const [x, y] = punto(i * PASO, 141);
          return (
            <g key={a.id} onClick={() => elegir(i)} className="cursor-pointer">
              <path d={sector(i)} fill={a.color} stroke="#16213a" strokeWidth="5" strokeLinejoin="round" className={`transition-[fill-opacity] ${i === indice ? '' : '[fill-opacity:.82] hover:[fill-opacity:1]'}`} />
              <path d={trazo(a.icono)} transform={`translate(${(x - 24).toFixed(2)} ${(y - 24).toFixed(2)}) scale(2)`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        <circle cx="200" cy="200" r="98" fill="#fffbea" stroke="#16213a" strokeWidth="5" />
        {Array.from({ length: 24 }, (_, i) => {
          const [x1, y1] = punto(i * 15, 90);
          const [x2, y2] = punto(i * 15, i % 4 ? 83 : 76);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#16213a" strokeWidth={i % 4 ? 2 : 4} strokeLinecap="round" />;
        })}
        <g className="aguja" style={{ transform: `rotate(${giro}deg)` }} stroke="#16213a" strokeWidth="5" strokeLinejoin="round">
          <path d="M200 96L220 200H180z" fill="#ff5c8a" />
          <path d="M200 278L220 200H180z" fill="#fff" />
        </g>
        <circle cx="200" cy="200" r="13" fill="#ffd23f" stroke="#16213a" strokeWidth="5" />
      </svg>

      <div>
        <p className="font-extrabold" id="brujula-titulo">Mueve la brújula. ¿Hacia dónde apunta hoy?</p>
        <div role="group" aria-labelledby="brujula-titulo" className="mt-3 flex flex-wrap gap-2">
          {areas.map((a, i) => (
            <button key={a.id} type="button" aria-pressed={area === a.id} onClick={() => elegir(i)}
              className="flex min-h-10 items-center gap-1.5 rounded-full border-2 border-tinta bg-white py-1 pr-3 pl-1.5 text-[.9rem] font-extrabold transition-transform hover:-translate-y-0.5 aria-pressed:bg-tinta aria-pressed:text-white">
              <span className="grid size-6 place-items-center rounded-full text-white" style={{ background: a.color }}><Icono nombre={a.icono} className="size-3.5" /></span>
              {a.nombre}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-[.95rem] leading-snug text-tinta-suave">
          <b className="font-extrabold text-mate-oscuro">{actual.nombre}:</b> {actual.carreras.join(', ')}. En el programa se contrastan con intereses y habilidades.
        </p>
      </div>
    </div>
  );
}
