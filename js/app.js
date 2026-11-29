/* Lógica de la página. Para cambiar textos, fotos o puntos, editar js/datos.js. */
{
const D = window.PROYECTO;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CAPA = {}; D.capas.forEach(c => CAPA[c.clave] = c);

/* ---------- Dibujos que se muestran mientras no haya foto ---------- */
function dibujo(tipo) {
  const base = '<rect width="400" height="300" fill="#e3ece6"/><path d="M0 120 Q100 80 200 110 T400 100 V300 H0Z" fill="#cfe0d5"/>';
  const agua = '<path d="M-10 210 C100 190 160 240 260 222 S360 200 410 215 L410 250 C340 236 300 262 230 258 S80 222 -10 244Z" fill="#7cc6d4"/>';
  const k = {
    basura: agua + '<g><rect x="150" y="200" width="34" height="24" rx="4" fill="#5d5a52"/><rect x="190" y="208" width="26" height="18" rx="4" fill="#9a8f7a"/><circle cx="235" cy="220" r="10" fill="#d8d0bf"/><rect x="120" y="214" width="20" height="12" rx="3" fill="#f0543c" opacity=".8"/></g>',
    agua: agua + '<g fill="#6b8f6a" opacity=".7"><ellipse cx="180" cy="232" rx="40" ry="8"/><ellipse cx="270" cy="228" rx="30" ry="6"/></g><path d="M300 150 v60" stroke="#8a9a9e" stroke-width="10"/>',
    verde: agua + '<g fill="#2f9e5b"><circle cx="90" cy="150" r="34"/><circle cx="300" cy="140" r="40"/><circle cx="210" cy="160" r="26"/></g><g fill="#7b5a3c"><rect x="86" y="170" width="8" height="34"/><rect x="296" y="166" width="8" height="40"/></g>',
    riesgo: '<g transform="translate(150 70)"><path d="M50 0 L100 90 H0Z" fill="#f0543c"/><rect x="46" y="30" width="8" height="34" fill="#fff"/><circle cx="50" cy="76" r="5" fill="#fff"/></g>' + agua,
    campo: agua + '<g transform="translate(160 90)"><rect width="70" height="120" rx="12" fill="#10262c"/><rect x="7" y="12" width="56" height="88" rx="4" fill="#7cc6d4"/><path d="M35 40 c0-14 20-14 20 0 c0 10-10 20-10 20 s-10-10-10-20z" fill="#f0543c"/></g>',
    mapa: '<g transform="translate(80 50)"><path d="M0 20 L80 0 L160 20 L240 0 V180 L160 200 L80 180 L0 200Z" fill="#fff" stroke="#0c4a57" stroke-width="4"/><path d="M80 0 V180 M160 20 V200" stroke="#0c4a57" stroke-width="3" opacity=".5"/><path d="M10 140 C70 110 120 160 230 100" stroke="#2c78d4" stroke-width="10" fill="none"/><circle cx="70" cy="120" r="10" fill="#f0543c"/><circle cx="170" cy="130" r="10" fill="#2f9e5b"/></g>',
    qr: '<g transform="translate(130 40)"><rect width="140" height="200" rx="8" fill="#0c4a57"/><rect x="20" y="70" width="100" height="100" fill="#fff"/><g fill="#10262c"><rect x="30" y="80" width="26" height="26"/><rect x="84" y="80" width="26" height="26"/><rect x="30" y="134" width="26" height="26"/><rect x="70" y="120" width="12" height="12"/><rect x="92" y="140" width="16" height="16"/></g><rect x="20" y="22" width="100" height="10" rx="5" fill="#fff"/><rect x="20" y="40" width="70" height="8" rx="4" fill="#fff" opacity=".7"/></g>'
  }[tipo] || agua;
  return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + base + k + '</svg>';
}

/* ---------- Fotos: archivo de la carpeta fotos/ o, para probar, una foto cargada en este dispositivo ---------- */
const local = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
};
function espacioFoto(id, tipo, foto, rotulo) {
  const prueba = local.get('gv-foto-' + id);
  const src = prueba || foto;
  const img = src ? '<img src="' + esc(src) + '" alt="' + esc(rotulo || 'Foto del relevamiento') + '" data-tipo="' + esc(tipo) + '">' : dibujo(tipo);
  return '<figure class="slot" data-id="' + esc(id) + '">' + img +
    (rotulo ? '<figcaption>' + esc(rotulo) + '</figcaption>' : '') +
    '<label>Cargar foto<input type="file" accept="image/*" data-id="' + esc(id) + '"></label></figure>';
}
// Si la foto indicada todavía no está en la carpeta, se muestra el dibujo
document.addEventListener('error', e => {
  const t = e.target;
  if (t.tagName === 'IMG' && t.closest('.slot')) {
    const w = document.createElement('span'); w.innerHTML = dibujo(t.dataset.tipo); t.replaceWith(w.firstChild);
  }
}, true);
function achicarFoto(file, listo) {
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const m = 900, s = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      listo(c.toDataURL('image/jpeg', .78));
    };
    im.src = r.result;
  };
  r.readAsDataURL(file);
}
document.addEventListener('change', e => {
  const t = e.target;
  if (!t.matches('.slot input[type=file]') || !t.files[0]) return;
  const fig = t.closest('.slot');
  achicarFoto(t.files[0], url => {
    local.set('gv-foto-' + t.dataset.id, url);
    const viejo = fig.querySelector('svg,img'), im = document.createElement('img');
    im.src = url; im.alt = 'Foto del relevamiento'; viejo.replaceWith(im);
  });
});

