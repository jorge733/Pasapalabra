// Genera los efectos de sonido originales del juego (public/audio/efectos/*.mp3).
// Se sintetizan aquí, muestra por muestra; la tele solo reproduce los archivos.
//
// Uso (solo para quien desarrolla; requiere ffmpeg instalado):
//   npm run efectos
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const SALIDA = path.join(__dirname, '..', 'public', 'audio', 'efectos');
const SR = 44100, TAU = Math.PI * 2;
const hz = (n) => 440 * Math.pow(2, (n - 69) / 12); // nota MIDI → frecuencia

// ruido con semilla fija: al regenerar salen siempre los mismos archivos
let semilla = 1;
function azar() { semilla = (semilla * 48271) % 2147483647; return semilla / 2147483647; }
const ruido = () => azar() * 2 - 1;

// Suma en la pista «b» un sonido que empieza en t (s) y dura «dur» (s): fn(segundos, avance de 0 a 1)
function poner(b, t, dur, fn) {
  const ini = Math.round(t * SR), n = Math.round(dur * SR);
  for (let i = 0; i < n && ini + i < b.length; i++) {
    const borde = Math.min(1, i / 60, (n - i) / 200); // sin chasquidos al empezar ni al terminar
    b[ini + i] += fn(i / SR, i / n) * borde;
  }
}
// --- instrumentos ---
// campana: parciales inarmónicos que se apagan a distinta velocidad
function campana(b, t, n, dur, vol) {
  const f = hz(n);
  poner(b, t, dur, (s) => vol * (Math.sin(TAU * f * s) * Math.exp(-4 * s / dur) + 0.35 * Math.sin(TAU * f * 2.76 * s) * Math.exp(-9 * s / dur) + 0.15 * Math.sin(TAU * f * 5.4 * s) * Math.exp(-16 * s / dur)));
}
// marimba: fundamental redonda con un golpe corto de madera
function marimba(b, t, n, dur, vol) {
  const f = hz(n);
  poner(b, t, dur, (s) => vol * (Math.sin(TAU * f * s) * Math.exp(-5 * s / dur) + 0.3 * Math.sin(TAU * f * 4 * s) * Math.exp(-40 * s)));
}
// bronce: diente de sierra suave (armónicos limitados) que se abre al atacar
function bronce(b, t, n, dur, vol) {
  const f = hz(n);
  poner(b, t, dur, (s, p) => {
    const brillo = 0.35 + 0.65 * Math.min(1, s / 0.05) * Math.exp(-1.5 * p);
    let x = 0;
    for (let k = 1; k <= 9 && f * k < 9000; k++) x += Math.sin(TAU * f * k * s + 0.02 * k * Math.sin(TAU * 5.5 * s)) / k * Math.pow(brillo, k - 1);
    return vol * x * Math.min(1, s / 0.02) * Math.min(1, (1 - p) * 4);
  });
}
// soplo: ruido por un filtro que se desplaza de f0 a f1 (Hz)
function soplo(b, t, dur, f0, f1, vol, q = 0.35) {
  let bajo = 0, banda = 0;
  poner(b, t, dur, (s, p) => {
    const g = 2 * Math.sin(Math.PI * (f0 * Math.pow(f1 / f0, p)) / SR);
    bajo += g * banda; banda += g * (ruido() - bajo - q * banda);
    return vol * banda * Math.sin(Math.PI * p);
  });
}
// deslizante: tono que se mueve de f0 a f1 (Hz) con armónicos impares si «aspero» > 0
function desliza(b, t, dur, f0, f1, vol, aspero = 0) {
  let fase = 0;
  poner(b, t, dur, (s, p) => {
    fase += TAU * f0 * Math.pow(f1 / f0, p) / SR;
    return vol * (Math.sin(fase) + aspero * (Math.sin(3 * fase) / 3 + Math.sin(5 * fase) / 5 + Math.sin(7 * fase) / 7)) * Math.pow(1 - p, 0.6);
  });
}
function golpe(b, t, vol) { desliza(b, t, 0.2, 190, 65, vol); }
function platillo(b, t, dur, vol) {
  let prev = 0;
  poner(b, t, dur, (s) => { const r = ruido(), x = r - prev; prev = r; return vol * x * Math.exp(-5 * s / dur); });
}
function aplausos(b, t, dur, vol) {
  for (let i = 0; i < dur * 150; i++) {
    const p = azar(), f = 900 + azar() * 1600, v = vol * (0.3 + azar() * 0.7) * Math.min(1, p * 7) * Math.min(1, (1 - p) * 2);
    soplo(b, t + p * dur, 0.02 + azar() * 0.015, f, f * 0.8, v, 0.9);
  }
}
function eco(b, retardo, cuanto) {
  const d = Math.round(retardo * SR);
  for (let i = d; i < b.length; i++) b[i] += b[i - d] * cuanto;
}

