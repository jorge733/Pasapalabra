// Tercera tanda de definiciones para la Rueda Final. Se suman a las de los otros archivos.
// La rueda de cada partida se arma letra a letra, así que aquí las definiciones van agrupadas por letra: la primera de
// cada letra forma la primera rueda, la segunda forma la segunda, etc. Cada letra lleva la misma cantidad de definiciones.
// Formato: [pista, respuesta, ...otras respuestas válidas]. Si la respuesta no empieza por la letra, es «Contiene la…».

const ABECEDARIO = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'];
const inicial = (t) => { const c = t[0].toUpperCase(); return c === 'Ñ' ? c : c.normalize('NFD')[0]; };
// La K y la W no se juegan en la Rueda Final: quedan vacías (null) para conservar la posición de las demás letras
const ruedas = (porLetra) => porLetra.A.map((_, i) => ABECEDARIO.map((letra) => {
  if (!porLetra[letra]) return null;
  const [pista, ...respuestas] = porLetra[letra][i];
  return { letra, tipo: inicial(respuestas[0]) === letra ? 'empieza' : 'contiene', pista, respuestas };
}));

// ---------------- Normal · general ----------------
exports.ruedas = ruedas({
  A: [['Grano blanco que se cultiva en terrenos inundados y se come en la paella', 'arroz'], ['Barrita fina de metal con un ojo por donde pasa el hilo', 'aguja'], ['Vehículo con sirena que traslada a enfermos y heridos', 'ambulancia'], ['Arco de siete colores que aparece con sol y lluvia', 'arcoíris']],
  B: [['Mamífero marino, el más grande de los animales', 'ballena'], ['Vehículo de dos ruedas que se mueve con pedales', 'bicicleta'], ['Recipiente de cuello angosto para guardar vino o agua', 'botella'], ['Terreno poblado de muchos árboles', 'bosque']],
  C: [['Molusco que lleva su casa en espiral a cuestas', 'caracol'], ['Hortaliza de capas que hace llorar al cortarla', 'cebolla'], ['Pieza blanda y rectangular que se pone sobre la cama para dormir', 'colchón'], ['Tira de tela que se anuda al cuello de la camisa', 'corbata']],
  D: [['Profesional que cura las caries', 'dentista'], ['Persona que investiga crímenes, como Sherlock Holmes', 'detective'], ['Aparato del baño que lanza agua en forma de lluvia', 'ducha'], ['Reloj con alarma para levantarse', 'despertador']],
  E: [['Conjunto de huesos del cuerpo', 'esqueleto'], ['Utensilio con palo largo para barrer', 'escoba'], ['Expulsión brusca de aire por la nariz, a la que se responde «¡salud!»', 'estornudo'], ['Órgano donde se digieren los alimentos', 'estómago']],
  F: [['Fruta roja con pequeñas semillas por fuera; en España, fresa', 'frutilla'], ['Aparición de un muerto, cubierta con una sábana en los cuentos', 'fantasma'], ['Construcción de plaza de la que brota agua', 'fuente'], ['Imagen que se obtiene con una cámara', 'fotografía', 'foto']],
  G: [['Flor grande y amarilla que sigue la luz del día', 'girasol'], ['Bolsa de goma que se infla para las fiestas', 'globo'], ['Prenda que cubre la mano y cada uno de los dedos', 'guante', 'guantes'], ['Deporte en que se mete una pelotita en 18 hoyos', 'golf']],
  H: [['Cada una de las piezas duras que forman el esqueleto', 'hueso'], ['Mamífero africano enorme, de boca gigante, que pasa el día en el agua', 'hipopótamo'], ['Aparato de cocina donde se asan pollos y queques', 'horno'], ['Parte verde y plana que crece en las ramas', 'hoja']],
  I: [['Masa enorme de hielo que flota en el mar; una hundió al Titanic', 'iceberg'], ['Pinchazo con que se pone un medicamento', 'inyección'], ['Fuego grande que quema lo que no debería', 'incendio'], ['La guitarra, el piano o el violín, por ejemplo', 'instrumento']],
  J: [['Tubo con aguja y émbolo para inyectar', 'jeringa'], ['Arte marcial japonés de llaves y caídas, sin golpes', 'judo'], ['Adorno de oro, plata o piedras preciosas', 'joya'], ['Día entre el miércoles y el viernes', 'jueves']],
  L: [['Líquido blanco que producen las hembras de los mamíferos', 'leche'], ['Agua que cae de las nubes', 'lluvia'], ['Animal salvaje parecido al perro, que aúlla y vive en manada', 'lobo'], ['Órgano de la boca con que se saborea', 'lengua']],
  M: [['Herramienta para clavar clavos', 'martillo'], ['Fruta grande, dulce y jugosa, de cáscara dura, que se come con jamón', 'melón'], ['Mueble de cuatro patas donde se come', 'mesa'], ['Caja con manilla donde se lleva la ropa de viaje', 'maleta']],
  N: [['Nube muy baja que dificulta la visión', 'niebla', 'neblina'], ['Fiesta que se celebra el 25 de diciembre', 'navidad'], ['Deporte que se practica en una piscina, con estilos como crol y mariposa', 'natación'], ['Hundimiento de un barco', 'naufragio']],
  Ñ: [['Ave de patas largas que, según se cuenta, trae a los bebés', 'cigüeña'], ['Pez de río sudamericano con dientes muy afilados', 'piraña'], ['Juguete con forma de niña', 'muñeca'], ['Habitación con ducha y lavamanos', 'baño']],
  O: [['Parte externa del oído', 'oreja'], ['Onda que se forma en la superficie del mar', 'ola'], ['Lugar con agua y palmeras en medio del desierto', 'oasis'], ['Obra de teatro cantada con orquesta', 'ópera']],
  P: [['Artista de circo de cara pintada y zapatos enormes', 'payaso'], ['Objeto con púas para ordenar el pelo', 'peine', 'peineta'], ['Se abre y se cierra para entrar a una casa', 'puerta'], ['Objeto redondo con que se juega fútbol o tenis', 'pelota']],
  Q: [['Sonido de dolor o de pena', 'quejido'], ['Período de quince días', 'quincena'], ['Tortilla mexicana doblada y rellena de un lácteo fundido', 'quesadilla'], ['Conjunto de cinco músicos', 'quinteto']],
  R: [['Instrumento con cuerdas para golpear la pelota de tenis', 'raqueta'], ['Electrodoméstico que mantiene fría la comida', 'refrigerador'], ['Juego de casino con una bolita y números rojos y negros', 'ruleta'], ['Articulación que está a media pierna', 'rodilla']],
  S: [['Herramienta con dientes para cortar madera', 'serrucho'], ['Calzado abierto, de verano', 'sandalia', 'sandalias'], ['Plato líquido y caliente que se toma con cuchara', 'sopa'], ['Figura oscura que proyecta un cuerpo cuando recibe luz', 'sombra']],
  T: [['Cubierto con dientes para pinchar la comida', 'tenedor'], ['Pieza de tela para secarse el cuerpo', 'toalla'], ['Rampa por la que se deslizan los niños en la plaza', 'tobogán'], ['Vehículo de ruedas enormes que trabaja en el campo', 'tractor']],
  U: [['Ave blanca y negra con fama de ladrona de objetos brillantes', 'urraca'], ['País sudamericano cuya capital es Montevideo', 'uruguay'], ['Parte de la vaca de donde sale la leche', 'ubre'], ['Servicio del hospital donde se atienden los casos más graves', 'urgencia', 'urgencias']],
  V: [['Médico de los animales', 'veterinario', 'veterinaria'], ['Flor pequeña y morada que da nombre a un color', 'violeta'], ['Último día de la semana laboral', 'viernes'], ['Aire en movimiento', 'viento']],
  X: [['Conjunto de palabras escritas que se leen', 'texto'], ['Utensilio para sacarle el jugo a las naranjas', 'exprimidor'], ['Lo que hace una bomba al estallar', 'explosión'], ['País de los tacos y los mariachis', 'méxico']],
  Y: [['Disciplina de origen indio con posturas y respiración', 'yoga'], ['Sustancia de color café rojizo con que se desinfectan las heridas', 'yodo'], ['Salsa de huevo y aceite que va en el completo', 'mayonesa'], ['Primera comida del día', 'desayuno']],
  Z: [['En España, jugo de fruta', 'zumo'], ['Insecto que pica y zumba de noche', 'zancudo'], ['Persona que arregla el calzado', 'zapatero', 'zapatera'], ['Que escribe con la mano izquierda', 'zurdo', 'zurda']],
});

