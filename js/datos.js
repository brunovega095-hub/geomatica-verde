/* =====================================================================
   DATOS DEL PROYECTO: el único archivo que hay que editar para adaptar
   la página a otro curso, otra escuela u otro lugar.

   FOTOS
   - Las fotos actuales son de Wikimedia Commons (licencias libres) y se
     muestran con su autor y su licencia, como exige la licencia.
   - Las marcadas como "ilustrativa: true" NO son de San Pedro: muestran
     el tipo de problema. Reemplácenlas por las fotos del relevamiento.
   - Para usar una foto propia: súbanla a la carpeta "fotos" y escriban
       foto: { url: 'fotos/punto1.jpg', autor: 'Equipo 1, 3.er año' }

   MAPA
   - lat y lng son coordenadas reales (Google Maps: mantener apretado
     sobre el lugar y copiar los dos números).
   - El recorrido del canal se tomó de OpenStreetMap.
   ===================================================================== */

const COMMONS = nombre => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(nombre) + '?width=1280';
const PAGINA = nombre => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(nombre.replace(/ /g, '_'));
function commons(nombre, autor, licencia, ilustrativa, lugar) {
  return { url: COMMONS(nombre), pagina: PAGINA(nombre), autor, licencia, ilustrativa, lugar };
}

const F = {
  plaza:     commons('Plaza Belgrano in San Pedro de Jujuy.JPG', 'Pertile', 'CC BY-SA 3.0', false, 'Plaza Belgrano, San Pedro de Jujuy'),
  muni:      commons("San Pedro de Jujuy's town hall left view.JPG", 'Pertile', 'CC BY-SA 3.0', false, 'Municipalidad de San Pedro de Jujuy'),
  iglesia:   commons('Main catholic church in San Pedro de Jujuy.JPG', 'Pertile', 'CC BY-SA 3.0', false, 'Iglesia frente a la plaza Belgrano, San Pedro de Jujuy'),
  rio:       commons('Rio Grande San Pedro Jujuy.jpg', 'Abelbarahona', 'CC BY-SA 3.0', false, 'Río Grande, San Pedro de Jujuy'),
  micro1:    commons('Microbasural - Cerrillos.jpg', 'LuisCG11', 'CC BY-SA 4.0', true),
  micro2:    commons('Puente ferroviario sobre Avenida Americo Vespucio Sur - 2022 - (1).jpg', 'LuisCG11', 'CC BY-SA 4.0', true),
  micro3:    commons('MICROBASURAL.jpg', 'CataleyaAlvarez', 'CC BY-SA 4.0', true),
  aguaBasura:commons('Microbasural La Boca Alto Verde Santa Fe Turismo Comunitario 2024 titi nicola (1 de 1) 63.jpg', 'TitiNicola', 'CC BY-SA 4.0', true),
  arroyo:    commons('Arroyo las vacas (fauna convive con basura) - panoramio.jpg', 'homeronz', 'CC BY-SA 3.0', true),
  plastico:  commons('Plastic trash.JPG', 'Ivy Main', 'CC BY-SA 3.0', true),
  espuma:    commons('Plastic bag litter in Crocodile river, Pelindaba.jpg', 'JMK', 'CC BY-SA 3.0', true)
};

