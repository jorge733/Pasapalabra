// Más contenido para las pruebas y niveles que tenían menos preguntas: Adivinanzas (ahora también chilenas),
// Completa el refrán, Siglas, El Quitaletras, ¿Quién soy?, Pistas que despistan, Kids (¿Qué fue antes?,
// Adivina la cifra, Verdadero o falso, Respuesta rápida), Letra a letra, Palabras cruzadas, La Memoria,
// La palabra vertical, Bachillerato, dos ruedas Kids nuevas y más canciones para La pista musical y Todos contra todos. Se suma al resto desde contenido.js.
// «…Chile» es la temática chilena; «…Dificil» y «…Kids», el contenido propio de esos niveles.

const L = (letra, tipo, pista, ...respuestas) => ({ letra, tipo, pista, respuestas });
const A = (texto, ...respuestas) => ({ texto, respuestas });
const R = (inicio, ...finales) => ({ inicio, finales });
const S = (sigla, ...respuestas) => ({ sigla, respuestas });
const Q = (pista, palabra, sobra) => ({ pista, palabra, sobra });
const W = (pistas, ...respuestas) => ({ pistas, respuestas });
const VF = (texto, v) => ({ texto, v });
const AN = (a, anioA, b, anioB) => ({ a, anioA, b, anioB, antes: Number(anioA) < Number(anioB) ? 'a' : 'b' });
const P = (pista, palabra, ...otras) => (otras.length ? { pista, palabra, otras } : { pista, palabra });
const X = (pista, a, b, ...otras) => ({ pista, partes: [a, b], otras });
const M = (emoji, nombre, ...otras) => ({ emoji, nombre, otras });
const F = (pista, ...respuestas) => ({ pista, respuestas });

// ---------------------------------------------------------------- Adivinanzas
exports.adivinanzas = [
  A('Blanco fue mi nacimiento, verde mi niñez, colorada mi juventud y negra mi vejez.', 'mora', 'la mora', 'zarzamora'),
  A('Tengo la cabeza roja y el cuerpo de madera; si me raspas, me enciendo.', 'fósforo', 'cerilla', 'cerillo'),
  A('¿Qué cosa es que, cuanto más seca, más moja?', 'toalla', 'la toalla'),
  A('Me meten cartas por la boca, pero no sé leer.', 'buzón', 'el buzón'),
  A('Soy un palito muy derechito y encima de la frente tengo un mosquito.', 'i', 'la i', 'letra i'),
  A('Estoy en el mar y no me mojo, en las brasas y no me quemo, en el aire y no me caigo, y me tienes en tus brazos.', 'a', 'la a', 'letra a'),
  A('Tengo copa y no soy árbol, tengo ala y no soy pájaro.', 'sombrero', 'el sombrero'),
  A('Dos hermanos sonrosados, juntos en silencio, que siempre tienen que separarse para poder hablar.', 'labios', 'los labios'),
  A('Cae de la torre y no se mata; cae al agua y se desbarata.', 'papel', 'el papel'),
  A('Doy la vuelta al mundo sin moverme de mi rincón.', 'sello', 'estampilla', 'la estampilla', 'el sello'),
  A('Tiene cama y no duerme, tiene boca y no habla, y corre sin tener pies.', 'río', 'el río'),
];
exports.adivinanzasChile = [
  A('Crujiente y calentita salgo de la panadería, y me puedes partir en cuatro pedacitos.', 'marraqueta', 'pan batido', 'pan francés'),
  A('Me enrollan con una cuerda, me lanzan al suelo y bailo girando sobre mi punta.', 'trompo', 'peonza'),
  A('Soy bebida y soy comida: trigo en el fondo, duraznos secos y jugo dulce; en el verano me venden en el cerro.', 'mote con huesillo', 'mote con huesillos'),
  A('Llevo chupalla y manta, ando a caballo, y en septiembre bailo cueca con pañuelo.', 'huaso', 'el huaso'),
  A('Soy de piedra volcánica, tengo una cabeza enorme y le doy la espalda al mar en Rapa Nui.', 'moái', 'moai', 'el moái'),
  A('Soy el ciervo más chico del mundo y me escondo en los bosques del sur.', 'pudú', 'el pudú'),
  A('Negro con collar blanco, planeo sobre la cordillera y estoy en el escudo.', 'cóndor', 'el cóndor'),
  A('Tengo forma de cono, a veces echo humo y fuego, y en Chile hay cientos como yo.', 'volcán', 'el volcán'),
  A('Me hacen con harina y zapallo, me fríen redondita, y si llueve me pasan por chancaca.', 'sopaipilla', 'sopaipillas', 'sopaipilla pasada'),
  A('Tengo hojas grandes como paraguas, crezco en el sur, y con ellas se tapa el curanto.', 'nalca', 'la nalca'),
  A('Soy chiquita y colorada con puntitos negros; en otros países me dicen mariquita.', 'chinita', 'la chinita', 'mariquita'),
  A('En el norte me llamaron «oro blanco», y en las oficinas de la pampa me sacaban de la tierra.', 'salitre', 'el salitre'),
  A('Me preparan con harina tostada, agua o leche y azúcar, y me toman en el campo para el frío.', 'ulpo', 'el ulpo'),
];
exports.adivinanzasKids = [
  A('Tengo cuatro patas y respaldo, pero no camino ni me acuesto: solo sirvo para sentarse.', 'silla', 'la silla'),
  A('Soy redonda, reboto y salto, y en el fútbol todos me patean.', 'pelota', 'la pelota', 'balón'),
  A('Camino muy lento, llevo un caparazón en la espalda y vivo muchos años.', 'tortuga', 'la tortuga'),
  A('Tengo dientes, pero no muerdo: con ellos te ordeno el pelo.', 'peine', 'el peine'),
  A('Tiene ojos de gato, orejas de gato y bigotes de gato, pero no es gato.', 'gata', 'la gata'),
  A('Bajo del cielo en gotitas, mojo los paraguas y riego las plantas.', 'lluvia', 'la lluvia'),
  A('Tengo cuatro patas, manchas blancas y negras, digo «muu» y te doy leche.', 'vaca', 'la vaca'),
  A('Verde por fuera, roja por dentro y con semillitas negras; me comen en verano.', 'sandía', 'la sandía'),
];

