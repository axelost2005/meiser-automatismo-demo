/**
 * Prueba las interacciones reales del sitio: menú móvil, formulario,
 * generación del mensaje de WhatsApp, lightbox, acordeón y teclado.
 *   node scripts/interacciones.mjs <url>
 */
import puppeteer from 'puppeteer-core';

const URL = process.argv[2] ?? 'http://localhost:4323/meiser-automatismo-demo/';
const CHROME =
  process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const resultados = [];
const check = (nombre, ok, detalle = '') => {
  resultados.push({ nombre, ok, detalle });
  console.log(`${ok ? '  OK  ' : ' FALLA'} ${nombre}${detalle ? ' — ' + detalle : ''}`);
};

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox'],
});

/* ============================ MÓVIL ============================ */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(URL, { waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });

  // --- Menú móvil ---
  const cerradoInicial = await page.$eval('[data-menu]', (e) => e.hasAttribute('hidden'));
  check('menú móvil arranca cerrado', cerradoInicial);

  await page.click('[data-menu-toggle]');
  await new Promise((r) => setTimeout(r, 350));
  const abierto = await page.evaluate(() => {
    const m = document.querySelector('[data-menu]');
    const t = document.querySelector('[data-menu-toggle]');
    return {
      visible: !m.hidden && m.classList.contains('is-open'),
      expanded: t.getAttribute('aria-expanded'),
      bodyLock: document.body.style.overflow,
      foco: document.activeElement?.tagName + '.' + document.activeElement?.className,
    };
  });
  check('menú móvil abre', abierto.visible && abierto.expanded === 'true');
  check('bloquea el scroll del body', abierto.bodyLock === 'hidden');
  check('mueve el foco al panel', abierto.foco.includes('mmenu') || abierto.foco === 'A.', abierto.foco);

  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 400));
  const cerradoEsc = await page.evaluate(() => ({
    oculto: document.querySelector('[data-menu]').hidden,
    expanded: document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded'),
    bodyLock: document.body.style.overflow,
  }));
  check('Escape cierra el menú', cerradoEsc.oculto && cerradoEsc.expanded === 'false');
  check('devuelve el scroll al body', cerradoEsc.bodyLock === '');

  // --- Barra fija de CTA ---
  await page.evaluate(() => window.scrollTo(0, 2000));
  await new Promise((r) => setTimeout(r, 600));
  const barra = await page.$eval('[data-cbar]', (e) => e.hasAttribute('data-visible'));
  check('barra móvil de CTA aparece al bajar', barra);

  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 600));
  const barraOculta = await page.$eval('[data-cbar]', (e) => !e.hasAttribute('data-visible'));
  check('barra móvil se oculta en el hero', barraOculta);

  await page.close();
}

