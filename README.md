# Geomática Verde: geoportal escolar del canal

Página web de un proyecto escolar interdisciplinario (Lengua y Literatura, Geografía y Ciencia, Tecnología y Sociedad) del 3.er año del Colegio Secundario N.° 60 de San Pedro de Jujuy.

Los estudiantes recorren el **Arroyo de San Pedro**, el canal que atraviesa la ciudad, registran sus focos de contaminación y los publican en un mapa abierto. La página incluye:

- El problema del canal, con fotos.
- Las cuatro clases de CTS, paso a paso.
- **El producto final:** un mapa real de San Pedro de Jujuy (mapa y vista satelital) con el recorrido del canal tomado de OpenStreetMap y cuatro capas: alertas por residuos, cuencas críticas, espacios verdes y dónde reclamar. Cada punto muestra foto, crónica, testimonio, audio, coordenadas y un enlace a Google Maps.
- Una galería de fotos del relevamiento.
- Un afiche con código QR para imprimir y pegar en la escuela y en los centros vecinales.

No necesita programas ni servidores: son archivos HTML, CSS y JavaScript que se publican gratis con GitHub Pages.

> **Es una simulación didáctica.** Las calles, los barrios, el recorrido del canal y los hechos marcados como *documentados* (obras y operativos) son reales y tienen su fuente. Los focos 1 a 7 y sus fichas se simularon a partir de problemas documentados por la Municipalidad, Recursos Hídricos y medios de Jujuy.
>
> Las ubicaciones, barrios y calles son reales. Las crónicas, los testimonios y las fotos marcadas como **Imagen ilustrativa** son de ejemplo: cada curso los reemplaza con su propio relevamiento.
>
> Las fotos actuales provienen de Wikimedia Commons, con licencias libres, y la página muestra su autor y su licencia.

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

## Aportes de la comunidad (fotos y datos desde la página)

La sección **Aportá un dato** permite que cualquier persona cargue una foto y un foco desde la página, sin registrarse. Los aportes se guardan en Google Drive y Google Sheets de quien administra el proyecto y aparecen en el mapa al instante. Para ocultar uno, se cambia su columna **Aprobado** a **NO**. La configuración está en la carpeta `google/` (ver `google/INSTRUCCIONES.md`).

## Adaptar la página a otro curso o a otro lugar

Todo lo que cambia está en **un solo archivo: `js/datos.js`**. Se puede editar desde GitHub: abrir el archivo, tocar el lápiz (**Edit**), cambiar los textos y tocar **Commit changes**.

| Qué cambiar | Dónde, en `js/datos.js` |
|---|---|
| Título, curso, escuela | `titulo`, `subtitulo`, `etiquetas`, `pie` |
| Texto del problema | `problema` |
| Las clases | `clases` (título, pregunta y tres puntos por clase) |
| Los puntos del mapa | `puntos` (tipo `simulado` o `documentado`, con su `ficha` y su fuente `base`) |
| Las fuentes consultadas | `FUENTES` y `contexto` |
| Nombres y colores de las capas | `capas` |
| Texto del afiche | `afiche` |

### Cargar las fotos

1. Ponerles nombres simples, sin espacios ni tildes: `punto1.jpg`, `punto2.jpg`, etc.
2. Subirlas a la carpeta `fotos` del repositorio (**Add file > Upload files**, dentro de la carpeta).
3. En `js/datos.js`, en el punto que corresponda, reemplazar la foto por:
   `foto: { url: 'fotos/punto1.jpg', autor: 'Equipo 1, 3.er año' }`

Conviene que las fotos pesen menos de 1 MB. Si se usa una foto de internet, tiene que tener licencia libre y hay que indicar su autor.

### Cargar los audios

Subir los micro-podcasts a la carpeta `audios` (formato `.mp3` o `.m4a`) y completar en el punto: `audio: 'audios/punto1.mp3'`.

### Ubicar los puntos en el mapa

Cada punto tiene `lat` y `lng`, que son sus coordenadas reales. En Google Maps, mantener apretado sobre el lugar: aparecen dos números, por ejemplo `-24.2316, -64.8669`. El primero va en `lat` y el segundo en `lng`.

El recorrido del canal (`canal.coords`) se tomó de OpenStreetMap. Para otro lugar, se puede buscar el curso de agua en [openstreetmap.org](https://www.openstreetmap.org) o marcarlo a mano con varias coordenadas seguidas.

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
js/app.js       funcionamiento del mapa (Leaflet), las fotos y el QR
fotos/          fotos del relevamiento
audios/         micro-podcasts
```

Cada vez que se cambie `js/datos.js`, conviene subir el número `?v=6` que aparece en `index.html` (por ejemplo a `?v=7`) para que los navegadores no muestren la versión vieja.

Para probarla en la computadora antes de subirla, alcanza con abrir `index.html` con el navegador (necesita internet para el mapa y las fotos).

Créditos del mapa: © colaboradores de OpenStreetMap, mapa de calles e imagen satelital © Esri. Mapa interactivo hecho con Leaflet.

Material educativo de uso libre: se puede copiar, adaptar y compartir citando el proyecto original.
