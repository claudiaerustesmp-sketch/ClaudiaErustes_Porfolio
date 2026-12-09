# Porfolio · Claudia Erustes Barba

Web personal en HTML y CSS, sin dependencias ni compilación. Se publica tal cual.

## Archivos

```
index.html                     Inicio: perfil, proyectos, otras piezas, trayectoria y contacto
404.html                       Página de error
proyectos/flujos-email/        Caso de flujos de email, con su propio diseño (index.html, img/ y fonts/)
proyectos/sistema-multimarca.html  Redirige al caso de flujos de email (era el caso anterior)
proyectos/haerentia.html       Caso de estudio
proyectos/madrid-habitada/     Caso de Madrid Habitada, con su propio diseño (index.html, CSS, img/ y la memoria en PDF)
proyectos/eurest.html          Piezas impresas para Eurest
proyectos/design-thinking.html Campaña «El Mediterráneo se muere»
proyectos/intoxicaciones.html  Guía de intoxicaciones para Dômes Pharma
proyectos/etiqueta-horsesite.html Etiqueta de producto para Horsesite
proyectos/merchandising-ue.html  Propuesta de merchandising para la Universidad Europea
proyectos/uxflow-ai/           Caso de UXFlow AI, con su propio diseño (index.html, img/, fonts/ y design.md)
proyectos/pauca/               Caso de PAUCA, con el diseño de la marca (index.html, img/, favicon e imagen para compartir)
proyectos/paw-match/           Caso de PAW MATCH, con el diseño de la app (index.html, img/, logo, favicon e imagen para compartir)
proyectos/danza-triana/        Caso de la Escuela de Danza Triana, con la maquetación común en grises (index.html, img/ e imagen para compartir)
imagenes/                      Las imágenes del inicio y de los demás casos
imagenes/originales/           Retratos que ya no usa la web, por si hacen falta
documentos/                    Los PDF que se enlazan desde los casos
```

El CSS va **dentro de cada archivo HTML**, en una etiqueta `<style>` en la cabecera.
No hay hoja de estilos externa: si cambias un color o un tamaño, hay que repetir el
cambio en los once archivos del porfolio o se descuadran entre ellos.

## Los márgenes y el ancho

Dos variables mandan sobre la caja de la página:

```
--margen     clamp(1.5rem, 3.5vw, 3.5rem)   24 px en móvil, 56 en pantalla grande
--ancho-max  100rem                          1600 px
```

`.marco` es la clase que pone el margen y el tope: todo lo que ocupa el ancho de
la página la lleva, incluidas la barra de arriba y el pie. Por encima de 1600 px
la página deja de crecer y lo que sobra se reparte a los lados; en un monitor de
2560 px quedan 536 px de margen a cada lado.

Ese tope es lo que impide que la web se descosa en pantallas grandes. Sin él, a
2560 px el nombre se quedaba en una esquina, las dos columnas de cada sección se
separaban tanto que dejaban de leerse juntas y los rótulos de sección («perfil»,
«SOBRE MÍ», «Leganés, Madrid») acababan a dos palmos unos de otros. El texto en
sí nunca fue el problema: los párrafos ya tienen su propio tope de 639 px, que
son unos 59 caracteres por línea.

Si cambias `--ancho-max`, pruébalo a 1440, 1920 y 2560 px antes de darlo por
bueno: por debajo de 1500 la página empieza a parecer encajonada y por encima de
1800 vuelve a soltarse.

## Madrid Habitada, UXFlow AI, PAUCA y PAW MATCH: páginas con diseño propio

Los cuatro casos viven cada uno en su carpeta, con su HTML, sus estilos, sus
imágenes y, en UXFlow AI, sus fuentes. **No siguen el sistema del porfolio** ni
la maquetación común de los otros casos: son los rediseños aprobados de cada
proyecto y se han integrado sin reescribirlos.

Solo se les ha tocado la vuelta al porfolio:

- **PAUCA** (`proyectos/pauca/index.html`): la página reproduce la web de la
  marca, con su paleta, sus tres familias (Poppins, Bricolage Grotesque e IBM
  Plex Mono, según el Brand Book) y el aura como único recurso gráfico. Por eso
  sus rótulos van en IBM Plex Mono en versales, como manda la marca, y no siguen
  la regla de rótulos del porfolio. «← Proyectos» en la barra y «Volver a
  proyectos» en el pie llevan a `../../index.html#trabajo`. Incluye una demo en
  JavaScript del constructor de rutinas, su favicon (la ligadura «au») y su
  imagen para compartir (`og-image.jpg`).

- **PAW MATCH** (`proyectos/paw-match/index.html`): la página usa la marca de
  la app: crema y blanco de fondo, el rosa de marca `#F654A7` para la portada y
  el cierre, el rosa de acción `#BB1B6D` para enlaces y botones, y Rubik y Nunito
  desde Google Fonts. El logo (`logo.svg`) y la huella (`huella.svg`, también
  favicon) salen tal cual del archivo de Figma. Las pantallas de `img/` están a
  doble resolución (780 × 1688). «Proyectos» en la barra y «Volver a
  proyectos» en el cierre llevan a `../../index.html#trabajo`; el siguiente
  proyecto es UXFlow AI. Al pulsar una pantalla se amplía en un visor.