/* =========================== ESCRITORIO =========================== */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 950 });
  await page.goto(URL, { waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });

  // --- Selector de diagnóstico (radios + :has) ---
  await page.click('label[for="comp-4"]');
  await new Promise((r) => setTimeout(r, 200));
  const panel = await page.evaluate(() => {
    const visibles = Array.from(document.querySelectorAll('.diag__panel')).filter(
      (p) => getComputedStyle(p).display !== 'none',
    );
    return { cantidad: visibles.length, titulo: visibles[0]?.querySelector('h3')?.textContent };
  });
  check(
    'selector de diagnóstico cambia de panel',
    panel.cantidad === 1 && panel.titulo === 'Sensores y fotocélulas',
    panel.titulo,
  );

  // --- Acordeón de preguntas ---
  await page.evaluate(() => document.querySelector('.qa summary').click());
  await new Promise((r) => setTimeout(r, 200));
  const abiertoQa = await page.$eval('.qa', (e) => e.open);
  check('acordeón de preguntas abre', abiertoQa);

  // --- Lightbox ---
  await page.evaluate(() => document.querySelector('[data-lightbox]').click());
  await new Promise((r) => setTimeout(r, 300));
  const lb = await page.evaluate(() => {
    const d = document.querySelector('[data-lightbox-dialog]');
    const img = document.querySelector('[data-lightbox-img]');
    return { abierto: d.open, src: img.getAttribute('src'), alt: img.alt };
  });
  check('lightbox abre con la imagen correcta', lb.abierto && !!lb.src && !!lb.alt);

  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 250));
  check('Escape cierra el lightbox', await page.$eval('[data-lightbox-dialog]', (d) => !d.open));

  /* --------------------- Formulario --------------------- */
  // 1. Envío vacío: no debe abrir nada y debe marcar errores
  await page.evaluate(() => document.querySelector('[data-form] button[type="submit"]').click());
  await new Promise((r) => setTimeout(r, 250));
  const errores = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.err'))
      .map((e) => e.textContent)
      .filter(Boolean),
  );
  check('el formulario vacío muestra errores', errores.length >= 2, `${errores.length} errores`);

  const focoInvalido = await page.evaluate(() => document.activeElement?.id || document.activeElement?.name);
  check('enfoca el primer campo inválido', focoInvalido === 'f-nombre', String(focoInvalido));

  const aria = await page.$eval('#f-nombre', (e) => e.getAttribute('aria-invalid'));
  check('marca aria-invalid en el campo con error', aria === 'true');

  // 2. Completar y verificar el mensaje generado
  await page.type('#f-nombre', 'Laura Giménez');
  await page.type('#f-localidad', 'Mar del Plata, Constitución');
  await page.type('#f-telefono', '223 555-1234');
  await page.evaluate(() => {
    document.querySelector('input[name="sistema"][value="Portón"]').click();
    document.querySelector('input[name="manual"][value="No"]').click();
    document.querySelector('input[name="corriente"][value="Sí"]').click();
  });
  await page.select('#f-servicio', 'Reparación / servicio técnico');
  await page.select('#f-antiguedad', 'Entre 5 y 10 años');
  await page.type('#f-marca', 'no la conozco');
  await page.type('#f-detalle', 'El portón abre pero al cerrar se frena a la mitad y vuelve solo.');
  await new Promise((r) => setTimeout(r, 200));

  const preview = await page.$eval('[data-preview]', (e) => e.textContent);
  const contiene = (s) => preview.includes(s);
  check(
    'la vista previa arma el mensaje completo',
    contiene('Laura Giménez') &&
      contiene('Portón') &&
      contiene('Reparación / servicio técnico') &&
      contiene('Entre 5 y 10 años') &&
      contiene('se frena a la mitad'),
  );

  // 3. El envío abre wa.me con el texto codificado
  const nueva = new Promise((res) => browser.once('targetcreated', res));
  await page.evaluate(() => document.querySelector('[data-form] button[type="submit"]').click());
  const target = await Promise.race([
    nueva,
    new Promise((r) => setTimeout(() => r(null), 4000)),
  ]);
  // wa.me redirige a api.whatsapp.com/send/, así que aceptamos las dos formas
  const urlWa = target?.url() ?? '';
  check(
    'el envío abre WhatsApp con el número real',
    /^https:\/\/(wa\.me\/5492236886748|api\.whatsapp\.com\/send\/?\?phone=5492236886748)/.test(urlWa),
    urlWa.slice(0, 70),
  );
  const texto = decodeURIComponent((urlWa.split('text=')[1] ?? '').replace(/\+/g, ' '));
  check(
    'el texto viaja completo en la URL',
    texto.includes('Laura Giménez') && texto.includes('se frena a la mitad'),
    texto.slice(0, 60),
  );
  const p2 = await target?.page?.();
  await p2?.close?.();

  /* --------------------- Teclado --------------------- */
  await page.goto(URL, { waitUntil: 'networkidle2' });
  const primerTab = await page.evaluate(async () => {
    document.body.focus();
    return null;
  });
  await page.keyboard.press('Tab');
  const foco1 = await page.evaluate(() => document.activeElement?.className);
  check('el primer tabulador llega al enlace de salto', String(foco1).includes('skip-link'), String(foco1));

  const anillo = await page.evaluate(() => {
    const el = document.querySelector('.btn--primary');
    el.focus();
    const cs = getComputedStyle(el);
    return { estilo: cs.outlineStyle, ancho: cs.outlineWidth };
  });
  check('los botones muestran anillo de foco', anillo.estilo !== 'none' && parseFloat(anillo.ancho) >= 2, JSON.stringify(anillo));

  await page.close();
}

await browser.close();

const fallos = resultados.filter((r) => !r.ok);
console.log(`\n${resultados.length - fallos.length}/${resultados.length} pruebas OK`);
if (fallos.length) {
  console.log('Fallos:', fallos.map((f) => f.nombre).join(' | '));
  process.exitCode = 1;
}
