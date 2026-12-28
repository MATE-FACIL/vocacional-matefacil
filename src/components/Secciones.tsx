import Image from 'next/image';
import type { CSSProperties } from 'react';
import { enlacesAcademia, entregables, faqs, metodo, navegacion, planes, sesiones, sitio, whatsappLink, whatsappPlan } from '@/data/sitio';
import BotonSeparar from './BotonSeparar';
import Dibujo from './Dibujo';
import Icono from './Icono';

const tono: Record<string, string> = { explorer: '#d3611b', innovator: '#8e44ad', creator: '#a86b00', future: '#59167d', mate: '#59167d' };
const ordinales = ['1ra', '2da', '3ra', '4ta'];
const vars = (v: Record<string, string | number>) => v as CSSProperties;

export function Cinta() {
  const items = ['Virtual por Google Meet o Zoom', 'Psicólogo colegiado', 'Informe firmado', 'Plan A, B y C', 'Fuentes oficiales'];
  return (
    <div className="overflow-hidden border-y-[2.5px] border-tinta bg-amarillo py-3.5 text-[#2a0b3f]">
      <div className="cinta flex w-max font-display text-xl font-extrabold">
        {[0, 1].map((v) => (
          <ul key={v} aria-hidden={v === 1} className="flex shrink-0">
            {[...items, ...items].map((t, i) => (
              <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-7 pr-7 whitespace-nowrap">{t} <span aria-hidden="true" className="size-2.5 rotate-45 rounded-xs bg-rosa" /></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

// Icono de lo que se lleva en cada sesión
const iconosProducto = ['lupa', 'grafico', 'ranking', 'informe'] as const;

export function Sesiones() {
  return (
    <section id="sesiones" className="seccion fondo-crema">
      <div className="contenedor">
        <div data-ap className="grid items-end gap-4 lg:grid-cols-[1.2fr_.8fr] lg:gap-12">
          <h2 className="titulo">Cuatro sesiones, y cada una termina con algo en la mano</h2>
          <p className="text-tinta-suave">Una sesión por semana las tres primeras. La cuarta llega una o dos semanas después, con tiempo para explorar las carreras finalistas.</p>
        </div>
        <ol className="recorrido mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {sesiones.map((s, i) => (
            <li key={s.n} data-ap className="con-tono" style={vars({ '--d': i, '--t': tono[s.color] })}>
              <article className="borde tarjeta flex h-full flex-col overflow-hidden rounded-3xl bg-white">
                <p className="px-5 pt-4 font-display text-2xl font-extrabold" style={{ color: 'var(--tono)' }}>{ordinales[i]} Sesión</p>
                <div className="escena"><Dibujo nombre={s.nombre.toLowerCase()} /></div>
                <div className="flex grow flex-col p-5 pt-0">
                  <span className="numero" aria-hidden="true">{s.n}</span>
                  <h3 className="mt-3 text-[1.65rem]"><span className="sr-only">Sesión {s.n}: </span>{s.nombre}</h3>
                  <p className="mt-2 text-[.98rem] leading-normal text-tinta-suave">{s.que}</p>
                  <ul className="mt-4 mb-5 grid gap-2 text-[.92rem] leading-snug font-bold">
                    <li className="flex gap-2"><Icono nombre="reloj" /> {s.minutos}</li>
                    <li className="flex gap-2"><Icono nombre="familia" /> {s.familia}</li>
                  </ul>
                </div>
                <div className="se-lleva">
                  <p className="se-lleva__rotulo">Se lleva</p>
                  <p className="se-lleva__texto"><span aria-hidden="true"><Icono nombre={iconosProducto[i]} className="size-6" /></span>{s.producto}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const muestra = [
  { t: 'Interés en diseño y espacio', v: 88, c: 'bg-future' },
  { t: 'Razonamiento espacial', v: 81, c: 'bg-innovator' },
  { t: 'Razonamiento numérico', v: 67, c: 'bg-mate' },
  { t: 'Hábitos de estudio', v: 54, c: 'bg-creator' },
];
const planMuestra = [
  { l: 'A', c: 'Arquitectura', d: 'Postula en el próximo examen', f: 'bg-explorer' },
  { l: 'B', c: 'Diseño de interiores', d: 'Si no ingresa en el primer intento', f: 'bg-creator' },
  { l: 'C', c: 'Técnica en edificaciones', d: 'Si cambia el presupuesto familiar', f: 'bg-innovator' },
];
const firmas = [
  { q: 'Estudiante', d: 'M4 26c10-22 16-22 14-6s10 6 16-6 8-4 6 4 14 4 22-8 10 14 26 4' },
  { q: 'Familia', d: 'M4 16c12-16 20-8 10 8s18-2 24-10 2 18 14 8 12-14 16-2 12 4 24-6' },
];

export function Resultado() {
  return (
    <section id="resultado" className="seccion fondo-lila overflow-hidden">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-2">
        <figure className="relative mx-auto w-full max-w-xl">
          <div data-ap className="hoja borde rounded-3xl bg-white p-5 sm:-rotate-2 sm:p-7 sm:pb-12">
            <div className="flex items-start justify-between gap-3 border-b border-tinta/15 pb-4">
              <div>
                <p className="font-display text-xl leading-tight font-extrabold">Informe vocacional</p>
                <p className="mt-1 text-sm leading-snug text-tinta-suave">Estudiante de ejemplo, 5.º de secundaria</p>
              </div>
              <span className="sello rotate-3 rounded-lg border-2 px-2 py-0.5 text-sm font-extrabold">Muestra</span>
            </div>
            <ul className="mt-4 grid gap-3">
              {muestra.map((m, i) => (
                <li key={m.t}>
                  <div className="flex justify-between text-[.92rem] font-bold"><span>{m.t}</span><span className="tabular-nums">{m.v}</span></div>
                  <div className="mt-1 h-3 overflow-hidden rounded-full bg-suave"><div className={`barra h-full rounded-full ${m.c}`} style={vars({ width: `${m.v}%`, '--d': i })} /></div>
                </li>
              ))}
            </ul>
          </div>
          <div data-ap style={vars({ '--d': 3 })} className="hoja borde relative mt-5 ml-auto rounded-3xl bg-crema p-4 sm:-mt-6 sm:w-[86%] sm:rotate-1 sm:p-5">
            <div className="grid gap-2.5">
              {planMuestra.map((p) => (
                <div key={p.l} className="flex items-center gap-3">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl font-display text-xl font-extrabold text-white ${p.f}`}>{p.l}</span>
                  <p className="leading-tight"><b className="font-extrabold">{p.c}</b><span className="block text-[.88rem] text-tinta-suave">{p.d}</span></p>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-5">
              {firmas.map((f, i) => (
                <div key={f.q} className="text-center text-[.8rem] text-tinta-suave">
                  <svg viewBox="0 0 96 36" aria-hidden="true" className="mx-auto h-9 text-innovator"><path className="d-traza d-lenta" style={{ animationDelay: `${0.9 + i * 0.7}s` }} pathLength={1} d={f.d} fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" /></svg>
                  <span className="block border-t border-tinta/30 pt-1">{f.q}</span>
                </div>
              ))}
            </div>
          </div>
          <figcaption className="mt-7 text-center text-sm text-tinta-suave">Ejemplo ilustrativo. No corresponde a una persona real.</figcaption>
        </figure>
        <div>
          <h2 data-ap className="titulo">Informe que la familia recibe al final</h2>
          <ul className="mt-8 grid gap-1">
            {entregables.map((e, i) => (
              <li key={e.t} data-ap style={vars({ '--d': i })} className="flex gap-4 border-b border-tinta/10 py-3.5 last:border-0">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-amarillo"><Icono nombre={e.icono} className="size-6" /></span>
                <p className="leading-snug"><b className="block font-display text-xl font-extrabold">{e.t}</b><span className="text-tinta-suave">{e.d}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const vias = [
  { t: 'Lo que cuenta', d: 'Entrevista, metas y valores', c: '#d3611b', i: 'charla' },
  { t: 'Lo que miden las pruebas', d: 'Intereses, habilidades y hábitos', c: '#a874d4', i: 'grafico' },
  { t: 'Lo que dicen los datos', d: 'Carreras, instituciones y licencias', c: '#a86b00', i: 'lupa' },
];
const cauces = ['M0 50C80 50 60 170 158 170', 'M0 170H158', 'M0 290C80 290 60 170 158 170'];

export function Metodo() {
  return (
    <section id="metodo" className="noche seccion relative overflow-hidden bg-tinta text-white">
      <div className="contenedor relative">
        <div data-ap>
          <h2 className="titulo max-w-4xl">Elegir una carrera profesional con una metodología seria da buenos resultados</h2>
          <p className="mt-5 max-w-3xl text-[1.1rem] text-[#d9c8ea]">Un estudio serio parte de una pregunta, reúne evidencias de varias fuentes (en este caso, de la familia, del estudiante, del mercado y de las tendencias) y después concluye. Aplicamos ese mismo orden para que el estudiante decida qué carrera profesional elegir.</p>
        </div>

        <div className="mt-12 grid items-center gap-5 lg:grid-cols-[1.1fr_160px_.9fr] lg:gap-0">
          <ul className="grid gap-4 lg:h-[340px] lg:grid-rows-3">
            {vias.map((v, i) => (
              <li key={v.t} data-ap="izq" style={vars({ '--d': i })} className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/8 p-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl text-white" style={{ background: v.c }}><Icono nombre={v.i} className="size-7" /></span>
                <p className="leading-snug"><b className="block font-display text-[1.35rem] leading-tight font-extrabold">{v.t}</b><span className="text-[#d9c8ea]">{v.d}</span></p>
              </li>
            ))}
          </ul>
          <svg viewBox="0 0 160 340" aria-hidden="true" className="hidden h-[340px] w-full lg:block">
            {cauces.map((d, i) => <path key={d} className="cauce" d={d} fill="none" stroke={vias[i].c} strokeWidth="4" strokeLinecap="round" />)}
          </svg>
          <Icono nombre="flecha" className="mx-auto size-10 rotate-90 text-amarillo lg:hidden" />
          <div data-ap="pop" style={vars({ '--d': 3 })} className="rounded-3xl bg-amarillo px-6 pt-4 pb-6 text-center text-[#2a0b3f]">
            <Dibujo nombre="podio" className="mx-auto w-full max-w-64 overflow-hidden! border-b-[3px] border-[#2a0b3f]" />
            <p className="mt-4 font-display text-[1.9rem] leading-none font-extrabold">Tres carreras finalistas</p>
            <p className="mt-2 leading-snug">y una matriz de decisión para compararlas</p>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {metodo.map((m, i) => (
            <li key={m.t} data-ap style={vars({ '--d': i % 2 })} className="flex gap-4">
              <Icono nombre={m.icono} className="mt-0.5 size-8 text-amarillo" />
              <div><h3 className="text-[1.4rem]">{m.t}</h3><p className="mt-1.5 text-[#d9c8ea]">{m.d}</p></div>
            </li>
          ))}
        </ul>
        <p data-ap className="mt-10 border-t border-white/20 pt-6 text-[#d9c8ea]"><b className="font-extrabold text-white">¿Y la inteligencia artificial?</b> Ayuda a buscar información, pero también puede inventar datos. Por eso cada carrera se confirma en su fuente oficial y el informe lo firma un psicólogo.</p>
      </div>
    </section>
  );
}

export function Planes() {
  return (
    <section id="planes" className="seccion fondo-hero">
      <div className="contenedor">
        <div data-ap className="mx-auto max-w-3xl text-center">
          <h2 className="titulo">Elige el plan de orientación vocacional que más se adapte a ti</h2>
          <p className="mt-4 text-[1.1rem] text-tinta-suave">Todos los planes incluyen evaluación psicológica e informe firmado.</p>
          <p className="mt-5 inline-block rounded-2xl bg-amarillo px-6 py-3 font-display text-[1.4rem] sm:text-[1.7rem] text-balance leading-tight font-extrabold text-[#2a0b3f] border-[2.5px] border-[#2a0b3f] shadow-[5px_5px_0_#59167d]">Separa con S/&nbsp;{sitio.separacion.toFixed(2)} tu primera sesión y se descuenta del plan que elijas</p>
        </div>
        <div className="mt-14 grid gap-7 lg:mt-20 lg:grid-cols-3 lg:gap-5">
          {planes.map((p, i) => (
            <article key={p.id} data-ap style={vars({ '--d': i, '--t': tono[p.color] })} className={`borde tarjeta relative flex flex-col rounded-3xl bg-white p-6 sm:p-7 ${p.recomendado ? 'plan-top max-lg:order-first lg:-my-5 lg:py-12' : ''}`}>
              {p.recomendado && <span className="absolute -top-4 left-6 -rotate-2 rounded-full border-[2.5px] border-tinta bg-amarillo px-4 py-1 text-[.95rem] font-extrabold">Recomendado</span>}
              <div className="flex items-start justify-between gap-3">
                <h3 className="pt-2 text-[1.65rem]">{p.nombre}</h3>
                <span className="escena escena--chica"><Dibujo nombre={p.id} /></span>
              </div>
              <p className="mt-2 text-tinta-suave lg:min-h-14">{p.para}</p>
              <p className="mt-4 font-display text-[3.2rem] leading-none font-extrabold tabular-nums"><span className="text-2xl">S/ </span>{p.precio}</p>
              <p className="mt-3 leading-snug"><b className="font-extrabold">{p.sesiones}</b><span className="block text-[.92rem] text-tinta-suave">{p.detalle}</span></p>
              <ul className="my-6 grid gap-2.5 border-t border-tinta/10 pt-5 text-[.98rem] leading-snug">
                {p.incluye.map((x) => <li key={x} className="flex gap-2.5"><Icono nombre="check" className="mt-0.5 size-5 text-mate-oscuro" />{x}</li>)}
              </ul>
              {p.ficha && (
                <dl className="mb-6 grid gap-3 rounded-2xl bg-suave p-4 text-[.92rem] leading-snug">
                  {p.ficha.map(([k, v]) => (
                    <div key={k}><dt className="font-extrabold">{k}</dt><dd className="text-tinta-suave">{v}</dd></div>
                  ))}
                </dl>
              )}
              {p.nota && <p className="mb-5 rounded-2xl bg-suave p-3.5 text-[.9rem] leading-snug">{p.nota}</p>}
              <div className="mt-auto">
                <a href={whatsappPlan(p.nombre, p.precio)} target="_blank" rel="noopener" className={`btn w-full py-4! text-[1.05rem] ${p.recomendado ? 'bg-amarillo text-[#2a0b3f]' : 'bg-rosa text-white'}`}>Separar {p.nombre}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Preguntas() {
  return (
    <section id="preguntas" className="seccion fondo-lila">
      <div className="contenedor grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
        <div data-ap className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="titulo">Preguntas frecuentes</h2>
          <p className="mt-4 mb-6 text-tinta-suave">¿Te queda otra duda? Escríbenos y la conversamos antes de que separes.</p>
          <a href={whatsappLink('Hola, tengo una pregunta sobre el programa de Orientación Vocacional.')} target="_blank" rel="noopener" className="btn bg-white"><Icono nombre="whatsapp" /> Pregunta por WhatsApp</a>
          <div className="escena mt-8 max-w-sm rounded-3xl max-lg:hidden" style={vars({ '--t': '#8e44ad' })}><Dibujo nombre="duda" /></div>
        </div>
        <div className="grid content-start gap-3">
          {faqs.map((f, i) => (
            <details key={f.p} name="faq" open={i === 0} data-ap style={vars({ '--d': i % 4 })} className="pregunta borde group rounded-2xl bg-white">
              <summary className="flex list-none items-center justify-between gap-4 px-5 py-4 leading-snug font-extrabold [&::-webkit-details-marker]:hidden">
                {f.p}<Icono nombre="abajo" className="size-5 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-tinta-suave">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cierre() {
  return (
    <section className="relative overflow-hidden bg-mate-oscuro pt-[clamp(4rem,8vw,6.5rem)] text-white">
      <div className="contenedor text-center">
        <h2 data-ap className="mx-auto max-w-4xl text-[clamp(2.2rem,5.4vw,4rem)]">Llega a la postulación con un <span className="text-amarillo">plan A, B y C</span></h2>
        <p data-ap className="mx-auto mt-5 max-w-xl text-[1.1rem]">Elige un plan y completa el formulario para separar tu cupo.</p>
        <div data-ap className="mx-auto mt-9 grid max-w-3xl gap-4 sm:grid-cols-3">
          {planes.map((p) => (
            <BotonSeparar key={p.id} plan={p.id} className={`flex-col gap-0.5! py-4! text-tinta ${p.recomendado ? 'bg-amarillo' : 'bg-white'}`}>
              <span className="font-display text-xl font-extrabold">{p.nombre}</span><span className="text-[.95rem]">S/ {p.precio}</span>
            </BotonSeparar>
          ))}
        </div>
      </div>
      <div data-ap className="mt-12 flex justify-center"><Dibujo nombre="cima" className="w-full min-w-[760px]" /></div>
    </section>
  );
}

export function Pie({ base = '' }: { base?: string }) {
  return (
    <footer className="bg-tinta pt-14 pb-28 text-[.98rem] text-[#d9c8ea] sm:pb-8">
      <div className="contenedor">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="sm:max-lg:col-span-2">
            <span className="inline-block rounded-2xl bg-white! px-3 py-2">
              <Image src="/logo-matefacil.webp" alt="Mate Fácil Academy" width={295} height={360} className="h-24 w-auto" />
            </span>
            <p className="mt-5 max-w-sm">Orientación vocacional para escolares de 4.º y 5.º de secundaria, egresados y universitarios que dudan de su carrera.</p>
          </div>
          <nav aria-label="Programa" className="grid content-start gap-2">
            <b className="font-display text-lg text-amarillo">Programa</b>
            {navegacion.map((n) => <a key={n.id} href={`${base}#${n.id}`} className="hover:text-white">{n.label}</a>)}
          </nav>
          <nav aria-label="Academia" className="grid content-start gap-2">
            <b className="font-display text-lg text-amarillo">Academia</b>
            {enlacesAcademia.map((e) => <a key={e.href} href={sitio.academiaUrl + e.href} className="hover:text-white">{e.label}</a>)}
            <a href={whatsappLink()} target="_blank" rel="noopener" className="hover:text-white">WhatsApp</a>
          </nav>
        </div>
        <p className="mt-12 border-t border-white/15 pt-6 text-sm">© 2026 {sitio.nombre}</p>
      </div>
    </footer>
  );
}
