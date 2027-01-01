// Letramanía — juego de fiesta: la tele muestra la partida, los celulares son los controles.
const express = require('express');
const http = require('http');
const os = require('os');
const dgram = require('dgram');
const path = require('path');
const { Server } = require('socket.io');
const QR = require('qrcode');
const C = require('./contenido');

const PORT = Number(process.env.PORT) || 3000;
const CONFIG = {
  tiempoBaseRueda: 100,    // segundos base de cada equipo en la rueda final
  preguntasRapidas: 6,     // Respuesta rápida: nº de preguntas
  segPregunta: 25,         //   segundos por pregunta (se detiene mientras un equipo responde)
  verdaderoFalso: 6,       // Verdadero o falso: nº de afirmaciones
  segVF: 15,               //   segundos para responder (incluye la lectura)
  palabrasOcultas: 4,      // Palabra oculta: nº de palabras
  revelarCadaMs: 2200,     //   cada cuánto aparece una letra
  porPrueba: 4,            // Letras revueltas, Siglas, ¿Quién soy?, Adivinanzas, Completa el refrán, El Quitaletras y Pistas que despistan: nº de rondas de cada una
  deletrea: 9,             // Deletrea la palabra: palabras por equipo (5 normal y 4 al revés)
  tutiFruti: 1,            // Bachillerato (Tuti Fruti): nº de letras que juega cada equipo (una por equipo, cada uno con la suya)
  categoriasTuti: 4,       //   categorías por letra (como en el programa)
  segTuti: 90,             //   segundos para llenar las categorías (como en el programa)
    segRevisionTuti: 90,     //   segundos para que el presentador revise las respuestas
  palabrasVerticales: 2,   // La palabra vertical: nº de tableros (cada uno tiene 4 a 6 filas)
  segPulsadorCorto: 20,    // La palabra vertical: segundos antes de dar la ronda por perdida
  // Pruebas por turnos (Letra a letra, Palabras cruzadas, La Memoria, Una de cuatro): cada equipo juega solo contra el reloj
  segTurno: { letraaletra: 90, cruzadas: 75, memoria: 75, deletrea: 120, unade4: 45, mimica: 60 }, //   segundos de cada equipo (los del programa)
  turnosMimica: 2,         // Mímica: turnos de cada equipo (alternados y, si se puede, con actores distintos)
  palabrasMimica: 14,      //   palabras preparadas para cada equipo
  segElegir: 12,           //   segundos para elegir entre los dos temas
  segPalabraNueva: 3,      //   La Memoria: segundos que se ve cada palabra nueva antes de taparse (el reloj del equipo no corre)
  pistasCadaMs: 8000,      // Pistas que despistan: cada cuánto sale una pista nueva (son 5; el acierto vale 5, 4, 3, 2 o 1 s)
  canciones: 4,            // La pista musical: nº de canciones (las pone el presentador)
  musicalCadaMs: 12000,    //   cada cuánto sale una pista escrita mientras suena la canción (son 3; el acierto vale 5, 3 o 2 s)
  todosContraTodos: 15,    // Todos contra todos: nº de canciones (como en el programa; una es de película o serie)
  segTodos: 20,            //   segundos para presionar desde que suena la canción; si nadie presiona, se pierde
  queFueAntes: 5,          // ¿Qué fue antes?: nº de preguntas
  cifras: 4,               // Adivina la cifra: nº de preguntas
  segCifra: 25,            //   segundos para escribir el número
  segPulsador: 30,         //   segundos antes de dar la ronda por perdida si nadie presiona
  quienSoyCadaMs: 10000,   // ¿Quién soy?: cada cuánto sale una pista nueva
  segRebote: 5,            // si un equipo falla, el otro tiene al menos estos segundos para presionar «¡Lo sé!»
  segPensar: 3,            // segundos al empezar cada pregunta en que el botón «¡Lo sé!» está bloqueado (para pensar)
};
// Modo Kids (7 a 12 años): más tiempo para leer, pensar y escribir.
const CONFIG_KIDS = {
  ...CONFIG,
  tiempoBaseRueda: 130,
  segPregunta: 30,
  segVF: 20,
  revelarCadaMs: 2800,
  segCifra: 35,
  segPulsador: 40,
  segPulsadorCorto: 28,
  segPalabraNueva: 4,
  segTurno: { letraaletra: 120, cruzadas: 100, memoria: 100, deletrea: 150, unade4: 60, mimica: 75 },
  pistasCadaMs: 10000,
  musicalCadaMs: 15000,
  segTodos: 30,
  segTuti: 120,
  quienSoyCadaMs: 13000,
  segRebote: 7,
};
const cfg = () => (G && G.dificultad === 'kids' ? CONFIG_KIDS : CONFIG);

// --- Dirección IP de la red local ---
// Se ignoran adaptadores virtuales (VirtualBox, VMware, WSL, Hyper-V, VPN…) porque los celulares no pueden llegar a ellos.
const VIRTUAL = /virtualbox|vmware|vethernet|hyper-v|wsl|docker|loopback|tailscale|zerotier|vpn|bluetooth|host-only/i;
function candidatas() {
  const out = [];
  for (const [nombre, list] of Object.entries(os.networkInterfaces()))
    for (const i of list || []) if (i.family === 'IPv4' && !i.internal) out.push({ nombre, ip: i.address });
  return out;
}
const esVirtual = (c) => VIRTUAL.test(c.nombre) || c.ip.startsWith('192.168.56.') || c.ip.startsWith('169.254.');
// Pregunta al sistema qué IP usaría para salir a internet (no envía ningún paquete).
function ipDeRuta() {
  return new Promise((res) => {
    const s = dgram.createSocket('udp4');
    const fin = (ip) => { try { s.close(); } catch (e) {} res(ip); };
    s.on('error', () => fin(null));
    try { s.connect(53, '8.8.8.8', () => { try { fin(s.address().address); } catch (e) { fin(null); } }); } catch (e) { fin(null); }
    setTimeout(() => fin(null), 1500);
  });
}
async function elegirIP() {
  if (process.env.HOST_IP) return process.env.HOST_IP;
  const todas = candidatas();
  const ruta = await ipDeRuta();
  const deRuta = todas.find((c) => c.ip === ruta);
  if (deRuta && !esVirtual(deRuta)) return deRuta.ip;
  const reales = todas.filter((c) => !esVirtual(c));
  const preferida = reales.find((c) => /wi-?fi|wlan|wireless|inal|ethernet|^eth|^en\d/i.test(c.nombre));
  return (preferida || reales[0] || todas[0] || { ip: 'localhost' }).ip;
}
let IP = 'localhost';
let BASE = `http://${IP}:${PORT}`;
// En internet (Render u otro servicio) se usa la dirección pública para el QR y los enlaces.
const URL_PUBLICA = (process.env.PUBLIC_URL || process.env.RENDER_EXTERNAL_URL || '').replace(/\/+$/, '');
// Clave del panel del presentador (recomendada en internet). Si no se define, el panel queda abierto (uso en casa).
const CLAVE = String(process.env.CLAVE_PRESENTADOR || '').trim();

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const pub = (f) => path.join(__dirname, 'public', f);
// Las páginas llevan etiquetas Open Graph (vista previa al compartir el enlace en WhatsApp, redes, etc.),
// que exigen direcciones absolutas: se reemplaza __BASE__ por la dirección pública o la del propio pedido.
const paginas = {};
// Versión del juego: cambia cuando se publica código nuevo. Las páginas abiertas la comparan y se recargan solas,
// porque al reconectarse a un servidor actualizado seguirían usando el código viejo (y no mostrarían las pruebas nuevas).
const VERSION = require('crypto').createHash('sha1')
  .update(['server.js', 'contenido.js', 'contenido-pasapalabra.js', 'public/tv.html', 'public/play.html', 'public/host.html', 'public/style.css']
    .map((f) => { try { return require('fs').readFileSync(path.join(__dirname, f), 'utf8'); } catch (e) { return ''; } }).join('\n'))
  .digest('hex').slice(0, 12);
const pagina = (f) => (req, res) => {
  const html = (paginas[f] ??= fs.readFileSync(pub(f), 'utf8'));
  const base = URL_PUBLICA || `${req.protocol}://${req.get('host')}`;
  res.type('html').set('Cache-Control', 'no-cache').send(html.replaceAll('__BASE__', base));
};
app.get('/', pagina('index.html'));
app.get('/favicon.ico', (_, res) => res.type('image/png').sendFile(pub('favicon-32.png'))); // navegadores que piden /favicon.ico
app.get('/tv', pagina('tv.html'));
app.get('/play', pagina('play.html'));
app.get('/host', pagina('host.html'));
app.get(/^\/(index|tv|play|host)\.html$/, (req, res) => res.redirect(301, req.params[0] === 'index' ? '/' : '/' + req.params[0]));
app.get('/info', (_, res) => res.json({ base: BASE, play: BASE + '/play' }));
app.get('/qr.svg', async (req, res) => {
  const sala = limpiarCodigo(req.query.sala);
  res.type('image/svg+xml').send(await QR.toString(BASE + '/play' + (sala ? '?sala=' + sala : ''), { type: 'svg', margin: 1 }));
});
app.use('/vendor', express.static(path.join(__dirname, 'node_modules', 'idiomorph', 'dist')));
app.use(express.static(path.join(__dirname, 'public')));

