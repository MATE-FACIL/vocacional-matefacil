import {guias,definicion,fuentes} from '@/data/guias';
import {sitio,planes,faqs,sesiones,metodo,entregables,audiencias} from '@/data/sitio';
export const dynamic='force-static';
export function GET(){
 const partes=['# Orientación Vocacional | '+sitio.nombre,sitio.url+'/',definicion,
 ...Object.values(audiencias).flatMap(a=>[...(a.gancho?[a.gancho]:[]),...a.bajada,...a.dudas.map(d=>d.p+' '+d.r)]),
 '## Sesiones del Plan Ruta',...sesiones.map(s=>[s.nombre,s.minutos,s.que,s.familia,s.producto].join(' · ')),
 ...[...metodo,...entregables].map(m=>m.t+' — '+m.d),
 '## Planes en Perú',...planes.map(p=>[p.nombre,'S/ '+p.precio,p.sesiones,p.detalle,p.para,...p.incluye,p.nota].filter(Boolean).join(' · ')),
 ...faqs.map(f=>'## '+f.p+'\n'+f.r),
 ...guias.flatMap(g=>['# '+g.titulo,sitio.url+'/'+g.slug+'/',g.resumen,...g.pasos.map(([t,p])=>'## '+t+'\n'+p),g.ejercicio]),
 ...fuentes.map(f=>f.join(' — '))];
 return new Response(partes.join('\n\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
