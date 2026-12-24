// Contenido del juego. Edítalo libremente: añade preguntas, palabras o ruedas nuevas.
// Las respuestas se comparan sin tildes ni mayúsculas, y se admite una errata en palabras largas.

// Ronda 1 — la PRIMERA opción es siempre la correcta (en pantalla se barajan).
exports.preguntasRapidas = [
  { pregunta: '¿Cuál es el planeta más grande del sistema solar?', opciones: ['Júpiter', 'Saturno', 'Neptuno', 'La Tierra'] },
  { pregunta: '¿Cuántos lados tiene un hexágono?', opciones: ['6', '5', '7', '8'] },
  { pregunta: '¿Cuál es la capital de Chile?', opciones: ['Santiago', 'Valparaíso', 'Concepción', 'Antofagasta'] },
  { pregunta: '¿Qué gas absorben las plantas para hacer la fotosíntesis?', opciones: ['Dióxido de carbono', 'Oxígeno', 'Nitrógeno', 'Helio'] },
  { pregunta: '¿En qué continente está Egipto?', opciones: ['África', 'Asia', 'Europa', 'Oceanía'] },
  { pregunta: '¿Cuántos jugadores tiene un equipo de fútbol en la cancha?', opciones: ['11', '10', '9', '12'] },
  { pregunta: '¿Quién pintó la Mona Lisa?', opciones: ['Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Miguel Ángel'] },
  { pregunta: '¿Cuál es el océano más grande del mundo?', opciones: ['Pacífico', 'Atlántico', 'Índico', 'Ártico'] },
  { pregunta: '¿Cuál es el animal terrestre más rápido?', opciones: ['Guepardo', 'León', 'Caballo', 'Gacela'] },
  { pregunta: '¿Cuál es el río más largo de Sudamérica?', opciones: ['Amazonas', 'Paraná', 'Orinoco', 'Biobío'] },
  { pregunta: '¿Cuánto es 7 × 8?', opciones: ['56', '54', '58', '64'] },
  { pregunta: '¿En qué año llegó el ser humano a la Luna?', opciones: ['1969', '1959', '1975', '1981'] },
  { pregunta: '¿Qué cordillera recorre Chile de norte a sur?', opciones: ['Los Andes', 'Los Alpes', 'El Himalaya', 'Los Pirineos'] },
  { pregunta: '¿Cuántos días tiene un año bisiesto?', opciones: ['366', '365', '364', '360'] },
  { pregunta: '¿Qué instrumento tiene teclas blancas y negras?', opciones: ['Piano', 'Violín', 'Trompeta', 'Arpa'] },
  { pregunta: '¿Cuál es el metal más conductor de la electricidad?', opciones: ['Plata', 'Hierro', 'Aluminio', 'Plomo'] },
];

// Ronda 2 — palabra que se va revelando + pista.
exports.palabrasOcultas = [
  { pista: 'Fruta', palabra: 'Manzana' },
  { pista: 'País', palabra: 'Argentina' },
  { pista: 'Animal', palabra: 'Cocodrilo' },
  { pista: 'Deporte', palabra: 'Natación' },
  { pista: 'Instrumento musical', palabra: 'Trompeta' },
  { pista: 'Profesión', palabra: 'Bombero' },
  { pista: 'Planeta', palabra: 'Mercurio' },
  { pista: 'Comida', palabra: 'Empanada' },
  { pista: 'Ciudad', palabra: 'Valparaíso' },
  { pista: 'Utensilio de cocina', palabra: 'Sartén' },
  { pista: 'Medio de transporte', palabra: 'Bicicleta' },
  { pista: 'Parte del cuerpo', palabra: 'Rodilla' },
];

// Rueda final — cada rueda es una lista de letras. tipo: 'empieza' o 'contiene'.
// Se eligen 2 ruedas distintas al azar (una por equipo). Puedes añadir más.
const L = (letra, tipo, pista, ...respuestas) => ({ letra, tipo, pista, respuestas });