// ---------------- Normal · Chile ----------------
exports.ruedasChile = ruedas({
  A: [['Árbol milenario del sur con cuya madera se hacían tejuelas', 'alerce'], ['Camélido del altiplano de lana muy fina, primo de la llama', 'alpaca'], ['Pescado grande de carne blanca, conocido también como pez espada', 'albacora']],
  B: [['Conejo rojo que hace la «Nota verde» en «31 minutos»', 'bodoque', 'juan carlos bodoque'], ['Masa dulce frita y redonda, rellena de crema pastelera o manjar', 'berlín'], ['Zapato grueso y resistente de trabajo', 'bototo', 'bototos']],
  C: [['Baile nacional', 'cueca'], ['Plato chilote cocinado en un hoyo con piedras calientes', 'curanto'], ['Sombrero de paja del huaso', 'chupalla']],
  D: [['Pueblo de Chiloé con una famosa feria artesanal', 'dalcahue'], ['Flor silvestre anaranjada de los cerros y las líneas del tren, con nombre de objeto de costura', 'dedal de oro'], ['Mario Kreutzberger, en la televisión', 'don francisco']],
  E: [['Juego de madera en que se ensarta una campana en un palito', 'emboque'], ['Valle de la región de Coquimbo famoso por sus cielos y su pisco', 'elqui'], ['Pieza metálica con rueda que el huaso lleva en el talón', 'espuela', 'espuelas']],
  F: [['Ave rosada de los salares del norte', 'flamenco'], ['Pan redondo y blando con que se prepara el lomito', 'frica'], ['Pueblo cordillerano cercano a Santiago, con centro de esquí', 'farellones']],
  G: [['Trofeo del Festival de Viña del Mar', 'gaviota'], ['Arcilla con que se hacen las ollas en Pomaire', 'greda'], ['Plato de mondongo cortado en tiras: ___ a la jardinera', 'guatitas', 'guatita']],
  H: [['Monitor que se conserva en Talcahuano', 'huáscar'], ['Durazno deshidratado que acompaña al mote', 'huesillo'], ['Cinta para medir o para amarrar, en el habla chilena', 'huincha']],
  I: [['Lo que Chile proclamó el 12 de febrero de 1818', 'independencia'], ['Balneario de la región del Maule golpeado por el maremoto de 2010', 'iloca'], ['Construcciones de madera de Chiloé, Patrimonio de la Humanidad', 'iglesias', 'iglesia']],
  J: [['Los ___: banda que grabó «Todos juntos»', 'jaivas', 'los jaivas'], ['Canción de Violeta Parra: «La ___»', 'jardinera', 'la jardinera'], ['Sigla del organismo que entrega la alimentación escolar', 'junaeb']],
  L: [['Ciudad de la región del Biobío famosa por sus minas de carbón', 'lota'], ['Sándwich de carne de cerdo, un clásico de las fuentes de soda', 'lomito'], ['Piedra azul, nacional de Chile, que se saca de la cordillera de Ovalle', 'lapislázuli']],
  M: [['Estatua de piedra de Rapa Nui', 'moái', 'moai'], ['Masa chilota de papa rallada con chicharrones', 'milcao'], ['Fruto silvestre, morado y lleno de antioxidantes', 'maqui']],
  N: [['Vino caliente con naranja y canela', 'navegado'], ['Nombre del Parra que escribió los antipoemas', 'nicanor'], ['Isla al sur del canal Beagle donde está Puerto Williams', 'navarino', 'isla navarino']],
  Ñ: [['Ave grande y corredora de la Patagonia y el altiplano', 'ñandú'], ['Comuna de Santiago al pie de la precordillera, vecina de La Reina', 'peñalolén'], ['Pueblo de la región de O\'Higgins famoso por sus chamantos', 'doñihue']],
  O: [['Sandalia rústica de campo, como las que usa Condorito', 'ojota', 'ojotas'], ['Comuna de la región de Valparaíso que celebra el Festival del Huaso', 'olmué'], ['Comida solidaria que preparan los vecinos en tiempos difíciles', 'olla común']],
  P: [['Niño que escribe su diario en los libros de Marcela Paz', 'papelucho'], ['Argollas fritas de zapallo bañadas en chancaca', 'picarones', 'picarón'], ['Zona austral compartida con Argentina', 'patagonia']],
  Q: [['Puerto del sur de la isla de Chiloé, donde termina la Ruta 5', 'quellón'], ['Ciudad de las paltas y las chirimoyas', 'quillota'], ['Bizcocho casero de la hora de once', 'queque']],
  R: [['Árbol nativo del sur, de madera rojiza', 'raulí'], ['Personaje popular chileno que tiene su monumento en la plaza Yungay', 'roto', 'roto chileno'], ['Tortilla de ___: pan que se cuece entre cenizas', 'rescoldo']],
  S: [['Programa de televisión que duró 53 años', 'sábados gigantes'], ['Cascada muy visitada entre Chillán y Los Ángeles', 'salto del laja'], ['Persona que presume de fina y resulta cursi', 'siútico', 'siútica']],
  T: [['Capital de la región de La Araucanía', 'temuco'], ['Nombre del conductor del noticiero de «31 minutos»', 'tulio', 'tulio triviño'], ['Ciudad que, según el dicho, va junto a París y Londres', 'talca']],
  U: [['Rodillo de cocina para estirar la masa', 'uslero'], ['Mina de cobre a rajo abierto, junto a Calama', 'chuquicamata'], ['Ciudad de las tortas, en la región del Maule', 'curicó']],
  V: [['Ciudad de los ríos y de la fiesta de la cerveza', 'valdivia'], ['Salchicha del completo', 'vienesa'], ['Volcán activo que está junto a Pucón', 'villarrica']],
  X: [['Nombre del «Niño Maravilla»', 'alexis', 'alexis sánchez'], ['Lo que escasea en el altiplano y provoca la puna', 'oxígeno'], ['Extracción de los recursos de un yacimiento', 'explotación']],
  Y: [['Novia de Condorito', 'yayita'], ['Mes del Combate Naval de Iquique', 'mayo'], ['Alga café y larga que se vende en atados', 'cochayuyo']],
  Z: [['Balneario elegante de la región de Valparaíso, cerca de Papudo', 'zapallar'], ['Culpeo o chilla: animal astuto del campo', 'zorro'], ['Apellido de «Bam Bam»', 'zamorano']],
});