// ---------------------------------------------------------------- Completa el refrán
exports.refranes = [
  R('No hay mal que dure…', 'cien años', '100 años'),
  R('Más vale maña…', 'que fuerza'),
  R('Cada loco…', 'con su tema'),
  R('Del árbol caído…', 'todos hacen leña'),
  R('Las apariencias…', 'engañan'),
  R('No dejes para mañana…', 'lo que puedas hacer hoy', 'lo que puedes hacer hoy'),
  R('Quien calla…', 'otorga'),
  R('Dios los cría…', 'y ellos se juntan'),
  R('En la variedad…', 'está el gusto'),
  R('Un grano no hace granero…', 'pero ayuda al compañero'),
];
exports.refranesChile = [
  R('El que tiene más saliva…', 'come más pan'),
  R('A otro perro…', 'con ese hueso'),
  R('Hay que arar…', 'con los bueyes que se tiene', 'con los bueyes que hay', 'con los bueyes que se tienen'),
  R('Chancho limpio…', 'nunca engorda'),
  R('Se juntó el hambre…', 'con las ganas de comer'),
  R('El que nace pa\' maceta…', 'no pasa del corredor', 'no sale del corredor'),
  R('El que tiene tienda…', 'que la atienda', 'que la atienda y si no que la venda'),
  R('Juntos, pero no…', 'revueltos'),
];
exports.refranesChileDificil = [
  R('De noche, todos los gatos…', 'son pardos', 'son negros'),
  R('Buscarle la quinta pata…', 'al gato'),
  R('Echarle la culpa…', 'al empedrado'),
  R('El que se quema con leche…', 've una vaca y llora'),
  R('Tanto va el cántaro al agua…', 'que al fin se rompe', 'que se rompe'),
  R('En el país de los ciegos…', 'el tuerto es rey'),
  R('No hay peor sordo…', 'que el que no quiere oír', 'que el que no quiere escuchar'),
];
exports.refranesChileKids = [
  R('Se juntó el hambre…', 'con las ganas de comer'),
  R('Juntos, pero no…', 'revueltos'),
  R('A otro perro…', 'con ese hueso'),
  R('El que se quema con leche…', 've una vaca y llora'),
];

// ---------------------------------------------------------------- Siglas
exports.siglas = [
  S('OIT', 'organización internacional del trabajo'),
  S('OMC', 'organización mundial del comercio'),
  S('OCDE', 'organización para la cooperación y el desarrollo económicos', 'organización para la cooperación y el desarrollo económico'),
  S('DNI', 'documento nacional de identidad'),
  S('UNAM', 'universidad nacional autónoma de méxico'),
  S('TAC', 'tomografía axial computarizada', 'tomografía axial computada'),
];
exports.siglasChile = [
  S('MOP', 'ministerio de obras públicas'),
  S('ISAPRE', 'institución de salud previsional', 'instituciones de salud previsional'),
  S('CONADI', 'corporación nacional de desarrollo indígena'),
  S('SENCE', 'servicio nacional de capacitación y empleo'),
  S('SERNATUR', 'servicio nacional de turismo'),
];
exports.siglasKids = [
  S('Sr.', 'señor'),
  S('etc.', 'etcétera'),
  S('min', 'minuto', 'minutos'),
  S('a. m.', 'antes del mediodía', 'antes de mediodía', 'ante meridiem'),
];

// ---------------------------------------------------------------- El Quitaletras
exports.quitaletras = [
  Q('Insecto', 'mariposa', 'l'), Q('Animal', 'elefante', 'r'), Q('Lugar', 'biblioteca', 'n'), Q('Dulce', 'chocolate', 'r'),
  Q('Aparato', 'teléfono', 'r'), Q('Animal extinto', 'dinosaurio', 't'), Q('Verdura', 'zanahoria', 'b'), Q('Objeto', 'paraguas', 'l'),
];
exports.quitaletrasChile = [
  Q('Masa frita', 'sopaipilla', 'r'), Q('Ciudad puerto', 'Valparaíso', 'n'), Q('Ciudad', 'Rancagua', 'e'),
  Q('Comida de Chiloé', 'curanto', 'l'), Q('Ciudad del norte', 'Antofagasta', 'r'), Q('Salsa', 'pebre', 'l'),
];
exports.quitaletrasDificil = [
  Q('Biología', 'fotosíntesis', 'l'), Q('Política', 'democracia', 't'), Q('Historia', 'renacimiento', 'l'),
  Q('Geometría', 'hipotenusa', 'r'), Q('Astronomía', 'constelación', 'u'), Q('Ciencia', 'arqueología', 't'),
];
exports.quitaletrasChileDificil = [
  Q('Estrecho del sur', 'Magallanes', 't'), Q('Volcán', 'Lonquimay', 'e'), Q('Ciudad del sur', 'Coyhaique', 'r'),
  Q('Toqui mapuche', 'Caupolicán', 'e'), Q('Volcán del norte', 'Parinacota', 'l'), Q('Región del norte', 'Tarapacá', 'n'),
];

// ---------------------------------------------------------------- ¿Quién soy?
exports.quienSoyKids = [
  W(['Vivo en el mar, pero no soy un pez', 'Respiro por un agujero en la cabeza', 'Soy juguetón e inteligente y salto fuera del agua'], 'delfín', 'el delfín'),
  W(['Viví hace millones de años', 'Algunos de los míos eran enormes', 'El tiranosaurio es uno de los míos'], 'dinosaurio', 'el dinosaurio'),
  W(['Tengo dos ruedas', 'Me mueves con los pies', 'Tengo pedales y manubrio'], 'bicicleta', 'la bicicleta', 'bici'),
  W(['Soy de nieve', 'Me hacen los niños en invierno', 'Tengo nariz de zanahoria'], 'mono de nieve', 'muñeco de nieve'),
];
exports.quienSoyChileKids = [
  W(['Soy un animal muy pequeño', 'Vivo en los bosques del sur', 'Soy el ciervo más chico del mundo'], 'pudú', 'el pudú'),
  W(['Soy un personaje de historieta', 'Vivo en Pelotillehue', 'Soy un cóndor y cuando me caigo digo «¡Plop!»'], 'condorito'),
  W(['Me comen mucho en septiembre', 'Me rellenan de pino: carne, cebolla, huevo y aceituna', 'Tengo forma de media luna'], 'empanada', 'la empanada'),
  W(['Estoy hecho de piedra', 'Vivo en una isla en medio del océano Pacífico', 'Soy una gran figura con cabeza enorme de Rapa Nui'], 'moái', 'moai', 'el moái'),
  W(['Soy un títere', 'Leo las noticias', 'Soy el presentador de «31 minutos»'], 'tulio triviño', 'tulio'),
];

