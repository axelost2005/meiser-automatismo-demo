# Meiser Automatismo — demo web

Demo conceptual **no oficial** de sitio web para **Meiser Automatismo** (Mar del Plata, Provincia de
Buenos Aires), desarrollada con fines de presentación comercial. No fue encargada ni aprobada por la
empresa.

**URL pública:** https://axelost2005.github.io/meiser-automatismo-demo/

---

## Stack

| | |
|---|---|
| Framework | [Astro 5](https://astro.build) — salida 100 % estática, sin JS de framework en el cliente |
| Lenguaje | TypeScript (`astro/tsconfigs/strict`) |
| Estilos | CSS nativo con custom properties. Sin Tailwind ni utilidades externas |
| Imágenes | `astro:assets` + `sharp` → AVIF/WebP con `srcset`, `sizes` y `loading="lazy"` |
| Tipografías | Archivo (variable) + IBM Plex Mono, autoalojadas, subconjunto latino (≈50 KB) |
| JS del cliente | ~4 KB en total: menú móvil, formulario, lightbox, revelado al hacer scroll |
| Hosting | GitHub Pages con GitHub Actions |

## Estructura

```
src/
  data/site.ts          Fuente única de datos: contacto, servicios, FAQ, galería…
  lib/whatsapp.ts       Constructor de enlaces wa.me con texto codificado
  styles/global.css     Tokens de diseño, primitivas, utilidades
  layouts/Base.astro    <head>, metadatos, Open Graph, JSON-LD
  components/           Una sección por componente
  pages/
    index.astro         Landing completa
    privacidad.astro    Privacidad y aviso sobre el formulario
    robots.txt.ts       robots.txt generado
    sitemap.xml.ts      sitemap generado
  assets/               Imágenes ya procesadas (versionadas)
  fonts/                woff2 autoalojados
scripts/
  prepare-assets.mjs    Logo, grado de color de las fotos, Open Graph, favicon
  qa.mjs                Auditoría automática en 5 anchos + capturas
  interacciones.mjs     20 pruebas de interacción reales sobre el navegador
  shots.mjs             Capturas seriadas para revisar el diseño
```

## Comandos

```bash
npm install
npm run dev        # servidor de desarrollo
npm run build      # genera dist/
npm run preview    # sirve dist/ en local
npm run check      # chequeo de tipos de Astro

# Calidad (requieren el sitio servido en alguna URL)
node scripts/qa.mjs            <url>            # consola, red, desborde, táctil, SEO, a11y
node scripts/interacciones.mjs <url>            # menú, formulario, WhatsApp, lightbox, teclado
node scripts/shots.mjs         <url> 390 movil  # capturas seriadas
npx lighthouse <url> --preset=desktop
```

## Volver a desplegar

El deploy es automático: **cada push a `main` publica el sitio**
(`.github/workflows/deploy.yml` → build de Astro → GitHub Pages).

```bash
git add -A
git commit -m "…"
git push origin main          # en ~1 minuto está publicado
```

Para forzar un deploy sin cambios: pestaña **Actions** → *Deploy a GitHub Pages* → *Run workflow*.

### Mover el sitio a otro dominio

La ruta base está en `astro.config.mjs` y se puede sobrescribir por variables de entorno:

```bash
PUBLIC_SITE_URL="https://meiserautomatismo.com.ar" PUBLIC_BASE_PATH="" npm run build
```

Para un dominio propio en GitHub Pages hay que, además, agregar `public/CNAME` con el dominio y
apuntar el DNS a GitHub.

## Reemplazar las fotos de referencia por las reales

Las imágenes de la galería son **de banco** (ver más abajo). Para cambiarlas:

1. Poner los originales en una carpeta `<fuentes>/stock/` con los mismos nombres de archivo que en
   `PHOTOS`, dentro de `scripts/prepare-assets.mjs`.
2. `node scripts/prepare-assets.mjs <fuentes>` — reencuadra, aplica el grado de color de la marca y
   regenera el Open Graph.
3. Actualizar `alt`, `pie` y `rubro` en `src/data/site.ts`.
4. Borrar el aviso «Galería de referencia» de `src/components/Trabajos.astro`, el pie del hero y el
   párrafo correspondiente de `src/pages/privacidad.astro`.

## Información extraída de Facebook

Fuente: https://www.facebook.com/portones.electricidad.cortinas (página pública, ID `100063841881828`).

| Campo | Valor publicado por la empresa |
|---|---|
| Nombre | Meiser Automatismo |
| Categoría | Producto/servicio |
| Descripción | «Automatización y Servicio Técnico de Portones Automáticos, Cortinas metálicas y domiciliarias. Servicio de Electricidad. Servicio de Herrería. Taller de Electrónica…» |
| Área de servicio | Mar del Plata, Provincia de Buenos Aires, Argentina |
| Celular | 0223 688-6748 |
| WhatsApp | +54 9 223 688-6748 |
| Correo | alanquirogaluis.aq@gmail.com |
| Sitio web | (no tiene: la página enlaza a sí misma) |
| Valoraciones | «Aún sin calificación (4 opiniones)» — **no se usa como prueba social** |
| Seguidores | 73 «Me gusta» — **no se muestra en el sitio** |
| Horario | Solo figura «Abierto ahora»; **no hay horario publicado**, así que no se publica ninguno |
| Logo | Sello circular rojo, extraído del avatar y recortado a PNG con transparencia |

Las publicaciones, fotos y reels **no** son accesibles sin iniciar sesión, así que no se pudo
reutilizar ninguna fotografía de trabajos reales.

## Servicios verificados

Los seis que la empresa enumera textualmente en su página:

1. Automatización de portones automáticos
2. Servicio técnico de portones automáticos
3. Cortinas metálicas — servicio técnico y automatización
4. Cortinas domiciliarias — servicio técnico y automatización
5. Servicio de electricidad
6. Servicio de herrería
7. Taller de electrónica

Todo lo que aparece en el sitio se apoya en esta lista. **No** se afirma: garantía, atención 24 h,
servicio de urgencias, visita sin cargo, representación oficial de marcas, años de trayectoria,
cantidad de clientes, precios ni tiempos de respuesta.

## Datos a confirmar con la empresa

Ver [`DATOS-A-CONFIRMAR.md`](DATOS-A-CONFIRMAR.md).

## Origen de las imágenes

- **Logo**: extraído del avatar de la página de Facebook de Meiser Automatismo. Es el logo real de
  la empresa; solo se le quitó el fondo y se unificó el rojo.
- **Todas las fotografías**: imágenes de banco de [Unsplash](https://unsplash.com) (licencia de uso
  libre, incluido el comercial). Están elegidas por su parecido con el tipo de trabajo y **no
  corresponden a trabajos de Meiser Automatismo**. El sitio lo aclara en el hero, en la galería, en
  el lightbox y en la página de privacidad.

  | Archivo en `src/assets` | Foto original (Unsplash) |
  |---|---|
  | `hero-acceso.jpg`, `trabajos/cortinas-vivienda.jpg` | `photo-1728450136782`, `photo-1534691601885` |
  | `trabajos/accesos-cocheras.jpg` | `photo-1696992812596` |
  | `trabajos/cortina-comercio.jpg` | `photo-1494351416886` |
  | `trabajos/cortina-domiciliaria.jpg` | `photo-1580368393844` |
  | `trabajos/porton-corredizo.jpg` | `photo-1743657405622` |
  | `trabajos/reja-plegadiza.jpg` | `photo-1722847150282` |
  | `trabajos/taller-electronica.jpg` | `photo-1581092918056` |
  | `trabajos/tablero-electrico.jpg` | `photo-1635335874521` |
  | `trabajos/alimentacion-electrica.jpg` | `photo-1576446470246` |

## Licencia y uso

Proyecto de demostración. El nombre, el logo y los datos de contacto pertenecen a Meiser
Automatismo. Ante cualquier pedido de baja, se retira.