// ---------------- Difícil · general ----------------
exports.ruedasDificil = ruedas({
  A: [['Conjunto ordenado de instrucciones que permite resolver un problema', 'algoritmo'], ['Animal que vive en el agua de cría y en tierra de adulto, como el sapo', 'anfibio'], ['Mezcla de dos o más metales, como el bronce', 'aleación'], ['Proposición tan evidente que se acepta sin demostración', 'axioma']],
  B: [['Expresión algebraica formada por dos términos', 'binomio'], ['Cuaderno donde el capitán anota lo que ocurre en la navegación', 'bitácora'], ['Extracción de tejido vivo para examinarlo', 'biopsia'], ['Gran comunidad ecológica con un mismo clima, como la tundra o la sabana', 'bioma']],
  C: [['Arte y técnica de trazar mapas', 'cartografía'], ['Paso de la sangre de líquida a sólida', 'coagulación'], ['Técnica de escribir con clave secreta', 'criptografía'], ['Instrumento antiguo de cuerda, parecido a la lira', 'cítara']],
  D: [['Relación entre la masa de un cuerpo y su volumen', 'densidad'], ['Serie de monarcas de una misma familia', 'dinastía'], ['Verdad que una religión o doctrina considera indiscutible', 'dogma'], ['Gobernante que abusa de su poder', 'déspota']],
  E: [['Formación calcárea que cuelga del techo de las cavernas', 'estalactita'], ['Grupo de versos de un poema', 'estrofa'], ['Aniversario o suceso notable que se recuerda en una fecha', 'efeméride', 'efemérides'], ['Capa externa de la piel', 'epidermis']],
  F: [['Sistema social de la Edad Media basado en señores y vasallos', 'feudalismo'], ['Estudio de los sonidos de una lengua', 'fonética'], ['Conjunto de animales de una región', 'fauna'], ['Persona que ayuda generosamente a los demás, a menudo con su fortuna', 'filántropo', 'filántropa']],
  G: [['Fuerza que atrae los cuerpos hacia el centro de la Tierra', 'gravedad'], ['Estudio de los antepasados de una familia', 'genealogía'], ['Barrio en que se obligaba a vivir a los judíos', 'gueto'], ['Máquina para decapitar, símbolo de la Revolución francesa', 'guillotina']],
  H: [['Ciencia de los escudos de armas', 'heráldica'], ['Acumulación de sangre bajo la piel por un golpe; un moretón', 'hematoma'], ['Gas noble con que se inflan los globos que flotan', 'helio'], ['Animal que se alimenta solo de plantas', 'herbívoro']],
  I: [['Estado con muchos territorios gobernado por un césar, un zar o un káiser', 'imperio'], ['Dificultad para dormir', 'insomnio'], ['Resistencia del organismo frente a una enfermedad', 'inmunidad'], ['Conjunto de imágenes simbólicas de un tema o de una religión', 'iconografía']],
  J: [['Piedra verde muy apreciada en China', 'jade'], ['Género musical nacido en Nueva Orleans', 'jazz'], ['Organización por grados, de mayor a menor', 'jerarquía'], ['Conjunto de sentencias de los tribunales que sirve de criterio', 'jurisprudencia']],
  L: [['Roca fundida que sale por el cráter', 'lava'], ['Capa rígida externa de la Tierra, formada por la corteza y parte del manto', 'litosfera'], ['Cáncer de la sangre', 'leucemia'], ['Exponente al que hay que elevar una base para obtener un número', 'logaritmo']],
  M: [['Tumba monumental, como el Taj Mahal', 'mausoleo'], ['Forma de gobierno encabezada por un rey o una reina', 'monarquía'], ['Monumento de piedra de una sola pieza', 'monolito'], ['Cambio de forma de un animal durante su desarrollo, como el de la oruga', 'metamorfosis']],
  N: [['Gas que forma el 78 % de la atmósfera', 'nitrógeno'], ['Planta acuática de flores flotantes que pintó Monet', 'nenúfar', 'nenúfares'], ['Persona que sobrevive al hundimiento de su barco', 'náufrago', 'náufraga'], ['Palabra nueva que se incorpora a una lengua', 'neologismo']],
  Ñ: [['Bocadito italiano de papa y harina, en singular', 'ñoqui'], ['Persona que vive sola y apartada, dedicada a la oración', 'ermitaño', 'ermitaña'], ['Dolor intenso que afecta a un lado de la cabeza', 'migraña'], ['Ganado, en especial el que forma una manada', 'rebaño']],
  O: [['Gobierno de unos pocos, generalmente ricos', 'oligarquía'], ['Paso de agua a través de una membrana semipermeable', 'ósmosis', 'osmosis'], ['Lugar donde los griegos consultaban a los dioses, como el de Delfos', 'oráculo'], ['Hueso plano de la espalda, a la altura del hombro', 'omóplato', 'omoplato']],
  P: [['Curva que describe un proyectil, o relato con enseñanza moral', 'parábola'], ['Organismos diminutos que flotan en el mar y alimentan a las ballenas', 'plancton'], ['Texto que va antes del cuerpo de un libro', 'prólogo'], ['Idea que encierra una contradicción aparente', 'paradoja']],
  Q: [['Unidad de peso de las piedras preciosas', 'quilate'], ['Período de cinco años', 'quinquenio'], ['Adivinación por las líneas de la mano', 'quiromancia'], ['Material resistente del caparazón de los insectos', 'quitina']],
  R: [['Vertebrado de sangre fría y piel con escamas, como la serpiente', 'reptil'], ['Movimiento de la Tierra sobre su propio eje', 'rotación'], ['Capa del ojo sensible a la luz', 'retina'], ['Forma de gobierno en que el jefe de Estado es elegido y no hereda el cargo', 'república']],
  S: [['Razonamiento con dos premisas y una conclusión', 'silogismo'], ['Asociación de dos especies en la que ambas se benefician', 'simbiosis'], ['Ataúd de piedra de los antiguos egipcios', 'sarcófago'], ['Grupo de sonidos que se pronuncia en un solo golpe de voz', 'sílaba']],
  T: [['Recta que toca una curva en un solo punto', 'tangente'], ['Repetición inútil de una misma idea con distintas palabras', 'tautología'], ['Rama de la geología que estudia el movimiento de las placas', 'tectónica'], ['Poste tallado con figuras sagradas de los indígenas de Norteamérica', 'tótem']],
  U: [['Radiación solar que causa quemaduras en la piel', 'ultravioleta'], ['Interés excesivo que se cobra por un préstamo', 'usura'], ['Parte inferior de una puerta, o valor mínimo para que se perciba un estímulo', 'umbral'], ['Mamífero con pezuñas, como el caballo o la vaca', 'ungulado']],
  V: [['Movimiento artístico adelantado a su tiempo, como el cubismo', 'vanguardia'], ['Cada uno de los huesos de la columna', 'vértebra'], ['Cavidad inferior del corazón', 'ventrículo'], ['Resistencia de un líquido a fluir, muy alta en la miel', 'viscosidad']],
  X: [['Odio o rechazo a los extranjeros', 'xenofobia'], ['Reacción que cubre de herrumbre el hierro', 'oxidación'], ['Falta de aire que puede causar la muerte', 'asfixia'], ['Ala cristiana mayoritaria en Grecia y Rusia: Iglesia ___', 'ortodoxa']],
  Y: [['Vena del cuello', 'yugular'], ['Unión de elementos sin nexo entre ellos, en gramática', 'yuxtaposición'], ['Pieza de madera con que se uncen los bueyes', 'yugo'], ['Reptil sudamericano parecido al caimán', 'yacaré']],
  Z: [['Título del emperador de Rusia', 'zar'], ['Parte inferior y saliente de un edificio o de una pared', 'zócalo'], ['Dirigible rígido, como el Hindenburg', 'zepelín', 'zeppelin'], ['Enfermedad que los animales transmiten a las personas', 'zoonosis']],
});

