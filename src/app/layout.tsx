import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import type { ReactNode } from 'react';
import FlotanteWhatsapp from '@/components/FlotanteWhatsapp';
import { sitio } from '@/data/sitio';
import './globals.css';
import './estilo.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--fuente-display', display: 'swap' });
const texto = Nunito({ subsets: ['latin'], variable: '--fuente-texto', display: 'swap' });

const titulo = 'Orientación Vocacional en Perú | Mate Fácil Academy';
const descripcion = 'Orientación vocacional para escolares, egresados y universitarios en Perú. Explora carreras, compara planes desde S/ 420 y conoce las sesiones con un psicólogo colegiado.';

const imagen = { url: '/og/inicio.png', width: 1200, height: 630, type: 'image/png', alt: 'Orientación Vocacional en Perú, de Mate Fácil Academy' };

export const metadata: Metadata = {
  metadataBase: new URL(sitio.url),
  title: titulo,
  description: descripcion,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', url: '/', siteName: sitio.nombre, title: titulo, description: descripcion, locale: 'es_PE',
    images: [imagen],
  },
  twitter: { card: 'summary_large_image', title: titulo, description: descripcion, images: [imagen] },
  icons: { icon: '/favicon-32.png', apple: '/apple-touch-icon.png' },
};

export const viewport: Viewport = { colorScheme: 'light' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang="es-PE" className={`${display.variable} ${texto.variable}`}>
      <head><script dangerouslySetInnerHTML={{__html:`let tema;try{tema=localStorage.getItem('tema')}catch{}document.documentElement.dataset.tema=tema==='oscuro'?'oscuro':'claro'`}} /></head>
      <body>{children}<FlotanteWhatsapp /></body>
    </html>
  );
}
