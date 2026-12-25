/* Compatibilidad con navegadores de teles antiguas (p. ej. Samsung 2021 = Chromium 76, 2020 = Chromium 69, 2019 = Chromium 63).
   Va antes que los demás scripts porque agrega funciones que les faltan a esos navegadores.
   No reconocen «gap» en las cajas flex: se detecta y se reemplaza por márgenes, leyendo las reglas de las hojas de estilo.
   En navegadores actuales no hace nada. Este archivo y los scripts de tv.html no deben usar ??, ?. ni ??=. */
if (typeof globalThis === 'undefined') window.globalThis = window;
if (!Object.fromEntries) Object.fromEntries = function (pares) {
  var o = {};
  Array.from(pares).forEach(function (p) { o[p[0]] = p[1]; });
  return o;
};
/* Si el juego no alcanza a mostrar nada, se ve el error en pantalla (en una tele no hay consola) */
window.addEventListener('error', function (e) {
  var m = document.getElementById('main');
  if (!m || m.children.length || !e.message) return;
  var d = document.createElement('div');
  d.style.cssText = 'background:#fff;color:#1d0f3a;border-radius:3vmin;padding:4vmin;max-width:80vw;font:700 3vmin sans-serif';
  d.textContent = 'Este navegador no pudo abrir el juego. Error: ' + e.message + ' (línea ' + e.lineno + ') · ' + navigator.userAgent;
  m.appendChild(d);
});
(function () {
  var caja = document.createElement('div');
  caja.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
  caja.appendChild(document.createElement('div')); caja.appendChild(document.createElement('div'));
  document.body.appendChild(caja);
  var tieneGap = caja.scrollHeight === 1;
  document.body.removeChild(caja);
  if (tieneGap) return;
  var out = [];
  function agregar(sel, sufijo, css) {
    out.push(sel.split(',').map(function (s) { return s.trim() + sufijo; }).join(',') + '{' + css + '}');
  }
  [].forEach.call(document.styleSheets, function (hoja) {
    var reglas;
    try { reglas = hoja.cssRules; } catch (e) { return; } // hojas de otro dominio (Google Fonts)
    [].forEach.call(reglas, function (r) {
      var st = r.style;
      if (!st || !/flex/.test(st.display)) return;
      var junto = (st.getPropertyValue('gap') || st.getPropertyValue('grid-gap')).trim();
      // con var() o calc() el valor puede venir solo en la propiedad abreviada
      var partes = /\(/.test(junto) ? [junto] : junto.split(/\s+/);
      var fila = st.getPropertyValue('row-gap') || st.getPropertyValue('grid-row-gap') || partes[0], col = st.getPropertyValue('column-gap') || st.getPropertyValue('grid-column-gap') || partes[1] || partes[0];
      if (!col || col === 'normal') return;
      var sel = r.selectorText;
      if (/column/.test(st.flexDirection)) { agregar(sel, '>*+*', 'margin-top:' + fila); return; }
      if (st.flexWrap === 'wrap' && st.justifyContent === 'center') {
        agregar(sel, '>*', 'margin:calc(' + fila + '/2) calc(' + col + '/2)');
        return;
      }
      agregar(sel, '>*+*', 'margin-left:' + col);
      // un ícono seguido de texto suelto: el texto no es un elemento, así que el margen va en el ícono
      agregar(sel, '>.ico-svg', 'margin-right:' + col);
      agregar(sel, '>.ico-svg+*', 'margin-left:0');
    });
  });
  // listas de jugadores largas: pasan de columna a filas
  out.push('.equipo ul.muchos>li{margin:0 1.1vmin 1.1vmin 0}');
  // etiqueta seguida de texto suelto (o al revés): el margen va en la etiqueta
  out.push('.badgeP>i,.pistaP>small{margin-right:1.4vmin}#reloj>.ico-svg+small{margin-left:1.4vmin}.bley .ic{margin-right:.8vmin}');
  var estilo = document.createElement('style');
  estilo.textContent = out.join('\n');
  document.head.appendChild(estilo);
})();