// ---------------------------------------------------------------- Pistas que despistan (de la más difícil a la más fácil)
exports.pistasQueDespistan = [
  W(['Mi verdadero nombre es Edson', 'Gané tres Mundiales', 'Me llamaban «O Rei»', 'Jugué casi toda mi carrera en el Santos', 'Soy el futbolista brasileño más famoso de la historia'], 'pelé'),
  W(['Me alejo de la Tierra unos 4 cm cada año', 'Muevo las mareas', 'Siempre muestro la misma cara', 'Neil Armstrong me pisó en 1969', 'Soy el satélite de la Tierra'], 'luna', 'la luna'),
  W(['Me regalaron desde Francia', 'Mi estructura interior la diseñó el mismo ingeniero de una torre famosa', 'Llevo una corona con siete puntas', 'Sostengo una antorcha', 'Estoy en la entrada de Nueva York'], 'estatua de la libertad', 'la estatua de la libertad'),
  W(['Una de mis versiones lleva el nombre de una reina', 'Nací en Nápoles', 'Me cortan en triángulos', 'Me cubren con salsa de tomate y queso', 'Me hornean redonda y me piden a domicilio'], 'pizza', 'la pizza'),
  W(['Una leyenda dice que un pastor etíope me descubrió gracias a sus cabras', 'Brasil es mi mayor productor', 'Antes de usarme, me tuestan y me muelen', 'Me sirven expreso, cortado o con leche', 'Tengo cafeína y te despierto en la mañana'], 'café', 'el café'),
];
exports.pistasQueDespistanChile = [
  W(['Me venden en carritos en el cerro San Cristóbal', 'Llevo trigo pelado', 'Llevo duraznos deshidratados', 'Me sirven bien helado', 'Soy la bebida chilena del verano'], 'mote con huesillo', 'mote con huesillos'),
  W(['Me apodaron «Bam Bam»', 'Jugué en el Real Madrid y en el Inter', 'Usé la camiseta «1+8»', 'Formé la dupla «Za-Sa» con Marcelo Salas', 'Fui goleador de la selección chilena'], 'iván zamorano', 'zamorano'),
  W(['Me llaman «la Joya del Pacífico»', 'Tengo ascensores centenarios', 'Aquí está el Congreso Nacional', 'Neruda tuvo aquí su casa La Sebastiana', 'Soy el gran puerto de la región que lleva mi nombre'], 'valparaíso', 'valpo'),
];

// ---------------------------------------------------------------- Modo Kids: Respuesta rápida, Verdadero o falso, ¿Qué fue antes?, Adivina la cifra
exports.preguntasChileKids = [
  { pregunta: '¿Qué animal es Juan Carlos Bodoque, de «31 minutos»?', opciones: ['Un conejo', 'Un perro', 'Un gato', 'Un ratón'] },
  { pregunta: '¿En qué isla chilena hay iglesias de madera y casas sobre palafitos?', opciones: ['Chiloé', 'Isla de Pascua', 'Juan Fernández', 'Isla Mocha'] },
  { pregunta: '¿Cómo se llama el pan chileno que se separa en cuatro pedazos?', opciones: ['Marraqueta', 'Hallulla', 'Dobladita', 'Coliza'] },
  { pregunta: '¿Qué cordillera se ve desde Santiago?', opciones: ['Los Andes', 'Los Alpes', 'El Himalaya', 'Los Pirineos'] },
  { pregunta: '¿Qué animal es el chungungo?', opciones: ['Una nutria de mar', 'Un pájaro', 'Un pez', 'Un insecto'] },
  { pregunta: '¿Cómo se llama la moneda de Chile?', opciones: ['Peso', 'Dólar', 'Euro', 'Sol'] },
];
exports.verdaderoFalsoChileKids = [
  VF('El huemul aparece en el escudo de Chile.', true),
  VF('El desierto de Atacama es uno de los lugares más secos del mundo.', true),
  VF('El copihue es un pájaro chileno.', false),
  VF('En Valparaíso hay ascensores que suben los cerros.', true),
  VF('Santiago está a la orilla del mar.', false),
  VF('El pudú es el ciervo más grande del mundo.', false),
  VF('En 1962 se jugó un Mundial de fútbol en Chile.', true),
];
exports.queFueAntesKids = [
  AN('Primer libro impreso por Gutenberg', '1455', 'Llegada de Colón a América', '1492'),
  AN('Estreno de «El rey león»', '1994', 'Estreno de «Shrek»', '2001'),
  AN('Primer iPhone', '2007', 'Primeros juegos de Pokémon', '1996'),
  AN('Primeros Juegos Olímpicos modernos', '1896', 'Primer Mundial de fútbol', '1930'),
  AN('Primer vuelo en avión', '1903', 'Primer automóvil a gasolina', '1886'),
];
exports.queFueAntesChileKids = [
  AN('Primera Teletón', '1978', 'Llegada del ser humano a la Luna', '1969'),
  AN('Estreno de «31 minutos»', '2003', 'Mundial de fútbol en Chile', '1962'),
  AN('Independencia de Chile', '1818', 'Invención del teléfono', '1876'),
  AN('Combate Naval de Iquique', '1879', 'Fundación de Santiago', '1541'),
  AN('Terremoto de Valdivia', '1960', 'Chile gana su primera Copa América', '2015'),
  AN('Pablo Neruda gana el Premio Nobel', '1971', 'Gabriela Mistral gana el Premio Nobel', '1945'),
  AN('Inauguración del Metro de Santiago', '1975', 'Primera Teletón', '1978'),
];
exports.cifrasChileKids = [
  { pregunta: '¿En qué año se jugó el Mundial de fútbol en Chile?', respuesta: 1962, unidad: '' },
  { pregunta: '¿Cuántos años de independencia cumplió Chile en 2018 (el Bicentenario)?', respuesta: 200, unidad: 'años' },
  { pregunta: '¿Cuántos pisos tiene la Gran Torre Santiago (Costanera Center)?', respuesta: 62, unidad: 'pisos' },
  { pregunta: '¿Cuántos kilómetros de largo mide Chile continental, aproximadamente?', respuesta: 4300, unidad: 'km' },
  { pregunta: '¿Cuántas horas suele durar la Teletón?', respuesta: 27, unidad: 'horas' },
  { pregunta: '¿Cuántos moáis hay en Isla de Pascua, aproximadamente?', respuesta: 900, unidad: 'moáis' },
];

