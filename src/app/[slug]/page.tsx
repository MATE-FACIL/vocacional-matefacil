import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import Animador from '@/components/Animador';
import { Proveedor } from '@/components/Contexto';
import Dibujo from '@/components/Dibujo';
import Guias, { Fuentes } from '@/components/Guias';
import Icono from '@/components/Icono';
import Navbar from '@/components/Navbar';
import { Pie } from '@/components/Secciones';
import { guias } from '@/data/guias';
import { sitio } from '@/data/sitio';

export const dynamicParams = false;
export const generateStaticParams = () => guias.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function leer({ params }: Props) {
  const { slug } = await params;
  return guias.find((g) => g.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await leer(props);
  const url = `${sitio.url}/${g.slug}/`;
  const title = `${g.titulo} | ${sitio.nombre}`;
  const imagen = { url: `/og/${g.slug}.png`, width: 1200, height: 630, type: 'image/png', alt: `${g.titulo} Guía de orientación vocacional de ${sitio.nombre}` };
  return {
    title,
    description: g.resumen,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: g.titulo, url, description: g.resumen, images: [imagen], locale: 'es_PE', siteName: sitio.nombre, section: g.tipo },
    twitter: { card: 'summary_large_image', title: g.titulo, description: g.resumen, images: [imagen] },
  };
}

export default async function Guia(props: Props) {
  const g = await leer(props);
  const url = `${sitio.url}/${g.slug}/`;
  const palabras = [g.resumen, g.ejercicio, ...g.pasos.flat()].join(' ').split(/\s+/).length;
  const datos = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: g.titulo, description: g.resumen, inLanguage: 'es-PE', mainEntityOfPage: url, image: `${sitio.url}/og/${g.slug}.png`, publisher: { '@type': 'EducationalOrganization', name: sitio.nombre, url: sitio.academiaUrl } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Orientación Vocacional', item: `${sitio.url}/` }, { '@type': 'ListItem', position: 2, name: g.titulo, item: url }] },
  ];
  return (
    <Proveedor>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
      <Navbar base="/" actual="guias" />
      <main className="con-tono" style={{ '--t': g.tono } as CSSProperties}>
        <article className="lectura">
          <header className="lectura__portada">
            <div className="contenedor">
              <div className="entra">
                <nav aria-label="Ruta de navegación" className="migas"><Link href="/">Orientación Vocacional</Link> <span aria-hidden="true">/</span> <Link href="/#guias">Guías</Link></nav>
                <span className="tipo">{g.tipo}</span>
                <h1>{g.titulo}</h1>
                <p className="resumen">{g.resumen}</p>
                <div className="lectura__datos">
                  <span><Icono nombre="reloj" /> {Math.max(1, Math.round(palabras / 200))} min de lectura</span>
                  <a href={`https://wa.me/?text=${encodeURIComponent(`${g.titulo} ${url}`)}`} target="_blank" rel="noopener"><Icono nombre="whatsapp" /> Compartir</a>
                </div>
              </div>
              <div className="escena escena--grande"><Dibujo nombre={g.slug} /></div>
            </div>
          </header>

          <div className="contenedor lectura__cuerpo">
            <nav aria-label="En esta guía" className="indice">
              <b>En esta guía</b>
              {g.pasos.map(([titulo], i) => <a key={titulo} href={`#paso-${i + 1}`}>{titulo}</a>)}
              <a href="#practica">Para practicar hoy</a>
            </nav>
            <div>
              <ol className="pasos">
                {g.pasos.map(([titulo, texto], i) => (
                  <li key={titulo} id={`paso-${i + 1}`} data-ap>
                    <span className="pasos__icono"><Icono nombre={g.iconos[i]} className="size-7" /></span>
                    <div><h2>{titulo}</h2><p>{texto}</p></div>
                  </li>
                ))}
              </ol>
              <aside id="practica" className="cuaderno" data-ap>
                <h2>Para practicar hoy</h2>
                <p>{g.ejercicio}</p>
              </aside>
              <Fuentes />
            </div>
          </div>
        </article>

        <div className="contenedor">
          <div className="llamado" data-ap>
            <div>
              <h2>¿Prefieres resolverlo con un psicólogo?</h2>
              <p>Tres o cuatro sesiones, informe firmado y un plan A, B y C. Desde S/ 420.</p>
              <Link className="btn bg-amarillo" href="/#planes">Comparar planes <Icono nombre="flecha" /></Link>
            </div>
            <Dibujo nombre="decidir" />
          </div>
        </div>
        <Guias actual={g.slug} />
      </main>
      <Pie base="/" />
      <Animador />
    </Proveedor>
  );
}
