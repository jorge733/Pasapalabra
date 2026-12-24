// Mímica: un jugador actúa la palabra que ve en su celular y su equipo la adivina.
// Cada línea es una categoría (se muestra en la tele como pista) y sus palabras separadas por «|».
// Elige cosas que se puedan actuar sin hablar: acciones, animales, oficios, objetos con un gesto claro…
const lista = (categorias) => Object.entries(categorias).flatMap(([categoria, ps]) => ps.split('|').map((palabra) => ({ palabra, categoria })));

exports.mimica = lista({
  'Animal': 'Canguro|Gorila|Pingüino|Elefante|Serpiente|Gallina|Cangrejo|Pulpo|Jirafa|Murciélago|Tortuga|Flamenco|Ballena|Caballo|Mosquito|Perezoso',
  'Acción': 'Cepillarse los dientes|Cambiar un pañal|Andar en bicicleta|Planchar una camisa|Pintar una pared|Sacarse una selfie|Lavar los platos|Tender la cama|Hacer dormir a una guagua|Pasear al perro|Colgar un cuadro|Maquillarse|Afeitarse|Buscar las llaves|Tomar una sopa caliente|Cortar cebolla|Perder el bus|Subir una escalera|Hacer un muñeco de nieve|Abrir un regalo|Inflar un globo|Matar un zancudo',
  'Oficio': 'Dentista|Bombero|Peluquero|Mesero|Astronauta|Cirujano|Director de orquesta|Mago|Payaso|Carpintero|Fotógrafo|Guardia de seguridad|Profesor|Piloto|Cartero|Policía de tránsito',
  'Deporte': 'Natación|Boxeo|Golf|Tenis|Esquí|Surf|Karate|Básquetbol|Halterofilia|Arquería|Equitación|Escalada|Pimpón|Patinaje|Bowling|Yoga',
  'Objeto': 'Paraguas|Aspiradora|Guitarra|Ascensor|Teléfono|Tijeras|Secador de pelo|Cámara de fotos|Piano|Columpio|Espejo|Microondas|Hamaca|Tambor|Semáforo|Lavadora',
  'Película o serie': 'Titanic|Tiburón|El Rey León|Rocky|King Kong|Spider-Man|Harry Potter|Karate Kid|Star Wars|Jurassic Park|Mi pobre angelito|Los Cazafantasmas',
  'Personaje': 'Drácula|Superman|Pinocho|La Sirenita|Charles Chaplin|Michael Jackson|Frankenstein|Cupido|El Viejito Pascuero|Robin Hood|Peter Pan|Tarzán',
  'Situación': 'Una primera cita|Un examen difícil|Una mudanza|Un matrimonio|Quedar encerrado en el baño|Un día de mucho viento|Una película de terror|Caminar en la luna|Una visita al doctor|Una clase de baile',
});
exports.mimicaChile = lista({
  'Muy chileno': 'Hacer un asado|Bailar cueca|Subirse a la micro|Encumbrar un volantín|Jugar a la rayuela|Comer un completo|Tomar mate|Un temblor|Ir a la feria|Tomar once|Celebrar un gol de la Roja|Amasar pan|Hacer sopaipillas|Bañarse en el mar helado|Jugar al trompo|Jugar taca-taca|Cosechar uvas|Pelar un choclo|Comer un barquillo en la playa|Hacer dedo en la carretera|Subir el cerro San Cristóbal|Lanzar challa',
  'Oficio de Chile': 'Huaso|Minero del cobre|Chinchinero|Pescador artesanal|Salvavidas|Vendedor de la playa|Chofer de micro|Arriero|Organillero|Heladero|Temporero de la fruta|Garzón de picada',
  'Animal de Chile': 'Cóndor|Pudú|Llama|Puma|Lobo marino|Loco|Huemul|Pájaro carpintero|Zorro|Ballena azul',
  'Personaje o tradición': 'Condorito|Papelucho|La Pincoya|El Trauco|Rodeo|La Parada Militar|Carreras a la chilena|Palo encebado',
});
exports.mimicaDificil = lista({
  'Expresión': 'Meter la pata|Estar en las nubes|Tirar la toalla|Llorar sobre la leche derramada|Buscar una aguja en un pajar|Costar un ojo de la cara|Hacer la vista gorda|Dormirse en los laureles|Tener la sartén por el mango|Nadar contra la corriente|Ponerse en los zapatos de otro|Caminar sobre huevos|Romper el hielo|Morderse la lengua',
  'Concepto': 'Gravedad|Democracia|Insomnio|Nostalgia|Evolución|Inflación|Hipnosis|Eco|Envidia|Paciencia|Secreto|Vértigo|Déjà vu|Aburrimiento',
  'Oficio': 'Arqueólogo|Apicultor|Detective|Domador de leones|Sastre|Taxidermista|Trapecista|Ventrílocuo|Relojero|Equilibrista|Escultor|Subastador',
  'Película o serie': 'El Padrino|Náufrago|El Exorcista|Psicosis|Matrix|El Resplandor|Forrest Gump|Misión imposible|La lista de Schindler|El club de la pelea|Volver al futuro|La casa de papel',
  'Personaje': 'Sherlock Holmes|Don Quijote|Cleopatra|Napoleón|Medusa|Frida Kahlo|Isaac Newton|Van Gogh|El Zorro|Houdini|Beethoven|Sansón',
  'Situación': 'Desactivar una bomba|Un robo a un banco|Una reunión por videollamada|Aterrizaje de emergencia|Una estatua viviente|Un duelo del viejo oeste|Montar un mueble con instrucciones|Rendir la licencia de conducir|Ser atrapado en una mentira|Una cámara lenta',
});
exports.mimicaChileDificil = lista({
  'Dicho chileno': 'Andar pato|Hacer una vaca|Hacer perro muerto|Echar la talla|Estar arriba de la pelota|Irse al chancho|Tirar la casa por la ventana|Andar con la caña|Sacar la vuelta|Tener tuto|Quedar la escoba|Pasar gato por liebre|Tirarse a la piscina|Pelar el cable|Dar jugo|Hacerse el leso',
  'Historia y cultura': 'El Combate Naval de Iquique|El Abrazo de Maipú|Los 33 mineros|El cruce de los Andes|Los moáis de Rapa Nui|La Tirana|La Teletón|El Festival de Viña|La pesca del salmón|El Transantiago|Las animitas|La minga de Chiloé',
  'Personaje': 'Arturo Prat|Bernardo O\'Higgins|Gabriela Mistral|Pablo Neruda|Violeta Parra|Marcelo Ríos|Iván Zamorano|Don Francisco|El Caleuche|Caupolicán',
});
exports.mimicaKids = lista({
  'Animal': 'Perro|Gato|Conejo|León|Mono|Rana|Pato|Vaca|Elefante|Serpiente|Pingüino|Mariposa|Oso|Gallo|Tortuga|Pez',
  'Acción': 'Dormir|Saltar la cuerda|Lavarse los dientes|Comer un helado|Nadar|Leer un libro|Llorar|Bañarse|Andar en scooter|Volar un avión de papel|Hacer burbujas|Jugar a la escondida|Ponerse los zapatos|Peinarse|Soplar las velas de la torta|Tener frío',
  'Oficio': 'Doctor|Bombero|Profesora|Cocinero|Pintor|Payaso|Futbolista|Astronauta|Policía|Bailarina',
  'Objeto': 'Pelota|Teléfono|Paraguas|Guitarra|Cama|Avión|Tambor|Reloj|Columpio|Escoba',
  'Personaje': 'Spider-Man|Pinocho|Un pirata|Una bruja|Un fantasma|Un robot|Un zombi|Caperucita Roja|Superman|Una princesa|Un vampiro|El Viejito Pascuero',
});
exports.mimicaChileKids = lista({
  'Muy chileno': 'Bailar cueca|Encumbrar un volantín|Jugar al trompo|Comer una empanada|Hacer un castillo de arena|Comer un completo|Saltar en un charco|Jugar a la pelota en el recreo|Un temblor|Jugar al luche|Subirse a la micro|Andar en trineo en la nieve|Comer sandía|Tomar leche|Ir a la playa|Hacer un picnic',
  'Animal de Chile': 'Cóndor|Llama|Puma|Pudú|Lobo marino|Zorro|Pingüino|Ballena|Flamenco|Pájaro carpintero',
  'Personaje': 'Huaso|Condorito|Heladero|Chofer de micro|Minero|Pescador|Salvavidas|Papelucho',
});