/* ---------- Textos generales ---------- */
document.title = D.titulo;
$('marca').textContent = D.titulo; $('titulo').textContent = D.titulo; $('subtitulo').textContent = D.subtitulo;
$('etiquetas').innerHTML = D.etiquetas.map(x => '<span>' + esc(x) + '</span>').join('');
$('probTitulo').textContent = D.problema.titulo; $('probTexto').textContent = D.problema.texto; $('probPregunta').textContent = D.problema.pregunta;
$('avisoMapa').textContent = D.avisoMapa;
$('afTitulo').textContent = D.afiche.titulo; $('afTexto').textContent = D.afiche.texto;
$('pie').innerHTML = D.pie.map((x, i) => '<p>' + (i === 0 ? '<b>' + esc(x) + '</b>' : esc(x)) + '</p>').join('');

$('probGrid').innerHTML = D.problema.tarjetas.map(p =>
  '<div class="card">' + espacioFoto(p.id, p.dibujo, p.foto) + '<div class="body"><h3>' + esc(p.titulo) + '</h3></div></div>').join('');

$('claseGrid').innerHTML = D.clases.map(c =>
  '<article class="card">' + espacioFoto(c.id, c.dibujo, c.foto, c.numero) +
  '<div class="body"><p class="tag">' + esc(c.enProyecto) + '</p><h3>' + esc(c.titulo) + '</h3>' +
  '<p class="q" style="font-size:17px;margin-top:8px">' + esc(c.pregunta) + '</p>' +
  '<ul>' + c.puntos.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div></article>').join('');

$('galGrid').innerHTML = D.galeria.map(g => '<div class="card">' + espacioFoto(g.id, g.dibujo, g.foto, g.texto) + '</div>').join('');

/* ---------- Mapa ---------- */
const visible = {}; D.capas.forEach(c => visible[c.clave] = true);
let elegido = D.puntos.length ? D.puntos[0].id : null;
const mapa = $('map');
function curva(pts) {
  let d = 'M' + pts[0][0] + ' ' + pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2;
    d += ' C' + mx + ' ' + y0 + ' ' + mx + ' ' + y1 + ' ' + x1 + ' ' + y1;
  }
  return d;
}
function dibujarMapa() {
  let s = '<rect width="1000" height="700" fill="var(--land)"/>';
  for (let i = 0; i <= 1000; i += 80) s += '<path d="M' + i + ' 0 V700" stroke="var(--line)" stroke-width="2"/>';
  for (let j = 0; j <= 700; j += 70) s += '<path d="M0 ' + j + ' H1000" stroke="var(--line)" stroke-width="2"/>';
  const d = curva(D.recorrido);
  s += '<path d="' + d + '" stroke="#7cc6d4" stroke-width="34" fill="none" stroke-linecap="round"/>';
  s += '<path d="' + d + '" stroke="#2c9bb0" stroke-width="6" fill="none" stroke-dasharray="18 14" opacity=".7"/>';
  s += '<text class="lbl" x="40" y="130">' + esc(D.nombreCauce) + '</text><text class="lbl" x="760" y="80">' + esc(D.ciudad) + '</text>';
  s += '<g transform="translate(940 130)"><path d="M0 -26 L10 4 L0 -2 L-10 4Z" fill="var(--ink)"/><text class="lbl" x="-7" y="26">N</text></g>';
  D.puntos.forEach(p => {
    if (!visible[p.capa]) return;
    const col = (CAPA[p.capa] || {}).color || '#888';
    s += '<g class="pin' + (p.id === elegido ? ' on' : '') + '" tabindex="0" role="button" aria-label="' + esc(p.id + '. ' + p.titulo + ', ' + p.barrio) + '" data-id="' + esc(p.id) + '" transform="translate(' + (+p.x) + ' ' + (+p.y) + ')">' +
      '<circle class="o" r="22" fill="' + esc(col) + '"/><text text-anchor="middle" y="5">' + esc(p.id) + '</text></g>' +
      '<text class="lbl" text-anchor="middle" x="' + (+p.x) + '" y="' + (p.y - 38) + '">' + esc(String(p.barrio).replace('Barrio ', '')) + '</text>';
  });
  mapa.innerHTML = s;
}
function dibujarPanel() {
  const p = D.puntos.find(x => x.id === elegido);
  if (!p) { $('panel').innerHTML = '<div class="body"><p>No hay puntos visibles. Activá alguna capa.</p></div>'; return; }
  const capa = CAPA[p.capa] || { nombre: '', color: '#888', dibujo: 'agua' };
  const q = (p.lat && p.lng) ? (p.lat + ',' + p.lng) : (p.barrio + ', ' + D.ciudad);
  $('panel').innerHTML = espacioFoto('m' + p.id, capa.dibujo, p.foto, 'Punto ' + p.id) +
    '<div class="body"><span class="cat" style="background:' + esc(capa.color) + '">' + esc(capa.nombre) + '</span>' +
    '<h3>' + esc(p.titulo) + '</h3><p class="tag" style="margin-top:6px">' + esc(p.barrio) + '</p>' +
    '<p>' + esc(p.cronica) + '</p><blockquote>' + esc(p.testimonio) + '</blockquote>' +
    (p.audio ? '<audio controls preload="none" style="width:100%" src="' + esc(p.audio) + '"></audio>' : '') +
    '<div class="row"><a class="btn" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '" target="_blank" rel="noopener">Ver en Google Maps</a>' +
    (p.audio ? '' : '<label class="btn alt" style="cursor:pointer;position:relative">Cargar audio<input type="file" accept="audio/*" id="aud" style="position:absolute;opacity:0;width:1px"></label>') + '</div>' +
    '<audio id="player" controls style="width:100%;margin-top:12px;display:none"></audio>' +
    (p.audio ? '' : '<p class="note" id="audnote">Micro-podcast de 1 minuto con el testimonio.</p>') + '</div>';
}
function elegir(id) { elegido = id; dibujarMapa(); dibujarPanel(); }
mapa.addEventListener('click', e => { const g = e.target.closest('.pin'); if (g) elegir(+g.dataset.id); });
mapa.addEventListener('keydown', e => {
  const g = e.target.closest('.pin');
  if (g && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault(); elegir(+g.dataset.id);
    const n = mapa.querySelector('.pin[data-id="' + g.dataset.id + '"]'); if (n) n.focus();
  }
});
$('panel').addEventListener('change', e => {
  if (e.target.id !== 'aud' || !e.target.files[0]) return;
  const pl = $('player'); pl.src = URL.createObjectURL(e.target.files[0]); pl.style.display = 'block';
  $('audnote').textContent = 'Audio cargado: ' + e.target.files[0].name;
});
$('chips').innerHTML = D.capas.map(c => '<button class="chip" aria-pressed="true" data-k="' + esc(c.clave) + '"><i style="background:' + esc(c.color) + '"></i>' + esc(c.nombre) + '</button>').join('');
$('chips').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  visible[b.dataset.k] = !visible[b.dataset.k]; b.setAttribute('aria-pressed', visible[b.dataset.k]);
  const act = D.puntos.find(x => x.id === elegido);
  if (!act || !visible[act.capa]) { const f = D.puntos.find(x => visible[x.capa]); elegido = f ? f.id : null; }
  dibujarMapa(); dibujarPanel();
});
dibujarMapa(); dibujarPanel();

/* ---------- Código QR y afiche ---------- */
const url = $('url'), qr = $('qr');
url.value = local.get('gv-url') || location.href.split('#')[0];
function hacerQR() {
  qr.innerHTML = '';
  try { new QRCode(qr, { text: url.value || location.href, width: 152, height: 152, correctLevel: QRCode.CorrectLevel.M }); }
  catch (e) { qr.innerHTML = dibujo('qr'); }
  local.set('gv-url', url.value);
}
$('mk').addEventListener('click', hacerQR);
$('cp').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(url.value); $('cpmsg').textContent = 'Enlace copiado.'; }
  catch (e) { $('cpmsg').textContent = 'No se pudo copiar: seleccioná el enlace y copialo a mano.'; }
});
$('pr').addEventListener('click', () => { try { window.print(); } catch (e) { $('cpmsg').textContent = 'La impresión no está disponible en esta vista.'; } });
hacerQR();
}