// nombre: [duración (s), volumen máximo (dB), cómo se construye]
const EFECTOS = {
  // respuesta correcta con premio: arpegio luminoso que sube
  ok: [1.5, -7, (b) => {
    [67, 72, 76, 79].forEach((n, i) => { marimba(b, i * 0.075, n, 0.5, 0.6); campana(b, i * 0.075, n + 12, 0.7, 0.2); });
    [72, 76, 84].forEach((n) => campana(b, 0.3, n, 1.1, 0.35));
    eco(b, 0.13, 0.22);
  }],
  // acierto en juegos rápidos (Rueda Final y pruebas por turnos): dos notas, para no cansar al repetirse
  acierto: [0.6, -9, (b) => { campana(b, 0, 76, 0.35, 0.5); campana(b, 0.08, 83, 0.5, 0.6); marimba(b, 0.08, 71, 0.3, 0.3); }],
  // respuesta incorrecta: dos bocinazos graves que caen
  fail: [0.75, -9, (b) => {
    desliza(b, 0, 0.22, 208, 196, 0.6, 0.8); desliza(b, 0, 0.22, 156, 147, 0.5, 0.8);
    desliza(b, 0.24, 0.48, 165, 131, 0.7, 0.8); desliza(b, 0.24, 0.48, 124, 98, 0.6, 0.8);
  }],
  // se acabó el tiempo: tres campanazos y un golpe
  tiempo: [1.5, -7, (b) => {
    [0, 0.16, 0.32].forEach((t) => { bronce(b, t, 57, 0.13, 0.4); bronce(b, t, 58, 0.13, 0.3); });
    bronce(b, 0.5, 50, 0.8, 0.5); bronce(b, 0.5, 51, 0.8, 0.3); golpe(b, 0.5, 0.8); campana(b, 0.5, 62, 0.9, 0.2);
  }],
  // «pasapalabra»: soplo y dos notas que bajan
  paso: [0.6, -10, (b) => { soplo(b, 0, 0.45, 2600, 500, 0.5); marimba(b, 0.05, 74, 0.28, 0.6); marimba(b, 0.17, 67, 0.38, 0.6); }],
  // pulsadores: cada equipo tiene el suyo
  buzzA: [0.6, -7, (b) => { golpe(b, 0, 0.6); [0, 0.09].forEach((t, i) => { bronce(b, t, 67 + i * 7, i ? 0.42 : 0.1, 0.5); bronce(b, t, 71 + i * 8, i ? 0.42 : 0.1, 0.3); }); }],
  buzzB: [0.6, -7, (b) => { golpe(b, 0, 0.6); [0, 0.11, 0.22].forEach((t, i) => { marimba(b, t, 64, i === 2 ? 0.35 : 0.14, 0.7); campana(b, t, 76, i === 2 ? 0.36 : 0.14, 0.5); }); }],
  // se destapa una pista o la respuesta
  reveal: [0.9, -11, (b) => { soplo(b, 0, 0.25, 500, 3500, 0.5); [79, 83, 86, 91].forEach((n, i) => campana(b, 0.12 + i * 0.04, n, 0.6, 0.3)); }],
  // empieza el turno de un equipo
  turno: [1.0, -9, (b) => { soplo(b, 0, 0.3, 400, 2200, 0.35); bronce(b, 0.18, 60, 0.14, 0.4); bronce(b, 0.34, 67, 0.5, 0.45); bronce(b, 0.34, 72, 0.5, 0.3); golpe(b, 0.34, 0.6); }],
  // ya se puede presionar «¡Lo sé!»
  listo: [0.45, -11, (b) => { marimba(b, 0, 72, 0.14, 0.6); marimba(b, 0.1, 84, 0.32, 0.8); }],
  // pregunta nueva
  nueva: [0.45, -14, (b) => { soplo(b, 0, 0.38, 700, 2800, 0.6); marimba(b, 0.16, 79, 0.25, 0.3); }],
  // un equipo dejó su respuesta en el celular
  enviado: [0.3, -13, (b) => { desliza(b, 0, 0.07, 420, 760, 0.6); marimba(b, 0.06, 79, 0.2, 0.5); }],
  // aparece una letra
  letra: [0.18, -13, (b) => { desliza(b, 0, 0.05, 900, 1300, 0.5); marimba(b, 0.01, 84, 0.16, 0.5); }],
  // últimos segundos: reloj de madera
  tic: [0.12, -11, (b) => { desliza(b, 0, 0.09, 1250, 1050, 0.8); poner(b, 0, 0.012, () => ruido() * 0.4); }],
  // entra un jugador a la sala
  join: [0.55, -11, (b) => { desliza(b, 0, 0.08, 350, 700, 0.5); marimba(b, 0.07, 76, 0.2, 0.6); marimba(b, 0.16, 81, 0.36, 0.7); }],
  // resumen de un equipo en la Rueda Final: acorde sereno
  resumen: [1.6, -11, (b) => { [60, 64, 67, 71].forEach((n, i) => { marimba(b, i * 0.05, n, 1.3, 0.4); campana(b, i * 0.05, n + 12, 1.3, 0.1); }); }],
  // el presentador deshace una acción: cinta que retrocede
  deshacer: [0.5, -13, (b) => { [79, 76, 72, 67].forEach((n, i) => marimba(b, i * 0.055, n, 0.16, 0.5)); soplo(b, 0, 0.4, 3000, 600, 0.3); }],
  // final con ganador: fanfarria, platillo y aplausos
  fin: [5.2, -5, (b) => {
    const q = 0.14;
    [[0, 67, 1], [1, 67, 1], [2, 67, 1], [3, 72, 3], [6, 67, 1], [7, 72, 1], [8, 76, 2]].forEach(([p, n, d]) => { bronce(b, p * q, n, d * q * 0.92, 0.4); bronce(b, p * q, n - 5, d * q * 0.92, 0.22); golpe(b, p * q, 0.35); });
    const t = 10 * q;
    [60, 67, 72, 76, 79].forEach((n) => bronce(b, t, n, 1.8, 0.26));
    golpe(b, t, 1); platillo(b, t, 1.8, 0.3);
    [84, 88, 91, 96].forEach((n, i) => campana(b, t + 0.1 + i * 0.09, n, 1.2, 0.16));
    aplausos(b, t, 3.7, 0.5);
  }],
  // final sin ganador en el modo solitario: cierre amable
  finSuave: [2.4, -8, (b) => { [[0, 72], [0.18, 76], [0.36, 74], [0.54, 79]].forEach(([t, n]) => marimba(b, t, n, 0.5, 0.5)); [60, 64, 67, 72].forEach((n) => { marimba(b, 0.8, n, 1.5, 0.4); campana(b, 0.8, n + 12, 1.4, 0.12); }); }],
};