window.PROYECTO = {
  titulo: 'Geomática Verde',
  bajada: 'Cartografía digital del Arroyo de San Pedro',
  subtitulo: 'Estudiantes de 3.er año recorren el canal que atraviesa la ciudad, registran sus focos de contaminación y los publican en un mapa abierto para que todo el barrio los vea.',
  escuela: 'Colegio Secundario N.° 60 · San Pedro de Jujuy',
  fotoPortada: F.plaza,

  /* Cifras de la portada (las dos primeras surgen de OpenStreetMap) */
  cifras: [
    { n: '3,8 km', t: 'de canal en zona urbana' },
    { n: '5', t: 'barrios atravesados' },
    { n: '4', t: 'clases de CTS' },
    { n: '3', t: 'materias integradas' }
  ],

  problema: {
    titulo: 'Un canal que todos ven y nadie mira',
    texto: 'El Arroyo de San Pedro corre canalizado a lo largo de casi cuatro kilómetros dentro de la ciudad y atraviesa los barrios Virgen del Valle, Guillermo Peterson, Primavera, Las Maderas y Albornoz. En cauces urbanos como este aparecen microbasurales, plásticos que tapan el paso del agua y desagües que llegan al canal.',
    pregunta: '¿Qué pasaría si cada foco estuviera en un mapa que todo el barrio pudiera ver?',
    tarjetas: [
      { titulo: 'Residuos en el cauce', texto: 'Plásticos y bolsas que frenan el agua y vuelven al barrio con cada lluvia.', foto: F.arroyo },
      { titulo: 'Agua que se estanca', texto: 'Sin corriente, el agua acumula espuma, olor y mosquitos.', foto: F.espuma },
      { titulo: 'Espacios que cuidar', texto: 'Las plazas y los tramos limpios muestran que otro canal es posible.', foto: F.plaza }
    ]
  },

  clases: [
    { numero: 'Clase 1', enProyecto: 'Clase 2 del proyecto', titulo: '¿Quién ve el riesgo?',
      pregunta: '¿Quién sabe que este foco existe?',
      puntos: ['Qué es la sociedad del riesgo', 'Análisis de casos del barrio', 'Lectura crítica de mapas digitales'], foto: F.micro2 },
    { numero: 'Clase 2', enProyecto: 'Clase 4 del proyecto · salida de campo', titulo: 'Registrar para visibilizar',
      pregunta: '¿Qué evidencia muestra el problema?',
      puntos: ['Coordenadas con el celular', 'Fotos de cada foco', 'Entrevistas a vecinos'], foto: F.rio },
    { numero: 'Clase 3', enProyecto: 'Clase 7 del proyecto', titulo: 'Un mapa que se entienda en un minuto',
      pregunta: '¿Cómo lo entiende un vecino?',
      puntos: ['Capas por tipo de foco', 'Fotos, crónicas y audios', 'Prueba con otro equipo'], mapa: true },
    { numero: 'Clase 4', enProyecto: 'Clase 8 del proyecto', titulo: 'Del mapa al barrio',
      pregunta: '¿Cómo llega a quien no usa redes?',
      puntos: ['Publicación del mapa', 'Código QR', 'Afiche para el barrio'], foto: F.muni }
  ],

  capas: [
    { clave: 'res',   nombre: 'Alertas por residuos',  color: '#e8492f' },
    { clave: 'agua',  nombre: 'Cuencas críticas',      color: '#1f6fd1' },
    { clave: 'verde', nombre: 'Espacios verdes',       color: '#1e9653' },
    { clave: 'inst',  nombre: 'Dónde reclamar',        color: '#5b6470' }
  ],

  /* Arroyo de San Pedro, tramo canalizado (OpenStreetMap, vías 650378206, 183068306, 123538984 y siguientes) */
  canal: {
    nombre: 'Arroyo de San Pedro (canalizado)',
    coords: [[-24.23671,-64.87674],[-24.2366,-64.87661],[-24.23644,-64.87654],[-24.23497,-64.87626],[-24.2339,-64.87603],[-24.23367,-64.87605],[-24.23296,-64.87617],[-24.23276,-64.87625],[-24.23263,-64.87633],[-24.23197,-64.87648],[-24.23155,-64.87661],[-24.23149,-64.87661],[-24.23143,-64.87659],[-24.23138,-64.87661],[-24.23131,-64.87666],[-24.23127,-64.87671],[-24.23119,-64.87678],[-24.23091,-64.8765],[-24.23049,-64.87616],[-24.22954,-64.87534],[-24.22934,-64.87519],[-24.22906,-64.87505],[-24.22864,-64.87491],[-24.22832,-64.87474],[-24.22829,-64.87466],[-24.2284,-64.87446],[-24.22863,-64.87436],[-24.22888,-64.87422],[-24.22911,-64.87406],[-24.22925,-64.87389],[-24.22928,-64.87378],[-24.22925,-64.87362],[-24.22921,-64.87352],[-24.22904,-64.8731],[-24.22899,-64.87285],[-24.22891,-64.87252],[-24.2288,-64.87233],[-24.22862,-64.87196],[-24.2286,-64.8719],[-24.22864,-64.87167],[-24.22864,-64.87155],[-24.22862,-64.8713],[-24.22862,-64.87127],[-24.2284,-64.87006],[-24.22815,-64.86863],[-24.22799,-64.8674],[-24.22785,-64.8661],[-24.2278,-64.86588],[-24.22775,-64.86579],[-24.22765,-64.86567],[-24.22537,-64.86355],[-24.22513,-64.86337],[-24.22468,-64.86317],[-24.22444,-64.86313],[-24.22418,-64.86312],[-24.22336,-64.86329],[-24.22308,-64.86333],[-24.22151,-64.86342],[-24.22102,-64.86342],[-24.21968,-64.86366],[-24.21952,-64.86365],[-24.21852,-64.86334],[-24.21763,-64.86336],[-24.21742,-64.86329],[-24.21709,-64.86309],[-24.21648,-64.86236],[-24.21617,-64.86197],[-24.21597,-64.86172],[-24.21577,-64.8616],[-24.21515,-64.8614],[-24.2149,-64.86141],[-24.21472,-64.86146],[-24.21401,-64.86173],[-24.21371,-64.86186]]
  },

  /* PUNTOS: ubicaciones y barrios reales; crónicas, testimonios y fotos
     de ejemplo hasta completar el relevamiento de los alumnos. */
  puntos: [
    { id: 1, capa: 'res', lat: -24.23497, lng: -64.87626, lugar: 'Calle Libertador · B.° Virgen del Valle',
      titulo: 'Microbasural sobre la margen',
      cronica: 'Bolsas, plásticos y restos de poda se acumulan sobre el borde del canal. Con la lluvia, la basura baja al agua.',
      testimonio: '“Cuando llueve, el agua arrastra todo hasta la esquina.”', foto: F.micro1, audio: '' },
    { id: 2, capa: 'agua', lat: -24.23119, lng: -64.87678, lugar: 'B.° Guillermo Peterson',
      titulo: 'Agua estancada con espuma',
      cronica: 'En este tramo el agua casi no corre. Se forma espuma y hay olor fuerte, sobre todo en verano.',
      testimonio: '“En verano no se puede abrir la ventana.”', foto: F.espuma, audio: '' },
    { id: 3, capa: 'res', lat: -24.22911, lng: -64.87406, lugar: 'B.° Virgen del Valle',
      titulo: 'Plásticos atrapados en la vegetación',
      cronica: 'Envases y bolsas quedan enganchados en los pastos de la orilla y frenan la corriente.',
      testimonio: '“Los chicos juntamos botellas, pero a la semana vuelve a estar igual.”', foto: F.plastico, audio: '' },
    { id: 4, capa: 'res', lat: -24.22815, lng: -64.86863, lugar: 'Calle Gorriti · B.° Primavera',
      titulo: 'Escombros y residuos voluminosos',
      cronica: 'Restos de obra y residuos grandes ocupan parte del cauce y desvían el agua hacia la calle.',
      testimonio: '“Tiran de noche, con carros.”', foto: F.micro2, audio: '' },
    { id: 5, capa: 'agua', lat: -24.22537, lng: -64.86355, lugar: 'Calle Juan B. Alberdi · B.° Las Maderas',
      titulo: 'Residuos flotando en el agua',
      cronica: 'La basura que llega desde aguas arriba se acumula en este punto y cambia el color del agua.',
      testimonio: '“Antes se veía el fondo del canal.”', foto: F.aguaBasura, audio: '' },
    { id: 6, capa: 'res', lat: -24.22336, lng: -64.86329, lugar: 'Calle Santa Rosa · B.° Las Maderas',
      titulo: 'Basura acumulada junto al canal',
      cronica: 'Un terreno junto al cauce se usa como basural. Hay residuos domiciliarios y quema ocasional.',
      testimonio: '“El humo entra a las casas.”', foto: F.micro3, audio: '' },
    { id: 7, capa: 'agua', lat: -24.21852, lng: -64.86334, lugar: 'Calle Santa Cruz · B.° Albornoz',
      titulo: 'Tramo con vegetación y residuos',
      cronica: 'Aguas abajo el canal tiene más vegetación, pero todavía arrastra plásticos desde el centro.',
      testimonio: '“Si lo cuidamos entre todos, se puede recuperar.”', foto: F.arroyo, audio: '' },
    { id: 8, capa: 'verde', lat: -24.23163, lng: -64.86787, lugar: 'Plaza Belgrano · Centro',
      titulo: 'Plaza Belgrano',
      cronica: 'La plaza principal de la ciudad es un espacio verde de referencia: árboles, sombra y suelo que absorbe la lluvia.',
      testimonio: '“Es el lugar donde se juntan las familias.”', foto: F.plaza, audio: '' },
    { id: 9, capa: 'inst', lat: -24.23109, lng: -64.86857, lugar: 'Municipalidad · Centro',
      titulo: 'Municipalidad de San Pedro de Jujuy',
      cronica: 'Lugar donde los vecinos pueden presentar reclamos por la limpieza del canal y la recolección de residuos.',
      testimonio: '', foto: F.muni, audio: '' }
  ],
  avisoMapa: 'Ubicaciones y barrios reales. Las crónicas, los testimonios y las fotos marcadas como ilustrativas son de ejemplo y se reemplazan con el relevamiento de los alumnos.',

  galeria: [F.micro1, F.micro2, F.aguaBasura, F.micro3, F.plastico, F.rio, F.iglesia, F.plaza],

  afiche: {
    titulo: '¿Sabés qué pasa en el canal de tu barrio?',
    texto: 'Escaneá el código y mirá el mapa del Arroyo de San Pedro que hicimos los alumnos de 3.er año del Colegio N.° 60.'
  },

  pie: [
    'Proyecto interdisciplinario “Geomática Verde” · Lengua y Literatura, Geografía y Ciencia, Tecnología y Sociedad',
    'Colegio Secundario N.° 60 · San Pedro de Jujuy · Responsable de CTS: Prof. Adriana Alviggi'
  ]
};