exports.ruedas = [
  [
    L('A', 'empieza', 'Ave rapaz diurna de gran tamaño, vista muy aguda y vuelo rapidísimo', 'águila'),
    L('B', 'empieza', 'Fruto alargado y algo curvo, de corteza amarilla y carne blanca y dulce, que crece en racimos', 'banana'),
    L('C', 'empieza', 'Rumiante corpulento, de cuello largo y dos gibas en el dorso, oriundo de Asia central', 'camello'),
    L('D', 'empieza', 'Cada una de las piezas duras y blancas engastadas en las mandíbulas, que sirven para masticar', 'diente'),
    L('E', 'empieza', 'Mamífero proboscidio, el mayor de los animales terrestres, con trompa y dos colmillos de marfil', 'elefante'),
    L('F', 'empieza', 'Establecimiento donde se preparan y venden medicamentos', 'farmacia'),
    L('G', 'empieza', 'Mamífero félido doméstico, de cabeza redonda, lengua muy áspera y pelaje suave, buen cazador de ratones', 'gato'),
    L('H', 'empieza', 'Agua convertida en cuerpo sólido y cristalino por un descenso suficiente de temperatura', 'hielo'),
    L('I', 'empieza', 'Porción de tierra rodeada enteramente de agua', 'isla'),
    L('J', 'empieza', 'Pasta soluble en agua, hecha de un álcali y un cuerpo graso, que sirve para lavar', 'jabón'),
    L('K', 'empieza', 'Unidad básica de masa del Sistema Internacional, equivalente a la de un litro de agua', 'kilo', 'kilogramo'),
    L('L', 'empieza', 'Único satélite natural de la Tierra', 'luna'),
    L('M', 'empieza', 'Masa de agua salada que cubre la mayor parte de la superficie terrestre', 'mar'),
    L('N', 'empieza', 'Agua helada que cae de las nubes en copos blancos formados por cristales muy pequeños', 'nieve'),
    L('Ñ', 'contiene', 'En el día que seguirá inmediatamente al de hoy', 'mañana'),
    L('O', 'empieza', 'Mamífero carnicero plantígrado, de gran tamaño, pelaje largo y espeso y cola muy corta, que hiberna', 'oso'),
    L('P', 'empieza', 'Instrumento musical de teclado cuyas cuerdas metálicas son golpeadas por macillos', 'piano'),
    L('Q', 'empieza', 'Producto obtenido por maduración de la cuajada de la leche', 'queso'),
    L('R', 'empieza', 'Mamífero roedor pequeño, de pelaje gris y cola larga, muy fecundo y ágil, que vive en las casas', 'ratón'),
    L('S', 'empieza', 'Estrella luminosa, centro de nuestro sistema planetario', 'sol'),
    L('T', 'empieza', 'Baya casi roja, de superficie lisa y brillante y pulpa con muchas semillas, muy usada en ensaladas', 'tomate'),
    L('U', 'empieza', 'Fruto de la vid: baya redonda y jugosa que nace apiñada con otras en racimos', 'uva'),
    L('V', 'empieza', 'Recipiente, por lo común de vidrio y forma cilíndrica, que sirve para beber', 'vaso'),
    L('W', 'contiene', 'Emparedado hecho con dos rebanadas de pan de molde entre las que se ponen alimentos', 'sándwich', 'sandwich'),
    L('X', 'contiene', 'Automóvil de alquiler con conductor, que cobra según la distancia recorrida', 'taxi'),
    L('Y', 'empieza', 'Porción central y amarilla del huevo de las aves', 'yema'),
    L('Z', 'empieza', 'Calzado que no pasa del tobillo, con la parte inferior de suela', 'zapato'),
  ],
  [
    L('A', 'empieza', 'Vehículo más pesado que el aire, con alas, que vuela propulsado por uno o varios motores', 'avión'),
    L('B', 'empieza', 'Construcción cóncava capaz de flotar que sirve como medio de transporte por el agua', 'barco', 'buque'),
    L('C', 'empieza', 'Lugar fuerte, cercado de murallas, baluartes, fosos y otras fortificaciones', 'castillo'),
    L('D', 'empieza', 'Reptil fósil de la era mesozoica, entre los que están los animales terrestres más grandes que han existido', 'dinosaurio'),
    L('E', 'empieza', 'Cada uno de los grupos que se disputan el triunfo en ciertos deportes', 'equipo'),
    L('F', 'empieza', 'Calor y luz producidos por la combustión', 'fuego'),
    L('G', 'empieza', 'Instrumento musical de cuerda, con caja de madera en forma de ocho y un mástil con trastes; suele tener seis cuerdas', 'guitarra'),
    L('H', 'empieza', 'Insecto himenóptero pequeño que vive en sociedad, en galerías bajo tierra donde almacena alimento', 'hormiga'),
    L('I', 'empieza', 'Templo cristiano', 'iglesia'),
    L('J', 'empieza', 'Terreno donde se cultivan plantas con fines ornamentales', 'jardín'),
    L('K', 'empieza', 'Modalidad de lucha japonesa en la que se golpea con el borde de la mano, los codos o los pies', 'karate', 'kárate'),
    L('L', 'empieza', 'Mamífero félido de pelaje entre amarillo y rojo, cuyo macho tiene una larga melena', 'león'),
    L('M', 'empieza', 'Insecto díptero muy común, de cuerpo negro, alas transparentes y patas con uñas y ventosas', 'mosca'),
    L('N', 'empieza', 'Fruto cítrico redondo, de corteza rugosa entre roja y amarilla y pulpa dividida en gajos', 'naranja'),
    L('Ñ', 'contiene', 'Arácnido que produce un hilo sedoso con el que fabrica telas para atrapar a sus presas', 'araña'),
    L('O', 'empieza', 'Órgano de la vista en el ser humano y en los animales', 'ojo'),
    L('P', 'empieza', 'Ave palmípeda de plumaje negro y blanco, con alas cortas que le sirven para nadar, propia de los mares fríos del sur', 'pingüino'),
    L('Q', 'empieza', 'Diez más cinco', 'quince'),
    L('R', 'empieza', 'Máquina dotada de un movimiento uniforme que sirve para medir el tiempo o dividir el día en horas', 'reloj'),
    L('S', 'empieza', 'Asiento con respaldo, por lo general con cuatro patas, en que solo cabe una persona', 'silla'),
    L('T', 'empieza', 'Medio de transporte formado por una serie de vagones arrastrados por una locomotora', 'tren'),
    L('U', 'empieza', 'Animal fabuloso con forma de caballo y un cuerno recto en mitad de la frente', 'unicornio'),
    L('V', 'empieza', 'Estación más calurosa del año, entre la primavera y el otoño', 'verano'),
    L('W', 'empieza', 'Red informática de páginas enlazadas a la que se accede por internet', 'web'),
    L('X', 'empieza', 'Instrumento musical de percusión formado por láminas de madera que se golpean con dos baquetas', 'xilófono'),
    L('Y', 'empieza', 'Bóvido de gran tamaño y pelaje largo que vive en las altas montañas del Tíbet', 'yak'),
    L('Z', 'empieza', 'Raíz comestible, fusiforme, amarilla o rojiza y jugosa, de una planta umbelífera', 'zanahoria'),
  ],
  [
    L('A', 'empieza', 'Del color del cielo sin nubes', 'azul'),
    L('B', 'empieza', 'Entidad que realiza operaciones financieras con el dinero de sus clientes, como guardarlo o prestarlo', 'banco'),
    L('C', 'empieza', 'Mamífero lagomorfo de orejas largas, pelo espeso y patas traseras más largas que las delanteras', 'conejo'),
    L('D', 'empieza', 'Persona que, con el título correspondiente, se dedica a curar o prevenir las enfermedades', 'doctor', 'doctora'),
    L('E', 'empieza', 'Serie de peldaños que sirve para subir y bajar', 'escalera'),
    L('F', 'empieza', 'Instrumento musical de viento en forma de tubo con agujeros; la travesera se toca de lado', 'flauta'),
    L('G', 'empieza', 'Ave de corral de pico corto, cresta roja y alas que apenas le sirven para volar, que pone huevos', 'gallina'),
    L('H', 'empieza', 'Establecimiento destinado al diagnóstico y tratamiento de enfermos', 'hospital'),
    L('I', 'empieza', 'Mineral de hierro que tiene la propiedad de atraer el hierro, el acero y otros cuerpos', 'imán'),
    L('J', 'empieza', 'Mamífero rumiante africano de cuello muy largo y esbelto y pelaje gris claro con manchas', 'jirafa'),
    L('K', 'empieza', 'Fruto de piel parda y vellosa y pulpa verde y jugosa con pequeñas semillas negras', 'kiwi'),
    L('L', 'empieza', 'Conjunto de muchas hojas de papel, impresas y encuadernadas, que forman un volumen', 'libro'),
    L('M', 'empieza', 'Mamífero primate, especialmente el de cola larga, ágil y que vive en los árboles', 'mono'),
    L('N', 'empieza', 'Ocho más uno', 'nueve'),
    L('Ñ', 'empieza', 'Ave corredora americana parecida al avestruz, pero más pequeña y con tres dedos en cada pie', 'ñandú'),
    L('O', 'empieza', 'Décimo mes del año, que tiene treinta y un días', 'octubre'),
    L('P', 'empieza', 'Ave tropical de pico fuerte y curvo y plumaje de colores vivos, que aprende a repetir palabras', 'papagayo', 'perico'),
    L('Q', 'empieza', 'Que no tiene o no hace movimiento', 'quieto'),
    L('R', 'empieza', 'Flor de tallo espinoso, de pétalos suaves y aroma agradable, símbolo del amor', 'rosa'),
    L('S', 'empieza', 'Reptil ofidio de cuerpo largo y estrecho, sin patas, que se mueve arrastrándose', 'serpiente'),
    L('T', 'empieza', 'Reptil quelonio protegido por un caparazón, que se mueve con gran lentitud', 'tortuga'),
    L('U', 'empieza', 'Parte dura y córnea que crece en el extremo de los dedos', 'uña'),
    L('V', 'empieza', 'Hembra del toro', 'vaca'),
    L('W', 'empieza', 'Juego de pelota que se practica en una piscina entre dos equipos de siete nadadores', 'waterpolo', 'water polo'),
    L('X', 'contiene', 'Elemento químico gaseoso, esencial en la respiración, que forma parte del aire y del agua', 'oxígeno'),
    L('Y', 'empieza', 'Embarcación de gala o de recreo', 'yate'),
    L('Z', 'empieza', 'Mamífero cánido de hocico alargado, pelaje rojizo y cola larga y peluda, famoso por su astucia', 'zorro'),
  ],
];

// =====================================================================
// TEMÁTICA CHILENA — se usa con el tema «Solo Chile» o «Mixto»
// (el presentador elige el tema en su panel antes de empezar).
// =====================================================================