// ---------------------------------------------------------------- Letra a letra (15 palabras que contienen las dos letras)
exports.letraALetraKids = [
  { letras: 'CA', palabras: [
    P('Lugar donde vives con tu familia', 'casa'), P('Animal que da leche y hace «muu»', 'vaca'), P('Animal que relincha y se puede montar', 'caballo'),
    P('Animalito lento que lleva su casa a cuestas', 'caracol'), P('Cubierto para tomar la sopa', 'cuchara'), P('Animal marino que aplaude con sus aletas', 'foca'),
    P('Bolsa que llevas al colegio en la espalda', 'mochila'), P('Dulce hecho con cacao', 'chocolate'), P('Lugar de la casa donde se prepara la comida', 'cocina'),
    P('Navega sobre el agua', 'barco', 'bote'), P('Insecto que zumba y se posa en la comida', 'mosca'), P('Mueble donde duermes', 'cama'),
    P('Prenda que te pones en el pie antes del zapato', 'calcetín', 'calcetines'), P('Parte de la cabeza donde están los ojos, la nariz y la boca', 'cara'), P('Animal con rayas blancas y negras', 'cebra')] },
  { letras: 'RO', palabras: [
    P('Mascota que ladra', 'perro'), P('Animal con cuernos, el macho de la vaca', 'toro'), P('Pájaro de colores que puede repetir palabras', 'loro'),
    P('Animal pequeño que come queso', 'ratón'), P('Máquina que se mueve sola y a veces parece una persona', 'robot'), P('Aparato que marca la hora', 'reloj'),
    P('Metal amarillo y valioso de los tesoros', 'oro'), P('Flor con espinas', 'rosa'), P('Color de las frutillas y los tomates', 'rojo'),
    P('Instrumento que se toca con palillos', 'tambor'), P('Reptil gigante que vivió hace millones de años', 'dinosaurio'), P('Animal lento con caparazón', 'tortuga'),
    P('Parte del cuerpo con la que oyes', 'oreja'), P('Persona que apaga incendios', 'bombero'), P('Lo que recibes en tu cumpleaños', 'regalo')] },
];
exports.letraALetraDificil = [
  { letras: 'CT', palabras: [
    P('Iglesia principal de una diócesis, sede del obispo', 'catedral'), P('Autor de «Don Quijote de la Mancha»', 'Cervantes'),
    P('Las placas ___ explican los terremotos', 'tectónicas', 'tectónica'), P('Océano que separa América de Europa y África', 'Atlántico'),
    P('Compositor ruso de «El lago de los cisnes»', 'Tchaikovski', 'chaikovski', 'tchaikovsky'), P('Cuerpo celeste con cola, como el Halley', 'cometa'),
    P('Última reina del Egipto ptolemaico', 'Cleopatra'), P('Ciudad que cayó ante los otomanos en 1453', 'Constantinopla'),
    P('Partícula subatómica de carga negativa', 'electrón'), P('Filósofo ateniense condenado a beber cicuta', 'Sócrates'),
    P('Planta del desierto con espinas', 'cactus'), P('Construcción romana para llevar agua a las ciudades', 'acueducto'),
    P('Emperador azteca a la llegada de los españoles', 'Moctezuma'), P('Conquistador español que derrotó a los aztecas', 'Cortés', 'hernán cortés'),
    P('Desierto no polar más árido del mundo', 'Atacama')] },
  { letras: 'MN', palabras: [
    P('Obra pública levantada para recordar a una persona o un hecho', 'monumento'), P('Navegante cuya expedición dio la primera vuelta al mundo', 'Magallanes'),
    P('Líder sudafricano, Nobel de la Paz en 1993', 'Mandela'), P('Pintor impresionista de «Los nenúfares»', 'Monet'),
    P('Orgánulo celular que produce la energía de la célula', 'mitocondria'), P('Monstruo mitad hombre y mitad toro del laberinto de Creta', 'Minotauro'),
    P('El río más caudaloso del mundo', 'Amazonas'), P('Químico ruso que ordenó la tabla periódica', 'Mendeléiev', 'mendeleiev', 'mendeleyev'),
    P('Capa delgada que envuelve la célula', 'membrana'), P('Isla de Nueva York donde está Wall Street', 'Manhattan'),
    P('País asiático de Gengis Kan', 'Mongolia'), P('Galaxia vecina de la Vía Láctea', 'Andrómeda'),
    P('Texto escrito a mano', 'manuscrito'), P('Pensador francés de la separación de los poderes del Estado', 'Montesquieu'),
    P('Inflamación de los pulmones', 'neumonía')] },
];
exports.letraALetraChile = [
  { letras: 'PT', palabras: [
    P('Capital de la región de Los Lagos', 'Puerto Montt'), P('Plato de verano con pino y pasta de choclo, gratinado al horno', 'pastel de choclo'),
    P('Pueblo altiplánico, puerta de entrada al Parque Nacional Lauca', 'Putre'), P('Región austral que Chile comparte con Argentina', 'Patagonia'),
    P('Trago, en chileno', 'copete'), P('Contacto que te ayuda a conseguir un trabajo, en chileno', 'pituto'),
    P('Fiesta de Rapa Nui que se celebra en febrero', 'Tapati', 'tapati rapa nui'), P('Lo que en otros países llaman aguacate', 'palta'),
    P('Capitán de la Esmeralda en el Combate Naval de Iquique', 'Prat', 'arturo prat'), P('Diego ___: ministro clave del gobierno conservador del siglo XIX', 'Portales'),
    P('Capital de la región de Magallanes', 'Punta Arenas'), P('Parque nacional de la Patagonia famoso por sus tres torres de granito', 'Torres del Paine'),
    P('Volcán nevado que se refleja en el lago Chungará', 'Parinacota'), P('Trozos de masa cocidos en caldo, también llamados pancutras', 'pantrucas', 'pantruca', 'pancutras'),
    P('Volcán de más de 6.500 metros en la cordillera, frente a Santiago', 'Tupungato')] },
];

// ---------------------------------------------------------------- Palabras cruzadas (9 palabras partidas en dos)
exports.palabrasCruzadasDificil = [
  { tema: 'Filósofos', palabras: [
    X('Maestro de Platón, condenado a beber cicuta', 'sócra', 'tes'), X('Autor de «La República» y del mito de la caverna', 'pla', 'tón'),
    X('Preceptor de Alejandro Magno', 'aris', 'tóteles'), X('«Pienso, luego existo»', 'des', 'cartes'),
    X('Filósofo alemán de «Así habló Zaratustra»', 'nietz', 'sche', 'nietzche'), X('Filósofo holandés, autor de la «Ética»', 'spi', 'noza'),
    X('Pensador chino cuyas enseñanzas guiaron a China por siglos', 'confu', 'cio'), X('Florentino autor de «El príncipe»', 'maquia', 'velo'),
    X('Autor de «El contrato social»', 'rous', 'seau')] },
  { tema: 'Astronomía', palabras: [
    X('Gran sistema de estrellas, como la Vía Láctea', 'gala', 'xia'), X('Nube de gas y polvo donde nacen las estrellas', 'nebu', 'losa'),
    X('Grupo de estrellas que forma una figura, como Orión', 'conste', 'lación'), X('Cuerpo rocoso que orbita el Sol; muchos están entre Marte y Júpiter', 'aste', 'roide'),
    X('Cuerpo helado que forma una cola al acercarse al Sol', 'co', 'meta'), X('Cuando un astro tapa a otro', 'eclip', 'se'),
    X('Cuerpo que gira alrededor de un planeta', 'saté', 'lite'), X('Trayectoria de un astro alrededor de otro', 'órbi', 'ta'),
    X('Explosión de una estrella al final de su vida', 'super', 'nova')] },
];
exports.palabrasCruzadasKids = [
  { tema: 'Animales del mar', palabras: [
    X('El animal más grande del mundo', 'ba', 'llena'), X('Nada muy rápido y salta fuera del agua', 'del', 'fín'),
    X('Pez con muchos dientes afilados', 'tibu', 'rón'), X('Tiene ocho brazos con ventosas', 'pul', 'po'),
    X('Es transparente y puede picar', 'me', 'dusa'), X('Camina de lado y tiene tenazas', 'cangre', 'jo', 'jaiba'),
    X('Tiene caparazón y pone huevos en la arena', 'tortu', 'ga'), X('Ave que no vuela y nada en aguas frías', 'pin', 'güino'),
    X('Aplaude con sus aletas', 'fo', 'ca', 'lobo marino')] },
  { tema: 'Comidas ricas', palabras: [
    X('Masa redonda con queso y tomate', 'pi', 'zza'), X('Carne entre dos panes', 'hambur', 'guesa'),
    X('Postre frío que se come en cono', 'he', 'lado'), X('Masa fina que se rellena con manjar', 'pan', 'queque'),
    X('Dulce crujiente que se moja en la leche', 'galle', 'ta'), X('Pan con algo entremedio', 'sánd', 'wich', 'sanguche'),
    X('Dulce hecho de cacao', 'choco', 'late'), X('Lo que se come en los cumpleaños con velas encima', 'tor', 'ta', 'pastel'),
    X('Hot dog chileno con palta, tomate y mayo', 'com', 'pleto')] },
];

