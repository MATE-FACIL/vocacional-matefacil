'use client';

import Tema from './Tema';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { enlacesAcademia, navegacion, sitio, whatsappLink } from '@/data/sitio';
import { usePagina } from './Contexto';
import Icono from './Icono';

// En las guías se usa con base="/": los enlaces vuelven a las secciones de la portada.
export default function Navbar({ base = '', actual }: { base?: string; actual?: string }) {
  const { separar } = usePagina();
  const [activa, setActiva] = useState('');
  const [conScroll, setConScroll] = useState(false);
  const [menu, setMenu] = useState(false);
  const [academia, setAcademia] = useState(false);
  const cabecera = useRef<HTMLElement>(null);
  const progreso = useRef<HTMLDivElement>(null);

  // Barra de progreso y sombra. El ancho se escribe directo en el DOM para no renderizar en cada scroll.
  useEffect(() => {
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const total = document.documentElement.scrollHeight - innerHeight;
      if (progreso.current) progreso.current.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
      setConScroll(scrollY > 40);
    };
    const alMover = () => { pedido ||= requestAnimationFrame(medir); };
    alMover();
    addEventListener('scroll', alMover, { passive: true });
    return () => { removeEventListener('scroll', alMover); cancelAnimationFrame(pedido); };
  }, []);

  // Marca en el menú la sección que se está leyendo
  useEffect(() => {
    if (actual) return;
    const visibles = new Set<string>();
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) visibles.add(e.target.id); else visibles.delete(e.target.id); });
      setActiva(navegacion.find((n) => visibles.has(n.id))?.id ?? '');
    }, { rootMargin: '-35% 0px -55% 0px' });
    navegacion.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [actual]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); setAcademia(false); } };
    const fuera = (e: PointerEvent) => { if (!cabecera.current?.contains(e.target as Node)) { setMenu(false); setAcademia(false); } };
    // Al pasar a escritorio con el menú abierto, se cierra y se devuelve el scroll
    const ancho = matchMedia('(min-width: 1180px)');
    const alEnsanchar = () => { if (ancho.matches) setMenu(false); };
    document.addEventListener('keydown', tecla);
    document.addEventListener('pointerdown', fuera);
    ancho.addEventListener('change', alEnsanchar);
    return () => {
      document.removeEventListener('keydown', tecla);
      document.removeEventListener('pointerdown', fuera);
      ancho.removeEventListener('change', alEnsanchar);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [menu]);

  // Espera a que el menú se cierre y devuelva el scroll antes de moverse
  const irAlFormulario = () => { setMenu(false); setTimeout(separar, 60); };

  return (
    <header ref={cabecera} className={`sticky top-0 z-50 border-b-[2.5px] border-tinta bg-white transition-shadow ${conScroll ? 'shadow-[0_4px_0_#2a0b3f]' : ''}`}>
      <div className="contenedor flex min-h-18 items-center gap-2">
        <a href={`${base}#inicio`} className="flex shrink-0 items-center gap-3" aria-label="Orientación Vocacional de Mate Fácil Academy, inicio">
          <Image src="/logo-matefacil.webp" alt="" width={295} height={360} priority className="my-1 h-14 w-auto sm:h-16" />
          <span className="border-l-2 border-tinta/20 pl-3 font-display text-[.95rem] leading-[1.05] font-extrabold sm:text-lg">
            Orientación<br /><span className="text-mate-oscuro">Vocacional</span>
          </span>
        </a>

        <nav aria-label="Principal" className="mx-auto hidden items-center gap-0.5 min-[1180px]:flex">
          {navegacion.map((n) => (
            <a key={n.id} href={`${base}#${n.id}`} aria-current={(actual ?? activa) === n.id ? 'location' : undefined}
              className="rounded-xl border-2 border-transparent px-3 py-1.5 text-[.95rem] font-bold whitespace-nowrap transition-colors hover:bg-suave aria-[current]:border-tinta aria-[current]:bg-amarillo">
              {n.label}
            </a>
          ))}
          <div className="relative">
            <button type="button" aria-expanded={academia} aria-controls="menu-academia" onClick={() => setAcademia(!academia)}
              className="flex items-center gap-1 rounded-xl px-3 py-1.5 text-[.95rem] font-bold hover:bg-suave aria-expanded:bg-suave">
              Academia <Icono nombre="abajo" className={`size-4 transition-transform ${academia ? 'rotate-180' : ''}`} />
            </button>
            {academia && (
              <div id="menu-academia" className="entra borde absolute top-full right-0 mt-4 grid w-80 gap-1 rounded-2xl bg-white p-2.5 shadow-sticker">
                {enlacesAcademia.map((e) => (
                  <a key={e.href} href={sitio.academiaUrl + e.href} className="flex items-center gap-3 rounded-xl p-2 hover:bg-suave">
                    <span className={`grid size-10 place-items-center rounded-xl border-2 border-tinta text-white ${e.color}`}><Icono nombre={e.icono} /></span>
                    <span className="leading-tight"><b className="block font-extrabold">{e.label}</b><small className="text-tinta-suave">{e.extra}</small></span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2.5 min-[1180px]:ml-0">
          <Tema />
          <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp" className="btn bg-white p-2.5! max-sm:hidden"><Icono nombre="whatsapp" /></a>
          <button type="button" onClick={irAlFormulario} className="btn bg-rosa px-4! py-2.5! text-[.95rem] whitespace-nowrap text-white max-sm:hidden">Separa tu cupo</button>
          <button type="button" aria-expanded={menu} aria-controls="menu-movil" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenu(!menu)}
            className="btn bg-amarillo p-2.5! min-[1180px]:hidden"><Icono nombre={menu ? 'cerrar' : 'menu'} className="size-6" /></button>
        </div>
      </div>

      {menu && (
        <nav id="menu-movil" aria-label="Menú móvil" className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto border-t-[2.5px] border-tinta bg-white min-[1180px]:hidden">
          <div className="contenedor entra grid gap-6 py-6">
            <div className="grid">
              {navegacion.map((n) => (
                <a key={n.id} href={`${base}#${n.id}`} onClick={() => setMenu(false)} className="flex items-center justify-between border-b-2 border-tinta/10 py-3.5 font-display text-2xl font-extrabold">
                  {n.label} <Icono nombre="flecha" />
                </a>
              ))}
            </div>
            <div className="grid gap-2.5">
              <button type="button" onClick={irAlFormulario} className="btn bg-rosa py-4 text-lg text-white">Separa tu cupo con S/ {sitio.separacion.toFixed(2)}</button>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn bg-white"><Icono nombre="whatsapp" /> Pregunta por WhatsApp</a>
            </div>
            <div>
              <p className="mb-2 font-extrabold text-tinta-suave">Más de la academia</p>
              <div className="grid grid-cols-2 gap-2.5">
                {enlacesAcademia.map((e) => (
                  <a key={e.href} href={sitio.academiaUrl + e.href} className="rounded-xl border-2 border-tinta p-3 leading-tight font-extrabold">{e.label}</a>
                ))}
              </div>
            </div>
          </div>
        </nav>
      )}
      <div ref={progreso} aria-hidden="true" className="absolute inset-x-0 -bottom-[2.5px] h-1 origin-left bg-linear-to-r from-mate via-explorer to-amarillo" style={{ transform: 'scaleX(0)' }} />
    </header>
  );
}
