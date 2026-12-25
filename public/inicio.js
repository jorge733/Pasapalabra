// Página principal: íconos y la rueda de muestra (una persona, sin reloj ni servidor)
const animar = !matchMedia('(prefers-reduced-motion: reduce)').matches; // hay quien pide menos movimiento en su equipo
document.querySelectorAll('i').forEach((i) => { i.innerHTML = conIconos(i.textContent); });

const RUEDA = [
  ['A', 'Asado', 'Carne a la parrilla que reúne a toda la familia'],
  ['B', 'Bigote', 'Pelo que crece sobre el labio superior'],
  ['C', 'Cueca', 'Baile nacional de Chile'],
  ['D', 'Dominó', 'Juego de fichas rectangulares con puntos'],
  ['E', 'Empanada', 'Masa rellena; la más típica es de pino'],
  ['F', 'Fonda', 'Local donde se celebran las Fiestas Patrias'],
  ['G', 'Globo', 'Se infla para decorar los cumpleaños'],
  ['H', 'Helado', 'Postre frío que se come en barquillo'],
  ['I', 'Invierno', 'Estación más fría del año'],
  ['J', 'Jirafa', 'Animal con el cuello más largo'],
  ['L', 'Luna', 'Satélite natural de la Tierra'],
  ['M', 'Mote', 'Trigo cocido que acompaña al huesillo'],
  ['N', 'Navidad', 'Fiesta del 25 de diciembre'],
  ['Ñ', 'Piñata', 'Se rompe en los cumpleaños y caen dulces'],
  ['O', 'Once', 'Comida chilena de la tarde, con té y pan'],
  ['P', 'Palta', 'Fruta verde infaltable en el completo italiano'],
  ['Q', 'Queque', 'Bizcocho casero que se hornea en molde'],
  ['R', 'Regalo', 'Se entrega envuelto en papel'],
  ['S', 'Sopaipilla', 'Masa frita para los días de lluvia'],
  ['T', 'Torta', 'Lleva las velas del cumpleaños'],
  ['U', 'Uva', 'Se comen doce a medianoche en Año Nuevo'],
  ['V', 'Volantín', 'Se encumbra con hilo en septiembre'],
  ['X', 'Taxi', 'Auto con chofer que te lleva y te cobra'],
  ['Y', 'Yapa', 'Regalito extra que te da el vendedor'],
  ['Z', 'Zapato', 'Calzado que se ata con cordones'],
];
const el = (id) => document.getElementById(id);
const estado = RUEDA.map(() => ''); // '' pendiente, 'ok' o 'ko'
let n = 0, ver = false;

