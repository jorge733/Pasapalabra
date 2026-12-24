// Tercera tanda de canciones para La pista musical y Todos contra todos. Se suma al resto desde contenido.js.

const C = (titulo, artista, pistas, respuestas) => ({ titulo, artista, pistas, respuestas: respuestas || [titulo.toLowerCase()] });
const T = (titulo, artista, ...respuestas) => ({ titulo, artista, respuestas: respuestas.length ? respuestas : [artista.toLowerCase()] });
const O = (titulo, obra, ...respuestas) => ({ titulo, obra, respuestas: respuestas.length ? respuestas : [obra.toLowerCase()] });

// ---------------------------------------------------------------- La pista musical
exports.pistaMusical = [
  C('Burbujas de amor', 'Juan Luis Guerra', ['Bachata de 1990', 'La canta un dominicano muy alto, con su grupo 4.40', 'Quisiera ser un pez para mojar la nariz en tu pecera'], ['burbujas de amor']),
  C('Ojalá que llueva café', 'Juan Luis Guerra', ['Merengue de 1989', 'La canta un dominicano con su grupo 4.40', 'Pide que del cielo caiga una bebida caliente sobre el campo'], ['ojala que llueva cafe']),
  C('Pedro Navaja', 'Rubén Blades', ['Salsa de 1978 que cuenta un crimen', 'La canta un panameño', 'El protagonista usa sombrero, diente de oro y un arma en el bolsillo'], ['pedro navaja']),
  C('La vida es un carnaval', 'Celia Cruz', ['Salsa de 1998', 'La canta la «Reina de la Salsa»', 'Dice que no hay que llorar, porque las penas se van cantando'], ['la vida es un carnaval']),
  C('La cucaracha', 'Canción tradicional', ['Corrido popular de la Revolución mexicana', 'Habla de un insecto', 'El insecto ya no puede caminar'], ['la cucaracha', 'cucaracha']),
  C('Guantanamera', 'Canción cubana (Joseíto Fernández)', ['Canción cubana muy famosa en todo el mundo', 'Usa versos de José Martí', 'Su título nombra a una campesina de una ciudad del oriente cubano'], ['guantanamera']),
  C('El rey', 'José Alfredo Jiménez', ['Ranchera mexicana', 'Vicente Fernández la hizo todavía más famosa', 'Con dinero o sin dinero, hace siempre lo que quiere'], ['el rey']),
  C('Hoy tengo ganas de ti', 'Miguel Gallardo', ['Balada de los años setenta', 'La cantó un español y después Alejandro Fernández con Christina Aguilera', 'Su título dice lo que el cantante siente en este día'], ['hoy tengo ganas de ti']),
  C('Eres tú', 'Mocedades', ['Quedó segunda en el Festival de Eurovisión de 1973', 'La canta un grupo vasco', 'Compara a alguien con una promesa, una sonrisa y una mañana de verano'], ['eres tu']),
  C('Libre', 'Nino Bravo', ['Balada española de 1972', 'La canta un valenciano que murió muy joven', 'Compara a alguien con el sol cuando amanece y con el mar'], ['libre']),
  C('Stand by Me', 'Ben E. King', ['Soul de 1961', 'Da nombre a una película de 1986 sobre cuatro amigos', 'Su título pide «quédate a mi lado»'], ['stand by me']),
  C('What a Wonderful World', 'Louis Armstrong', ['Canción de 1967', 'La canta un trompetista de voz ronca', 'Habla de lo maravilloso que es todo'], ['what a wonderful world', 'que mundo maravilloso']),
  C('My Way', 'Frank Sinatra', ['Canción de 1969 adaptada de una francesa', 'La canta «La Voz»', 'Significa «a mi manera»'], ['my way', 'a mi manera']),
  C('I Want It That Way', 'Backstreet Boys', ['Balada pop de 1999', 'La canta un grupo de cinco chicos de Orlando', 'Su título significa «lo quiero así»'], ['i want it that way']),
  C('Wannabe', 'Spice Girls', ['Pop británico de 1996', 'La canta un grupo de cinco mujeres con apodos', 'Es la de «zig-a-zig-ah»'], ['wannabe']),
  C('Another Brick in the Wall', 'Pink Floyd', ['Rock de 1979 con un coro de niños', 'La canta una banda británica', 'Dice que no necesitan educación y habla de un ladrillo'], ['another brick in the wall', 'otro ladrillo en la pared']),
  C('Clocks', 'Coldplay', ['Rock de 2002 con un piano que se repite', 'La canta la banda de Chris Martin', 'Su título significa «relojes»'], ['clocks']),
  C('Happy', 'Pharrell Williams', ['Pop de 2013', 'Sonó en la película «Mi villano favorito 2»', 'Su título significa «feliz»'], ['happy']),
  C('Zapatillas', 'El Canto del Loco', ['Pop rock español de 2005', 'La canta la banda de Dani Martín', 'No lo dejan entrar por el calzado que lleva'], ['zapatillas']),
  C('Limón y sal', 'Julieta Venegas', ['Pop mexicano de 2006', 'La canta una mexicana criada en Tijuana que toca el acordeón', 'Quiere a alguien con dos sabores: uno ácido y otro salado'], ['limon y sal']),
  C('Antología', 'Shakira', ['Balada de 1995 del disco «Pies descalzos»', 'La canta una barranquillera', 'Su título nombra una colección de lo mejor de algo'], ['antologia']),
  C('Mediterráneo', 'Joan Manuel Serrat', ['Canción de 1971', 'La canta un catalán', 'Su título es el nombre de un mar'], ['mediterraneo']),
  C('19 días y 500 noches', 'Joaquín Sabina', ['Canción de 1999', 'La canta un español de voz rasposa y bombín', 'Cuenta lo que tardó en olvidarla, en jornadas y en veladas'], ['19 dias y 500 noches', 'diecinueve dias y quinientas noches']),
  C('Flaca', 'Andrés Calamaro', ['Rock argentino de 1997', 'La canta un exintegrante de Los Rodríguez', 'Pide que no le claven puñales por la espalda'], ['flaca']),
  C('Mariposa tecknicolor', 'Fito Páez', ['Rock argentino de 1994', 'La canta un rosarino', 'Su título mezcla un insecto con el color del cine'], ['mariposa tecknicolor', 'mariposa technicolor', 'mariposa tecnicolor']),
  C('Seguir viviendo sin tu amor', 'Luis Alberto Spinetta', ['Balada rock argentina de 1991', 'La canta «el Flaco»', 'Habla de continuar la vida tras perder a alguien'], ['seguir viviendo sin tu amor']),
  C('Crimen', 'Gustavo Cerati', ['Balada rock de 2006', 'La canta el exvocalista de Soda Stereo', 'Su título es un delito grave'], ['crimen']),
];
exports.pistaMusicalChile = [
  C('El rock del Mundial', 'Los Ramblers', ['Rock and roll de 1962', 'Fue la canción no oficial de un gran torneo de fútbol', 'Celebra el campeonato que organizó Chile'], ['el rock del mundial', 'rock del mundial']),
  C('El guatón Loyola', 'Cueca popular (Alejandro Gálvez)', ['Cueca muy bailada en Fiestas Patrias', 'Cuenta una pelea en el rodeo de Los Andes', 'Al protagonista, gordito, le dieron una paliza'], ['el guaton loyola', 'guaton loyola']),
  C('Adiós, Santiago querido', 'Segundo Zamora', ['Cueca muy conocida', 'Es una despedida', 'Le dice adiós a la capital'], ['adios santiago querido']),
  C('La consentida', 'Jaime Atria', ['Cueca clásica', 'Su autor es Jaime Atria', 'Su título dice que ella es la regalona'], ['la consentida', 'consentida']),
  C('Un año más', 'Sonora Palacios', ['Cumbia que suena todos los 31 de diciembre', 'La popularizó en Chile una sonora', 'Cuenta que pasaron otros doce meses'], ['un año más', 'un ano mas']),
  C('We Are Sudamerican Rockers', 'Los Prisioneros', ['Rock chileno de los ochenta', 'Su título está en inglés mal escrito a propósito', 'Fue el primer video que mostró MTV Latino'], ['we are sudamerican rockers', 'sudamerican rockers']),
  C('Paramar', 'Los Prisioneros', ['Pop de 1984', 'La grabó el trío de San Miguel', 'Está en el disco «La voz de los \'80»'], ['paramar']),
  C('Sed de gol', 'Joe Vasconcellos', ['Tema festivo de los años noventa', 'La canta el exvocalista de Congreso', 'Suena en los partidos: habla de querer anotar'], ['sed de gol']),
  C('Lo que mereces', 'Saiko', ['Pop electrónico chileno', 'La canta la banda de Denisse Malebrán', 'Habla de recibir lo justo'], ['lo que mereces']),
  C('Miño', 'Los Bunkers', ['Rock chileno de los 2000', 'La canta una banda de Concepción', 'Recuerda a un hombre que se quemó frente a La Moneda en 2001'], ['mino', 'miño']),
  C('Que cante la vida', 'Alberto Plaza', ['Canción chilena de los ochenta', 'La canta un cantautor romántico chileno', 'Pide que lo haga la existencia misma'], ['que cante la vida']),
  C('El gorro de lana', 'Jorge Yáñez', ['Canción de aire chilote', 'La canta un actor y folclorista', 'Habla de una prenda tejida para la cabeza que le regalaron'], ['el gorro de lana', 'gorro de lana']),
  C('Vuelvo para vivir', 'Illapu', ['Canción de 1991', 'La canta un conjunto andino de Antofagasta', 'Habla del regreso del exilio'], ['vuelvo para vivir', 'vuelvo']),
  C('A mi ciudad', 'Santiago del Nuevo Extremo', ['Canción de los años ochenta', 'La canta un grupo del Canto Nuevo', 'Habla de Santiago en dictadura'], ['a mi ciudad']),
  C('Dulce', 'Francisca Valenzuela', ['Pop chileno de 2007', 'La canta una cantautora nacida en San Francisco', 'Su título es el sabor del azúcar'], ['dulce']),
  C('El aparecido', 'Víctor Jara', ['Canción de 1967', 'También la grabó Inti-Illimani', 'Está dedicada al Che Guevara'], ['el aparecido', 'aparecido']),
  C('Manifiesto', 'Víctor Jara', ['Canción grabada en 1973', '«Yo no canto por cantar»', 'Su título es una declaración pública de ideas'], ['manifiesto']),
];
exports.pistaMusicalKids = [
  C('La cuncuna amarilla', 'Mazapán', ['Canción infantil chilena', 'La canta el grupo Mazapán', 'Habla de un gusanito de un color muy alegre que se convierte en mariposa'], ['la cuncuna amarilla', 'cuncuna amarilla', 'una cuncuna amarilla', 'una cuncuna']),
  C('No se habla de Bruno', 'Encanto (Disney)', ['Canción de una película de Disney de 2021', 'La canta la familia Madrigal', 'Es sobre un tío del que nadie quiere conversar'], ['no se habla de bruno']),
  C('Un poco loco', 'Coco (Disney · Pixar)', ['Canción de una película ambientada en México', 'La cantan Miguel y Héctor en un concurso', 'Dice que alguien lo pone medio chiflado'], ['un poco loco']),
  C('¿Y si hacemos un muñeco?', 'Frozen (Disney)', ['Canción de una película de Disney de 2013', 'Anna la canta frente a una puerta cerrada', 'Invita a jugar en la nieve'], ['y si hacemos un muneco', 'hazme un muneco de nieve', 'y si hacemos un muñeco']),
  C('Busca lo más vital', 'El libro de la selva (Disney)', ['Canción de una película de Disney de 1967', 'La canta el oso Baloo', 'Dice que hay que quedarse con lo más necesario'], ['busca lo mas vital', 'lo mas vital']),
  C('Bella y Bestia', 'La Bella y la Bestia (Disney)', ['Canción de una película de Disney de 1991', 'La canta una tetera', 'Suena mientras baila la pareja protagonista'], ['bella y bestia', 'la bella y la bestia', 'bella y bestia son']),
  C('Witzi witzi araña', 'Canción infantil', ['Se canta moviendo los dedos', 'La protagonista sube por la telaraña', 'Vino la lluvia y se la llevó'], ['witzi witzi arana', 'witsi witsi arana', 'itsi bitsi arana', 'la araña']),
  C('Mambrú se fue a la guerra', 'Canción tradicional', ['Canción tradicional muy antigua', 'Hace «qué dolor, qué dolor, qué pena»', 'El protagonista partió a pelear y no se sabe cuándo vendrá'], ['mambru se fue a la guerra', 'mambru']),
  C('Que llueva, que llueva', 'Canción tradicional', ['Canción tradicional para los días grises', 'La Virgen está en una cueva', 'Pide que caiga agua del cielo'], ['que llueva que llueva', 'que llueva']),
  C('Las ruedas del bus', 'Canción infantil', ['Canción infantil de un vehículo', 'Hace «girando van, girando van»', 'Nombra lo que da vueltas en la micro'], ['las ruedas del bus', 'las ruedas del autobus', 'ruedas del bus']),
  C('En la granja de mi tío', 'Canción infantil', ['Canción con sonidos de animales', 'Hace «ía, ía, oh»', 'Es sobre un lugar en el campo'], ['en la granja de mi tio', 'el viejo macdonald', 'la granja de mi tio', 'en la granja de pepito']),
];