// ---------- utilidades ----------
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function norm(s) {
  return String(s || '').toLowerCase().trim()
    .replace(/^(el|la|los|las|un|una)\s+/, '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')   // quita tildes (también ñ→n, ü→u)
    .replace(/[^a-z0-9]/g, '');
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// Acepta la respuesta exacta (sin tildes/mayúsculas) o con alguna errata si es larga.
function coincide(dada, respuestas) {
  const x = norm(dada);
  if (!x) return false;
  return respuestas.some((r) => {
    const y = norm(r);
    if (x === y) return true;
    const margen = y.length >= 14 ? Math.floor(y.length / 5) : y.length >= 6 ? 1 : 0; // frases (refranes): más margen
    return lev(x, y) <= margen;
  });
}
// Desordena una palabra asegurando que no quede igual
function revolver(palabra) {
  const letras = [...palabra.toUpperCase().replace(/\s/g, '')];
  for (let k = 0; k < 20; k++) { const r = shuffle(letras).join(''); if (r !== letras.join('')) return r; }
  return letras.reverse().join('');
}

// ---------- catálogo de pruebas ----------
// Cada prueba: título, reglas (las explica el presentador) y de dónde sale su contenido.
const PRUEBAS = {
  quiz: {
    titulo: 'Respuesta rápida',
    presentador: 'Escuchen la pregunta. El primer equipo en presionar responde en voz alta. Acertar suma 8 segundos; si fallan, puede responder el otro equipo.',
    presentadorSolo: 'Escucha la pregunta, presiona «¡Lo sé!» y responde en voz alta. Acertar suma 8 segundos; si fallas, se pierde la pregunta.',
  },
  vf: {
    titulo: 'Verdadero o falso',
    presentador: 'Escuchen la afirmación y presionen Verdadero o Falso en el celular. Cada acierto suma 3 segundos.',
  },
  anagrama: {
    titulo: 'Letras revueltas',
    presentador: 'Ordenen las letras de la tele para formar la palabra. Presionen «¡Lo sé!» y díganla en voz alta. Acertar suma 8 segundos.',
  },
  oculta: {
    titulo: 'Palabra oculta',
    presentador: 'Las letras van apareciendo y el presentador da la pista. Presionen «¡Lo sé!» y digan la palabra en voz alta. Cuanto antes, más segundos.',
  },
  quiensoy: {
    titulo: '¿Quién soy?',
    presentador: 'El presentador lee pistas cada vez más fáciles. Acertar con 1 pista suma 12 segundos; con 2, 8; con 3, 5.',
  },
  refran: {
    titulo: 'Completa el refrán',
    presentador: 'El presentador dice el comienzo del refrán. Presionen «¡Lo sé!» y digan cómo termina. Acertar suma 8 segundos.',
  },
  antes: {
    titulo: '¿Qué fue antes?',
    presentador: 'Escuchen los dos hechos y elijan en el celular cuál ocurrió primero. Cada acierto suma 3 segundos.',
  },
  cifra: {
    titulo: 'Adivina la cifra',
    presentador: 'Escuchen la pregunta y escriban un número en el celular. El equipo que más se acerque gana 8 segundos; si lo aciertan exacto, 12.',
    presentadorSolo: 'Escucha la pregunta y escribe un número en el celular. Exacto: 12 segundos; a menos de un 10 %: 8; a menos de un 25 %: 5.',
  },
  adivinanza: {
    titulo: 'Adivinanzas',
    presentador: 'El presentador lee la adivinanza. Presionen «¡Lo sé!» y digan la respuesta en voz alta. Acertar suma 8 segundos.',
  },
  siglas: {
    titulo: 'Siglas',
    presentador: '¿Qué significan estas siglas? Presionen «¡Lo sé!» y digan el significado completo en voz alta. Acertar suma 8 segundos.',
  },
  mimica: {
    titulo: 'Mímica',
    presentador: 'Juega un equipo a la vez contra el reloj. Una persona actúa sin hablar la palabra secreta que ve en su celular, y su equipo grita respuestas hasta adivinarla. Si es muy difícil, puede pasar. Cada equipo tiene 2 turnos y cada acierto suma 3 segundos.',
  },
  // --- Pruebas del Pasapalabra chileno (Chilevisión). Reglas según el programa, adaptadas a dos equipos y celulares ---
  letraaletra: {
    titulo: 'Letra a letra',
    pasapalabra: true,
    presentador: 'Juega un equipo a la vez contra el reloj. Todas las palabras contienen las dos letras de la tele. El presentador da una pista por palabra: respondan en voz alta o digan «Pasapalabra». Cada acierto suma 1 segundo.',
    presentadorSolo: 'Juegas contra el reloj. Todas las palabras contienen las dos letras de la tele. El presentador da una pista por palabra: responde en voz alta o di «Pasapalabra». Cada acierto suma 1 segundo.',
  },
  pistas: {
    titulo: 'Pistas que despistan',
    pasapalabra: true,
    presentador: 'El presentador lee hasta cinco pistas sobre un personaje o cosa secreta, de la más difícil a la más fácil. Presionen «¡Lo sé!» y digan qué es. Con la 1.ª pista se ganan 5 s, y 1 s menos por cada pista más.',
  },
  musical: {
    titulo: 'La pista musical',
    pasapalabra: true,
    presentador: 'En cada canción se enfrenta una pareja: un jugador de cada equipo (van rotando). Solo ellos pueden presionar «¡Lo sé!» y decir el nombre de la canción. Si nadie la adivina, van saliendo pistas. Solo con la música y la 1.ª pista se ganan 5 s; con la 2.ª, 3 s; con la 3.ª, 2 s.',
    presentadorSolo: 'El presentador pone una canción. Presiona «¡Lo sé!» y di su nombre en voz alta. Si no la adivinas, van saliendo pistas. Solo con la música y la 1.ª pista se ganan 5 s; con la 2.ª, 3 s; con la 3.ª, 2 s.',
  },
  todos: {
    titulo: 'Todos contra todos',
    pasapalabra: true,
    presentador: '¡Todos contra todos! El presentador pone 15 canciones y cualquier jugador de los dos equipos puede presionar «¡Lo sé!» y decir quién la canta (en una, de qué película o serie es). ¡Hay una sola oportunidad por canción: si fallan, se pierde! Cada acierto suma 2 segundos.',
  },
  cruzadas: {
    titulo: 'Palabras cruzadas',
    pasapalabra: true,
    presentador: 'Juega un equipo a la vez: elijan uno de dos temas. Las palabras están partidas en dos columnas: con la pista del presentador, junten las mitades y digan la palabra. Cada acierto suma 2 segundos.',
    presentadorSolo: 'Elige uno de dos temas. Las palabras están partidas en dos columnas: con la pista del presentador, junta las mitades y di la palabra. Cada acierto suma 2 segundos.',
  },
  memoria: {
    titulo: 'La Memoria',
    pasapalabra: true,
    presentador: 'Juega un equipo a la vez: elijan uno de dos temas. Las 9 palabras aparecen de a una y se tapan: cada vez que sale una nueva, hay que repetir toda la serie desde la primera, de abajo hacia arriba. Si fallan o pasan, se repite la serie desde el inicio. Cada serie completa suma 1 segundo.',
    presentadorSolo: 'Elige uno de dos temas. Las 9 palabras aparecen de a una y se tapan: cada vez que sale una nueva, hay que repetir toda la serie desde la primera, de abajo hacia arriba. Si fallas o pasas, se repite la serie desde el inicio. Cada serie completa suma 1 segundo.',
  },
  deletrea: {
    titulo: 'Deletrea la palabra',
    pasapalabra: true,
    presentador: 'Juega un equipo a la vez contra el reloj: el presentador dice cada palabra en voz alta y hay que deletrearla letra por letra: cada letra correcta aparece en la tele. Son 9 palabras: 5 normal y 4 al revés. Con un error, se deletrea desde el inicio. Normal: 1 s; al revés: 2 s.',
    presentadorSolo: 'Juegas contra el reloj: el presentador dice cada palabra en voz alta y tú la deletreas letra por letra: cada letra correcta aparece en la tele. Son 9 palabras: 5 normal y 4 al revés. Con un error, se deletrea desde el inicio. Normal: 1 s; al revés: 2 s.',
  },
  tutifruti: {
    titulo: 'Bachillerato',
    pasapalabra: true,
    presentador: 'El Tuti Fruti: juega un equipo a la vez. Sale una letra y cuatro categorías: un integrante escribe en su celular y los demás le dictan. Llenen todas y griten «¡Basta!» antes de que se acabe el tiempo. El presentador revisa y después juega el otro equipo, con otra letra. Cada respuesta válida suma 2 segundos.',
    presentadorSolo: 'El Tuti Fruti: sale una letra y cuatro categorías. Llénalas todas en el celular y grita «¡Basta!» antes de que se acabe el tiempo. El presentador revisa. Cada respuesta válida suma 2 segundos.',
  },
  unade4: {
    titulo: 'Una de cuatro',
    pasapalabra: true,
    presentador: 'Juega un equipo a la vez contra el reloj: el presentador hace una pregunta con cuatro alternativas y respondan en voz alta. Acierten o fallen, sale otra. Cada acierto suma 1 segundo.',
    presentadorSolo: 'Juegas contra el reloj: el presentador hace una pregunta con cuatro alternativas y respondes en voz alta. Aciertes o falles, sale otra. Cada acierto suma 1 segundo.',
  },
  vertical: {
    titulo: 'La palabra vertical',
    pasapalabra: true,
    presentador: 'El presentador da el concepto y una pista por fila. Las iniciales forman la palabra vertical. Presionen «¡Lo sé!» y digan la palabra de la fila. Cada fila suma 5 segundos.',
  },
  quitaletras: {
    titulo: 'El Quitaletras',
    pasapalabra: true,
    presentador: 'Las letras están revueltas y sobra una. Presionen «¡Lo sé!» y digan la palabra y qué letra sobra. Acertar suma 8 segundos.',
  },
  rueda: {
    titulo: 'La Rueda Final',
    presentador: 'El presentador lee una definición por cada letra. Respondan en voz alta o digan «Paso». Si fallas o pasas, le toca al otro equipo. ¡Gana quien más acierte!',
    presentadorSolo: 'El presentador lee una definición por cada letra. Responde en voz alta o di «Paso»: las pasadas vuelven al final. ¡Completa la rueda sin fallos antes de que se acabe el tiempo!',
  },
};
const CLASICAS = ['quiz', 'vf', 'antes', 'anagrama', 'siglas', 'oculta', 'cifra', 'quiensoy', 'adivinanza', 'refran'];
// Pruebas del Pasapalabra chileno: primero las de la temporada 2026, luego otras de temporadas anteriores
const CHILENAS = ['letraaletra', 'pistas', 'musical', 'todos', 'memoria', 'cruzadas', 'deletrea', 'tutifruti', 'unade4', 'vertical', 'quitaletras'];
const FIESTA = ['mimica']; // pruebas de fiesta: vienen desactivadas
const SIN_SOLO = ['mimica']; // necesitan un equipo: no se juegan en el modo solitario
const ORDEN = [...CLASICAS, ...FIESTA, ...CHILENAS]; // orden en que se juegan; la rueda va siempre al final
const PULSADOR = ['anagrama', 'quiensoy', 'refran', 'adivinanza', 'siglas', 'quitaletras', 'vertical', 'pistas', 'musical', 'todos']; // pruebas de «presiona y responde»
const RAPIDA = ['quiz']; // pruebas con cuatro alternativas en que responden los dos equipos
const PREMIO = { quiensoy: [12, 8, 5], pistas: [5, 4, 3, 2, 1], musical: [5, 3, 2], todos: 2, vertical: 5 }; // segundos por acierto en las pruebas de pulsador (8 si no se indica)
const PULSADOR_CORTO = ['vertical'];
const CON_PISTAS = ['quiensoy', 'pistas', 'musical']; // pruebas de pulsador en que van saliendo pistas
const MUSICALES = ['musical', 'todos']; // pruebas en que el presentador pone las canciones
const TURNOS = ['letraaletra', 'cruzadas', 'memoria', 'deletrea', 'unade4', 'mimica']; // pruebas en que cada equipo juega solo contra el reloj
const ELIGE_TEMA = ['cruzadas', 'memoria']; // pruebas por turnos en que el equipo elige entre dos temas
const ELECCION = ['vf', 'antes']; // pruebas en que ambos equipos eligen una opción en el celular

// ---------- estado ----------
// Cada sala tiene su propia partida (G) y sus jugadores. Las funciones del juego usan G y players:
// antes de atender un evento o un tic del reloj se cargan los de la sala que corresponde (ver enSala).
let players = {}; // socket.id -> { name, team } (de la sala actual)
const { COLORES, chocan } = require('./public/colores.js');
const nombreColor = (color) => 'Equipo ' + COLORES[color].nombre; // nombre de un equipo mientras nadie le ponga otro
let G;
let SALA = null; // sala actual
const marcadorVacio = () => ({ A: 0, B: 0, empates: 0 });
// revancha = true: mismos equipos (con sus nombres y colores) y sigue el marcador; si no, todo parte de cero
function nuevaPartida(revancha = false) {
  const equipo = (t, color) => (revancha ? { ...G.teams[t], bonus: 0 } : { name: nombreColor(color), color, bonus: 0 });
  G = {
    phase: 'lobby', paused: false, rem: 0,
    teams: { A: equipo('A', 'violeta'), B: equipo('B', 'ambar') },
    marcador: revancha ? G.marcador : marcadorVacio(), // partidas ganadas por cada equipo entre revanchas
    r: null,
    tema: G ? G.tema : 'mixto',
    dificultad: G ? G.dificultad : 'dificil', // 'kids', 'normal' o 'dificil'
    jugadores: {}, // aciertos y rapidez de cada jugador en las pruebas con «¡Lo sé!» (para el resumen del final)
    reacciones: G ? G.reacciones : true,     // emojis que los jugadores mandan a la tele desde el celular
    musicaFondo: G ? G.musicaFondo : true,   // música de fondo en la sala de espera y en la rueda
    solo: G ? G.solo : false,                 // modo solitario: juega una sola persona (o equipo) con el presentador
    rondas: G ? G.rondas : [...CLASICAS], // pruebas elegidas por el presentador (las del Pasapalabra chileno se activan en el panel)
    secuencia: [], paso: -1, introDe: null,
    historial: [], enCurso: null, // segundos ganados por cada equipo en cada prueba (tabla de «tiempo acumulado»)
  };
}
// Equipos que juegan: en el modo solitario, solo el A
const EQUIPOS = () => (G.solo ? ['A'] : ['A', 'B']);
// Al empezar cada pregunta, el equipo que no juega queda bloqueado (así un fallo del jugador cierra la pregunta)
const bloqueoInicial = () => ({ A: false, B: !!G.solo });
// ¿Ya respondieron todos los que juegan?
const respondieronTodos = (resp) => EQUIPOS().every((t) => resp[t] !== null);
// Modo solitario: todos los jugadores pasan al equipo A, que toma el nombre del jugador
function nombreSolo() {
  if (!G.solo) return;
  const p = Object.values(players)[0];
  if (p && (G.teams.A.name === nombreColor(G.teams.A.color) || G.teams.A.auto)) { G.teams.A.name = p.name; G.teams.A.auto = true; }
}
function cambiarSolo(on) {
  G.solo = !!on;
  if (G.solo) {
    for (const [id, p] of Object.entries(players)) { if (p.team !== 'A') { p.team = 'A'; io.to(id).emit('me', p); } }
    nombreSolo();
  } else if (G.teams.A.auto) { G.teams.A.name = nombreColor(G.teams.A.color); G.teams.A.auto = false; }
}
// Color de un equipo: no puede ser el del rival ni uno muy parecido. Si el equipo no tiene nombre propio, lo toma del color
function cambiarColor(t, color) {
  const E = G.teams[t], rival = t === 'A' ? 'B' : 'A';
  if (!E || !Object.hasOwn(COLORES, color)) return;
  if (chocan(color, G.teams[rival].color)) {
    if (!G.solo) return;
    // en el modo solitario el rival no se ve: se le da otro color, por si después se vuelve a jugar en equipos
    cambiarColor(rival, Object.keys(COLORES).find((c) => !chocan(c, color) && !chocan(c, E.color)));
  }
  if (E.name === nombreColor(E.color)) E.name = nombreColor(color);
  E.color = color;
}

// Elige el contenido según el tema: 'general', 'chile' o 'mixto'
function pool(general, chile) {
  general = general || []; chile = chile || [];
  if (G.tema === 'chile') return chile.length ? chile : general; // pruebas sin versión chilena usan la general
  if (G.tema === 'general') return general.length ? general : chile;
  return [...general, ...chile];
}
// En «mixto» se sortea si la rueda es general o chilena; los dos equipos reciben ruedas del mismo tipo para que sea justo.
// ---------- variedad: recuerda lo ya jugado para no repetirlo ----------
// Se guarda en historial.json (junto a server.js), así que se recuerda aunque se cierre el juego.
const fs = require('fs');
const HIST_FILE = path.join(__dirname, 'historial.json');
let HIST = {};
try { HIST = JSON.parse(fs.readFileSync(HIST_FILE, 'utf8')); } catch (e) { HIST = {}; }
function guardarHistorial() { try { fs.writeFileSync(HIST_FILE, JSON.stringify(HIST)); } catch (e) {} }
const idDe = (x) => JSON.stringify(x);
// Elige n elementos de los candidatos que no hayan salido todavía; cuando se agotan, vuelve a empezar.
function elegirSinRepetir(categoria, candidatos, n) {
  const usados = new Set(HIST[categoria] || []);
  let libres = shuffle(candidatos.filter((x) => !usados.has(idDe(x))));
  if (libres.length < n) {
    // se acabaron los nuevos: usa los que quedan y completa con el resto (y reinicia la memoria)
    const resto = shuffle(candidatos.filter((x) => usados.has(idDe(x))));
    libres = [...libres, ...resto];
    HIST[categoria] = [];
  }
  const elegidos = libres.slice(0, n);
  HIST[categoria] = [...(HIST[categoria] || []), ...elegidos.map(idDe)];
  guardarHistorial();
  return elegidos;
}

const SUFIJO = { dificil: 'Dificil', kids: 'Kids' }; // contenido propio de cada dificultad (p. ej. preguntasRapidasKids)

// La rueda se arma letra a letra con todas las definiciones disponibles para esa letra,
// dando una distinta a cada equipo y evitando las que ya salieron en partidas anteriores.
// Letras que no se juegan en la Rueda Final (sus definiciones siguen en el contenido, pero no se usan)
const LETRAS_FUERA = ['K', 'W'];
function ruedasParaPartida() {
  const suf = SUFIJO[G.dificultad];
  const dificiles = suf ? pool(C['ruedas' + suf] || [], C['ruedasChile' + suf] || []) : [];
  const normales = pool(C.ruedas, C.ruedasChile);
  const A = [], B = [];
  C.ruedas[0].forEach((base, j) => {
    if (LETRAS_FUERA.includes(base.letra)) return; // el rosco va sin K ni W (25 letras)
    const deLaLetra = (ruedas) => ruedas.map((r) => r[j]).filter(Boolean);
    let cand = deLaLetra(dificiles);
    if (cand.length < 2) cand = [...cand, ...deLaLetra(normales)];
    const [x, y] = elegirSinRepetir(`rueda|${base.letra}|${G.dificultad}|${G.tema}`, cand, 2);
    if (Math.random() < 0.5) { A.push(x); B.push(y || x); } else { A.push(y || x); B.push(x); }
  });
  return [A, B];
}
// Toma n elementos de una prueba según tema y dificultad, sin repetir lo ya jugado.
// «Difícil» y «Kids» usan su propio contenido; si no alcanza, se completa con el normal.
function tomar(general, chile, n) {
  const suf = SUFIJO[G.dificultad];
  const dificiles = suf ? pool(C[general + suf] || [], C[chile + suf] || []) : [];
  const normales = pool(C[general] || [], C[chile] || []);
  const candidatos = dificiles.length >= n ? dificiles : [...dificiles, ...normales];
  return elegirSinRepetir(`${general}|${G.dificultad}|${G.tema}`, candidatos, n);
}

// ---------- secuencia de la partida ----------
const secuenciaElegida = () => [...ORDEN.filter((k) => G.rondas.includes(k) && !(G.solo && SIN_SOLO.includes(k))), 'rueda'];
function empezar() {
  G.secuencia = secuenciaElegida();
  G.paso = -1;
  avanzar();
}
// Pasa a la intro de la siguiente prueba
function avanzar() {
  cerrarPrueba();
  G.paso++;
  if (G.paso >= G.secuencia.length) return terminar();
  G.phase = 'intro'; G.introDe = G.secuencia[G.paso]; G.r = null;
  // cada presentación dura lo que la cortina musical de Letramanía (~16 s)
  G.rem = 16000;
  emitir();
}
// Anota cuántos segundos ganó cada equipo en la prueba que termina
function cerrarPrueba() {
  const e = G.enCurso;
  if (!e) return;
  G.historial.push({ id: e.id, titulo: PRUEBAS[e.id].titulo, A: G.teams.A.bonus - e.A, B: G.teams.B.bonus - e.B });
  G.enCurso = null;
}
function iniciarPrueba(k) {
  G.phase = k;
  G.enCurso = k === 'rueda' ? null : { id: k, A: G.teams.A.bonus, B: G.teams.B.bonus };
  const n = cfg().porPrueba;
  if (k === 'quiz') { G.r = { kind: k, list: tomar('preguntasRapidas', 'preguntasChile', cfg().preguntasRapidas), i: -1 }; siguientePregunta(); }
  else if (TURNOS.includes(k)) iniciarTurnos(k);
  else if (k === 'pistas') { G.r = { kind: k, list: tomar('pistasQueDespistan', 'pistasQueDespistanChile', n), i: -1 }; siguientePulsador(); }
  else if (k === 'musical') {
    // se toman unas canciones de reserva por si el presentador no encuentra alguna y la cambia
    const todas = tomar('pistaMusical', 'pistaMusicalChile', cfg().canciones + 3);
    G.r = { kind: k, list: todas.slice(0, cfg().canciones), reserva: todas.slice(cfg().canciones), i: -1, rota: { A: 0, B: 0 } };
    siguientePulsador();
  }
  else if (k === 'todos') {
    // como en el programa: una de las canciones es de una película o serie (en vez del intérprete, se dice la obra)
    const n2 = cfg().todosContraTodos;
    const todas = tomar('todosContraTodos', 'todosContraTodosChile', n2 - 1 + 3);
    const obras = tomar('todosContraTodosObra', 'todosContraTodosObraChile', 2);
    const list = todas.slice(0, n2 - 1);
    list.splice(Math.floor(Math.random() * (list.length + 1)), 0, obras[0]);
    G.r = { kind: k, list, reserva: todas.slice(n2 - 1), reservaObra: obras.slice(1), i: -1 };
    siguientePulsador();
  }
  else if (k === 'tutifruti') { G.r = { kind: k, list: turnosTuti(cfg().tutiFruti), i: -1, totales: { A: 0, B: 0 } }; siguienteTuti(); }
  else if (k === 'quitaletras') { G.r = { kind: k, list: tomar('quitaletras', 'quitaletrasChile', n), i: -1 }; siguientePulsador(); }
  else if (k === 'vertical') {
    // cada tablero aporta sus filas; se juegan una tras otra y la tele muestra el tablero completo
    const tableros = tomar('palabraVertical', 'palabraVerticalChile', cfg().palabrasVerticales);
    const list = tableros.flatMap((tb, t) => tb.filas.map((f, k2) => ({ ...f, tablero: t, fila: k2 })));
    G.r = { kind: k, list, i: -1, tableros: tableros.map((tb) => ({ concepto: tb.concepto, filas: tb.filas.map(() => null) })) };
    siguientePulsador();
  }
  else if (k === 'vf') { G.r = { kind: k, list: tomar('verdaderoFalso', 'verdaderoFalsoChile', cfg().verdaderoFalso), i: -1 }; siguienteVF(); }
  else if (k === 'antes') { G.r = { kind: k, list: tomar('queFueAntes', 'queFueAntesChile', cfg().queFueAntes), i: -1 }; siguienteVF(); }
  else if (k === 'cifra') { G.r = { list: tomar('cifras', 'cifrasChile', cfg().cifras), i: -1 }; siguienteCifra(); }
  else if (k === 'adivinanza') { G.r = { kind: k, list: tomar('adivinanzas', 'adivinanzasChile', n), i: -1 }; siguientePulsador(); }
  else if (k === 'siglas') { G.r = { kind: k, list: tomar('siglas', 'siglasChile', n), i: -1 }; siguientePulsador(); }
  else if (k === 'oculta') { G.r = { list: tomar('palabrasOcultas', 'palabrasOcultasChile', cfg().palabrasOcultas), i: -1 }; siguienteOculta(); }
  else if (k === 'anagrama') { G.r = { kind: k, list: tomar('letrasRevueltas', 'letrasRevueltasChile', n), i: -1 }; siguientePulsador(); }
  else if (k === 'quiensoy') { G.r = { kind: k, list: tomar('quienSoy', 'quienSoyChile', n), i: -1 }; siguientePulsador(); }
  else if (k === 'refran') { G.r = { kind: k, list: tomar('refranes', 'refranesChile', n), i: -1 }; siguientePulsador(); }
  else if (k === 'rueda') iniciarRueda();
  emitir();
}

// ---- Respuesta rápida ----
function siguientePregunta() {
  const r = G.r;
  r.i++;
  if (r.i >= r.list.length) return avanzar();
  const q = r.list[r.i];
  const opts = shuffle(q.opciones.map((t, k) => ({ t, ok: k === 0 }))); // la primera opción es la correcta
  r.q = { texto: q.pregunta, tema: q.tema || null, opciones: opts.map((o) => o.t), correcta: opts.findIndex((o) => o.ok) };
  r.stage = 'ask'; r.rem = cfg().segPregunta * 1000;
  r.buzz = null; r.bloqueado = bloqueoInicial(); r.gana = {};
  r.espera = cfg().segPensar * 1000; // se presiona «¡Lo sé!» y se responde en voz alta
}
// Cuánto tardó en presionar desde que se activó el botón (sin contar pausas ni las respuestas del otro equipo)
const tardanza = (r) => (r.abierto || 0) + (G.paused ? 0 : Date.now() - SALA.last);
// Anota la respuesta de quien presionó. Solo los aciertos cuentan para el más rápido: así no gana quien presiona sin saber
function anotarJugador({ team, nombre, ms }, ok) {
  const k = team + '|' + nombre, j = (G.jugadores[k] = G.jugadores[k] || { team, nombre, aciertos: 0, fallos: 0, ms: null });
  if (!ok) { j.fallos++; return; }
  j.aciertos++;
  if (j.ms === null || ms < j.ms) j.ms = ms;
}
// Lo destacado de la partida: quién acertó más, el acierto más rápido y la mejor prueba de cada equipo (null si no hubo)
function historiaPartida() {
  const js = Object.values(G.jugadores).filter((j) => j.aciertos);
  const mvp = G.solo ? null : [...js].sort((a, b) => b.aciertos - a.aciertos || a.fallos - b.fallos || a.ms - b.ms)[0] || null; // en solitario no hay con quién comparar
  const rapido = [...js].sort((a, b) => a.ms - b.ms)[0] || null;
  const mejor = {};
  for (const t of EQUIPOS()) {
    const p = [...G.historial].sort((a, b) => b[t] - a[t])[0];
    mejor[t] = p && p[t] > 0 ? { id: p.id, titulo: p.titulo, seg: p[t] } : null;
  }
  return { mvp, rapido, mejor };
}
// quien = { nombre, id }: el jugador que presionó (se anuncia en la tele, y su celular se reconoce por el id)
function pulsarQuiz(team, quien) {
  const r = G.r;
  if (r.stage !== 'ask' || r.buzz || r.bloqueado[team] || r.espera > 0) return;
  r.buzz = { team, ...quien, ms: tardanza(r) };
  emitir('buzz');
}
// ---- Verdadero o falso / ¿Qué fue antes?: los dos equipos eligen una opción ----
function siguienteVF() {
  const r = G.r;
  r.i++;
  if (r.i >= r.list.length) return avanzar();
  const it = r.list[r.i];
  r.item = r.kind === 'antes'
    ? { texto: '¿Qué ocurrió antes?', opciones: [it.a, it.b], correcta: it.antes === 'a' ? 0 : 1, detalle: `${it.a}: ${it.anioA} · ${it.b}: ${it.anioB}`, anios: [it.anioA, it.anioB] }
    : { texto: it.texto, opciones: ['Verdadero', 'Falso'], correcta: it.v ? 0 : 1, detalle: null };
  r.stage = 'ask'; r.rem = cfg().segVF * 1000;
  r.resp = { A: null, B: null }; r.gana = {};
}
function responderVF(team, k) {
  const r = G.r;
  if (!ELECCION.includes(G.phase) || r.stage !== 'ask' || r.resp[team] !== null) return;
  if (typeof k === 'boolean') k = k ? 0 : 1; // compatibilidad
  k = Number(k);
  if (k !== 0 && k !== 1) return;
  r.resp[team] = k;
  if (respondieronTodos(r.resp)) revelarVF(); else emitir();
}
function revelarVF() {
  const r = G.r;
  r.stage = 'reveal'; r.rem = r.kind === 'antes' ? 5500 : 4000; r.gana = {};
  for (const t of ['A', 'B']) if (r.resp[t] === r.item.correcta) { r.gana[t] = 3; G.teams[t].bonus += 3; }
  emitir(Object.keys(r.gana).length ? 'ok' : 'fail');
}

// ---- Adivina la cifra: cada equipo escribe un número; gana el más cercano ----
function leerNumero(v) {
  let t = String(v ?? '').trim().replace(/\s/g, '');
  if (!t) return NaN;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');      // 4.270,5 → 4270.5
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');    // 384.400 → 384400
  return parseFloat(t);
}
function siguienteCifra() {
  const r = G.r;
  r.i++;
  if (r.i >= r.list.length) return avanzar();
  r.item = r.list[r.i];
  r.stage = 'ask'; r.rem = cfg().segCifra * 1000;
  r.resp = { A: null, B: null }; r.gana = {};
}
function responderCifra(team, valor) {
  const r = G.r;
  if (G.phase !== 'cifra' || r.stage !== 'ask' || r.resp[team] !== null) return;
  const x = leerNumero(valor);
  if (!Number.isFinite(x)) return;
  r.resp[team] = x;
  if (respondieronTodos(r.resp)) revelarCifra(); else emitir();
}
function revelarCifra() {
  const r = G.r, ok = r.item.respuesta;
  r.stage = 'reveal'; r.rem = 6500; r.gana = {};
  const dif = (t) => Math.abs(r.resp[t] - ok);
  const conResp = ['A', 'B'].filter((t) => r.resp[t] !== null);
  if (G.solo) {
    // sin rival no hay «el más cercano»: exacto 12 s, a menos de un 10 % 8 s, a menos de un 25 % 5 s
    if (conResp.length) {
      const err = dif('A') / Math.max(1, Math.abs(ok));
      const premio = err === 0 ? 12 : err <= 0.1 ? 8 : err <= 0.25 ? 5 : 0;
      if (premio) { r.gana.A = premio; G.teams.A.bonus += premio; }
    }
  } else if (conResp.length) {
    const mejor = Math.min(...conResp.map(dif));
    const ganadores = conResp.filter((t) => dif(t) === mejor);
    const premio = mejor === 0 ? 12 : ganadores.length === 2 ? 5 : 8;
    for (const t of ganadores) { r.gana[t] = premio; G.teams[t].bonus += premio; }
  }
  emitir(Object.keys(r.gana).length ? 'ok' : 'fail');
}

// ---- Palabra oculta ----
function siguienteOculta() {
  const r = G.r;
  r.i++;
  if (r.i >= r.list.length) return avanzar();
  const p = r.list[r.i];
  r.palabra = p.palabra.toUpperCase(); r.pista = p.pista;
  r.visibles = [...r.palabra].map((ch) => ch === ' ');
  r.stage = 'play'; r.revealRem = cfg().revelarCadaMs; r.buzz = null;
  r.totalMs = Math.max(1, r.visibles.filter((v) => !v).length - 1) * cfg().revelarCadaMs;
  r.bloqueado = bloqueoInicial(); r.ganador = null;
  r.espera = cfg().segPensar * 1000;
}
function pulsarOculta(team, quien) {
  const r = G.r;
  if (r.stage !== 'play' || r.buzz || r.bloqueado[team] || r.espera > 0) return;
  r.buzz = { team, ...quien, ms: tardanza(r) };
  emitir('buzz');
}
function acertarOculta(team) {
  const r = G.r;
  const seg = Math.max(5, 15 - r.visibles.filter((v, k) => v && r.palabra[k] !== ' ').length);
  G.teams[team].bonus += seg;
  r.ganador = { team, seg };
  r.stage = 'reveal'; r.rem = 4500; r.buzz = null;
  r.visibles = r.visibles.map(() => true);
  emitir('ok');
}
function fallarOculta(team) {
  const r = G.r;
  r.bloqueado[team] = true; r.buzz = null;
  if (r.bloqueado.A && r.bloqueado.B) { r.stage = 'reveal'; r.rem = 4000; r.visibles = r.visibles.map(() => true); }
  else {
    // el otro equipo tiene al menos unos segundos para presionar antes de que se acabe la palabra
    const quedan = Math.max(0, r.visibles.filter((v) => !v).length - 2) * cfg().revelarCadaMs + r.revealRem;
    if (quedan < cfg().segRebote * 1000) r.revealRem += cfg().segRebote * 1000 - quedan;
  }
  emitir('fail');
}

// ---- Pruebas de pulsador: letras revueltas, ¿quién soy?, completa el refrán ----
function respuestasDe(r) {
  if (['anagrama', 'quitaletras'].includes(r.kind)) return [r.item.palabra];
  if (r.kind === 'refran') return r.item.finales;
  return r.item.respuestas; // ¿quién soy?, adivinanzas, siglas
}
function textoRespuesta(r) {
  if (r.kind === 'anagrama') return r.item.palabra.toUpperCase();
  if (r.kind === 'quitaletras') return `${r.item.palabra.toUpperCase()} (sobraba la ${r.item.sobra.toUpperCase()})`;
  if (r.kind === 'vertical') return r.item.respuestas[0].toUpperCase();
  if (r.kind === 'refran') return r.item.inicio.replace(/…$/, '') + ' ' + r.item.finales[0];
  if (r.kind === 'siglas') return `${r.item.sigla}: ${r.item.respuestas[0]}`;
  if (r.kind === 'musical') return `${r.item.titulo} (${r.item.artista})`;
  if (r.kind === 'todos') return r.item.obra ? `${r.item.obra} («${r.item.titulo}»)` : `${r.item.artista} («${r.item.titulo}»)`;
  return r.item.respuestas[0];
}
function siguientePulsador() {
  const r = G.r;
  r.i++;
  if (r.i >= r.list.length) return avanzar();
  r.item = r.list[r.i];
  r.stage = 'play'; r.buzz = null; r.bloqueado = bloqueoInicial(); r.ganador = null;
  r.pistas = 1;
  r.rem = tiempoP(r); // tiempo hasta la siguiente pista o hasta rendirse
  if (r.kind === 'anagrama') r.revuelta = revolver(r.item.palabra);
  if (r.kind === 'quitaletras') r.revuelta = revolver(r.item.palabra + r.item.sobra);
  r.espera = cfg().segPensar * 1000;
  // La pista musical y Todos contra todos: el reloj no corre hasta que el presentador pone la canción
  if (MUSICALES.includes(r.kind)) { r.stage = 'preparar'; r.espera = 0; }
  if (r.kind === 'musical') r.duelo = elegirPareja(r);
}
// La pista musical: en cada canción se enfrenta un jugador de cada equipo; van rotando en el orden en que entraron
const jugadoresDe = (t) => [...new Set(Object.values(players).filter((p) => p.team === t).map((p) => p.name))];
function elegirPareja(r) {
  if (G.solo) return null;
  const duelo = {};
  for (const t of ['A', 'B']) {
    const js = jugadoresDe(t);
    duelo[t] = js.length ? js[r.rota[t]++ % js.length] : null;
  }
  return duelo;
}
// ¿Puede presionar este jugador? En La pista musical, solo el de la pareja (si sigue conectado; si no, cualquiera de su equipo)
function puedePulsar(r, team, nombre) {
  const d = r.duelo && r.duelo[team];
  return !d || nombre === d || !jugadoresDe(team).includes(d);
}
// El presentador avisa que ya suena la canción (o la cambia por otra si no la encuentra)
function empezarCancion() {
  const r = G.r;
  r.stage = 'play'; r.rem = tiempoP(r); r.espera = cfg().segPensar * 1000;
  emitir('listo');
}
function cambiarCancion() {
  const r = G.r;
  // en Todos contra todos, la de película o serie se cambia por otra de película o serie
  const reserva = r.item.obra && r.reservaObra ? r.reservaObra : r.reserva;
  if (!reserva.length) return;
  r.item = r.list[r.i] = reserva.shift();
  emitir();
}
// Tiempo de cada ronda de pulsador (en ¿Quién soy?, hasta la siguiente pista)
function tiempoP(r) {
  if (CON_PISTAS.includes(r.kind)) return cadaPista(r);
  if (r.kind === 'todos') return cfg().segTodos * 1000;
  return (PULSADOR_CORTO.includes(r.kind) ? cfg().segPulsadorCorto : cfg().segPulsador) * 1000;
}
// ¿Quién soy? y Pistas que despistan: cada cuánto sale una pista y cuántas hay
const cadaPista = (r) => (r.kind === 'pistas' ? cfg().pistasCadaMs : r.kind === 'musical' ? cfg().musicalCadaMs : cfg().quienSoyCadaMs);
const maxPistas = (r) => r.item.pistas.length;
// La palabra vertical: anota quién resolvió la fila (o 'nadie')
function anotarFila(r, quien) { if (r.kind === 'vertical') r.tableros[r.item.tablero].filas[r.item.fila] = quien; }
function pulsarP(team, quien) {
  const r = G.r;
  if (r.stage !== 'play' || r.buzz || r.bloqueado[team] || r.espera > 0 || !puedePulsar(r, team, quien.nombre)) return;
  r.buzz = { team, ...quien, ms: tardanza(r) };
  emitir('buzz');
}
function acertarP(team) {
  const r = G.r;
  const p = PREMIO[r.kind];
  const seg = Array.isArray(p) ? p[r.pistas - 1] : p || 8;
  G.teams[team].bonus += seg;
  r.ganador = { team, seg }; r.buzz = null;
  anotarFila(r, team);
  r.stage = 'reveal'; r.rem = r.kind === 'todos' ? 3500 : 5000; // Todos contra todos es rápida: 15 canciones
  emitir('ok');
}
function fallarP(team) {
  const r = G.r;
  r.bloqueado[team] = true; r.buzz = null;
  // Todos contra todos: una sola oportunidad por canción (como en el programa): si fallan, se pierde
  if (r.kind === 'todos') { r.stage = 'reveal'; r.rem = 3500; }
  else if (r.bloqueado.A && r.bloqueado.B) { r.stage = 'reveal'; r.rem = 5000; anotarFila(r, 'nadie'); }
  else {
    // el otro equipo tiene al menos unos segundos para presionar
    const quedan = (CON_PISTAS.includes(r.kind) ? (maxPistas(r) - r.pistas) * cadaPista(r) : 0) + r.rem;
    if (quedan < cfg().segRebote * 1000) r.rem += cfg().segRebote * 1000 - quedan;
  }
  emitir('fail');
}
function rendirP() { const r = G.r; r.buzz = null; r.stage = 'reveal'; r.rem = ['vertical', 'todos'].includes(r.kind) ? 3500 : 5000; anotarFila(r, 'nadie'); emitir('reveal'); }

// ---- Pruebas por turnos (Letra a letra, Palabras cruzadas, La Memoria, Una de cuatro) ----
// Como en el programa: juega un equipo y después el otro, cada uno con su propio reloj y su propio panel.
// Empieza el equipo con más segundos acumulados (si hay empate, el primero).
// segundos por acierto, como en el programa (Deletrea: 2 s solo al revés)
const premioTurno = (k, it) => (k === 'mimica' ? 3 : k === 'cruzadas' ? 2 : k === 'deletrea' && it.modo === 'reves' ? 2 : 1);
const segTurno = (k) => cfg().segTurno[k];
const FUENTE_TURNO = { letraaletra: ['letraALetra', 'letraALetraChile'], cruzadas: ['palabrasCruzadas', 'palabrasCruzadasChile'], memoria: ['memoria', 'memoriaChile'] };
// Deletrea: primero las palabras con deletreo normal y después las al revés (con 9: 5 normal y 4 al revés)
function deletreos(lista) {
  const normales = Math.ceil(lista.length / 2);
  return lista.map((x, i) => {
    const modo = i < normales ? 'normal' : 'reves';
    const pos = [...x.palabra].map((ch, j) => j).filter((j) => x.palabra[j] !== ' ');
    const orden = modo === 'reves' ? [...pos].reverse() : pos;
    const secuencia = orden.map((j) => x.palabra[j].toUpperCase()).join('');
    return { aclara: x.definicion, palabra: x.palabra, modo, orden, secuencia, respuestas: [secuencia] }; // la palabra la dice el presentador; la definición es solo para aclararla si no se entiende
  });
}
const sinTilde = (ch) => ch.normalize('NFD').charAt(0);
// Lo que juega un equipo a partir de un panel del contenido
function panelTurno(k, p) {
  if (k === 'letraaletra') return { letras: p.letras.toUpperCase(), items: shuffle(p.palabras).map((w) => ({ pista: w.pista, respuestas: [w.palabra, ...(w.otras || [])] })) };
  if (k === 'cruzadas') {
    const items = shuffle(p.palabras).map((w) => ({ pista: w.pista, partes: w.partes.map((x) => x.toUpperCase()), respuestas: [w.partes.join(''), ...(w.otras || [])] }));
    const idx = items.map((_, i) => i);
    return { tema: p.tema, items, izq: shuffle(idx), der: shuffle(idx) };
  }
  if (k === 'memoria') return { tema: p.tema, items: p.elementos.map((e) => ({ emoji: e.emoji, nombre: e.nombre, respuestas: [e.nombre, ...(e.otras || [])] })) };
  if (k === 'deletrea') return { items: deletreos(p) };
  if (k === 'mimica') return { items: p.map((x) => ({ palabra: x.palabra, categoria: x.categoria, respuestas: [x.palabra] })) };
  // Una de cuatro: p es una lista de preguntas
  return { items: p.map((q) => {
    const o = shuffle(q.opciones.map((t, i) => ({ t, ok: i === 0 })));
    return { tema: q.tema, pista: q.pista, opciones: o.map((x) => x.t), correcta: o.findIndex((x) => x.ok), respuestas: [q.opciones[0]] };
  }) };
}
function nuevoEquipoTurno(k, panel) {
  return { ...panel, estado: panel.items.map(() => null), cola: panel.items.map((_, i) => i), aciertos: 0, fallos: 0, reinicios: 0,
    nivel: 0, record: 0, muestra: null,  // La Memoria: palabras que ya salieron, serie más larga completada (es lo que suma) y palabra a la vista
    deletreadas: 0,  // Deletrea: letras ya confirmadas de la palabra en juego
    tiempo: segTurno(k) * 1000, gana: 0, ultimo: null, jugado: false };
}
function iniciarTurnos(k) {
  const orden = G.solo ? ['A'] : G.teams.B.bonus > G.teams.A.bonus ? ['B', 'A'] : ['A', 'B'];
  const r = (G.r = { kind: k, orden, k: -1, eq: {}, opciones: {}, turno: orden[0], stage: 'elegir', rem: 0 });
  if (k === 'deletrea') {
    const n = cfg().deletrea, ws = tomar('deletrea', 'deletreaChile', 2 * n);
    const deA = ws.slice(0, n), deB = ws.slice(n).length >= n ? ws.slice(n, 2 * n) : shuffle(ws).slice(0, n);
    r.eq.A = nuevoEquipoTurno(k, panelTurno(k, deA)); r.eq.B = nuevoEquipoTurno(k, panelTurno(k, deB));
  } else if (k === 'mimica') {
    r.orden = Array.from({ length: cfg().turnosMimica }, () => orden).flat();
    r.actuaron = { A: [], B: [] };
    const n = cfg().palabrasMimica, ws = tomar('mimica', 'mimicaChile', 2 * n);
    r.eq.A = nuevoEquipoTurno(k, panelTurno(k, ws.slice(0, n))); r.eq.B = nuevoEquipoTurno(k, panelTurno(k, ws.slice(n)));
  } else if (k === 'unade4') {
    const qs = tomar('unaDeCuatro', 'unaDeCuatroChile', 24), mitad = Math.ceil(qs.length / 2);
    r.eq.A = nuevoEquipoTurno(k, panelTurno(k, qs.slice(0, mitad)));
    r.eq.B = nuevoEquipoTurno(k, panelTurno(k, qs.slice(mitad).length ? qs.slice(mitad) : qs));
  } else {
    const [gen, chi] = FUENTE_TURNO[k];
    const ps = tomar(gen, chi, ELIGE_TEMA.includes(k) ? 4 : 2);
    const de = (j) => ps[j % ps.length];
    if (ELIGE_TEMA.includes(k)) r.opciones = { A: [de(0), de(1)], B: [de(2), de(3)] }; // cada equipo elige entre dos temas
    else { r.eq.A = nuevoEquipoTurno(k, panelTurno(k, de(0))); r.eq.B = nuevoEquipoTurno(k, panelTurno(k, de(1))); }
  }
  siguienteTurno();
}
function siguienteTurno() {
  const r = G.r;
  r.k++;
  if (r.k >= r.orden.length) { r.stage = 'reveal'; r.rem = 6000; return emitir('reveal'); }
  r.turno = r.orden[r.k];
  // cambio de equipo: nada corre hasta que el presentador dé la partida (r.jugo = el último equipo que jugó)
  r.cambio = !!r.jugo && r.jugo !== r.turno;
  if (r.kind === 'mimica') {
    if (!r.eq[r.turno].cola.length) return siguienteTurno(); // ya adivinaron todas
    r.eq[r.turno].tiempo = segTurno('mimica') * 1000; r.eq[r.turno].ultimo = null; r.eq[r.turno].perdida = null;
    r.stage = 'preparar'; r.actor = null; sortearActor();
    return emitir('turno');
  }
  if (r.cambio) { r.stage = 'listo'; return emitir(); }
  comenzarTurno();
}
function comenzarTurno() {
  const r = G.r;
  if (ELIGE_TEMA.includes(r.kind)) { r.stage = 'elegir'; r.rem = cfg().segElegir * 1000; return emitir('turno'); }
  empezarTurno();
}
// ---- Mímica: quién actúa ----
// r.actor = { id, nombre }: solo a ese celular se le manda la palabra (ver emitir). Se sortea entre quienes no han actuado
const delEquipo = (t) => Object.entries(players).filter(([, p]) => p.team === t).map(([id, p]) => ({ id, nombre: p.name }));
const actorConectado = (r) => !!r.actor && !!players[r.actor.id] && players[r.actor.id].team === r.turno;
function sortearActor() {
  const r = G.r, antes = r.actor, js = shuffle(delEquipo(r.turno).filter((j) => !antes || j.id !== antes.id));
  r.actor = js.find((j) => !r.actuaron[r.turno].includes(j.nombre)) || js[0] || (actorConectado(r) ? antes : null);
}
// Un jugador se ofrece para actuar. Con el turno en marcha, solo si quien actuaba se desconectó
function ofrecerseActor(id) {
  const r = G.r, p = players[id];
  if (!p || p.team !== r.turno || !(r.stage === 'preparar' || (r.stage === 'play' && !actorConectado(r)))) return;
  r.actor = { id, nombre: p.name };
  emitir();
}
// Alguien entró, salió o cambió de equipo: si quien actúa volvió con otra conexión, sigue siendo el actor
function revisarActor(idNuevo) {
  const r = G.r;
  if (G.phase !== 'mimica' || !['preparar', 'play'].includes(r.stage)) return;
  const n = players[idNuevo];
  if (n && r.actor && n.team === r.turno && n.name === r.actor.nombre) r.actor = { id: idNuevo, nombre: n.name };
  else if (r.stage === 'preparar' && !actorConectado(r)) sortearActor();
}
function empezarMimica() {
  const r = G.r;
  if (r.actor) r.actuaron[r.turno].push(r.actor.nombre);
  empezarTurno();
}
function elegirTema(team, j) {
  const r = G.r;
  if (r.stage !== 'elegir' || team !== r.turno || !(j === 0 || j === 1)) return;
  r.eq[team] = nuevoEquipoTurno(r.kind, panelTurno(r.kind, r.opciones[team][j]));
  r.eq[team].temaElegido = j;
  empezarTurno();
}
function empezarTurno() {
  const r = G.r;
  r.eq[r.turno].jugado = true; r.jugo = r.turno;
  if (r.kind === 'memoria') palabraNueva(r, r.eq[r.turno]);
  else r.stage = 'play';
  emitir('turno');
}
// La Memoria: las palabras salen de a una. Se muestra una (etapa «memorizar»), se tapa y el equipo repite la serie desde la palabra 1;
// al completarla sale la siguiente.
function mostrarPalabra(r, T, i) {
  T.estado = T.items.map(() => null); T.cola = Array.from({ length: T.nivel }, (_, j) => j); T.aciertos = 0;
  T.muestra = i; r.stage = 'memorizar'; r.rem = cfg().segPalabraNueva * 1000;
}
function palabraNueva(r, T) { T.nivel++; mostrarPalabra(r, T, T.nivel - 1); }
// Con un error o un pase se vuelve a ver la palabra que faltó y se repite la misma serie desde el inicio
function repetirSerie(r, T, i) { T.reinicios++; mostrarPalabra(r, T, i); }
function taparPalabra() { const r = G.r; if (r.stage === 'memorizar') { r.eq[r.turno].muestra = null; r.stage = 'play'; emitir('listo'); } }
// El presentador da por buena toda la serie de una vez (para no marcar palabra por palabra)
function serieCompleta() {
  const r = G.r, T = r.eq[r.turno];
  while (T.cola.length > 1) { T.estado[T.cola.shift()] = 'ok'; T.aciertos++; }
  responderTurno(r.turno, { ok: true });
}
// Deletrea: el presentador confirma letra por letra; la palabra se gana al completar la última
function letraDeletrea(T, i, ok) {
  const it = T.items[i];
  if (!ok) { T.deletreadas = 0; return false; }
  T.deletreadas++;
  if (T.deletreadas < it.secuencia.length) { T.ultimo = { tipo: 'letra', t: Date.now() }; return false; }
  T.deletreadas = 0;
  return true;
}
// El presentador juzga cada respuesta (ok: true/false); el equipo también puede pasar desde el celular
function responderTurno(team, { paso, ok } = {}) {
  const r = G.r;
  if (r.stage !== 'play' || team !== r.turno) return;
  const T = r.eq[team], i = T.cola[0];
  if (i === undefined) return;
  const it = T.items[i];
  if (paso && r.kind === 'deletrea') return; // en Deletrea no se puede pasar palabra
  if (paso) {
    if (r.kind === 'memoria') repetirSerie(r, T, i);
    else if (r.kind === 'unade4') { T.estado[i] = 'paso'; T.cola.shift(); }
    else T.cola.push(T.cola.shift()); // la palabra vuelve al final
    T.ultimo = { tipo: 'paso', t: Date.now() };
    if (!T.cola.length) return terminarTurno();
    return emitir('paso');
  }
  if (r.kind === 'deletrea' && ok && !letraDeletrea(T, i, true)) return emitir('letra'); // letra correcta: aparece en la tele
  if (ok) {
    T.estado[i] = 'ok'; T.cola.shift(); T.aciertos++;
    // La Memoria: suma al completar cada serie, no por cada palabra repetida
    const serie = r.kind === 'memoria' && !T.cola.length;
    const p = r.kind !== 'memoria' || serie ? premioTurno(r.kind, it) : 0;
    if (serie) { T.record = T.nivel; if (T.nivel < T.items.length) palabraNueva(r, T); }
    T.gana += p; G.teams[team].bonus += p;
    T.ultimo = { tipo: 'acierto', t: Date.now() };
  } else {
    T.fallos++;
    T.ultimo = { tipo: 'fallo', t: Date.now(), correcta: r.kind === 'unade4' ? it.opciones[it.correcta] : r.kind === 'mimica' ? it.palabra : null };
    if (r.kind === 'memoria') repetirSerie(r, T, i);
    else if (r.kind === 'unade4' || r.kind === 'mimica') { T.estado[i] = 'fallo'; T.cola.shift(); } // se reemplaza por otra pregunta
    else if (r.kind === 'deletrea') letraDeletrea(T, i, false); // se deletrea de nuevo desde el inicio
    else T.cola.push(T.cola.shift()); // se retoma al final
  }
  if (!T.cola.length) return terminarTurno();
  emitir(ok ? 'ok' : 'fail');
}
function terminarTurno() {
  const r = G.r, T = r.eq[r.turno];
  if (r.stage !== 'play') return;
  r.stage = 'finTurno'; r.rem = 4500;
  // Mímica: la palabra que quedó a medias se revela y no vuelve a salir
  if (r.kind === 'mimica' && T.cola.length) { const i = T.cola.shift(); T.estado[i] = 'fallo'; T.perdida = T.items[i].palabra; }
  emitir(T.gana ? 'ok' : 'tiempo');
}
// Estado público: el panel del equipo que juega (sin respuestas, salvo las ya acertadas)
function publicoTurnos(r) {
  const resumen = {};
  for (const t of ['A', 'B']) {
    const T = r.eq[t];
    resumen[t] = T ? { aciertos: r.kind === 'memoria' ? T.record : T.aciertos, fallos: T.fallos, gana: T.gana, tiempo: T.tiempo, total: T.items.length, jugado: T.jugado } : null;
  }
  const s = { kind: r.kind, titulo: PRUEBAS[r.kind].titulo, stage: r.stage, turno: r.turno, cambio: !!r.cambio, orden: r.orden, n: r.k + 1, resumen,
    temas: r.stage === 'elegir' ? r.opciones[r.turno].map((p) => p.tema) : null };
  if (r.kind === 'mimica') { for (const t of EQUIPOS()) resumen[t].total = 0; if (r.stage !== 'reveal') s.actor = r.actor && { ...r.actor, conectado: actorConectado(r) }; }
  const T = r.eq[r.turno];
  if (!T || ['listo', 'elegir', 'reveal'].includes(r.stage)) return s;
  const i = T.cola[0], it = i !== undefined ? T.items[i] : null, jugando = r.stage === 'play';
  s.ultimo = T.ultimo; s.actual = jugando ? i : null;
  s.estado = T.estado;
  if (r.kind === 'letraaletra') {
    s.letras = T.letras;
    if (it && jugando) {
      const w = it.respuestas[0].toUpperCase();
      s.pista = it.pista;
      s.molde = [...w].map((ch) => (ch === ' ' ? ' ' : T.letras.includes(sinTilde(ch)) ? ch : ''));
    }
    s.resueltas = T.items.filter((_, j) => T.estado[j] === 'ok').map((x) => x.respuestas[0].toUpperCase()); // se apilan como en el programa
  } else if (r.kind === 'cruzadas') {
    s.tema = T.tema;
    s.izq = T.izq.map((j) => ({ t: T.items[j].partes[0], ok: T.estado[j] === 'ok' })); // sin marcar la palabra en juego: el equipo junta las dos mitades solo con la pista
    s.der = T.der.map((j) => ({ t: T.items[j].partes[1], ok: T.estado[j] === 'ok' }));
    s.resueltas = T.items.filter((_, j) => T.estado[j] === 'ok').map((x) => x.respuestas[0].toUpperCase());
    if (it && jugando) s.pista = it.pista;
  } else if (r.kind === 'memoria') {
    s.tema = T.tema;
    s.memorizar = r.stage === 'memorizar';
    s.nivel = T.nivel; // las que aún no salen se ven vacías
    s.celdas = T.items.map((x, j) => (j === T.muestra || T.estado[j] === 'ok' || r.stage === 'finTurno' ? { emoji: x.emoji, nombre: x.nombre, ok: T.estado[j] === 'ok' } : {}));
    s.reinicios = T.reinicios; s.record = T.record;
  } else if (r.kind === 'mimica') {
    // la palabra en juego nunca va aquí: este estado lo reciben la tele y todos los celulares
    s.resueltas = T.items.filter((_, j) => T.estado[j] === 'ok').map((x) => x.palabra);
    if (it && jugando) Object.assign(s, { categoria: it.categoria, numPalabras: it.palabra.split(' ').length });
    if (r.stage === 'finTurno') s.perdida = T.perdida || null;
  } else if (r.kind === 'deletrea') {
    s.resueltas = T.items.filter((_, j) => T.estado[j] === 'ok').map((x) => x.palabra.toUpperCase());
    s.modos = T.items.map((x) => x.modo);
    if (it && jugando) {
      // las letras ya confirmadas por el presentador se ven en su casilla (al revés, se llenan desde la última)
      const num = [...it.palabra].map(() => null), molde = [...it.palabra].map((ch) => (ch === ' ' ? ' ' : ''));
      it.orden.forEach((j, k2) => { num[j] = k2 + 1; if (k2 < T.deletreadas) molde[j] = it.palabra[j].toUpperCase(); });
      Object.assign(s, { modo: it.modo, molde, numeros: it.modo === 'normal' ? null : num, letrasOk: T.deletreadas, nPalabra: T.aciertos + 1 });
    }
  } else if (r.kind === 'unade4' && it && jugando) {
    Object.assign(s, { tema: it.tema, pista: it.pista, opciones: it.opciones });
  }
  return s;
}
// Lo que ve el presentador: la respuesta del momento
function secretoTurnos(r) {
  const T = r.eq[r.turno], i = T ? T.cola[0] : undefined, it = T && i !== undefined ? T.items[i] : null;
  return { tipo: 'turnos', kind: r.kind, titulo: PRUEBAS[r.kind].titulo, stage: r.stage, turno: r.turno, cambio: !!r.cambio,
    temas: r.stage === 'elegir' ? r.opciones[r.turno].map((p) => p.tema) : null, nivel: T ? T.nivel : 0, muestra: T ? T.muestra : null,
    tema: T && T.tema, letras: T && T.letras, letrasOk: T && r.kind === 'deletrea' ? T.deletreadas : 0, tiempo: T ? T.tiempo : null, pendientes: T ? T.cola.length : 0,
    actor: r.kind === 'mimica' ? r.actor : null,
    pos: i, item: it ? { categoria: it.categoria, pista: it.pista, respuestas: it.respuestas, opciones: it.opciones, correcta: it.correcta, partes: it.partes, modo: it.modo, palabra: it.palabra, secuencia: it.secuencia, aclara: it.aclara } : null,
    elementos: r.kind === 'memoria' && T ? T.items.map((x) => x.nombre.toUpperCase()) : null };
}

// ---- Tuti Fruti (el bachillerato): juega un equipo a la vez, cada uno con su propia letra y categorías ----
const LETRAS_TUTI = [...'ABCDEFGLMNOPRST'];
const inicialDe = (t) => String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0);
// Cada ronda: una letra y las categorías que tienen palabras con esa letra (con «Solo Chile», primero las chilenas)
function rondasTuti(n) { // n letras distintas
  const gen = C.tutiFruti || [], chi = C.tutiFrutiChile || [];
  const letras = elegirSinRepetir(`tuti|${G.tema}`, LETRAS_TUTI, n);
  return letras.map((L) => {
    const l = L.toLowerCase(), tiene = (c) => c.palabras.some((p) => inicialDe(p) === l);
    let cats;
    if (G.tema === 'general') cats = shuffle(gen.filter(tiene));
    else if (G.tema === 'chile') cats = [...shuffle(chi.filter(tiene)), ...shuffle(gen.filter(tiene))];
    else cats = [...shuffle(chi.filter(tiene)).slice(0, 2), ...shuffle(gen.filter(tiene))]; // mixto: hasta 2 chilenas
    const vistas = new Set();
    cats = cats.filter((c) => !vistas.has(c.categoria) && vistas.add(c.categoria)).slice(0, cfg().categoriasTuti);
    return { letra: L, cats: shuffle(cats).map((c) => ({ categoria: c.categoria, palabras: c.palabras.filter((p) => inicialDe(p) === l) })) };
  });
}
// Cada turno: un equipo con su letra. Se alternan (A, B, A, B…); empieza el que tiene más segundos acumulados.
function turnosTuti(n) {
  const orden = G.solo ? ['A'] : G.teams.B.bonus > G.teams.A.bonus ? ['B', 'A'] : ['A', 'B'];
  const letras = rondasTuti(n * orden.length);
  return letras.map((item, k) => ({ team: orden[k % orden.length], ronda: Math.floor(k / orden.length), item }));
}
function siguienteTuti() {
  const r = G.r;
  r.i++;
  if (r.i >= r.list.length) return avanzar();
  const x = r.list[r.i], antes = r.list[r.i - 1];
  r.turno = x.team; r.ronda = x.ronda; r.item = x.item;
  // cambio de equipo: la letra queda tapada y el reloj parado hasta que el presentador dé la partida
  r.stage = antes && antes.team !== x.team ? 'listo' : 'ask'; r.rem = cfg().segTuti * 1000; r.resp = r.item.cats.map(() => ''); r.basta = false; r.marcas = null; r.gana = 0; r.puntos = null;
  r.escriba = null; sortearEscriba();
}
// r.escriba = { id, nombre }: el único del equipo que escribe; los demás ven la letra y las categorías para dictarle
const escribaConectado = (r) => !!r.escriba && !!players[r.escriba.id] && players[r.escriba.id].team === r.turno;
const esEscriba = (id) => G.phase === 'tutifruti' && G.r.stage === 'ask' && escribaConectado(G.r) && G.r.escriba.id === id;
function ponerEscriba(j) {
  const r = G.r;
  r.escriba = j ? { id: j.id, nombre: j.nombre } : null;
  if (j && r.stage === 'ask' && r.resp.some((x) => x)) io.to(j.id).emit('tutiTexto', r.resp); // sigue donde quedó el anterior
}
function sortearEscriba() { ponerEscriba(shuffle(delEquipo(G.r.turno))[0]); }
// Un compañero toma el puesto: antes de que se escriba algo, o si quien escribía se desconectó
function ofrecerseEscriba(id) {
  const r = G.r, p = players[id];
  if (G.phase !== 'tutifruti' || !p || p.team !== r.turno) return;
  if (!(r.stage === 'listo' || (r.stage === 'ask' && (!escribaConectado(r) || !r.resp.some((x) => x.trim()))))) return;
  ponerEscriba({ id, nombre: p.name });
  emitir();
}
// Alguien entró, salió o cambió de equipo: si quien escribe volvió con otra conexión, sigue escribiendo
function revisarEscriba(idNuevo) {
  const r = G.r;
  if (G.phase !== 'tutifruti' || !['listo', 'ask'].includes(r.stage)) return;
  const n = players[idNuevo];
  if (n && r.escriba && n.team === r.turno && n.name === r.escriba.nombre) return ponerEscriba({ id: idNuevo, nombre: n.name });
  if (escribaConectado(r)) return;
  const mismo = r.escriba && delEquipo(r.turno).find((j) => j.nombre === r.escriba.nombre);
  if (mismo) ponerEscriba(mismo);
  else if (r.stage === 'listo' || !r.escriba) sortearEscriba();
}
// solo escribe el integrante elegido del equipo que tiene el turno
function escribirTuti(id, k, texto) {
  const r = G.r;
  if (!esEscriba(id) || !(k >= 0 && k < r.item.cats.length)) return;
  r.resp[k] = String(texto ?? '').slice(0, 40);
}
// «¡Basta!»: el equipo que llenó todo cierra su turno y pasa a la revisión
function bastaTuti(id) {
  const r = G.r;
  if (!esEscriba(id) || r.resp.some((x) => !x.trim())) return;
  r.basta = true;
  cerrarTuti();
}
// Marca de cada respuesta: 'ok' (está en la lista), 'duda' (empieza bien pero no está en la lista: vale salvo que el presentador la rechace),
// 'mal' (no empieza por la letra), 'vacia'. El presentador puede cambiarla a 'si' (aceptada) o 'no' (rechazada).
function marcaTuti(texto, cat, letra) {
  if (!String(texto).trim()) return 'vacia';
  if (inicialDe(texto) !== letra.toLowerCase()) return 'mal';
  return coincide(texto, cat.palabras) ? 'ok' : 'duda';
}
const valeTuti = (m) => ['ok', 'duda', 'si'].includes(m);
const PREMIO_TUTI = 2; // segundos por respuesta válida
function cerrarTuti() {
  const r = G.r;
  r.stage = 'revision';
  r.marcas = r.item.cats.map((c, k) => marcaTuti(r.resp[k], c, r.item.letra));
  r.rem = cfg().segRevisionTuti * 1000;
  emitir(r.basta ? 'buzz' : 'reveal');
}
function marcarTuti(k) {
  const r = G.r;
  if (G.phase !== 'tutifruti' || r.stage !== 'revision' || r.marcas[k] === undefined || r.marcas[k] === 'vacia') return;
  r.marcas[k] = valeTuti(r.marcas[k]) ? 'no' : 'si';
  emitir();
}
function puntuarTuti() {
  const r = G.r;
  r.stage = 'reveal'; r.rem = 6000;
  r.puntos = r.marcas.map((m) => (valeTuti(m) ? PREMIO_TUTI : 0));
  r.gana = r.puntos.reduce((a, b) => a + b, 0);
  G.teams[r.turno].bonus += r.gana;
  r.totales[r.turno] += r.gana;
  emitir(r.gana ? 'ok' : 'fail');
}

