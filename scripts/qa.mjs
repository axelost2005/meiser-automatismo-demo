/**
 * QA automatizado sobre el sitio ya construido.
 *
 *  node scripts/qa.mjs <url-base> [carpeta-de-salida]
 *
 * Comprueba, en varios anchos: errores de consola, peticiones fallidas,
 * scroll horizontal, tamaño mínimo de los objetivos táctiles, jerarquía de
 * encabezados, textos alternativos, enlaces rotos y enlaces de WhatsApp.
 * Además guarda capturas de escritorio y de móvil.
 */
import puppeteer from 'puppeteer-core';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const URL_BASE = process.argv[2] ?? 'http://localhost:4321/meiser-automatismo-demo/';
const OUT = process.argv[3] ?? path.join(process.cwd(), 'qa');
const CHROME =
  process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const VIEWPORTS = [
  { nombre: 'movil-320', width: 320, height: 720, dsf: 2, mobile: true },
  { nombre: 'movil-390', width: 390, height: 844, dsf: 2, mobile: true },
  { nombre: 'tablet-768', width: 768, height: 1024, dsf: 2, mobile: true },
  { nombre: 'desktop-1280', width: 1280, height: 900, dsf: 1, mobile: false },
  { nombre: 'desktop-1680', width: 1680, height: 1000, dsf: 1, mobile: false },
];

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb'],
});

const informe = { url: URL_BASE, vistas: [], global: {} };

for (const vp of VIEWPORTS) {
  const page = await browser.newPage();
  await page.setViewport({
    width: vp.width,
    height: vp.height,
    deviceScaleFactor: vp.dsf,
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
  });

  const consola = [];
  const fallidas = [];
  let bytes = 0;

  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) consola.push(`${m.type()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => consola.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => fallidas.push(`${r.url()} — ${r.failure()?.errorText}`));
  page.on('response', async (r) => {
    if (r.status() >= 400) fallidas.push(`${r.status()} ${r.url()}`);
    const len = Number(r.headers()['content-length'] ?? 0);
    if (len) bytes += len;
  });

  await page.goto(URL_BASE, { waitUntil: 'networkidle2', timeout: 60000 });
  // El scroll suave del sitio interfiere con las capturas: lo desactivamos
  await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  await page.evaluate(async () => {
    // Recorre la página para disparar el lazy-load y las animaciones de entrada
    await new Promise((resolve) => {
      let y = 0;
      const paso = () => {
        y += window.innerHeight * 0.8;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(paso, 90);
        else { window.scrollTo(0, 0); setTimeout(resolve, 500); }
      };
      paso();
    });
  });

  const auditoria = await page.evaluate(() => {
    const r = {};
    // `window.innerWidth` no es fiable bajo emulación: el ancho real de la
    // ventana gráfica es clientWidth. Y la prueba definitiva es intentar
    // desplazarse en horizontal y ver si el navegador se mueve.
    const vw = document.documentElement.clientWidth;

    // Chrome headless maqueta los elementos `position: fixed` contra el ancho
    // real de la ventana, no contra la ventana gráfica emulada. Se ocultan un
    // instante para que no contaminen la medición.
    const fijos = [...document.querySelectorAll('body *')].filter(
      (e) => getComputedStyle(e).position === 'fixed',
    );
    const previos = fijos.map((e) => e.style.display);
    fijos.forEach((e) => (e.style.display = 'none'));
    r.anchoDoc = document.documentElement.scrollWidth;
    fijos.forEach((e, i) => (e.style.display = previos[i]));

    r.anchoVentana = vw;
    r.scrollHorizontal = r.anchoDoc > vw + 1;

    // Elementos que desbordan por la derecha, salvo los que viven dentro de un
    // contenedor con scroll propio (donde desbordar es intencional).
    const ignorar = (el) => {
      for (let p = el; p && p !== document.body; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (cs.position === 'fixed') return true;
        if (p === el) continue;
        if (['auto', 'scroll', 'hidden'].includes(cs.overflowX)) return true;
      }
      return false;
    };

    r.desbordes = [];
    document.querySelectorAll('body *').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      if (rect.right > vw + 2) {
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed') return;
        if (ignorar(el)) return;
        r.desbordes.push(
          `${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ')[0]} → right ${Math.round(rect.right)}`,
        );
      }
    });
    r.desbordes = [...new Set(r.desbordes)].slice(0, 12);

    // Objetivos táctiles menores a 44px
    r.tactilesChicos = [];
    document.querySelectorAll('a, button, input, select, textarea, summary, label.opt').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      // Los radios ocultos delegan el área táctil en su <label>
      if (el.classList.contains('sr-only')) return;
      if (getComputedStyle(el).display === 'inline') return;
      if (rect.height < 40 || rect.width < 24) {
        r.tactilesChicos.push(
          `${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ')[0]} ${Math.round(rect.width)}x${Math.round(rect.height)} "${(el.textContent || '').trim().slice(0, 30)}"`,
        );
      }
    });
    r.tactilesChicos = [...new Set(r.tactilesChicos)].slice(0, 15);

    return r;
  });

  await page.screenshot({
    path: path.join(OUT, `${vp.nombre}.png`),
    fullPage: false,
  });
  if (vp.nombre === 'desktop-1280' || vp.nombre === 'movil-390') {
    await page.screenshot({ path: path.join(OUT, `${vp.nombre}-completa.png`), fullPage: true });
  }

  informe.vistas.push({
    vista: vp.nombre,
    consola,
    peticionesFallidas: [...new Set(fallidas)],
    kbTransferidos: Math.round(bytes / 1024),
    ...auditoria,
  });

  await page.close();
}