function wav(b) {
  const x = Buffer.alloc(44 + b.length * 2);
  x.write('RIFF', 0); x.writeUInt32LE(36 + b.length * 2, 4); x.write('WAVEfmt ', 8);
  x.writeUInt32LE(16, 16); x.writeUInt16LE(1, 20); x.writeUInt16LE(1, 22); x.writeUInt32LE(SR, 24);
  x.writeUInt32LE(SR * 2, 28); x.writeUInt16LE(2, 32); x.writeUInt16LE(16, 34); x.write('data', 36); x.writeUInt32LE(b.length * 2, 40);
  b.forEach((v, i) => x.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 2));
  return x;
}

fs.mkdirSync(SALIDA, { recursive: true });
for (const [nombre, [dur, db, construir]] of Object.entries(EFECTOS)) {
  semilla = 20260101;
  const b = new Float32Array(Math.round(dur * SR));
  construir(b);
  const cola = Math.min(b.length, Math.round(0.03 * SR));
  for (let i = 0; i < cola; i++) b[b.length - 1 - i] *= i / cola;
  const pico = b.reduce((m, v) => Math.max(m, Math.abs(v)), 0), g = Math.pow(10, db / 20) / pico;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'wav', '-i', 'pipe:0', '-ac', '1', '-b:a', '128k', path.join(SALIDA, nombre + '.mp3')], { input: wav(b.map((v) => v * g)) });
  console.log('✔', nombre);
}