exports.preguntasChile = [
  { pregunta: '¿Cuál es la flor nacional de Chile?', opciones: ['Copihue', 'Rosa', 'Clavel', 'Azucena'] },
  { pregunta: '¿Qué poeta chilena fue la primera persona latinoamericana en ganar el Nobel de Literatura?', opciones: ['Gabriela Mistral', 'Violeta Parra', 'Isabel Allende', 'Marcela Paz'] },
  { pregunta: '¿En qué año recibió Pablo Neruda el Premio Nobel de Literatura?', opciones: ['1971', '1945', '1967', '1982'] },
  { pregunta: '¿Cuál es el baile nacional de Chile?', opciones: ['La cueca', 'El tango', 'La cumbia', 'El joropo'] },
  { pregunta: '¿En qué cerro de Santiago está la gran estatua de la Virgen?', opciones: ['San Cristóbal', 'Santa Lucía', 'Manquehue', 'El Plomo'] },
  { pregunta: '¿Qué isla chilena es famosa por sus moáis?', opciones: ['Rapa Nui (Isla de Pascua)', 'Chiloé', 'Robinson Crusoe', 'Isla Mocha'] },
  { pregunta: '¿Cómo se llama el desierto del norte de Chile, el más árido del planeta?', opciones: ['Atacama', 'Sahara', 'Gobi', 'Sechura'] },
  { pregunta: '¿Qué ave aparece en el escudo de Chile junto al huemul?', opciones: ['El cóndor', 'El águila', 'El loro tricahue', 'El pingüino'] },
  { pregunta: '¿Qué día se celebran las Fiestas Patrias en Chile?', opciones: ['18 de septiembre', '21 de mayo', '12 de octubre', '1 de enero'] },
  { pregunta: '¿Cuántas Copas América ha ganado la selección chilena de fútbol?', opciones: ['2', '1', '0', '3'] },
  { pregunta: '¿Cuál es el principal producto de exportación de Chile?', opciones: ['Cobre', 'Oro', 'Plata', 'Petróleo'] },
  { pregunta: '¿Qué canal separa la Isla Grande de Chiloé del continente?', opciones: ['Canal de Chacao', 'Canal Beagle', 'Canal de Panamá', 'Canal Moraleda'] },
  { pregunta: '¿Quién compuso «Gracias a la vida»?', opciones: ['Violeta Parra', 'Víctor Jara', 'Los Jaivas', 'Mon Laferte'] },
  { pregunta: '¿Qué personaje de cómic creó el dibujante chileno Pepo?', opciones: ['Condorito', 'Mafalda', 'Patoruzú', 'El Eternauta'] },
  { pregunta: '¿Qué bebida de uva fermentada es típica de las Fiestas Patrias?', opciones: ['Chicha', 'Pisco', 'Mote con huesillo', 'Chocolate caliente'] },
  { pregunta: '¿Cuál es la región más austral de Chile?', opciones: ['Magallanes', 'Aysén', 'Los Lagos', 'Los Ríos'] },
  { pregunta: '¿Qué ciudad chilena es conocida como «la Joya del Pacífico»?', opciones: ['Valparaíso', 'Viña del Mar', 'Iquique', 'La Serena'] },
  { pregunta: '¿Cuántas regiones tiene Chile?', opciones: ['16', '13', '15', '18'] },
  { pregunta: '¿Cuál es el edificio más alto de Chile?', opciones: ['Gran Torre Santiago', 'Torre Entel', 'Edificio Titanium', 'Torre Telefónica'] },
  { pregunta: '¿Cómo se llama en Chile la merienda de la tarde con té y pan?', opciones: ['Once', 'Brunch', 'Colación', 'Picoteo'] },
];

exports.palabrasOcultasChile = [
  { pista: 'Comida típica chilena', palabra: 'Sopaipilla' },
  { pista: 'Flor nacional', palabra: 'Copihue' },
  { pista: 'Animal del escudo', palabra: 'Huemul' },
  { pista: 'Personaje de cómic chileno', palabra: 'Condorito' },
  { pista: 'Desierto chileno', palabra: 'Atacama' },
  { pista: 'Partido de fútbol informal', palabra: 'Pichanga' },
  { pista: 'Pan chileno', palabra: 'Marraqueta' },
  { pista: 'Comida típica chilena', palabra: 'Pastel de choclo' },
  { pista: 'Hombre de campo chileno', palabra: 'Huaso' },
  { pista: 'Isla del sur de Chile', palabra: 'Chiloé' },
  { pista: 'Bebida típica de verano', palabra: 'Mote con huesillo' },
  { pista: 'Bebé, en Chile', palabra: 'Guagua' },
];

exports.ruedasChile = [
  [
    L('A', 'empieza', 'Desierto del norte de Chile, el más árido del mundo', 'atacama'),
    L('B', 'empieza', 'Río que da nombre a la región cuya capital es Concepción', 'biobío', 'bío bío'),
    L('C', 'empieza', 'Personaje de cómic chileno creado por Pepo', 'condorito'),
    L('D', 'empieza', 'Así llaman en Chile a las Fiestas Patrias, por el día en que se celebran', 'dieciocho'),
    L('E', 'empieza', 'Masa de pan rellena, cocida al horno o frita; la de pino no falta para el 18', 'empanada'),
    L('F', 'empieza', 'En Chile, puesto en que se despachan comidas y bebidas durante las fiestas populares, como el 18', 'fonda'),
    L('G', 'empieza', 'En Chile, niño de pecho', 'guagua'),
    L('H', 'empieza', 'Ciervo de los Andes australes que figura en el escudo de Chile', 'huemul'),
    L('I', 'empieza', 'Ciudad portuaria del norte, capital de la región de Tarapacá', 'iquique'),
    L('J', 'empieza', 'Archipiélago chileno donde vivió el marinero que inspiró a Robinson Crusoe', 'juan fernández'),
    L('K', 'empieza', 'Pueblo nómada del mar que habitaba los canales de la Patagonia', 'kawésqar', 'kaweskar'),
    L('L', 'empieza', 'Gran lago del sur, a orillas de Puerto Varas y Frutillar', 'llanquihue'),
    L('M', 'empieza', 'En Chile, pan de corteza crujiente formado por cuatro trozos que se separan con facilidad', 'marraqueta'),
    L('N', 'empieza', 'Apellido del poeta chileno Premio Nobel de 1971', 'neruda'),
    L('Ñ', 'empieza', 'Región chilena creada en 2018, cuya capital es Chillán', 'ñuble'),
    L('O', 'empieza', 'Ciudad y volcán del sur de Chile, de cono casi perfecto', 'osorno'),
    L('P', 'empieza', 'Aguardiente de uva con el que se prepara un famoso sour', 'pisco'),
    L('Q', 'empieza', 'En Chile, perro ordinario, sin raza', 'quiltro'),
    L('R', 'empieza', 'Nombre originario de la Isla de Pascua', 'rapa nui'),
    L('S', 'empieza', 'Masa frita de harina y zapallo que en Chile se come los días de lluvia', 'sopaipilla'),
    L('T', 'empieza', 'Trago de pipeño con helado de piña que «hace temblar»', 'terremoto'),
    L('U', 'contiene', 'Baile de pareja suelta en que se agitan pañuelos; es el baile nacional de Chile', 'cueca'),
    L('V', 'empieza', 'Ciudad puerto con ascensores y cerros, patrimonio de la humanidad', 'valparaíso'),
    L('W', 'empieza', 'Santiago ___: club de fútbol de Valparaíso, el más antiguo de Chile en actividad', 'wanderers'),
    L('X', 'contiene', 'En Chile, el «colectivo» es un ___ con ruta fija', 'taxi'),
    L('Y', 'empieza', 'Pueblo originario del extremo sur de Chile, también llamado yámana', 'yagán'),
    L('Z', 'empieza', 'Fruto de corteza dura y pulpa anaranjada, llamado calabaza en otros países', 'zapallo'),
  ],
  [
    L('A', 'empieza', 'Ciudad del norte famosa por La Portada, un arco natural en el mar', 'antofagasta'),
    L('B', 'empieza', 'Sándwich chileno de carne con queso fundido que lleva el nombre de un presidente', 'barros luco'),
    L('C', 'empieza', 'Planta trepadora chilena de flores rojas o blancas en forma de campana; es la flor nacional', 'copihue'),
    L('D', 'empieza', 'Fruto de piel aterciopelada, carne jugosa y hueso rugoso; deshidratado se convierte en huesillo', 'durazno'),
    L('E', 'empieza', 'Emblema con los blasones de un Estado; el de Chile lleva un cóndor y un huemul', 'escudo'),
    L('F', 'empieza', 'Pueblo junto al lago Llanquihue famoso por su teatro sobre el agua', 'frutillar'),
    L('G', 'empieza', 'Nombre de pila de la poeta Mistral', 'gabriela'),
    L('H', 'empieza', 'En Chile, hombre del campo, que viste chupalla y manta', 'huaso'),
    L('I', 'empieza', 'Conjunto chileno de música andina fundado en 1967', 'inti illimani', 'inti-illimani'),
    L('J', 'empieza', 'Apellido del cantautor Víctor, autor de «Te recuerdo Amanda»', 'jara'),
    L('K', 'empieza', 'Pastel de origen alemán muy típico del sur de Chile', 'kuchen'),
    L('L', 'empieza', 'Fruto andino de pulpa amarilla y harinosa, muy usado en helados y postres', 'lúcuma'),
    L('M', 'empieza', 'En Chile, bebida refrescante de trigo cocido y duraznos secos', 'mote con huesillo', 'mote con huesillos', 'mote'),
    L('N', 'empieza', 'En Chile, pecíolo comestible del pangue, que se come crudo con sal', 'nalca'),
    L('Ñ', 'contiene', 'Ciudad jardín, sede de un famoso festival de la canción', 'viña del mar', 'viña'),
    L('O', 'empieza', 'En Chile, merienda de la tarde, con té y pan', 'once'),
    L('P', 'empieza', 'Ciervo pequeño de los Andes australes, el más pequeño del mundo', 'pudú'),
    L('Q', 'empieza', 'Conjunto chileno de la Nueva Canción, autor de «El pueblo unido»', 'quilapayún'),
    L('R', 'empieza', 'Deporte nacional de Chile, en que una collera de jinetes ataja un novillo en la medialuna', 'rodeo'),
    L('S', 'empieza', 'Capital de Chile', 'santiago'),
    L('T', 'empieza', 'Parque nacional de la Patagonia famoso por sus tres picos de granito', 'torres del paine'),
    L('U', 'contiene', 'Guiso caldoso de carne con papa, zapallo y choclo, muy típico de Chile', 'cazuela'),
    L('V', 'empieza', 'En Chile, armazón de papel y cañas que se eleva en el aire sujeta a un hilo', 'volantín'),
    L('W', 'empieza', 'Puerto ___: ciudad chilena considerada la más austral del mundo', 'williams', 'puerto williams'),
    L('X', 'contiene', 'Envío de productos a otro país para venderlos, como hace Chile con el cobre', 'exportación'),
    L('Y', 'contiene', 'Ribera del mar formada por arenales en superficie casi plana, como las de Viña del Mar', 'playa'),
    L('Z', 'empieza', 'Pájaro de plumaje pardo y vientre claro, muy común en los jardines chilenos', 'zorzal'),
  ],
];