// ---- Rueda final ----
function iniciarRueda() {
  const sets = ruedasParaPartida();
  const mk = (set, team) => ({
    letras: set.map((l) => ({ ...l, estado: 'pendiente' })),
    idx: 0,
    tiempo: (cfg().tiempoBaseRueda + G.teams[team].bonus) * 1000,
  });
  const ordenA = G.solo || G.teams.A.bonus <= G.teams.B.bonus; // empieza quien tiene menos tiempo
  const eq = { A: mk(sets[0], 'A') };
  if (!G.solo) eq.B = mk(sets[1 % sets.length], 'B'); // en el modo solitario hay una sola rueda
  G.r = { eq, turno: ordenA ? 'A' : 'B', stage: 'play', ultimo: null };
}
function siguientePendiente(T, desde) {
  const n = T.letras.length;
  for (let k = 1; k <= n; k++) { const j = (desde + k) % n; if (T.letras[j].estado === 'pendiente') return j; }
  return -1;
}
const puedeJugar = (T) => !T.cerrado && T.tiempo > 0 && T.letras.some((l) => l.estado === 'pendiente');
const cuentaR = (T, e) => T.letras.filter((l) => l.estado === e).length;
// Un equipo ya perdió si, aun acertando todas las letras que le quedan, no alcanza los aciertos del rival
// (si puede empatar sigue jugando: el empate se decide por fallos y tiempo)
function yaPerdio(team) {
  const r = G.r, otro = team === 'A' ? 'B' : 'A';
  if (G.solo || !r.eq[otro]) return false;
  const T = r.eq[team];
  return cuentaR(T, 'acierto') + cuentaR(T, 'pendiente') < cuentaR(r.eq[otro], 'acierto');
}
// Equipo que acaba de terminar su rosco (sin tiempo, sin letras o sin opción de ganar) y aún no tiene resumen
function equipoTerminado() {
  const r = G.r, otro = r.turno === 'A' ? 'B' : 'A';
  return [r.turno, otro].find((t) => r.eq[t] && !r.eq[t].cerrado && (!puedeJugar(r.eq[t]) || yaPerdio(t)));
}
// Resumen de las palabras que faltaron: el presentador las lee en voz alta antes de seguir
function mostrarResumen(team) {
  const r = G.r, T = r.eq[team];
  T.cerrado = true;
  const motivo = T.tiempo <= 0 ? 'tiempo' : yaPerdio(team) ? 'perdio' : 'completo';
  const item = (l) => ({ letra: l.letra, tipo: l.tipo, pista: l.pista, respuesta: l.respuestas[0] });
  r.resumen = { team, motivo, fallos: T.letras.filter((l) => l.estado === 'fallo').map(item), pendientes: T.letras.filter((l) => l.estado === 'pendiente').map(item) };
  r.stage = 'resumen';
  emitir('resumen');
}
// El presentador terminó de leer el resumen: sigue el otro equipo o se acaba la partida
function continuarResumen() {
  const r = G.r;
  if (G.phase !== 'rueda' || r.stage !== 'resumen') return;
  r.resumen = null;
  const fin = equipoTerminado();
  if (fin) return mostrarResumen(fin);
  const sigue = EQUIPOS().find((t) => r.eq[t] && puedeJugar(r.eq[t]));
  if (!sigue) return terminar();
  // el reloj del equipo que sigue está parado: el presentador da la señal con «Listo»
  r.turno = sigue; r.stage = 'listo';
  emitir();
}
function responderRueda(team, paso, ok) {
  const r = G.r;
  if (G.phase !== 'rueda' || r.stage !== 'play' || r.turno !== team) return;
  const T = r.eq[team];
  const L = T.letras[T.idx];
  if (paso) {
    L.pasada = true; // sigue pendiente, pero queda en amarillo hasta que se responda
    r.ultimo = { team, letra: L.letra, tipo: 'paso', t: Date.now() };
    T.idx = siguientePendiente(T, T.idx);
    r.stage = 'feedback'; r.rem = 1500;
    return emitir('paso');
  }
  L.estado = ok ? 'acierto' : 'fallo';
  r.ultimo = { team, letra: L.letra, idx: T.idx, tipo: ok ? 'acierto' : 'fallo', correcta: L.respuestas[0], t: Date.now() };
  T.idx = siguientePendiente(T, T.idx);
  if (!ok) { r.stage = 'feedback'; r.rem = 3500; }
  else if (T.idx === -1) { r.stage = 'feedback'; r.rem = 2500; }
  emitir(ok ? 'ok' : 'fail');
}
function trasFeedback() {
  const r = G.r;
  const fin = equipoTerminado();
  if (fin) return mostrarResumen(fin);
  const otro = r.turno === 'A' ? 'B' : 'A';
  if (r.eq[otro] && puedeJugar(r.eq[otro])) {
    // cambio de equipo: se espera a que el presentador pulse «Listo» cuando el otro equipo esté preparado
    r.turno = otro; r.stage = 'listo';
    return emitir();
  }
  if (!puedeJugar(r.eq[r.turno])) return terminar();
  r.stage = 'play';
  emitir('turno');
}
// El presentador da la señal: el equipo que espera ya está listo y empieza a correr su reloj
function empezarTurnoRueda() {
  const r = G.r;
  if (G.phase !== 'rueda' || r.stage !== 'listo') return;
  r.stage = 'play';
  emitir('turno');
}
function terminar() {
  const r = G.phase === 'rueda' ? G.r : null;
  const cuenta = (t, e) => (r ? r.eq[t].letras.filter((l) => l.estado === e).length : 0);
  const res = EQUIPOS().map((t) => ({ team: t, aciertos: cuenta(t, 'acierto'), fallos: cuenta(t, 'fallo'), tiempo: r && r.eq[t] ? r.eq[t].tiempo : 0 }));
  if (G.solo) {
    // sin rival: se gana completando la rueda sin fallos (el «bote»)
    const total = r ? r.eq.A.letras.length : 0;
    G.fin = { res, solo: true, total, ganador: total && res[0].aciertos === total ? 'A' : null };
  } else {
    res.sort((a, b) => b.aciertos - a.aciertos || a.fallos - b.fallos || b.tiempo - a.tiempo);
    const empate = res[0].aciertos === res[1].aciertos && res[0].fallos === res[1].fallos;
    G.fin = { res, ganador: empate ? null : res[0].team };
    // una rueda que se cortó sin jugar ninguna letra no cuenta para el marcador
    if (res.some((x) => x.aciertos || x.fallos)) G.marcador[G.fin.ganador || 'empates']++;
  }
  G.fin.historia = historiaPartida();
  G.phase = 'fin';
  emitir('fin');
}

