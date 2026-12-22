// Íconos lineales sin dependencias, con el mismo trazo que la web principal.
const trazos: Record<string, string> = {
  casa: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  laboratorio: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9',
  sol: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5',
  mate: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 8.5h4M9 6.5v4M13.5 8.5H17M7.2 14.2l3.6 3.6M10.8 14.2l-3.6 3.6M13.5 15H17M13.5 17.5H17',
  charla: 'M4 4h12v9H9l-5 4zM19 9h1v11l-4-3h-5v-1',
  grafico: 'M4 20h16M7 20v-7M12 20V5M17 20v-10',
  lupa: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  bandera: 'M6 21V4M6 4h12l-3 4 3 4H6',
  informe: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4',
  ranking: 'M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1',
  ficha: 'M3 6h18v12H3zM7 10h3v4H7zM13 10h5M13 14h4',
  ruta: 'M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7',
  calendario: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',
  escudo: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
  regla: 'M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2',
  triangulo: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  flecha: 'M5 12h14M13 6l6 6-6 6',
  abajo: 'M6 9l6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  cerrar: 'M6 6l12 12M18 6L6 18',
  reloj: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  familia: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.8c3 0 6 1.7 6 5.2',
  corazon: 'M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z',
  engranaje: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2',
  pincel: 'M4 20c0-3 1-5 4-5a3 3 0 0 1 0 5zM10 14L20 4M9 13l3 3',
  balanza: 'M12 4v16M7 20h10M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z',
  libro: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',
  whatsapp: 'M4 20l1.3-4A8 8 0 1 1 8.4 19zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z',
};

export function trazo(nombre: string) {
  return trazos[nombre] ?? trazos.check;
}

export default function Icono({ nombre, className = 'size-5' }: { nombre: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={trazo(nombre)} />
    </svg>
  );
}