// ---------------------------------------------------------------- La Memoria (9 elementos)
exports.memoriaDificil = [
  { tema: 'Instrumentos', elementos: [M('🎻', 'violín', 'viola'), M('🎺', 'trompeta'), M('🎷', 'saxofón', 'saxo'), M('🥁', 'tambor', 'batería'),
    M('🪗', 'acordeón'), M('🪕', 'banjo'), M('🎸', 'guitarra'), M('🎹', 'piano', 'teclado'), M('🪈', 'flauta', 'quena')] },
  { tema: 'El espacio', elementos: [M('🌙', 'luna'), M('☀️', 'sol'), M('⭐', 'estrella'), M('🪐', 'saturno', 'planeta'), M('☄️', 'cometa', 'meteorito'),
    M('🚀', 'cohete'), M('🛸', 'ovni', 'platillo volador'), M('🛰️', 'satélite'), M('👨‍🚀', 'astronauta')] },
];
exports.memoriaKids = [
  { tema: 'La playa', elementos: [M('🌊', 'ola', 'mar'), M('🐚', 'concha', 'caracola'), M('🦀', 'cangrejo', 'jaiba'), M('⛱️', 'quitasol', 'sombrilla'),
    M('🏄', 'surf', 'tabla'), M('🍦', 'helado'), M('🩴', 'chalas', 'ojotas', 'chancletas', 'sandalias'), M('🕶️', 'lentes', 'anteojos', 'gafas'), M('🪣', 'balde', 'cubeta')] },
  { tema: 'El cuerpo', elementos: [M('👁️', 'ojo'), M('👂', 'oreja'), M('👃', 'nariz'), M('👄', 'boca', 'labios'), M('🦷', 'diente', 'muela'),
    M('👅', 'lengua'), M('✋', 'mano'), M('🦶', 'pie'), M('🧠', 'cerebro')] },
];

// ---------------------------------------------------------------- La palabra vertical (las iniciales forman una palabra)
exports.palabraVerticalDificil = [
  { concepto: 'El universo', filas: [ // COSMOS
    F('Cuerpo helado con cola luminosa', 'cometa'), F('Trayectoria que sigue un planeta alrededor del Sol', 'órbita', 'orbita'),
    F('Planeta con los anillos más vistosos', 'saturno'), F('Planeta más cercano al Sol', 'mercurio'),
    F('Nube de ___: la gran reserva de cometas en el borde del sistema solar', 'oort'), F('Explosión final de una estrella masiva', 'supernova')] },
  { concepto: 'La biología', filas: [ // GENES
    F('Órgano que produce hormonas, como la tiroides', 'glándula', 'glandula'), F('Proteína que acelera las reacciones químicas del cuerpo', 'enzima'),
    F('Célula del sistema nervioso', 'neurona'), F('Proceso por el que las especies cambian con el tiempo, según Darwin', 'evolución', 'evolucion'),
    F('Líquido rojo que recorren las arterias y las venas', 'sangre')] },
];
exports.palabraVerticalKids = [
  { concepto: 'Los animales', filas: [ // GATO
    F('Ave de la granja que pone huevos', 'gallina'), F('Insecto que hace miel', 'abeja'),
    F('Animal lento que lleva un caparazón', 'tortuga'), F('Animal que da lana', 'oveja')] },
  { concepto: 'La cocina', filas: [ // SOPA
    F('Sirve para freír huevos', 'sartén', 'sarten'), F('Recipiente grande para cocinar la sopa', 'olla'),
    F('Donde se sirve la comida', 'plato'), F('Lo que tomas cuando tienes sed', 'agua')] },
];

// ---------------------------------------------------------------- Bachillerato (Tuti Fruti)
exports.tutiFruti = [
  { categoria: 'Postre o dulce', palabras: ['alfajor', 'arroz con leche', 'brownie', 'berlín', 'budín', 'chocolate', 'churros', 'crema', 'calzones rotos',
    'dulce de leche', 'durazno en almíbar', 'donut', 'éclair', 'empolvado', 'flan', 'frutilla con crema', 'galleta', 'gomitas', 'leche asada', 'leche nevada',
    'mousse', 'merengue', 'macedonia', 'manjar', 'natilla', 'nougat', 'oblea', 'panqueque', 'pie de limón', 'palmera', 'queque', 'rosca', 'sémola con leche',
    'suspiro limeño', 'torta', 'tiramisú', 'turrón', 'tres leches'] },
  { categoria: 'Herramienta', palabras: ['alicate', 'azadón', 'berbiquí', 'broca', 'cincel', 'cepillo', 'destornillador', 'desatornillador', 'escuadra', 'escalera',
    'formón', 'garlopa', 'gato', 'lima', 'llave inglesa', 'martillo', 'metro', 'nivel', 'pala', 'pico', 'pinza', 'rastrillo', 'serrucho', 'sierra', 'taladro', 'tenaza', 'tijeras'] },
];