// =====================================================================
// PRUEBAS EXTRA
// =====================================================================

// Verdadero o falso — v: true si la afirmación es verdadera
exports.verdaderoFalso = [
  { texto: 'El Sol es una estrella.', v: true },
  { texto: 'Las arañas son insectos.', v: false },
  { texto: 'Al nivel del mar, el agua hierve a 100 °C.', v: true },
  { texto: 'Los murciélagos son aves.', v: false },
  { texto: 'La Gran Muralla China se ve a simple vista desde la Luna.', v: false },
  { texto: 'El corazón humano tiene cuatro cavidades.', v: true },
  { texto: 'Los pingüinos viven en el Polo Norte.', v: false },
  { texto: 'El diamante está formado por carbono.', v: true },
  { texto: 'La luz viaja más rápido que el sonido.', v: true },
  { texto: 'El océano Atlántico es el más grande del mundo.', v: false },
  { texto: 'Un año normal tiene 52 semanas y un día.', v: true },
  { texto: 'Las ballenas son peces.', v: false },
];
exports.verdaderoFalsoChile = [
  { texto: 'Chile limita con Bolivia.', v: true },
  { texto: 'Chile limita con Brasil.', v: false },
  { texto: 'La capital de Chile es Valparaíso.', v: false },
  { texto: 'El Congreso Nacional de Chile está en Valparaíso.', v: true },
  { texto: 'La Isla de Pascua pertenece a Chile.', v: true },
  { texto: 'El huemul es un ave.', v: false },
  { texto: 'Chile ganó una Copa Mundial de fútbol.', v: false },
  { texto: 'El Mundial de fútbol de 1962 se jugó en Chile.', v: true },
  { texto: 'Gabriela Mistral ganó el Premio Nobel de Literatura.', v: true },
  { texto: 'La moneda de Chile es el sol.', v: false },
  { texto: 'El volcán Ojos del Salado está en la frontera entre Chile y Argentina.', v: true },
  { texto: 'La región de Magallanes está en el norte de Chile.', v: false },
];

// Letras revueltas — se muestran las letras desordenadas y una pista
exports.letrasRevueltas = [
  { pista: 'Animal', palabra: 'Elefante' },
  { pista: 'Instrumento', palabra: 'Guitarra' },
  { pista: 'Insecto', palabra: 'Mariposa' },
  { pista: 'Dulce', palabra: 'Chocolate' },
  { pista: 'Paisaje', palabra: 'Montaña' },
  { pista: 'Lugar', palabra: 'Escuela' },
  { pista: 'Animal', palabra: 'Tortuga' },
  { pista: 'Parte de la casa', palabra: 'Ventana' },
  { pista: 'Astronomía', palabra: 'Planeta' },
  { pista: 'Juguete', palabra: 'Pelota' },
];
exports.letrasRevueltasChile = [
  { pista: 'Comida típica', palabra: 'Humita' },
  { pista: 'Comida típica', palabra: 'Porotos' },
  { pista: 'Ciudad', palabra: 'Temuco' },
  { pista: 'Ciudad', palabra: 'Rancagua' },
  { pista: 'Fruta', palabra: 'Chirimoya' },
  { pista: 'Carne seca', palabra: 'Charqui' },
  { pista: 'Paisaje', palabra: 'Cordillera' },
  { pista: 'Juguete', palabra: 'Volantín' },
  { pista: 'Fruto patagónico', palabra: 'Calafate' },
  { pista: 'Árbol', palabra: 'Araucaria' },
];

// ¿Quién soy? — 3 pistas, de la más difícil a la más fácil
exports.quienSoy = [
  { pistas: ['Soy muy caliente', 'Los planetas giran a mi alrededor', 'Salgo por la mañana y me escondo por la tarde'], respuestas: ['sol', 'el sol'] },
  { pistas: ['Cambio de forma cada pocos días', 'Influyo en las mareas', 'Ilumino la noche'], respuestas: ['luna', 'la luna'] },
  { pistas: ['Soy de madera', 'Mi padre era carpintero', 'Me crece la nariz cuando miento'], respuestas: ['pinocho'] },
  { pistas: ['Tengo una memoria legendaria', 'Mis grandes orejas me ayudan a refrescarme', 'Tengo trompa'], respuestas: ['elefante'] },
  { pistas: ['Me abro cuando el cielo se nubla', 'Tengo varillas', 'Te protejo de la lluvia'], respuestas: ['paraguas'] },
  { pistas: ['Tengo manecillas', 'Doy vueltas sin moverme de mi sitio', 'Te digo la hora'], respuestas: ['reloj'] },
  { pistas: ['Navegué con tres barcos', 'Zarpé desde España en 1492', 'Llegué a América creyendo que eran las Indias'], respuestas: ['cristóbal colón', 'colón'] },
  { pistas: ['Nací en Alemania en 1879', 'Gané el Premio Nobel de Física', 'Mi fórmula más famosa es E = mc²'], respuestas: ['albert einstein', 'einstein'] },
];
exports.quienSoyChile = [
  { pistas: ['Nací en Parral', 'Tuve una casa en Isla Negra', 'Escribí «Veinte poemas de amor y una canción desesperada»'], respuestas: ['pablo neruda', 'neruda'] },
  { pistas: ['Fui profesora rural', 'Nací en Vicuña', 'Fui la primera latinoamericana en ganar el Nobel de Literatura'], respuestas: ['gabriela mistral', 'mistral'] },
  { pistas: ['Luché en la batalla de Rancagua', 'Fui Director Supremo', 'Me llaman el padre de la patria chilena'], respuestas: ["bernardo o'higgins", 'ohiggins', "o'higgins"] },
  { pistas: ['Nací en San Carlos, en Ñuble', 'Fui cantautora, pintora y bordadora', 'Compuse «Gracias a la vida»'], respuestas: ['violeta parra', 'violeta'] },
  { pistas: ['Fui abogado y marino', 'Combatí en la Guerra del Pacífico', 'Morí abordando el Huáscar en el combate naval de Iquique'], respuestas: ['arturo prat', 'prat'] },
  { pistas: ['Vivo en Pelotillehue', 'Mi novia se llama Yayita', 'Cuando algo sale mal, exijo una explicación'], respuestas: ['condorito'] },
  { pistas: ['Estoy en medio del océano Pacífico', 'Mis habitantes originarios son los rapanui', 'Soy famosa por los moáis'], respuestas: ['isla de pascua', 'rapa nui', 'pascua'] },
  { pistas: ['Nací en Tocopilla', 'Jugué en el Barcelona y en el Arsenal', 'Soy el máximo goleador de la historia de la selección chilena'], respuestas: ['alexis sánchez', 'alexis'] },
];

