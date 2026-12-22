import type { ReactNode } from 'react';
import { trazo } from './Icono';

// Dibujos propios en SVG, con el trazo de la brújula de la portada. Las animaciones están en estilo.css (d-*).
// Un elemento con clase d-* no lleva atributo transform: el CSS lo pisaría. Para ubicarlo se envuelve en otro <g>.
const N = '#16213a';
const C = { teal: '#0e9e9a', rosa: '#ff5c8a', sol: '#ffd23f', naranja: '#f7941d', azul: '#2f80ed', morado: '#8e44ad', verde: '#2bb673', papel: '#fff', gris: '#d7e0ea' };
const PIEL = ['#f0c29c', '#cf9468'];

function Icono({ n, x, y, e = 1, color = '#fff' }: { n: string; x: number; y: number; e?: number; color?: string }) {
  return <path d={trazo(n)} transform={`translate(${x - 12 * e} ${y - 12 * e}) scale(${e})`} fill="none" stroke={color} strokeWidth={2.3} />;
}

function Persona({ x, y, e = 1, ropa, pelo = '#3b2a22', piel = 0, largo = false, mochila = false }: { x: number; y: number; e?: number; ropa: string; pelo?: string; piel?: 0 | 1; largo?: boolean; mochila?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      {largo && <path d="M-27 -10a27 27 0 0 1 54 0v26q0 8-8 8h-38q-8 0-8-8z" fill={pelo} />}
      {mochila && <rect x="-45" y="24" width="24" height="48" rx="10" fill={C.naranja} />}
      <path d="M-36 90V52a36 36 0 0 1 72 0v38z" fill={ropa} />
      <path d="M-9 8h18v12a9 9 0 0 1-18 0z" fill={PIEL[piel]} />
      <circle cx="0" cy="-8" r="22" fill={PIEL[piel]} />
      <path d={largo ? 'M-23 -8a23 23 0 0 1 46 0q-22 0-30-13-4 10-16 13z' : 'M-23 -8q-4-26 23-26t23 26q-6-3-8-10-16 6-32 0-1 7-6 10z'} fill={pelo} />
      <g stroke="none" fill={N} className="d-ojos"><circle cx="-8" cy="-6" r="2.6" /><circle cx="8" cy="-6" r="2.6" /></g>
      <path d="M-6 4q6 5 12 0" fill="none" strokeWidth={3} />
      {mochila && <path d="M-20 26v28" fill="none" />}
    </g>
  );
}

function Globo({ x, y, w = 70, h = 50, color = C.papel, izq = false, children }: { x: number; y: number; w?: number; h?: number; color?: string; izq?: boolean; children: ReactNode }) {
  const cola = izq ? `M14 ${h - 2}l-8 16 24-16` : `M${w - 14} ${h - 2}l8 16-24-16`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="d-flota">
        <rect width={w} height={h} rx="16" fill={color} />
        <path d={cola} fill={color} />
        {children}
      </g>
    </g>
  );
}

const Letra = ({ x, y, t, s = 24, color = N }: { x: number; y: number; t: string; s?: number; color?: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="800" fill={color} stroke="none" className="font-display">{t}</text>
);
const Nube = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><path className="d-deriva" d="M10 24a11 11 0 0 1 2-22 16 16 0 0 1 29-1 12 12 0 0 1 5 23z" fill="#fff" /></g>
);
const Bandera = ({ x, y, c, t }: { x: number; y: number; c: string; t: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0v-50" fill="none" />
    <g className="d-ondea"><path d="M0 -50h34l-8 12 8 12H0z" fill={c} /><Letra x={14} y={-32} t={t} s={17} color="#fff" /></g>
  </g>
);
const Lapiz = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><g className="d-escribe"><g transform="rotate(38)"><path d="M-9 -78h18v58L0 0l-9-20z" fill={C.sol} /><path d="M-9 -78h18v-8a5 5 0 0 0-5-5h-8a5 5 0 0 0-5 5z" fill={C.rosa} /><path d="M-4 -9L0 0l4-9z" fill={N} /></g></g></g>
);

