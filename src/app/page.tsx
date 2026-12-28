import Animador from '@/components/Animador';
import Guias from '@/components/Guias';
import BarraMovil from '@/components/BarraMovil';
import Brujula from '@/components/Brujula';
import { Proveedor } from '@/components/Contexto';
import Dudas from '@/components/Dudas';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import { Cierre, Cinta, Metodo, Pie, Planes, Preguntas, Resultado, Sesiones } from '@/components/Secciones';
import { faqs, planes, sitio } from '@/data/sitio';

const jsonld = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Programa de Orientación Vocacional',
    serviceType: 'Orientación vocacional',
    url: sitio.url,
    areaServed: { '@type': 'Country', name: 'Perú' },
    provider: { '@type': 'EducationalOrganization', '@id': `${sitio.academiaUrl}/#organizacion`, name: sitio.nombre, url: sitio.academiaUrl, telephone: `+${sitio.whatsapp}` },
    offers: planes.map((p) => ({ '@type': 'Offer', name: p.nombre, price: p.precio, priceCurrency: 'PEN', url: `${sitio.url}/#planes` })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
  },
];

export default function Pagina() {
  return (
    <Proveedor>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <Navbar />
      <main>
        <Hero />
        <Cinta />
        <Brujula />
        <Guias />
        <Dudas />
        <Sesiones />
        <Resultado />
        <Metodo />
        <Planes />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
      <BarraMovil />
      <Animador />
    </Proveedor>
  );
}