const letras = RUEDA.map(([l], i) => {
  const a = (i / RUEDA.length) * 2 * Math.PI - Math.PI / 2, b = document.createElement('span');
  b.textContent = l;
  b.style.setProperty('--i', i);
  b.style.left = 50 + 44.5 * Math.cos(a) + '%'; b.style.top = 50 + 44.5 * Math.sin(a) + '%';
  b.setAttribute('aria-hidden', 'true'); // con teclado o lector de pantalla se avanza con los botones
  b.onclick = () => { if (!estado[i]) { n = i; ver = false; pintar(); } };
  el('rueda').append(b);
  return b;
});
const quedan = () => estado.includes('');
function siguiente() {
  ver = false;
  if (quedan()) do n = (n + 1) % RUEDA.length; while (estado[n]);
  pintar();
}
function pintar() {
  const fin = !quedan(), [l, palabra, def] = RUEDA[n];
  letras.forEach((b, i) => { b.className = estado[i] || (i === n ? 'cur' : ''); });
  el('dTipo').textContent = fin ? '¡Rueda completa!' : l === 'Ñ' || l === 'X' ? 'Contiene la' : 'Empieza por';
  el('dGrande').textContent = fin ? estado.filter((e) => e === 'ok').length + ' de ' + RUEDA.length : ver ? palabra : l;
  el('dGrande').className = ver && !fin ? 'palabra' : fin ? 'total' : '';
  el('dTexto').textContent = fin ? 'Ahora, a jugar contra tu familia' : def;
  el('b1').textContent = fin ? 'Jugar otra vez' : ver ? 'La sabía' : 'Ver respuesta';
  el('b2').textContent = ver ? 'No la sabía' : 'Paso';
  el('b2').hidden = fin;
  if (animar) el('dGrande').animate([{ scale: .5, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.5)' });
  if (fin) confeti();
}
// las letras salen una a una alrededor de la rueda
function desplegar() {
  el('rueda').classList.add('entra');
  setTimeout(() => el('rueda').classList.remove('entra'), 1800);
}
function confeti() {
  if (!animar) return;
  const colores = ['#6231e6', '#ffffff', '#088549', '#d42a39', '#1d0f3a'];
  for (let i = 0; i < 48; i++) {
    const c = document.createElement('em'), a = Math.random() * 2 * Math.PI, d = 25 + Math.random() * 30;
    c.style.background = colores[i % colores.length];
    el('rueda').append(c);
    c.animate([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${d * Math.cos(a)}cqw,${d * Math.sin(a) - 12}cqw) rotate(${Math.random() * 500}deg)`, opacity: 1, offset: .5, easing: 'ease-in' },
      { transform: `translate(${d * 1.1 * Math.cos(a)}cqw,${d * Math.sin(a) + 25}cqw) rotate(${Math.random() * 900}deg)`, opacity: 0 },
    ], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => c.remove();
  }
}
el('b1').onclick = () => {
  if (!quedan()) { estado.fill(''); n = 0; ver = false; pintar(); desplegar(); }
  else if (ver) { estado[n] = 'ok'; siguiente(); }
  else { ver = true; pintar(); }
};
el('b2').onclick = () => { if (ver) estado[n] = 'ko'; siguiente(); };
pintar();
desplegar();
el('demo').hidden = false;

// Al bajar por la página, cada bloque aparece cuando entra en pantalla (una sola vez)
if (animar && 'IntersectionObserver' in window) {
  const ojo = new IntersectionObserver((vistos) => vistos.forEach((v) => {
    if (v.isIntersecting) { v.target.classList.add('visto'); ojo.unobserve(v.target); }
  }), { threshold: .15 });
  document.querySelectorAll('main h2, .intro, .vistas, .como li, .junta li, .lado li, .final, .cierre, .cierre .tarjeta').forEach((e) => {
    if (e.parentElement.matches('ul,ol')) e.style.setProperty('--i', e.parentElement.closest('.lado') ? 0 : [...e.parentElement.children].indexOf(e));
    e.classList.add('aparece');
    ojo.observe(e);
  });
}

// ---------- música de fondo (public/audio/sala.wav, música original del juego) ----------
// Los navegadores no dejan sonar nada hasta que la persona toca la página: parte con el primer toque o tecla.
// El botón la apaga o la enciende, y el navegador recuerda si se apagó. El archivo se descarga recién al sonar.
const VOLUMEN = 2.6; // la grabación es muy baja: con esto queda suave, con picos de unos −11 dB
const Audio2 = window.AudioContext || window.webkitAudioContext;
let ac = null, ganancia = null, cargando = null, suena = false;
let apagada = false;
try { apagada = localStorage.getItem('letramania-musica') === 'no'; } catch (e) {}

function pintarMusica() {
  el('musica').innerHTML = conIconos(suena ? '🔊' : '🔇');
  el('musica').setAttribute('aria-label', suena ? 'Silenciar la música' : 'Activar la música');
  el('musica').title = suena ? 'Silenciar la música' : 'Activar la música';
}
function volumen(v, seg) {
  const t = ac.currentTime;
  ganancia.gain.cancelScheduledValues(t);
  ganancia.gain.setValueAtTime(ganancia.gain.value, t);
  ganancia.gain.linearRampToValueAtTime(v, t + seg);
}
function encender() {
  suena = true; pintarMusica();
  if (!ac) { ac = new Audio2(); ganancia = ac.createGain(); ganancia.gain.value = 0; ganancia.connect(ac.destination); }
  ac.resume(); // dentro del toque: así lo exige iOS
  cargando = cargando || fetch('/audio/sala.wav')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then((b) => new Promise((ok, mal) => ac.decodeAudioData(b, ok, mal)))
    .then((buf) => { const f = ac.createBufferSource(); f.buffer = buf; f.loop = true; f.connect(ganancia); f.start(); });
  cargando.then(() => { if (suena) volumen(VOLUMEN, 2.5); }) // entra de a poco
    .catch(() => { cargando = null; suena = false; pintarMusica(); });
}
function apagar() { suena = false; pintarMusica(); volumen(0, .4); }

if (Audio2) {
  const primerToque = (e) => {
    if ((e.target.closest && e.target.closest('a, #musica')) || ['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'Escape'].includes(e.key)) return;
    dejarDeEsperar();
    if (!suena) encender();
  };
  const dejarDeEsperar = () => { removeEventListener('click', primerToque); removeEventListener('keydown', primerToque); };
  if (!apagada) { addEventListener('click', primerToque); addEventListener('keydown', primerToque); }
  el('musica').onclick = () => {
    dejarDeEsperar();
    if (suena) apagar(); else encender();
    try { localStorage.setItem('letramania-musica', suena ? 'si' : 'no'); } catch (e) {}
  };
  // al cambiar de pestaña o bloquear el celular se detiene, y al volver sigue
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : suena && ac.resume(); });
  pintarMusica();
  el('musica').hidden = false;
}