// ---------------- Difícil · Chile ----------------
exports.ruedasChileDificil = ruedas({
  A: [['Apellido del español que llegó a Chile en 1536, antes que Valdivia', 'almagro', 'diego de almagro'], ['Ciudad del norte de Chiloé con el fuerte San Antonio', 'ancud'], ['Combate de 1879 en que se capturó el Huáscar', 'angamos'], ['Apellido del presidente que asumió en marzo de 1990', 'aylwin', 'patricio aylwin']],
  B: [['Apellido del general vencedor en Yungay y luego presidente', 'bulnes', 'manuel bulnes'], ['Apellido del general cuya estatua ecuestre estuvo en la plaza Italia', 'baquedano', 'manuel baquedano'], ['Apellido de la autora de «La amortajada»', 'bombal', 'maría luisa bombal'], ['Río más caudaloso de Chile, en Aysén', 'baker']],
  C: [['Toqui elegido, según Ercilla, por sostener un tronco durante días', 'caupolicán'], ['Capital de la región de Atacama', 'copiapó'], ['Apellido del comandante de la Covadonga', 'condell', 'carlos condell'], ['Niebla costera espesa del norte', 'camanchaca']],
  D: [['Islas ___: archipiélago deshabitado frente a la región de Atacama', 'desventuradas'], ['Pueblo originario del Norte Chico famoso por su cerámica', 'diaguitas', 'diaguita'], ['Naturalista inglés que da nombre a una cordillera de Tierra del Fuego', 'darwin'], ['Partido de Eduardo Frei Montalva y Patricio Aylwin: ___ Cristiana', 'democracia', 'democracia cristiana']],
  E: [['Apellido de Jorge, autor de «Persona non grata»', 'edwards', 'jorge edwards'], ['Apellido de Mariano, jurista de la Constitución de 1833', 'egaña', 'mariano egaña'], ['Apellido de Francisco Antonio, autor de una extensa «Historia de Chile»', 'encina'], ['___ de Magallanes: paso entre dos océanos', 'estrecho']],
  F: [['Apellido de Ramón, Director Supremo después de O\'Higgins', 'freire', 'ramón freire'], ['Mujer de Caupolicán en «La Araucana»', 'fresia'], ['Apellido del autor de «Mala onda»', 'fuguet', 'alberto fuguet'], ['Centro de esquí y pueblo camino a Valle Nevado', 'farellones']],
  G: [['Guerrero mapuche a quien le cortaron las manos', 'galvarino'], ['Compañera de Lautaro', 'guacolda'], ['Glaciar del parque Torres del Paine', 'grey'], ['Apellidos del presidente que promulgó la «ley maldita»', 'gonzález videla', 'gabriel gonzález videla']],
  H: [['Único poblado de Rapa Nui', 'hanga roa'], ['Cabo donde se juntan el Atlántico y el Pacífico', 'hornos', 'cabo de hornos'], ['Volcán de Aysén que hizo una gran erupción en 1991', 'hudson'], ['Parque nacional de La Araucanía, cercano a Pucón', 'huerquehue']],
  I: [['Volcán y parque nacional del altiplano de Tarapacá', 'isluga', 'volcán isluga'], ['Río de La Araucanía formado por el Cautín y el Chol Chol', 'imperial'], ['Isla frente a la provincia de Arauco, donde, según la tradición, viajan las almas mapuches', 'isla mocha', 'mocha'], ['Sigla que nombra al instituto con sede en Punta Arenas que coordina la ciencia polar', 'inach', 'instituto antártico chileno']],
  J: [['Cerro y glaciar en la zona de Portillo y Los Andes', 'juncal'], ['Lago de la Patagonia que da nombre a una reserva cerca de Chile Chico', 'jeinimeni'], ['Apellido de Emilio, arquitecto de la Estación Mapocho y del Bellas Artes', 'jéquier', 'jecquier'], ['Hermana de los Carrera, bordadora de la primera bandera', 'javiera', 'javiera carrera']],
  L: [['Volcán de La Araucanía cuya erupción de 1988 formó el cráter Navidad', 'lonquimay'], ['Apellido de Baldomero, autor de «Sub terra»', 'lillo', 'baldomero lillo'], ['Apellido de José Victorino, escritor y político liberal que da nombre a un barrio de Santiago', 'lastarria'], ['Volcán que domina San Pedro de Atacama', 'licancabur']],
  M: [['Apellido de Humberto, biólogo de la autopoiesis', 'maturana', 'humberto maturana'], ['Puerto principal del archipiélago de las Guaitecas', 'melinka'], ['Ceremonia de sanación mapuche', 'machitún'], ['Apellido del doble campeón olímpico de Atenas 2004', 'massú', 'nicolás massú']],
  N: [['Isla de Puerto Williams', 'navarino', 'isla navarino'], ['Ceremonia de rogativa mapuche', 'nguillatún'], ['Puerto ___: puerta de entrada a Torres del Paine', 'natales'], ['Lago y pueblo cercanos a Panguipulli, junto a la reserva Huilo Huilo', 'neltume']],
  Ñ: [['Cerro de Temuco con un bosque nativo y copihues', 'ñielol'], ['Hermano o amigo, en mapudungún', 'peñi'], ['Unión ___: club de fútbol de Independencia, el de los hispanos', 'española'], ['Pueblo de la región de O\'Higgins donde se tejen chamantos', 'doñihue']],
  O: [['Comuna de la región de Valparaíso, puerta del cerro La Campana', 'olmué'], ['Aldea ceremonial del hombre pájaro en Rapa Nui', 'orongo'], ['Otro nombre de los selk\'nam', 'onas', 'ona'], ['Nombre del folclorista Plath, autor de «Folclor chileno»', 'oreste', 'oreste plath']],
  P: [['Capital de la provincia de Parinacota', 'putre'], ['Volcán gemelo del Pomerape', 'parinacota'], ['Apellido del poeta Carlos, autor de «Tarde en el hospital»', 'pezoa véliz', 'pezoa'], ['Votación de 1988 en que se eligió entre el «Sí» y el «No»', 'plebiscito']],
  Q: [['Ciudad donde termina la Ruta 5 Sur', 'quellón'], ['Ciudad del Sol, en la región de Valparaíso', 'quilpué'], ['Isla del archipiélago de Chiloé, con capital en Achao', 'quinchao'], ['Árbol nativo del sur en peligro, con frutos amarillos, que da nombre a una caleta', 'queule']],
  R: [['Apellido de Luis Emilio, fundador del Partido Obrero Socialista', 'recabarren', 'luis emilio recabarren'], ['Lago artificial de la región de O\'Higgins', 'rapel', 'lago rapel'], ['Informe de 1991 sobre violaciones a los derechos humanos', 'rettig', 'informe rettig'], ['Apellido de Germán, presidente entre 1901 y 1906', 'riesco', 'germán riesco']],
  S: [['Apellidos del cardenal que creó la Vicaría de la Solidaridad', 'silva henríquez', 'raúl silva henríquez'], ['Apellido de Rafael, ministro de Guerra en campaña en 1879', 'sotomayor'], ['Libertador argentino que cruzó los Andes', 'san martín', 'josé de san martín'], ['Ciudad del valle de Colchagua con un gran museo y un casino', 'santa cruz']],
  T: [['Jefe militar mapuche elegido en tiempos de guerra', 'toqui'], ['Pueblo del salar de Atacama con un campanario de piedra', 'toconao'], ['Apellido de Douglas, filántropo del parque Pumalín', 'tompkins', 'douglas tompkins'], ['Río que nace en el lago Villarrica', 'toltén']],
  U: [['Apellido de José Tomás, empresario del siglo XIX dueño de la mina de cobre de Tamaya', 'urmeneta'], ['Apellido de Armando, poeta, autor de «No hay lugar»', 'uribe', 'armando uribe'], ['Lengua del pueblo mapuche', 'mapudungún', 'mapudungun'], ['Lago, volcán y parque nacional cercanos a Osorno', 'puyehue']],
  V: [['Apellido de Francisco, neurobiólogo que trabajó con Maturana', 'varela', 'francisco varela'], ['Ciudad del valle del Huasco', 'vallenar'], ['Informe sobre prisión política y tortura publicado en 2004', 'valech', 'informe valech'], ['Apellido de Antonio, ministro del Interior de Manuel Montt', 'varas', 'antonio varas']],
  X: [['___ Libertadora del Perú: zarpó de Valparaíso en 1820', 'expedición'], ['Lo que sufrieron los jesuitas en 1767', 'expulsión'], ['Incorporación de Rapa Nui a Chile en 1888', 'anexión'], ['Isla de las Desventuradas, vecina de San Ambrosio: San ___', 'félix', 'san félix']],
  Y: [['Otro nombre del pueblo yagán', 'yámana', 'yamana'], ['Apellido de Eliodoro, fundador del diario «La Nación»', 'yáñez', 'eliodoro yáñez'], ['Apellido de la familia palestina dueña de una gran textil de Santiago', 'yarur'], ['Pueblo originario del altiplano de Arica y Tarapacá', 'aymara']],
  Z: [['Apellido de José Ignacio, ministro de Guerra de O\'Higgins', 'zenteno'], ['Apellido de José, músico autor del «Himno de Yungay»', 'zapiola'], ['Apellido de Isidora, impulsora del primer conservatorio de música', 'zegers', 'isidora zegers'], ['Apellido de Andrés, político democratacristiano que presidió el Senado', 'zaldívar']],
});