// ---------------------------------------------------------------- Rueda Final: dos ruedas Kids nuevas (W y K no se juegan)
exports.ruedasKids = [
  [
    L('A', 'empieza', 'Vehículo con alas y motor que vuela y lleva pasajeros', 'avión'),
    L('B', 'empieza', 'Embarcación que navega por el mar o los ríos', 'barco', 'bote'),
    L('C', 'empieza', 'Reptil grande de río, con una boca enorme llena de dientes y la piel muy dura', 'cocodrilo'),
    L('D', 'empieza', 'Reptil gigante que vivió hace millones de años, como el tiranosaurio', 'dinosaurio'),
    L('E', 'empieza', 'Mamífero enorme con trompa y grandes orejas', 'elefante'),
    L('F', 'empieza', 'Espíritu que, según los cuentos, se aparece tapado con una sábana', 'fantasma'),
    L('G', 'empieza', 'Animal doméstico que maúlla y caza ratones', 'gato'),
    L('H', 'empieza', 'Mamífero africano enorme que pasa el día metido en el agua de los ríos', 'hipopótamo'),
    L('I', 'empieza', 'Objeto que atrae el hierro', 'imán'),
    L('J', 'empieza', 'Terreno de la casa donde se cultivan flores y plantas', 'jardín'),
    L('K', 'empieza', 'Salsa espesa de tomate que se echa a las papas fritas', 'kétchup', 'ketchup'),
    L('L', 'empieza', 'Astro que gira alrededor de la Tierra y alumbra de noche', 'luna'),
    L('M', 'empieza', 'Bolsa con correas que se lleva a la espalda', 'mochila'),
    L('N', 'empieza', 'Fruta redonda de color anaranjado con la que se hace jugo', 'naranja'),
    L('Ñ', 'contiene', 'Persona de poca edad, que está en la niñez', 'niño', 'niña'),
    L('O', 'empieza', 'Mamífero grande y peludo que duerme todo el invierno y al que le encanta la miel', 'oso'),
    L('P', 'empieza', 'Ladrón que navega por el mar en busca de tesoros', 'pirata'),
    L('Q', 'empieza', 'Herida que deja en la piel el fuego o algo muy caliente', 'quemadura'),
    L('R', 'empieza', 'Máquina que puede moverse y hacer tareas sola', 'robot'),
    L('S', 'empieza', 'Estrella que nos da luz y calor durante el día', 'sol'),
    L('T', 'empieza', 'Vehículo de muchos vagones que avanza por rieles', 'tren'),
    L('U', 'empieza', 'Fruto pequeño y redondo que crece en racimos y con el que se hace el vino', 'uva', 'uvas'),
    L('V', 'empieza', 'Recipiente para beber', 'vaso'),
    L('W', 'empieza', 'Galleta crujiente con forma de cuadritos que se come con miel o helado', 'wafle', 'waffle'),
    L('X', 'contiene', 'Deporte en que dos personas pelean con guantes', 'boxeo'),
    L('Y', 'empieza', 'Parte amarilla del huevo', 'yema'),
    L('Z', 'empieza', 'Calzado que cubre el pie', 'zapato', 'zapatos'),
  ],
];
exports.ruedasChileKids = [
  [
    L('A', 'empieza', 'Dulce de dos galletas unidas con manjar', 'alfajor'),
    L('B', 'empieza', 'Juan Carlos ___: el conejo rojo periodista de «31 minutos»', 'bodoque'),
    L('C', 'empieza', 'Baile nacional de Chile, que se baila con pañuelo', 'cueca'),
    L('D', 'empieza', 'Nombre que se les da a las Fiestas Patrias, por el día de septiembre en que se celebran', 'dieciocho'),
    L('E', 'empieza', 'Lo que tiene la bandera de Chile en el cuadrado azul', 'estrella'),
    L('F', 'empieza', 'Fruta roja con semillitas por fuera; en otros países le dicen fresa', 'frutilla'),
    L('G', 'empieza', 'Animal de cuello largo parecido a la llama que vive en la cordillera y en la Patagonia', 'guanaco'),
    L('H', 'empieza', 'Comida de choclo molido envuelta en hojas de choclo', 'humita', 'humitas'),
    L('I', 'empieza', 'Ciudad del norte de Chile con una playa famosa llamada Cavancha', 'iquique'),
    L('J', 'empieza', 'Ave negra de cabeza pelada que come animales muertos', 'jote'),
    L('K', 'empieza', 'Tambor mapuche que toca la machi', 'kultrún', 'cultrún'),
    L('L', 'empieza', 'Fruta de pulpa amarilla con la que en Chile se hacen helados', 'lúcuma'),
    L('M', 'empieza', 'Dulce de leche, como le decimos en Chile', 'manjar'),
    L('N', 'empieza', 'Lo que cae en la cordillera en invierno y sirve para esquiar', 'nieve'),
    L('Ñ', 'contiene', 'Fiesta del día en que naciste', 'cumpleaños'),
    L('O', 'empieza', 'Volcán del sur con forma de cono perfecto y nieve en la punta', 'osorno'),
    L('P', 'empieza', 'Salsa chilena de tomate, cebolla, cilantro y ají', 'pebre'),
    L('Q', 'empieza', 'Ave de patas largas que, según dicen, grita cuando va a llover', 'queltehue'),
    L('R', 'empieza', 'Nombre original de la Isla de Pascua', 'rapa nui'),
    L('S', 'empieza', 'Capital de Chile', 'santiago'),
    L('T', 'empieza', 'Movimiento fuerte de la tierra, muy común en Chile', 'terremoto', 'temblor'),
    L('U', 'contiene', 'Pan chileno crujiente que se separa en cuatro pedazos', 'marraqueta'),
    L('V', 'empieza', 'Ciudad puerto con cerros, ascensores y casas de colores', 'valparaíso'),
    L('W', 'contiene', 'Fruta de piel café y peluda que es verde por dentro', 'kiwi'),
    L('X', 'contiene', 'Prueba del colegio para ver lo que aprendiste', 'examen'),
    L('Y', 'contiene', 'Mes del Día de las Glorias Navales, que se celebra el 21', 'mayo'),
    L('Z', 'empieza', 'Pájaro café de los jardines que saca lombrices del pasto', 'zorzal'),
  ],
];