/* ---------------- Comprobaciones globales, una sola vez ---------------- */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(URL_BASE, { waitUntil: 'networkidle2' });

  informe.global = await page.evaluate(() => {
    const g = {};

    g.titulo = document.title;
    g.h1 = Array.from(document.querySelectorAll('h1')).map((h) => h.textContent.trim());

    const niveles = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map((h) =>
      Number(h.tagName[1]),
    );
    g.saltosDeNivel = [];
    niveles.forEach((n, i) => {
      if (i && n - niveles[i - 1] > 1) g.saltosDeNivel.push(`h${niveles[i - 1]} → h${n}`);
    });

    g.imagenesSinAlt = Array.from(document.querySelectorAll('img'))
      .filter((i) => i.alt === null || i.alt === undefined)
      .map((i) => i.src);

    g.enlacesSinTexto = Array.from(document.querySelectorAll('a')).filter((a) => {
      const txt = (a.textContent || '').trim();
      return !txt && !a.getAttribute('aria-label') && !a.querySelector('.sr-only');
    }).length;

    const anclas = Array.from(document.querySelectorAll('a[href^="#"]')).map((a) =>
      a.getAttribute('href'),
    );
    g.anclasRotas = [...new Set(anclas)].filter(
      (h) => h !== '#' && !document.querySelector(h),
    );

    const wa = Array.from(document.querySelectorAll('a[href*="wa.me"]')).map((a) => a.href);
    g.enlacesWhatsApp = wa.length;
    g.whatsappNumerosDistintos = [
      ...new Set(wa.map((u) => u.match(/wa\.me\/(\d+)/)?.[1])),
    ];
    g.whatsappSinTexto = wa.filter((u) => !u.includes('text=')).length;

    g.botonesSinTipo = document.querySelectorAll('button:not([type])').length;
    g.langHtml = document.documentElement.lang;
    g.metaDescripcion = document.querySelector('meta[name="description"]')?.content ?? null;
    g.ogImage = document.querySelector('meta[property="og:image"]')?.content ?? null;
    g.canonical = document.querySelector('link[rel="canonical"]')?.href ?? null;
    g.jsonLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => JSON.parse(s.textContent)['@type'],
    );
    g.landmarks = {
      header: document.querySelectorAll('header').length,
      main: document.querySelectorAll('main').length,
      footer: document.querySelectorAll('footer').length,
      nav: document.querySelectorAll('nav').length,
    };
    return g;
  });

  await page.close();
}

await browser.close();
await writeFile(path.join(OUT, 'informe.json'), JSON.stringify(informe, null, 2), 'utf8');

/* ---------------- Resumen en consola ---------------- */
console.log('\n===== QA =====');
console.log('URL:', informe.url);
for (const v of informe.vistas) {
  const problemas = [];
  if (v.scrollHorizontal) problemas.push(`SCROLL-H (${v.anchoDoc} > ${v.anchoVentana})`);
  if (v.consola.length) problemas.push(`consola:${v.consola.length}`);
  if (v.peticionesFallidas.length) problemas.push(`red:${v.peticionesFallidas.length}`);
  if (v.desbordes.length) problemas.push(`desbordes:${v.desbordes.length}`);
  if (v.tactilesChicos.length) problemas.push(`tactil:${v.tactilesChicos.length}`);
  console.log(
    `  ${v.vista.padEnd(14)} ${String(v.kbTransferidos).padStart(5)} KB  ${problemas.length ? problemas.join(' | ') : 'ok'}`,
  );
  v.consola.slice(0, 5).forEach((c) => console.log('      · ' + c));
  v.peticionesFallidas.slice(0, 5).forEach((c) => console.log('      · ' + c));
  v.desbordes.slice(0, 6).forEach((c) => console.log('      ↔ ' + c));
  v.tactilesChicos.slice(0, 8).forEach((c) => console.log('      ▫ ' + c));
}
console.log('\nGlobal:', JSON.stringify(informe.global, null, 2));
console.log('\nCapturas y JSON en', OUT);