// ---------------- Kids · general ----------------
exports.ruedasKids = ruedas({
  A: [['Color del cielo despejado', 'azul'], ['Persona que viaja al espacio', 'astronauta'], ['Pieza pesada de fierro que detiene el barco', 'ancla']],
  B: [['Redondito, sirve para abrochar la camisa', 'botón'], ['Con ella comes y hablas', 'boca'], ['Animal de orejas largas, amigo de Shrek', 'burro']],
  C: [['Vehículo grande que lleva carga', 'camión'], ['Cubierto para tomar la sopa', 'cuchara'], ['Animal con rayas blancas y negras', 'cebra']],
  D: [['Animal de los cuentos que vuela y echa fuego', 'dragón'], ['Es blanco, está en tu boca y mastica', 'diente'], ['Día después del sábado', 'domingo']],
  E: [['Cajita donde guardas los lápices', 'estuche'], ['Animalito lleno de púas', 'erizo'], ['Blancanieves vivía con siete de ellos', 'enano', 'enanos', 'enanito', 'enanitos']],
  F: [['Se lanza con un arco', 'flecha'], ['Tu mamá, tu papá y tus hermanos son tu…', 'familia'], ['Fruta roja con pepitas por fuera', 'frutilla']],
  G: [['Abriga la cabeza en invierno', 'gorro'], ['Sirve para borrar lo que escribes con lápiz', 'goma'], ['Canta «quiquiriquí» en la mañana', 'gallo']],
  H: [['Hijo de tus mismos papás', 'hermano', 'hermana'], ['Sirve para coser y para encumbrar volantines', 'hilo'], ['Marca que deja tu pie en la arena', 'huella']],
  I: [['Idioma en que «perro» se dice «dog»', 'inglés'], ['Máquina que pasa los dibujos del computador al papel', 'impresora'], ['La guitarra y el tambor son cada uno un…', 'instrumento']],
  J: [['Recipiente con asa para servir agua o jugo', 'jarra'], ['Persona que participa en un partido', 'jugador', 'jugadora'], ['Día que viene después del miércoles', 'jueves']],
  L: [['Es blanca y la da la vaca', 'leche'], ['La sacas de la boca para comer helado', 'lengua'], ['Agua que cae del cielo', 'lluvia']],
  M: [['Mueble donde se pone la comida', 'mesa'], ['Insecto que molesta y se para en la comida', 'mosca'], ['Tiene cinco dedos', 'mano']],
  N: [['Casa que hacen los pájaros', 'nido'], ['Número que sigue al ocho', 'nueve'], ['Cuando sale la luna y nos vamos a dormir', 'noche']],
  Ñ: [['Lugar de la casa donde está la ducha', 'baño'], ['La tienes al final de cada dedo y a veces se pinta', 'uña'], ['Día en que soplas las velas', 'cumpleaños']],
  O: [['Número que sigue al diez', 'once'], ['Estación del año en que se caen las hojas', 'otoño'], ['En ella se cocinan los fideos', 'olla']],
  P: [['Se hace con harina y se come con mantequilla', 'pan'], ['Mascota que ladra', 'perro'], ['Tiene cinco dedos y va dentro del zapato', 'pie']],
  Q: [['Bizcocho que se hace en el horno para la once', 'queque'], ['Insecto que pica y zumba en la noche', 'mosquito'], ['Con ella se le pega a la pelota en el tenis', 'raqueta']],
  R: [['La bicicleta tiene dos', 'rueda', 'ruedas'], ['Flor con espinas', 'rosa'], ['Color de los tomates', 'rojo']],
  S: [['Animal verde que vive en los charcos, parecido a la rana', 'sapo'], ['Se pone en la cabeza para el sol', 'sombrero'], ['Comida caliente que se toma con cuchara', 'sopa']],
  T: [['Felino con rayas naranjas y negras', 'tigre'], ['Se come en los cumpleaños, con velas', 'torta'], ['Sirven para cortar papel', 'tijeras', 'tijera']],
  U: [['Todo lo que existe: planetas, estrellas y galaxias', 'universo'], ['Parece algodón y flota en el cielo', 'nube'], ['Bichito que salta y pica a los perros', 'pulga']],
  V: [['Se prende cuando se corta la luz', 'vela'], ['Color de las hojas y del pasto', 'verde'], ['Mueve las hojas de los árboles y sopla', 'viento']],
  X: [['La ___: Dora, la niña de la mochila que habla', 'exploradora'], ['Ser que viene de otro planeta', 'extraterrestre'], ['Paseo que haces con tu curso para conocer un lugar', 'excursión']],
  Y: [['Lugar con arena y olas', 'playa'], ['Lo que comes al levantarte', 'desayuno'], ['Quinto mes del año', 'mayo']],
  Z: [['Insecto flaco que pica en verano', 'zancudo'], ['En ella se toma la leche caliente', 'taza'], ['Comida redonda con queso y tomate', 'pizza']],
});