// ---------------------------------------------------------------- La pista musical (3 pistas, de la más difícil a la más fácil)
const C = (titulo, artista, pistas, respuestas) => ({ titulo, artista, pistas, respuestas: respuestas || [titulo.toLowerCase()] });
exports.pistaMusical = [
  C('Livin\' on a Prayer', 'Bon Jovi', ['Rock de 1986 que se canta a gritos en los estadios', 'La canta una banda de Nueva Jersey que lleva el apellido de su vocalista', 'Cuenta la historia de Tommy y Gina, que viven «de una oración»'], ['livin on a prayer', 'living on a prayer']),
  C('La isla bonita', 'Madonna', ['Pop de 1987 con guitarra española', 'La canta la «Reina del Pop»', 'Habla de San Pedro, una isla muy linda'], ['la isla bonita', 'isla bonita']),
  C('Hallelujah', 'Leonard Cohen', ['Canción de 1984 que se hizo famosa en muchas versiones, como la de Jeff Buckley', 'La escribió un poeta y cantante canadiense', 'Su título es una palabra de alabanza que se repite en el coro'], ['hallelujah', 'aleluya']),
  C('Wake Me Up', 'Avicii', ['Música electrónica con guitarra folk, de 2013', 'La hizo un DJ sueco', 'Pide que lo despierten cuando todo termine'], ['wake me up']),
  C('Africa', 'Toto', ['Soft rock de 1982', 'La canta una banda de Los Ángeles con el nombre del perro de «El mago de Oz»', 'Su título es un continente'], ['africa']),
  C('Sweet Caroline', 'Neil Diamond', ['Canción de 1969 que se corea en los estadios con «so good, so good»', 'La canta un cantautor neoyorquino', 'Su título es «dulce» y un nombre de mujer'], ['sweet caroline']),
  C('Y.M.C.A.', 'Village People', ['Música disco de 1978 con un baile en que se forman letras con los brazos', 'La canta un grupo vestido de policía, vaquero, obrero y otros personajes', 'Su título son cuatro letras'], ['ymca', 'y m c a']),
  C('Bamboleo', 'Gipsy Kings', ['Rumba flamenca de 1987', 'La canta un grupo francés de origen gitano', 'Su título suena a moverse de un lado a otro'], ['bamboleo']),
  C('Oye cómo va', 'Santana', ['Cha-cha-chá convertido en rock latino en 1970', 'La compuso Tito Puente y la hizo famosa un guitarrista mexicano', 'Pregunta qué tal va «mi ritmo»'], ['oye como va']),
  C('Lambada', 'Kaoma', ['Éxito bailable del verano de 1989', 'La canta un grupo francés con una cantante brasileña', 'Es también el nombre de un baile muy pegado'], ['lambada', 'llorando se fue']),
  C('Suerte', 'Shakira', ['Pop rock de 2001; en inglés se llama «Whenever, Wherever»', 'La canta una colombiana', 'Su título es lo que tienes cuando todo te sale bien'], ['suerte', 'whenever wherever']),
  C('Labios compartidos', 'Maná', ['Balada rock de 2006', 'La canta una banda mexicana de Guadalajara', 'Habla de unos labios que tiene que compartir'], ['labios compartidos']),
  C('Me enamora', 'Juanes', ['Pop latino de 2007', 'La canta el colombiano de «La camisa negra»', 'Cuenta todo lo que lo enamora de ella'], ['me enamora']),
  C('Losing My Religion', 'R.E.M.', ['Rock alternativo de 1991 con una mandolina', 'La canta una banda de Georgia (EE. UU.) con nombre de tres letras', 'Habla de perder la religión'], ['losing my religion']),
];
exports.pistaMusicalChile = [
  C('Estrechez de corazón', 'Los Prisioneros', ['Canción de 1990 sobre una pareja que se termina', 'La canta la banda de San Miguel de Jorge González', 'Habla de un corazón estrecho'], ['estrechez de corazon']),
  C('La voz de los \'80', 'Los Prisioneros', ['Canción de 1984 que dio nombre al primer disco de su banda', 'La canta la banda de Jorge González', 'Anuncia la voz de una década'], ['la voz de los 80', 'la voz de los ochenta']),
  C('Bailando solo', 'Los Bunkers', ['Rock de 2008', 'La canta una banda penquista de hermanos', 'Habla de alguien que baila sin pareja'], ['bailando solo']),
  C('Fuera de mí', 'La Ley', ['Rock de 2000 que ganó un Grammy Latino', 'La canta la banda de Beto Cuevas', 'Habla de estar fuera de uno mismo'], ['fuera de mi']),
  C('Hojas de té', 'Los Tres', ['Rock de 1995', 'La canta la banda penquista de Álvaro Henríquez', 'Su título es lo que queda en la taza después de tomar una infusión'], ['hojas de te']),
  C('Mi buen amor', 'Mon Laferte', ['Bolero rock de 2017 cantado a dúo con Enrique Bunbury', 'La canta una viñamarina que triunfó en México', 'Le habla a su «buen amor»'], ['mi buen amor']),
  C('Te pareces tanto a él', 'Myriam Hernández', ['Balada romántica de comienzos de los 90', 'La canta «la baladista de América», chilena', 'Le dice a alguien que se parece mucho a otro hombre'], ['te pareces tanto a el']),
  C('Huellas', 'Joe Vasconcellos', ['Canción de fusión latina de los años 90', 'La canta el autor de «Mágico»', 'Su título es lo que dejan los pies en la arena'], ['huellas']),
  C('Por la ventana', 'Gepe', ['Pop de 2010 con charango y ritmos andinos', 'La canta un cantautor chileno de nombre corto', 'Habla de mirar por una abertura de la casa'], ['por la ventana']),
  C('Y volveré', 'Los Ángeles Negros', ['Balada romántica de 1970', 'La canta un grupo de San Carlos con nombre celestial y oscuro', 'Promete regresar'], ['y volvere']),
  C('Baño de mar a medianoche', 'Cecilia', ['Twist de la Nueva Ola de los años 60', 'La canta «la incomparable», una cantante de Tomé', 'Habla de bañarse en el mar a las doce de la noche'], ['bano de mar a medianoche']),
  C('El tiempo en las bastillas', 'Fernando Ubiergo', ['Canción que ganó la competencia de Viña del Mar en 1978', 'La canta un cantautor chileno', 'Recuerda el tiempo que pasaba en unas fortalezas'], ['el tiempo en las bastillas']),
  C('Una lágrima en la garganta', 'Zalo Reyes', ['Canción cebolla de 1980', 'La canta «el Gorrión de Conchalí»', 'Habla de una lágrima atascada al tragar'], ['una lagrima en la garganta']),
];
exports.pistaMusicalKids = [
  C('La gallina turuleca', 'Canción infantil', ['Canción infantil muy cantada en los cumpleaños', 'Habla de un ave de granja muy especial', 'Esa ave ha puesto un huevo, ha puesto dos, ha puesto tres…'], ['la gallina turuleca', 'gallina turuleca']),
  C('Debajo de un botón', 'Canción tradicional', ['Canción tradicional que se canta haciendo «tón, tón, tón»', 'Habla de un ratón muy chiquitito', 'Lo encontró Martín debajo de algo de la ropa'], ['debajo de un boton']),
  C('Cucú cantaba la rana', 'Canción tradicional', ['Canción tradicional española', 'La protagoniza un anfibio verde', 'Hace «cucú» debajo del agua'], ['cucu cantaba la rana', 'cucu']),
  C('Soy una taza', 'Canción infantil', ['Canción para bailar haciendo las formas con el cuerpo', 'Habla de cosas de la cocina', 'Empieza: «Soy una taza, una tetera, una cuchara y un cucharón»'], ['soy una taza']),
  C('Colores en el viento', 'Pocahontas (Disney)', ['Canción de una película de Disney de 1995', 'La canta una princesa indígena de Norteamérica', 'Habla de pintar con todos los colores que lleva el aire'], ['colores en el viento']),
  C('¿Qué hay más allá?', 'Moana (Disney)', ['Canción de una película de Disney de 2016', 'La canta una joven de una isla del Pacífico que quiere navegar', 'Pregunta qué hay detrás del horizonte'], ['que hay mas alla', 'hasta donde llegare']),
  C('Te quiero yo', 'Barney', ['Canción de un programa infantil de los 90', 'La canta un dinosaurio morado', '«… y tú a mí, somos una familia feliz»'], ['te quiero yo']),
  C('Con un poco de azúcar', 'Mary Poppins (Disney)', ['Canción de una película de Disney de 1964', 'La canta una niñera mágica que vuela con su paraguas', 'Dice que así la medicina pasa mejor'], ['con un poco de azucar', 'un poco de azucar']),
  C('Bibbidi-Bobbidi-Boo', 'La Cenicienta (Disney)', ['Canción de una película de Disney de 1950', 'La canta un hada madrina', 'Son palabras mágicas que convierten una calabaza en carruaje'], ['bibbidi bobbidi boo']),
  C('El ciclo de la vida', 'El rey león (Disney)', ['Canción que abre una película de Disney de 1994', 'Suena cuando presentan al pequeño león Simba', 'Habla de cómo la vida da vueltas'], ['el ciclo de la vida', 'ciclo de la vida']),
];

