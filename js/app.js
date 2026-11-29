/* Funcionamiento de la página. Para cambiar textos, fotos o puntos, editar js/datos.js. */
{
const D = window.PROYECTO;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CAPA = {}; D.capas.forEach(c => CAPA[c.clave] = c);
const FU = window.FUENTES || {};
const enlace = (k, txt) => { const f = FU[k]; if (!f) return ''; return '<a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(txt || (f.medio + ': ' + f.titulo)) + '</a>'; };

function credito(f) {
  if (!f || !f.autor) return '';
  const lic = f.licencia ? ' · ' + esc(f.licencia) : '';
  const txt = 'Foto: ' + esc(f.autor) + lic;
  return f.pagina ? '<a href="' + esc(f.pagina) + '" target="_blank" rel="noopener">' + txt + '</a>' : txt;
}
function foto(f, rotulo) {
  if (!f) return '';
  const badge = f.ilustrativa ? '<span class="badge ilus">Imagen ilustrativa</span>' : (rotulo ? '<span class="badge">' + esc(rotulo) + '</span>' : '');
  return '<figure class="foto"><img loading="lazy" src="' + esc(f.url) + '" alt="' + esc(f.lugar || rotulo || 'Fotografía') + '">' + badge +
    '<figcaption>' + credito(f) + '</figcaption></figure>';
}

/* Nav que se vuelve sólida al bajar */
const nav = $('nav');
const navSolida = () => nav.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', navSolida, { passive: true }); navSolida();

/* Portada y textos */
$('marca').textContent = D.titulo; $('titulo').textContent = D.titulo; $('bajada').textContent = D.bajada;
$('subtitulo').textContent = D.subtitulo; $('escuela').textContent = D.escuela;
$('heroBg').style.backgroundImage = 'url("' + D.fotoPortada.url + '")';
$('heroCredito').innerHTML = esc(D.fotoPortada.lugar || '') + ' · ' + credito(D.fotoPortada);
$('cifras').innerHTML = D.cifras.map(c => '<div class="cifra"><b>' + esc(c.n) + '</b><span>' + esc(c.t) + '</span>' + (c.f ? '<br>' + enlace(c.f, 'Fuente: ' + (FU[c.f] || {}).medio) : '') + '</div>').join('');
$('aviso').textContent = D.aviso.replace(/^Simulación didáctica\.\s*/, '');
$('contexto').innerHTML = (D.contexto || []).map(c => '<li>' + esc(c.dato) + '<span class="fuente">' + enlace(c.f) + '</span></li>').join('');
$('probTitulo').textContent = D.problema.titulo; $('probTexto').textContent = D.problema.texto; $('probPregunta').textContent = D.problema.pregunta;
$('probGrid').innerHTML = D.problema.tarjetas.map(t => '<article class="card">' + foto(t.foto) + '<div class="body"><h3>' + esc(t.titulo) + '</h3><p>' + esc(t.texto) + '</p></div></article>').join('');
$('claseGrid').innerHTML = D.clases.map((c, i) => '<article class="card">' +
  (c.mapa ? '<div class="minimapa" id="mini' + i + '"></div>' : foto(c.foto, c.numero)) +
  '<div class="body"><p class="tag">' + esc(c.numero) + ' · ' + esc(c.enProyecto) + '</p><h3>' + esc(c.titulo) + '</h3>' +
  '<p class="q">' + esc(c.pregunta) + '</p><ul>' + c.puntos.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div></article>').join('');
$('avisoMapa').textContent = D.avisoMapa;
$('galGrid').innerHTML = D.galeria.map(f => foto(f, f.ilustrativa ? '' : 'San Pedro de Jujuy')).join('');
$('afTitulo').textContent = D.afiche.titulo; $('afTexto').textContent = D.afiche.texto;
$('afFoto').style.backgroundImage = 'url("' + D.fotoPortada.url + '")';
$('pie').innerHTML = D.pie.map((x, i) => '<p>' + (i ? esc(x) : '<b>' + esc(x) + '</b>') + '</p>').join('');

/* Créditos (sin repetir) */
const vistas = new Set(), todas = [D.fotoPortada, ...D.problema.tarjetas.map(t => t.foto), ...D.clases.map(c => c.foto), ...D.puntos.map(p => p.foto), ...D.galeria].filter(Boolean);
$('listaCreditos').innerHTML = todas.filter(f => f && f.autor && !vistas.has(f.url) && vistas.add(f.url)).map(f => {
  const nombre = decodeURIComponent((f.pagina || '').split('File:')[1] || f.url).replace(/_/g, ' ');
  return '<li>' + (f.pagina ? '<a href="' + esc(f.pagina) + '" target="_blank" rel="noopener">' + esc(nombre) + '</a>' : esc(nombre)) +
    ', de ' + esc(f.autor) + (f.licencia ? ' (' + esc(f.licencia) + ')' : '') + (f.ilustrativa ? ' · ilustrativa' : '') + '</li>';
}).join('');

$('listaFuentes').innerHTML = Object.values(FU).map(f => '<li><a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.titulo) + '</a>, ' + esc(f.medio) + '</li>').join('');

/* ---------------- Tablero del relevamiento ---------------- */
function barras(el, filas, max) {
  $(el).innerHTML = filas.map(f => '<div class="barra"><span>' + esc(f.n) + '</span><i style="width:' + Math.max(4, Math.round(f.v / max * 100)) + '%;background:' + esc(f.c) + '"></i><b>' + f.v + '</b></div>').join('');
}
const sim = D.puntos.filter(p => p.tipo === 'simulado');
const porCapa = D.capas.map(c => ({ n: c.nombre, c: c.color, v: sim.filter(p => p.capa === c.clave).length })).filter(x => x.v);
barras('barCapa', porCapa, Math.max(1, ...porCapa.map(x => x.v)));
const grav = [['Alta', '#c0341d'], ['Media', '#e0962b'], ['Baja', '#1e9653']].map(([g, c]) => ({ n: g, c, v: sim.filter(p => p.ficha && p.ficha.gravedad === g).length }));
barras('barGrav', grav, Math.max(1, ...grav.map(x => x.v)));
const tipos = [{ n: 'Focos simulados', c: '#e0962b', v: sim.length }, { n: 'Hechos documentados', c: '#7a3fb0', v: D.puntos.filter(p => p.tipo === 'documentado').length }];
barras('barTipo', tipos, Math.max(...tipos.map(x => x.v)));

/* ---------------- Mapa real ---------------- */
const hayLeaflet = typeof L !== 'undefined';
let elegido = D.puntos[0] ? D.puntos[0].id : null;
const visible = {}; D.capas.forEach(c => visible[c.clave] = true);
const marcas = {};
let mapa;

function capasBase() {
  return {
    'Mapa': L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© colaboradores de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }),
    'Calles': L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Mapa © Esri y colaboradores' }),
    'Satélite': L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Imagen © Esri, Maxar, Earthstar Geographics' })
  };
}
function dibujarCanal(m, etiqueta) {
  L.polyline(D.canal.coords, { color: '#9fdbe6', weight: 14, opacity: .55, lineCap: 'round' }).addTo(m);
  const linea = L.polyline(D.canal.coords, { color: '#0e7d93', weight: 5, opacity: .95, lineCap: 'round' }).addTo(m);
  if (etiqueta) linea.bindTooltip(D.canal.nombre, { permanent: true, direction: 'right', className: 'etq-canal', offset: [8, 0] });
  return linea;
}
function icono(p) {
  const c = (CAPA[p.capa] || {}).color || '#555';
  return L.divIcon({ className: '', html: '<div class="pin' + (p.id === elegido ? ' on' : '') + (p.tipo === 'documentado' && p.capa === 'doc' ? ' docpin' : '') + '" style="background:' + c + '"><b>' + esc(p.id) + '</b></div>', iconSize: [34, 34], iconAnchor: [17, 34] });
}
function iniciarMapa() {
  mapa = L.map('map', { scrollWheelZoom: false, zoomControl: true });
  const base = capasBase(); base['Mapa'].addTo(mapa);
  L.control.layers(base, null, { position: 'topright' }).addTo(mapa);
  L.control.scale({ imperial: false }).addTo(mapa);
  const linea = dibujarCanal(mapa, true);
  D.puntos.forEach(p => {
    marcas[p.id] = L.marker([p.lat, p.lng], { icon: icono(p), title: p.id + '. ' + p.titulo, keyboard: true })
      .on('click', () => elegir(p.id, false)).addTo(mapa);
  });
  const grupo = L.featureGroup([linea, ...Object.values(marcas)]);
  mapa.fitBounds(grupo.getBounds(), { padding: [30, 30] });
  mapa.on('focus', () => mapa.scrollWheelZoom.enable());
  mapa.on('blur', () => mapa.scrollWheelZoom.disable());
}
function refrescarMarcas() {
  D.puntos.forEach(p => {
    const m = marcas[p.id]; if (!m) return;
    m.setIcon(icono(p));
    if (visible[p.capa]) { if (!mapa.hasLayer(m)) m.addTo(mapa); } else if (mapa.hasLayer(m)) mapa.removeLayer(m);
  });
}
function dibujarPanel() {
  const p = D.puntos.find(x => x.id === elegido);
  if (!p) { $('panel').innerHTML = '<div class="body"><p>No hay puntos visibles. Activá alguna capa.</p></div>'; return; }
  const capa = CAPA[p.capa] || { nombre: '', color: '#555' };
  const gm = 'https://www.google.com/maps/search/?api=1&query=' + p.lat + ',' + p.lng;
  const cab = p.foto ? foto(p.foto, 'Punto ' + p.id) : '<div class="doc-head" style="background:linear-gradient(135deg,' + esc(capa.color) + ',#2a1640)">Punto ' + esc(p.id) + ' · ' + esc(capa.nombre) + '</div>';
  const tipo = p.tipo === 'documentado' ? '<span class="tipo doc">Hecho documentado</span>' : p.tipo === 'aporte' ? '<span class="tipo sim" style="background:#fdebd0;color:#8a4b00">Aporte de la comunidad' + (p.fecha ? ' · ' + esc(p.fecha) : '') + '</span>' : '<span class="tipo sim">Foco simulado</span>';
  const f = p.ficha;
  const ficha = f ? '<table class="ficha"><tr><th>Relevamiento</th><td>' + esc(f.fecha) + ' · ' + esc(f.equipo) + '</td></tr>' +
    '<tr><th>Gravedad</th><td class="grav-' + esc(f.gravedad) + '">' + esc(f.gravedad) + '</td></tr>' +
    '<tr><th>Residuos</th><td>' + esc(f.residuos) + '</td></tr><tr><th>Distancia al agua</th><td>' + esc(f.agua) + '</td></tr></table>' : '';
  const base = p.base ? '<p class="base">' + (p.tipo === 'documentado' ? 'Fuente: ' : 'Basado en: ') + enlace(p.base) + '</p>' : '';
  $('panel').innerHTML = cab +
    '<div class="body"><span class="cat" style="background:' + esc(capa.color) + '">' + esc(capa.nombre) + '</span> ' + tipo +
    '<h3>' + esc(p.titulo) + '</h3><p class="lugar">' + esc(p.lugar) + '</p>' +
    '<p>' + esc(p.cronica) + '</p>' + (p.testimonio ? '<blockquote>' + esc(p.testimonio) + '</blockquote>' : '') + ficha + base +
    (p.audio ? '<audio controls preload="none" style="width:100%" src="' + esc(p.audio) + '"></audio>' : '') +
    '<p class="coord">' + p.lat.toFixed(5) + ', ' + p.lng.toFixed(5) + '</p>' +
    '<div class="row"><a class="btn" href="' + gm + '" target="_blank" rel="noopener">Abrir en Google Maps</a>' +
    '<button class="btn borde-osc" id="sig">Siguiente punto</button></div></div>';
  $('sig').onclick = () => {
    const vis = D.puntos.filter(x => visible[x.capa]); const i = vis.findIndex(x => x.id === elegido);
    if (vis.length) elegir(vis[(i + 1) % vis.length].id, true);
  };
}
function elegir(id, volar) {
  elegido = id; dibujarPanel();
  if (mapa) { refrescarMarcas(); const p = D.puntos.find(x => x.id === id); if (volar && p) mapa.flyTo([p.lat, p.lng], 17, { duration: .8 }); }
}
$('chips').innerHTML = D.capas.map(c => '<button class="chip" aria-pressed="true" data-k="' + esc(c.clave) + '"><i style="background:' + esc(c.color) + '"></i>' + esc(c.nombre) + '</button>').join('');
$('chips').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  visible[b.dataset.k] = !visible[b.dataset.k]; b.setAttribute('aria-pressed', visible[b.dataset.k]);
  const act = D.puntos.find(x => x.id === elegido);
  if (!act || !visible[act.capa]) { const f = D.puntos.find(x => visible[x.capa]); elegido = f ? f.id : null; }
  if (mapa) refrescarMarcas(); dibujarPanel();
});
if (hayLeaflet) {
  iniciarMapa();
  // Mini mapa satelital en la tarjeta de la clase 3
  D.clases.forEach((c, i) => {
    if (!c.mapa) return;
    const mm = L.map('mini' + i, { attributionControl: false, zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false });
    capasBase()['Satélite'].addTo(mm);
    const l = dibujarCanal(mm, false);
    D.puntos.forEach(p => L.circleMarker([p.lat, p.lng], { radius: 6, color: '#fff', weight: 2, fillColor: (CAPA[p.capa] || {}).color, fillOpacity: 1 }).addTo(mm));
    mm.fitBounds(l.getBounds(), { padding: [12, 12] });
  });
} else {
  $('map').innerHTML = '<p style="padding:20px">No se pudo cargar el mapa. Revisá la conexión a internet.</p>';
}
dibujarPanel();