// ---------------- Kids · Chile ----------------
exports.ruedasChileKids = ruedas({
  A: [['Animal del norte con lana muy suave, primo de la llama', 'alpaca'], ['Continente helado del sur, donde Chile tiene bases', 'antártica', 'antártida'], ['Carne a la parrilla que se come en Fiestas Patrias', 'asado']],
  B: [['Animal gigante que nada en el mar chileno; la azul es la más grande', 'ballena'], ['Masa dulce y redonda, rellena de manjar o crema', 'berlín'], ['Lugar con muchos árboles, como los del sur', 'bosque']],
  C: [['Pajarraco de ojotas que siempre termina en «¡Plop!»', 'condorito'], ['Gran cadena de montañas que se ve nevada', 'cordillera'], ['Pan con vienesa, palta, tomate y mayonesa', 'completo']],
  D: [['Baile de La Tirana con máscaras y cuernos', 'diablada'], ['Animal muy inteligente que salta en el mar', 'delfín'], ['Señor que animó la Teletón por muchos años: Don…', 'don francisco', 'francisco']],
  E: [['Lugar donde juega la Roja', 'estadio'], ['Animal del mar con púas que se come con limón', 'erizo'], ['Las lleva el huaso en las botas y suenan al caminar', 'espuelas', 'espuela']],
  F: [['Torre con luz que guía a los barcos', 'faro'], ['Deporte de Alexis Sánchez y Arturo Vidal', 'fútbol'], ['Bailes, cantos y tradiciones de un país', 'folclore', 'folclor']],
  G: [['Ave blanca de la playa', 'gaviota'], ['Instrumento de cuerdas que acompaña la cueca', 'guitarra'], ['Personaje de «31 minutos» que dice ser el favorito de los niños', 'guaripolo']],
  H: [['Canción que empieza «Puro, Chile, es tu cielo azulado»: el ___ Nacional', 'himno'], ['Durazno seco que va con el mote', 'huesillo'], ['Agua congelada de los glaciares', 'hielo']],
  I: [['Lo que Chile celebra: ser libre de España', 'independencia'], ['En Chiloé hay muchas y son de madera', 'iglesia', 'iglesias'], ['Completo con palta, tomate y mayonesa: completo ___', 'italiano']],
  J: [['Personaje blanco y peludo de «31 minutos», el productor', 'juanín', 'juanín juan harry'], ['Mes en que empieza el invierno en Chile', 'junio'], ['Persona que monta a caballo', 'jinete']],
  L: [['Mil pesos, en Chile', 'luca'], ['Ave verde que repite palabras; en Chile hay uno llamado tricahue', 'loro'], ['Cae mucho en el sur y casi nada en el desierto', 'lluvia']],
  M: [['Pan que se parte en cuatro', 'marraqueta'], ['Tren que va por debajo de Santiago', 'metro'], ['Animalito de los bosques del sur que no es un mono, aunque lo parezca por su nombre', 'monito del monte']],
  N: [['Programa de la tele con las noticias, como el de Tulio', 'noticiero'], ['Número del mes de septiembre', 'nueve'], ['Así está el cielo cuando no se ve el sol', 'nublado']],
  Ñ: [['Ciudad del festival y del reloj de flores', 'viña del mar', 'viña'], ['Es más alta que un cerro', 'montaña'], ['Madera que se quema para calentar la casa en el sur', 'leña']],
  O: [['Zapato abierto que usa Condorito', 'ojota', 'ojotas'], ['La montan los surfistas de Pichilemu', 'ola'], ['Ballena negra y blanca, muy cazadora', 'orca']],
  P: [['Gran gato de la cordillera', 'puma'], ['Ave que no vuela y vive en la costa y en la Antártica', 'pingüino'], ['Niño de los libros de Marcela Paz', 'papelucho']],
  Q: [['Techo con parrilla para hacer asados', 'quincho'], ['Se le pone a la empanada frita y se derrite', 'queso'], ['Flauta del norte que se toca en los Andes', 'quena']],
  R: [['Casa tradicional mapuche', 'ruca'], ['Ciudad al sur de Santiago, capital de la región de O\'Higgins', 'rancagua'], ['Juguete de papel que gira con el viento', 'remolino']],
  S: [['Fruta grande, verde por fuera y roja por dentro', 'sandía'], ['Desierto blanco de sal, como el de Atacama', 'salar'], ['Deporte de Pichilemu, sobre una tabla', 'surf']],
  T: [['Conductor del noticiero de «31 minutos»', 'tulio', 'tulio triviño'], ['Avanza por rieles', 'tren'], ['Es rojo y va en el completo', 'tomate']],
  U: [['Cantidad de estrellas que tiene la bandera chilena', 'una', 'uno'], ['Pueblo originario que vive en el sur', 'mapuche'], ['Juego de saltar en un pie sobre cuadrados dibujados', 'luche']],
  V: [['Ciudad del sur con ríos y lobos marinos', 'valdivia'], ['Estación de las vacaciones largas', 'verano'], ['Animal del sur que da leche', 'vaca']],
  X: [['Nombre del futbolista Sánchez', 'alexis'], ['Aparato rojo que apaga incendios', 'extintor'], ['Lo que lees en un libro del colegio', 'texto']],
  Y: [['Novia de Condorito', 'yayita'], ['Alga larga y café que se come', 'cochayuyo'], ['Pareja de bueyes que tira una carreta', 'yunta']],
  Z: [['Sopa con pollo o carne, papa, zapallo y choclo', 'cazuela'], ['Granitos blancos que se comen con carne o huevo', 'arroz'], ['Ropa que usas para hacer educación física', 'buzo']],
});
