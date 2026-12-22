import {guias,definicion} from '@/data/guias';
import {sitio} from '@/data/sitio';
export const dynamic='force-static';
export function GET(){
 return new Response(['# Orientación Vocacional | Mate Fácil Academy','> '+definicion,'## Programa y guías','- [Programa, sesiones y precios]('+sitio.url+'/)',...guias.map(g=>'- ['+g.titulo+']('+sitio.url+'/'+g.slug+'/): '+g.resumen),'- [Texto completo]('+sitio.url+'/llms-full.txt)'].join('\n\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
