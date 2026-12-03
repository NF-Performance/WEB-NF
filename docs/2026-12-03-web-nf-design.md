# Web de NF Performance — Documento de diseño

Fecha: 2026-12-03 · Estado: listo para aprobación de David

## 1. Intención y por qué

NF Performance es un centro de entrenamiento pequeño y cuidado en Sangonera la Verde (Murcia) que está arrancando. Hoy su única presencia en internet es un Instagram con tres publicaciones.

La web existe para que, cuando alguien vea un flyer, un anuncio o el Instagram y busque el centro, encuentre una página seria que diga **quiénes somos, qué hacemos, dónde estamos, por qué somos buenos y cómo te podemos ayudar**. Es el soporte de imagen de las redes sociales y de las acciones publicitarias.

**Público principal:** personas de 40 a 65 años (no culturistas ni jóvenes de gimnasio duro). Quieren ponerse en forma, ganar fuerza y salud, recuperarse de lesiones o cuidarse.

**Acción que buscamos:** que el visitante **contacte (WhatsApp, teléfono o email) o venga al centro** a pedir su primera sesión.

## 2. Objetivos, no-objetivos y anti-objetivos

**Objetivos**
- Una web de una sola página, rápida y bonita en móvil, que transmita calidad, cercanía y profesionalidad.
- Identidad fuerte y coherente con los flyers: negro, dorado/bronce, fondo crema y titulares estrechos en mayúsculas.
- Vídeos y animaciones que den vida a la marca: logo animado, vídeo de portada y clips por servicio.
- Dar a conocer la app de NF a quien ya es socio.
- Que se encuentre en Google buscando "NF Performance", "entrenamiento personal Sangonera la Verde", etc. (SEO local básico).

**No-objetivos (ahora)**
- Precios: no se muestran.
- Reservas o registro online: el alta se hace en el centro y las reservas, en la app.
- Blog, varias páginas o tienda.
- Facebook: es un proyecto aparte, pendiente.
- Que los dueños editen la web por su cuenta: cada cambio se pide a Claude o a Codex.

**Anti-objetivos (lo que la haría un fracaso aunque funcione)**
- **Cifras inventadas** ("500+ socios", "10K transformaciones"). El centro está empezando y serían falsas.
- **Presentar a las personas generadas con IA como clientes o miembros del equipo.** Son imagen de ambiente. El equipo real (Lidia) aparece solo con fotos reales; si no hay foto, se deja un hueco marcado.
- **Estética agresiva tipo "Built Different"**, culturistas o modelos de 20 años que alejen al público de 40 a 65.
- **Letra pequeña o poco contraste:** el público necesita leer cómodo.
- **Una web pesada o lenta en móvil** por culpa de los vídeos.

## 3. Datos del centro