// Completa el refrán — se dice el comienzo y hay que decir el final
exports.refranes = [
  { inicio: 'Más vale pájaro en mano…', finales: ['que cien volando'] },
  { inicio: 'A caballo regalado…', finales: ['no se le miran los dientes', 'no se le mira el diente', 'no se le mira los dientes'] },
  { inicio: 'Camarón que se duerme…', finales: ['se lo lleva la corriente'] },
  { inicio: 'Dime con quién andas…', finales: ['y te diré quién eres'] },
  { inicio: 'Perro que ladra…', finales: ['no muerde'] },
  { inicio: 'En casa de herrero…', finales: ['cuchillo de palo'] },
  { inicio: 'No por mucho madrugar…', finales: ['amanece más temprano'] },
  { inicio: 'Al que madruga…', finales: ['dios lo ayuda', 'dios le ayuda'] },
  { inicio: 'Ojos que no ven…', finales: ['corazón que no siente'] },
  { inicio: 'Cría cuervos…', finales: ['y te sacarán los ojos'] },
];
exports.refranesChile = [
  { inicio: 'El que se fue a Melipilla…', finales: ['perdió su silla'] },
  { inicio: 'Al que le quede el poncho…', finales: ['que se lo ponga'] },
  { inicio: 'El que nace chicharra…', finales: ['muere cantando'] },
  { inicio: 'Más perdido que…', finales: ['el teniente bello'] },
  { inicio: 'Más chileno que…', finales: ['los porotos'] },
  { inicio: 'Donde manda capitán…', finales: ['no manda marinero'] },
  { inicio: 'Cuando el río suena…', finales: ['piedras trae', 'es porque piedras trae'] },
  { inicio: 'El que no llora…', finales: ['no mama'] },
];

// =====================================================================
// NIVEL DIFÍCIL — se usa cuando el presentador elige «Difícil»
// (mismo formato que arriba; si faltan rondas, se completan con las normales)
// =====================================================================

exports.preguntasRapidasDificil = [
  { pregunta: '¿Cuál es el elemento químico más abundante del universo?', opciones: ['Hidrógeno', 'Helio', 'Oxígeno', 'Carbono'] },
  { pregunta: '¿Qué científico formuló las tres leyes del movimiento?', opciones: ['Isaac Newton', 'Galileo Galilei', 'Johannes Kepler', 'Albert Einstein'] },
  { pregunta: '¿Cuál es la capital de Australia?', opciones: ['Canberra', 'Sídney', 'Melbourne', 'Perth'] },
  { pregunta: '¿Cuántos huesos tiene el cuerpo humano adulto?', opciones: ['206', '196', '212', '230'] },
  { pregunta: '¿En qué año cayó el Muro de Berlín?', opciones: ['1989', '1991', '1985', '1979'] },
  { pregunta: '¿Qué planeta tarda más en dar una vuelta sobre sí mismo?', opciones: ['Venus', 'Mercurio', 'Marte', 'Júpiter'] },
  { pregunta: '¿Quién escribió «Cien años de soledad»?', opciones: ['Gabriel García Márquez', 'Mario Vargas Llosa', 'Julio Cortázar', 'Jorge Luis Borges'] },
  { pregunta: 'Después de Brasil, ¿cuál es el país más grande de Sudamérica?', opciones: ['Argentina', 'Perú', 'Colombia', 'Bolivia'] },
  { pregunta: '¿Qué órgano produce la insulina?', opciones: ['Páncreas', 'Hígado', 'Riñón', 'Bazo'] },
  { pregunta: '¿Cuál es el símbolo químico del oro?', opciones: ['Au', 'Ag', 'Or', 'Go'] },
  { pregunta: '¿Qué idioma tiene más hablantes nativos en el mundo?', opciones: ['Chino mandarín', 'Inglés', 'Español', 'Hindi'] },
  { pregunta: '¿Cuántos planetas del sistema solar tienen anillos?', opciones: ['4', '1', '2', '3'] },
  { pregunta: '¿Qué pintor se cortó parte de una oreja?', opciones: ['Vincent van Gogh', 'Paul Gauguin', 'Claude Monet', 'Salvador Dalí'] },
  { pregunta: '¿Cuál es la montaña más alta de América?', opciones: ['Aconcagua', 'Ojos del Salado', 'Chimborazo', 'Huascarán'] },
];
exports.preguntasChileDificil = [
  { pregunta: '¿En qué año se proclamó la Independencia de Chile?', opciones: ['1818', '1810', '1817', '1823'] },
  { pregunta: '¿Qué batalla de 1817 abrió el camino a la independencia de Chile?', opciones: ['Chacabuco', 'Maipú', 'Rancagua', 'Yungay'] },
  { pregunta: '¿Quién fue el primero en usar el título de «Presidente de la República» en Chile?', opciones: ['Manuel Blanco Encalada', "Bernardo O'Higgins", 'José Miguel Carrera', 'Diego Portales'] },
  { pregunta: '¿Cuál es la capital de la región de Aysén?', opciones: ['Coyhaique', 'Puerto Aysén', 'Cochrane', 'Chile Chico'] },
  { pregunta: '¿En qué año ocurrió el terremoto de Valdivia, el más fuerte jamás registrado?', opciones: ['1960', '1939', '1985', '2010'] },
  { pregunta: '¿Qué escritor chileno escribió «Hijo de ladrón»?', opciones: ['Manuel Rojas', 'José Donoso', 'Alberto Blest Gana', 'Baldomero Lillo'] },
  { pregunta: '¿Qué novela de Alberto Blest Gana retrata la sociedad santiaguina del siglo XIX?', opciones: ['Martín Rivas', 'Casa grande', 'El roto', 'Coronación'] },
  { pregunta: '¿Qué tenista chileno llegó a ser número 1 del ranking ATP?', opciones: ['Marcelo Ríos', 'Fernando González', 'Nicolás Massú', 'Nicolás Jarry'] },
  { pregunta: '¿En qué región está el radiotelescopio ALMA?', opciones: ['Antofagasta', 'Atacama', 'Coquimbo', 'Tarapacá'] },
  { pregunta: '¿Cuál es el río más largo de Chile?', opciones: ['Loa', 'Biobío', 'Maule', 'Baker'] },
  { pregunta: '¿Bajo qué presidente se aprobó la ley de Reforma Agraria de 1967?', opciones: ['Eduardo Frei Montalva', 'Salvador Allende', 'Jorge Alessandri', 'Pedro Aguirre Cerda'] },
  { pregunta: '¿Cuál es el lago más grande de Chile?', opciones: ['General Carrera', 'Llanquihue', 'Ranco', 'Villarrica'] },
  { pregunta: '¿En qué año ganó Chile su primera Copa América?', opciones: ['2015', '2016', '1991', '2007'] },
  { pregunta: '¿Qué buque peruano capturó Chile en el combate de Angamos?', opciones: ['Huáscar', 'Independencia', 'Esmeralda', 'Covadonga'] },
];

