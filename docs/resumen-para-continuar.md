# Web NF Performance: resumen para continuar (2026-12-03)

## Qué es y cómo trabajamos
- **Qué es:** la web pública de NF Performance. Es una sola página estática, hecha a medida.
- **Dónde está:** `NF-web/site/`. Los tests están en `tests/site.spec.js` y se ejecutan con `npm.cmd test`.
- **A quién va dirigida:** personas de 40 a 65 años. El objetivo es que escriban por WhatsApp o que vengan al centro.
- **Diseño y plan:**
  - Diseño aprobado: `docs/2026-12-03-web-nf-design.md`.
  - Plan: `docs/superpowers/plans/2026-12-03-web-nf.md`.
  - Registro de avance (ledger): `.superpowers/sdd/2026-12-03-web-nf/progress.md`.
- **Reparto del trabajo** (según `NF-web/CLAUDE.md`):
  - Claude es el jefe del proyecto y Codex el programador.
  - Todo código de más de un par de líneas se encarga a Codex con el subagente `codex:codex-rescue`.
  - Claude planifica, ejecuta los tests, hace los commits y se lo explica a David.
  - Codex no tiene red ni git.
- **Cómo hablar con David:** siempre en castellano y en lenguaje sencillo, porque no es técnico.

## Reglas fijas
- No inventar cifras: ni número de socios, ni años, ni "500+".
- No presentar como clientes ni como equipo a las personas generadas con IA. Los entrenadores salen sin cara.
- Sin precios.
- Sin aviso legal ni política de privacidad hasta tener los datos del titular.
- Sin iframes de mapas, sin cookies y sin analítica.
- En el centro, el pilates y el yoga se hacen **en el suelo con colchoneta**. No hay máquinas de pilates, así que nunca se muestra un reformer.
- Facebook es otro proyecto, aparte.
- Publicar en el Netlify de NF **solo después de preguntar a David**.