- **Nombre:** NF Performance · lema de los flyers: "Tu bienestar, nuestra prioridad" / "Tu entrenamiento, a tu medida".
- **Dirección:** Calle Mayor 31, 30833 Sangonera la Verde (Murcia).
- **Email:** infonfperformance@gmail.com
- **Instagram:** https://www.instagram.com/performancenf/
- **Teléfono / WhatsApp:** +34 634 75 39 25 (enlace WhatsApp: https://wa.me/34634753925).
- **Horario:** de lunes a sábado, de 6:30 a 22:00 (domingo cerrado).
- **Directora:** Lidia González. Jugadora profesional de fútbol sala, licenciada en Educación Física (carrera de EF) y con formación en nutrición.
- **App de socios:** https://nf-performance.netlify.app (reservas, bonos, planes...). El alta se hace en el centro.

**Servicios (8, del cartel del centro):**
1. Grupos de entrenamiento
2. Entrenamiento personalizado
3. Yoga · Pilates
4. Quiromasaje · Presoterapia
5. Planes nutricionales
6. Suplementación
7. Prevención y recuperación de lesiones
8. Entrenamiento de alto rendimiento

Agrupados en **4 áreas** para las tarjetas con vídeo:
- **Fuerza y rendimiento:** personalizado, alto rendimiento.
- **Grupos:** grupos de entrenamiento.
- **Cuerpo y mente:** yoga, pilates.
- **Salud y recuperación:** quiromasaje, presoterapia, lesiones, nutrición, suplementación.

El builder puede reajustar el reparto si queda más claro, siempre que salgan los 8 servicios.

## 4. Enfoques considerados

| Enfoque | Qué ofrece | Coste / pega | Decisión |
|---|---|---|---|
| **A. Web a medida (HTML/CSS/JS) en Netlify** | Control total de las animaciones, carga muy rápida, misma tecnología que la app, reutiliza el sistema de diseño | Para editar hay que pedirlo | **Elegido por David** |
| B. Framer | Los dueños pueden editar solos | 10–20 €/mes, menos control fino, otra herramienta | Descartado: la web cambiará poco |
| C. Astro (generador de páginas) | Facilita crecer (blog, páginas) | Complejidad innecesaria hoy | Descartado; se puede migrar más adelante |

**Por qué A:** la web cambiará poco (horario, contacto), no compensa pagar una cuota y la deja junto a la app.

## 5. Lo decidido

**Tecnología y publicación**
- Web estática: HTML, CSS y JavaScript sin framework, como la app.
- Vive en `E:\00_Claude IA\NF Performance\NF-web\site\`.
- Se publica como **sitio nuevo en la cuenta de Netlify de NF** (equipo `infonfperformance`), separado del sitio de la app.
- Dominio propio a decidir más adelante (por ejemplo nfperformance.es, unos 10 €/año). De momento, una dirección netlify.app.

**Estilo**
- Parte del sistema de diseño de NF en Figma (https://www.figma.com/design/ZylBAE12kv2oFOqQNGaqRJ):
  - Tipografía Jost.
  - Retícula de 8 px.
  - Radios de 16 px en tarjetas.
  - Logo vectorial (completo, monograma y horizontal).
  - Paleta: negro, dorado/bronce, crema.
  - Tamaños web de titular: 40, 56 y 72.
- Para los titulares estrechos en mayúsculas de los flyers se puede añadir una tipografía de display condensada. Sigue siendo decisión del builder, siempre que encaje con Jost y con los flyers.
- Inspiración en los ejemplos de `NF-web/examples web/`, sobre todo **Kinfield** (rendimiento + recuperación, limpio y claro). De Iron District y Body/Field se toma la fuerza tipográfica, no la agresividad.
- Cuerpo de texto de al menos 18 px y buen contraste.

**Estructura de la página (de arriba abajo)**
1. **Cabecera fija:**
   - Logo.
   - Enlaces: Servicios · Centro · App · Contacto.
   - Botón WhatsApp.
   - Menú hamburguesa en móvil.
2. **Portada:**
   - Titular "TU ENTRENAMIENTO, A TU MEDIDA."
   - Subtítulo breve.
   - Botones "Pide tu primera sesión" (WhatsApp) y "Cómo llegar" (Google Maps).
   - Vídeo de portada en bucle.
3. **Franja en movimiento:** MOTIVACIÓN · COMUNIDAD · RESULTADOS (se puede ampliar).
4. **Servicios:**
   - 4 tarjetas de área, cada una con su clip (se reproduce al pasar el ratón en escritorio y al entrar en pantalla en móvil).
   - Dentro de cada área, sus servicios con una línea de descripción.
5. **Quiénes somos / Lidia:**
   - Su trayectoria (deporte profesional + Educación Física + nutrición) como prueba de "lo buenos que somos".
   - Enfoque: entrenamiento a medida, grupos reducidos, trato cercano.
   - Foto real de Lidia: PENDIENTE (hueco marcado).
6. **Para ti, después de los 40:**
   - Fuerza y salud.
   - Contenido del flyer de sarcopenia (qué es, por qué importa, cómo prevenirla).
   - Lema "Cuida tus músculos, cuida tu salud".
7. **El centro:** galería con las fotos reales de `NF-web/fotos local/` (equipo, racks, mancuernas, sala).
8. **La app NF:**
   - "¿Ya eres de NF? Reserva tus clases, consulta tus bonos y tus planes desde la app."
   - Aviso: "El alta se hace en el centro."
   - Botón a la app.
9. **Contacto y ubicación:**
   - Mapa: imagen fija del mapa (o mapa que solo se carga al pulsar) con enlace a Google Maps. Así la web no instala cookies de terceros sin aviso.
   - Dirección, horario, WhatsApp, teléfono, email e Instagram.
10. **Pie:**
    - Logo y lema.
    - Enlaces.
    - Aviso legal y privacidad: de momento NO se incluyen, porque falta el titular (nombre o sociedad, NIF y dirección fiscal). Se añaden cuando David tenga esos datos, antes de hacer publicidad fuerte de la web. Como no hay formularios ni cookies propias, el riesgo es bajo, pero es obligatorio.
    - © 2026 NF Performance.

**Vídeos (Magnific)**
- **Vídeo de portada:**
  - 6–10 s, en bucle, sin sonido, cámara lenta.
  - Adulto de 45–55 años entrenando fuerza con un/a entrenador/a.
  - Luz cálida y dorada, en un espacio que recuerde al centro (madera vertical, suelo negro moteado, racks).
  - Se parte de las fotos reales del centro como referencia de imagen.
- **4 clips de área:** 4–6 s cada uno, mismo estilo y misma franja de edad.
- **Antes de la tanda completa:** se hace primero una prueba del vídeo de portada y David la aprueba.
- **Coste:** antes de generar se comprueba el coste en créditos (cuenta Pro, unos 33.000 créditos; **tope aprobado por David: 10.000 créditos** para todos los vídeos e imágenes de la web; por esta vía cada generación gasta créditos).
- **Imagen fija de respaldo:** cada vídeo tiene la suya (póster). En móvil o con conexión lenta se ve primero el póster.
- **Formato:** archivos comprimidos para web (MP4 H.264 + WebM si se puede), de pocos MB cada uno.

**Animaciones en código**
- **Logo** que se monta al cargar la página: la N negra entra, la F dorada se desliza y el círculo dorado se dibuja.
- **Titulares** que aparecen línea a línea al bajar.
- **Líneas doradas** de los flyers que se trazan.
- **Franja** de palabras en movimiento continuo.
- **Tarjetas de servicio** con un pequeño movimiento al pasar el ratón.
- **Reglas:**
  - Animaciones cortas y suaves, nunca que bloqueen la lectura.
  - Si el usuario tiene activado "reducir movimiento" en su dispositivo, se desactivan.

**Buscadores y redes**
- Título y descripción pensados para búsquedas locales.
- Datos estructurados de negocio local (nombre, dirección, email, horario cuando lo haya).
- Imagen para cuando se comparta el enlace en WhatsApp o Instagram.
- Icono de pestaña con el monograma NF.

## 5b. Decisiones tomadas por Claude tras la revisión (David puede corregirlas)

- **Personas en los vídeos:**
  - El protagonista es siempre el cliente (45–55 años).
  - Si aparece un entrenador o entrenadora, sale sin cara reconocible: de espaldas, fuera de foco o solo sus manos corrigiendo. Así nadie lo confunde con Lidia ni con el equipo real.
  - Los vídeos son ambiente. No llevan nombre ni se presentan como "nuestro equipo", así que no hace falta una etiqueta de "imagen ilustrativa".
- **Orden de trabajo:** la web se construye para funcionar completa solo con fotos (las reales del centro y los pósters). Los vídeos se añaden cuando estén aprobados. Si la prueba de vídeo no convence, la web sale igualmente con imágenes fijas y animaciones en código.
- **Aprobación del aspecto:** antes de construir las 10 secciones, se hace la cabecera y la portada completas (tipografía, colores, logo animado). David las aprueba en el navegador y después se sigue con el resto.

## 6. Lo que queda a criterio del builder

- Textos exactos de cada sección (en español, cercanos, de tú, sin tecnicismos), respetando lo de arriba.
- Detalle visual de cada sección, siempre dentro del estilo descrito.
- Qué fotos reales van en cada sitio y cómo se recortan y optimizan.
- Librería de animación (CSS puro o una pequeña como GSAP), si la web sigue siendo ligera.
- Reparto final de los servicios en las 4 áreas.
- Textos legales básicos.

## 7. Cómo sabremos que está bien

- En móvil carga rápido (objetivo: Lighthouse de rendimiento ≥ 90, accesibilidad ≥ 95).
- Una persona de 55 años lee todo cómodamente y encuentra en segundos cómo contactar y dónde está el centro.
- Se ven los 8 servicios, Lidia, el centro real, la app y el contacto.
- No hay cifras inventadas ni gente generada presentada como real.
- Los huecos pendientes (foto de Lidia, aviso legal) están marcados y son fáciles de rellenar.