- **UXFlow AI** (`proyectos/uxflow-ai/index.html`): en la etiqueta `<body>`,
  `data-portfolio-url="../../index.html#trabajo"`. Con eso aparecen
  «Proyectos» en la barra y «Volver a proyectos» al final. `design.md` explica
  su sistema visual.
- **Madrid Habitada** (`proyectos/madrid-habitada/index.html`): un enlace
  «Proyectos» en la cabecera, junto a «Memoria en PDF». Además se le ha puesto
  la cabecera HTML completa (`<head>`) y el título de pestaña.

No muevas un `index.html` fuera de su carpeta: las imágenes, los estilos y las
fuentes se cargan con rutas relativas.

Las versiones anteriores (la de UXFlow AI y la de Madrid Habitada con su
prototipo empotrado) ya no forman parte de la web.

## El prototipo de UXFlow AI

Vive en `proyectos/uxflow-ai/prototipo/`, dentro del porfolio: los botones
«Prototipo» y «Abrir el prototipo» del caso llevan ahí. Es HTML estático, sin
cuentas ni servicios externos:

- `index.html`: los estilos y la lógica del prototipo.
- `plantilla.js`: la estructura de las pantallas.
- `motor.js`: une la plantilla con la lógica.
- `preact.min.js`: la librería que pinta la interfaz (licencia MIT, en
  `LICENSE-preact.txt`).
- La letra Inter se carga desde `proyectos/uxflow-ai/fonts/`.

Los datos son de demostración y se pierden al recargar la página, como en el
original. Si cambias el diseño del prototipo, hay que volver a generar
`index.html` y `plantilla.js`.

## La maquetación de los casos

Los siete casos sueltos de `proyectos/` (todos salvo las carpetas de UXFlow AI
y Madrid Habitada) siguen la misma retícula que el caso de UXFlow AI, con los
colores y la letra del porfolio:

- **Barra oscura fija** arriba: tu nombre (lleva al inicio), «Proyectos» para
  volver al listado, el índice del caso, que marca la sección que estás
  leyendo, y un botón a la derecha («Ver prototipo» en Madrid Habitada,
  «Contacto» en el resto). En móvil estrecho «Proyectos» se queda en la flecha
  y, por debajo de 360 px, el botón de la derecha desaparece.
- **Portada partida**: título, entradilla y ficha a la izquierda; la imagen
  principal sobre fondo oscuro a la derecha. En móvil el orden es título,
  entradilla, imagen y ficha.
- **Secciones a todo el ancho** que alternan papel y blanco, con el número
  («01 de 08») encima de un título grande y el texto debajo.
- **Figuras según la pieza**, decidido por la proporción de cada imagen:
  apaisadas (al menos 1,3 veces más anchas que altas) a todo el ancho; casi
  cuadradas a 880 px; una vertical sola (cartel, página, pantalla de móvil)
  al lado del texto, en su propia columna, y se queda a la vista mientras se
  lee (clases `.lado`, `.lado__texto` y `.figura--lado`); dos verticales
  seguidas, en pareja a todo el ancho (`.pareja`). En móvil todo se apila.
- **Imágenes ampliables**: al pulsar cualquiera se abre un visor a pantalla
  completa.
- **Cierre oscuro** con el siguiente proyecto, o la vuelta al listado.

Todo eso vive en un bloque de CSS que empieza por `MAQUETACIÓN DE CASO`, al
final de la etiqueta `<style>`, y en un guion al final de la página. Los dos son
**idénticos en los ocho archivos**: si cambias algo, cámbialo en todos.

La etiqueta de cada sección en el índice es su título hasta la primera coma o
los dos puntos («La idea: el cuadrado ya era un píxel» sale como «La idea»).

## Rótulos y títulos

En todo el porfolio, UXFlow AI incluido, los rótulos pequeños (número de
sección, ficha, datos) van en la misma letra que el texto, un paso más
pequeños, en minúscula y sin espaciar. Nada de mayúsculas espaciadas. Los
títulos van en minúscula con la inicial en mayúscula, también los del
inicio. La única excepción es tu nombre en la portada del inicio, que hace de
logotipo.

Al pasar el ratón por una ficha del inicio solo cambia de color el título; las
imágenes se quedan quietas. Al pulsar cualquier enlace o botón baja un poco
su opacidad.

## Flujos de email

`proyectos/flujos-email/` sustituye al antiguo caso «Sistema multimarca». Enseña
los correos reales de los flujos automáticos de International Cosmetic (B2B y
B2C), Tribujito y Bichobola y, en «Campañas», los envíos semanales de Akon,
9más5, Canallita, One Dilemma, International Cosmetic, Flippo, Tribujito,
Vinnalia y Ambvinos (la misma empresa, en una sola fila) (`img/camp-…`), una fila por marca.

