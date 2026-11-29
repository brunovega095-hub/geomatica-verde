/* =====================================================================
   DATOS DEL PROYECTO: el único archivo que hay que editar para adaptar
   la página a otro curso, otra escuela u otro lugar.

   FUENTES
   - Cada dato real tiene su fuente en la lista FUENTES (más abajo).
   - Los puntos de tipo 'simulado' se construyeron a partir de esas fuentes;
     los de tipo 'documentado' son hechos reales.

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

/* Fuentes reales consultadas (noviembre de 2026) */
const FUENTES = {
  muroGardel:  { medio: 'Municipalidad de San Pedro de Jujuy', titulo: 'Se comenzó a construir un muro de contención en el arroyo San Pedro', url: 'https://sanpedrodejujuy.gob.ar/se-comenzo-a-construir-un-muro-de-contencion-en-el-arroyo-san-pedro/' },
  hidricos:    { medio: 'Las 24 Horas de Jujuy', titulo: 'Recorrido del intendente de San Pedro de Jujuy por diferentes obras', url: 'https://las24horasdejujuy.com.ar/recorrido-del-intendente-de-san-pedro-de-jujuy-por-diferentes-obras-que-se-realizan-en-la-ciudad/' },
  puente:      { medio: 'Municipalidad de San Pedro de Jujuy', titulo: 'Última etapa en la construcción del puente que une tres barrios', url: 'https://sanpedrodejujuy.gob.ar/ultima-etapa-en-la-construccion-del-puente-que-une-tres-barrios/' },
  gimnasia:    { medio: 'Municipalidad de San Pedro de Jujuy', titulo: 'Comenzó la reparación de la calle frente al Club Gimnasia', url: 'https://sanpedrodejujuy.gob.ar/comenzo-la-reparacion-de-la-calle-frente-al-club-gimnasia/' },
  heladeras:   { medio: 'Las 24 Horas de Jujuy', titulo: 'Luego de las lluvias se llevó a cabo un importante operativo de limpieza', url: 'https://las24horasdejujuy.com.ar/se-llevo-a-cabo-un-importante-operativo-de-limpieza-luego-de-las-lluvias-en-san-pedro-de-jujuy/' },
  escombros:   { medio: 'Jujuy Ahora', titulo: 'Limpieza del Arroyo San Pedro (2022)', url: 'https://jujuyahora.com/2022/07/05/limpieza-del-arroyo-san-pedro/' },
  concejal:    { medio: 'Jujuy al Momento', titulo: 'Crecen los basurales en San Pedro: pedirán informes a GIRSU', url: 'https://www.jujuyalmomento.com/basurales/crecen-los-basurales-san-pedro-pediran-informes-girsu-n206198' },
  albornoz:    { medio: 'Somos Jujuy', titulo: 'Cómo denunciar y erradicar los microbasurales en San Pedro de Jujuy', url: 'https://www.somosjujuy.com.ar/jujuy/como-denunciar-erradicar-microbasurales-san-pedro-jujuy-n112807' },
  tribuno2019: { medio: 'El Tribuno de Jujuy', titulo: 'Crecen los basurales a cielo abierto en San Pedro (2019)', url: 'https://www.eltribuno.com/jujuy/nota/2019-1-8-18-2-0-crecen-los-basurales-a-cielo-abierto-en-san-pedro' },
  lluvias:     { medio: 'Municipalidad de San Pedro de Jujuy', titulo: 'San Pedro refuerza la limpieza de canales y desagües ante la llegada de las lluvias', url: 'https://sanpedrodejujuy.gob.ar/san-pedro-refuerza-la-limpieza-de-canales-y-desagues-ante-la-llegada-de-las-lluvias/' },
  desborde:    { medio: 'TodoJujuy', titulo: 'Se desbordó un canal en San Pedro de Jujuy y hay casas afectadas', url: 'https://www.todojujuy.com/jujuy/se-desbordo-un-canal-san-pedro-jujuy-y-hay-casas-afectadas-n247913' },
  rescate:     { medio: 'TodoJujuy', titulo: 'Rescataron a un hombre que cayó en un canal de San Pedro de Jujuy', url: 'https://www.todojujuy.com/jujuy/rescataron-un-hombre-que-cayo-un-canal-san-pedro-jujuy-n263662' },
  dengue:      { medio: 'Vía País', titulo: 'Prevenir el dengue también requiere conciencia, responsabilidad y solidaridad', url: 'https://viapais.com.ar/jujuy/2005438-prevenir-el-dengue-tambien-requiere-conciencia-responsabilidad-y-solidaridad/' },
  denuncia:    { medio: 'Las 24 Horas de Jujuy', titulo: 'El servicio de recolección de residuos será de manera normal en San Pedro', url: 'https://las24horasdejujuy.com.ar/el-servicio-de-recoleccion-de-residuos-sera-de-manera-normal-en-san-pedro-de-jujuy/' },
  diferenciada:{ medio: 'Las 24 Horas de Jujuy', titulo: 'El municipio de San Pedro de Jujuy avanza hacia una Ciudad Verde', url: 'https://las24horasdejujuy.com.ar/el-municipio-de-san-pedro-de-jujuy-avanza-hacia-una-ciudad-verde/' },
  censo:       { medio: 'INDEC, Censo 2022 (vía Telencuestas)', titulo: 'Población de San Pedro en 2022', url: 'https://telencuestas.com/censos-de-poblacion/argentina/2022/jujuy/san-pedro' },
  girsu:       { medio: 'Gobierno de la Nación', titulo: 'Inauguración de la Estación de Clasificación y Transferencia de Residuos de San Pedro', url: 'https://www.argentina.gob.ar/node/150111' },
  osm:         { medio: 'OpenStreetMap', titulo: 'Arroyo de San Pedro (tramo canalizado), datos geográficos', url: 'https://www.openstreetmap.org/way/123538984' }
};