// ---------------------------------------------------------------- Todos contra todos (hay que decir quién la canta)
const T = (titulo, artista, ...respuestas) => ({ titulo, artista, respuestas });
const O = (titulo, obra, ...respuestas) => ({ titulo, obra, respuestas });
exports.todosContraTodos = [
  T('Rehab', 'Amy Winehouse', 'amy winehouse', 'winehouse'),
  T('Firework', 'Katy Perry', 'katy perry'),
  T('Purple Rain', 'Prince', 'prince'),
  T('Girls Just Want to Have Fun', 'Cyndi Lauper', 'cyndi lauper', 'cindy lauper'),
  T('I Will Always Love You', 'Whitney Houston', 'whitney houston'),
  T('It\'s My Life', 'Bon Jovi', 'bon jovi'),
  T('Zombie', 'The Cranberries', 'the cranberries', 'cranberries'),
  T('La bicicleta', 'Carlos Vives y Shakira', 'carlos vives', 'shakira'),
  T('Propuesta indecente', 'Romeo Santos', 'romeo santos'),
  T('Obsesión', 'Aventura', 'aventura'),
  T('Hawái', 'Maluma', 'maluma'),
  T('Provenza', 'Karol G', 'karol g'),
  T('Vivir así es morir de amor', 'Camilo Sesto', 'camilo sesto'),
  T('Sin documentos', 'Los Rodríguez', 'los rodriguez'),
  T('Seven Nation Army', 'The White Stripes', 'the white stripes', 'white stripes'),
  T('Gimme! Gimme! Gimme!', 'ABBA', 'abba'),
];
exports.todosContraTodosChile = [
  T('Muevan las industrias', 'Los Prisioneros', 'los prisioneros', 'prisioneros'),
  T('Día cero', 'La Ley', 'la ley'),
  T('Mil caminos', 'Lucybell', 'lucybell'),
  T('Olor a gas', 'Los Tres', 'los tres'),
  T('Espada', 'Javiera Mena', 'javiera mena'),
  T('Tormento', 'Mon Laferte', 'mon laferte'),
  T('Buen soldado', 'Francisca Valenzuela', 'francisca valenzuela', 'fran valenzuela'),
  T('Herida', 'Myriam Hernández', 'myriam hernandez', 'miriam hernandez'),
  T('Casamiento de negros', 'Violeta Parra', 'violeta parra'),
  T('El arado', 'Víctor Jara', 'victor jara'),
  T('Que levante la mano', 'Américo', 'americo'),
  T('Querida Rosa', 'Cami', 'cami'),
  T('Not Steady', 'Paloma Mami', 'paloma mami'),
  T('Esperando nada', 'Nicole', 'nicole'),
  T('Contigo en la distancia', 'Lucho Gatica', 'lucho gatica'),
];
exports.todosContraTodosKids = [
  T('Dance Monkey', 'Tones and I', 'tones and i'),
  T('Sugar', 'Maroon 5', 'maroon 5', 'maroon five'),
  T('Watermelon Sugar', 'Harry Styles', 'harry styles'),
  T('Levitating', 'Dua Lipa', 'dua lipa'),
  T('Permission to Dance', 'BTS', 'bts'),
  T('Count on Me', 'Bruno Mars', 'bruno mars'),
  T('Baby', 'Justin Bieber', 'justin bieber'),
  T('Macarena', 'Los del Río', 'los del rio'),
  T('Señorita', 'Shawn Mendes y Camila Cabello', 'shawn mendes', 'camila cabello'),
  T('Vivir mi vida', 'Marc Anthony', 'marc anthony'),
];
// En una de las canciones hay que decir de qué película o serie es
exports.todosContraTodosObra = [
  O('Tema principal', 'Star Wars', 'star wars', 'la guerra de las galaxias'),
  O('Tema principal', 'Tiburón', 'tiburon', 'jaws'),
  O('Tema principal', 'Harry Potter', 'harry potter'),
  O('Tema principal', 'Jurassic Park', 'jurassic park', 'parque jurasico'),
  O('Tema principal', 'Indiana Jones', 'indiana jones', 'los cazadores del arca perdida'),
  O('Tema principal', 'Juego de tronos', 'juego de tronos', 'game of thrones'),
  O('Tema principal', 'Volver al futuro', 'volver al futuro', 'back to the future'),
  O('Tema principal', 'Piratas del Caribe', 'piratas del caribe', 'pirates of the caribbean'),
  O('Lose Yourself', '8 Mile', '8 mile', '8 millas', 'ocho millas'),
  O('Skyfall', 'Skyfall (James Bond)', 'skyfall', 'james bond', '007'),
];
exports.todosContraTodosObraChile = [
  O('Pin Pon es un muñeco', 'Pin Pon', 'pin pon', 'el show de pin pon'),
  O('Diente blanco no te vayas', '31 minutos', '31 minutos', 'treinta y un minutos'),
  O('Señora Interior', '31 minutos', '31 minutos', 'treinta y un minutos'),
  O('Mi equilibrio espiritual', '31 minutos', '31 minutos', 'treinta y un minutos'),
];
exports.todosContraTodosObraKids = [
  O('Tema principal', 'Peppa Pig', 'peppa pig', 'peppa'),
  O('Tema principal', 'Paw Patrol', 'paw patrol', 'patrulla canina'),
  O('Tema principal', 'Los Pitufos', 'los pitufos', 'pitufos'),
  O('Tema principal', 'Dragon Ball Z', 'dragon ball z', 'dragon ball'),
  O('Tema principal', 'Phineas y Ferb', 'phineas y ferb', 'phineas and ferb'),
  O('Tema principal', 'Bluey', 'bluey'),
  O('Tema principal', 'Scooby-Doo', 'scooby doo', 'scooby-doo'),
];
