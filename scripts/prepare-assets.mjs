/**
 * Prepara los assets del proyecto a partir de las fuentes originales.
 *
 * - Logo: recorta el fondo claro del avatar de Facebook y lo deja transparente.
 * - Fotografías de referencia: reencuadra y aplica el "grado grafito" de la marca
 *   (desaturado parcial + contraste + viraje frío) para que todas convivan como sistema.
 *
 * Uso:  node scripts/prepare-assets.mjs <carpeta-de-fuentes>
 * Las imágenes ya procesadas viven versionadas en src/assets, así que este script
 * solo hace falta si se reemplazan las fuentes (p. ej. al recibir las fotos reales).
 */
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2];
const OUT = path.join(process.cwd(), 'src', 'assets');
const PUB = path.join(process.cwd(), 'public');

if (!SRC || !existsSync(SRC)) {
  console.error('Falta la carpeta de fuentes. Uso: node scripts/prepare-assets.mjs <carpeta>');
  process.exit(1);
}

await mkdir(path.join(OUT, 'trabajos'), { recursive: true });
await mkdir(PUB, { recursive: true });

/* ---------- 1. Logo: fondo claro -> transparente ---------- */
async function logo() {
  const file = path.join(SRC, 'fbimg', 'profile.jpg');
  if (!existsSync(file)) return console.warn('logo: fuente ausente, se omite');

  const img = sharp(file).resize(1024, 1024, { fit: 'cover' });
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(data.length);

  // El original es un sello rojo sobre fondo claro: la opacidad se deduce de cuánto
  // se aleja el píxel del blanco, y el color se unifica en el rojo de marca.
  const BG = 232; // luminancia mínima del fondo del JPG original
  for (let i = 0; i < data.length; i += 4) {
    const min = Math.min(data[i], data[i + 1], data[i + 2]);
    const alpha = Math.max(0, Math.min(255, Math.round(((BG - min) / BG) * 255 * 1.25)));
    out[i] = 0xe4; out[i + 1] = 0x14; out[i + 2] = 0x1b; out[i + 3] = alpha;
  }

  const png = sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png();
  await png.clone().resize(512, 512).toFile(path.join(OUT, 'meiser-logo.png'));
  await png.clone().resize(180, 180).toFile(path.join(PUB, 'apple-touch-icon.png'));
  await png.clone().resize(512, 512).toFile(path.join(PUB, 'icon-512.png'));
  await png.clone().resize(192, 192).toFile(path.join(PUB, 'icon-192.png'));
  console.log('logo -> ok');
}

/* ---------- 2. Fotografías de referencia ---------- */
/**
 * "Grado grafito": baja la saturación lo justo para que las fotos convivan sin
 * quedar en blanco y negro, levanta apenas el contraste y enfría las sombras.
 */
const GRADE = { saturation: 0.4, brightness: 1.0, linearA: 1.07, linearB: -8 };

/**
 * `crop` recorta una región del original en fracciones (l, t, w, h) antes de
 * reencuadrar. Se usa cuando el recorte automático deja fuera lo importante o
 * deja dentro algo que no queremos (por ejemplo, cartelería en inglés).
 */
const PHOTOS = [
  { src: 'portones-fila.jpg', out: 'hero-acceso.jpg', w: 1800, h: 1500, pos: 'centre' },
  { src: 'porton-metalico-grande.jpg', out: 'trabajos/reja-plegadiza.jpg', w: 1400, h: 1050 },
  { src: 'cortina-metalica-negra.jpg', out: 'trabajos/cortina-comercio.jpg', w: 1400, h: 1050,
    crop: { l: 0.24, t: 0.52, w: 0.5, h: 0.42 } },
  { src: 'porton-herreria-rombos.jpg', out: 'trabajos/porton-corredizo.jpg', w: 1400, h: 1050,
    crop: { l: 0.05, t: 0.18, w: 0.72, h: 0.6 } },
  { src: 'porton-garage-gris.jpg', out: 'trabajos/accesos-cocheras.jpg', w: 1400, h: 1050,
    crop: { l: 0.24, t: 0.05, w: 0.72, h: 0.9 } },
  { src: 'cortina-blanca-hormigon.jpg', out: 'trabajos/cortina-domiciliaria.jpg', w: 1400, h: 1050 },
  { src: 'placa-electronica.jpg', out: 'trabajos/taller-electronica.jpg', w: 1400, h: 1050 },
  { src: 'tablero-electrico.jpg', out: 'trabajos/tablero-electrico.jpg', w: 1400, h: 1050 },
  { src: 'termicas-tablero.jpg', out: 'trabajos/alimentacion-electrica.jpg', w: 1400, h: 1050 },
  { src: 'cortinas-tres.jpg', out: 'trabajos/cortinas-vivienda.jpg', w: 1400, h: 1050 },
];

