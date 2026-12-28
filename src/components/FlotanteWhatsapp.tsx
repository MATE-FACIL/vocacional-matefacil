import { whatsappLink } from '@/data/sitio';
import Icono from './Icono';

// Botón fijo de WhatsApp en todas las páginas. En móvil sube cuando aparece la barra «Separa tu primera sesión» (ver estilo.css).
export default function FlotanteWhatsapp() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp" className="flotante-wa">
      <Icono nombre="whatsapp" className="size-8" />
    </a>
  );
}