- `img/`: cada correo en dos tamaños: `nombre.webp` (entero, 600 px de ancho) y
  `nombre-m.webp` (los primeros 1.000 px, para las miniaturas).
- Los textos de cada correo (código, flujo y titular) están en el propio
  `index.html`. Al pulsar una miniatura o un flujo del catálogo se abre el correo
  entero.
- Para añadir un correo: exporta el PNG a 600 px de ancho, crea las dos
  versiones con el mismo nombre y copia una tarjeta `<li class="correo">` de la
  galería.

La antigua dirección `proyectos/sistema-multimarca.html` lleva a la nueva.

## La paleta

Sale de la identidad de Haerentia: azul oscuro `#163E6F`, azul claro `#B4C7E6` y
blanco cálido `#FAFAFA`. Los neutros se han derivado del azul de marca para que todo
sea una misma familia, en vez de meter grises sueltos.

```
--papel      #FAFAFA   fondo de página (blanco cálido de la marca)
--papel-hond #EDF1F7   fondos hundidos, detrás de las imágenes
--tinta      #101C2B   texto y secciones oscuras (el azul de marca casi en negro)
--gris       #586A80   textos secundarios
--gris-claro #5E6F88   etiquetas pequeñas
--linea      #D6DEE9   filetes de 1 px
--acento     #163E6F   azul oscuro de la marca: enlaces y hover
--acento-luz #B4C7E6   azul claro de la marca: enlaces sobre fondo oscuro
```

Si cambias alguno, comprueba el contraste antes: todas las combinaciones de texto
cumplen el mínimo AA (4,5:1), y la más justa es `--gris-claro` sobre `--papel-hond`,
con 4,51:1.

Ningún color va escrito a mano fuera de las variables. Además de las de arriba:

```
--tinta-rotulo  #93A3B8   etiquetas de la sección de contacto
--rayado        rayado del hueco que se ve cuando falta una imagen
--blanco        #FDFEFF   el blanco de los casos, apenas teñido de azul
--c-…           colores de la capa de los casos (barra, visor, sombras)
```

Las excepciones son las muestras de paleta de cada caso, que llevan los colores
de cada proyecto.

## Publicar en GitHub Pages

1. Crea un repositorio y sube **el contenido** de esta carpeta, no la carpeta en sí.
   `index.html` tiene que quedar en la raíz del repositorio.
2. En el repositorio, entra en *Settings* → *Pages*.
3. En *Source*, elige *Deploy from a branch*, rama `main` y carpeta `/ (root)`.
4. Guarda. En uno o dos minutos la web estará en línea y Pages te dirá la dirección.

## Pendiente al publicar

**La dirección de la web.** Las imágenes de previsualización (`og:image`) y las
direcciones de los casos apuntan a
`https://claudiaerustesmp-sketch.github.io/ClaudiaErustes_Porfolio/`, la dirección
de GitHub Pages del repositorio. Si algún día cambias de repositorio o usas un
dominio propio, busca esa dirección en los archivos HTML y cámbiala.

**El CV.** Está en la raíz como `cv-claudia-erustes.pdf`. Para actualizarlo, sustituye el archivo manteniendo ese nombre.

**Las imágenes de «Otros trabajos».** Esa sección espera un archivo que todavía
no existen. Mientras falten, se ven recuadros grises con el nombre del archivo que
corresponde a cada hueco:

```
imagenes/otros-elpais-semanal.jpg
```

Van recortadas a 4:3. Cuando las tengas, sustituye en `index.html` cada
`<div class="hueco">` por la etiqueta `<img>` que hay comentada justo encima.

## Notas

- La tipografía (Instrument Sans) se carga desde Google Fonts, así que hace falta
  conexión. Al abrir los archivos en local sin internet se verá con una tipografía
  del sistema.
- Todas las páginas comparten el mismo sistema: rejilla de doce columnas (`.rejilla`),
  márgenes con `.marco`, filetes de separación con `.filete` y etiquetas de dato con
  `.dato` + `.valor`. Si tocas una de esas piezas, repítelo en los once archivos.
- Las imágenes se cargan a medida que se bajan por la página, menos la primera de cada
  una. Si añades imágenes nuevas, copia los atributos `loading="lazy"`, `decoding="async"`,
  `width` y `height` de las que ya hay.
- El contenido se muestra aunque falle el JavaScript: la animación de entrada solo se
  aplica si el navegador lo ejecuta.

## Escuela de Danza Triana

`proyectos/danza-triana/` sigue la maquetación común de los casos, pero ya con
los grises del inicio en lugar de los azules. Las capturas de `img/` salen del
prototipo (`danza-triana-propuesta` en GitHub) a doble resolución: escritorio a
1800 px de ancho y móvil a 780 × 1688.

**No publicar sin el permiso de la escuela.** Es una propuesta que la escuela
aún no ha visto, y algunas fotos pueden mostrar alumnado menor de edad.