// ---------------------------------------------------------------- Todos contra todos (quién la canta)
exports.todosContraTodos = [
  T('Material Girl', 'Madonna'), T('Smooth Criminal', 'Michael Jackson'), T('Radio Ga Ga', 'Queen'), T('Waterloo', 'ABBA'), T('Hello', 'Adele'), T('Just the Way You Are', 'Bruno Mars'), T('Poker Face', 'Lady Gaga'),
  T('With or Without You', 'U2'), T('Start Me Up', 'The Rolling Stones', 'the rolling stones', 'rolling stones'), T('Here Comes the Sun', 'The Beatles', 'the beatles', 'beatles'), T('Come as You Are', 'Nirvana'), T('In the End', 'Linkin Park'), T('Creep', 'Radiohead'), T('Nothing Else Matters', 'Metallica'),
  T('Boulevard of Broken Dreams', 'Green Day'), T('Californication', 'Red Hot Chili Peppers'), T('Believe', 'Cher'), T('The Final Countdown', 'Europe'), T('Eternal Flame', 'The Bangles', 'the bangles', 'bangles'), T('Baby One More Time', 'Britney Spears'), T('Crazy in Love', 'Beyoncé y Jay-Z', 'beyonce', 'beyonce y jay z'),
  T('Diamonds', 'Rihanna'), T('Blank Space', 'Taylor Swift'), T('Don\'t Start Now', 'Dua Lipa'), T('Perfect', 'Ed Sheeran'), T('As It Was', 'Harry Styles'), T('Lose Yourself', 'Eminem'), T('Rocket Man', 'Elton John'),
  T('En la ciudad de la furia', 'Soda Stereo'), T('Oye mi amor', 'Maná'), T('Bailar pegados', 'Sergio Dalma'), T('Aserejé', 'Las Ketchup', 'las ketchup', 'ketchup'), T('A Dios le pido', 'Juanes'), T('Tiempo de vals', 'Chayanne'), T('Torero', 'Chayanne'),
  T('La copa de la vida', 'Ricky Martin'), T('Héroe', 'Enrique Iglesias'), T('El triste', 'José José'), T('Amor eterno', 'Rocío Dúrcal o Juan Gabriel', 'rocio durcal', 'juan gabriel'), T('Querida', 'Juan Gabriel'), T('Me va, me va', 'Julio Iglesias'), T('Mi gran noche', 'Raphael'),
  T('Hijo de la luna', 'Mecano'), T('Devuélveme a mi chica', 'Hombres G'), T('Entre dos tierras', 'Héroes del Silencio', 'heroes del silencio', 'los heroes del silencio'), T('Bidi Bidi Bom Bom', 'Selena'), T('Malamente', 'Rosalía'), T('Con altura', 'Rosalía y J Balvin', 'rosalia', 'j balvin', 'rosalia y j balvin'), T('Dákiti', 'Bad Bunny y Jhay Cortez', 'bad bunny', 'bad bunny y jhay cortez'),
];
exports.todosContraTodosChile = [
  T('Pa pa pa', 'Los Prisioneros', 'los prisioneros', 'prisioneros'), T('Sexo', 'Los Prisioneros', 'los prisioneros', 'prisioneros'), T('La espada & la pared', 'Los Tres', 'los tres'), T('La primera vez', 'Los Tres', 'los tres'), T('Doble opuesto', 'La Ley', 'la ley'), T('Tejedores de ilusión', 'La Ley', 'la ley'),
  T('Una nube cuelga sobre mí', 'Los Bunkers', 'los bunkers', 'bunkers'), T('Sembrando en el mar', 'Lucybell'), T('Las seis', 'Joe Vasconcellos', 'joe vasconcellos'), T('Limito con el sol', 'Saiko'), T('Eligiendo una reina', 'Chancho en Piedra'), T('Locura espacial', 'Chancho en Piedra'),
  T('Freebola', 'Glup!', 'glup'), T('El juego verdadero', 'Tiro de Gracia'), T('La rosa de los vientos', 'Makiza'), T('1977', 'Ana Tijoux', 'ana tijoux', 'anita tijoux'), T('Te enojai por todo', 'Sinergia'), T('Agua segura', 'Denise Rosenthal'), T('Fingías', 'Paloma Mami'),
  T('Luz de piedra de luna', 'Javiera Mena'), T('Fruta y té', 'Gepe'), T('La danza de las libélulas', 'Manuel García'), T('Bandido', 'Alberto Plaza'), T('Yo te seguiré', 'Alberto Plaza'), T('Tu cariño se me va', 'Buddy Richard'), T('El embrujo', 'Américo'),
  T('Que nadie se entere', 'La Noche', 'la noche', 'grupo la noche'), T('El galeón español', 'Sonora Palacios', 'sonora palacios', 'la sonora palacios'), T('Gata Only', 'FloyyMenor y Cris MJ', 'floyymenor', 'cris mj', 'floyymenor y cris mj'), T('Una noche en Medellín', 'Cris MJ', 'cris mj'), T('Ultra solo', 'Polimá Westcoast y Pailita', 'polima westcoast', 'pailita', 'polima westcoast y pailita'), T('Escapar', 'Kudai'),
];
exports.todosContraTodosKids = [
  T('Firework', 'Katy Perry'), T('Dynamite', 'BTS'), T('Hips Don\'t Lie', 'Shakira'), T('Thriller', 'Michael Jackson'), T('We Will Rock You', 'Queen'), T('Flowers', 'Miley Cyrus'), T('Bad Guy', 'Billie Eilish'), T('Shape of You', 'Ed Sheeran'),
  T('Uptown Funk', 'Bruno Mars y Mark Ronson', 'bruno mars', 'mark ronson'), T('Believer', 'Imagine Dragons'), T('Thunder', 'Imagine Dragons'), T('Hola Don Pepito', 'Los Payasos de la Tele', 'los payasos de la tele', 'gaby fofo y miliki', 'los payasos'), T('APT.', 'Rosé y Bruno Mars', 'rose', 'bruno mars', 'rose y bruno mars'), T('Espresso', 'Sabrina Carpenter'), T('Una cuncuna amarilla', 'Mazapán'),
];

