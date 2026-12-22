'use client';

import { audiencias, type Audiencia } from '@/data/sitio';
import Brujula from './Brujula';
import { usePagina } from './Contexto';
import Formulario from './Formulario';

export default function Hero() {
  const { audiencia, setAudiencia } = usePagina();
  return (
    <section id="inicio" className="fondo-hero overflow-hidden">
      <div className="contenedor grid gap-x-12 gap-y-10 pt-8 pb-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:grid-rows-[auto_1fr] lg:pt-10 lg:pb-16">
        <div>
          <h1>Orientación <span>Vocacional en Perú</span></h1>
          <div role="group" aria-label="¿Quién eres?" className="borde mb-6 grid w-full grid-cols-2 gap-1 rounded-2xl bg-white p-1 sm:w-fit">
            {(Object.keys(audiencias) as Audiencia[]).map((a) => (
              <button key={a} type="button" aria-pressed={audiencia === a} onClick={() => setAudiencia(a)}
                className="rounded-xl px-3 py-2 text-[.92rem] leading-tight font-extrabold transition-colors hover:bg-suave aria-pressed:bg-tinta aria-pressed:text-white sm:px-5">
                {audiencias[a].boton}
              </button>
            ))}
          </div>
          <div key={audiencia} className="entra">
            <h2 className="bajada">{audiencia === 'padres' ? 'Ayuda a tu hijo a elegir qué carrera profesional estudiar' : '¿Seguir, cambiar de carrera o trasladarte?'}</h2>
            <p className="max-w-[38rem] text-[1.12rem] text-tinta-suave">{audiencias[audiencia].bajada}</p>
            <a href="#guias" className="mt-4 inline-block font-extrabold text-mate-oscuro underline underline-offset-4">Explorar las guías para elegir carrera ↓</a>
          </div>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"><Formulario /></div>
        <div className="lg:col-start-1"><Brujula /></div>
      </div>
    </section>
  );
}