exports.verdaderoFalsoDificil = [
  { texto: 'Botánicamente, el tomate es una fruta.', v: true },
  { texto: 'La sangre de los pulpos es azul.', v: true },
  { texto: 'Medido desde el centro de la Tierra, el Everest es el punto más alejado.', v: false },
  { texto: 'Venus es el planeta más caliente del sistema solar.', v: true },
  { texto: 'La Torre Eiffel es un poco más alta en verano que en invierno.', v: true },
  { texto: 'Napoleón era mucho más bajo que el promedio de su época.', v: false },
  { texto: 'Los seres humanos usan solo el 10 % de su cerebro.', v: false },
  { texto: 'En Mercurio, un año dura menos que un día solar.', v: true },
  { texto: 'El sonido viaja más rápido en el agua que en el aire.', v: true },
  { texto: 'Los tiburones son mamíferos.', v: false },
  { texto: 'El ADN de humanos y chimpancés coincide en más de un 95 %.', v: true },
  { texto: 'La Gran Muralla China es una sola muralla continua.', v: false },
];
exports.verdaderoFalsoChileDificil = [
  { texto: 'Todos los países reconocen la soberanía de Chile sobre su territorio antártico.', v: false },
  { texto: 'La isla Robinson Crusoe pertenece al archipiélago Juan Fernández.', v: true },
  { texto: 'Valdivia fue fundada antes que Santiago.', v: false },
  { texto: 'El estrecho de Magallanes une el océano Atlántico con el Pacífico.', v: true },
  { texto: 'Pablo Neruda nació en Temuco.', v: false },
  { texto: 'El Palacio de La Moneda fue construido originalmente para acuñar monedas.', v: true },
  { texto: 'Chile es el mayor productor de cobre del mundo.', v: true },
  { texto: 'El Huáscar es hoy un buque museo en Talcahuano.', v: true },
  { texto: 'Gabriela Mistral es un seudónimo.', v: true },
  { texto: 'Chile limita con cuatro países.', v: false },
  { texto: 'La región de Ñuble se separó de la región del Biobío.', v: true },
  { texto: 'Santiago fue fundada por Diego de Almagro.', v: false },
];

exports.letrasRevueltasDificil = [
  { pista: 'Animal', palabra: 'Murciélago' },
  { pista: 'Lugar', palabra: 'Biblioteca' },
  { pista: 'Transporte', palabra: 'Helicóptero' },
  { pista: 'Electrodoméstico', palabra: 'Refrigerador' },
  { pista: 'Profesión', palabra: 'Astronauta' },
  { pista: 'Animal', palabra: 'Rinoceronte' },
  { pista: 'Objeto', palabra: 'Calendario' },
  { pista: 'Profesión', palabra: 'Arquitecto' },
];
exports.letrasRevueltasChileDificil = [
  { pista: 'Ciudad', palabra: 'Antofagasta' },
  { pista: 'Comida del sur', palabra: 'Curanto' },
  { pista: 'Ciudad costera', palabra: 'Pichilemu' },
  { pista: 'Mina de cobre', palabra: 'Chuquicamata' },
  { pista: 'Lago', palabra: 'Llanquihue' },
  { pista: 'Ciudad', palabra: 'Coyhaique' },
  { pista: 'Pan', palabra: 'Marraqueta' },
  { pista: 'Volcán', palabra: 'Villarrica' },
];

exports.palabrasOcultasDificil = [
  { pista: 'Ciencia', palabra: 'Fotosíntesis' },
  { pista: 'Astronomía', palabra: 'Constelación' },
  { pista: 'Profesión', palabra: 'Paleontólogo' },
  { pista: 'Instrumento médico', palabra: 'Estetoscopio' },
  { pista: 'Animal', palabra: 'Hipopótamo' },
  { pista: 'Energía', palabra: 'Electricidad' },
  { pista: 'Geografía', palabra: 'Archipiélago' },
  { pista: 'Juguete', palabra: 'Caleidoscopio' },
];
exports.palabrasOcultasChileDificil = [
  { pista: 'Comida típica', palabra: 'Charquicán' },
  { pista: 'Bebida navideña', palabra: 'Cola de mono' },
  { pista: 'Salsa', palabra: 'Chancho en piedra' },
  { pista: 'Dulce frito', palabra: 'Calzones rotos' },
  { pista: 'Fiesta religiosa', palabra: 'Cuasimodo' },
  { pista: 'Ciudad', palabra: 'Puerto Montt' },
  { pista: 'Mina de cobre', palabra: 'Chuquicamata' },
  { pista: 'Isla', palabra: 'Tierra del Fuego' },
];

exports.quienSoyDificil = [
  { pistas: ['Nací en Varsovia', 'Gané dos premios Nobel en ciencias distintas', 'Descubrí el polonio y el radio'], respuestas: ['marie curie', 'curie'] },
  { pistas: ['Escribía al revés, como en un espejo', 'Diseñé máquinas voladoras', 'Pinté «La última cena»'], respuestas: ['leonardo da vinci', 'da vinci', 'leonardo'] },
  { pistas: ['Nací en Caracas', 'Un país lleva mi apellido', 'Me llaman el Libertador'], respuestas: ['simón bolívar', 'bolívar'] },
  { pistas: ['Sería capaz de flotar en el agua', 'Tengo más de cien lunas', 'Mis anillos son los más famosos'], respuestas: ['saturno'] },
  { pistas: ['Sufrí un grave accidente en un bus', 'Mi casa azul es un museo en Coyoacán', 'Pinté muchos autorretratos con las cejas unidas'], respuestas: ['frida kahlo', 'frida'] },
  { pistas: ['La Inquisición me juzgó', 'Descubrí cuatro lunas de Júpiter', 'Defendí que la Tierra gira alrededor del Sol'], respuestas: ['galileo galilei', 'galileo'] },
];
exports.quienSoyChileDificil = [
  { pistas: ['Creé la primera bandera nacional', 'Me fusilaron en Mendoza en 1821', 'Lideré la Patria Vieja junto a mis hermanos'], respuestas: ['josé miguel carrera', 'carrera'] },
  { pistas: ['Me disfrazaba para burlar a los realistas', 'Fui guerrillero de la independencia', 'Me asesinaron en Tiltil en 1818'], respuestas: ['manuel rodríguez'] },
  { pistas: ['Fui director de teatro', 'Un estadio de Santiago lleva mi nombre', 'Compuse «El derecho de vivir en paz»'], respuestas: ['víctor jara'] },
  { pistas: ['Fui caballerizo de Pedro de Valdivia', 'Aprendí las tácticas de los españoles', 'Fui el líder mapuche que venció en Tucapel'], respuestas: ['lautaro'] },
  { pistas: ['Nací en Chillán en 1903', 'Fui un niño prodigio', 'Fui uno de los grandes pianistas del siglo XX'], respuestas: ['claudio arrau', 'arrau'] },
  { pistas: ['Nací en Extremadura', 'Fundé Santiago en 1541', 'Morí tras la batalla de Tucapel'], respuestas: ['pedro de valdivia', 'valdivia'] },
  { pistas: ['Viví muchos años en España', 'Escribí «2666»', 'Escribí «Los detectives salvajes»'], respuestas: ['roberto bolaño', 'bolaño'] },
  { pistas: ['Junto a mí hay un lago con mi mismo nombre', 'Estoy al lado de Pucón', 'Soy uno de los volcanes más activos de Chile'], respuestas: ['villarrica', 'volcán villarrica'] },
];

exports.refranesDificil = [
  { inicio: 'A buen entendedor…', finales: ['pocas palabras bastan'] },
  { inicio: 'El que a buen árbol se arrima…', finales: ['buena sombra le cobija', 'buena sombra lo cobija'] },
  { inicio: 'Del dicho al hecho…', finales: ['hay mucho trecho'] },
  { inicio: 'Agua que no has de beber…', finales: ['déjala correr'] },
  { inicio: 'Más sabe el diablo por viejo…', finales: ['que por diablo'] },
  { inicio: 'A palabras necias…', finales: ['oídos sordos'] },
  { inicio: 'Quien siembra vientos…', finales: ['recoge tempestades', 'cosecha tempestades'] },
  { inicio: 'No hay mal que por bien…', finales: ['no venga'] },
];
exports.refranesChileDificil = [
  { inicio: 'Cuando el diablo no tiene qué hacer…', finales: ['con la cola mata moscas'] },
  { inicio: 'Hay que hacer de tripas…', finales: ['corazón'] },
  { inicio: 'Más vale ser cabeza de ratón…', finales: ['que cola de león'] },
  { inicio: 'El que con niños se acuesta…', finales: ['amanece mojado'] },
  { inicio: 'Lo que es del cura…', finales: ['va para la iglesia'] },
  { inicio: 'Cada oveja…', finales: ['con su pareja'] },
];

