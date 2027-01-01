# Letramanía

Juego de fiesta por equipos para jugar en la tele. La partida se ve en la tele (a través del Chromecast) y cada jugador usa su **celular como control**: escanea un QR y listo, sin instalar nada.

## Jugar por internet (sin Wi-Fi compartido y sin terminal)

Puedes publicar el juego gratis en [Render](https://render.com). Así los jugadores entran desde el celular **con datos móviles o cualquier Wi-Fi**, y no necesitas tener un computador con la terminal abierta.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/jorge733/Pasapalabra)

1. Crea una cuenta en Render entrando con tu cuenta de GitHub.
2. Presiona el botón de arriba. Render leerá el archivo `render.yaml` de este repositorio.
3. Cuando pida **`CLAVE_PRESENTADOR`**, puedes dejarla vacía (recomendado si vas a compartir el juego: cada sala ya protege a su presentador, ver [Salas](#salas-varias-partidas-a-la-vez)). Si escribes una clave, se pedirá a **todos** los presentadores, también a las personas con quienes compartas el juego.
4. Presiona **Deploy** y espera unos minutos. Render te dará una dirección como `https://letramania-xxxx.onrender.com`.
5. Para jugar: abre `…/tv` en la pantalla que vas a transmitir. La tele crea una sala y muestra su código (por ejemplo **BQWM**), el QR para los jugadores y el enlace del presentador (`…/host`), que abres en tu celular escribiendo ese código. Los jugadores escanean el QR.

Puedes compartir la dirección con otras personas: cada uno abre `…/tv` en su casa y juega en su propia sala, sin mezclarse con los demás.

Cada vez que se suban cambios a GitHub, Render actualiza el juego solo.

**Ten en cuenta (plan gratuito):**
- Si nadie usa el juego durante 15 minutos, se «duerme». La primera vez que lo abras después, tarda **alrededor de un minuto** en cargar. Abre la página de la tele un rato antes de empezar.
- Mientras se juega no se duerme.
- El historial de preguntas usadas se borra cuando Render reinicia el juego, así que a veces podrían repetirse preguntas.

**Para ver la tele sin computador:** con un celular Android, abre `…/tv` en Chrome y, en la app **Google Home**, elige tu Chromecast → **Transmitir mi pantalla**. Desde un computador, también puedes usar Chrome → ⋮ → **Transmitir… → Transmitir pestaña**, sin abrir ninguna terminal.

## Salas (varias partidas a la vez)

Cada vez que se abre la pantalla de la tele (`/tv`) se crea una **sala** con un código de 4 letras, que aparece en grande junto al QR. Cada sala tiene sus propios equipos, preguntas, reloj y puntajes, así que varios grupos pueden jugar al mismo tiempo en el mismo servidor.

- **Jugadores:** el QR ya lleva el código. Si alguien entra a `/play` sin código, el celular se lo pide.
- **Presentador:** entra a `/host` y escribe el código que sale en la tele. Se pide siempre al entrar, para no caer en otra sala; solo al recargar la misma pestaña se vuelve directo a la partida. La **primera persona** que abre el panel de una sala queda como presentador; su navegador lo recuerda. El enlace del presentador desaparece de la tele en cuanto alguien toma la sala.
- **Otro dispositivo del presentador:** si quieres manejar la partida también desde otro celular o computador, ese dispositivo pedirá el **PIN** de la sala, que se ve en el panel del presentador (junto al código). No se lo muestres a los jugadores.
- **Si se recarga la tele** o el servidor se reinicia, la tele vuelve a la misma sala (el código queda en la dirección), y los celulares se reconectan solos. Lo que no se recupera tras un reinicio del servidor es la partida en curso.
- **Si un celular pierde la conexión**, muestra «Reconectando…» y bloquea los botones hasta que vuelve, para que ningún toque se pierda o llegue tarde.
- **Salir de la sala:** cada jugador puede salir cuando quiera con el botón de la puerta, junto a su nombre en el celular. El presentador puede expulsar a alguien tocando su nombre en la tarjeta «Equipos» del panel. En los dos casos el celular se desconecta de la sala; para volver hay que escanear el QR o escribir el código.
- Las salas sin nadie conectado se borran solas a las 3 horas.
- **En casa** (sin publicar en internet), si hay una sola sala abierta, `/play` entra directamente a ella aunque no lleve el código. El presentador sí tiene que escribirlo.

## Actualizar a una versión nueva

En la carpeta del juego, con el juego detenido (`Ctrl + C`):

```bash
git pull
npm install
npm start
```

`npm install` solo hace falta cuando cambian las dependencias, pero no hace daño ejecutarlo siempre.

## Cómo se juega

Dos equipos compiten en varias pruebas cortas para ganar segundos. Después viene **La Rueda Final**, donde cada equipo juega con 100 segundos más los que haya ganado.

| Prueba | Cómo funciona | Premio |
|---|---|---|
| **Respuesta rápida** | Pregunta con 4 opciones | 8 s |
| **Verdadero o falso** | Los dos equipos responden a la vez en el celular | 3 s por acierto |
| **¿Qué fue antes?** | Dos hechos históricos: elegir cuál ocurrió primero | 3 s por acierto |
| **Letras revueltas** | Ordenar las letras para formar la palabra | 8 s |
| **Siglas** | Decir qué significan (ONU, SII, CONAF…) | 8 s |
| **Palabra oculta** | Las letras van apareciendo poco a poco | de 5 a 15 s (cuanto antes, más) |
| **Adivina la cifra** | Cada equipo escribe un número; gana el más cercano | 8 s (exacto: 12 s; empate: 5 s cada uno) |
| **¿Quién soy?** | Tres pistas, cada vez más fáciles | 12 / 8 / 5 s según las pistas usadas |
| **Adivinanzas** | Adivinanzas tradicionales | 8 s |
| **Mímica** 🤸 | Por turnos (60 s; 75 s en Kids): una persona actúa sin hablar la palabra que ve **solo en su celular** y su equipo la adivina a gritos. Cada equipo juega 2 turnos con actores distintos. Se puede pasar; si quien actúa habla, la palabra se pierde. Necesita al menos 2 personas por equipo, no sale en el modo solitario y viene desactivada | 3 s por acierto |
| **Completa el refrán** | Decir cómo termina el refrán (incluye dichos chilenos) | 8 s |
| 🇨🇱 **Letra a letra** | Por turnos: cada equipo juega solo contra el reloj (90 s) con 15 palabras que contienen dos letras dadas; una pista por palabra. Las acertadas se van apilando. Si falla o pasa, la palabra vuelve al final | 1 s por acierto |
| 🇨🇱 **Pistas que despistan** | Duelo con pulsador: un personaje, objeto o concepto secreto y hasta 5 pistas, de la más difícil a la más fácil | 5 s con la 1.ª pista, 1 s menos por cada pista más |
| 🇨🇱 **La pista musical** | Por parejas: en cada canción se enfrenta un jugador de cada equipo (van rotando solos) y solo ellos pueden presionar. El presentador pone la canción (desde Spotify, YouTube o donde quiera) y el primero que presiona «¡Lo sé!» dice cómo se llama. Si nadie la adivina, van saliendo tres pistas en la tele | 5 s con la música y la 1.ª pista, 3 s con la 2.ª, 2 s con la 3.ª |
| 🇨🇱 **Todos contra todos** | Los dos equipos completos se desafían: el presentador pone 15 canciones y cualquier jugador puede presionar. El primero que presiona «¡Lo sé!» dice quién la canta (en una de ellas, de qué película o serie es). Una sola oportunidad por canción: si fallan, si nadie presiona a tiempo o si el presentador marca «Pasapalabra», se pierde | 2 s por acierto |
| 🇨🇱 **La Memoria** | Por turnos (75 s): el equipo elige entre dos temas. Las 9 palabras aparecen de a una, de abajo hacia arriba, y se tapan: con cada palabra nueva hay que repetir toda la serie desde la primera. Con un error o un pase se vuelve a ver la palabra que faltó y se repite la serie | 1 s por cada serie completa |
| 🇨🇱 **Palabras cruzadas** | Por turnos (75 s): el equipo elige entre dos temas. Las 9 palabras están partidas en dos columnas (p. ej. SAL + MÓN); con la pista hay que juntar las dos mitades | 2 s por acierto |
| 🇨🇱 **Deletrea la palabra** | Por turnos (120 s): el presentador dice cada palabra en voz alta y hay que deletrearla. 9 palabras: 5 con deletreo normal y 4 al revés. El presentador marca «Correcto» letra por letra y cada letra aparece en la tele. Con un error se deletrea desde el inicio; no se puede pasar | 1 s (normal) / 2 s (al revés) |
| 🇨🇱 **Bachillerato** (Tuti Fruti) | Una letra por equipo, por turnos: un integrante del equipo, elegido al azar, escribe en su celular las cuatro categorías de la letra (90 s) mientras los demás le dictan, y grita «¡Basta!». Otro puede tomar el puesto con «Escribo yo» antes de que se escriba algo, o si quien escribía se desconecta; el presentador revisa y luego juega el otro equipo, con otra letra | 2 s por respuesta válida |
| 🇨🇱 **Una de cuatro** | Por turnos (45 s): pregunta con cuatro alternativas; acierte o falle, sale otra | 1 s por acierto |
| 🇨🇱 **La palabra vertical** | Un concepto y varias filas relacionadas; sus iniciales forman la palabra vertical | 5 s por fila |
| 🇨🇱 **El Quitaletras** | Letras revueltas con una de más: quitarla y formar la palabra | 8 s |
| **La Rueda Final** | Una palabra por letra (25 letras: sin K ni W). Si fallas o pasas, le toca al otro equipo, que empieza cuando el presentador pulsa **«Listo»** | Gana quien más acierte |

**Cambio de equipo:** en las pruebas por turnos y en el Bachillerato, cuando le toca al otro equipo la partida se detiene. Nada corre (ni se ven los temas o la letra) hasta que el presentador pulsa **«Dar la partida»** (tecla L). En Mímica, el primer turno también lo puede empezar quien actúa desde su celular; tras un cambio de equipo, solo el presentador.

Las marcadas con 🇨🇱 son pruebas del **Pasapalabra de Chilevisión**, con reglas basadas en el [artículo de Wikipedia del programa](https://es.wikipedia.org/wiki/Pasapalabra_(Chile)) y en el capítulo de estreno de la temporada 2026 (orden de los juegos, tiempos y segundos de cada uno), adaptadas a dos equipos con celulares. Las siete primeras son los juegos de esa temporada. Vienen desactivadas para que la partida no se alargue: actívalas una por una en el panel del presentador o con el botón **«🇨🇱 Solo las del Pasapalabra chileno»** (también hay «Solo las clásicas» y «Todas»). En las pruebas **por turnos** juega un equipo y después el otro (empieza el que tiene más segundos), como en el programa. En la tele, el equipo que juega tiene su panel a su lado (Violeta a la izquierda, Ámbar a la derecha) con sus jugadores y un reloj circular; en *Pistas que despistan* las pistas aparecen en tarjetas que se van destapando, con una escala que marca cuánto vale acertar en ese momento; y antes de la Rueda Final se muestra una tabla de **tiempo acumulado** con los segundos que ganó cada equipo en cada prueba. Su contenido está en [`contenido-pasapalabra.js`](contenido-pasapalabra.js).

En **La pista musical** el juego no trae música: el panel del presentador muestra la canción, el intérprete y botones para buscarla en Spotify o YouTube. El presentador la deja lista, la pone en un parlante (o en la tele) y presiona **«▶ Ya suena»**: desde ese momento se puede presionar «¡Lo sé!» y empiezan a salir las pistas. Cuando un equipo presiona, el presentador pausa la música; si falla, la vuelve a poner. Si no encuentra una canción, puede cambiarla con **«🔄 Otra canción»**. Hay canciones generales, chilenas y, en el modo Kids, canciones infantiles y de películas; puedes añadir las tuyas en `pistaMusical`, `pistaMusicalChile` y `pistaMusicalKids`. En La pista musical, el panel y la tele muestran qué pareja se enfrenta en cada canción; si uno de ellos se desconecta, cualquiera de su equipo puede presionar. **Todos contra todos** funciona igual (el presentador pone cada canción y presiona «▶ Ya suena»), pero abierto a todos los jugadores, sin pistas y con una sola oportunidad; sus canciones están en `todosContraTodos` y `todosContraTodosChile`, y las de película o serie en `todosContraTodosObra`. En el Bachillerato, una respuesta que empieza por la letra pero no está en las listas vale igual (sale con «?»), salvo que el presentador la rechace: durante la revisión, en su panel, puede aceptar o rechazar cada respuesta con un toque.

En la tele, el fondo son los dos equipos: violeta a la izquierda y ámbar a la derecha. Cuando un equipo juega, presiona o acierta, su color avanza sobre el del otro, así que se nota de quién es el turno desde lejos. El celular de cada jugador es del color de su equipo. El panel del presentador usa el mismo fondo, que sigue a la tele.

**Colores de los equipos.** En la sala de espera, el presentador puede elegir el color de cada equipo junto a su nombre: violeta, azul, celeste, turquesa, ámbar, naranjo, rosado o fucsia. No se puede usar el del rival ni uno muy parecido, y si el equipo no tiene nombre propio lo toma del color («Equipo Turquesa»). La revancha mantiene los colores; «Nueva partida» vuelve a violeta y ámbar. Se definen en [`public/colores.js`](public/colores.js).

Todas las pruebas tienen la misma estructura: arriba, el nombre de la prueba con unos puntitos de avance (cada ronda jugada toma el color del equipo que la ganó) y lo que vale acertar; al centro, la pregunta; y abajo, una tarjeta por equipo que muestra si puede presionar, si presionó, si falló o cuántos segundos ganó. Al revelar, *Verdadero o falso* y *¿Qué fue antes?* muestran qué eligió cada equipo, *Adivina la cifra* dibuja una recta con la respuesta y el número de cada equipo, y *Siglas* pone la palabra de cada letra. El panel del presentador muestra la misma cabecera y el estado de cada equipo.

El presentador elige en su panel qué pruebas se juegan antes de empezar. Si un equipo presiona y falla, el otro puede intentarlo.

## Modo solitario

Para jugar **una sola persona con el presentador**, elige **«👤 Solitario»** en *Modo de juego*, en el panel del presentador, antes de empezar. El jugador escanea el QR, escribe su nombre (sin elegir equipo) y el equipo toma su nombre. Las pruebas son las mismas, con estos cambios:

- Si el jugador falla, la pregunta se pierde (no hay rebote al otro equipo).
- En las pruebas por turnos juega un solo turno.
- **Adivina la cifra:** exacto 12 s; a menos de un 10 % 8 s; a menos de un 25 % 5 s.
- **La Rueda Final:** una sola rueda con 100 s más lo ganado. Si falla o pasa, sigue con la siguiente letra pendiente (las pasadas quedan en amarillo hasta responderlas); se gana completando la rueda entera sin fallos (el «bote»).

## Qué necesitas

- Un computador (Windows, Mac o Linux) conectado a la **misma Wi-Fi** que la tele y los celulares.
- [Node.js](https://nodejs.org) 18 o superior.
- Google Chrome en el computador (para enviar la pantalla al Chromecast).

## Puesta en marcha

```bash
git clone https://github.com/jorge733/Pasapalabra.git
cd Pasapalabra
npm install
npm start
```

La terminal mostrará tres direcciones, por ejemplo:

```
Tele (envía esta pestaña al Chromecast): http://192.168.1.50:3000/tv
Presentador (en tu computador):            http://192.168.1.50:3000/host
Jugadores (o escanean el QR de la tele):  http://192.168.1.50:3000/play
```

1. **Tele:** abre la dirección `/tv` en Chrome, haz clic en «Presiona para activar el sonido» y luego, en el menú ⋮ de Chrome, elige **Enviar… → tu Chromecast → Enviar pestaña**. Pon la tele en pantalla completa si te lo ofrece.
2. **Presentador:** abre `/host` en otra ventana del computador (o en un celular) y escribe el código de la tele. Desde ahí empiezas la partida, la pausas, saltas pruebas y haces de juez.
3. **Jugadores:** escanean el QR que sale en la tele, escriben su nombre y eligen equipo.

> **Windows:** la primera vez, el Firewall preguntará si Node.js puede usar la red. Marca «Redes privadas» y acepta; si no, los celulares no podrán conectarse.
>
> Si la dirección detectada no es la buena (por ejemplo, si tienes VPN), puedes indicarla tú: `HOST_IP=192.168.1.50 npm start` (en Windows PowerShell: `$env:HOST_IP="192.168.1.50"; npm start`).

## El presentador

Para jugar siempre hace falta un presentador, como en la tele. El presentador lee en voz alta las preguntas, pistas y definiciones (también se ven en la tele) y en su panel ve la respuesta correcta, que la tele solo muestra al final. Los jugadores presionan «¡Lo sé!» en el celular y responden **en voz alta**. El presentador marca **✔ Correcto**, **✘ Incorrecto**, **⏭ Paso** o **Nadie la sabe**. También puede usar el teclado: `C` correcto, `X` incorrecto, `P` paso, `N` nadie la sabe.

La tele y el panel muestran el **nombre de quien presionó**, y en su celular aparece «¡Fuiste tú!».

**Revancha.** Al terminar, **«⚔️ Revancha»** vuelve a la sala de espera con los mismos equipos, nombres y colores, y lleva el **marcador de la noche** (partidas ganadas por cada equipo). «Nueva partida» empieza de cero: borra los nombres de los equipos y el marcador.

**El final.** La tele destaca a quien más acertó, el acierto más rápido (en las pruebas con «¡Lo sé!») y la mejor prueba de cada equipo. En el celular, **«📤 Compartir resultado»** crea una imagen para mandar por WhatsApp; si se juega por la red de la casa (sin `https`), la imagen se muestra para guardarla.

**Reacciones.** Mientras no les toca, los jugadores pueden mandar emojis (👏 😂 😱 🔥 😭 ❤️) que flotan en la tele. Si distraen, se apagan en *Controles* con «Reacciones en la tele».

**¿Te equivocaste?** Arriba, junto a «Pausa», está el botón **«↶ Deshacer»**, que dice qué va a deshacer (por ejemplo «✘ Incorrecto · La Rueda Final»). Deja la partida exactamente como estaba antes de esa acción: los segundos, el turno, la letra de la rueda y el reloj. Sirve para Correcto, Incorrecto, Paso, Nadie la sabe, la revisión del Bachillerato, «Siguiente prueba» e «Ir a la Rueda», y se puede deshacer hasta 10 acciones seguidas. Después de deshacer, la partida queda en pausa para que corrijas con calma; toca «Reanudar» para seguir. También funciona con la tecla `Z`.

Consejo: abre `/host` en tu celular o en un portátil que puedas tener en la mano, para ver la respuesta sin que los jugadores la vean.

## Dificultad

- **🔥 Difícil** (por defecto): preguntas de historia, ciencia, geografía y literatura (por ejemplo, batallas de la independencia, autores chilenos, química o astronomía). La rueda mezcla dos ruedas difíciles (una general y una chilena) para que cada equipo tenga definiciones distintas.
- **🙂 Normal**: preguntas de cultura general más sencillas, buenas para jugar con niños.
- **🧒 Kids (7-12)**: preguntas pensadas para niños de 7 a 12 años en todas las pruebas: animales, el cuerpo, números, cuentos, adivinanzas clásicas, abreviaturas fáciles (TV, km, Dr.) y una rueda final con palabras conocidas. Hay más tiempo para pensar y responder, y la rueda parte con 130 segundos en vez de 100.

El contenido difícil está en la sección «NIVEL DIFÍCIL» de [`contenido.js`](contenido.js) y el de Kids en [`contenido-kids.js`](contenido-kids.js). Si una prueba no tiene suficientes preguntas de ese nivel, se completa con las normales. Los tiempos del modo Kids se cambian en `CONFIG_KIDS`, en [`server.js`](server.js).

## Temática

En el panel del presentador, antes de empezar, puedes elegir:

- **🎲 Mixto** (por defecto): mezcla preguntas generales y chilenas. La rueda final se sortea entre las generales y las chilenas, y los dos equipos reciben ruedas del mismo tipo.
- **🇨🇱 Solo Chile**: 20 preguntas, 12 palabras ocultas y 2 ruedas completas sobre Chile (comida, lugares, música, historia y chilenismos).
- **🌍 General**: cultura general, sin temática chilena.

## Variedad entre partidas

El juego **recuerda qué preguntas ya salieron** y no las repite hasta haber usado todas las de esa categoría; después vuelve a empezar. Lo guarda en el archivo `historial.json` (junto a `server.js`), así que lo recuerda aunque cierres el juego. Para empezar de cero, borra ese archivo.

La Rueda Final se arma **letra a letra**: para cada letra se elige entre todas las definiciones disponibles (de todas las ruedas del tema y la dificultad elegidos), dando una distinta a cada equipo. Así cada rueda es una combinación nueva.

Cuantas más preguntas añadas en `contenido.js`, más tardarán en repetirse.

## Personalizarlo

Todo el contenido está en [`contenido.js`](contenido.js), [`contenido-extra.js`](contenido-extra.js) y [`contenido-variedad.js`](contenido-variedad.js) (cine, música, deportes, tecnología, mitología, cocina…): preguntas, palabras ocultas y ruedas de letras, con una sección general y otra chilena (`preguntasChile`, `palabrasOcultasChile`, `ruedasChile`). Añade las tuyas siguiendo el mismo formato (por ejemplo, preguntas sobre tu familia o tus amigos). Las respuestas se comparan sin tildes ni mayúsculas, se admite una errata en palabras de 6 letras o más y puedes poner varias respuestas válidas.

Los tiempos y el número de rondas de cada prueba se cambian en `CONFIG`, al principio de [`server.js`](server.js).

Si el juego no reconoce una respuesta válida (un sinónimo, por ejemplo), el presentador puede presionar **«Dar por buena la última respuesta»**.

## Estructura

| Archivo | Qué es |
|---|---|
| `server.js` | Servidor (Express + Socket.IO): salas, lógica de la partida y reloj |
| `contenido.js` | Preguntas, palabras y ruedas |
| `contenido-variedad.js` | Más preguntas de temas variados para todas las pruebas y niveles |
| `contenido-kids.js` | Contenido del modo Kids (7 a 12 años) |
| `contenido-pasapalabra.js` | Contenido de las pruebas del Pasapalabra chileno |
| `contenido-mas.js` | Más contenido para Letra a letra, Palabras cruzadas, La Memoria, La palabra vertical, Una de cuatro y Tuti Fruti (general, Chile, Difícil y Kids) |
| `contenido-nuevo.js` | Más adivinanzas (incluidas chilenas, en `adivinanzasChile`), refranes, siglas, Quitaletras, Pistas que despistan, contenido Kids y Difícil para las pruebas por turnos, categorías nuevas del Bachillerato, dos ruedas Kids y más canciones para La pista musical y Todos contra todos |
| `contenido-ampliado.js` | Más tableros para Letra a letra, Palabras cruzadas, La Memoria y La palabra vertical; más Tuti Fruti y Pistas que despistan; más contenido Difícil (Quitaletras, Una de cuatro, ¿Quién soy?, refranes, palabras ocultas y letras revueltas) y Kids chileno |
| `contenido-ruedas2.js` | 16 ruedas finales más: Difícil, Difícil Chile, Kids, Kids Chile, generales y chilenas (una de chilenismos) |
| `contenido-clasicas3.js` | Tercera tanda para las pruebas clásicas (Respuesta rápida, Verdadero o falso, ¿Qué fue antes?, Letras revueltas, Siglas, Palabra oculta, Adivina la cifra, ¿Quién soy?, Adivinanzas y refranes), en todos los niveles y temáticas |
| `contenido-pasapalabra3.js` | Tercera tanda para las pruebas del Pasapalabra chileno, con niveles nuevos: Pistas que despistan y Quitaletras Kids, y tableros de Chile Difícil |
| `contenido-canciones3.js` | Más canciones para La pista musical y Todos contra todos (general, Chile, Kids y películas o series) |
| `contenido-ruedas3.js` | 21 ruedas finales más, escritas letra por letra |
| `contenido-mimica.js` | Palabras de Mímica por categoría (general, Chile, Difícil y Kids) |
| `public/index.html`, `inicio.css`, `inicio.js` | Página principal: presenta el juego, deja probar la rueda y lleva a la tele, al celular y al panel. Tiene música de fondo suave (`audio/sala.wav`), que parte con el primer toque y se apaga con el botón de la esquina (sus capturas están en `public/img/`) |
| `public/tv.html`, `tv.css` | Pantalla de la tele |
| `public/audio/` | Música y efectos de sonido (`efectos/`). Los efectos se generan con `npm run efectos` (requiere ffmpeg) |
| `public/play.html`, `play.css` | Control del celular |
| `public/host.html`, `host.css` | Panel del presentador |
| `public/style.css` | Colores de los equipos, tipografías y piezas comunes de las tres pantallas |
| `public/colores.js` | Colores que pueden usar los equipos |
| `public/iconos.js` | Íconos (de [Lucide](https://lucide.dev), licencia ISC): cambia los emoji de la interfaz por dibujos que se ven igual en cualquier tele o celular |
| `public/fuentes/` | Tipografías Titan One y Nunito (licencia OFL), incluidas para que funcionen sin internet |
