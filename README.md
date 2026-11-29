# Geomática Verde: geoportal escolar del canal

Página web de un proyecto escolar interdisciplinario (Lengua y Literatura, Geografía y Ciencia, Tecnología y Sociedad) del 3.er año del Colegio Secundario N.° 60 de San Pedro de Jujuy.

Los estudiantes recorren el canal, registran los focos de contaminación y los publican en un mapa para que el barrio los conozca. La página incluye:

- El problema del canal, con fotos.
- Las cuatro clases de CTS, paso a paso.
- **El producto final:** un mapa interactivo con tres capas (alertas por residuos, cuencas críticas y puntos verdes). Cada punto muestra foto, crónica, testimonio, audio y un enlace a Google Maps.
- Una galería de fotos del relevamiento.
- Un afiche con código QR para imprimir y pegar en la escuela y en los centros vecinales.

No necesita programas ni servidores: son archivos HTML, CSS y JavaScript que se publican gratis con GitHub Pages.

> Los puntos, crónicas y testimonios que vienen cargados son **de ejemplo**. Cada curso los reemplaza con su propio relevamiento.

---

## Publicar la página en GitHub Pages (una sola vez)

1. Crear una cuenta gratuita en [github.com](https://github.com).
2. Arriba a la derecha, tocar **+** y elegir **New repository**. Ponerle un nombre, por ejemplo `geomatica-verde`, dejarlo en **Public** y tocar **Create repository**.
3. En la página del repositorio, tocar **uploading an existing file** (o **Add file > Upload files**).
4. Arrastrar **todo el contenido** de esta carpeta: `index.html`, `README.md` y las carpetas `css`, `js`, `fotos` y `audios`. Tocar **Commit changes**.
5. Ir a **Settings > Pages**. En **Branch**, elegir `main` y la carpeta `/ (root)`. Tocar **Save**.
6. Esperar uno o dos minutos y recargar. Arriba aparece el enlace de la página, por ejemplo:
   `https://nombre-de-usuario.github.io/geomatica-verde/`

Ese enlace es el que se comparte con la profesora, las familias y los vecinos. El código QR del afiche se genera solo con ese enlace.

---

## Adaptar la página a otro curso o a otro lugar

Todo lo que cambia está en **un solo archivo: `js/datos.js`**. Se puede editar desde GitHub: abrir el archivo, tocar el lápiz (**Edit**), cambiar los textos y tocar **Commit changes**.

| Qué cambiar | Dónde, en `js/datos.js` |
|---|---|
| Título, curso, escuela | `titulo`, `subtitulo`, `etiquetas`, `pie` |
| Texto del problema | `problema` |
| Las clases | `clases` (título, pregunta y tres puntos por clase) |
| Los puntos del mapa | `puntos` |
| Nombres y colores de las capas | `capas` |
| Texto del afiche | `afiche` |

### Cargar las fotos

1. Ponerles nombres simples, sin espacios ni tildes: `punto1.jpg`, `clase1.jpg`, `galeria1.jpg`, etc.
2. Subirlas a la carpeta `fotos` del repositorio (**Add file > Upload files**, dentro de la carpeta).
3. En `js/datos.js`, cada foto ya tiene su nombre indicado (`foto: 'fotos/punto1.jpg'`). Si se usa el mismo nombre, aparece sola.

Mientras una foto no esté subida, la página muestra un dibujo en su lugar.

> El botón **Cargar foto** de cada imagen sirve para probar en clase: la foto se ve solo en ese navegador y no se guarda en GitHub. Para que todos la vean, hay que subirla a la carpeta `fotos`.

Conviene que las fotos pesen menos de 1 MB. Desde el celular se pueden achicar enviándolas por WhatsApp o con cualquier editor de fotos.

### Cargar los audios

Subir los micro-podcasts a la carpeta `audios` (formato `.mp3` o `.m4a`) y completar en el punto: `audio: 'audios/punto1.mp3'`.

### Ubicar los puntos en el mapa

El mapa es esquemático: cada punto se ubica con `x` (de 0, izquierda, a 1000, derecha) e `y` (de 0, arriba, a 700, abajo). El recorrido del canal se dibuja con la lista `recorrido`.

Para que el botón **Ver en Google Maps** lleve al lugar exacto, completar `lat` y `lng`. En Google Maps, mantener apretado sobre el lugar: aparecen dos números, por ejemplo `-24.2316, -64.8669`. El primero va en `lat` y el segundo en `lng`.

### Cuidados éticos

- Pedir permiso antes de grabar o fotografiar a un vecino, y no publicar caras sin consentimiento.
- No publicar direcciones exactas de casas particulares.
- Revisar que cada dato publicado sea verdadero.

---

## Archivos

```
index.html      estructura de la página
css/estilos.css colores y diseño
js/datos.js     TEXTOS, PUNTOS Y FOTOS (lo único que hay que editar)
js/app.js       funcionamiento del mapa, las fotos y el QR
fotos/          fotos del relevamiento
audios/         micro-podcasts
```

Para probarla en la computadora antes de subirla, alcanza con abrir `index.html` con el navegador.

Material educativo de uso libre: se puede copiar, adaptar y compartir citando el proyecto original.