/* ---------------- Aportes de la comunidad (Google Apps Script) ---------------- */
let siguienteId = Math.max(...D.puntos.map(p => p.id)) + 1;
function agregarAportes(lista) {
  (lista || []).forEach(x => {
    if (!isFinite(x.lat) || !isFinite(x.lng)) return;
    const p = { id: siguienteId++, tipo: 'aporte', capa: 'aporte', lat: x.lat, lng: x.lng,
      lugar: x.lugar || 'Aporte de la comunidad', titulo: x.titulo || 'Aporte', cronica: x.descripcion || '',
      testimonio: '', fecha: x.fecha, base: null, audio: '',
      foto: x.foto ? { url: x.foto, autor: x.autor || 'Aporte de la comunidad' } : null };
    D.puntos.push(p);
    if (mapa) marcas[p.id] = L.marker([p.lat, p.lng], { icon: icono(p), title: p.id + '. ' + p.titulo }).on('click', () => elegir(p.id, false)).addTo(mapa);
  });
}
if (D.aportesURL) {
  $('aportar').hidden = false;
  fetch(D.aportesURL).then(r => r.json()).then(j => { if (j && j.ok) agregarAportes(j.aportes); }).catch(() => {});

  let ubic = null, marcaNueva = null, eligiendo = false, fotoData = '';
  const ponerUbic = (lat, lng, como) => {
    ubic = { lat: +lat.toFixed(6), lng: +lng.toFixed(6) };
    $('aUbic').textContent = 'Ubicación ' + como + ': ' + ubic.lat + ', ' + ubic.lng;
    if (mapa) {
      if (marcaNueva) marcaNueva.setLatLng([ubic.lat, ubic.lng]);
      else marcaNueva = L.marker([ubic.lat, ubic.lng], { draggable: true, icon: L.divIcon({ className: '', html: '<div class="pin" style="background:#d97706"><b>+</b></div>', iconSize: [34, 34], iconAnchor: [17, 34] }) })
        .on('dragend', e => { const ll = e.target.getLatLng(); ponerUbic(ll.lat, ll.lng, 'marcada en el mapa'); }).addTo(mapa);
    }
  };
  $('aGps').onclick = () => {
    if (!navigator.geolocation) { $('aUbic').textContent = 'Este dispositivo no permite usar la ubicación.'; return; }
    $('aUbic').textContent = 'Buscando ubicación…';
    navigator.geolocation.getCurrentPosition(pos => ponerUbic(pos.coords.latitude, pos.coords.longitude, 'del GPS'),
      () => { $('aUbic').textContent = 'No se pudo obtener la ubicación. Probá con “Marcar en el mapa”.'; }, { enableHighAccuracy: true, timeout: 15000 });
  };
  $('aMapa').onclick = () => {
    eligiendo = true; document.body.classList.add('eligiendo');
    $('aUbic').textContent = 'Tocá el lugar en el mapa.';
    document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  if (mapa) mapa.on('click', e => {
    if (!eligiendo) return;
    eligiendo = false; document.body.classList.remove('eligiendo');
    ponerUbic(e.latlng.lat, e.latlng.lng, 'marcada en el mapa');
    $('aportar').scrollIntoView({ behavior: 'smooth' });
  });
  $('aFoto').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const m = 1600, s = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas');
        c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        fotoData = c.toDataURL('image/jpeg', .8);
        $('aPrev').src = fotoData; $('aPrev').hidden = false; $('zonaTxt').hidden = true;
      };
      im.src = r.result;
    };
    r.readAsDataURL(f);
  };
  $('formAporte').onsubmit = async e => {
    e.preventDefault();
    const msg = $('aMsg');
    if (!$('aTitulo').value.trim()) { msg.textContent = 'Escribí un título.'; $('aTitulo').focus(); return; }
    if (!ubic) { msg.textContent = 'Elegí la ubicación con el GPS o en el mapa.'; return; }
    $('aEnviar').disabled = true; msg.textContent = 'Enviando…';
    try {
      const r = await fetch(D.aportesURL, { method: 'POST', body: JSON.stringify({
        foto: fotoData, capa: $('aCapa').value, titulo: $('aTitulo').value, descripcion: $('aDesc').value,
        lugar: $('aLugar').value, autor: $('aAutor').value, lat: ubic.lat, lng: ubic.lng, web: $('aWeb').value }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'Error');
      agregarAportes([{ lat: ubic.lat, lng: ubic.lng, titulo: $('aTitulo').value, descripcion: $('aDesc').value, lugar: $('aLugar').value,
        autor: $('aAutor').value, capa: $('aCapa').value, fecha: new Date().toLocaleDateString('es-AR'), foto: fotoData }]);
      const nuevo = D.puntos[D.puntos.length - 1];
      msg.textContent = '¡Gracias! Tu aporte ya está en el mapa.';
      elegir(nuevo.id, true); document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('formAporte').reset(); fotoData = ''; $('aPrev').hidden = true; $('zonaTxt').hidden = false;
      ubic = null; $('aUbic').textContent = 'Todavía no se eligió la ubicación.';
      if (marcaNueva) { mapa.removeLayer(marcaNueva); marcaNueva = null; }
    } catch (err) {
      msg.textContent = 'No se pudo enviar (' + err.message + '). Revisá la conexión e intentá de nuevo.';
    } finally { $('aEnviar').disabled = false; }
  };
}

/* ---------------- QR y afiche ---------------- */
const url = $('url'), qr = $('qr');
url.value = location.href.split('#')[0];
function hacerQR() {
  qr.innerHTML = '';
  try { new QRCode(qr, { text: url.value || location.href, width: 132, height: 132, correctLevel: QRCode.CorrectLevel.M }); }
  catch (e) { qr.textContent = 'QR no disponible'; }
}
$('mk').addEventListener('click', hacerQR);
$('cp').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(url.value); $('cpmsg').textContent = 'Enlace copiado.'; }
  catch (e) { $('cpmsg').textContent = 'No se pudo copiar: seleccioná el enlace y copialo a mano.'; }
});
$('pr').addEventListener('click', () => window.print());
hacerQR();
}