exports.ruedasDificil = [
  [
    L('A', 'empieza', 'Ciencia que estudia los cuerpos celestes y las leyes de sus movimientos', 'astronomía'),
    L('B', 'empieza', 'Instrumento que sirve para medir la presión atmosférica', 'barómetro'),
    L('C', 'empieza', 'Reptil saurio de lengua larga y protráctil que cambia de color para confundirse con el entorno', 'camaleón'),
    L('D', 'empieza', 'Poliedro de doce caras', 'dodecaedro'),
    L('E', 'empieza', 'Persona que se dedica al estudio de los insectos', 'entomólogo', 'entomóloga'),
    L('F', 'empieza', 'Proceso por el que las plantas verdes transforman sustancias inorgánicas en orgánicas gracias a la energía de la luz', 'fotosíntesis'),
    L('G', 'empieza', 'Unidad de información que equivale a unos mil megas', 'gigabyte', 'giga'),
    L('H', 'empieza', 'Polígono de seis ángulos y seis lados', 'hexágono'),
    L('I', 'empieza', 'Animal que carece de espina dorsal, como los insectos o los moluscos', 'invertebrado'),
    L('J', 'empieza', 'El planeta más grande del sistema solar', 'júpiter'),
    L('K', 'empieza', 'Unidad de temperatura termodinámica del Sistema Internacional, cuyo cero es el cero absoluto', 'kelvin'),
    L('L', 'empieza', 'Lente de aumento, por lo común con montura y mango', 'lupa'),
    L('M', 'empieza', 'Dicho de una roca: transformada por la presión y la temperatura: roca ___', 'metamórfica'),
    L('N', 'empieza', 'Ciencia que trata del conocimiento de las monedas y medallas, principalmente antiguas', 'numismática'),
    L('Ñ', 'contiene', 'Parte del cuerpo humano donde se articula la mano con el antebrazo', 'muñeca'),
    L('O', 'empieza', 'Mamífero monotrema australiano con mandíbulas en forma de pico de pato, que pone huevos', 'ornitorrinco'),
    L('P', 'empieza', 'Dicho de una persona: versada en varias lenguas', 'políglota'),
    L('Q', 'empieza', 'Proteína rica en azufre que constituye la parte fundamental del pelo, las uñas, los cuernos y las plumas', 'queratina'),
    L('R', 'empieza', 'Mamífero perisodáctilo de gran tamaño, piel muy gruesa y uno o dos cuernos sobre la nariz', 'rinoceronte'),
    L('S', 'empieza', 'Instrumento que registra durante un terremoto la dirección y amplitud de las oscilaciones del suelo', 'sismógrafo'),
    L('T', 'empieza', 'Zona inferior de la atmósfera, de unos 12 km de altura, donde se producen los fenómenos meteorológicos', 'troposfera', 'tropósfera'),
    L('U', 'empieza', 'Planeta que gira prácticamente acostado', 'urano'),
    L('V', 'empieza', 'Cada uno de los vasos por donde la sangre retorna al corazón', 'vena'),
    L('W', 'empieza', 'Unidad de potencia del Sistema Internacional, equivalente a un julio por segundo', 'watt'),
    L('X', 'contiene', 'Ciencia que trata de los principios, métodos y fines de la clasificación de los seres vivos', 'taxonomía'),
    L('Y', 'empieza', 'Elemento químico de número atómico 53 y símbolo I, usado como antiséptico', 'yodo'),
    L('Z', 'empieza', 'Ciencia que trata de los animales', 'zoología'),
  ],
  [
    L('A', 'empieza', 'Elemento químico gaseoso, noble, que forma casi el 1 % del aire', 'argón'),
    L('B', 'empieza', 'Ciencia que trata de los vegetales', 'botánica'),
    L('C', 'empieza', 'Reloj de gran precisión para medir fracciones de tiempo muy pequeñas, como en las carreras', 'cronómetro'),
    L('D', 'empieza', 'Estudio estadístico de una población humana, de su composición y de su evolución', 'demografía'),
    L('E', 'empieza', 'Ocultación transitoria de un astro por interposición de otro, como la Luna delante del Sol', 'eclipse'),
    L('F', 'empieza', 'Ciencia que estudia las propiedades de la materia y de la energía y las leyes que las rigen', 'física'),
    L('G', 'empieza', 'Ciencia que trata de la forma exterior e interior del globo terrestre y de los materiales que lo componen', 'geología'),
    L('H', 'empieza', 'Estado de letargo en que pasan el invierno ciertos animales', 'hibernación'),
    L('I', 'empieza', 'Átomo o grupo de átomos con carga eléctrica', 'ion', 'ión'),
    L('J', 'empieza', 'Ciudad santa para judíos, cristianos y musulmanes', 'jerusalén'),
    L('K', 'empieza', 'País africano cuya capital es Nairobi', 'kenia', 'kenya'),
    L('L', 'empieza', 'Año ___: unidad de longitud equivalente a la distancia que recorre en un año la radiación visible', 'luz'),
    L('M', 'empieza', 'Ciencia que estudia la atmósfera y sus fenómenos, para prever el tiempo', 'meteorología'),
    L('N', 'empieza', 'Partícula elemental sin carga eléctrica que forma parte del núcleo atómico', 'neutrón'),
    L('Ñ', 'contiene', 'Mamífero rumiante andino, pariente de la llama, de lana finísima muy apreciada', 'vicuña'),
    L('O', 'empieza', 'Estado alotrópico del oxígeno que forma en la estratosfera una capa protectora', 'ozono'),
    L('P', 'empieza', 'Partícula subatómica con carga eléctrica positiva que forma parte del núcleo atómico', 'protón'),
    L('Q', 'empieza', 'Lengua de los pueblos indígenas que habitaban el imperio inca', 'quechua'),
    L('R', 'empieza', 'Cambio de dirección de una onda, como la luz, al pasar oblicuamente de un medio a otro', 'refracción'),
    L('S', 'empieza', 'Gran desierto del norte de África', 'sahara', 'sáhara'),
    L('T', 'empieza', 'Ola gigantesca producida por un maremoto o una erupción volcánica en el fondo del mar', 'tsunami'),
    L('U', 'empieza', 'Organismo de la ONU para la educación, la ciencia y la cultura', 'unesco'),
    L('V', 'empieza', 'Organismo de estructura muy sencilla que solo puede reproducirse dentro de células vivas', 'virus'),
    L('W', 'contiene', 'País árabe del golfo Pérsico con capital del mismo nombre', 'kuwait'),
    L('X', 'empieza', 'Elemento químico, gas noble, que se usa en lámparas de flash y en faros', 'xenón'),
    L('Y', 'empieza', 'El río más largo de China', 'yangtsé', 'yangtse', 'yangzi'),
    L('Z', 'empieza', 'País africano cuya capital es Lusaka', 'zambia'),
  ],
];
exports.ruedasChileDificil = [
  [
    L('A', 'empieza', 'Ciudad conocida como «la ciudad de la eterna primavera»', 'arica'),
    L('B', 'empieza', 'Apellido compuesto del autor de «Martín Rivas»', 'blest gana', 'blest'),
    L('C', 'empieza', 'Batalla de 1817 que abrió el camino a la independencia', 'chacabuco'),
    L('D', 'empieza', 'Apellido del autor de «El obsceno pájaro de la noche»', 'donoso'),
    L('E', 'empieza', 'Corbeta hundida en el combate naval de Iquique', 'esmeralda'),
    L('F', 'empieza', 'Apellido del presidente de Chile entre 1964 y 1970', 'frei'),
    L('G', 'empieza', 'Nombre completo del lago más grande de Chile', 'general carrera'),
    L('H', 'empieza', 'Monitor peruano capturado en Angamos, hoy buque museo', 'huáscar'),
    L('I', 'empieza', 'Ciudad del norte famosa por su zona franca', 'iquique'),
    L('J', 'empieza', 'Los ___: banda chilena autora de «Mira niñita»', 'jaivas', 'los jaivas'),
    L('K', 'empieza', 'Pastel de origen alemán típico de Frutillar y Puerto Varas', 'kuchen'),
    L('L', 'empieza', 'Líder mapuche que había sido caballerizo de Pedro de Valdivia', 'lautaro'),
    L('M', 'empieza', 'Batalla de 1818 que selló la independencia de Chile', 'maipú'),
    L('N', 'empieza', 'Apellido del autor de «Canto general»', 'neruda'),
    L('Ñ', 'empieza', 'Comuna de Santiago donde está el Estadio Nacional', 'ñuñoa'),
    L('O', 'empieza', 'El volcán más alto del mundo, en la frontera con Argentina', 'ojos del salado'),
    L('P', 'empieza', 'Apellido del ministro Diego, figura clave del Estado conservador del siglo XIX', 'portales'),
    L('Q', 'empieza', 'Pueblo de Ñuble famoso por su cerámica negra', 'quinchamalí'),
    L('R', 'empieza', 'Ciudad que da nombre al «Desastre» de 1814', 'rancagua'),
    L('S', 'empieza', 'Campamento minero patrimonio de la humanidad, «la ciudad de las escaleras»', 'sewell'),
    L('T', 'empieza', 'Comuna donde fue asesinado Manuel Rodríguez', 'tiltil', 'til til'),
    L('U', 'contiene', 'Enorme mina de cobre a tajo abierto cerca de Calama', 'chuquicamata'),
    L('V', 'empieza', 'Ciudad devastada por el terremoto de 1960', 'valdivia'),
    L('W', 'contiene', 'Apellido del naturalista que visitó Chile a bordo del Beagle', 'darwin'),
    L('X', 'contiene', 'Abandono de la patria, especialmente por motivos políticos', 'exilio'),
    L('Y', 'empieza', 'Batalla de 1839 que puso fin a la Confederación Perú-Boliviana', 'yungay'),
    L('Z', 'empieza', 'Apellido del poeta Raúl, Premio Nacional de Literatura 2000', 'zurita'),
  ],
  [
    L('A', 'empieza', 'Apellido del presidente que gobernó Chile entre 1970 y 1973', 'allende'),
    L('B', 'empieza', 'Canal austral que lleva el nombre del barco en que viajó Darwin', 'beagle'),
    L('C', 'empieza', 'Isla famosa por sus palafitos e iglesias de madera', 'chiloé'),
    L('D', 'empieza', 'Nombre del conquistador Almagro, que exploró Chile en 1536', 'diego', 'diego de almagro'),
    L('E', 'empieza', 'Valle del norte famoso por el pisco y la observación de estrellas', 'elqui'),
    L('F', 'empieza', 'Isla Grande de Tierra del ___', 'fuego'),
    L('G', 'empieza', 'Ave que da nombre al premio del Festival de Viña', 'gaviota'),
    L('H', 'empieza', 'Apellido del poeta creador del creacionismo, autor de «Altazor»', 'huidobro'),
    L('I', 'empieza', 'Ciudad capital de la provincia de Choapa', 'illapel'),
    L('J', 'empieza', 'Nombre de pila del prócer Carrera', 'josé', 'jose miguel'),
    L('K', 'empieza', 'Tambor ceremonial de la machi mapuche', 'kultrún', 'kultrun'),
    L('L', 'empieza', 'Salto del ___: famosa cascada de la región del Biobío', 'laja'),
    L('M', 'empieza', 'Apellido del pintor surrealista chileno Roberto', 'matta'),
    L('N', 'empieza', 'Cordillera de la costa y parque nacional famoso por sus araucarias', 'nahuelbuta'),
    L('Ñ', 'contiene', 'Comuna del oriente de Santiago, a los pies de la cordillera, vecina de La Reina', 'peñalolén'),
    L('O', 'empieza', 'Ciudad capital de la provincia de Limarí', 'ovalle'),
    L('P', 'empieza', 'Saltos de agua junto al volcán Osorno', 'petrohué'),
    L('Q', 'empieza', 'Árbol de Chile cuya corteza, rica en saponina, se usaba para lavar', 'quillay'),
    L('R', 'empieza', 'Gran lago de la región de Los Ríos', 'ranco'),
    L('S', 'empieza', '___ de Atacama: llanura cubierta por una costra blanca de cloruro sódico, la mayor de Chile', 'salar'),
    L('T', 'empieza', 'Puerto de la región del Biobío donde se conserva el Huáscar', 'talcahuano'),
    L('U', 'contiene', 'Ciudad puerto vecina de La Serena', 'coquimbo'),
    L('V', 'empieza', 'Ciudad natal de Gabriela Mistral', 'vicuña'),
    L('W', 'contiene', 'Apellido del escritor Jorge, Premio Cervantes 1999', 'edwards'),
    L('X', 'contiene', 'Dicho de una persona: expatriada, generalmente por motivos políticos', 'exiliado', 'exiliada'),
    L('Y', 'empieza', 'Remolcador chileno que en 1916 rescató a los hombres de Shackleton', 'yelcho'),
    L('Z', 'empieza', 'Elegante balneario de la región de Valparaíso, vecino de Papudo', 'zapallar'),
  ],
];