async function photos() {
  for (const p of PHOTOS) {
    const file = path.join(SRC, 'stock', p.src);
    if (!existsSync(file)) { console.warn('foto ausente:', p.src); continue; }

    let pipe = sharp(file);
    if (p.crop) {
      const meta = await pipe.metadata();
      pipe = pipe.extract({
        left: Math.round(meta.width * p.crop.l),
        top: Math.round(meta.height * p.crop.t),
        width: Math.round(meta.width * p.crop.w),
        height: Math.round(meta.height * p.crop.h),
      });
    }

    await pipe
      .resize(p.w, p.h, { fit: 'cover', position: p.pos ?? 'attention' })
      .modulate({ saturation: GRADE.saturation, brightness: GRADE.brightness })
      .linear(GRADE.linearA, GRADE.linearB)
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(path.join(OUT, p.out));
    console.log('foto ->', p.out);
  }
}

/* ---------- 3. Open Graph 1200x630 ---------- */
async function og() {
  const bg = path.join(OUT, 'hero-acceso.jpg');
  if (!existsSync(bg)) return;
  const base = await sharp(bg).resize(1200, 630, { fit: 'cover' })
    .modulate({ brightness: 0.42, saturation: 0.35 }).toBuffer();

  const logoBuf = existsSync(path.join(OUT, 'meiser-logo.png'))
    ? await sharp(path.join(OUT, 'meiser-logo.png')).resize(128, 128).toBuffer()
    : null;

  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#07090B" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#07090B" stop-opacity="0.95"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="72" y="470" width="64" height="3" fill="#E4141B"/>
    <text x="72" y="404" fill="#FFFFFF" font-family="Archivo, Arial, sans-serif" font-size="74" font-weight="800" letter-spacing="-2">Portones y cortinas</text>
    <text x="72" y="452" fill="#FFFFFF" font-family="Archivo, Arial, sans-serif" font-size="42" font-weight="600" letter-spacing="-1">Automatización y servicio técnico</text>
    <text x="72" y="520" fill="#B9C0C8" font-family="Archivo, Arial, sans-serif" font-size="26" letter-spacing="3">MEISER AUTOMATISMO · MAR DEL PLATA</text>
  </svg>`);

  const layers = [{ input: svg, top: 0, left: 0 }];
  if (logoBuf) layers.push({ input: logoBuf, top: 64, left: 72 });

  await sharp(base).composite(layers).jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(PUB, 'og-meiser-automatismo.jpg'));
  console.log('og -> ok');
}

await logo();
await photos();
await og();

/* ---------- 4. Favicon SVG (marca conceptual de apertura) ---------- */
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#0B0D0F"/>
  <g fill="#E4141B">
    <rect x="14" y="14" width="36" height="5" rx="1"/>
    <rect x="14" y="23" width="36" height="5" rx="1" opacity=".75"/>
    <rect x="14" y="32" width="26" height="5" rx="1" opacity=".5"/>
    <rect x="14" y="41" width="16" height="5" rx="1" opacity=".28"/>
  </g>
</svg>`;
await writeFile(path.join(PUB, 'favicon.svg'), favicon, 'utf8');
console.log('favicon -> ok');

await readFile(path.join(PUB, 'favicon.svg'));