// ---- Decisión del presentador: 'ok', 'ko', 'paso' (rueda) o 'nadie' (nadie la sabe) ----
function juzgar(res) {
  const r = G.r;
  if (!r || G.paused) return;
  // La pista musical y Todos contra todos: el presentador avisa cuando suena la canción (o la cambia)
  if (MUSICALES.includes(G.phase)) {
    if (r.stage === 'preparar') {
      if (res === 'empezar') return empezarCancion();
      if (res === 'cambiar') return cambiarCancion();
      if (res === 'nadie') return rendirP();
      return;
    }
    if (res === 'paso' && r.stage === 'play' && !r.buzz) return rendirP(); // Todos contra todos: «Pasapalabra»
  }
  if (r.buzz && (res === 'ok' || res === 'ko')) anotarJugador(r.buzz, res === 'ok');
  if (RAPIDA.includes(G.phase) && r.stage === 'ask') {
    if (res === 'nadie') { r.buzz = null; r.stage = 'reveal'; r.rem = 5000; return emitir('reveal'); }
    if (!r.buzz) return;
    const t = r.buzz.team;
    r.buzz = null;
    if (res === 'ok') { r.gana = { [t]: 8 }; G.teams[t].bonus += 8; r.stage = 'reveal'; r.rem = 5000; return emitir('ok'); }
    if (res === 'ko') {
      r.bloqueado[t] = true;
      if (r.bloqueado.A && r.bloqueado.B) { r.stage = 'reveal'; r.rem = 5000; }
      else r.rem = Math.max(r.rem, cfg().segRebote * 1000); // el otro equipo tiene tiempo para presionar
      return emitir('fail');
    }
  } else if (ELECCION.includes(G.phase) && r.stage === 'ask') {
    if (res === 'nadie') return revelarVF();
  } else if (G.phase === 'cifra' && r.stage === 'ask') {
    if (res === 'nadie') return revelarCifra();
  } else if (G.phase === 'oculta' && r.stage === 'play') {
    if (res === 'nadie') { r.buzz = null; r.stage = 'reveal'; r.rem = 4000; r.visibles = r.visibles.map(() => true); return emitir('reveal'); }
    if (!r.buzz) return;
    if (res === 'ok') return acertarOculta(r.buzz.team);
    if (res === 'ko') return fallarOculta(r.buzz.team);
  } else if (G.phase === 'tutifruti') {
    if (res === 'listo' && r.stage === 'listo') { r.stage = 'ask'; return emitir('turno'); }
    if (res === 'nadie' && r.stage === 'ask') return cerrarTuti();      // el presentador corta la escritura
    if (res === 'nadie' && r.stage === 'revision') return puntuarTuti(); // confirma la revisión
  } else if (TURNOS.includes(G.phase)) {
    if (r.stage === 'preparar') { // Mímica
      if (res === 'listo') empezarMimica();
      else if (res === 'cambiar') { sortearActor(); emitir(); }
      return;
    }
    if (r.stage === 'listo') { if (res === 'listo') comenzarTurno(); return; }
    if (res === 'nadie' && r.stage === 'elegir') return elegirTema(r.turno, 0);
    if (res === 'nadie' && r.stage === 'memorizar') return taparPalabra();
    if (res === 'serie') { if (r.kind === 'memoria' && r.stage === 'play') serieCompleta(); return; }
    if (r.stage === 'play' && ['ok', 'ko', 'paso'].includes(res)) return responderTurno(r.turno, res === 'paso' ? { paso: true } : { ok: res === 'ok' });
    if (res === 'nadie' && r.stage === 'play') return terminarTurno(); // el presentador corta el turno
  } else if (PULSADOR.includes(G.phase) && r.stage === 'play') {
    if (res === 'nadie') return rendirP();
    if (res === 'pista' && CON_PISTAS.includes(r.kind) && !r.buzz && r.pistas < maxPistas(r)) { r.pistas++; r.rem = cadaPista(r); return emitir('reveal'); }
    if (!r.buzz) return;
    if (res === 'ok') return acertarP(r.buzz.team);
    if (res === 'ko') return fallarP(r.buzz.team);
  } else if (G.phase === 'rueda' && r.stage === 'listo') {
    if (res === 'listo') return empezarTurnoRueda();
  } else if (G.phase === 'rueda' && r.stage === 'resumen') {
    if (res === 'continuar') return continuarResumen();
  } else if (G.phase === 'rueda' && r.stage === 'play') {
    if (res === 'paso') return responderRueda(r.turno, true);
    if (res === 'ok' || res === 'ko') return responderRueda(r.turno, false, res === 'ok');
  }
}

