# Análisis de la web de NF: diseño, usabilidad y textos

**Fecha:** 4 de diciembre de 2026
**Web revisada:** https://nf-performance-web.netlify.app
**Cómo se revisó:**
- Dos revisiones independientes: una de diseño, mirando la web en el móvil (375 y 390 px de ancho) y en el ordenador (1440 px), y otra técnica (detector de diseño, Lighthouse, peso de la página y medidas).
- Una revisión de todos los textos.

**Capturas:** están en `C:\Users\david\AppData\Local\Temp\claude\s\137827106338\scratchpad\shots\`. Esa carpeta es temporal y puede borrarse.

---

## Resumen en una frase

La web está bien construida: carga rápido, se lee bien y lleva bien a WhatsApp. Pero **habla como un gimnasio de gente joven y en forma, cuando el público tiene entre 40 y 65 años**, y tiene **huecos que restan confianza**: falta la foto de Lidia, y hay demasiados eslóganes y demasiada página.

## Nota general

| Aspecto | Nota (0–4) | Qué pasa |
|---|---|---|
| Saber qué está pasando | 3 | El menú y los saltos funcionan; el menú no marca en qué sección estás |
| Hablar como el cliente | 3 | Lenguaje claro, pero hay jerga: "01 FUERZA", "alto rendimiento" |
| Libertad para moverse | 3 | El menú no se cierra al tocar fuera |
| Coherencia | 3 | Los botones de WhatsApp son coherentes; teléfono y email son enlaces pequeños |
| Evitar errores | 3 | WhatsApp se abre con el mensaje vacío y la persona no sabe qué escribir |
| Todo a la vista | 3 | El menú no lleva a "Quiénes somos" ni a "Después de los 40", que son lo que más convence |
| Limpieza visual | 2 | En el móvil la página ocupa unas 14 pantallas, con mucho adorno |
| **Total** | **20/28 (71 %)** | **Buena base, con mejoras claras por hacer** |

(Las otras tres reglas no se aplican a una web de una sola página sin formularios.)

**Medidas técnicas:**
- Lighthouse: accesibilidad 100, buenas prácticas 100, SEO 100.
- La imagen principal aparece en menos de 1 segundo.
- La página no salta mientras carga.

---

## Lo que funciona bien (hay que mantenerlo)

1. **Contactar está siempre a un toque.**
   - En el móvil, la portada dice qué es, dónde está y cómo contactar en 5 segundos.
   - El botón dorado "Pide tu primera sesión" queda a la altura del pulgar.
   - WhatsApp se repite en los momentos clave.
2. **Se lee bien.**
   - Letra principal de 18 px con buen interlineado.
   - Títulos bien ordenados y fotos con descripción.
   - Respeta a quien tiene desactivadas las animaciones.
3. **La sección "Después de los 40" es lo mejor de la web.**
   - Habla directamente al público, explica la sarcopenia sin asustar y termina con una llamada a la acción.
   - Las fotos reales del centro, con el logo de NF en la pared, también transmiten algo auténtico y local.

---

## Problemas, por orden de importancia

Clave de prioridad: **P0** = urgente · **P1** = importante · **P2** = conviene · **P3** = detalle.

### P0 · Falta la foto de Lidia
En el móvil aparece un cuadro beige enorme con "NF" (unos 400 px de alto) donde debería estar su cara. Para alguien de 55 años, "¿quién me va a entrenar?" es la pregunta clave, y ese hueco hace que la web parezca a medio terminar.

- **Arreglo:** una foto real de Lidia en el centro (vale una buena foto con el móvil).
- **Mientras tanto:** quitar el cuadro y poner en su lugar una foto real del centro.
- **Necesito de ti:** la foto.

### ~~Las personas de las imágenes no son el público~~ (descartado por David)
**Decisión de David (4 de diciembre de 2026):** las personas se quedan como están. Las imágenes deben inspirar, no retratar al cliente. Que el público tenga más de 40 años no significa que quiera ver a gente de 50 haciendo ejercicio. La cercanía con el público la aportan los textos (portada, "Después de los 40" y preguntas frecuentes), no las imágenes.

### P1 · El orden de la página esconde lo que más convence, y es muy larga
Ahora el orden es: Servicios → Lidia → Después de los 40 → Centro → App → Contacto. El gancho para el público llega en la pantalla 6 o 7 de 14.

**Propuesta de orden:**
1. Portada
2. Después de los 40
3. Lidia y cómo trabajamos
4. Servicios
5. El centro
6. Preguntas frecuentes (nueva, ver más abajo)
7. Contacto

**Además:**
- Llevar la App al final, en pequeño y con un botón que no compita con WhatsApp (es solo para socios).
- Quitar la cinta de palabras en movimiento (MOTIVACIÓN · COMUNIDAD…) y los lemas de tres palabras de cada sección.
- Añadir "Quiénes somos" y "Después de los 40" al menú.

### P1 · El sello "Powered by Netlify" tapa contenido
Aparece abajo a la derecha en todas las pantallas, en el móvil y en el ordenador. Tapa textos, botones y los enlaces de la portada, justo donde va el pulgar.

- **Arreglo:** desactivarlo en la configuración del sitio en Netlify. Primero hay que confirmar que un visitante normal también lo ve (abriéndolo en el móvil en modo incógnito).
- Es un cambio de configuración de la cuenta, así que lo haríamos juntos.

### P1 · Si falla JavaScript, desaparecen los títulos
La revisión técnica lo comprobó. Si un móvil antiguo da un error, el título principal y todos los títulos de sección se quedan invisibles. Es un arreglo pequeño de programación.

### P1 · El vídeo de portada gasta 1,4 MB de datos en el móvil
Es el 90 % de lo que descarga la web al abrirla y empieza a descargarse en cuanto se entra. Además, en un móvil en vertical se ve algo borroso, porque es un vídeo apaisado recortado.

**Arreglo:** una versión vertical y ligera para el móvil (unos 400 KB), que empiece cuando la página ya haya cargado. También conviene un botón para pausarlo, porque el movimiento continuo sin pausa incumple una norma de accesibilidad.

### P2 · Botones y letras pequeños para el público
- El botón "WhatsApp" de arriba mide 38 px de alto y su texto 12,8 px.
- El botón del menú mide 40 px.
- Los enlaces de teléfono, email e Instagram miden 26 px.
- Etiquetas como "DIRECTORA" o "SUS CAUSAS" van a 13 px, en mayúsculas y separadas.

**Arreglo:**
- Todo lo que se toca, mínimo 44 px de alto.
- Etiquetas de 15 px como mínimo.
- En Contacto, un botón grande **"Llamar 634 75 39 25"** junto al de WhatsApp. A este público le gusta llamar.

### P2 · WhatsApp se abre con el mensaje vacío
La persona tiene que pensar qué escribir, y ahí muchos se echan atrás.

**Arreglo:** que se abra con un texto ya escrito, por ejemplo: *"Hola, he visto la web de NF y me gustaría información para empezar."* Es el cambio más barato con más efecto.

### P2 · El botón de WhatsApp queda lejos del pulgar
Al bajar por la página, el único botón fijo está arriba a la derecha, donde no llega el pulgar.

**Arreglo:** un botón flotante de WhatsApp abajo, en el sitio que ahora ocupa el sello de Netlify.

### P3 · Otros detalles
- **Contacto:**
  - El email se parte a mitad de palabra ("infonfperformance@gmail.c / om").
  - El mapa es un dibujo decorativo. Sería mejor una foto de la fachada o la puerta, o un mapa real.
  - El horario sale en gris claro. Debería ser más oscuro, porque es lo importante.
- **Portada:**
  - En el móvil, la tira "01 FUERZA 02 GRUPOS…" se desplaza de lado y se ve la barra.
  - En el ordenador, el título choca con el brazo de la mujer del vídeo.
- **Numeración:** las secciones empiezan en "02" (no hay 01).
- **Menú:** no tiene botón de WhatsApp ni de llamar.
- **Técnico:**
  - Las imágenes de servicios se descargan dos veces.
  - Tras un cambio, un visitante habitual puede ver la versión vieja del diseño durante una semana.
  - Falta una página propia de "no encontrado" (error 404).

---

## Revisión de los textos

### Lo que está bien
- El tono cercano (de tú), en castellano claro y sin anglicismos.
- "Empieza por tu objetivo. Nosotros te guiamos." y "Te conocemos por tu nombre" son buenas frases.
- La sección de los 40 explica bien un concepto difícil.

### Problemas generales
1. **Exceso de eslóganes.** Hay unos 10 lemas de tres palabras que no dicen nada concreto:
   - "ENTRENA / CUIDA / VIVE MEJOR"
   - "MUÉVETE MEJOR / VIVE MÁS"
   - "MISMO CENTRO / MÁS FUERZA / MEJOR VIDA"
   - "CERCA / PROFESIONAL / A TU RITMO"
   - "MUEVE / FORTALECE / DISFRUTA"
   - "HABLA / CONOCE / EMPIEZA"
   - "RESERVA / CONSULTA / AVANZA"
   - la cinta "MOTIVACIÓN · COMUNIDAD · RESULTADOS…"

   Hacen ruido y diluyen el mensaje, y "MISMO CENTRO" ni se entiende. **Propuesta:** dejar uno solo, como mucho, y quitar el resto.
2. **Demasiadas MAYÚSCULAS.** A partir de los 40 cuesta más leer en mayúsculas. Los títulos grandes pueden ir en mayúsculas, pero las etiquetas pequeñas y los subtítulos mejor en minúsculas.
3. **Faltan las respuestas a los miedos de quien empieza.** Nadie le dice:
   - si hace falta estar en forma;
   - qué pasa el primer día;
   - qué tiene que llevar;
   - cuánto cuesta.

   Sin poner precios, se puede decir "te lo contamos sin compromiso por WhatsApp". **Propuesta:** añadir una sección corta de preguntas frecuentes (ver abajo).

### Cambios concretos de texto

| Dónde | Ahora | Propuesta | Por qué |
|---|---|---|---|
| Título de portada | TU ENTRENAMIENTO, A TU MEDIDA. | **PONTE FUERTE A CUALQUIER EDAD.** (otra opción: *ENTRENA CON QUIEN TE CONOCE POR TU NOMBRE.*) | La frase actual vale para cualquier gimnasio. La propuesta habla al público y a su miedo. |
| Texto de portada | Entrenamiento personal y en grupos reducidos en Sangonera la Verde. Te acompañamos a ganar fuerza, salud y confianza, a tu ritmo. | Entrenamiento personal y en grupos pequeños, **pensado para empezar desde cero.** Te acompañamos a ganar fuerza, salud y confianza, a tu ritmo. | "Sangonera la Verde" ya aparece justo encima. "Desde cero" tranquiliza a quien no hace deporte. |
| Bajo el botón de portada | (nada) | *Te contestamos nosotras, en persona. Sin compromiso.* | Quita el miedo a escribir. |
| Etiqueta de portada | ENTRENAMIENTO PERSONAL · SANGONERA LA VERDE — | ENTRENAMIENTO PERSONAL · SANGONERA LA VERDE | En el móvil la raya "—" queda colgando sola. |
| Fuerza y rendimiento | "Entrenamiento de alto rendimiento" aparece en segundo lugar | Dejarlo, pero que la tarjeta se llame **"Fuerza"** y empiece por *"Ganar fuerza con seguridad, empieces como empieces."* | "Alto rendimiento" asusta al público principal. |
| Presoterapia | Mejora la circulación y la sensación de piernas cansadas. | Mejora la circulación y **alivia** las piernas cansadas. | Ahora dice que "mejora la sensación" de piernas cansadas, que es lo contrario de lo que se quiere decir. |
| Quiromasaje | ayuda a recuperar después del esfuerzo | ayuda a **recuperarte** después del esfuerzo | Le falta el "te". |
| Tarjeta Salud y recuperación | 5 servicios juntos | Separar en **"Recuperación"** (quiromasaje, presoterapia, lesiones) y **"Nutrición"** (planes nutricionales, suplementación) | Cinco servicios seguidos es demasiado para leer en el móvil, y la nutrición es un punto fuerte de Lidia. |
| Lidia | Sabe lo que es entrenar en serio y sabe adaptarlo a cada persona. | Sabe lo que es entrenar en serio, y sabe adaptarlo a cada persona **y a cada edad.** | Conecta con el público. ⚠️ **Confirmar:** ¿es "licenciada en Educación Física" o "graduada en Ciencias de la Actividad Física y del Deporte"? Mejor poner el título exacto. |
| Punto 01 | Cada plan parte de tu punto de partida y de tus objetivos. | Cada plan empieza donde estás hoy y va hacia lo que quieres conseguir. | "parte de tu punto de partida" repite la misma idea. |
| Indicadores de los 40 | MÚSCULO ↓ / Qué pasa si no haces nada · FUERZA ↑ / Qué pasa si entrenas | **SIN ENTRENAR: menos músculo ↓ · ENTRENANDO: más fuerza ↑** | Ahora hay que pararse a descifrarlo. |
| Subtítulos de los 40 | SUS CAUSAS / SUS CONSECUENCIAS / CÓMO PREVENIRLA | **Por qué pasa / Qué provoca / Cómo frenarla** | Más natural. Además, las consecuencias negativas llevan un "+" delante, que se lee como algo bueno. Mejor un punto simple. |
| El centro | …sin aglomeraciones, en el centro de Sangonera la Verde. | …sin aglomeraciones, **en pleno** Sangonera la Verde. | "centro… en el centro" se repite. |
| App | Abrir la app → (botón dorado principal) | Botón secundario: *"Ya soy socio: abrir la app"* | Que nadie que no sea socio crea que tiene que descargarse algo. |
| Contacto | WhatsApp / Instagram (solo la palabra) | **634 75 39 25** / **@performancenf** | Mostrar el dato real da confianza y se puede copiar. |
| Pie | Tu bienestar, nuestra prioridad | *Entrenamiento cercano en Sangonera la Verde.* (o quitarlo) | La frase actual está muy vista. |
| Mensaje de WhatsApp | (vacío) | *Hola, he visto la web de NF y me gustaría información para empezar.* | Que no tengan que pensar qué escribir. |

### Sección nueva propuesta: preguntas frecuentes (4 preguntas, respuestas cortas)
- **¿Necesito estar en forma para empezar?** No. Empezamos donde estés y vamos a tu ritmo.
- **¿Cómo es la primera sesión?** Hablamos de lo que buscas, vemos cómo te mueves y te proponemos un plan. *(⚠️ David: confirmar que es así y si la primera sesión es gratuita.)*
- **¿Qué tengo que llevar?** Ropa cómoda, zapatillas, una toalla y agua.
- **¿Cuánto cuesta?** Depende de lo que necesites. Escríbenos y te lo contamos sin compromiso.

> Ninguna respuesta incluye cifras inventadas. Las marcadas con ⚠️ necesitan que las confirmes antes de publicarlas.

---

## Lo que necesito de ti para seguir
1. **Foto de Lidia** (y, si se puede, una de la fachada o la puerta del centro).
2. **Cómo es de verdad la primera sesión**, y si es gratuita.
3. **Título exacto de Lidia.**
4. Si te parece bien **cambiar el orden** de las secciones y **quitar los eslóganes**.
5. Permiso para **quitar el sello de Netlify** desde la configuración del sitio.

## Plan de trabajo propuesto (cuando lo apruebes)
1. **Rápido y de mucho efecto:**
   - mensaje de WhatsApp ya escrito;
   - correcciones de texto;
   - botones más grandes y botón "Llamar";
   - quitar el sello de Netlify;
   - arreglar el fallo de los títulos invisibles;
   - quitar la cinta de palabras y los eslóganes.
2. **Estructura:**
   - nuevo orden de secciones;
   - preguntas frecuentes;
   - App al final;
   - menú completo;
   - botón flotante de WhatsApp abajo.
3. **Imágenes:**
   - foto de Lidia;
   - vídeo vertical y ligero para el móvil con botón de pausa.
4. **Repaso final** en el móvil y en el ordenador.