const escenas: Record<string, { caja: string; dibujo: ReactNode }> = {
  // ——— Guías ———
  'como-elegir-una-carrera': {
    caja: '0 0 400 300',
    dibujo: (
      <>
        <Nube x={40} y={44} /><Nube x={322} y={24} />
        <path d="M-300 304v-60q160 34 290 10 110-46 210-18t210-10q130 24 290-6v84z" fill={C.verde} />
        <path d="M118 300q20-44 82-46t66-22" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="12 12" />
        <rect x="257" y="38" width="16" height="204" rx="6" fill="#a9683a" />
        <g className="d-balancea"><path d="M238 50h94l22 21-22 21h-94z" fill={C.rosa} /><Icono n="corazon" x={288} y={71} e={1.2} /></g>
        <path d="M290 104h-92l-22 21 22 21h92z" fill={C.azul} /><Icono n="engranaje" x={236} y={125} e={1.2} />
        <g className="d-balancea d-tarde"><path d="M238 158h88l22 21-22 21h-88z" fill={C.morado} /><Icono n="pincel" x={284} y={179} e={1.2} /></g>
        <Persona x={104} y={176} e={1.45} ropa={C.sol} mochila />
        <Globo x={20} y={74} w={56} h={48}><Letra x={28} y={34} t="?" s={30} /></Globo>
      </>
    ),
  },
  'test-vocacional': {
    caja: '0 0 400 300',
    dibujo: (
      <>
        <g transform="rotate(-4 150 160)">
          <rect x="58" y="42" width="184" height="236" rx="18" fill={C.morado} />
          <rect x="74" y="66" width="152" height="196" rx="8" fill="#fff" />
          <rect x="112" y="28" width="76" height="34" rx="12" fill={C.sol} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="90" y={86 + i * 42} width="26" height="26" rx="7" fill={i < 3 ? '#dff5ea' : '#fff'} />
              {i < 3 && <path className="d-traza" style={{ animationDelay: `${0.4 + i * 0.3}s` }} pathLength={1} d={`M96 ${99 + i * 42}l6 6 12-15`} fill="none" stroke={C.verde} strokeWidth="5" />}
              <path d={`M130 ${94 + i * 42}h76M130 ${106 + i * 42}h${[50, 64, 40, 58][i]}`} fill="none" stroke={C.gris} strokeWidth="6" />
            </g>
          ))}
        </g>
        <g transform="translate(304 112)">
          <g className="d-flota">
            <circle r="72" fill="#fff" />
            <path d="M0 -52L45 -26V26L0 52L-45 26V-26zM0 -26L22 -13V13L0 26L-22 13V-13z" fill="none" stroke={C.gris} strokeWidth="3" />
            <path className="d-late" d="M0 -46L32 -18L38 22L0 24L-26 15L-40 -23z" fill="#ff5c8a88" stroke={C.rosa} />
          </g>
        </g>
        <Lapiz x={262} y={268} />
      </>
    ),
  },
  'cambiar-de-carrera': {
    caja: '0 0 400 300',
    dibujo: (
      <>
        <path d="M92 168C150 168 140 66 210 66h122" fill="none" stroke={N} strokeWidth="22" /><path d="M92 168C150 168 140 66 210 66h122" fill="none" stroke={C.naranja} strokeWidth="14" />
        <path d="M92 168C150 168 140 246 210 246h122" fill="none" stroke={N} strokeWidth="22" /><path d="M92 168C150 168 140 246 210 246h122" fill="none" stroke={C.verde} strokeWidth="14" />
        <path d="M92 168h240" fill="none" stroke={N} strokeWidth="22" /><path d="M92 168h240" fill="none" stroke={C.azul} strokeWidth="14" />
        {[[214, 66], [270, 66], [214, 168], [270, 168], [214, 246], [270, 246]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#fff" />)}
        {[[66, C.naranja, 'B'], [168, C.azul, 'A'], [246, C.verde, 'C']].map(([y, c, t]) => (
          <g key={String(t)}><circle cx="342" cy={+y} r="27" fill={String(c)} /><Letra x={342} y={+y + 9} t={String(t)} s={26} color="#fff" /></g>
        ))}
        <circle className="d-viaja" r="11" fill={C.sol} />
        <Persona x={74} y={150} e={1.25} ropa={C.rosa} piel={1} largo pelo="#1f2937" />
        <Globo x={96} y={42} w={52} h={44} izq><Letra x={26} y={31} t="?" s={27} /></Globo>
      </>
    ),
  },
  'orientacion-vocacional-para-padres': {
    caja: '0 0 400 300',
    dibujo: (
      <>
        <Globo x={42} y={26} w={96} h={56} color="#ffe8f0"><Icono n="corazon" x={48} y={28} e={1.5} color={C.rosa} /></Globo>
        <Globo x={250} y={18} w={106} h={60} izq><path d="M20 22h64M20 38h42" fill="none" stroke={C.gris} strokeWidth="7" /></Globo>
        <Persona x={122} y={138} e={1.45} ropa={C.teal} largo pelo="#5b3a29" />
        <Persona x={284} y={142} e={1.4} ropa={C.sol} />
        <rect x="24" y="222" width="352" height="26" rx="10" fill="#d99a5b" />
        <path d="M56 248v60M344 248v60" fill="none" strokeWidth="10" />
        <path d="M166 222l10-50h76l10 50z" fill="#eaf1f8" /><circle cx="214" cy="198" r="6" fill={C.azul} />
        <g transform="translate(66 206)"><ellipse cy="10" rx="18" ry="7" fill={C.sol} /><ellipse cy="2" rx="18" ry="7" fill={C.sol} /><ellipse className="d-salta" cy="-6" rx="18" ry="7" fill={C.sol} /></g>
        <path d="M318 222v-20h22v20zM340 206h6a5 5 0 0 1 0 11h-6" fill={C.rosa} />
      </>
    ),
  },
  // ——— Sesiones ———
  conocernos: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        <Persona x={66} y={84} e={1.05} ropa={C.teal} largo pelo="#5b3a29" />
        <Persona x={198} y={86} e={1.05} ropa={C.sol} piel={1} pelo="#1f2937" />
        <Globo x={92} y={14} w={56} h={36} izq><g fill={C.verde} stroke="none" className="d-puntos"><circle cx="16" cy="18" r="4.5" /><circle cx="28" cy="18" r="4.5" /><circle cx="40" cy="18" r="4.5" /></g></Globo>
      </>
    ),
  },
  evaluar: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        <rect x="48" y="20" width="126" height="150" rx="12" fill="#fff" />
        <path d="M64 40h52" fill="none" stroke={C.gris} strokeWidth="7" />
        {[[66, 40, C.rosa], [92, 62, C.azul], [118, 32, C.sol], [144, 74, C.verde]].map(([x, h, c], i) => (
          <rect key={i} className="d-sube" style={{ animationDelay: `${0.3 + i * 0.15}s` }} x={+x} y={136 - +h} width="17" height={+h} rx="4" fill={String(c)} />
        ))}
        <Lapiz x={186} y={132} />
      </>
    ),
  },
  explorar: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        {[[34, C.rosa, 'corazon'], [98, C.azul, 'engranaje'], [162, C.morado, 'pincel']].map(([x, c, i]) => (
          <g key={String(i)}><rect x={+x} y="32" width="58" height="82" rx="10" fill="#fff" /><rect x={+x + 9} y="42" width="40" height="34" rx="8" fill={String(c)} /><Icono n={String(i)} x={+x + 29} y={59} e={0.95} /><path d={`M${+x + 11} 90h36M${+x + 11} 101h22`} fill="none" stroke={C.gris} strokeWidth="5" /></g>
        ))}
        <g transform="translate(84 84)"><g className="d-busca"><path d="M20 20l26 28" fill="none" strokeWidth="13" /><path d="M20 20l26 28" fill="none" stroke={C.naranja} strokeWidth="6" /><circle r="29" fill="#ffffff55" strokeWidth="6" /><path d="M-15 -8a17 17 0 0 1 13-10" fill="none" stroke="#fff" /></g></g>
      </>
    ),
  },
  decidir: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        <Nube x={20} y={22} />
        <path d="M-220 200L-90 110l50 34L86 78l46 38 44-54 76 70 70-40 160 108z" fill={C.morado} />
        <path d="M176 62l28 26-16 8-12-8-14 10-9-9z" fill="#fff" />
        <path className="d-traza" pathLength={1} d="M40 150q44-20 74-18t32-22 28-42" fill="none" stroke={C.sol} strokeWidth="6" />
        <g transform="translate(176 62) scale(.78)"><Bandera x={0} y={0} c={C.rosa} t="A" /></g>
      </>
    ),
  },
  // ——— Dudas ———
  podio: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        {[[102, 62, C.sol, '1'], [42, 86, C.azul, '2'], [162, 100, C.verde, '3']].map(([x, y, c, t], i) => (
          <g key={String(t)} className="d-sube" style={{ animationDelay: `${0.2 + i * 0.2}s` }}><rect x={+x} y={+y} width="58" height="100" rx="6" fill={String(c)} /><Letra x={+x + 29} y={+y + 34} t={String(t)} s={26} color={t === '1' ? N : '#fff'} /></g>
        ))}
        <g transform="translate(131 36)"><path className="d-late" d="M0 -22l6.500 13 14.500 2-10.500 10 2.500 14.500L0 10.500-13 17.500l2.500-14.500L-21 -7l14.500-2z" fill={C.rosa} /></g>
      </>
    ),
  },
  puertas: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        <path d="M0 136h260" fill="none" />
        {[[28, C.gris, 'A'], [102, C.verde, 'B'], [176, C.azul, 'C']].map(([x, c, t]) => (
          <g key={String(t)}><path d={`M${+x} 136V58a28 28 0 0 1 56 0v78z`} fill={String(c)} /><Letra x={+x + 28} y={80} t={String(t)} s={27} color={t === 'A' ? N : '#fff'} /><circle cx={+x + 44} cy="100" r="4" fill={C.sol} /></g>
        ))}
        <path className="d-traza" pathLength={1} d="M56 24q38-26 70-4" fill="none" stroke={C.rosa} strokeWidth="6" /><path d="M114 22l14 0-2-14" fill="none" stroke={C.rosa} strokeWidth="6" />
      </>
    ),
  },
  monedas: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        <rect x="42" y="22" width="86" height="116" rx="14" fill={C.teal} /><rect x="54" y="34" width="62" height="26" rx="6" fill="#e3f7ef" /><Letra x={85} y={54} t="S/" s={18} />
        {[0, 1, 2].flatMap((f) => [0, 1, 2].map((c) => <circle key={`${f}${c}`} cx={64 + c * 21} cy={76 + f * 21} r="6.500" fill={f === 2 && c === 2 ? C.rosa : '#fff'} strokeWidth="3" />))}
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx="180" cy={130 - i * 13} rx="34" ry="11" fill={C.sol} />)}
        <ellipse className="d-salta" cx="180" cy="62" rx="34" ry="11" fill={C.sol} />
      </>
    ),
  },
  caminos: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        <path d="M130 150V96" fill="none" strokeWidth="26" /><path d="M130 150V96" fill="none" stroke={C.gris} strokeWidth="17" />
        {[['M130 96Q126 62 66 58', '66 40 66 76 38 58', C.naranja], ['M130 96V44', '112 46 148 46 130 16', C.azul], ['M130 96Q134 62 194 58', '194 40 194 76 222 58', C.verde]].map(([d, p, c]) => (
          <g key={d}><path d={d} fill="none" strokeWidth="24" /><polygon points={p} fill={c} strokeWidth="5" /><path d={d} fill="none" stroke={c} strokeWidth="15" /></g>
        ))}
        <circle className="d-late" cx="130" cy="98" r="15" fill={C.sol} />
      </>
    ),
  },
  reloj: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        <rect x="26" y="104" width="78" height="22" rx="5" fill={C.rosa} /><rect x="34" y="82" width="66" height="22" rx="5" fill={C.azul} /><rect x="28" y="60" width="70" height="22" rx="5" fill={C.verde} />
        <path d="M14 126h232" fill="none" />
        <circle cx="172" cy="72" r="52" fill="#fff" />
        {[0, 90, 180, 270].map((g) => <path key={g} d="M172 28v8" transform={`rotate(${g} 172 72)`} />)}
        <path d="M172 72v-20" strokeWidth="6" /><g transform="translate(172 72)"><path className="d-manecilla" d="M0 0V-34" stroke={C.rosa} strokeWidth="5" /></g><circle cx="172" cy="72" r="5" fill={C.sol} />
      </>
    ),
  },
  calendario: {
    caja: '0 0 260 150',
    dibujo: (
      <>
        {[[34, C.verde, '3'], [142, C.morado, '6']].map(([x, c, t], i) => (
          <g key={String(t)} className={i ? 'd-flota d-tarde' : 'd-flota'}><rect x={+x} y="30" width="86" height="92" rx="12" fill="#fff" /><path d={`M${+x} 54V42a12 12 0 0 1 12-12h62a12 12 0 0 1 12 12v12z`} fill={String(c)} /><path d={`M${+x + 22} 22v16M${+x + 64} 22v16`} /><Letra x={+x + 43} y={91} t={String(t)} s={32} /><Letra x={+x + 43} y={110} t="meses" s={13} /></g>
        ))}
        <path d="M124 76h12" strokeDasharray="1 7" fill="none" />
      </>
    ),
  },
  // ——— Planes ———
  brujula: {
    caja: '0 0 110 90',
    dibujo: <><circle cx="55" cy="46" r="36" fill="#fff" /><circle cx="55" cy="46" r="25" fill="#e3eefd" stroke="none" /><g transform="translate(55 46)"><g className="d-norte"><path d="M0 -24L7 0H-7z" fill={C.rosa} /><path d="M0 24L7 0H-7z" fill="#fff" /></g></g></>,
  },
  ruta: {
    caja: '0 0 110 90',
    dibujo: <><path className="d-traza" pathLength={1} d="M18 78h40a14 14 0 0 0 0-28H46a12 12 0 0 1 0-24h22" fill="none" stroke={C.teal} strokeWidth="7" /><circle cx="18" cy="78" r="7" fill="#fff" /><g transform="translate(84 40)"><path className="d-salta" d="M0 0C-9 -12-16 -17-16 -23a16 16 0 0 1 32 0C16 -17 9 -12 0 0z" fill={C.rosa} /></g></>,
  },
  'ruta-plus': {
    caja: '0 0 110 90',
    dibujo: <><path className="d-traza" pathLength={1} d="M16 78h34a14 14 0 0 0 0-28H40a12 12 0 0 1 0-24h16" fill="none" stroke={C.morado} strokeWidth="7" /><circle cx="16" cy="78" r="7" fill="#fff" /><g transform="translate(72 40)"><path className="d-salta" d="M0 0C-9 -12-16 -17-16 -23a16 16 0 0 1 32 0C16 -17 9 -12 0 0z" fill={C.rosa} /></g><circle cx="88" cy="66" r="15" fill={C.sol} /><path d="M88 59v14M81 66h14" /></>,
  },
  // ——— Apoyo ———
  duda: {
    caja: '0 0 260 190',
    dibujo: (
      <>
        <Persona x={96} y={112} e={1.35} ropa={C.azul} largo pelo="#1f2937" piel={1} />
        <Globo x={140} y={18} w={84} h={60} izq color={C.sol}><Letra x={42} y={44} t="?" s={40} /></Globo>
        <Globo x={16} y={30} w={44} h={36}><Letra x={22} y={26} t="?" s={22} /></Globo>
      </>
    ),
  },
  cima: {
    caja: '0 0 900 220',
    dibujo: (
      <>
        <Nube x={80} y={26} /><Nube x={640} y={14} /><Nube x={800} y={60} />
        <path d="M-20 240L170 96l90 72L450 44l170 122 120-78 190 152z" fill={C.teal} />
        <path d="M450 44l54 39-26 14-28-14-28 18-24-24z" fill="#fff" />
        <path className="d-traza d-lenta" pathLength={1} d="M20 214C120 206 150 150 215 165S330 188 385 128 428 84 448 62" fill="none" stroke={C.sol} strokeWidth="6" />
        <Bandera x={170} y={98} c={C.verde} t="C" /><Bandera x={740} y={90} c={C.azul} t="B" /><Bandera x={450} y={52} c={C.rosa} t="A" />
      </>
    ),
  },
};

export default function Dibujo({ nombre, className = '' }: { nombre: string; className?: string }) {
  const e = escenas[nombre];
  if (!e) return null;
  return (
    <svg viewBox={e.caja} aria-hidden="true" className={`dibujo ${className}`} stroke={N} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
      {e.dibujo}
    </svg>
  );
}