// ---------- reloj ----------
function tic(dt) {
  if (G.paused) return;
  const r = G.r;
  if (G.phase === 'intro') { G.rem -= dt; if (G.rem <= 0) iniciarPrueba(G.introDe); return; }
  // tiempo para pensar: el botón está bloqueado y el resto del reloj no corre
  if (r && r.espera > 0 && (r.stage === 'ask' || r.stage === 'play') && [...RAPIDA, 'oculta', ...PULSADOR].includes(G.phase)) {
    r.espera -= dt; r.abierto = 0;
    if (r.espera <= 0) { r.espera = 0; emitir('listo'); }
    return;
  }
  if (r && r.abierto !== undefined && !r.buzz) r.abierto += dt; // para saber quién presiona más rápido
  if (RAPIDA.includes(G.phase)) {
    if (r.stage === 'ask') {
      // el reloj se detiene mientras un equipo responde; si se acaba, nadie suma
      if (!r.buzz) { r.rem -= dt; if (r.rem <= 0) { r.rem = 5000; r.stage = 'reveal'; emitir('tiempo'); } }
    } else { r.rem -= dt; if (r.rem <= 0) { siguientePregunta(); emitir(); } }
  } else if (ELECCION.includes(G.phase)) {
    r.rem -= dt;
    if (r.rem <= 0) { if (r.stage === 'ask') revelarVF(); else { siguienteVF(); emitir(); } }
  } else if (TURNOS.includes(G.phase)) {
    if (r.stage === 'play') { const T = r.eq[r.turno]; T.tiempo -= dt; if (T.tiempo <= 0) { T.tiempo = 0; terminarTurno(); } }
    else {
      r.rem -= dt;
      if (r.rem <= 0) {
        if (r.stage === 'elegir') elegirTema(r.turno, Math.floor(Math.random() * 2));
        else if (r.stage === 'memorizar') taparPalabra();
        else if (r.stage === 'finTurno') siguienteTurno();
        else if (r.stage === 'reveal') avanzar();
      }
    }
  } else if (G.phase === 'tutifruti') {
    if (r.stage === 'listo') return; // espera la partida del presentador
    r.rem -= dt;
    if (r.rem <= 0) { if (r.stage === 'ask') cerrarTuti(); else if (r.stage === 'revision') puntuarTuti(); else { siguienteTuti(); emitir(); } }
  } else if (G.phase === 'cifra') {
    r.rem -= dt;
    if (r.rem <= 0) { if (r.stage === 'ask') revelarCifra(); else { siguienteCifra(); emitir(); } }
  } else if (G.phase === 'oculta') {
    if (r.stage === 'play') {
      if (!r.buzz) {
        r.revealRem -= dt;
        if (r.revealRem <= 0) {
          r.revealRem = cfg().revelarCadaMs;
          const ocultas = r.visibles.map((v, k) => (v ? -1 : k)).filter((k) => k >= 0);
          // deja siempre una letra sin revelar hasta el final
          if (ocultas.length > 1) { r.visibles[ocultas[Math.floor(Math.random() * ocultas.length)]] = true; emitir(); }
          else { r.stage = 'reveal'; r.rem = 4000; r.visibles = r.visibles.map(() => true); emitir(); }
        }
      }
    } else { r.rem -= dt; if (r.rem <= 0) { siguienteOculta(); emitir(); } }
  } else if (PULSADOR.includes(G.phase)) {
    if (r.stage === 'play') {
      if (!r.buzz) {
        r.rem -= dt;
        if (r.rem <= 0) {
          if (CON_PISTAS.includes(r.kind) && r.pistas < maxPistas(r)) { r.pistas++; r.rem = cadaPista(r); emitir('reveal'); }
          else rendirP();
        }
      }
    } else if (r.stage === 'reveal') { r.rem -= dt; if (r.rem <= 0) { siguientePulsador(); emitir(); } }
  } else if (G.phase === 'rueda') {
    if (r.stage === 'play') {
      const T = r.eq[r.turno];
      T.tiempo -= dt;
      if (T.tiempo <= 0) { T.tiempo = 0; r.ultimo = { team: r.turno, tipo: 'tiempo', t: Date.now() }; r.stage = 'feedback'; r.rem = 2500; emitir('tiempo'); }
    } else if (r.stage === 'feedback') { r.rem -= dt; if (r.rem <= 0) trasFeedback(); }
  }
}
// Un solo reloj para todas las salas: cada una lleva la cuenta de su último tic
setInterval(() => {
  const now = Date.now();
  for (const sala of salas.values()) {
    const dt = now - sala.last; sala.last = now;
    enSala(sala, () => tic(dt));
  }
}, 100);
setInterval(() => {
  for (const sala of salas.values()) enSala(sala, () => { if (!['lobby', 'fin'].includes(G.phase)) emitir(); });
}, 500);

