import type { CSSProperties } from 'react';
import { definicion, fuentes, guias } from '@/data/guias';
import Dibujo from './Dibujo';
import Icono from './Icono';

export function Fuentes() {
  return (
    <aside className="fuentes" data-ap>
      <h2>¿Dónde verificar carreras e instituciones en Perú?</h2>
      <p>Consulta el programa y la sede que te interesan. Confirma los costos y las fechas de admisión directamente con la institución.</p>
      <ul>
        {fuentes.map(([nombre, url]) => {
          const [entidad, accion] = nombre.split(' · ');
          return (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener">
                <span><b>{entidad}</b>{accion}</span><Icono nombre="flecha" className="size-5 -rotate-45" />
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export default function Guias({ actual }: { actual?: string }) {
  return (
    <section id="guias" className="seccion fondo-lila">
      <div className="contenedor">
      <div data-ap>
        <h2 className="titulo">{actual ? 'Sigue explorando' : '¿Qué es la orientación vocacional?'}</h2>
        {!actual && <p className="intro">{definicion}</p>}
      </div>
      <div className="rutas">
        {guias.filter((g) => g.slug !== actual).map((g, i) => (
          <a href={`/${g.slug}/`} key={g.slug} data-ap className="con-tono tarjeta" style={{ '--d': i, '--t': g.tono } as CSSProperties}>
            <div className="escena"><Dibujo nombre={g.slug} /></div>
            <div className="rutas__texto">
              <span className="tipo">{g.tipo}</span>
              <h3>{g.titulo}</h3>
              <p>{g.resumen}</p>
              <span className="leer">Leer la guía <Icono nombre="flecha" /></span>
            </div>
          </a>
        ))}
      </div>
      {!actual && <Fuentes />}
      </div>
    </section>
  );
}
