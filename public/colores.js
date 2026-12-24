// Colores que puede usar un equipo. Los comparten el servidor (que los valida) y las tres pantallas.
//   fondo: color del equipo · on: texto encima · tt: el mismo color para texto sobre blanco
//   cl: versión muy clara para fondos
//   parecidos: colores que el rival no puede usar a la vez porque cuesta distinguirlos en la tele (también para personas daltónicas)
// No hay verde ni rojo: son los de «Correcto» e «Incorrecto».
const COLORES = {
  violeta: { nombre: 'Violeta', fondo: '#6231e6', on: '#ffffff', tt: '#5526d4', cl: '#ece5ff', parecidos: ['azul'] },
  azul: { nombre: 'Azul', fondo: '#1259d1', on: '#ffffff', tt: '#0f4db8', cl: '#dfeaff', parecidos: ['violeta', 'celeste'] },
  celeste: { nombre: 'Celeste', fondo: '#4cc3ff', on: '#1d0f3a', tt: '#006396', cl: '#def3ff', parecidos: ['azul', 'turquesa', 'rosado'] },
  turquesa: { nombre: 'Turquesa', fondo: '#14c8bd', on: '#1d0f3a', tt: '#00706a', cl: '#d5f7f4', parecidos: ['celeste', 'rosado'] },
  ambar: { nombre: 'Ámbar', fondo: '#ffae12', on: '#1d0f3a', tt: '#955000', cl: '#fff0cc', parecidos: ['naranjo'] },
  naranjo: { nombre: 'Naranjo', fondo: '#ff7a1f', on: '#1d0f3a', tt: '#a84300', cl: '#ffe7d6', parecidos: ['ambar'] },
  rosado: { nombre: 'Rosado', fondo: '#ff93cb', on: '#1d0f3a', tt: '#a82a70', cl: '#ffe6f3', parecidos: ['fucsia', 'celeste', 'turquesa'] },
  fucsia: { nombre: 'Fucsia', fondo: '#c4168c', on: '#ffffff', tt: '#a80f77', cl: '#ffe0f3', parecidos: ['rosado'] },
};
const chocan = (a, b) => a === b || COLORES[a].parecidos.includes(b);
// En las pantallas: pone los colores de los dos equipos en las variables CSS (--A, --A-on… y --B, --B-on…)
let coloresPuestos = '';
function pintarColores(teams) {
  const clave = teams.A.color + teams.B.color;
  if (clave === coloresPuestos) return;
  coloresPuestos = clave;
  for (const t of ['A', 'B']) {
    const c = COLORES[teams[t].color], pon = (k, v) => document.documentElement.style.setProperty(`--${t}${k}`, v);
    pon('', c.fondo); pon('-on', c.on); pon('-tt', c.tt); pon('-cl', c.cl);
    pon('-letras', c.on === '#ffffff' ? .07 : .2); // las letras gigantes del fondo de la tele, suaves en los colores oscuros
  }
}
// A qué equipo pertenece la pantalla en este momento (su color avanza sobre el fondo): quien juega el turno, quien
// presionó, quien acaba de acertar o quien ganó. Sin nadie, el fondo queda partido por la mitad.
function dueño(S) {
  if (S.solo) return 'solo';
  const d = S.quiz || S.oculta || S.p, e = S.vf || S.cifra;
  if (S.rueda) return S.rueda.stage === 'resumen' && S.rueda.resumen ? S.rueda.resumen.team : S.rueda.turno;
  if (S.turnos) return S.turnos.stage === 'reveal' ? '' : S.turnos.turno;
  if (S.tuti) return S.tuti.turno;
  if (S.fin) return S.fin.ganador || '';
  if (d && d.buzz) return d.buzz.team;
  if (d && d.ganador) return d.ganador.team;
  const g = (d && d.gana) || (e && e.stage === 'reveal' && e.gana);
  return g && !!g.A !== !!g.B ? (g.A ? 'A' : 'B') : '';
}
// El fondo de la tele y del panel del presentador sigue al dueño de la pantalla (ver .fondo en style.css)
function escenario(S) {
  document.body.dataset.turno = dueño(S);
  document.body.dataset.fase = S.phase;
}
if (typeof module !== 'undefined') module.exports = { COLORES, chocan };