// ---------- estado público (sin respuestas) ----------
// Anota quién ganó cada ronda ya revelada (para los puntitos de avance de la tele: color del equipo, ambos o nadie)
function registrarRonda(r) {
  if (!r || !r.list || r.stage !== 'reveal' || !(r.i >= 0)) return;
  r.hist = r.hist || [];
  if (r.hist[r.i] !== undefined) return;
  const g = r.ganador ? [r.ganador.team] : Object.keys(r.gana || {}).filter((t) => r.gana[t]);
  r.hist[r.i] = g.length ? g.sort().join('') : 'nadie';
}
function publico() {
  registrarRonda(G.r);
  const s = {
    solo: G.solo,
    sala: SALA.codigo, conPresentador: SALA.tokens.size > 0, presentador: SALA.presentador || '',
    phase: G.phase, paused: G.paused, rem: G.rem, base: BASE, tema: G.tema, tiempoBase: cfg().tiempoBaseRueda,
    dificultad: G.dificultad, musicaFondo: G.musicaFondo, reacciones: G.reacciones, rondas: G.rondas,
    catalogo: ORDEN.map((k) => ({ id: k, titulo: PRUEBAS[k].titulo, pasapalabra: !!PRUEBAS[k].pasapalabra, sinSolo: SIN_SOLO.includes(k) })),
    teams: G.teams, marcador: G.marcador,
    players: Object.entries(players).map(([id, p]) => ({ ...p, id })),
    intro: null,
  };
  if (G.phase === 'intro') {
    const k = G.introDe, P = PRUEBAS[k];
    s.intro = { prueba: k, titulo: k === 'rueda' ? P.titulo : `Prueba ${G.paso + 1} de ${G.secuencia.length - 1} · ${P.titulo}`, texto: (G.solo && P.presentadorSolo) || P.presentador };
  }
  const oculto = false; // las preguntas y pistas se ven en la tele en ambos modos (las respuestas, nunca hasta el final)
  const r = G.r;
  if (RAPIDA.includes(G.phase)) {
    const ver = !oculto || r.stage === 'reveal';
    s.quiz = { kind: r.kind, titulo: PRUEBAS[r.kind].titulo, tema: r.q.tema, n: r.i + 1, total: r.list.length, texto: ver ? r.q.texto : null, opciones: ver ? r.q.opciones : null, stage: r.stage, rem: r.rem,
      buzz: r.buzz, bloqueado: r.bloqueado, espera: r.espera || 0, hist: r.hist || [] };
    if (r.stage === 'reveal') Object.assign(s.quiz, { correcta: r.q.correcta, gana: r.gana });
  } else if (ELECCION.includes(G.phase)) {
    const rev = r.stage === 'reveal';
    s.vf = { kind: r.kind, titulo: PRUEBAS[r.kind].titulo, n: r.i + 1, total: r.list.length, stage: r.stage, rem: r.rem,
      total_ms: cfg().segVF * 1000,
      texto: r.item.texto, opciones: r.item.opciones, respondido: { A: r.resp.A !== null, B: r.resp.B !== null },
      correcta: rev ? r.item.correcta : null, detalle: rev ? r.item.detalle : null, anios: rev ? r.item.anios || null : null, resp: rev ? r.resp : null, gana: rev ? r.gana : null, hist: r.hist || [] };
  } else if (G.phase === 'cifra') {
    const rev = r.stage === 'reveal';
    s.cifra = { n: r.i + 1, total: r.list.length, stage: r.stage, texto: r.item.pregunta, unidad: r.item.unidad,
      respondido: { A: r.resp.A !== null, B: r.resp.B !== null },
      respuesta: rev ? r.item.respuesta : null, resp: rev ? r.resp : null, gana: rev ? r.gana : null, hist: r.hist || [] };
  } else if (TURNOS.includes(G.phase)) s.turnos = publicoTurnos(r);
  else if (G.phase === 'tutifruti') {
    const espera = r.stage === 'listo', ver = r.stage !== 'ask' && !espera; // en la espera no se manda la letra ni las categorías
    s.tuti = { kind: 'tuti' + r.turno + (espera ? 'L' : ''), n: r.ronda + 1, total: cfg().tutiFruti, turno: r.turno, letra: espera ? null : r.item.letra, categorias: espera ? [] : r.item.cats.map((c) => c.categoria), stage: r.stage, basta: r.basta,
      escriba: r.escriba && { ...r.escriba, conectado: escribaConectado(r) },
      llenas: r.resp.filter((x) => x.trim()).length,
      llenasK: r.resp.map((x) => !!x.trim()), // qué casillas ya llenó el equipo (sin mostrar el texto)
      resp: ver ? r.resp : null, marcas: ver ? r.marcas : null, puntos: r.puntos, gana: r.stage === 'reveal' ? r.gana : null, totales: r.totales,
      ejemplos: r.stage === 'reveal' ? r.item.cats.map((c) => c.palabras.slice(0, 2)) : null };
  } else if (G.phase === 'oculta') {
    s.oculta = { n: r.i + 1, total: r.list.length, pista: !oculto || r.stage === 'reveal' ? r.pista : null, stage: r.stage,
      letras: [...r.palabra].map((ch, k) => (ch === ' ' ? ' ' : r.visibles[k] ? ch : '')),
      buzz: r.buzz, bloqueado: r.bloqueado, ganador: r.ganador, espera: r.espera || 0, hist: r.hist || [] };
  } else if (PULSADOR.includes(G.phase)) {
    const rev = r.stage === 'reveal', ver = !oculto || rev, it = r.item;
    s.p = { kind: r.kind, titulo: PRUEBAS[r.kind].titulo, n: r.i + 1, total: r.list.length, stage: r.stage,
      buzz: r.buzz, bloqueado: r.bloqueado, ganador: r.ganador, numPistas: r.pistas, espera: r.espera || 0,
      respuesta: rev ? textoRespuesta(r) : null, hist: r.hist || [] };
    if (r.kind === 'anagrama') Object.assign(s.p, { revuelta: r.revuelta, pista: ver ? it.pista : null });
    if (CON_PISTAS.includes(r.kind)) Object.assign(s.p, { maxPistas: maxPistas(r), pistas: ver ? it.pistas.slice(0, rev ? maxPistas(r) : r.pistas) : null });
    if (r.kind === 'todos') s.p.obra = !!it.obra; // esta canción es de una película o serie
    if (r.kind === 'musical') Object.assign(s.p, { valor: PREMIO.musical[r.pistas - 1], pistas: r.stage === 'preparar' ? [] : s.p.pistas, duelo: r.duelo || null });
    if (r.kind === 'refran') s.p.inicio = ver ? it.inicio : null;
    if (r.kind === 'adivinanza') s.p.texto = it.texto;
    if (r.kind === 'siglas') s.p.sigla = it.sigla;
    if (r.kind === 'quitaletras') Object.assign(s.p, { revuelta: r.revuelta, pista: ver ? it.pista : null, sobra: rev ? it.sobra.toUpperCase() : null, palabra: rev ? it.palabra.toUpperCase() : null });
    if (r.kind === 'vertical') {
      // el tablero en curso: cada fila muestra su inicial y, si ya se resolvió, la palabra completa
      const tb = r.tableros[it.tablero], filas = r.list.filter((f) => f.tablero === it.tablero);
      s.p.n = it.fila + 1; s.p.total = filas.length;
      s.p.tablero = { num: it.tablero + 1, de: r.tableros.length, concepto: tb.concepto, actual: it.fila, pista: ver ? it.pista : null,
        filas: filas.map((f, k) => {
          const quien = tb.filas[k], palabra = f.respuestas[0].toUpperCase();
          return { inicial: palabra.charAt(0).normalize('NFD').charAt(0), molde: molde(palabra), quien, palabra: quien ? palabra : null };
        }) };
    }
  } else if (G.phase === 'rueda') {
    const eq = {};
    for (const t of EQUIPOS()) {
      const T = r.eq[t];
      if (!T) continue;
      eq[t] = { tiempo: T.tiempo, idx: T.idx, letras: T.letras.map((l) => ({ letra: l.letra, estado: l.estado, pasada: !!l.pasada && l.estado === 'pendiente' })) };
    }
    const T = r.eq[r.turno];
    const L = T.idx >= 0 ? T.letras[T.idx] : null;
    let resumen = r.resumen || null;
    if (resumen) {
      const R = r.eq[resumen.team === 'A' ? 'B' : 'A'];
      const tapar = (x) => (R && !R.cerrado && R.letras.some((l) => l.estado === 'pendiente' && l.respuestas[0] === x.respuesta) ? { ...x, respuesta: null } : x);
      const sinPista = ({ pista, ...x }) => x;
      resumen = { ...resumen, fallos: resumen.fallos.map(sinPista).map(tapar), pendientes: resumen.pendientes.map(sinPista).map(tapar) };
    }
    s.rueda = { eq, turno: r.turno, stage: r.stage, ultimo: r.ultimo, resumen,
      actual: L && r.stage === 'play' ? { letra: L.letra, tipo: L.tipo, pista: oculto ? null : L.pista } : null };
  } else if (G.phase === 'fin') s.fin = G.fin;
  s.reloj = reloj();
  s.version = VERSION;
  s.acumulado = G.historial;
  s.secuencia = G.secuencia; s.paso = G.paso; // para el recorrido de pruebas del panel del presentador
  if (G.enCurso) s.enPrueba = { A: G.teams.A.bonus - G.enCurso.A, B: G.teams.B.bonus - G.enCurso.B }; // lo ganado en la prueba en curso
  return s;
}
// Casillas de una palabra oculta: solo se ve la inicial (sin tilde); los espacios quedan como huecos
const molde = (palabra) => [...palabra.toUpperCase()].map((ch, k) => (ch === ' ' ? ' ' : k === 0 ? ch.normalize('NFD').charAt(0) : ''));
// Cuenta atrás de la pregunta en curso (null si no hay ninguna); 'parado' = mientras un equipo responde
function reloj() {
  const r = G.r;
  if (!r) return null;
  if (r.espera > 0 && (r.stage === 'ask' || r.stage === 'play') && [...RAPIDA, 'oculta', ...PULSADOR].includes(G.phase))
    return { rem: r.espera, total: cfg().segPensar * 1000, parado: false, pensar: true };
  if (RAPIDA.includes(G.phase) && r.stage === 'ask')
    return { rem: r.rem, total: cfg().segPregunta * 1000, parado: !!r.buzz };
  if (G.phase === 'cifra' && r.stage === 'ask') return { rem: r.rem, total: cfg().segCifra * 1000, parado: false };
  if (G.phase === 'tutifruti' && r.stage === 'ask') return { rem: r.rem, total: cfg().segTuti * 1000, parado: false };
  if (ELECCION.includes(G.phase) && r.stage === 'ask')
    return { rem: r.rem, total: cfg().segVF * 1000, parado: false };
  if (G.phase === 'oculta' && r.stage === 'play') {
    const ocultas = r.visibles.filter((v) => !v).length;
    return { rem: Math.max(0, ocultas - 2) * cfg().revelarCadaMs + r.revealRem, total: r.totalMs, parado: !!r.buzz };
  }
  if (TURNOS.includes(G.phase)) {
    if (r.stage === 'play') return { rem: r.eq[r.turno].tiempo, total: segTurno(r.kind) * 1000, parado: false };
    if (r.stage === 'elegir') return { rem: r.rem, total: cfg().segElegir * 1000, parado: false };
    if (r.stage === 'memorizar') return { rem: r.rem, total: cfg().segPalabraNueva * 1000, parado: false };
    return null;
  }
  if (PULSADOR.includes(G.phase) && r.stage === 'play') {
    if (CON_PISTAS.includes(r.kind)) return { rem: (maxPistas(r) - r.pistas) * cadaPista(r) + r.rem, total: maxPistas(r) * cadaPista(r), parado: !!r.buzz };
    return { rem: r.rem, total: tiempoP(r), parado: !!r.buzz };
  }
  return null;
}
// Lo que solo ve el presentador: la pista completa y la respuesta
function secreto() {
  const r = G.r;
  if (!r) return null;
  if (RAPIDA.includes(G.phase)) return { tipo: 'quiz', kind: r.kind, titulo: PRUEBAS[r.kind].titulo, tema: r.q.tema, n: r.i + 1, total: r.list.length, texto: r.q.texto, opciones: r.q.opciones, correcta: r.q.correcta, buzz: r.buzz, bloqueado: r.bloqueado, stage: r.stage, espera: r.espera || 0 };
  if (ELECCION.includes(G.phase)) return { tipo: 'vf', kind: r.kind, titulo: PRUEBAS[r.kind].titulo, n: r.i + 1, total: r.list.length, texto: r.item.texto, opciones: r.item.opciones, correcta: r.item.correcta, detalle: r.item.detalle, stage: r.stage, respondido: { A: r.resp.A !== null, B: r.resp.B !== null } };
  if (G.phase === 'cifra') return { tipo: 'cifra', n: r.i + 1, total: r.list.length, texto: r.item.pregunta, respuesta: r.item.respuesta, unidad: r.item.unidad, stage: r.stage, respondido: { A: r.resp.A !== null, B: r.resp.B !== null } };
  if (TURNOS.includes(G.phase)) return secretoTurnos(r);
  if (G.phase === 'tutifruti') return { tipo: 'tuti', n: r.ronda + 1, total: cfg().tutiFruti, turno: r.turno, letra: r.item.letra, stage: r.stage, basta: r.basta, rem: r.rem,
    cats: r.item.cats.map((c) => ({ categoria: c.categoria, ejemplos: c.palabras.slice(0, 4) })), resp: r.resp, marcas: r.marcas, puntos: r.puntos, gana: r.gana, totales: r.totales };
  if (G.phase === 'oculta') return { tipo: 'oculta', n: r.i + 1, total: r.list.length, pista: r.pista, palabra: r.palabra, buzz: r.buzz, bloqueado: r.bloqueado, stage: r.stage };
  if (PULSADOR.includes(G.phase)) {
    // en La palabra vertical se cuenta dentro del tablero en curso
    const tablero = r.kind === 'vertical' ? r.list.filter((f) => f.tablero === r.item.tablero) : null;
    return { tipo: 'p', kind: r.kind, titulo: PRUEBAS[r.kind].titulo, n: tablero ? tablero.indexOf(r.item) + 1 : r.i + 1, total: tablero ? tablero.length : r.list.length,
      stage: r.stage, buzz: r.buzz, bloqueado: r.bloqueado, item: r.item, revuelta: r.revuelta, numPistas: r.pistas, respuesta: textoRespuesta(r),
      duelo: r.duelo || null,
      reserva: r.reserva ? (r.item.obra && r.reservaObra ? r.reservaObra : r.reserva).length : 0, // canciones para cambiar la actual
      concepto: r.kind === 'vertical' ? r.tableros[r.item.tablero].concepto : null,
      tablero: tablero ? { num: r.item.tablero + 1, de: r.tableros.length } : null };
  }
  if (G.phase === 'rueda') {
    const T = r.eq[r.turno], L = T.idx >= 0 ? T.letras[T.idx] : null;
    return { tipo: 'rueda', turno: r.turno, stage: r.stage, tiempo: T.tiempo, letra: L && L.letra, tipoLetra: L && L.tipo, pista: L && L.pista, respuestas: L && L.respuestas, ultimo: r.ultimo, resumen: r.resumen || null };
  }
  return null;
}
// Mímica: la palabra viaja solo al celular de quien actúa
function palabraActor() {
  const r = G.r;
  if (G.phase !== 'mimica' || r.stage !== 'play' || !actorConectado(r)) return;
  const T = r.eq[r.turno], it = T.items[T.cola[0]];
  if (it) io.to(r.actor.id).emit('palabra', { palabra: it.palabra, categoria: it.categoria });
}
function emitir(evento) {
  palabraActor();
  io.to(SALA.codigo).emit('state', publico(), evento || null);
  io.to(SALA.codigo + '#hosts').emit('secreto', secreto());
  io.to(SALA.codigo + '#hosts').emit('deshacer', infoDeshacer());
}

