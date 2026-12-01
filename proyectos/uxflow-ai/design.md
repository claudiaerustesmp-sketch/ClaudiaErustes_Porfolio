# Design: UXFlow AI · caso de estudio

El sistema visual de la página del caso de estudio. Toda la página se construye con él; cambiarlo es una decisión, no un ajuste local. `tokens.css` es la fuente de los valores.

Estado: **propuesta para revisión** (Fase 4). Nada de este archivo está aplicado todavía a la página publicada.

## 0. Tres sistemas que no se mezclan

| Sistema | Qué es | Dónde vive | Se puede cambiar |
| --- | --- | --- | --- |
| **Capa común del portfolio** | Retícula, márgenes, escala de espaciado, navegación, visor de imágenes, reglas de accesibilidad | § 2, § 4, § 7, § 8 | Sí; la heredan después los demás casos del portfolio |
| **Capa UXFlow AI** | Índigo, Rethink Sans + IBM Plex, láminas anotadas, cadenas de procedencia, momentos oscuros | § 1, § 3, § 5, § 6 | Sí; solo afecta a este caso |
| **Sistema del prototipo** | Los colores, tipos, componentes y estados de la interfaz de UXFlow AI | Solo dentro de las capturas | **No.** Se muestra tal cual en las capturas y en § 9 se documenta, nunca se rediseña |

La web habla con su propia voz (Rethink Sans + Plex) y el producto con la suya (Inter). Esa diferencia es intencionada: separa lo que yo cuento del objeto que muestro.

## 1. Sistema

- Modalidad: Hallmark · redesign full · custom
- Idea: **la página documenta sus decisiones como el producto documenta sus resultados.** Cada afirmación lleva procedencia y estado; el control humano se ve en la maquetación.
- Nombre de la dirección: Expediente
- Vibe: técnica, editorial, precisa, humana, contenida
- Género de referencia: editorial
- Ejes: papel claro / grotesco sans / acento cromático índigo · postura de color: **Restrained** (el acento es señal, nunca superficie)
- Trabajo de la página (job): *hire*. Acción principal: abrir el prototipo. Acción secundaria: volver al listado de proyectos.

## 2. Retícula (capa común)

- Contenedor: tope **1.360 px**, centrado. A 1920 crecen los márgenes, nunca la medida ni el número de columnas.
- Márgenes laterales: 72 px (≥ 1280) · 40 px (≥ 960) · 24 px (≥ 640) · 16 px (< 640).
- **12 columnas**, separación única de **32 px** (16 px en móvil). Una sola separación en toda la página.
- Reparto por defecto: **columnas 1 a 3 = margen** (notas, fichas, cabecera de capítulo) · **4 a 12 = contenido**.
- Una lámina protagonista puede ocupar **1 a 12**. Ninguna otra pieza invade el margen.
- Pistas con imagen siempre en `minmax(0, 1fr)`.
- Por debajo de 960 px el margen pasa encima del contenido (una columna). Por debajo de 640 px todo es una columna y las láminas se desplazan dentro del visor, nunca la página.

## 3. Color (capa UXFlow)

Los valores de partida son los aprobados; se expresan en OKLCH. Dos ajustes mínimos que exige el suelo de Hallmark (sin blanco ni gris absolutos) y que no se aprecian a simple vista: el blanco pasa a `oklch(99.4% 0.003 285)` y el papel gana 0,003 de croma hacia el índigo.

```css
:root {
  /* papel y tinta */
  --color-paper:   oklch(97.6% 0.004 285);  /* #F7F7F8 */
  --color-paper-2: oklch(99.4% 0.003 285);  /* blanco de lámina, sustituye a #FFFFFF */
  --color-paper-3: oklch(94.6% 0.006 280);  /* pozo tintado, para bloques de documentación abiertos */
  --color-ink:     oklch(20.5% 0.010 268);  /* #15171C */
  --color-ink-2:   oklch(46.7% 0.017 264);  /* #555A64 */
  --color-muted:   oklch(53.0% 0.017 264);  /* #676C76 */
  --color-rule:    oklch(91.3% 0.007 277);  /* #E1E2E7 */
  --color-rule-strong: oklch(63.9% 0.019 264); /* #868C98, borde de campo y marcadores */
  /* acento: solo decisión humana, capítulo activo, acción principal, foco */
  --color-accent:     oklch(47.7% 0.195 278); /* #4B44C6 */
  --color-accent-ink: oklch(99.4% 0.003 285);
  --color-focus:      oklch(47.7% 0.195 278);
  /* banda oscura */
  --color-dark:       oklch(20.2% 0.045 284); /* #14132A */
  --color-dark-rule:  oklch(31.7% 0.072 284); /* #2E2C55 */
  --color-dark-ink:   oklch(97.0% 0.006 285);
  --color-dark-ink-2: oklch(79.4% 0.046 287); /* #B9B8D9 */
  --color-lilac:      oklch(74.4% 0.116 285); /* #A5A1F2, acento y foco sobre oscuro */
}
```