window.PROYECTO = {
  titulo: 'Geomática Verde',
  bajada: 'Cartografía digital del Arroyo de San Pedro',
  subtitulo: 'Estudiantes de 3.er año recorren el canal que atraviesa la ciudad, registran sus focos de contaminación y los publican en un mapa abierto para que todo el barrio los vea.',
  escuela: 'Colegio Secundario N.° 60 · San Pedro de Jujuy',
  fotoPortada: F.plaza,

  aviso: 'Simulación didáctica. Los focos y las fichas de relevamiento son simulados, pero se construyeron a partir de problemas documentados por la Municipalidad, Recursos Hídricos y medios de Jujuy. Los hechos marcados como “documentados” son reales y tienen su fuente.',

  cifras: [
    { n: '3,8 km', t: 'de arroyo canalizado en la ciudad', f: 'osm' },
    { n: '88.241', t: 'habitantes en el departamento (Censo 2022)', f: 'censo' },
    { n: '5', t: 'barrios atravesados por el canal', f: 'osm' },
    { n: '4', t: 'obras y operativos documentados', f: 'hidricos' }
  ],

  problema: {
    titulo: 'Un canal que todos ven y nadie mira',
    texto: 'El Arroyo de San Pedro corre canalizado casi cuatro kilómetros dentro de la ciudad y atraviesa los barrios Virgen del Valle, Guillermo Peterson, Primavera, Las Maderas y Albornoz. En sus operativos, la Municipalidad encontró en los canales heladeras, gomas, bolsas y plásticos, y advierte que la basura provoca anegamientos cuando llueve.',
    pregunta: '¿Qué pasaría si cada foco estuviera en un mapa que todo el barrio pudiera ver?',
    tarjetas: [
      { titulo: 'Residuos en el cauce', texto: 'Escombros, residuos voluminosos y plásticos que frenan el agua y la devuelven al barrio con cada lluvia.', foto: F.arroyo },
      { titulo: 'Agua que se estanca', texto: 'Sin corriente, el agua acumula olor y criaderos de mosquitos. San Pedro fue el epicentro de los brotes de dengue en Jujuy.', foto: F.espuma },
      { titulo: 'Espacios que cuidar', texto: 'Plazas, muros nuevos y tramos limpios muestran que el canal se puede recuperar.', foto: F.plaza }
    ]
  },

  /* Datos reales del territorio, cada uno con su fuente */
  contexto: [
    { dato: 'El departamento San Pedro tenía 88.241 habitantes en el Censo 2022, el 10,9 % de la provincia.', f: 'censo' },
    { dato: 'Recursos Hídricos de la provincia realizó una limpieza integral del canal del Arroyo San Pedro en el barrio San Martín, con maquinaria pesada y camiones.', f: 'hidricos' },
    { dato: 'La Municipalidad construye un muro de contención sobre el arroyo frente a la plazoleta Carlos Gardel, por calle Conta, entre Vélez Sarsfield y Rogelio Leach.', f: 'muroGardel' },
    { dato: 'En un operativo tras las lluvias, un funcionario municipal informó que en los canales se encontraron heladeras, gomas, bolsas y plásticos.', f: 'heladeras' },
    { dato: 'Un concejal señaló a Albornoz, Tupac Libertad, Santa Rosa y Néstor Kirchner, además de canales y arroyos urbanos, como puntos críticos de acumulación de residuos.', f: 'concejal' },
    { dato: 'En el brote récord de dengue, el departamento San Pedro concentró más de la mitad de los casos de la provincia.', f: 'dengue' },
    { dato: 'El Municipio pide no arrojar residuos en canales y desagües antes de la temporada de lluvias para evitar anegamientos.', f: 'lluvias' },
    { dato: 'San Pedro cuenta con una Estación de Clasificación y Transferencia de residuos de GIRSU, cuya apertura permitió cerrar el basural a cielo abierto.', f: 'girsu' }
  ],

  clases: [
    { numero: 'Clase 1', enProyecto: 'Clase 2 del proyecto', titulo: '¿Quién ve el riesgo?',
      pregunta: '¿Quién sabe que este foco existe?',
      puntos: ['Qué es la sociedad del riesgo', 'Noticias reales del arroyo', 'Lectura crítica de mapas digitales'], foto: F.micro2 },
    { numero: 'Clase 2', enProyecto: 'Clase 4 del proyecto · salida de campo', titulo: 'Registrar para visibilizar',
      pregunta: '¿Qué evidencia muestra el problema?',
      puntos: ['Coordenadas con el celular', 'Ficha de cada foco', 'Entrevistas a vecinos'], foto: F.rio },
    { numero: 'Clase 3', enProyecto: 'Clase 7 del proyecto', titulo: 'Un mapa que se entienda en un minuto',
      pregunta: '¿Cómo lo entiende un vecino?',
      puntos: ['Capas por tipo de foco', 'Fotos, crónicas y audios', 'Prueba con otro equipo'], mapa: true },
    { numero: 'Clase 4', enProyecto: 'Clase 8 del proyecto', titulo: 'Del mapa al barrio',
      pregunta: '¿Cómo llega a quien no usa redes?',
      puntos: ['Publicación del mapa', 'Código QR', 'Informe para la Municipalidad'], foto: F.muni }
  ],

  capas: [
    { clave: 'res',   nombre: 'Alertas por residuos',   color: '#e8492f' },
    { clave: 'agua',  nombre: 'Cuencas críticas',       color: '#1f6fd1' },
    { clave: 'doc',   nombre: 'Obras y operativos reales', color: '#7a3fb0' },
    { clave: 'verde', nombre: 'Espacios verdes',        color: '#1e9653' },
    { clave: 'inst',  nombre: 'Dónde reclamar',         color: '#5b6470' },
    { clave: 'aporte', nombre: 'Aportes de la comunidad', color: '#d97706' }
  ],

  /* APORTES: dirección de la app web de Google Apps Script (ver carpeta google/).
     Si queda vacío, el formulario "Aportar un dato" no se muestra. */
  aportesURL: 'https://script.google.com/macros/s/AKfycbxjKS1Mn3naW8BnTQlseatOTjrN7qe1_Q7uYkyi0kx0S6zvTaIS5TKAtPBC7rWCqfex/exec',

  canal: {
    nombre: 'Arroyo de San Pedro (canalizado)',
    coords: [[-24.23671,-64.87674],[-24.2366,-64.87661],[-24.23644,-64.87654],[-24.23497,-64.87626],[-24.2339,-64.87603],[-24.23367,-64.87605],[-24.23296,-64.87617],[-24.23276,-64.87625],[-24.23263,-64.87633],[-24.23197,-64.87648],[-24.23155,-64.87661],[-24.23149,-64.87661],[-24.23143,-64.87659],[-24.23138,-64.87661],[-24.23131,-64.87666],[-24.23127,-64.87671],[-24.23119,-64.87678],[-24.23091,-64.8765],[-24.23049,-64.87616],[-24.22954,-64.87534],[-24.22934,-64.87519],[-24.22906,-64.87505],[-24.22864,-64.87491],[-24.22832,-64.87474],[-24.22829,-64.87466],[-24.2284,-64.87446],[-24.22863,-64.87436],[-24.22888,-64.87422],[-24.22911,-64.87406],[-24.22925,-64.87389],[-24.22928,-64.87378],[-24.22925,-64.87362],[-24.22921,-64.87352],[-24.22904,-64.8731],[-24.22899,-64.87285],[-24.22891,-64.87252],[-24.2288,-64.87233],[-24.22862,-64.87196],[-24.2286,-64.8719],[-24.22864,-64.87167],[-24.22864,-64.87155],[-24.22862,-64.8713],[-24.22862,-64.87127],[-24.2284,-64.87006],[-24.22815,-64.86863],[-24.22799,-64.8674],[-24.22785,-64.8661],[-24.2278,-64.86588],[-24.22775,-64.86579],[-24.22765,-64.86567],[-24.22537,-64.86355],[-24.22513,-64.86337],[-24.22468,-64.86317],[-24.22444,-64.86313],[-24.22418,-64.86312],[-24.22336,-64.86329],[-24.22308,-64.86333],[-24.22151,-64.86342],[-24.22102,-64.86342],[-24.21968,-64.86366],[-24.21952,-64.86365],[-24.21852,-64.86334],[-24.21763,-64.86336],[-24.21742,-64.86329],[-24.21709,-64.86309],[-24.21648,-64.86236],[-24.21617,-64.86197],[-24.21597,-64.86172],[-24.21577,-64.8616],[-24.21515,-64.8614],[-24.2149,-64.86141],[-24.21472,-64.86146],[-24.21401,-64.86173],[-24.21371,-64.86186]]
  },


  /* PUNTOS
     tipo: 'simulado' (foco construido a partir de fuentes) o 'documentado' (hecho real).
     Las ubicaciones, calles y barrios son reales (OpenStreetMap). */
  puntos: [
    { id: 1, tipo: 'simulado', capa: 'res', lat: -24.23497, lng: -64.87626, lugar: 'Calle Libertador · B.° Virgen del Valle',
      titulo: 'Microbasural sobre la margen',
      cronica: 'Sobre el borde del canal se acumulan bolsas de residuos domiciliarios y restos de poda. Los vecinos sacan la basura fuera del horario de recolección y el lugar se convirtió en punto fijo de descarte.',
      testimonio: '“Cuando llueve, el agua arrastra todo hasta la esquina.” (vecina, 54 años)',
      ficha: { fecha: '14/10/2026 · 10:20 h', equipo: 'Equipo 1', gravedad: 'Alta', residuos: 'Domiciliarios, poda, plásticos', agua: 'A menos de 2 m del cauce' },
      base: 'tribuno2019', foto: F.micro1, audio: '' },
    { id: 2, tipo: 'simulado', capa: 'agua', lat: -24.23119, lng: -64.87678, lugar: 'B.° Guillermo Peterson',
      titulo: 'Agua estancada en el codo del canal',
      cronica: 'En el giro del canal el agua pierde velocidad y se estanca. Hay espuma, olor fuerte y larvas de mosquito visibles en los bordes. Es un riesgo sanitario en una ciudad con antecedentes de brotes de dengue.',
      testimonio: '“En verano no se puede abrir la ventana por el olor y los mosquitos.” (vecino, 38 años)',
      ficha: { fecha: '14/10/2026 · 10:45 h', equipo: 'Equipo 1', gravedad: 'Alta', residuos: 'Agua estancada, espuma', agua: 'En el cauce' },
      base: 'dengue', foto: F.espuma, audio: '' },
    { id: 3, tipo: 'simulado', capa: 'res', lat: -24.22911, lng: -64.87406, lugar: 'B.° Virgen del Valle',
      titulo: 'Plásticos atrapados en la vegetación',
      cronica: 'Botellas, envases y bolsas quedan enganchados en los pastos de la orilla. En este tramo el canal no tiene revestimiento y la vegetación retiene la basura que baja desde aguas arriba.',
      testimonio: '“Los chicos juntamos botellas, pero a la semana vuelve a estar igual.” (estudiante, 15 años)',
      ficha: { fecha: '14/10/2026 · 11:10 h', equipo: 'Equipo 2', gravedad: 'Media', residuos: 'Plásticos, envases', agua: 'En la orilla' },
      base: 'heladeras', foto: F.plastico, audio: '' },
    { id: 4, tipo: 'simulado', capa: 'res', lat: -24.22815, lng: -64.86863, lugar: 'Calle Gorriti · B.° Primavera',
      titulo: 'Escombros arrojados al cauce',
      cronica: 'Restos de obra y cascotes ocupan parte del cauce, a pocos metros del nuevo muro de contención. Los escombros reducen la sección del canal y empujan el agua hacia la calle en las tormentas.',
      testimonio: '“Tiran de noche, con carros. Nadie controla.” (comerciante, 47 años)',
      ficha: { fecha: '14/10/2026 · 11:35 h', equipo: 'Equipo 2', gravedad: 'Alta', residuos: 'Escombros, cascotes', agua: 'Dentro del cauce' },
      base: 'escombros', foto: F.micro2, audio: '' },
    { id: 5, tipo: 'simulado', capa: 'agua', lat: -24.22537, lng: -64.86355, lugar: 'Calle Juan B. Alberdi · B.° Las Maderas',
      titulo: 'Residuos voluminosos que frenan el agua',
      cronica: 'Una cubierta de auto y restos de un electrodoméstico quedaron trabados en el canal y forman un dique con basura más chica. Es el mismo tipo de residuo que la Municipalidad retira en sus operativos después de las lluvias.',
      testimonio: '“Antes se veía el fondo del canal.” (vecina, 70 años)',
      ficha: { fecha: '14/10/2026 · 12:00 h', equipo: 'Equipo 3', gravedad: 'Alta', residuos: 'Gomas, electrodomésticos, bolsas', agua: 'Dentro del cauce' },
      base: 'heladeras', foto: F.aguaBasura, audio: '' },
    { id: 6, tipo: 'simulado', capa: 'res', lat: -24.22336, lng: -64.86329, lugar: 'Calle Santa Rosa · B.° Las Maderas',
      titulo: 'Basural junto al canal',
      cronica: 'Un terreno pegado al cauce se usa como basural. Hay residuos domiciliarios y signos de quema. El sector coincide con uno de los barrios señalados como críticos por el Concejo Deliberante.',
      testimonio: '“El humo entra a las casas y los chicos se enferman.” (vecino, 42 años)',
      ficha: { fecha: '14/10/2026 · 12:20 h', equipo: 'Equipo 3', gravedad: 'Alta', residuos: 'Domiciliarios, quema', agua: 'A 5 m del cauce' },
      base: 'concejal', foto: F.micro3, audio: '' },
    { id: 7, tipo: 'simulado', capa: 'agua', lat: -24.21852, lng: -64.86334, lugar: 'Calle Santa Cruz · B.° Albornoz',
      titulo: 'Tramo con vegetación y basura arrastrada',
      cronica: 'Aguas abajo el canal tiene más vegetación, pero arrastra la basura de todo el recorrido. Albornoz es uno de los barrios donde la Municipalidad realizó operativos de erradicación de microbasurales.',
      testimonio: '“Si lo cuidamos entre todos, se puede recuperar.” (integrante del centro vecinal)',
      ficha: { fecha: '14/10/2026 · 12:45 h', equipo: 'Equipo 4', gravedad: 'Media', residuos: 'Plásticos, poda', agua: 'En el cauce' },
      base: 'albornoz', foto: F.arroyo, audio: '' },

    { id: 8, tipo: 'documentado', capa: 'doc', lat: -24.22845, lng: -64.86790, lugar: 'Plazoleta Carlos Gardel · calle Conta',
      titulo: 'Muro de contención sobre el arroyo',
      cronica: 'La Municipalidad comenzó a construir un muro de contención a orillas del arroyo San Pedro frente a la plazoleta Carlos Gardel, por calle Conta, desde Vélez Sarsfield hasta Rogelio Leach.',
      testimonio: '', base: 'muroGardel', foto: null, audio: '' },
    { id: 9, tipo: 'documentado', capa: 'doc', lat: -24.22823, lng: -64.87031, lugar: 'Av. Miguel Soria · Bajo San Martín',
      titulo: 'Limpieza integral del canal',
      cronica: 'Equipos de Recursos Hídricos de la provincia realizaron tareas de limpieza integral en el sector del canal del Arroyo San Pedro en el barrio San Martín, con maquinaria pesada y camiones para retirar sedimentos.',
      testimonio: '', base: 'hidricos', foto: null, audio: '' },
    { id: 10, tipo: 'documentado', capa: 'doc', lat: -24.22236, lng: -64.86063, lugar: 'San Cayetano · Las Maderas · Belgrano (ubicación aproximada)',
      titulo: 'Puente que une tres barrios',
      cronica: 'La Municipalidad construyó un puente que une San Cayetano y Las Maderas con Belgrano, y muros para recuperar sectores del canal y evitar que siga la erosión de las calles junto al arroyo.',
      testimonio: '', base: 'puente', foto: null, audio: '' },
    { id: 11, tipo: 'documentado', capa: 'doc', lat: -24.23558, lng: -64.88218, lugar: 'B.° Ejército del Norte',
      titulo: 'Operativo de limpieza del arroyo y de microbasurales',
      cronica: 'Tras las lluvias, la Municipalidad removió microbasurales en el barrio Ejército del Norte y limpió el arroyo San Pedro con maquinaria pesada. Ya en 2022 se había advertido que en la zona se arrojaban escombros.',
      testimonio: '', base: 'heladeras', foto: null, audio: '' },

    { id: 12, tipo: 'documentado', capa: 'verde', lat: -24.23163, lng: -64.86787, lugar: 'Plaza Belgrano · Centro',
      titulo: 'Plaza Belgrano',
      cronica: 'La plaza principal de la ciudad es un espacio verde de referencia: árboles, sombra y suelo que absorbe la lluvia.',
      testimonio: '', base: null, foto: F.plaza, audio: '' },
    { id: 13, tipo: 'documentado', capa: 'inst', lat: -24.23109, lng: -64.86857, lugar: 'Municipalidad · Centro',
      titulo: 'Municipalidad de San Pedro de Jujuy',
      cronica: 'Lugar para presentar reclamos por la limpieza del canal y la recolección de residuos. El Municipio también difundió la línea 103 para denunciar de forma anónima a quienes arrojan basura, escombros o ramas.',
      testimonio: '', base: 'denuncia', foto: F.muni, audio: '' }
  ],
  avisoMapa: 'Calles, barrios, recorrido del canal y hechos documentados: reales. Fichas de los focos 1 a 7, testimonios y fotos ilustrativas: simulados para la propuesta didáctica.',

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
window.FUENTES = FUENTES;