// ---------- deshacer ----------
// Antes de cada acción del presentador (juzgar, revisar el Bachillerato, saltar o ir a la Rueda) se guarda una copia
// de la partida; si la acción cambió algo, queda en la pila y el presentador puede volver atrás con «Deshacer».
// La copia guarda todo (segundos, reloj, ronda en juego), así que deshacer deja la partida tal como estaba.
const MAX_DESHACER = 10;
const NOMBRE_ACCION = { ok: '✔ Correcto', ko: '✘ Incorrecto', paso: '⏭ Paso', pista: 'Otra pista', nadie: 'Nadie / siguiente',
  serie: '✔✔ Serie completa', listo: 'Listo', continuar: 'Continuar', empezar: '▶ Ya suena', cambiar: 'Otra canción' };
function conDeshacer(desc, fn) {
  // structuredClone conserva las referencias compartidas dentro de la partida (p. ej. r.item es uno de los de r.list)
  const copia = structuredClone(G), antes = JSON.stringify(G);
  fn();
  if (JSON.stringify(G) === antes) return; // no cambió nada (p. ej. «Correcto» sin que nadie presionara)
  const pila = (SALA.deshacer = SALA.deshacer || []);
  pila.push({ G: copia, desc, fase: G.phase });
  if (pila.length > MAX_DESHACER) pila.shift();
  emitir();
}
function deshacer() {
  const pila = SALA.deshacer || [];
  const paso = pila.pop();
  if (!paso) return;
  G = paso.G;
  G.paused = true; // queda en pausa para que el presentador corrija con calma
  revisarEscriba();
  if (G.phase === 'tutifruti' && G.r.stage === 'ask' && escribaConectado(G.r)) ponerEscriba(G.r.escriba); // recupera lo que ya había escrito
  emitir('deshacer');
}
function infoDeshacer() {
  const pila = SALA.deshacer || [];
  const u = pila[pila.length - 1];
  return u ? { desc: u.desc, n: pila.length } : null;
}
const tituloFase = (f) => (PRUEBAS[f] && PRUEBAS[f].titulo) || '';