// ---------------------------------------------------------------- Todos contra todos (de qué película o serie es)
exports.todosContraTodosObra = [
  O('Tema principal', 'El padrino', 'el padrino', 'the godfather'), O('Tema principal', 'Rocky', 'rocky', 'rocky balboa'), O('Tema principal', 'Los Picapiedra', 'los picapiedra', 'picapiedra'), O('Tema principal', 'Stranger Things'), O('Tema principal', 'La casa de papel (Bella ciao)', 'la casa de papel'), O('Tema principal', 'El Chavo del 8', 'el chavo del 8', 'el chavo', 'el chavo del ocho'),
  O('Unchained Melody', 'Ghost: la sombra del amor', 'ghost', 'ghost la sombra del amor'), O('Danger Zone', 'Top Gun'), O('Oh, Pretty Woman', 'Mujer bonita', 'mujer bonita', 'pretty woman'), O('You\'re the One That I Want', 'Grease'), O('Circle of Life', 'El rey león', 'el rey leon'), O('City of Stars', 'La La Land', 'la la land'), O('Tema principal', 'El bueno, el malo y el feo', 'el bueno el malo y el feo'), O('Tema principal', 'Los locos Addams', 'los locos addams', 'la familia addams'),
];
exports.todosContraTodosObraKids = [
  O('Recuérdame', 'Coco'), O('Qué hay más allá', 'Moana', 'moana', 'vaiana'), O('Un mundo ideal', 'Aladdín', 'aladdin', 'aladin'), O('Tema principal', 'Los Simpson', 'los simpson', 'simpson'), O('Tema principal', 'Star Wars', 'star wars', 'la guerra de las galaxias'), O('Tema principal', 'Harry Potter'),
  O('Tema principal', 'Spider-Man', 'spiderman', 'spider man', 'el hombre arana'), O('Tema principal', 'Super Mario Bros.', 'super mario bros', 'mario bros', 'mario'), O('Tema principal', 'Las tortugas ninja', 'las tortugas ninja', 'tortugas ninja'), O('Busca lo más vital', 'El libro de la selva', 'el libro de la selva'),
];
