// Página principal: íconos y la rueda de muestra (una persona, sin reloj ni servidor)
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
}
el('b1').onclick = () => {
  if (!quedan()) { estado.fill(''); n = 0; ver = false; pintar(); }
  else if (ver) { estado[n] = 'ok'; siguiente(); }
  else { ver = true; pintar(); }
};
el('b2').onclick = () => { if (ver) estado[n] = 'ko'; siguiente(); };
pintar();
el('demo').hidden = false;
