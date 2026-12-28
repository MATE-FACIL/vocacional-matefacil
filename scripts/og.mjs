// Genera las imágenes Open Graph (1200 × 630) en public/og/ a partir del sitio compilado.
// Uso: pnpm build && pnpm og && pnpm build   (necesita Google Chrome instalado)
// Al agregar una guía en src/data/guias.ts, su imagen se crea sola con este comando.
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { chromium } from 'playwright-core';

const raiz = 'out';
const destino = 'public/og';
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp' };
const servidor = createServer((q, r) => {
  let ruta = decodeURIComponent(q.url.split('?')[0]);
  if (ruta.endsWith('/')) ruta += 'index.html';
  const archivo = join(raiz, ruta);
  if (!existsSync(archivo) || statSync(archivo).isDirectory()) return r.writeHead(404).end();
  r.writeHead(200, { 'content-type': tipos[extname(archivo)] ?? 'application/octet-stream' }).end(readFileSync(archivo));
});
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${servidor.address().port}`;

const slugs = [...readFileSync(join(raiz, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/[^/]+\/([^<]*?)\/?<\/loc>/g)].map((m) => m[1]);
mkdirSync(destino, { recursive: true });
const navegador = await chromium.launch({ channel: 'chrome' });

await Promise.all(slugs.map(async (slug) => {
  const p = await navegador.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', javaScriptEnabled: false }); // sin JS: React no repone la página ni quita las fuentes
  await p.goto(slug ? `${base}/${slug}/` : `${base}/`, { waitUntil: 'networkidle' });
  await p.evaluate((esGuia) => {
    const tono = esGuia ? getComputedStyle(document.querySelector('main')).getPropertyValue('--t') : '#59167d';
    const titulo = esGuia ? document.querySelector('h1').textContent : 'Orientación Vocacional en Perú';
    const etiqueta = esGuia ? document.querySelector('.tipo').textContent : '';
    const apoyo = esGuia ? '' : 'Sesiones con psicólogo colegiado, informe firmado y plan A, B y C';
    const dibujo = document.querySelector(esGuia ? '.escena--grande svg' : '#brujula svg[viewBox="0 0 400 400"]').outerHTML;
    document.body.innerHTML = `
      <div style="width:1200px;height:630px;display:grid;grid-template-columns:1fr 500px;background:#fff;color:#2a0b3f">
        <div style="padding:52px 24px 52px 64px;display:flex;flex-direction:column">
          <div style="display:flex;gap:18px;align-items:center"><img src="/logo-matefacil.webp" style="height:104px">
            <b class="font-display" style="font-size:29px;line-height:1.08;font-weight:800">Orientación<br><span style="color:#59167d">Vocacional</span></b></div>
          <div style="margin:auto 0">
            ${etiqueta ? `<span style="display:inline-block;background:${tono};color:#fff;border-radius:99px;padding:8px 22px;font-size:25px;font-weight:800;margin-bottom:20px"></span>` : ''}
            <h1 class="font-display" style="font-size:${titulo.length > 38 ? 58 : 66}px;line-height:1.04;letter-spacing:-.035em;font-weight:800;text-wrap:balance"></h1>
            ${apoyo ? '<p style="font-size:28px;line-height:1.35;margin-top:22px;color:#5a4a6e;font-weight:700"></p>' : ''}
          </div>
          <span style="font-size:24px;font-weight:800;color:${tono}">vocacional.matefacilacademy.org</span>
        </div>
        <div id="og-dibujo" style="display:grid;justify-items:center;align-items:${esGuia ? 'end' : 'center'};overflow:hidden;background:color-mix(in srgb, ${tono} 17%, #fff)">${dibujo}</div>
      </div>`;
    document.querySelector('h1').textContent = titulo;
    if (etiqueta) document.querySelector('h1').previousElementSibling.textContent = etiqueta;
    if (apoyo) document.querySelector('p').textContent = apoyo;
    const svg = document.querySelector('#og-dibujo svg');
    svg.removeAttribute('class');
    svg.style.cssText = `width:${esGuia ? 490 : 400}px;height:auto;max-width:none;overflow:visible`;
  }, Boolean(slug));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${destino}/${slug || 'inicio'}.png` });
  console.log(`${destino}/${slug || 'inicio'}.png`);
}));
await navegador.close();
servidor.close();
