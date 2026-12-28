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
  const [x3, y3] = punto(hasta, 126);
  const [x4, y4] = punto(desde, 126);
  return `M${x1} ${y1}A178 178 0 0 1 ${x2} ${y2}L${x3} ${y3}A126 126 0 0 0 ${x4} ${y4}z`;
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

  // Lista centrada en el disco: el título y hasta seis carreras
  const alto = 24;
  const inicio = 200 - ((actual.carreras.length - 1) * alto) / 2 + 20;

  return (
    <section id="brujula" className="fondo-morado py-[clamp(3rem,6vw,5rem)]">
      <div className="contenedor grid justify-items-center gap-8 text-center">
        <h2 data-ap id="brujula-titulo" className="titulo">Mueve la brújula <span className="block">¿Hacia dónde apunta tu vocación?</span></h2>

        <div role="group" aria-labelledby="brujula-titulo" className="flex max-w-5xl flex-wrap justify-center gap-2.5">
          {areas.map((a, i) => (
            <button key={a.id} type="button" aria-pressed={i === indice} onClick={() => elegir(i)}
              className="flex min-h-11 items-center gap-2 rounded-full border-[2.5px] border-tinta bg-white py-1 pr-4 pl-1.5 font-extrabold transition-transform hover:-translate-y-0.5 aria-pressed:bg-tinta aria-pressed:text-white">
              <span className="grid size-7 place-items-center rounded-full border border-white/40 text-white" style={{ background: a.color }}><Icono nombre={a.icono} className="size-4" /></span>
              {a.nombre}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 400 400" aria-hidden="true" className="w-[92%] max-w-[29rem] overflow-visible drop-shadow-[6px_6px_0_#2a0b3f]">
          <circle cx="200" cy="200" r="194" fill="#fff" stroke="#2a0b3f" strokeWidth="6" />
          {areas.map((a, i) => {
            const [x, y] = punto(i * PASO, 154);
            return (
              <g key={a.id} onClick={() => elegir(i)} className="cursor-pointer">
                <path d={sector(i)} fill={a.color} stroke="#2a0b3f" strokeWidth="5" strokeLinejoin="round" className={`transition-[filter] ${i === indice ? '' : 'hover:brightness-110'}`} />
                <path d={trazo(a.icono)} transform={`translate(${(x - 19.2).toFixed(2)} ${(y - 19.2).toFixed(2)}) scale(1.6)`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
          <circle cx="200" cy="200" r="121" fill="#fffbea" stroke="#2a0b3f" strokeWidth="5" />
          {Array.from({ length: 24 }, (_, i) => {
            const [x1, y1] = punto(i * 15, 115);
            const [x2, y2] = punto(i * 15, i % 4 ? 110 : 106);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2a0b3f" strokeWidth={i % 4 ? 1.5 : 3} strokeLinecap="round" />;
          })}
          {/* Aguja completa: se aclara al pasar por detrás de las carreras para que se lean */}
          <defs>
            <radialGradient id="aguja-luz" gradientUnits="userSpaceOnUse" cx="200" cy="200" r="100">
              <stop offset=".5" stopColor="#fff" stopOpacity=".3" /><stop offset=".78" stopColor="#fff" />
            </radialGradient>
            <mask id="aguja-mascara" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="400"><rect width="400" height="400" fill="url(#aguja-luz)" /></mask>
          </defs>
          <g mask="url(#aguja-mascara)">
            <g className="aguja" style={{ transform: `rotate(${giro}deg)` }} stroke="#2a0b3f" strokeWidth="4" strokeLinejoin="round">
              <path d="M200 62L223 200H177z" fill="#ffd200" />
              <path d="M200 318L223 200H177z" fill="#fff" />
              <circle cx="200" cy="200" r="12" fill="#d3611b" />
            </g>
          </g>
          <g key={actual.id} className="entra" textAnchor="middle" fill="#2a0b3f" stroke="#fffbea" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">
            <text x="200" y={inicio - 31} fontSize="20" fontWeight="800" fill={actual.color} className="font-display">{actual.nombre}</text>
            {actual.carreras.map((c, i) => <text key={c} x="200" y={inicio + i * alto} fontSize="15.5" fontWeight="700">{c}</text>)}
          </g>
        </svg>

        <p className="max-w-xl text-tinta-suave">
          <span className="sr-only" aria-live="polite">{actual.nombre}: {actual.carreras.join(', ')}. </span>
          En el programa, estas carreras se contrastan con intereses y habilidades.
        </p>
      </div>
    </section>
  );
}
