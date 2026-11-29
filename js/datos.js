/* =====================================================================
   DATOS DEL PROYECTO — este es el único archivo que hay que editar
   para adaptar la página a otro curso, otra escuela u otro lugar.

   - Los textos van entre comillas simples: 'así'.
   - Las fotos se guardan en la carpeta "fotos" y se indican así:
       foto: 'fotos/punto1.jpg'
     Si una foto no existe todavía, la página muestra un dibujo.
   - Los audios se guardan en la carpeta "audios":
       audio: 'audios/punto1.mp3'
   - En el mapa, x va de 0 (izquierda) a 1000 (derecha)
     e y va de 0 (arriba) a 700 (abajo).
   - Si conocen las coordenadas reales del punto, completen lat y lng
     (Google Maps: mantener apretado sobre el lugar y copiar los números).
   ===================================================================== */

window.PROYECTO = {
  titulo: 'Geomática Verde',
  subtitulo: 'Cartografía digital y crónicas del ambiente sampedreño. Recorrimos el canal, registramos sus focos de contaminación y los pusimos en un mapa para que todo el barrio los vea.',
  etiquetas: ['3.er año · Colegio Secundario N.° 60', 'San Pedro de Jujuy', 'Ciencia, Tecnología y Sociedad'],
  ciudad: 'San Pedro de Jujuy',
  nombreCauce: 'Canal',

  problema: {
    titulo: 'El problema: un canal que todos ven y nadie mira',
    texto: 'El canal atraviesa barrios de San Pedro. En su recorrido aparecen microbasurales, plásticos que tapan el paso del agua y desagües que llegan al cauce. Esos focos afectan la salud de los vecinos y la calidad del agua.',
    pregunta: '¿Qué pasaría si cada foco estuviera en un mapa que todo el barrio pudiera ver?',
    tarjetas: [
      { id: 'p1', dibujo: 'basura', titulo: 'Microbasurales en la margen', foto: 'fotos/problema1.jpg' },
      { id: 'p2', dibujo: 'agua',   titulo: 'Agua estancada y desagües',   foto: 'fotos/problema2.jpg' },
      { id: 'p3', dibujo: 'verde',  titulo: 'Tramos que los vecinos cuidan', foto: 'fotos/problema3.jpg' }
    ]
  },

  clases: [
    { id: 'c1', dibujo: 'riesgo', numero: 'Clase 1 de CTS', enProyecto: 'Clase 2 del proyecto',
      titulo: '¿Quién ve el riesgo?', pregunta: '¿Quién sabe que este foco existe?',
      puntos: ['Qué es la sociedad del riesgo', 'Analizamos casos del barrio', 'Exploramos mapas digitales'],
      foto: 'fotos/clase1.jpg' },
    { id: 'c2', dibujo: 'campo', numero: 'Clase 2 de CTS', enProyecto: 'Clase 4 del proyecto · salida',
      titulo: 'Registrar para visibilizar', pregunta: '¿Qué evidencia muestra el problema?',
      puntos: ['Tomamos coordenadas con el celular', 'Fotografiamos cada foco', 'Entrevistamos a vecinos'],
      foto: 'fotos/clase2.jpg' },
    { id: 'c3', dibujo: 'mapa', numero: 'Clase 3 de CTS', enProyecto: 'Clase 7 del proyecto',
      titulo: 'Un mapa que se entienda en un minuto', pregunta: '¿Cómo lo entiende un vecino?',
      puntos: ['Armamos capas por tipo de foco', 'Cargamos fotos, crónicas y audios', 'Probamos el mapa de otro equipo'],
      foto: 'fotos/clase3.jpg' },
    { id: 'c4', dibujo: 'qr', numero: 'Clase 4 de CTS', enProyecto: 'Clase 8 del proyecto',
      titulo: 'Del mapa al barrio', pregunta: '¿Cómo llega a quien no usa redes?',
      puntos: ['Publicamos el mapa', 'Generamos el código QR', 'Diseñamos el afiche'],
      foto: 'fotos/clase4.jpg' }
  ],

  capas: [
    { clave: 'res',   nombre: 'Alertas por residuos',     color: '#f0543c', dibujo: 'basura' },
    { clave: 'agua',  nombre: 'Cuencas críticas',         color: '#2c78d4', dibujo: 'agua' },
    { clave: 'verde', nombre: 'Puntos verdes protegidos', color: '#2f9e5b', dibujo: 'verde' }
  ],

  /* Recorrido del cauce en el mapa (puntos x,y). Se puede dejar igual. */
  recorrido: [[-20,160],[120,200],[180,300],[300,330],[470,280],[560,380],[720,330],[820,450],[920,560],[1020,600]],

  /* PUNTOS DE EJEMPLO: reemplazar con el relevamiento real de los alumnos. */
  puntos: [
    { id: 1, capa: 'res', x: 150, y: 250, barrio: 'Barrio Güemes',
      titulo: 'Microbasural en la margen del canal',
      cronica: 'Bolsas, plásticos y restos de poda se acumulan sobre la orilla. Con la lluvia, la basura baja al agua.',
      testimonio: '“Cuando llueve, el agua arrastra todo hasta la esquina.”',
      foto: 'fotos/punto1.jpg', audio: '', lat: '', lng: '' },
    { id: 2, capa: 'res', x: 300, y: 345, barrio: 'Barrio San José',
      titulo: 'Plásticos que tapan el paso del agua',
      cronica: 'Botellas y envases quedan trabados bajo un puente peatonal y frenan la corriente.',
      testimonio: '“Los chicos juntamos botellas, pero a la semana vuelve a estar igual.”',
      foto: 'fotos/punto2.jpg', audio: '', lat: '', lng: '' },
    { id: 3, capa: 'agua', x: 430, y: 300, barrio: 'Barrio Salvador Mazza',
      titulo: 'Agua estancada y mal olor',
      cronica: 'El agua casi no corre. Hay espuma, olor fuerte y mosquitos, sobre todo en verano.',
      testimonio: '“En verano no se puede abrir la ventana.”',
      foto: 'fotos/punto3.jpg', audio: '', lat: '', lng: '' },
    { id: 4, capa: 'res', x: 560, y: 395, barrio: 'Barrio San Cayetano',
      titulo: 'Escombros y residuos voluminosos',
      cronica: 'Restos de obra y un colchón ocupan parte del cauce y desvían el agua hacia la calle.',
      testimonio: '“Tiran de noche, con carros.”',
      foto: 'fotos/punto4.jpg', audio: '', lat: '', lng: '' },
    { id: 5, capa: 'agua', x: 690, y: 350, barrio: 'Barrio Las Maderas',
      titulo: 'Desagüe que llega al canal',
      cronica: 'Un caño vuelca agua gris directamente al cauce. El color del agua cambia aguas abajo.',
      testimonio: '“Antes se veía el fondo del canal.”',
      foto: 'fotos/punto5.jpg', audio: '', lat: '', lng: '' },
    { id: 6, capa: 'verde', x: 800, y: 450, barrio: 'Barrio General Belgrano',
      titulo: 'Tramo cuidado por los vecinos',
      cronica: 'Un grupo de vecinos limpia la orilla y plantó árboles. Es el tramo más limpio del recorrido.',
      testimonio: '“Si lo cuidamos entre todos, se mantiene.”',
      foto: 'fotos/punto6.jpg', audio: '', lat: '', lng: '' },
    { id: 7, capa: 'verde', x: 520, y: 200, barrio: 'Centro',
      titulo: 'Espacio verde cercano al canal',
      cronica: 'Una plaza con árboles absorbe parte del agua de lluvia y da sombra al recorrido.',
      testimonio: '“Es el lugar donde se juntan las familias.”',
      foto: 'fotos/punto7.jpg', audio: '', lat: '', lng: '' },
    { id: 8, capa: 'res', x: 880, y: 560, barrio: 'Ex basural municipal',
      titulo: 'Seguimiento después del cierre',
      cronica: 'El basural municipal fue cerrado. El equipo registra si siguen apareciendo residuos alrededor.',
      testimonio: '“Ahora hay menos humo, pero todavía tiran cosas al costado.”',
      foto: 'fotos/punto8.jpg', audio: '', lat: '', lng: '' }
  ],
  avisoMapa: 'Mapa esquemático. Las ubicaciones, crónicas y testimonios son de ejemplo y se reemplazan con los datos reales del relevamiento de los alumnos.',

  galeria: [
    { id: 'g1', dibujo: 'basura', texto: 'Foco 1', foto: 'fotos/galeria1.jpg' },
    { id: 'g2', dibujo: 'basura', texto: 'Foco 2', foto: 'fotos/galeria2.jpg' },
    { id: 'g3', dibujo: 'agua',   texto: 'Foco 3', foto: 'fotos/galeria3.jpg' },
    { id: 'g4', dibujo: 'agua',   texto: 'Foco 4', foto: 'fotos/galeria4.jpg' },
    { id: 'g5', dibujo: 'verde',  texto: 'Punto verde', foto: 'fotos/galeria5.jpg' },
    { id: 'g6', dibujo: 'campo',  texto: 'El equipo en el campo', foto: 'fotos/galeria6.jpg' }
  ],

  afiche: {
    titulo: '¿Sabés qué pasa en el canal de tu barrio?',
    texto: 'Escaneá el código y mirá el mapa que hicimos los alumnos de 3.er año del Colegio N.° 60.'
  },

  pie: [
    'Proyecto interdisciplinario “Geomática Verde” · Lengua y Literatura, Geografía y Ciencia, Tecnología y Sociedad',
    'Colegio Secundario N.° 60 · San Pedro de Jujuy · Responsable de CTS: Prof. Adriana Alviggi'
  ]
};