## Datos del centro
| Dato | Valor |
|---|---|
| Dirección | Calle Mayor 31, 30833 Sangonera la Verde (Murcia) |
| Teléfono y WhatsApp | +34 634 75 39 25 (https://wa.me/34634753925) |
| Email | infonfperformance@gmail.com |
| Instagram | https://www.instagram.com/performancenf/ |
| Horario | Lunes a sábado, 6:30 – 22:00 (domingo cerrado) |
| App | https://nf-performance.netlify.app (el alta se hace en el centro) |
| Directora | Lidia González: exjugadora profesional de fútbol sala, licenciada en Educación Física y con formación en nutrición |

## Lo que está hecho (todo con commit)
- **Task 1, base del proyecto:** tokens de diseño, fuentes Jost y Anton autoalojadas y arnés de tests.
- **Tasks 2 y 3, portada:**
  - Logo animado.
  - Palabras animadas FUERZA / SALUD / CONFIANZA.
  - Franja con los 4 enlaces a servicios.
- **Task 4, servicios y estilo:**
  - Servicios en pestañas accesibles: fuerza, grupos, cuerpo y mente, recuperación.
  - Toda la web rediseñada al estilo de la web de ejemplo Kinfield (commit b19aa0e).
- **Vídeos rehechos con Wan 3.0 Prime** (commit 68b6c57), aprobados por David ("está perfecto"):
  - Montaje de portada de 13,7 s con 7 planos en un estudio de hormigón gris claro: mancuerna, kettlebell, peso muerto, polea, pilates en colchoneta, presoterapia (sin cara) y grupo haciendo zancadas (mujer delante, hombre detrás).
  - Las personas tienen entre 30 y 40 años.
  - Archivos de portada: `site/media/hero-1920.mp4` (2,8 MB) y `site/media/hero-1280.mp4` (1,4 MB), con sus pósters.
  - Los 4 clips de servicios usan esos mismos planos.
  - Originales en `brand/raw/wan/`. Los vídeos anteriores de Kling están en `brand/raw/old-kling/`.
  - Se ajustó `object-position` en el CSS para que las personas no salgan cortadas en las tarjetas ni en la portada del móvil.
  - Capturas en `docs/capturas/`.
- **Tests:** 30 de 30 pasaban en el último commit.

## Gasto en Magnific
- David amplió el tope ("el resultado es más que justificado"). Claude fijó el nuevo tope en **18.000 créditos**.
- Llevamos unos **15.560** gastados. El detalle está en `docs/medios.md`.
- Precios de referencia:

| Modelo | Coste |
|---|---|
| Wan 3.0 Prime (`wan-3-0-prime`) | 1.020 por 3 s a 1080p · 1.700 por 5 s a 1080p |
| Nano Banana 2.1 (`imagen-nano-banana-2-1`) | 65 por imagen a 2k |

- Las fotos de referencia de estilo se generan con Nano Banana 2.1 usando como referencia la imagen de la kettlebell (creación `tCzs91AmZJ`).
- El proyecto de Magnific es `b612c45a-59bd-4d12-84af-32597e4c57f6`.

## En curso al cerrar esta conversación: Tasks 5 y 6, encargadas a Codex
- **Trabajo de Codex en segundo plano:** su salida estará en
  `C:\Users\david\AppData\Local\Temp\claude\130dd5f013aae7bc\0fb3ccd0-f77a-4164-a457-3620b58c3e77\tasks\b19rra0c9.output`
- **Qué tiene que hacer:** sustituir los 5 huecos provisionales de `site/index.html` (`#quienes-somos`, `#despues-de-los-40`, `#centro`, `#app`, `#contacto`) por las secciones reales y añadir el `<footer>`.
- **Textos que se le dieron:**
  - **Lidia:** foto pendiente marcada con `data-pendiente="foto-lidia"`, con el monograma NF en su lugar.
  - **Sarcopenia:** contenido sacado de `flyer.jpg`, con los indicadores "MÚSCULO ↓ / FUERZA ↑" y el cierre "Cuida tus músculos, cuida tu salud" con botón a WhatsApp.
  - **Galería:** 8 fotos reales.
  - **App:** "El alta se hace en el centro".
  - **Contacto:** mapa dibujado en SVG que enlaza a Google Maps.
  - **Pie:** "Tu bienestar, nuestra prioridad" y "© 2026 NF Performance".
- **Fotos de la galería:** ya están preparadas en `site/img/centro/`. Son 8, en AVIF y JPG, a 800 y 1600 px: sala-cardio, sala-fuerza, mancuernas-rack, kettlebells, mancuernas-suelo, bandas, rack-potencia y discos.
- **Tests nuevos pedidos (10):** lidia, lidia-photo-pending, sarcopenia, no-fake-stats, gallery, app-section, contact-links, no-iframes, hours y footer.
- **Al retomar:**
  1. Mirar si Codex terminó. Si el trabajo se perdió, volver a encargarlo con el mismo contenido de este resumen.
  2. Ejecutar `npm.cmd test` y comprobar que pasan los 40 (30 + 10).
  3. Revisar capturas a 1440×900 y 390×844. El servidor de capturas es `npx.cmd serve site -l 4180`. Para el script de Playwright hace falta `NODE_PATH=NF-web/node_modules` y `require('@playwright/test')`.
  4. Hacer commit: "feat: Lidia, después de los 40, centro, app, contacto y pie".
  5. Anotar en el ledger Task 5 y Task 6 como completas.
  6. Enseñar las capturas a David.

## Lo que queda después
- **Task 7, buscadores y redes:** título, descripción, Open Graph, JSON-LD (LocalBusiness, `openingHours` "Mo-Sa 06:30-22:00"), robots.txt, sitemap.xml y favicon.
- **Task 8, clips:** ya cubierta con los planos de Wan. Solo falta marcarla como completa en el ledger.
- **Task 9:**
  - Lighthouse: rendimiento y accesibilidad.
  - netlify.toml.
  - Revisión final de toda la rama con un revisor nuevo.
  - **Preguntar a David** antes de publicar en el Netlify de NF.
- **Pendiente de David:** la foto real de Lidia y los datos del titular para el aviso legal.

## Herramientas
- **ffmpeg:** `C:/Users/david/AppData/Roaming/Python/Python314/site-packages/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v7.1.exe`
- **Python con Pillow y soporte AVIF:** funciona ejecutando `python` sin `-I`.