// ---------- salas ----------
// Cada partida vive en una sala con un código de 4 letras (p. ej. KQ7M). La tele crea la sala al abrirse y su QR
// lleva el código, así que varios grupos pueden jugar a la vez en el mismo servidor sin mezclarse.
const salas = new Map(); // código -> { codigo, G, players, pin, tokens, last, vaciaDesde }
const LETRAS_SALA = 'BCDFGHJKLMNPQRSTVWXZ'; // solo consonantes: el código no forma palabras y se dicta fácil
const MAX_SALAS = 300;
const SALA_VACIA_MS = 3 * 60 * 60 * 1000; // una sala sin nadie conectado se borra a las 3 horas
const codigoValido = (c) => typeof c === 'string' && new RegExp(`^[${LETRAS_SALA}]{4}$`).test(c);
const limpiarCodigo = (c) => String(c || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const azar = (n) => require('crypto').randomInt(n);
function crearSala(codigo) {
  if (salas.size >= MAX_SALAS) return null;
  if (!codigoValido(codigo) || salas.has(codigo)) {
    do { codigo = Array.from({ length: 4 }, () => LETRAS_SALA[azar(LETRAS_SALA.length)]).join(''); } while (salas.has(codigo));
  }
  const sala = { codigo, G: null, players: {}, pin: String(azar(10000)).padStart(4, '0'), tokens: new Set(), presentador: '', last: Date.now(), vaciaDesde: null };
  salas.set(codigo, sala);
  enSala(sala, () => nuevaPartida());
  return sala;
}
// Ejecuta fn con la partida y los jugadores de la sala cargados en G y players.
// Si algo falla, se registra el error sin botar el servidor (que atiende a todas las salas).
const erroresVistos = new Set();
function enSala(sala, fn) {
  const antes = [SALA, G, players];
  SALA = sala; G = sala.G; players = sala.players;
  try { return fn(); }
  catch (e) {
    const clave = sala.codigo + (e && e.message);
    if (!erroresVistos.has(clave)) { erroresVistos.add(clave); console.error(`Error en la sala ${sala.codigo}:`, e); }
  } finally { sala.G = G; [SALA, G, players] = antes; }
}
// Sala a la que entra un jugador que no trae código: en casa (sin dirección pública), si hay una sola sala abierta, esa.
function salaUnica() {
  if (URL_PUBLICA || salas.size !== 1) return null;
  return salas.values().next().value;
}
// Borra las salas que llevan mucho rato sin nadie conectado
setInterval(() => {
  const now = Date.now();
  for (const sala of salas.values()) {
    const conectados = io.sockets.adapter.rooms.get(sala.codigo);
    if (conectados && conectados.size) { sala.vaciaDesde = null; continue; }
    sala.vaciaDesde = sala.vaciaDesde || now;
    if (now - sala.vaciaDesde > SALA_VACIA_MS) salas.delete(sala.codigo);
  }
}, 60 * 1000);

// ---------- conexiones ----------
const REACCIONES = ['👏', '😂', '😱', '🔥', '😭', '❤️']; // mismo orden que en play.html
io.on('connection', (conexion) => {
  const { rol, token } = conexion.handshake.auth || {};
  const pedida = limpiarCodigo((conexion.handshake.auth || {}).sala);
  let sala = salas.get(pedida);
  // La tele crea la sala (con el código que ya tenía, si el servidor se reinició); el presentador la recrea solo si
  // ya la manejaba antes (trae su token). Los jugadores solo entran a salas que existen.
  if (!sala && rol === 'tv') sala = crearSala(pedida);
  else if (!sala && rol === 'host' && codigoValido(pedida) && token) sala = crearSala(pedida);
  if (!sala && !pedida && rol !== 'host') sala = salaUnica(); // el presentador siempre escribe el código
  if (!sala) {
    conexion.emit('salaNoExiste', { codigo: pedida, llena: salas.size >= MAX_SALAS });
    return;
  }
  const codigo = sala.codigo;
  conexion.join(codigo);
  if (rol === 'tv') conexion.join(codigo + '#tv');
  conexion.emit('sala', { codigo });
  // Envoltorio del socket: cada evento se atiende con la partida de esta sala cargada
  const sock = {
    id: conexion.id,
    data: conexion.data,
    emit: (...a) => conexion.emit(...a),
    join: (r) => conexion.join(r === 'hosts' ? codigo + '#hosts' : codigo),
    on: (ev, fn) => conexion.on(ev, (...a) => { const s = salas.get(codigo); if (s) enSala(s, () => fn(...a)); }),
  };
  enSala(sala, () => sock.emit('state', publico(), null));
  sock.on('join', ({ name, team } = {}) => {
    name = String(name || '').trim().slice(0, 16) || 'Jugador';
    team = team === 'B' && !G.solo ? 'B' : 'A'; // en el modo solitario todos van al equipo A
    players[sock.id] = { name, team };
    nombreSolo();
    revisarActor(sock.id); revisarEscriba(sock.id);
    sock.emit('me', players[sock.id]);
    emitir('join');
  });
  const quitar = (id) => { if (Object.hasOwn(players, id)) { delete players[id]; revisarActor(); revisarEscriba(); emitir(); } };
  sock.on('disconnect', () => quitar(sock.id));
  sock.on('salir', () => quitar(sock.id)); // sale del equipo, pero sigue conectado y puede volver a entrar
  const team = () => players[sock.id] && players[sock.id].team;
  sock.on('vf', (v) => team() && responderVF(team(), v));
  sock.on('cifra', (v) => team() && responderCifra(team(), v));
  sock.on('tuti', ({ k, texto } = {}) => escribirTuti(sock.id, Number(k), texto));
  sock.on('basta', () => bastaTuti(sock.id));
  sock.on('escribo', () => ofrecerseEscriba(sock.id));
  // pruebas por turnos: el equipo puede pasar o elegir tema desde el celular (las respuestas las juzga el presentador)
  // Mímica: ofrecerse para actuar, pedir que actúe otra persona o empezar (los dos últimos, solo quien actúa)
  const esActor = () => G.phase === 'mimica' && !!G.r.actor && G.r.actor.id === sock.id;
  sock.on('mimica', (que) => {
    if (G.phase !== 'mimica' || G.paused || !team()) return;
    if (que === 'yo') return ofrecerseActor(sock.id);
    if (!esActor() || G.r.stage !== 'preparar') return;
    if (que === 'otro') { sortearActor(); emitir(); } else if (que === 'empezar' && !G.r.cambio) empezarMimica(); // tras un cambio de equipo, la partida la da el presentador
  });
  sock.on('turno', ({ paso } = {}) => team() && TURNOS.includes(G.phase) && paso && (G.phase !== 'mimica' || (!G.paused && esActor())) && responderTurno(team(), { paso: true }));
  sock.on('tema', (j) => team() && TURNOS.includes(G.phase) && elegirTema(team(), Number(j)));
  sock.on('buzz', () => {
    const t = team();
    if (!t || !G.r) return;
    const quien = { nombre: players[sock.id].name, id: sock.id };
    if (RAPIDA.includes(G.phase)) pulsarQuiz(t, quien);
    else if (G.phase === 'oculta') pulsarOculta(t, quien);
    else if (PULSADOR.includes(G.phase)) pulsarP(t, quien);
  });
  // Reacciones: un emoji que flota en la tele. Se limita por jugador y por sala para que no tapen la partida
  sock.on('reaccion', (k) => {
    const p = players[sock.id], now = Date.now();
    if (!p || !G.reacciones || !Number.isInteger(k) || !REACCIONES[k] || now - (sock.data.reaccion || 0) < 350) return;
    const rec = (SALA.reacciones = (SALA.reacciones || []).filter((t) => now - t < 1000));
    if (rec.length >= 10) return;
    rec.push(now); sock.data.reaccion = now;
    io.to(SALA.codigo + '#tv').emit('reaccion', { emoji: REACCIONES[k], team: p.team, nombre: p.name });
  });
  sock.on('rueda', ({ paso } = {}) => team() && paso && responderRueda(team(), true));
  // Presentador: la primera persona que abre el panel de una sala la maneja y recibe un token (queda guardado en
  // su navegador). Para manejarla desde otro dispositivo hace falta el PIN de la sala, que se ve en ese panel.
  sock.on('soyHost', ({ clave, token, pin } = {}) => {
    if (CLAVE && String(clave || '').trim() !== CLAVE) return sock.emit('claveIncorrecta', !!clave);
    let nuevo = null;
    if (!SALA.tokens.size || String(pin || '').trim() === SALA.pin) nuevo = require('crypto').randomBytes(12).toString('hex');
    else if (!SALA.tokens.has(String(token || ''))) return sock.emit('pinNecesario', !!pin);
    if (nuevo) { SALA.tokens.add(nuevo); emitir(); }
    sock.data.esHost = true;
    sock.join('hosts'); sock.emit('hostOk', { token: nuevo || token, pin: SALA.pin, sala: SALA.codigo }); sock.emit('secreto', secreto());
  });

  // controles del presentador
  sock.on('host', (cmd, arg) => {
    if (!sock.data.esHost) return; // solo quien entró como presentador (con token, PIN o clave) maneja la partida
    const enJuego = !['lobby', 'fin'].includes(G.phase);
    if (cmd === 'empezar' && G.phase === 'lobby') { SALA.deshacer = []; empezar(); }
    else if (cmd === 'saltar' && enJuego) conDeshacer(G.phase === 'rueda' ? 'Terminar la Rueda' : `Saltar ${G.phase === 'intro' ? 'la presentación' : tituloFase(G.phase) || 'la prueba'}`, () => {
      if (G.phase === 'intro') iniciarPrueba(G.introDe);
      else if (G.phase === 'rueda') terminar();
      else avanzar();
    });
    else if (cmd === 'expulsar' && Object.hasOwn(players, arg)) { io.to(arg).emit('expulsado'); quitar(arg); } // su celular sale de la sala
    else if (cmd === 'pausa') { G.paused = !G.paused; emitir(); }
    else if (cmd === 'solo' && G.phase === 'lobby') { cambiarSolo(!!arg); emitir(); }
    else if (cmd === 'reacciones') { G.reacciones = !G.reacciones; emitir(); }
    else if (cmd === 'musica') { G.musicaFondo = !G.musicaFondo; emitir(); }
    else if (cmd === 'revancha' && G.phase === 'fin') { nuevaPartida(true); SALA.deshacer = []; nombreSolo(); emitir(); }
    else if (cmd === 'marcadorCero' && G.phase === 'lobby') { G.marcador = marcadorVacio(); emitir(); }
    else if (cmd === 'nueva') { nuevaPartida(); SALA.deshacer = []; nombreSolo(); emitir(); }
    else if (cmd === 'dificultad' && G.phase === 'lobby' && ['kids', 'normal', 'dificil'].includes(arg)) { G.dificultad = arg; emitir(); }
    else if (cmd === 'tema' && G.phase === 'lobby' && ['mixto', 'chile', 'general'].includes(arg)) { G.tema = arg; emitir(); }
    else if (cmd === 'ronda' && G.phase === 'lobby' && ORDEN.includes(arg)) {
      G.rondas = G.rondas.includes(arg) ? G.rondas.filter((k) => k !== arg) : [...G.rondas, arg];
      emitir();
    }
    // atajos: solo las pruebas del Pasapalabra chileno, solo las clásicas de Letramanía o todas
    else if (cmd === 'rondasGrupo' && G.phase === 'lobby' && ['chilenas', 'clasicas', 'todas'].includes(arg)) {
      G.rondas = arg === 'chilenas' ? [...CHILENAS] : arg === 'clasicas' ? [...CLASICAS] : [...ORDEN];
      emitir();
    }
    else if (cmd === 'juzgar') { const t = tituloFase(G.phase); conDeshacer(`${G.phase === 'mimica' && { ko: '🚫 Habló', cambiar: 'Que actúe otro', listo: 'Empezar' }[arg] || NOMBRE_ACCION[arg] || arg}${t ? ' · ' + t : ''}`, () => juzgar(arg)); }
    else if (cmd === 'deshacer') deshacer();
    else if (cmd === 'tema' && TURNOS.includes(G.phase) && G.r.stage === 'elegir') elegirTema(G.r.turno, Number(arg));
    else if (cmd === 'tutiMarca' && arg) conDeshacer('Revisión del Bachillerato', () => marcarTuti(Number(arg.k)));
    else if (cmd === 'irRueda' && G.phase !== 'fin') conDeshacer('Ir a la Rueda', () => {
      if (G.phase === 'lobby') G.secuencia = secuenciaElegida();
      G.paso = G.secuencia.length - 2; avanzar();
    });
    // nombre del presentador: se muestra en la tele y en los celulares (queda guardado en la sala entre partidas)
    else if (cmd === 'presentador') { SALA.presentador = String(arg || '').replace(/\s+/g, ' ').trim().slice(0, 30); emitir(); }
    else if (cmd === 'nombre' && arg && G.teams[arg.team]) { G.teams[arg.team].name = String(arg.name || '').trim().slice(0, 20) || nombreColor(G.teams[arg.team].color); G.teams[arg.team].auto = false; emitir(); }
    else if (cmd === 'color' && arg && G.phase === 'lobby') { cambiarColor(arg.team === 'B' ? 'B' : 'A', arg.color); emitir(); }
  });
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') console.error(`\n  El puerto ${PORT} ya está en uso: probablemente el juego ya está abierto en otra ventana.\n  Ciérrala (o presiona Ctrl + C en ella) y vuelve a ejecutar npm start.\n`);
  else console.error('\n  Error al arrancar el servidor:', e.message, '\n');
  process.exit(1);
});

(URL_PUBLICA ? Promise.resolve(null) : elegirIP()).then((ip) => {
  if (URL_PUBLICA) BASE = URL_PUBLICA;
  else { IP = ip; BASE = `http://${IP}:${PORT}`; }
  server.listen(PORT, '0.0.0.0', () => {
    if (URL_PUBLICA) {
      console.log(`Letramanía en línea: ${BASE}  (tele: /tv · presentador: /host · jugadores: /play)`);
      console.log(CLAVE ? 'Panel del presentador protegido con clave.' : 'Cada tele crea su propia sala; el primer presentador que entra a una sala la maneja (los demás necesitan su PIN).');
      return;
    }
    console.log(`\n  LETRAMANÍA lista\n`);
    console.log(`  Tele (envía esta pestaña al Chromecast): ${BASE}/tv`);
    console.log(`  Presentador (en tu computador):           ${BASE}/host`);
    console.log(`  Jugadores (o escanean el QR de la tele):  ${BASE}/play\n`);
    const otras = candidatas().filter((c) => c.ip !== IP);
    if (otras.length) console.log(`  (Otras redes del equipo: ${otras.map((c) => `${c.ip} [${c.nombre}]`).join(', ')})\n`);
    console.log('  Deja esta ventana ABIERTA mientras juegan. Para cerrar el juego presiona Ctrl + C.\n');
  });
});