Reglas:
- El índigo aparece solo en: la acción principal, el capítulo activo del índice, los marcadores de **decisión humana** en láminas y cadenas, el foco. Nunca en titulares ni en palabras sueltas.
- **Dos momentos oscuros, ni uno más:** el archivo del sistema original (capítulo 02, «antes») y la trazabilidad (capítulo 03). El oscuro significa *automatización y archivo*; el papel, *decisión humana*. La navegación y el cierre van sobre papel.
- Sin degradados, brillos, halos, neón ni glassmorphism.
- Contraste mínimo: texto 4,5:1; texto grande, iconos, bordes de campo y anillo de foco 3:1. Cada banda oscura cambia sus tintas en la misma regla.

## 4. Espaciado (capa común)

Escala única: `2 · 4 · 8 · 12 · 16 · 24 · 40 · 64 · 96 · 144` px (`--space-3xs` a `--space-4xl`). Ningún valor fuera de la escala salvo un máximo de tres ajustes ópticos, anotados.

- Entre capítulos: 144 px (96 en tablet, 72 en móvil). Donde cambia el papel (entrada y salida de banda oscura): 96 px.
- Dentro de un capítulo, entre bloques: 96 px. Siempre el doble de aire sobre un título que debajo.
- Los capítulos no se separan todos igual: unos con aire, otros con filete, otros con cambio de papel.

## 5. Tipografía (capa UXFlow)

```css
--font-display: "Rethink Sans", ui-sans-serif, system-ui, sans-serif;   /* titulares, 600 (500 en la entradilla) */
--font-body:    "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif;  /* texto, 400; énfasis y rótulos, 600 */
--font-mono:    "IBM Plex Mono", ui-monospace, monospace;               /* un solo papel: datos del sistema */
```

| Rol | Cara | Tamaño a 1440 | Interlineado | Notas |
| --- | --- | --- | --- | --- |
| Marca en hero | Rethink 600 | clamp(72px, 9vw, 132px) | 0,92 | -0,035em, una sola tinta |
| Entradilla del hero | Rethink 500 | 30 px | 1,22 | máx. 12 palabras |
| Título de capítulo (h2) | Rethink 600 | clamp(36px, 3,2vw + 10px, 56px) | 1,06 | -0,025em, máx. 30ch |
| Título de bloque (h3) | Rethink 600 | 30 px | 1,15 | -0,015em |
| Título de nota (h4) | Plex Sans 600 | 17 px | 1,4 | |
| Texto | Plex Sans 400 | 17 px | 1,6 | medida 62ch |
| Nota al margen, pie de figura | Plex Sans 400 | 14,5 px | 1,5 | |
| Rótulo | Plex Sans 600 | 14 px | 1,4 | caja normal, sin espaciado |
| Dato del sistema | Plex Mono 400 | 13–14 px | 1,4 | solo IDs, parámetros, valores, estados |
| Cifra técnica | Rethink 600 | 44 px | 1 | `tabular-nums`, siempre con su frase al lado |

Reglas:
- Tres pesos en uso como máximo (400, 500, 600).
- **Prohibido:** antetítulos, mayúsculas espaciadas en rótulos, palabras de un titular en otro color o peso, cadenas unidas con «·», guiones largos en el texto.
- Plex Mono no es decoración: si el texto no es un dato del sistema, va en Plex Sans.
- `font-display: swap`, `font-synthesis: none`, solo los pesos usados. Las fuentes se alojan junto a la página (`fonts/`), no en Google Fonts, para que la página no dependa de un servicio externo en GitHub Pages.

## 6. Piezas propias del caso (capa UXFlow)

**Cabecera de capítulo.** Número y nombre del capítulo en la columna de margen, fijos mientras se recorre el capítulo (sustituyen a los antetítulos). El titular del capítulo ocupa el contenido.