// =====================================================================
// Suma el contenido de contenido-extra.js
// =====================================================================
const EXTRA = require('./contenido-extra');
for (const [k, v] of Object.entries(EXTRA)) exports[k] = [...(exports[k] || []), ...v];
// Más variedad de temas (cine, música, deportes, tecnología, mitología…)
const VARIEDAD = require('./contenido-variedad');
for (const [k, v] of Object.entries(VARIEDAD)) exports[k] = [...(exports[k] || []), ...v];
// Modo Kids (niños de 7 a 12 años)
const KIDS = require('./contenido-kids');
for (const [k, v] of Object.entries(KIDS)) exports[k] = [...(exports[k] || []), ...v];
// Más definiciones para la Rueda Final
const RUEDAS = require('./contenido-ruedas');
for (const [k, v] of Object.entries(RUEDAS)) exports[k] = [...(exports[k] || []), ...v];
// Pruebas del Pasapalabra chileno (Una de cuatro, Deletrea, Tuti Fruti, El Quitaletras, La palabra vertical)
const PASAPALABRA = require('./contenido-pasapalabra');
for (const [k, v] of Object.entries(PASAPALABRA)) exports[k] = [...(exports[k] || []), ...v];
// Más contenido para Letra a letra, Palabras cruzadas, La Memoria, La palabra vertical, Una de cuatro y Tuti Fruti
const MAS = require('./contenido-mas');
for (const [k, v] of Object.entries(MAS)) exports[k] = [...(exports[k] || []), ...v];
// Más adivinanzas (también chilenas), refranes, siglas, Quitaletras, contenido Kids y Difícil, y ruedas Kids
const NUEVO = require('./contenido-nuevo');
for (const [k, v] of Object.entries(NUEVO)) exports[k] = [...(exports[k] || []), ...v];
// Contenido ampliado: más tableros, Difícil y Kids chileno para las pruebas que tenían menos material
const AMPLIADO = require('./contenido-ampliado');
for (const [k, v] of Object.entries(AMPLIADO)) exports[k] = [...(exports[k] || []), ...v];
// Segunda tanda de ruedas para la Rueda Final (Difícil, Kids y Normal, general y Chile)
const RUEDAS2 = require('./contenido-ruedas2');
for (const [k, v] of Object.entries(RUEDAS2)) exports[k] = [...(exports[k] || []), ...v];
// Tercera tanda: más contenido para todas las pruebas (todos los niveles y temáticas), canciones y ruedas finales
for (const archivo of ['./contenido-clasicas3', './contenido-pasapalabra3', './contenido-canciones3', './contenido-ruedas3', './contenido-mimica']) {
  for (const [k, v] of Object.entries(require(archivo))) exports[k] = [...(exports[k] || []), ...v];
}