**Lámina.** Una captura real del prototipo a la mayor escala útil.
- Marco: filete de 1 px `--color-rule`, radio 6 px, sin sombra. Sobre oscuro, filete `--color-dark-rule`.
- Sin recortes que cambien la proporción; los detalles se muestran como **recorte ampliado** de la misma captura, nunca como captura distinta presentada como si fuera la misma.
- Referencias numeradas (1, 2, 3) sobre elementos reales de la captura, explicadas en una lista ordenada al margen. La lista es el contenido; los números sobre la imagen son ayuda visual (`aria-hidden`).
- Toda lámina se puede ampliar en el visor.

**Cadena de procedencia.** Cuatro celdas separadas por filetes: Fuente · Resultado · Decisión humana · Validación externa. Solo con IDs y estados que existen en el prototipo (FUE-01, INS-01, DIA-01…). La celda de decisión humana es la única en índigo. Expresa que aprobar no es verificar.

**Diagrama del sistema original.** Uno solo, en el capítulo 02, redibujado a partir del diagrama documentado en el máster (prompts, agentes, plantillas, informes por fase). No añade nodos ni relaciones que no estén en el documento.

**Comparativa antes / después.** Mismo recorte y misma escala en las dos capturas. Lado a lado desde 960 px; apiladas por debajo. Marcadores solo sobre cambios documentados. Cada comparativa responde: qué se detectó, qué riesgo implicaba, qué se decidió, cómo se comprobó.

**Documentación desplegable.** `<details>` nativo con un resumen que dice qué contiene («Ver el prompt maestro de la Fase 2»). Abierto, usa el pozo tintado `--color-paper-3`. Lo esencial para entender el alcance nunca queda dentro.

**Alcance.** Un único bloque con todas las limitaciones, en el capítulo 06. En el resto de la página, solo recordatorios cortos donde el lector podría malinterpretar algo (la simulación en el capítulo 03 se mantiene siempre visible).

## 7. Navegación e interacción (capa común)

- **Barra superior sobre papel**, filete inferior: a la izquierda, retorno al listado de proyectos (`data-portfolio-url`); en el centro, índice de los seis capítulos con el activo en índigo; a la derecha, «Abrir prototipo» (`data-prototype-url`).
- **Retorno pendiente:** mientras `data-portfolio-url` esté vacío, el enlace no se muestra a quien visita la página. No se inventa ninguna URL.
- Progreso de lectura: una línea de 2 px bajo la barra, en tinta, que avanza con el scroll (solo `transform`).
- Acción principal: relleno índigo, texto `--color-accent-ink`, alto 48 px, radio 6 px. Una sola por pantalla. Secundaria: enlace de texto subrayado.
- Ocho estados en todo control: reposo, hover, foco visible, activo, deshabilitado, cargando si aplica, actual, visitado si aplica. El foco aparece al instante, 2 px, 3:1 sobre su fondo (lila sobre oscuro).
- **Movimiento: quieto.** Solo cambios de color y opacidad de 120 a 220 ms. Sin aparición al hacer scroll, sin parallax, sin scroll forzado. Con `prefers-reduced-motion` todo termina al instante.
- Toda la página se lee con JavaScript desactivado.

## 8. Visor de imágenes (capa común)

Se conserva el funcionamiento actual: ampliar, ajustar a la ventana, tamaño real, cierre con Escape, foco que vuelve a la imagen de origen. Se corrigen: ancho al 100 % (no `100vw`), la imagen se crea al abrir (no hay `<img>` vacío en reposo), el foco no sale del diálogo y la barra del visor no compite con la barra de la página.

## 9. Sistema del prototipo (referencia, no se toca)

Los valores proceden del código del prototipo y solo se muestran, nunca se usan para construir la web:
fondo #F6F6F7 · superficie #FFFFFF · superficie 2 #FAFAFB · borde #E5E6EA · borde fuerte #D3D5DB · borde de campo #868C98 · texto #15171C / #555A64 / #676C76 · acento #4B44C6 · correcto #11703F sobre #E6F3EB · aviso #9A4A08 sobre #FDF1E1 · error #B42318 sobre #FEF3F2 · simulación #5B6170 · radio 12 · tipos 28 / 22 / 17 / 16 / 14 / 12,5 / 11,5 px en Inter.

## 10. Lo que se conserva del archivo actual

Todos los textos y datos aprobados; las 70 imágenes en `img/` con sus rutas relativas; los identificadores `inicio`, `origen`, `experiencia`, `sistema`, `evaluacion`, `resultado`; el enlace al prototipo; `data-portfolio-url`; el visor; los atributos de accesibilidad. Cualquier texto que cambie por una regla de este archivo se lista antes y después en la entrega.
