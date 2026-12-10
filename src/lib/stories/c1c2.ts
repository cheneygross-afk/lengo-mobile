// Synced from cheneygross-afk/lengo:src/lib/stories/c1c2.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { Story } from "./types";
import { C1C2_ADDED_STORIES } from "./c1c2-added";
import { C1_BAND_STORIES } from "./c1-stories";
import { C2_BAND_STORIES } from "./c2-stories";
import { C1C2_NONFICTION } from "./nonfiction-c1c2";

const C1C2_SHARED: Story[] = [
  {
    slug: "aging-pianist-last-concert",
    level: "C1/C2",
    title: "La sonata inconclusa",
    subtitle:
      "An aging concert pianist whose hand is failing must decide whether to play one last public recital.",
    paragraphs: [
      "Elena Zubiaga llevaba cuarenta y tres años subiendo al mismo tipo de escenario, y sin embargo aquella tarde, mientras se ataba el chal sobre los hombros en el camerino del Teatro Losada, sintió que las piernas le pesaban como si el suelo hubiese decidido, por fin, reclamarla. El temblor había empezado dos años atrás, apenas perceptible, un titubeo en el meñique derecho durante los pasajes de Brahms. Ahora, cuando intentaba encadenar un arpegio rápido, los dedos se le enredaban entre sí como hilos de una madeja que nadie sabía ya desenredar.",
      "El médico lo había llamado distonía focal del músico, una expresión clínica y aséptica para nombrar lo que a ella le parecía, sencillamente, una traición. Le explicó que el cerebro, tras décadas de repetir los mismos movimientos milimétricos, a veces confundía las señales que enviaba a cada dedo, como si la memoria motriz se hubiese saturado de tanto perfeccionismo. Elena escuchó aquello con la misma atención distante con que hubiera escuchado el pronóstico del tiempo para una ciudad que ya no pensaba visitar.",
      "Su representante, Julio Andrade, quien la conocía desde que era una joven prodigio de Rosario, le había insistido en cancelar el recital de esa noche —el último de una gira de despedida que ella misma, con cierta vanidad trágica, había bautizado como Adiós al teclado—. Pero cancelar significaba admitir ante el público lo que solo admitía ante el espejo: que la mujer que una vez tocó los veinticuatro estudios de Chopin de memoria y sin titubear ahora debía elegir el repertorio en función de lo que sus manos todavía consintieran ejecutar.",
      "Había decidido, contra el consejo de Julio, sustituir la Appassionata por un programa más introspectivo: los Nocturnos de Chopin, que exigían menos velocidad y más aire entre las notas, más silencio, sin ningún sitio donde esconderse. Le parecía casi indecoroso, después de una carrera construida sobre la exhibición del virtuosismo, presentarse ante el público con las manos, por así decirlo, desnudas de artificio.",
      "Mientras esperaba entre bambalinas, oyó el murmullo familiar de la sala llenándose, ese rumor de expectación que durante décadas la había alimentado como una droga silenciosa. Pensó en su maestro, el viejo Kohan, quien solía decirle que un pianista no interpreta una partitura sino que negocia con ella, y que cada concierto era, en el fondo, una negociación distinta según lo que el cuerpo estuviera dispuesto a ceder aquel día.",
      "Salió al escenario y el aplauso la recibió como una ola cálida contra la que no hacía falta nadar, simplemente dejarse llevar. Se sentó, ajustó el banco un centímetro —un gesto ritual que ya no cumplía ninguna función salvo la de darle tiempo para respirar—, y colocó las manos sobre las teclas frías, aguardando ese instante en que el silencio se vuelve insoportable y hay que romperlo con la primera nota.",
      "El primer Nocturno fluyó con una lentitud que a ella misma la sorprendió: no era la lentitud calculada de la interpretación, sino la lentitud de quien camina por un terreno que sabe minado. En el octavo compás, el meñique se negó a obedecer y la nota sonó opaca, casi ausente, como una palabra tragada a media frase. Nadie en la sala pareció advertirlo, salvo quizás algún crítico entrenado para detectar la grieta bajo el barniz.",
      "Continuó. Descubrió, hacia la mitad de la pieza, que podía compensar la rigidez del dedo apoyándose más en la muñeca, dejando que el peso del brazo hiciera el trabajo que antes hacía la precisión digital. No era la misma sonoridad de sus grabaciones de juventud, pero era, pensó, una sonoridad honesta, la de un cuerpo que negociaba en tiempo real con su propia decadencia.",
      "En el segundo Nocturno permitió que el temblor se filtrara en el fraseo, en vez de combatirlo, y el resultado fue una versión más vulnerable, casi quebrada, que arrancó del público un silencio distinto al de la reverencia habitual: un silencio incómodo, íntimo, como el que sigue a una confesión no solicitada. Elena se preguntó si aquello era decadencia artística o, por el contrario, el hallazgo tardío de algo que el virtuosismo de sus años dorados jamás le había permitido tocar.",
      "Terminó el programa sin bises, cosa inusual en ella, que solía regalar dos o tres piezas extra como quien reparte monedas de buena voluntad. Se levantó, hizo la reverencia acostumbrada, y notó que las lágrimas del público —porque las hubo, discretas, en las primeras filas— no eran de lástima sino de algo más parecido al reconocimiento: la certeza compartida de haber presenciado no la cima de una carrera sino su descenso, tan digno como cualquier ascenso.",
      "Esa noche, ya en el hotel, Julio le preguntó si aquello había sido en verdad su despedida definitiva. Elena, mirando sus propias manos bajo la lámpara del velador, con las venas marcadas y el meñique aún ligeramente curvado hacia dentro, no supo qué responder. Le pareció que la pregunta suponía una claridad que ella, sencillamente, no poseía.",
      "Se durmió pensando en el octavo compás, en esa nota opaca que nadie había señalado pero que ella recordaría, sospechaba, con más nitidez que cualquier acorde perfecto de sus años de gloria. Al día siguiente, sin decírselo a Julio, apartó de su archivador la partitura de los Nocturnos y, en su lugar, sacó un cuaderno en blanco. No para componer —eso, decidió, ya no le correspondía—, sino para empezar, por primera vez en su vida adulta, a escribir sobre lo que era tocar sin la certeza de la perfección.",
    ],
    questions: [
      {
        question: "What medical condition has affected Elena's right hand?",
        options: ["Arthritis", "Focal dystonia", "A broken finger", "Carpal tunnel syndrome"],
        correctIndex: 1,
        explanation:
          "The text names it \"distonía focal del músico\" — focal dystonia of the musician.",
      },
      {
        question: "What change did Elena make to her final concert program?",
        options: ["She added more virtuosic pieces", "She replaced the Appassionata with Chopin's Nocturnes", "She canceled the concert entirely", "She played only new compositions"],
        correctIndex: 1,
        explanation:
          "She decided to substitute \"la Appassionata\" with \"los Nocturnos de Chopin,\" which demanded less speed.",
      },
      {
        question: "How did Elena adapt her technique during the performance when her pinky failed her?",
        options: ["She stopped playing that piece", "She relied more on wrist weight than finger precision", "She asked for a different piano", "She played the passage again from the start"],
        correctIndex: 1,
        explanation:
          "She discovered she could compensate \"apoyándose más en la muñeca, dejando que el peso del brazo hiciera el trabajo.\"",
      },
      {
        question: "What did Elena do the day after the concert instead of composing music?",
        options: ["She retired to the countryside", "She began writing in a blank notebook about playing without the certainty of perfection", "She scheduled another farewell tour", "She threw away all her sheet music"],
        correctIndex: 1,
        explanation:
          "She took out \"un cuaderno en blanco\" to begin writing about \"lo que era tocar sin la certeza de la perfección.\"",
      },
    ],
  },
  {
    slug: "untranslatable-word-memoir",
    level: "C1/C2",
    title: "La palabra que no cruza el mar",
    subtitle:
      "A translator struggles with a single untranslatable word at the heart of her dying grandmother's memoir.",
    paragraphs: [
      "Cuando la editorial le encargó traducir al inglés las memorias inéditas de su abuela, Marta Isasi supuso que el mayor obstáculo sería la letra, apretada y temblorosa de los últimos cuadernos, escritos ya con el pulso minado por la enfermedad. No imaginó que el verdadero escollo sería una sola palabra, repetida como un estribillo a lo largo de doscientas páginas: sobremesa, sí, pero no exactamente; también añoranza, y morriña, y a la vez ninguna de ellas, porque su abuela la había inventado, o quizás heredado de algún dialecto vasco casi extinto: arrimadía.",
      "La abuela, Pilar, agonizaba despacio en una habitación de la residencia de Getxo, y Marta viajaba cada quince días para leerle en voz alta los fragmentos ya traducidos, con la esperanza de que alguna corrección de última hora le devolviera la palabra exacta. Pero Pilar, entre la niebla de la morfina, solo repetía que arrimadía no significaba estar cerca de alguien físicamente, sino haber decidido, contra toda lógica, quedarse.",
      "El editor neoyorquino, un hombre eficiente llamado Daniel Kroll que jamás había pisado España, presionaba con correos cada vez más cortos: bastaba con closeness, o togetherness, o incluso la palabra de moda, kinship. Marta probó las tres y las tres le parecieron trajes prestados, cortados para un cuerpo distinto del que la palabra original vestía en la memoria familiar. Le escribió una vez a Daniel explicándole que ninguna de esas opciones cargaba con el peso húmedo de la lluvia vasca ni con la vergüenza secreta de haberse quedado por costumbre y no por amor declarado, y él respondió, con la brevedad habitual de sus correos, que el mercado angloparlante no compraba matices, sino soluciones.",
      "Marta, sin embargo, no podía dejar de pensar que aceptar cualquiera de aquellas soluciones equivalía a mentirle, aunque fuera de manera involuntaria, a la memoria de su abuela y a la de todas las mujeres de su familia que habían usado esa palabra inventada como un salvoconducto silencioso frente al abandono.",
      "Recordó entonces una escena de su infancia: su abuelo, ya viudo por segunda vez —Pilar era su tercera esposa—, sentado en la cocina de la casa de Algorta mientras la lluvia golpeaba los cristales, diciéndole a su nieta que la arrimadía era lo que sentía uno cuando, pudiendo irse, elegía quedarse a limpiar los platos de otro. No era amor, insistía el abuelo, ni siquiera obligación: era una especie de lealtad sin testigos, ejercida precisamente porque nadie la exigía.",
      "Marta empezó a sospechar que su tarea no consistía en encontrar el equivalente inglés sino en aceptar que ciertas palabras nacen amarradas a un paisaje, a un clima, a una manera concreta de sobrevivir al abandono, y que trasplantarlas equivale a asesinarlas con delicadeza. Sin embargo, el contrato estipulaba una fecha de entrega, y Pilar, cada semana, perdía un poco más de la lucidez necesaria para seguir siendo la autoridad final sobre su propio idioma.",
      "Una tarde de octubre, mientras la lluvia bilbaína repetía casi con sorna la escena que el abuelo había descrito décadas atrás, Marta decidió no traducir la palabra en absoluto. Optó por dejarla en cursiva, tal cual, arrimadía, y añadir una nota al pie que explicara su genealogía imposible: un vocablo que quizás nunca existió fuera de aquella familia, forjado en la cocina de Algorta para nombrar algo que el español mismo no terminaba de capturar del todo.",
      "Cuando le leyó la solución a Pilar, esperando una objeción o un asentimiento, la abuela guardó un silencio tan largo que Marta temió haberla perdido allí mismo, en plena frase. Pero Pilar, con un hilo de voz que ya no distinguía bien el pasado del presente, dijo solamente: así se queda, hija, sin que nadie la entienda del todo, que es como se quedaba tu abuelo.",
      "El editor, tras leer la nota al pie, respondió con un correo sorprendentemente extenso para su costumbre: reconocía que el gesto rompía las convenciones habituales de la traducción comercial, pero admitía también que había algo conmovedor en dejar visible la cicatriz de lo intraducible, en vez de disimularla bajo una prosa fluida y homogénea.",
      "Pilar murió tres semanas después de que el libro llegara a imprenta, sin haber visto la edición final ni la cubierta con su propio rostro de juventud en sepia. Marta, en el velatorio, sostuvo el primer ejemplar impreso entre las manos como quien sostiene algo frágil que aún pudiera romperse, y buscó la página ciento doce, donde la palabra aparecía por primera vez, subrayada por la cursiva como una cicatriz visible.",
      "Durante meses, Marta recibió mensajes de lectores angloparlantes —algunos académicos, otros simples curiosos— preguntando por el significado exacto de arrimadía, y ella respondía siempre lo mismo, casi como un mantra heredado: que no podía traducirla porque hacerlo habría sido mentir, y que la palabra existía precisamente para señalar el límite de lo que un idioma puede prestarle a otro.",
      "Con el tiempo comprendió que su trabajo, en aquel libro, no había consistido en tender un puente sino en construir, con toda deliberación, un hueco: un espacio en la lengua inglesa donde el lector se viera obligado a detenerse, a preguntar, a sentir la falta antes de conformarse con una equivalencia cómoda. Fue, pensó, la traducción más fiel que había hecho jamás, precisamente porque se negó a completarla.",
    ],
    questions: [
      {
        question: "What is the untranslatable word at the center of the memoir?",
        options: ["Sobremesa", "Morriña", "Arrimadía", "Añoranza"],
        correctIndex: 2,
        explanation:
          "The word repeated through the memoir, invented or inherited in the family, is \"arrimadía.\"",
      },
      {
        question: "According to the grandfather's explanation, what did arrimadía mean?",
        options: ["Physical closeness between family members", "Choosing to stay and help even when no one demanded it, a loyalty without witnesses", "A type of traditional Basque food", "Missing a place one has left"],
        correctIndex: 1,
        explanation:
          "He described it as \"una especie de lealtad sin testigos, ejercida precisamente porque nadie la exigía.\"",
      },
      {
        question: "How did Marta ultimately handle the word in her translation?",
        options: ["She replaced it with \"kinship\"", "She left it untranslated in italics with an explanatory footnote", "She omitted it from the text entirely", "She invented a new English word to match it"],
        correctIndex: 1,
        explanation:
          "She \"decidió no traducir la palabra en absoluto\" and opted \"por dejarla en cursiva, tal cual... y añadir una nota al pie.\"",
      },
      {
        question: "What did Marta come to believe her real task as a translator had been?",
        options: ["To make the text as fluent as possible in English", "To build a deliberate gap in the language rather than a bridge", "To remove all culturally specific references", "To simplify the memoir for a wider audience"],
        correctIndex: 1,
        explanation:
          "She concluded her work \"no había consistido en tender un puente sino en construir... un hueco\" in the English language.",
      },
    ],
  },
  {
    slug: "estranged-siblings-sell-house",
    level: "C1/C2",
    title: "El inventario",
    subtitle:
      "Two estranged siblings reunite to sell their late parents' house and confront the resentments buried in it.",
    paragraphs: [
      "Fernando llegó a la casa de la calle Obligado con veinte minutos de retraso, cargando una carpeta con los papeles del notario y la certeza incómoda de que su hermana ya estaría allí, juzgando el retraso como una prueba más de su descuido crónico. Renata, en efecto, lo esperaba en el porche, fumando el primer cigarrillo del día con la parsimonia de quien lleva años ensayando el gesto de no necesitar a nadie.",
      "No se habían visto desde el entierro de la madre, ocho meses atrás, y antes de eso, desde el entierro del padre, cuatro años antes. Entre ambos funerales había mediado un silencio tan prolongado que ninguno recordaba ya con exactitud qué agravio concreto lo había inaugurado, solo la sensación difusa de que hablar costaba más de lo que valía.",
      "La inmobiliaria exigía que la casa quedara vacía antes de fin de mes, y eso los obligaba a repartirse, objeto por objeto, cuarenta y tres años de acumulación doméstica: la vajilla de las bodas de plata, los discos de vinilo del padre, las cartas que la madre había guardado sin que nadie supiera de quién ni por qué. Fernando propuso empezar por el escritorio del padre, el territorio menos cargado emocionalmente, según él, porque ninguno de los dos había heredado su afición por la contabilidad.",
      "Renata encontró la primera carta doblada dentro de un libro de geometría, y reconoció de inmediato la letra: era suya, escrita a los quince años, dirigida a una amiga de verano y jamás enviada porque sus padres, entonces, censuraban su correspondencia. La leyó en silencio, con las mejillas encendidas por una vergüenza que el tiempo no había atenuado del todo, y decidió no compartir su contenido con Fernando.",
      "Él, por su parte, halló en el cajón inferior una carpeta con recortes de periódico sobre sus propios logros profesionales, meticulosamente archivados por el padre a lo largo de dos décadas, incluyendo una mención en un congreso de ingeniería que ni el propio Fernando recordaba haber compartido con sus padres. Sintió una punzada de algo parecido al remordimiento, porque siempre había sospechado que su padre lo consideraba el hijo distraído, el que nunca llamaba.",
      "Hacia media tarde llegaron a la habitación que había sido de ambos antes de que a Renata le tocara el cuarto propio, y allí, en el armario empotrado, apareció la caja de zapatos que contenía las fotografías del verano en que sus padres estuvieron a punto de separarse, un episodio que la familia nunca mencionó abiertamente pero que ambos hermanos habían presenciado, cada uno a su manera, desde ángulos distintos de la misma discordia.",
      "—Yo pensé que la culpa había sido mía —dijo Renata de pronto, sin previo aviso, sosteniendo una foto en la que aparecía ella, de nueve años, con el ceño fruncido junto a la piscina de la casa de veraneo—. Pensé que si no hubiera roto el jarrón esa semana, ellos no habrían discutido tanto.",
      "Fernando, que llevaba media vida creyendo exactamente lo mismo respecto de un episodio propio —una materia reprobada, una llamada del director—, comprendió con un vértigo repentino que ambos habían cargado, por separado y en silencio, culpas infantiles equivocadas sobre un matrimonio cuyas fracturas nunca les habían correspondido a ellos.",
      "Se sentaron en el suelo del cuarto vacío, rodeados de cajas a medio llenar, y por primera vez en años hablaron sin la coraza habitual de la cortesía distante que habían perfeccionado como mecanismo de defensa. No hubo reconciliación solemne ni abrazo prolongado; hubo, más bien, un reconocimiento tácito de que la distancia entre ambos se había construido sobre malentendidos heredados de una generación que jamás les explicó nada.",
      "Al día siguiente, mientras terminaban de vaciar la cocina, Renata propuso quedarse con el reloj de pared que había marcado el ritmo de todas las cenas familiares, y Fernando, para su propia sorpresa, no discutió el reparto ni exigió una tasación equitativa como hubiera hecho meses atrás. Simplemente asintió, y añadió que él se llevaría los discos, aunque no tuviera tocadiscos, solo por el gusto de tenerlos cerca.",
      "La casa quedó vacía tal como exigía la inmobiliaria, con las paredes desnudas mostrando los rectángulos más claros donde habían colgado los cuadros durante décadas. Antes de cerrar la puerta por última vez, Renata le preguntó a Fernando si le parecía bien que se llamaran de vez en cuando, no para hablar de nada en particular, sino simplemente para no dejar que el silencio volviera a instalarse con la misma facilidad de antes.",
      "Fernando dijo que sí, y ambos supieron, sin decirlo, que aquella promesa era frágil, que el hábito de la distancia no se desmontaba en un solo fin de semana de cajas y recuerdos compartidos. Pero también supieron que algo, en el fondo de aquella casa ya vacía, había quedado finalmente dicho, y que eso, aunque no resolviera nada del todo, pesaba menos que el silencio que cargaban antes de entrar.",
    ],
    questions: [
      {
        question: "Why had Fernando and Renata not spoken in years?",
        options: ["They lived in different countries and could not travel", "Neither could recall the exact original grievance, only that speaking felt too costly", "Their parents had forbidden contact between them", "They had a legal dispute over money"],
        correctIndex: 1,
        explanation:
          "The text says \"ninguno recordaba ya con exactitud qué agravio concreto lo había inaugurado.\"",
      },
      {
        question: "What did Fernando discover in his father's desk drawer?",
        options: ["Old love letters from his mother", "A folder of newspaper clippings about Fernando's own achievements, carefully kept by their father", "The deed to the house", "A hidden inheritance in cash"],
        correctIndex: 1,
        explanation:
          "He found \"una carpeta con recortes de periódico sobre sus propios logros profesionales, meticulosamente archivados por el padre.\"",
      },
      {
        question: "What childhood guilt did Renata reveal she had carried?",
        options: ["That she had lost a family heirloom", "That she thought breaking a vase had caused their parents' near-separation", "That she had failed a class their parents cared about", "That she told a family secret to a friend"],
        correctIndex: 1,
        explanation:
          "She said, \"Pensé que si no hubiera roto el jarrón esa semana, ellos no habrían discutido tanto.\"",
      },
      {
        question: "How does the story end regarding the siblings' relationship?",
        options: ["With a dramatic, tearful reconciliation and promise to live together", "With a fragile, tentative promise to call each other occasionally, without full resolution", "With them cutting ties completely and permanently", "With one sibling refusing to speak to the other ever again"],
        correctIndex: 1,
        explanation:
          "Renata proposes they call \"de vez en cuando\" and the text notes the promise was \"frágil,\" not fully resolving things.",
      },
    ],
  },
  {
    slug: "philosophy-professor-former-student",
    level: "C1/C2",
    title: "El discípulo que la superó",
    subtitle:
      "A philosophy professor publicly clashes with a former student who has become far more famous than she ever was.",
    paragraphs: [
      "La profesora Amalia Roig llevaba veintinueve años dictando el mismo seminario sobre ética aplicada en una universidad pública que nadie fuera del gremio académico sabría situar en un mapa, cuando se enteró, por un alumno entusiasmado, de que su antiguo discípulo Rodrigo Peláez acababa de publicar un ensayo que lo convertiría, en cuestión de semanas, en el filósofo mediático más citado del país.",
      "Recordaba a Rodrigo como un muchacho brillante pero impaciente, de esos que subrayaban a Kant con la misma ansiedad con que otros subrayan un horóscopo, buscando certezas donde ella siempre había insistido en que solo cabían preguntas mejor formuladas. Le había dirigido la tesis doctoral sobre la responsabilidad moral en sistemas colectivos, un trabajo sólido aunque, a su juicio, todavía prisionero de cierto esquematismo juvenil.",
      "El ensayo de Rodrigo, titulado con la contundencia propia de quien ya no teme equivocarse en público, sostenía una tesis que Amalia consideraba una simplificación peligrosa del argumento central de la propia tesis doctoral que ella había dirigido años atrás: reducía la complejidad de la responsabilidad colectiva a un eslogan digerible para entrevistas de radio y paneles televisivos.",
      "Amalia escribió una réplica extensa para una revista académica de tirada modesta, esperando el silencio digno que suele acompañar a este tipo de intercambios entre especialistas. En cambio, un periodista cultural rescató un párrafo de su artículo, lo sacó de contexto en un titular provocador, y de la noche a la mañana la disputa se convirtió en un espectáculo público que ninguno de los dos había buscado del todo, aunque tampoco podía decirse que Rodrigo lo hubiera evitado con demasiado esmero.",
      "En una entrevista televisiva, Rodrigo se refirió a su antigua profesora con una cortesía condescendiente que a Amalia le resultó más hiriente que cualquier insulto directo: la llamó una pensadora rigurosa, de una generación anterior, cuyas categorías, aunque valiosas en su momento, ya no alcanzaban a explicar la complejidad del presente. Amalia sintió, al escucharlo, algo que se negó durante días a nombrar como celos, prefiriendo llamarlo preocupación intelectual legítima.",
      "Su colega y amiga Sonia, profesora de lógica en el mismo departamento, le señaló sin rodeos que la irritación de Amalia no era enteramente filosófica: había en ella también el resentimiento de haber dedicado tres décadas a un trabajo silencioso y meticuloso mientras un antiguo alumno, con menos años de estudio y mayor instinto para la simplificación mediática, cosechaba en meses el reconocimiento que a ella se le había negado sistemáticamente.",
      "Amalia rechazó al principio esa lectura, alegando que su objeción era puramente argumentativa: Rodrigo confundía deliberadamente la responsabilidad moral individual con la responsabilidad institucional, un error categorial que cualquier alumno de segundo año debería poder identificar. Pero de noche, revisando sus propios apuntes de clase, admitía para sí misma que la envidia y el rigor argumentativo no eran, después de todo, mutuamente excluyentes.",
      "El propio Rodrigo la buscó, finalmente, para invitarla a un debate público organizado por una fundación cultural, un formato que a Amalia le repugnaba por principio, acostumbrada como estaba al ritmo pausado del seminario y no al de la esgrima verbal cronometrada por un moderador ansioso de aplausos. Aceptó, sin embargo, movida por una vanidad que prefería atribuir a la defensa de la verdad filosófica.",
      "El debate, transmitido por streaming a una audiencia que triplicaba con creces la de cualquier congreso al que ella hubiera asistido en su carrera, resultó menos un intercambio de argumentos que una demostración de estilos irreconciliables: Rodrigo hablaba en metáforas memorables, aptas para ser compartidas en fragmentos; Amalia insistía en las distinciones matizadas que la claridad mediática siempre sacrifica.",
      "Al final de la velada, ninguno de los dos convenció al otro, y el público, dividido, aplaudió con el mismo entusiasmo genérico que reserva para cualquier espectáculo bien montado. Amalia, mientras recogía sus notas, sintió una fatiga que no era física sino existencial: la sospecha de que la claridad que había defendido toda su vida quizás fuera, en el mercado actual de las ideas, una forma sofisticada de la irrelevancia.",
      "Esa noche, ya en su casa, releyó por casualidad un párrafo subrayado por el propio Rodrigo en su ejemplar de la tesis doctoral, el mismo ejemplar que él, generosamente o quizás con cierta culpa disimulada, le había hecho llegar como regalo tras el debate. En el margen, con letra de veinticinco años atrás, había escrito: esto es lo único verdadero que he aprendido aquí, y no lo entenderé del todo hasta dentro de veinte años.",
      "Amalia cerró el libro y se preguntó, sin encontrar respuesta satisfactoria, si aquellos veinte años ya habían transcurrido para Rodrigo, y si lo que ahora exhibía ante las cámaras era en verdad una comprensión madurada de aquel párrafo o, simplemente, su traición más elegante y mejor pagada.",
      "Guardó el libro en el estante reservado a sus propios trabajos dirigidos, junto a otras tesis de alumnos que jamás alcanzarían la notoriedad de Rodrigo, y decidió, contra su primer impulso de amargura, escribirle una breve nota de agradecimiento por el gesto del regalo, sin mencionar la disputa pública ni el debate televisado, como si ambos, maestra y discípulo, pudieran todavía habitar durante un instante el terreno neutral de una relación pedagógica anterior a cualquier fama.",
    ],
    questions: [
      {
        question: "What was the subject of Rodrigo's doctoral thesis, directed by Amalia?",
        options: ["The philosophy of language", "Moral responsibility in collective systems", "The history of ethics", "Political theory of democracy"],
        correctIndex: 1,
        explanation:
          "His thesis was about \"la responsabilidad moral en sistemas colectivos.\"",
      },
      {
        question: "How did Rodrigo describe Amalia in his television interview?",
        options: ["As an outdated thinker with nothing left to offer", "As a rigorous thinker of an earlier generation whose categories no longer explain the present", "As his greatest intellectual rival", "As someone who never understood his work"],
        correctIndex: 1,
        explanation:
          "He called her \"una pensadora rigurosa, de una generación anterior, cuyas categorías... ya no alcanzaban a explicar la complejidad del presente.\"",
      },
      {
        question: "What did Amalia's colleague Sonia suggest about her irritation?",
        options: ["That it was entirely justified on philosophical grounds alone", "That it also contained resentment over unequal recognition for years of quiet work", "That Amalia should ignore Rodrigo completely", "That Sonia agreed completely with Rodrigo's thesis"],
        correctIndex: 1,
        explanation:
          "Sonia pointed out \"el resentimiento de haber dedicado tres décadas a un trabajo silencioso... mientras un antiguo alumno... cosechaba en meses el reconocimiento.\"",
      },
      {
        question: "What did Amalia find written in the margin of the copy of Rodrigo's thesis that he gave her?",
        options: ["A formal thank-you note", "A note saying this was the only true thing he'd learned there, not to be understood for twenty years", "A correction of her arguments", "An apology for the public debate"],
        correctIndex: 1,
        explanation:
          "The margin note read: \"esto es lo único verdadero que he aprendido aquí, y no lo entenderé del todo hasta dentro de veinte años.\"",
      },
    ],
  },
  {
    slug: "art-restorer-forgery",
    level: "C1/C2",
    title: "Bajo el barniz",
    subtitle:
      "A painting restorer discovers evidence that a revered masterwork in her care was partly faked, its sitter's face repainted in the twentieth century.",
    paragraphs: [
      "Cuando el museo le encargó restaurar el Retrato de la marquesa de Aldaray, atribuido durante más de un siglo a un discípulo menor de Velázquez, Inés Cordero pensó que sería un trabajo rutinario: limpiar los barnices oxidados, consolidar el craquelado, devolverle al lienzo la dignidad que el tiempo y la humedad de la sala le habían ido arrebatando pacientemente.",
      "Bajo la lupa binocular, mientras retiraba con algodón y disolvente las capas superficiales de suciedad, notó algo que le heló la mano a mitad de un gesto: un trazo de pincel bajo el ojo izquierdo de la marquesa que no correspondía a la técnica del siglo diecisiete, sino a una pincelada más nerviosa, más moderna, como si alguien hubiera repasado el rostro mucho después de que el resto del cuadro se secara.",
      "Inés llevaba veintidós años restaurando obras de museo y sabía distinguir el envejecimiento natural del pigmento de sus imitaciones artificiales, esas técnicas que los falsificadores empleaban para simular tres siglos de craquelado en apenas unas semanas de horno. Lo que encontró bajo el barniz no era una falsificación completa, sino algo más inquietante todavía: una intervención posterior, deliberada, sobre un lienzo que en su base sí parecía auténtico.",
      "Convocó al departamento de análisis científico, que confirmó mediante reflectografía infrarroja lo que ella ya sospechaba: bajo la capa visible existía un rostro distinto, más envejecido, con rasgos que no coincidían con los de la supuesta marquesa. Alguien, en algún momento del siglo veinte, había repintado el rostro original para hacerlo coincidir con un retrato descrito en un inventario antiguo, elevando así el valor y el prestigio de la pieza.",
      "El director del museo, Octavio Ferrán, recibió la noticia con una calma que a Inés le pareció sospechosamente ensayada, como si ya intuyera desde hacía tiempo que aquella obra insignia de la colección permanente escondía algo turbio bajo sus capas de barniz. Le pidió a Inés discreción absoluta mientras el comité directivo decidía cómo proceder, argumentando que una revelación pública podría dañar irreparablemente la reputación de la institución y, de paso, la valoración de otras piezas de procedencia similar.",
      "Inés pasó noches enteras debatiéndose entre la lealtad profesional que debía a la institución que la empleaba desde hacía quince años y el juramento tácito que había hecho consigo misma al elegir aquel oficio: el de servir a la verdad material de la obra por encima de cualquier conveniencia institucional, por incómoda que resultara.",
      "Consultó, sin revelar detalles, a su antiguo maestro restaurador, un anciano llamado Basilio Elguezábal, retirado ya en un pueblo de la sierra, quien le recordó una máxima que ella misma había escuchado de él treinta años atrás: un restaurador no le debe fidelidad al propietario del cuadro, sino al cuadro mismo, incluida su historia, aunque esa historia resulte menos gloriosa de lo que todos preferirían creer.",
      "Decidió entonces documentar meticulosamente su hallazgo, con fotografías de la reflectografía y un informe técnico exhaustivo, y presentarlo no a la prensa, sino al comité científico internacional que supervisaba la catalogación de obras del período, una instancia que ella sabía menos sensible a las presiones económicas inmediatas del museo que la empleaba.",
      "La revelación, cuando finalmente se hizo pública meses después por decisión del propio comité, provocó un escándalo moderado en los círculos especializados: la pieza no era una falsificación total, precisamente lo que la hacía más perturbadora, sino un fraude parcial, una superposición de intenciones distintas sobre un mismo soporte físico, como si dos épocas hubieran discutido silenciosamente sobre la identidad de una misma mujer pintada.",
      "Octavio Ferrán, presionado por el comité, tuvo que retirar la obra de la exposición permanente y reclasificarla como pieza de estudio, un descenso de estatus que Inés observó con una mezcla de satisfacción profesional y una tristeza que no supo explicarse del todo: al fin y al cabo, había pasado meses conociendo cada poro de aquel rostro repintado, y en cierto modo sentía que le debía a la mujer original, la anónima bajo la capa falsa, el derecho a ser vista tal cual era.",
      "Años después, Inés seguiría contando esta historia a sus aprendices como advertencia y como lección: que la restauración no consiste simplemente en devolverle a una obra su antiguo esplendor, sino en aceptar que a veces, bajo el barniz más venerado, lo que se encuentra no es la gloria del pasado sino sus mentiras mejor disimuladas, y que el oficio exige el valor de nombrarlas incluso cuando nadie lo agradece.",
      "En su propio taller, colgó una fotografía ampliada del rostro repintado junto al informe de reflectografía, no como trofeo profesional sino como recordatorio permanente de que la fidelidad a una obra exige, muchas veces, contradecir a quienes la poseen, y de que ninguna reputación institucional, por prestigiosa que parezca, debería pesar más que la verdad material que un lienzo, con la paciencia de los siglos, termina siempre por revelar a quien sepa mirarlo con la lupa adecuada.",
    ],
    questions: [
      {
        question: "What did Inés first notice under the binocular magnifier?",
        options: ["A signature she didn't recognize", "A brushstroke under the marquise's eye that seemed more modern than the rest of the painting", "A tear in the canvas", "Mold damage"],
        correctIndex: 1,
        explanation:
          "She noticed \"un trazo de pincel bajo el ojo izquierdo de la marquesa que no correspondía a la técnica del siglo diecisiete.\"",
      },
      {
        question: "What did the infrared reflectography reveal?",
        options: ["The painting was entirely modern", "A different, older face existed underneath the visible one", "The canvas had no paint at all beneath the surface", "The signature was forged"],
        correctIndex: 1,
        explanation:
          "The reflectography showed \"bajo la capa visible existía un rostro distinto, más envejecido.\"",
      },
      {
        question: "What did the museum director initially ask Inés to do?",
        options: ["Publicly announce the forgery immediately", "Keep absolute discretion while the board decided how to proceed", "Destroy the painting", "Repaint the face herself to restore the original look"],
        correctIndex: 1,
        explanation:
          "Octavio \"le pidió a Inés discreción absoluta mientras el comité directivo decidía cómo proceder.\"",
      },
      {
        question: "What ultimately happened to the painting's status after the finding became public?",
        options: ["It was sold to a private collector", "It was destroyed by the museum", "It was removed from the permanent exhibition and reclassified as a study piece", "Nothing changed at all"],
        correctIndex: 2,
        explanation:
          "The museum \"tuvo que retirar la obra de la exposición permanente y reclasificarla como pieza de estudio.\"",
      },
    ],
  },
  {
    slug: "diplomat-old-treaty",
    level: "C1/C2",
    title: "Las cláusulas del silencio",
    subtitle:
      "A retired diplomat reflects on the compromises behind a treaty he helped negotiate decades earlier, now unraveling.",
    paragraphs: [
      "A los ochenta y un años, Hernán Salgado ya no leía los periódicos con la ansiedad de antaño, pero aquella mañana la noticia lo obligó a releer el mismo párrafo tres veces: el Acuerdo Fronterizo de Tacoreal, firmado hacía treinta y siete años con él como negociador jefe, había sido formalmente denunciado por el nuevo gobierno del país vecino, que lo calificaba de imposición neocolonial disfrazada de diplomacia.",
      "Recordaba, con una nitidez que lo sorprendía a esas alturas de la vida, las semanas de negociación en aquella sala sin ventanas de la cancillería, el humo de los cigarrillos que entonces nadie se molestaba en apagar, y sobre todo la última noche, cuando ambas delegaciones acordaron la cláusula catorce, la que fijaba el trazado exacto del río como límite entre las dos naciones, sacrificando a cambio el reconocimiento pleno de los derechos ancestrales de las comunidades ribereñas.",
      "En su momento, aquella cláusula le había parecido un triunfo pragmático: evitaba una guerra que ya se anunciaba en los discursos de ambos presidentes, garantizaba tres décadas de paz relativa entre países que llevaban un siglo disputándose el mismo territorio. Hernán había regresado a su capital como un héroe discreto, condecorado con una medalla que guardaba, sin demasiado orgullo, en el fondo de un cajón.",
      "Lo que entonces no figuraba en los informes oficiales, y que Hernán conocía perfectamente, era que las comunidades indígenas que habitaban la ribera disputada jamás fueron consultadas durante las negociaciones, y que su exclusión había sido una decisión deliberada de ambas cancillerías, que preferían tratar el territorio como una abstracción geométrica antes que como un lugar habitado por gente con memoria propia.",
      "Su nieta, Camila, estudiante de antropología, le había preguntado meses atrás, durante una cena familiar, si alguna vez se había arrepentido de aquel silencio deliberado, y Hernán, con la evasión propia de quien ha pasado toda una carrera esquivando preguntas incómodas en ruedas de prensa, había respondido que la diplomacia consistía precisamente en elegir, entre varios males, el que causara menos víctimas inmediatas.",
      "Ahora, con el tratado denunciado y las comunidades ribereñas organizándose para exigir una renegociación que incluyera, por primera vez, su propia voz, Hernán sentía que aquella respuesta evasiva de la cena familiar ya no le alcanzaba ni siquiera para consolarse a sí mismo en la soledad de su estudio.",
      "Buscó entre sus archivos personales, guardados en cajas que su difunta esposa siempre había querido que él ordenara y que él, por pereza o por miedo, había postergado durante años, los borradores descartados de aquella negociación, aquellos en los que un joven asesor —cuyo nombre ya no recordaba con certeza— había propuesto incluir una cláusula de consulta previa a las comunidades, propuesta que ambas delegaciones habían desechado sin apenas discusión, por considerarla una complicación innecesaria.",
      "Releer aquel borrador descartado, treinta y siete años después, le produjo una desazón distinta de la culpa simple: no era que hubiera actuado de mala fe entonces, sino que había confundido la eficiencia diplomática con la justicia, dos categorías que en su juventud profesional le habían parecido intercambiables y que ahora, con la perspectiva que solo da la vejez y la irrelevancia política, se le revelaban como fundamentalmente distintas.",
      "Escribió una carta al actual canciller, ofreciéndose como testigo histórico para la comisión de renegociación, no para defender el tratado original sino para explicar, con la honestidad que ya no le costaba nada arriesgar, las omisiones deliberadas que lo habían hecho posible. Sabía que aquel gesto tardío no repararía las tres décadas de exclusión, pero le pareció, de todas las opciones disponibles a su edad, la única mínimamente digna.",
      "El canciller, un hombre joven que apenas había nacido cuando se firmó el tratado, lo recibió con una cortesía protocolaria que a Hernán le recordó, con ironía amarga, su propia juventud diplomática. Le agradeció el testimonio, tomó notas, y le prometió que la comisión lo tendría en cuenta, aunque Hernán sospechaba, con el escepticismo que da la experiencia, que su testimonio serviría más como gesto simbólico que como corrección real de la injusticia original.",
      "Aquella noche, Camila lo llamó para preguntarle cómo había ido la reunión, y Hernán, por primera vez en décadas de conversaciones evasivas con su familia, le contó todo: la cláusula catorce, el borrador descartado, el joven asesor sin nombre que él ya no lograba recordar. Camila guardó silencio un momento y luego dijo que se sentía, extrañamente, más orgullosa de aquella confesión tardía que de cualquier medalla guardada en un cajón.",
      "Hernán colgó el teléfono y, por primera vez desde que empezara aquella carrera diplomática medio siglo atrás, sintió que la palabra legado, tan usada en sus discursos de despedida, significaba por fin algo distinto de la mera permanencia: significaba, quizás, el derecho ajeno a corregir lo que uno mismo, en su momento, no tuvo el valor de cuestionar.",
    ],
    questions: [
      {
        question: "What did clause fourteen of the treaty establish?",
        options: ["A trade agreement between the two nations", "The exact river boundary between the two countries, sacrificing indigenous ancestral land rights", "A military alliance", "An immigration policy"],
        correctIndex: 1,
        explanation:
          "It \"fijaba el trazado exacto del río como límite... sacrificando... el reconocimiento pleno de los derechos ancestrales de las comunidades ribereñas.\"",
      },
      {
        question: "What had been deliberately excluded from the original negotiations?",
        options: ["The economic terms of trade", "Consultation with the indigenous riverside communities", "The signatures of both presidents", "Any mention of the river itself"],
        correctIndex: 1,
        explanation:
          "The riverside indigenous communities \"jamás fueron consultadas durante las negociaciones... una decisión deliberada de ambas cancillerías.\"",
      },
      {
        question: "What did Hernán find in his old personal archives?",
        options: ["Love letters from his youth", "A discarded draft proposing a clause for prior consultation with the communities", "Photographs of the signing ceremony", "A secret second treaty"],
        correctIndex: 1,
        explanation:
          "He found a draft where an advisor \"había propuesto incluir una cláusula de consulta previa a las comunidades,\" which was rejected.",
      },
      {
        question: "What did Hernán decide to do upon learning the treaty was being renegotiated?",
        options: ["He hid all evidence of the original omissions", "He offered himself as a historical witness to explain the deliberate omissions honestly", "He publicly defended the original treaty as just", "He refused to get involved at all"],
        correctIndex: 1,
        explanation:
          "He wrote offering himself \"como testigo histórico... no para defender el tratado original sino para explicar... las omisiones deliberadas.\"",
      },
    ],
  },
  {
    slug: "ghostwriter-losing-self",
    level: "C1/C2",
    title: "La voz prestada",
    subtitle:
      "A ghostwriter begins to lose her own sense of self while writing a celebrity memoir in someone else's voice.",
    paragraphs: [
      "Cuando Valeria Chinchón aceptó escribir las memorias del célebre chef televisivo Ezequiel Bramante, se dijo a sí misma, como siempre hacía al iniciar un nuevo encargo, que aquello sería un trabajo más de ventriloquia profesional: escuchar horas de grabaciones, extraer el ritmo particular del habla ajena, y devolverlo convertido en prosa fluida bajo un nombre que no era el suyo.",
      "Llevaba once años como escritora fantasma, autora invisible de siete autobiografías de empresarios, dos de deportistas retirados y una, la más difícil hasta entonces, de una actriz que se negaba a admitir en las grabaciones ningún episodio doloroso de su propia vida, obligando a Valeria a inventar matices emocionales que la propia protagonista jamás había verbalizado con esa claridad.",
      "Con Ezequiel Bramante, sin embargo, el proceso resultó distinto desde el principio: el chef hablaba con una franqueza casi imprudente sobre su infancia de pobreza en un barrio periférico, sobre el padre alcohólico, sobre la cocina como refugio y como venganza silenciosa contra un destino que parecía habérsele negado de antemano. Valeria transcribía aquello con una fascinación que empezaba a incomodarla, porque encontraba en el relato de Ezequiel ecos demasiado precisos de su propia infancia, que jamás había compartido con nadie, ni siquiera en terapia.",
      "Empezó a notar que, al sentarse a escribir, la voz que fluía de sus dedos ya no era exactamente la de Ezequiel reconstruida a partir de las grabaciones, sino una tercera voz, híbrida, que mezclaba las cadencias del chef con giros propios que Valeria jamás usaría en su vida cotidiana pero que, curiosamente, sentía más suyos que su propio estilo cuando escribía, ocasionalmente y sin ambición, sus propios diarios.",
      "Su pareja, Tomás, le señaló una noche, con la preocupación genuina de quien observa un cambio gradual y difícil de nombrar, que llevaba semanas hablando con las mismas expresiones coloquiales del chef, esas metáforas culinarias que Ezequiel repetía en cada entrevista televisiva —la vida hay que dejarla reposar, como un buen caldo— y que Valeria, sin darse cuenta, había incorporado a sus propias conversaciones cotidianas.",
      "Valeria restó importancia al comentario, alegando que era un efecto profesional normal, un simple hábito ocupacional comparable al del actor que tarda en despojarse de un personaje al bajar del escenario. Pero de noche, revisando el manuscrito ya casi terminado, encontró un párrafo entero, sin recordar haberlo escrito, en el que describía un recuerdo de infancia que no correspondía a ninguna de las grabaciones de Ezequiel: era, sin lugar a dudas, un recuerdo suyo, transfigurado bajo la identidad narrativa del chef.",
      "Aquel hallazgo la perturbó más de lo que hubiera anticipado. No se trataba simplemente de plagiarse a sí misma dentro de la voz de otro, sino de algo más inquietante: la sospecha de que, tras once años prestando su talento a las vidas ajenas, había perdido la capacidad de distinguir con claridad dónde terminaba la biografía de sus clientes y dónde empezaba, silenciosa y furtivamente, la suya propia.",
      "Decidió, contra la costumbre profesional de no involucrar a los clientes en el proceso creativo íntimo, mostrarle a Ezequiel el párrafo en cuestión, confesándole que aquel fragmento no provenía de sus grabaciones sino de un recuerdo propio que se había filtrado sin querer. Esperaba una reacción de desconfianza profesional, quizás incluso el despido inmediato del proyecto.",
      "Ezequiel, sin embargo, leyó el párrafo con atención y, tras un silencio largo, dijo algo que Valeria no esperaba: que aquel fragmento, aunque no describiera un hecho literal de su propia vida, capturaba una verdad emocional más honda que cualquiera de sus propios recuerdos reales, y que prefería dejarlo en el libro precisamente por eso, porque la memoria, según él, nunca era del todo fiel a los hechos sino a lo que uno necesitaba haber sentido.",
      "Aquella respuesta, lejos de tranquilizar a Valeria, la dejó con una inquietud más profunda todavía sobre la naturaleza de su oficio: si las memorias que escribía no eran ya la vida ajena reconstruida, sino una aleación imposible de dos biografías fundidas por la necesidad económica y la cercanía prolongada, entonces quizás la escritura fantasma no fuera, como ella siempre había preferido creer, un ejercicio de humildad profesional, sino una forma sofisticada de desaparición personal.",
      "Empezó entonces a llevar, en secreto, una libreta aparte donde anotaba, después de cada sesión de trabajo, qué frases del manuscrito le pertenecían de verdad a Ezequiel y cuáles reconocía como suyas disfrazadas bajo su acento culinario, un ejercicio de deslinde que resultó mucho más arduo de lo que había previsto, porque muchas veces, al releer un párrafo entero, ya no lograba distinguir con certeza dónde terminaba la memoria ajena y empezaba la propia, como si ambas se hubieran fundido en una sola sustancia narrativa imposible de separar sin dañar el conjunto.",
      "Terminó el manuscrito de Ezequiel Bramante a tiempo, como siempre, y cobró su tarifa habitual, como siempre. Pero esa noche, por primera vez en once años, abrió un documento en blanco sin el nombre de ningún cliente en el encabezado, y escribió, con una torpeza que había olvidado por completo, la primera frase de algo que solo podía firmar ella misma, aunque no supiera todavía, ni le importara demasiado, si alguna vez llegaría a terminarlo.",
    ],
    questions: [
      {
        question: "What had Valeria done professionally for eleven years before this project?",
        options: ["Worked as a translator", "Ghostwritten memoirs for businesspeople, athletes and an actress", "Been a television producer", "Taught creative writing"],
        correctIndex: 1,
        explanation:
          "She had been \"once años como escritora fantasma, autora invisible de siete autobiografías de empresarios, dos de deportistas retirados.\"",
      },
      {
        question: "What did Valeria's partner Tomás notice about her?",
        options: ["She had stopped eating properly", "She had started speaking with the chef's culinary metaphors in everyday conversation", "She had quit her job suddenly", "She refused to talk about her work at all"],
        correctIndex: 1,
        explanation:
          "Tomás noted she used \"esas metáforas culinarias que Ezequiel repetía... la vida hay que dejarla reposar, como un buen caldo.\"",
      },
      {
        question: "What troubling discovery did Valeria make in the nearly finished manuscript?",
        options: ["A factual error about the chef's restaurant", "A paragraph describing one of her own childhood memories disguised as the chef's", "A missing chapter", "Plagiarism from another author's memoir"],
        correctIndex: 1,
        explanation:
          "She found a paragraph describing \"un recuerdo de infancia que no correspondía a ninguna de las grabaciones de Ezequiel\" but was actually her own.",
      },
      {
        question: "How did Ezequiel react when Valeria confessed about the paragraph?",
        options: ["He fired her immediately", "He wanted it removed at once", "He wanted to keep it because it captured an emotional truth deeper than his literal memories", "He accused her of fraud"],
        correctIndex: 2,
        explanation:
          "He said it \"capturaba una verdad emocional más honda que cualquiera de sus propios recuerdos reales\" and preferred to keep it.",
      },
    ],
  },
  {
    slug: "urban-planner-elderly-resident",
    level: "C1/C2",
    title: "La casa en medio del plano",
    subtitle:
      "An urban planner clashes with an elderly resident who refuses to leave her home for a neighborhood redevelopment project.",
    paragraphs: [
      "Cuando la Municipalidad le asignó a Nadia Ferrero el proyecto de renovación urbana del barrio de Costanera Vieja, ella imaginó que el mayor desafío estaría en las negociaciones con la constructora, no en una anciana de ochenta y cuatro años que se negaba, con una obstinación tan serena que resultaba desconcertante, a vender la última casa que faltaba para completar la manzana destinada al nuevo parque lineal.",
      "Doña Herminia Casals vivía sola desde hacía diecinueve años en la casa que había compartido con su marido, un tipógrafo jubilado fallecido de un infarto una tarde cualquiera de otoño, y en la que había criado a sus tres hijos, ya todos instalados en otras ciudades con vidas que apenas incluían visitas ocasionales durante las fiestas.",
      "Nadia había preparado, con la meticulosidad que la caracterizaba, una presentación impecable sobre los beneficios del proyecto: espacios verdes, ciclovías, revalorización inmobiliaria de todo el sector, una compensación económica que, según sus cálculos, superaba ampliamente el valor de mercado de la vivienda de doña Herminia. La anciana escuchó la presentación completa, con cortesía, sirviendo café en tazas desportilladas, y al final dijo simplemente que no.",
      "Las reuniones posteriores se repitieron con una cadencia casi ritual a lo largo de meses: Nadia llegaba con nuevos argumentos, cifras actualizadas, testimonios de vecinos que ya habían aceptado la mudanza satisfechos con su nueva vivienda, y doña Herminia respondía siempre con la misma calma inquebrantable, sin levantar nunca la voz, sin ceder jamás un milímetro de su posición inicial.",
      "—Usted me habla de metros cuadrados —le dijo la anciana en una de esas visitas, mientras regaba las plantas del patio con una manguera que Nadia sospechaba más vieja que ella misma— y yo le hablo de que en esa cocina aprendí a ser viuda sin volverme loca. Eso no lo compensa ningún dinero, m'hija, aunque usted no tenga la culpa de no entenderlo todavía.",
      "Nadia, formada en escuelas de planificación urbana que insistían en la racionalidad técnica del bien común, sentía una frustración creciente que le costaba articular sin sonar cruel: entendía intelectualmente el valor sentimental de la casa, pero también sabía que el proyecto beneficiaría a cientos de familias del barrio con espacios públicos que actualmente no existían, y que la resistencia de una sola persona no debería, en teoría, detener indefinidamente un bien colectivo tan claramente superior.",
      "Sin embargo, cuanto más tiempo pasaba con doña Herminia, más difícil le resultaba a Nadia sostener aquella lógica utilitaria con la limpieza teórica de los seminarios universitarios. Descubrió, en una de las visitas, que la anciana guardaba en el garaje las herramientas de tipografía de su marido, intactas, ordenadas con una devoción casi religiosa, como si esperara que él regresara una tarde cualquiera a seguir componiendo tipos de imprenta.",
      "El jefe de proyecto, presionado por los plazos de la constructora, empezó a sugerir mecanismos legales de expropiación forzosa, un recurso técnicamente disponible pero que Nadia, para su propia sorpresa, se resistió a activar, alegando ante sus superiores que necesitaban más tiempo para explorar alternativas de diseño que permitieran conservar la vivienda dentro del nuevo plano urbano.",
      "Pasó semanas dibujando variantes del proyecto en las que la casa de doña Herminia quedara integrada como un enclave dentro del parque, un gesto arquitectónico poco convencional que su equipo consideraba una excentricidad costosa y su superior calificó, sin rodeos, de capricho sentimental impropio de una profesional seria.",
      "Presentó, no obstante, su propuesta ante el comité municipal: un diseño en el que la vivienda de doña Herminia se conservaba como una isla habitada rodeada de senderos y jardines, un recordatorio físico, dentro del nuevo espacio público, de que el barrio tenía una historia anterior a la intervención urbanística que ahora lo transformaba. El comité, tras una deliberación tensa, aprobó la variante por un estrecho margen, más por evitar el desgaste político de una expropiación mediática que por convicción genuina en el valor simbólico del gesto.",
      "Cuando Nadia le comunicó la noticia a doña Herminia, la anciana no expresó gratitud efusiva ni sorpresa desmedida, simplemente asintió y le ofreció, como en cada visita anterior, una taza de café en las mismas tazas desportilladas, comentando que ya era hora de que alguien en esa municipalidad entendiera que las ciudades no se construyen solamente con planos, sino también con la terquedad de quienes se niegan a desaparecer de ellos sin dejar rastro.",
      "Nadia aceptó el café, y por primera vez en meses de reuniones formales, se quedó una hora más de lo estrictamente necesario, escuchando a doña Herminia contar anécdotas del tipógrafo fallecido, sin tomar notas, sin pensar en plazos ni presupuestos, simplemente presente, como si hubiera comprendido, por fin, que ciertos proyectos urbanos exigen algo más que planos bien diseñados: exigen aprender a escuchar lo que una casa, antes de ser demolida o preservada, tiene todavía para contar.",
      "Con el tiempo, el enclave de doña Herminia se convirtió en una parada habitual dentro de los recorridos guiados que la municipalidad organizaba para mostrar el nuevo parque, y Nadia, cada vez que acompañaba a algún grupo de visitantes, señalaba la casa no como una curiosidad pintoresca sino como el argumento central de su propio oficio: que la planificación urbana bien entendida no consiste en imponer un futuro uniforme sobre un territorio, sino en negociar, casa por casa y vecino por vecino, los términos exactos de aquello que una comunidad está dispuesta a ceder y aquello que se niega, con toda razón, a dejar desaparecer sin resistencia.",
    ],
    questions: [
      {
        question: "Why did doña Herminia refuse to sell her house?",
        options: ["She thought the compensation was too low", "The house held irreplaceable personal history, like where she learned to be a widow", "She distrusted the construction company's finances", "She wanted a larger apartment instead"],
        correctIndex: 1,
        explanation:
          "She said, \"en esa cocina aprendí a ser viuda sin volverme loca. Eso no lo compensa ningún dinero.\"",
      },
      {
        question: "What did Nadia discover in doña Herminia's garage?",
        options: ["Old newspapers", "Her late husband's typography tools, kept intact and orderly", "A collection of antique furniture", "Legal documents about the house"],
        correctIndex: 1,
        explanation:
          "She found \"las herramientas de tipografía de su marido, intactas, ordenadas con una devoción casi religiosa.\"",
      },
      {
        question: "What legal option did the project chief begin to suggest, which Nadia resisted?",
        options: ["Selling the house to another buyer", "Forced expropriation of the property", "Offering doña Herminia a lifetime lease", "Demolishing only part of the house"],
        correctIndex: 1,
        explanation:
          "The chief suggested \"mecanismos legales de expropiación forzosa,\" which Nadia resisted activating.",
      },
      {
        question: "What design solution did Nadia ultimately propose and get approved?",
        options: ["Moving the house to another neighborhood", "Keeping the house as an inhabited island within the new park, surrounded by paths and gardens", "Building a replica of the house in the park", "Turning the house into a museum with no resident"],
        correctIndex: 1,
        explanation:
          "In her design \"la vivienda de doña Herminia se conservaba como una isla habitada rodeada de senderos y jardines.\"",
      },
    ],
  },
  {
    slug: "scientist-inconvenient-finding",
    level: "C1/C2",
    title: "El dato que no cuadraba",
    subtitle:
      "A scientist must decide whether to publish a finding that undermines years of her own celebrated research.",
    paragraphs: [
      "La doctora Yolanda Prat descubrió el error un martes cualquiera, revisando por rutina los datos de un experimento auxiliar que ni siquiera pensaba incluir en la publicación principal: el compuesto que su laboratorio llevaba siete años promocionando como un avance prometedor contra la degeneración neuronal precoz mostraba, en una submuestra específica de pacientes, un efecto adverso que los estudios anteriores habían pasado por alto, quizás por descuido, quizás por un diseño experimental demasiado optimista.",
      "No se trataba de un hallazgo menor. El fármaco derivado de sus investigaciones ya se encontraba en fase avanzada de ensayos clínicos, financiado por una farmacéutica que había apostado fuertemente por los resultados previos de Yolanda, resultados que la habían catapultado, apenas dos años atrás, a la portada de las principales revistas científicas del continente.",
      "Pasó una semana entera revisando y volviendo a revisar los cálculos, con la esperanza secreta de encontrar un error metodológico propio que invalidara el hallazgo inquietante, porque admitir que el efecto adverso era real significaba admitir también que su trabajo más celebrado necesitaba, como mínimo, una revisión drástica, y en el peor de los casos, una retractación pública.",
      "Su colega y coautor, el doctor Ramiro Ostos, con quien había compartido laboratorio durante quince años, le sugirió esperar a tener más datos antes de alertar a nadie, argumentando que un solo hallazgo preliminar en una submuestra reducida no ameritaba todavía sacrificar años de trabajo conjunto ni la financiación que sostenía a un equipo de doce investigadores jóvenes cuyo futuro profesional dependía, en gran medida, de la continuidad del proyecto.",
      "Yolanda comprendía perfectamente la lógica de Ramiro, y durante varias noches se descubrió a sí misma redactando, mentalmente, justificaciones plausibles para postergar la publicación del hallazgo: necesitaban replicar el experimento, ampliar la muestra, descartar variables de confusión, todas razones metodológicamente defendibles que, sin embargo, también servían perfectamente para ganar tiempo y proteger una reputación construida con esfuerzo genuino a lo largo de dos décadas.",
      "Fue una conversación casual con su hija adolescente, quien estudiaba biología en el colegio y le preguntó con la inocencia despiadada de los quince años si su trabajo servía para ayudar a la gente o para ganar premios, la que terminó de inclinar la balanza interna que Yolanda llevaba días sopesando sin admitirlo del todo abiertamente.",
      "Redactó entonces un informe preliminar detallado, dirigido tanto al comité de ética de su universidad como a la farmacéutica financiadora, en el que exponía el hallazgo sin atenuantes ni ambigüedades calculadas, recomendando la suspensión temporal de la fase de ensayos clínicos hasta poder determinar con mayor precisión el alcance real del efecto adverso detectado.",
      "La reacción de la farmacéutica fue, como Yolanda había anticipado, hostil: un abogado de la empresa la llamó personalmente para sugerirle, con una cortesía que no disimulaba del todo la amenaza subyacente, que quizás convenía esperar los resultados de un segundo análisis independiente antes de tomar una decisión tan drástica que podría, según sus palabras textuales, dañar innecesariamente la confianza pública en un tratamiento potencialmente salvador.",
      "Ramiro, para sorpresa de Yolanda, terminó respaldándola públicamente ante el comité universitario, aunque le confesó en privado, con una honestidad que ella agradeció más de lo que esperaba, que temía profundamente las consecuencias profesionales de aquella decisión conjunta, especialmente para los investigadores jóvenes del equipo que no tenían, como ellos dos, una carrera ya consolidada que amortiguara el golpe reputacional.",
      "El comité de ética, tras semanas de deliberación tensa, ordenó la suspensión temporal de los ensayos clínicos y una investigación independiente sobre el alcance del efecto adverso, una decisión que la prensa científica especializada cubrió con un respeto cauteloso hacia Yolanda, reconociendo la integridad de su gesto sin poder ocultar del todo el impacto que aquello tendría sobre la financiación futura de su laboratorio.",
      "Meses después, la investigación independiente confirmó el efecto adverso en un porcentaje reducido pero significativo de pacientes, y el fármaco fue rediseñado con protocolos más restrictivos de administración, un desenlace que ni destruyó por completo la investigación original de Yolanda ni la validó sin matices, sino que la obligó a aceptar que su contribución más valiosa a la ciencia quizás no fuera el descubrimiento inicial, sino la corrección posterior que pocos científicos, en su posición, hubieran tenido el valor de impulsar.",
      "Su hija, al enterarse del desenlace, no dijo gran cosa, apenas un comentario breve sobre lo orgullosa que estaba, pero Yolanda guardó aquella frase con más cuidado del que había dedicado, en su momento, a cualquiera de los premios que decoraban las paredes de su despacho universitario.",
      "Ramiro, por su parte, fue readmitido gradualmente en otros proyectos financiados por la misma farmacéutica, aunque nunca volvió a mencionar en público el episodio de la suspensión, y Yolanda, lejos de reprochárselo, entendió que cada uno había pagado un precio distinto por la misma decisión compartida, y que la integridad científica, cuando se ejerce de verdad, rara vez reparte sus costos de manera equitativa entre quienes la sostienen.",
    ],
    questions: [
      {
        question: "What did Yolanda discover in the auxiliary experiment data?",
        options: ["A calculation error in her favor", "An adverse effect in a subsample that earlier studies had overlooked", "That the drug had no effect at all", "A funding discrepancy"],
        correctIndex: 1,
        explanation:
          "She found the compound showed \"un efecto adverso que los estudios anteriores habían pasado por alto\" in a specific subsample.",
      },
      {
        question: "What did Ramiro initially suggest doing about the finding?",
        options: ["Publishing it immediately in a major journal", "Waiting for more data before alerting anyone, given the risk to the team's funding", "Destroying the data", "Reporting it anonymously"],
        correctIndex: 1,
        explanation:
          "Ramiro suggested \"esperar a tener más datos antes de alertar a nadie,\" citing the funding for twelve young researchers.",
      },
      {
        question: "What prompted Yolanda to finally act on the finding?",
        options: ["A direct order from the university", "A casual question from her teenage daughter about whether her work helped people or won prizes", "A leak to the press", "A lawsuit threat"],
        correctIndex: 1,
        explanation:
          "Her daughter's question \"si su trabajo servía para ayudar a la gente o para ganar premios\" tipped the balance.",
      },
      {
        question: "What was the final outcome after the independent investigation?",
        options: ["The drug was banned entirely", "The adverse effect was confirmed in a small but significant percentage, and the drug was redesigned with more restrictive protocols", "Yolanda's original research was proven completely wrong", "The pharmaceutical company was shut down"],
        correctIndex: 1,
        explanation:
          "The investigation \"confirmó el efecto adverso en un porcentaje reducido pero significativo... y el fármaco fue rediseñado con protocolos más restrictivos.\"",
      },
    ],
  },
  {
    slug: "retired-judge-old-verdict",
    level: "C1/C2",
    title: "La duda razonable",
    subtitle:
      "A retired judge reconsiders a decades-old guilty verdict after new evidence resurfaces to haunt her conscience.",
    paragraphs: [
      "La exjueza Regina Aubert llevaba once años retirada de los tribunales cuando recibió la carta de un estudiante de derecho que preparaba una investigación académica sobre errores judiciales históricos, solicitando una entrevista sobre el caso Belaustegui, el que ella misma había fallado treinta y dos años atrás, condenando a un joven jornalero llamado Tomás Ligarte por el homicidio de su patrón.",
      "Regina recordaba aquel caso con una precisión que la sorprendía a esas alturas de la vida, no porque hubiera sido particularmente complejo desde el punto de vista jurídico, sino porque la condena se había sostenido casi enteramente sobre el testimonio de un único testigo ocular, un capataz que aseguraba haber visto a Ligarte huyendo del lugar de los hechos aquella noche de tormenta.",
      "El estudiante, en su carta, mencionaba de pasada un dato que Regina desconocía por completo: el testigo ocular había fallecido dos años atrás, y en sus últimos meses de vida, según testimonios recogidos por el propio estudiante, había confesado a un sobrino que en realidad nunca había visto con claridad el rostro del fugitivo aquella noche, debido a la lluvia y la oscuridad, y que había señalado a Ligarte por presión implícita de la familia del patrón asesinado, que necesitaba con urgencia un culpable.",
      "Regina sintió que el suelo firme sobre el que había construido su carrera judicial, basada en un orgullo discreto por la rigurosidad de sus sentencias, se resquebrajaba de golpe bajo el peso de aquella información tardía. Tomás Ligarte había cumplido dieciocho años de prisión antes de morir en la cárcel de una neumonía mal atendida, sin haber llegado nunca a conocer, según los registros, ninguna revisión favorable de su caso.",
      "Durante semanas, Regina revisó sus propios archivos personales, guardados por costumbre profesional aunque ya carecieran de validez legal alguna, buscando en sus notas manuscritas de la época alguna señal de duda que ella misma hubiera registrado entonces y que, presionada por el clima social de condena unánime hacia el acusado, hubiera optado por ignorar en su sentencia final.",
      "Encontró, en efecto, una nota al margen escrita de su propia mano en el expediente original, una anotación breve que decía: testimonio del capataz, verificar condiciones de visibilidad, y comprendió con un dolor sordo que aquella duda razonable, la que el propio sistema judicial exigía resolver a favor del acusado, había existido en su momento, apenas esbozada, y que ella, bajo la presión de un caso mediático y la expectativa social de una condena ejemplar, la había enterrado sin desarrollarla del todo.",
      "Contactó a la familia de Tomás Ligarte, localizando finalmente a una hermana, Herminia, que vivía todavía en el mismo pueblo donde había ocurrido el crimen original, y que recibió la llamada de la exjueza con una desconfianza inicial comprensible, pues llevaba tres décadas convencida de que nadie en el sistema judicial se acordaría jamás de su hermano muerto en prisión por un crimen que la familia siempre sostuvo que no había cometido.",
      "Regina le propuso colaborar con el estudiante de derecho para impulsar una revisión judicial póstuma del caso, un proceso legal complejo y de resultado incierto, pero que representaba, según le explicó con una humildad poco habitual en ella, la única reparación posible para un error que ella misma había cometido, aunque no de manera deliberada, hacía más de tres décadas.",
      "El proceso de revisión avanzó con la lentitud burocrática habitual de estos casos, pero contó con un elemento inusual: el testimonio voluntario de la propia jueza que había dictado la condena original, quien declaró ante el nuevo tribunal que su sentencia se había basado en pruebas que, revisadas con criterios actuales, no alcanzaban el estándar de certeza necesario, y que ella misma había registrado en su momento una duda que no había sabido, o no había querido, llevar hasta sus últimas consecuencias.",
      "El tribunal, dieciséis meses después, revocó formalmente la condena de Tomás Ligarte de manera póstuma, un fallo que no le devolvía la vida ni los dieciocho años perdidos en prisión, pero que restituía ante el registro público su inocencia, algo que Herminia recibió con un llanto silencioso que Regina interpretó como una mezcla imposible de alivio tardío y rabia jamás resuelta del todo.",
      "Regina no buscó protagonismo mediático tras el fallo, ni concedió entrevistas más allá de la investigación académica original que había desencadenado todo el proceso. Se limitó a escribirle una carta privada a Herminia, en la que no pedía perdón —consideraba que esa palabra, en boca de quien había ejercido el poder de condenar, sonaba demasiado fácil— sino que simplemente reconocía, con la precisión jurídica que la había definido toda su carrera, que la duda razonable existe precisamente para los momentos en que resulta más incómodo honrarla.",
      "El estudiante de derecho que había iniciado toda la investigación le pidió, meses después, permiso para citar aquella carta en su tesis final, y Regina aceptó con una condición: que el trabajo académico no la presentara como heroína tardía de la justicia, sino simplemente como lo que había sido, una jueza que en su momento eligió la comodidad de la certeza social antes que el rigor incómodo de la duda, y que solo la vejez, con su indiferencia hacia el propio prestigio, le había dado por fin el valor de reconocerlo.",
    ],
    questions: [
      {
        question: "What was the original conviction of the Belaustegui case based on?",
        options: ["Physical forensic evidence", "The testimony of a single eyewitness who claimed to see the fugitive that night", "A written confession", "Multiple independent witnesses"],
        correctIndex: 1,
        explanation:
          "The conviction rested \"casi enteramente sobre el testimonio de un único testigo ocular.\"",
      },
      {
        question: "What did the deceased witness confess to his nephew before dying?",
        options: ["That he had been paid to lie", "That he never clearly saw the fugitive's face due to rain and darkness, and named Ligarte under family pressure", "That he was the actual killer", "That the trial had been rigged by the judge"],
        correctIndex: 1,
        explanation:
          "He confessed he \"nunca había visto con claridad el rostro del fugitivo... debido a la lluvia y la oscuridad\" and named Ligarte under pressure.",
      },
      {
        question: "What did Regina find written in her own handwriting in the original case file?",
        options: ["A note recommending the death penalty", "A brief note saying to verify visibility conditions regarding the foreman's testimony", "A note praising the witness's credibility", "Nothing relevant at all"],
        correctIndex: 1,
        explanation:
          "She found the note: \"testimonio del capataz, verificar condiciones de visibilidad,\" a doubt she had buried.",
      },
      {
        question: "What was the final result of the posthumous judicial review?",
        options: ["The conviction was upheld", "The court formally revoked Tomás Ligarte's conviction posthumously", "The case was dismissed for lack of interest", "Regina was prosecuted for misconduct"],
        correctIndex: 1,
        explanation:
          "\"El tribunal... revocó formalmente la condena de Tomás Ligarte de manera póstuma.\"",
      },
    ],
  },
  {
    slug: "chef-family-restaurant-decline",
    level: "C1/C2",
    title: "El fuego de mi abuela",
    subtitle:
      "A chef returns to save his family's restaurant from decline, confronting what made it special in the first place.",
    paragraphs: [
      "Cuando Damián Roldán regresó a Comodoro Rivadavia después de doce años entre cocinas de restaurantes con estrellas en Europa, encontró el local de su abuela, La Tabla de Nélida, convertido en una sombra desangelada de lo que fue: mesas vacías las noches de martes y miércoles, la carta reducida a media docena de platos genéricos, y su padre, Osvaldo, envejecido y agotado detrás de una barra que ya no atraía a nadie fuera de un puñado de clientes fieles por costumbre más que por entusiasmo.",
      "Había vuelto, se decía a sí mismo, solo por unas semanas, para ayudar a su padre a evaluar si convenía vender el local de una vez por todas, cerrando así un capítulo familiar que se remontaba a los tiempos en que su abuela Nélida, inmigrante gallega, había abierto aquel restaurante con las manos agrietadas de fregar platos ajenos durante una década.",
      "Osvaldo, sin embargo, se resistía obstinadamente a cualquier cambio en la carta o en la ambientación del local, alegando con una lealtad casi religiosa que su madre había construido aquel menú con recetas exactas que no admitían modificación alguna, un argumento que a Damián, formado en cocinas donde la innovación constante era la norma indiscutida, le parecía una forma disfrazada de estancamiento nostálgico.",
      "La primera semana, Damián se limitó a observar, sin intervenir, cómo su padre repetía cada noche los mismos gestos automáticos frente a una clientela cada vez más escasa, y notó algo que lo inquietó más que la decadencia comercial evidente: Osvaldo cocinaba ya sin ninguna atención real, reproduciendo de memoria recetas que había dejado de saborear de verdad hacía mucho tiempo, como quien repite una oración aprendida sin creer ya del todo en su significado.",
      "Una noche, revisando el cuaderno de recetas original de su abuela, encontrado en el fondo de un cajón de la cocina, Damián descubrió algo que ninguna versión posterior del menú había conservado: al margen de cada receta, Nélida había anotado pequeñas variaciones según la temporada, según lo que el mercado local ofreciera esa semana, según su propio estado de ánimo incluso, contradiciendo así la idea fija de inmutabilidad que su padre defendía con tanta vehemencia.",
      "Aquel hallazgo le reveló a Damián algo esencial que sus años de formación europea, obsesionados con la técnica y la presentación, habían dejado de lado: el restaurante de su abuela nunca había triunfado por la fijeza de sus recetas, sino por la atención viva que ella les prestaba cada noche, adaptándolas a lo disponible, a lo estacional, a la memoria emocional de cada comensal que entraba buscando, más que comida, un fragmento de calidez familiar.",
      "Le propuso entonces a Osvaldo, con cautela y no poca resistencia inicial de su parte, recuperar aquella lógica original: mantener los platos emblemáticos que los clientes de siempre reconocían con cariño, pero permitiéndose variaciones estacionales discretas, además de reintroducir ciertos guisos gallegos que Nélida preparaba solo en fechas señaladas y que el propio Osvaldo, por simple comodidad operativa, había eliminado años atrás del menú regular.",
      "Osvaldo aceptó, no sin cierta desconfianza silenciosa, permitir que Damián experimentara durante un mes con un menú especial de fin de semana, mientras el resto de la carta permanecía intacta, una concesión que a Damián le pareció al principio insuficiente pero que, con el tiempo, comprendió como la manera prudente en que su padre necesitaba procesar un cambio que temía, en el fondo, no poder controlar del todo.",
      "Los primeros fines de semana con el nuevo menú especial atrajeron a un público distinto, más joven, atraído por comentarios en redes sociales sobre un restaurante familiar que combinaba, según describía una reseña, memoria y renovación en el mismo plato, sin traicionar del todo la esencia original que los clientes de siempre seguían reconociendo en cada bocado.",
      "Osvaldo, presenciando aquel repunte inesperado de clientela, empezó a involucrarse poco a poco en las nuevas propuestas de su hijo, aportando detalles de la memoria de Nélida que ni siquiera Damián conocía: el punto exacto de cocción que su abuela consideraba sagrado para cierto guiso de mariscos, la superstición familiar sobre no revolver ciertas salsas en sentido contrario a las agujas del reloj, detalles que Damián, con humildad recién descubierta, incorporó sin cuestionar del todo su lógica supersticiosa.",
      "Meses después, con el restaurante ya recuperando una clientela estable y cierta reputación renovada en la ciudad, Damián decidió quedarse definitivamente en Comodoro Rivadavia, una decisión que sorprendió a sus antiguos colegas europeos, quienes no entendían cómo alguien con su formación optaba por un restaurante de provincia en lugar de perseguir estrellas en capitales gastronómicas. Damián, sin embargo, sentía que había encontrado algo que ninguna estrella podría otorgarle: la certeza tranquila de que el fuego de su abuela, atendido con paciencia y no con nostalgia rígida, todavía tenía mucho para enseñarle.",
      "Osvaldo, ya con la salud algo más frágil pero el ánimo visiblemente renovado, empezó a delegar poco a poco la cocina completa en su hijo, reservándose únicamente la tarea de recibir a los comensales de siempre en la puerta, contándoles con orgullo renovado que el nieto de Nélida había regresado no para reemplazar su legado sino para demostrarle, con hechos y no con discursos, que la memoria de una cocina bien atendida podía sobrevivir a cualquier generación dispuesta a escucharla con humildad.",
    ],
    questions: [
      {
        question: "What was Osvaldo's attitude toward changing the restaurant's menu?",
        options: ["He wanted constant innovation", "He rigidly resisted any change, insisting the recipes were fixed and unchangeable", "He had already closed the restaurant", "He wanted to sell it immediately"],
        correctIndex: 1,
        explanation:
          "He argued \"que su madre había construido aquel menú con recetas exactas que no admitían modificación alguna.\"",
      },
      {
        question: "What did Damián discover in his grandmother's original recipe notebook?",
        options: ["Recipes for dishes that no longer existed anywhere", "Small seasonal variations she noted in the margins, contradicting the idea of fixed recipes", "A hidden family secret about the restaurant's finances", "Instructions to close the restaurant after her death"],
        correctIndex: 1,
        explanation:
          "Nélida \"había anotado pequeñas variaciones según la temporada... contradiciendo así la idea fija de inmutabilidad.\"",
      },
      {
        question: "What compromise did Osvaldo agree to regarding the new menu?",
        options: ["Closing the restaurant for renovations", "Letting Damián experiment with a special weekend menu while keeping the rest unchanged", "Firing all the staff", "Selling the recipes to another restaurant"],
        correctIndex: 1,
        explanation:
          "Osvaldo agreed to \"permitir que Damián experimentara durante un mes con un menú especial de fin de semana.\"",
      },
      {
        question: "What did Damián ultimately decide to do at the end of the story?",
        options: ["Return to Europe to pursue Michelin stars", "Stay permanently in Comodoro Rivadavia running the family restaurant", "Sell the restaurant despite its recovery", "Open a new restaurant in a different city"],
        correctIndex: 1,
        explanation:
          "\"Damián decidió quedarse definitivamente en Comodoro Rivadavia,\" surprising his European colleagues.",
      },
    ],
  },
  {
    slug: "exile-returns-changed-homeland",
    level: "C1/C2",
    title: "El mapa que ya no coincide",
    subtitle:
      "An exile returns after decades to a homeland so transformed that he can no longer recognize himself in it.",
    paragraphs: [
      "Baltasar Ostrowski había prometido, durante los primeros años de su exilio en Montreal, que regresaría apenas cambiara el gobierno que lo había obligado a huir con treinta y dos años, una maleta y la dirección de un primo lejano en Canadá. El gobierno cambió, en efecto, pero tardó veintisiete años en hacerlo, y para entonces Baltasar tenía cincuenta y nueve, una hija canadiense que apenas hablaba español, y una ciudad natal que ya no correspondía a ningún mapa que él pudiera reconocer con certeza.",
      "El aeropuerto, remodelado por completo, no guardaba ni una sola señal del edificio destartalado que él recordaba desde la última vez que lo cruzó, escoltado discretamente por un funcionario que le advirtió, sin necesidad de amenazas explícitas, que convenía no regresar en mucho tiempo. Ahora el taxi lo llevó por avenidas irreconocibles, bordeadas de edificios de cristal donde antes había casas bajas de un solo piso, y Baltasar sintió una desorientación que no había anticipado, una especie de vértigo geográfico sumado al emocional.",
      "Buscó primero el barrio de su infancia, Villa Ramona, y descubrió que el nombre mismo había cambiado, rebautizado por alguna decisión municipal posterior como Barrio Nueva Esperanza, un gesto que a Baltasar le pareció una ironía involuntaria, considerando que él había perdido allí, precisamente, toda la esperanza que lo empujó finalmente al exilio.",
      "La casa de su infancia todavía existía, aunque reformada casi hasta la irreconocibilidad, con una familia joven que lo recibió con amabilidad cautelosa cuando les explicó, torpemente, quién era y por qué se había quedado parado frente a la puerta con una expresión que él mismo no supo describir del todo. La familia lo invitó a pasar, le mostró la casa, y Baltasar reconoció apenas el árbol de níspero del patio trasero, ahora enorme, como el único testigo material que sobrevivía intacto de aquellos años.",
      "Sus antiguos compañeros de militancia política, los pocos que seguían vivos, lo recibieron con un afecto genuino mezclado con una distancia que a Baltasar le costó nombrar al principio: habían pasado por dictadura, transición democrática, crisis económicas sucesivas, y una historia compartida de resistencia que él, desde la seguridad relativa del exilio canadiense, no había vivido en carne propia, por más que hubiera sufrido a su manera el desarraigo y la nostalgia.",
      "Uno de ellos, Norberto, con quien Baltasar había compartido celda durante una breve detención antes del exilio definitivo, le dijo una tarde, sin acritud pero con una franqueza que dolía precisamente por su honestidad, que quienes se habían quedado a menudo sentían que el exilio, aunque doloroso, había sido también una forma de escape de las decisiones más difíciles y cotidianas que ellos tuvieron que enfrentar durante años, decisión tras decisión, sin la posibilidad de una salida limpia.",
      "Baltasar comprendió, escuchando aquello, que su regreso no sería recibido como el cierre triunfal de una herida compartida, sino como el retorno incómodo de alguien cuya experiencia, aunque legítima, pertenecía a una historia paralela y no idéntica a la de quienes habían permanecido. No había, en el fondo, un relato único del sufrimiento nacional que pudiera reunirlos a todos bajo la misma bandera emocional.",
      "Su hija, Aline, que lo había acompañado en el viaje más por curiosidad filial que por convicción política propia, le preguntó una noche, mientras cenaban en un restaurante del centro que ocupaba el lugar exacto de una librería donde Baltasar solía comprar panfletos clandestinos, si se arrepentía de haberse marchado en su momento. Baltasar tardó en responder, y finalmente admitió que no se arrepentía del exilio en sí, sino de haber imaginado, durante veintisiete años, un regreso que restauraría algo que quizás nunca podría restaurarse del todo.",
      "Visitó, hacia el final de su estadía, la tumba de sus padres, ambos fallecidos durante su ausencia, enterrados en un cementerio que él nunca había podido pisar hasta entonces. Se quedó de pie frente a las lápidas durante un tiempo que no supo medir, sintiendo una culpa antigua y sin resolución posible por los años de ausencia que ninguna explicación política, por justificada que fuera, lograba aliviar del todo.",
      "Antes de regresar a Montreal, Baltasar caminó una última vez por el barrio ahora llamado Nueva Esperanza, y se detuvo frente al árbol de níspero, todavía visible por encima de la nueva tapia del jardín. Comprendió entonces que quizás su exilio no terminaría nunca del todo, ni siquiera con aquel regreso físico tan largamente postergado, porque el país que añoraba durante tantos años había existido, en realidad, sobre todo en su memoria, y esa versión, congelada e idealizada, ya no tenía ningún lugar real donde aterrizar.",
      "De vuelta en Canadá, Aline le preguntó si pensaba regresar de nuevo pronto, y Baltasar respondió, con una serenidad que a él mismo lo sorprendió, que quizás no, que había ido a buscar un país que ya no existía y en cambio había encontrado, sin buscarlo del todo, la certeza tranquila de que su verdadero hogar, después de tantos años, se había desplazado silenciosamente hacia otro lugar, sin que él lo hubiera decidido conscientemente.",
    ],
    questions: [
      {
        question: "How long had Baltasar been in exile before returning?",
        options: ["Ten years", "Twenty-seven years", "Five years", "Forty years"],
        correctIndex: 1,
        explanation:
          "The government changed but \"tardó veintisiete años en hacerlo,\" and by then Baltasar was fifty-nine.",
      },
      {
        question: "What had happened to the name of his childhood neighborhood?",
        options: ["It kept the exact same name", "It was renamed Barrio Nueva Esperanza", "It was demolished entirely", "It became a commercial district with no residential name"],
        correctIndex: 1,
        explanation:
          "It was \"rebautizado... como Barrio Nueva Esperanza,\" which Baltasar found ironic given his lost hope there.",
      },
      {
        question: "What did Norberto tell Baltasar about those who had stayed behind?",
        options: ["That they envied his comfortable life abroad", "That exile, though painful, had also been a form of escape from the daily hard decisions they faced", "That they had forgotten him completely", "That they wished they had left too"],
        correctIndex: 1,
        explanation:
          "Norberto said staying meant facing \"decisión tras decisión, sin la posibilidad de una salida limpia,\" implying exile was also an escape.",
      },
      {
        question: "What realization does Baltasar reach by the end of the story?",
        options: ["That he should move back permanently right away", "That the country he longed for existed mainly in his memory and no longer had a real place to land", "That his exile had been a mistake from the start", "That his daughter should learn Spanish immediately"],
        correctIndex: 1,
        explanation:
          "He realizes \"el país que añoraba... había existido, en realidad, sobre todo en su memoria,\" with no real place left for it.",
      },
    ],
  },
  {
    slug: "novelist-manuscript-plagiarized",
    level: "C1/C2",
    title: "El manuscrito ajeno",
    subtitle:
      "A novelist discovers her unpublished manuscript was plagiarized and released under another writer's name.",
    paragraphs: [
      "Susana Iráizoz reconoció su propia novela en la contraportada de un libro ajeno mientras esperaba, distraída, en la fila de una librería del centro, y durante varios segundos se convenció de que se trataba de una coincidencia extraordinaria, una de esas casualidades literarias que a veces ocurren cuando dos escritores, sin conocerse, exploran temas parecidos por razones puramente atmosféricas.",
      "Pero al leer la sinopsis completa, impresa en letras doradas sobre un fondo verde botella, comprendió con una certeza gélida que aquello no era coincidencia alguna: la trama, los nombres apenas modificados de los personajes, incluso una metáfora particular sobre el mar como memoria líquida que ella misma había acuñado durante meses de reescritura solitaria, aparecían allí, atribuidos a un autor llamado Ezequiel Mondragón del que jamás había oído hablar.",
      "Su manuscrito, titulado Los que no vuelven, llevaba tres años circulando entre editoriales sin encontrar una que se animara a publicarlo, rechazado siempre con la misma cortesía genérica de las cartas de rechazo estandarizadas, hasta que Susana, cansada del rechazo sistemático, decidió enviarlo también a un taller de escritura creativa online donde recibía comentarios de otros aspirantes a escritores, uno de los cuales, comprendió ahora con una furia creciente, debía de ser el propio Mondragón.",
      "Compró el libro allí mismo, sin poder esperar a llegar a casa, y lo leyó de un tirón esa misma noche, encontrando capítulo tras capítulo fragmentos casi idénticos a su propio manuscrito, apenas disfrazados por cambios cosméticos de nombres y de algún escenario secundario, como si Mondragón hubiera calculado con precisión quirúrgica cuánto podía alterar sin perder la esencia de lo que estaba robando.",
      "Consultó con una abogada especializada en propiedad intelectual, quien le explicó, con la paciencia profesional de quien ha visto casos similares antes, que demostrar el plagio exigiría cotejar minuciosamente ambos textos, presentar el registro de fecha del manuscrito original —que afortunadamente Susana había registrado en una plataforma de derechos de autor antes de enviarlo al taller online— y prepararse para un proceso legal que podría extenderse durante años sin garantía alguna de resultado favorable.",
      "Durante las semanas de preparación del caso, Susana experimentó una sensación extraña que no había anticipado: además de la rabia evidente por el robo, sentía una especie de duelo anticipado por la posibilidad de que su propia voz narrativa, cultivada durante años de escritura solitaria, terminara asociada públicamente, incluso después de ganar el caso, al nombre de un impostor que la había precedido en la publicación.",
      "El editor de Mondragón, al ser contactado por la abogada de Susana, reaccionó con una defensa inicial cerrada, alegando que las similitudes eran meras coincidencias temáticas propias de un género literario compartido, una respuesta que a Susana le pareció un insulto adicional, como si pretendieran convencerla de que la metáfora del mar como memoria líquida, tan personal y trabajada, pudiera ocurrírsele a cualquiera por casualidad.",
      "El caso tomó un giro decisivo cuando otro miembro del mismo taller de escritura online, una mujer llamada Perla que había leído ambos manuscritos en su momento, se ofreció como testigo voluntaria, confirmando ante la abogada que Mondragón había participado activamente en las sesiones donde Susana compartió fragmentos extensos de su obra, meses antes de la publicación del libro plagiado.",
      "Con aquel testimonio adicional, sumado al registro de fecha original, la editorial de Mondragón decidió retirar el libro de circulación antes de que el caso llegara a juicio formal, ofreciendo una compensación económica confidencial a cambio de que Susana no hiciera pública la disputa, una propuesta que ella aceptó no sin ambivalencia, consciente de que el silencio impuesto por el acuerdo la privaba de la reivindicación pública que en el fondo también anhelaba.",
      "Mondragón, según supo después por rumores del ambiente editorial, abandonó la escritura por completo tras el escándalo, mientras que Susana, paradójicamente, descubrió que el episodio, lejos de paralizarla, le dio el impulso final para reescribir Los que no vuelven con una energía renovada, incorporando incluso, de manera casi terapéutica, un personaje secundario inspirado libremente en la experiencia del robo literario que acababa de padecer.",
      "La novela, finalmente publicada dos años después bajo su propio nombre, no alcanzó un éxito comercial extraordinario, pero Susana sintió, al sostener el primer ejemplar impreso entre las manos, una satisfacción que ningún acuerdo confidencial ni ninguna suma de dinero hubiera podido reemplazar del todo: la certeza tranquila de que aquellas palabras, por fin, regresaban a quien legítimamente les había dado forma primero.",
      "Perla, la compañera de taller que había servido de testigo, se convirtió con el tiempo en una amiga cercana, y ambas coincidían en que el episodio, por doloroso que hubiera sido, les había enseñado algo incómodo sobre los espacios de creación compartida: que la confianza necesaria para mostrar un trabajo inacabado ante otros escritores siempre implicaba cierto riesgo, y que la única defensa real contra ese riesgo no era el silencio ni el aislamiento, sino la costumbre, mucho más tediosa pero infinitamente más segura, de dejar constancia fechada de cada palabra propia antes de compartirla con nadie.",
      "Susana empezó, además, a dictar pequeños talleres presenciales para escritores noveles, insistiendo siempre, casi como advertencia ritual al inicio de cada curso, en la importancia de registrar legalmente cualquier manuscrito antes de exponerlo a la mirada ajena, una lección que ella misma hubiera preferido no tener que aprender de la manera más amarga posible, pero que ahora transmitía con la autoridad tranquila de quien ha recuperado, contra todo pronóstico, lo que alguna vez estuvo a punto de perder para siempre.",
    ],
    questions: [
      {
        question: "Where did Susana first realize her novel had been plagiarized?",
        options: ["At a book award ceremony", "In a bookstore, reading the back cover of another author's book", "In a letter from her publisher", "During a writing workshop session"],
        correctIndex: 1,
        explanation:
          "She recognized her novel \"mientras esperaba... en la fila de una librería del centro.\"",
      },
      {
        question: "How had the plagiarist likely gained access to Susana's manuscript?",
        options: ["He hacked her computer", "He was a member of the same online creative writing workshop where she shared her work", "He bribed her literary agent", "He found a printed copy she had lost"],
        correctIndex: 1,
        explanation:
          "She had sent it to \"un taller de escritura creativa online... uno de los cuales... debía de ser el propio Mondragón.\"",
      },
      {
        question: "What crucial piece of evidence helped Susana's legal case?",
        options: ["A video confession from Mondragón", "The prior copyright registration of her manuscript plus a workshop member's witness testimony", "A forensic handwriting analysis", "Mondragón's own admission in an interview"],
        correctIndex: 1,
        explanation:
          "She had \"registrado en una plataforma de derechos de autor\" plus a witness, Perla, who confirmed Mondragón's participation in the workshop.",
      },
      {
        question: "What was the final resolution of the case?",
        options: ["The case went to full public trial and Susana won damages publicly", "The publisher withdrew the book and offered a confidential settlement before trial", "Mondragón was never identified", "Susana dropped the case entirely"],
        correctIndex: 1,
        explanation:
          "The publisher \"decidió retirar el libro de circulación... ofreciendo una compensación económica confidencial.\"",
      },
    ],
  },
  {
    slug: "lighthouse-keeper-last-season",
    level: "C1/C2",
    title: "La última guardia",
    subtitle:
      "A lighthouse keeper faces his final season before the light is automated, forcing him to leave the isolated post.",
    paragraphs: [
      "Anselmo Beroiza recibió la notificación oficial un martes de abril, una carta breve y burocrática que anunciaba la automatización completa del faro de Punta Desolación para finales de aquel mismo año, poniendo fin, sin mayor ceremonia, a treinta y un años de guardia ininterrumpida en aquel peñasco batido por vientos que él conocía, según solía decir, mejor que su propia respiración.",
      "El faro, construido a finales del siglo diecinueve para advertir a los barcos de un arrecife traicionero que había hundido más de una embarcación antes de su edificación, funcionaba ahora con una eficiencia mecánica que ya no requería, según los ingenieros de la autoridad marítima, la presencia humana constante que Anselmo había representado durante tres décadas, primero junto a su padre, también farero, y después en solitario tras la muerte de este.",
      "Anselmo pasó los primeros días tras la notificación revisando, con una meticulosidad que no era simple rutina profesional sino una forma de duelo anticipado, cada mecanismo del faro: la lente de Fresnel original, todavía en uso aunque complementada ya por sistemas electrónicos, el motor de emergencia que él mismo mantenía con un cuidado casi paternal, y el diario de guardia donde generaciones de fareros habían anotado, además de los datos técnicos exigidos, observaciones personales sobre el clima, los naufragios evitados, y la soledad inherente al oficio.",
      "Su hija, Corina, que vivía en la ciudad desde hacía años y trabajaba como enfermera, lo visitó poco después de conocer la noticia, insistiéndole con cariño genuino en que aquello representaba, en realidad, una oportunidad: a sus sesenta y tres años, Anselmo podría finalmente mudarse cerca de ella y de sus nietos, dejando atrás el aislamiento de un peñasco que, según Corina, le había robado a su padre demasiados años de vida familiar compartida.",
      "Anselmo escuchó el argumento de su hija con la paciencia de quien ha considerado la misma idea muchas veces en soledad, durante las largas noches de guardia, pero no supo explicarle del todo por qué la perspectiva de aquella mudanza, aunque razonable en todos los sentidos prácticos, le producía una desazón que iba mucho más allá del simple apego sentimental a un lugar de trabajo.",
      "Durante las últimas semanas antes del cierre definitivo, un joven ingeniero llamado Práxedes Onaindía llegó al faro para supervisar la instalación final de los sistemas automáticos, y Anselmo, contra su primer instinto de resentimiento hacia quien representaba la obsolescencia de su propio oficio, terminó estableciendo con él una relación de cordialidad cautelosa, explicándole detalles del funcionamiento manual del faro que ningún manual técnico registraba.",
      "Práxedes, curioso por naturaleza, le pidió a Anselmo que le mostrara el diario de guardia histórico, y pasó una tarde entera leyendo entradas de más de un siglo de antigüedad, comentando con genuino asombro cómo aquellas anotaciones manuscritas contenían información meteorológica más precisa, en ciertos aspectos, que los registros digitales modernos, precisamente porque los antiguos fareros habían aprendido a leer señales del cielo y del mar que ningún sensor automatizado sabía todavía interpretar del todo.",
      "Aquella conversación le reveló a Anselmo algo que no había sabido articular hasta entonces: su resistencia a la automatización no era simple nostalgia tecnófoba, sino la sospecha fundada de que ciertos conocimientos prácticos, acumulados durante generaciones de observación directa, corrían el riesgo de perderse silenciosamente en la transición hacia sistemas más eficientes pero también más ciegos a matices que ningún algoritmo sabía todavía valorar.",
      "En su última noche oficial de guardia, Anselmo subió una vez más los ciento diecisiete escalones de piedra hasta la linterna, y encendió manualmente la luz por última vez, aun sabiendo que al día siguiente el sistema automático asumiría la función de manera permanente. Se quedó observando el haz de luz girando sobre el mar oscuro, pensando en su padre, en los barcos anónimos que aquella luz había guiado durante más de un siglo, y en la extraña certeza de que su propia utilidad, medida en términos prácticos, había llegado efectivamente a su fin.",
      "Antes de abandonar definitivamente el faro, Anselmo le entregó a Práxedes, en un gesto que ni él mismo supo explicar del todo racionalmente, el diario de guardia completo, pidiéndole que lo conservara en los archivos de la autoridad marítima en lugar de digitalizarlo simplemente y desechar el original, como parecía ser el procedimiento estándar para este tipo de documentos históricos.",
      "Se instaló, finalmente, en la ciudad cerca de Corina y sus nietos, y aunque nunca llegó a sentirse del todo cómodo en aquel departamento urbano sin vista al mar, encontró cierta paz inesperada visitando, una vez al mes, el faro ya automatizado, donde Práxedes, ahora convertido en algo parecido a un amigo, le mostraba con orgullo las mejoras técnicas más recientes, sin dejar nunca, sin embargo, de consultarle a Anselmo sobre algún matiz del clima local que los sensores automáticos, según ambos coincidían en reconocer con una sonrisa cómplice, todavía no terminaban de comprender del todo.",
    ],
    questions: [
      {
        question: "How many years had Anselmo worked as the lighthouse keeper?",
        options: ["Fifteen years", "Thirty-one years", "Fifty years", "Five years"],
        correctIndex: 1,
        explanation:
          "The notice ended \"treinta y un años de guardia ininterrumpida\" at the lighthouse.",
      },
      {
        question: "What did the young engineer Práxedes find remarkable about the historical watch logbook?",
        options: ["It contained secret treasure maps", "Its handwritten meteorological observations were in some ways more precise than modern digital records", "It was written in a foreign language", "It documented no useful information at all"],
        correctIndex: 1,
        explanation:
          "Práxedes noted the entries \"contenían información meteorológica más precisa, en ciertos aspectos, que los registros digitales modernos.\"",
      },
      {
        question: "What did Anselmo realize was the real source of his resistance to automation?",
        options: ["Simple fear of unemployment", "The suspicion that practical knowledge accumulated over generations might be silently lost in the transition", "Anger at his daughter for suggesting he move", "A financial dispute with the maritime authority"],
        correctIndex: 1,
        explanation:
          "He recognized it was \"la sospecha fundada de que ciertos conocimientos prácticos... corrían el riesgo de perderse silenciosamente.\"",
      },
      {
        question: "What did Anselmo ask Práxedes to do with the logbook before he left?",
        options: ["Burn it as a symbolic ending", "Keep the original in the maritime authority's archives rather than just digitizing and discarding it", "Sell it to a collector", "Give it to his daughter Corina"],
        correctIndex: 1,
        explanation:
          "He asked him \"que lo conservara en los archivos de la autoridad marítima en lugar de digitalizarlo simplemente y desechar el original.\"",
      },
    ],
  },
  {
    slug: "mountaineer-past-expedition-guilt",
    level: "C1/C2",
    title: "El peso de la cuerda",
    subtitle:
      "A mountaineer confronts long-buried guilt over a decision made during a fatal expedition decades earlier.",
    paragraphs: [
      "Cuando la revista de montañismo le propuso a Ariel Cascallares escribir un artículo conmemorativo sobre los veinticinco años transcurridos desde la expedición al Cerro Torreón, la que lo había convertido en una figura reconocida del alpinismo nacional, aceptó con una reticencia que ocultó cuidadosamente al editor, consciente de que aquel artículo lo obligaría a reconstruir, con precisión periodística, los detalles exactos de la tarde en que decidió no regresar a buscar a su compañero de cordada, Herminio Zuazo, atrapado en una grieta durante la tormenta que los sorprendió cerca de la cumbre.",
      "Había contado aquella historia públicamente muchas veces a lo largo de los años, siempre con la misma versión oficial: las condiciones climáticas habían imposibilitado cualquier intento de rescate, y su decisión de continuar el descenso sin Herminio había sido la única opción racional para preservar la vida del resto del equipo, una versión que los tribunales de honor del club de montañismo habían avalado en su momento, exonerándolo formalmente de cualquier responsabilidad negligente.",
      "Lo que Ariel jamás había contado públicamente, ni siquiera a su esposa durante veintitrés años de matrimonio, era el minuto exacto, apenas sesenta segundos que se repetían en su memoria con una nitidez que el resto de sus recuerdos de aquella tormenta no poseía, en el que Herminio, todavía consciente y con la voz clara pese al frío extremo, le había gritado que esperara, que podía sujetarse un rato más si Ariel lograba asegurar una cuerda adicional desde una roca cercana.",
      "Ariel, aterrado y con las manos entumecidas por el frío, había calculado en aquel instante que el intento de asegurar la cuerda adicional implicaba un riesgo considerable para su propia seguridad, un riesgo que, según razonó entonces en cuestión de segundos, no estaba dispuesto a asumir, y decidió, sin comunicárselo con claridad a Herminio, simplemente continuar el descenso, dejando que el silencio y la ambigüedad de la tormenta se encargaran de disimular ante los demás, y ante sí mismo, la naturaleza exacta de aquella decisión.",
      "Durante los primeros años posteriores a la tragedia, se había convencido a sí mismo, con la ayuda de un psicólogo deportivo y de la narrativa colectiva del club de montañismo, de que aquellos sesenta segundos no habían sido una decisión consciente sino un colapso comprensible bajo condiciones extremas, una versión que le permitió reconstruir su carrera y hasta liderar expediciones posteriores sin que el peso de aquel recuerdo lo paralizara del todo.",
      "Sin embargo, al sentarse ahora frente al procesador de texto para redactar el artículo conmemorativo, Ariel descubrió que ya no podía sostener con la misma convicción aquella versión atenuada de los hechos. Recordó, con una claridad que no había permitido resurgir en años, el instante preciso en que había mirado hacia la roca cercana, había calculado mentalmente el tiempo que tomaría asegurar la cuerda, y había decidido, con una lucidez fría que contradecía la narrativa del colapso emocional, que no valía la pena el riesgo.",
      "Contactó, tras semanas de indecisión, a la viuda de Herminio, Leonor, con quien no había hablado directamente desde el funeral celebrado un cuarto de siglo atrás, más allá de tarjetas de condolencia formales enviadas por interpuesta persona durante los primeros aniversarios. Le pidió un encuentro, sin explicarle del todo el motivo, y Leonor, ya anciana pero de memoria intacta, aceptó recibirlo en su casa con una cortesía cautelosa que no disimulaba cierta sorpresa ante la solicitud tardía.",
      "Ariel le contó entonces, por primera vez en veinticinco años, la versión completa de aquellos sesenta segundos: la voz clara de Herminio pidiéndole que esperara, el cálculo frío del riesgo, la decisión de continuar sin comunicarle con claridad que lo abandonaba a su suerte. Leonor lo escuchó en silencio, con las manos entrelazadas sobre el regazo, y cuando Ariel terminó de hablar, esperando quizás una reacción de furia acumulada durante décadas, ella simplemente dijo que ya sospechaba, desde el principio, que la versión oficial ocultaba algo más complicado, pero que había preferido no indagar demasiado, porque remover aquella historia no le devolvería a su marido.",
      "Aquella respuesta, lejos de aliviar a Ariel como había esperado inconscientemente, le reveló una verdad más incómoda todavía: que su confesión tardía respondía más a una necesidad propia de descargar un peso íntimo que a una consideración genuina hacia el dolor de Leonor, quien llevaba veinticinco años conviviendo con una pérdida que ninguna confesión ajena podría ya modificar sustancialmente.",
      "Ariel decidió finalmente no publicar el artículo conmemorativo en su forma original, y en su lugar entregó al editor una versión mucho más breve y honesta, en la que reconocía, sin excusas atenuantes ni justificaciones psicológicas retrospectivas, que su decisión aquella tarde había sido consciente y calculada, y que había cargado durante veinticinco años una versión edulcorada de los hechos que le había permitido seguir escalando montañas sin el peso completo de lo ocurrido.",
      "El club de montañismo, tras la publicación de aquella versión revisada, no revocó su exoneración formal —el plazo de prescripción de tales revisiones ya había vencido hacía tiempo, y de todos modos ningún tribunal deportivo podía deshacer lo ya ocurrido en aquella grieta—, pero Ariel dejó de liderar expediciones a partir de entonces, dedicándose en cambio a formar a alpinistas jóvenes en un aspecto que consideraba, finalmente, más importante que la técnica de ascenso: la honestidad brutal que exige reconocer, en el momento mismo de decidir, el verdadero peso de cada cuerda que se sostiene o se suelta.",
    ],
    questions: [
      {
        question: "What had Ariel never told anyone publicly, not even his wife, for over two decades?",
        options: ["That he had actually reached the summit alone", "That Herminio was conscious and asked him to wait, and Ariel calculated the risk and chose not to help", "That the expedition had never actually happened", "That he had stolen equipment from Herminio"],
        correctIndex: 1,
        explanation:
          "He hid that Herminio \"le había gritado que esperara\" and that Ariel made a cold, calculated decision not to risk securing an additional rope.",
      },
      {
        question: "How had Ariel previously explained his actions to himself and others?",
        options: ["As a deliberate, calculated choice he was proud of", "As an understandable emotional collapse under extreme conditions, not a conscious decision", "As Herminio's own fault entirely", "He had never explained it at all"],
        correctIndex: 1,
        explanation:
          "He had framed it as \"un colapso comprensible bajo condiciones extremas,\" not a conscious decision.",
      },
      {
        question: "How did Leonor, Herminio's widow, react to Ariel's confession?",
        options: ["She erupted in fury and demanded legal action", "She said she had already suspected something more complicated but preferred not to dig deeper", "She forgave him instantly and thanked him", "She refused to see him at all"],
        correctIndex: 1,
        explanation:
          "She said she \"ya sospechaba, desde el principio, que la versión oficial ocultaba algo más complicado, pero que había preferido no indagar.\"",
      },
      {
        question: "What did Ariel ultimately do instead of publishing the original commemorative article?",
        options: ["He refused to write anything at all", "He published a shorter, honest version admitting the decision was conscious and calculated", "He sued the magazine", "He blamed the climbing club publicly"],
        correctIndex: 1,
        explanation:
          "He gave the editor \"una versión mucho más breve y honesta, en la que reconocía... que su decisión aquella tarde había sido consciente y calculada.\"",
      },
    ],
  },
  {
    slug: "twin-sisters-different-paths",
    level: "C1/C2",
    title: "Dos orillas del mismo río",
    subtitle:
      "Twin sisters who chose radically different life paths reunite after a decade apart, forced to reckon with old choices.",
    paragraphs: [
      "Delia y Susana Fontecilla nacieron con once minutos de diferencia y pasaron los primeros veintitrés años de vida compartiendo prácticamente todo, hasta que una discusión sobre el futuro que ninguna de las dos recordaba con exactitud, ocurrida durante una cena familiar tensa por otros motivos, terminó por separar sus caminos de manera casi definitiva: Delia se marchó a estudiar teología y terminó ingresando a una comunidad religiosa contemplativa en las montañas, mientras Susana se instaló en la capital para dedicarse, con éxito creciente, a las finanzas corporativas.",
      "Durante la década siguiente se habían visto apenas en tres ocasiones, todas ellas funerales familiares donde el protocolo social imponía cierta cercanía formal que ninguna de las dos sabía cómo llenar de contenido genuino, conscientes de que la distancia entre sus vidas ya no era simplemente geográfica sino filosófica, casi ontológica, como si hubieran elegido habitar universos regidos por lógicas incompatibles.",
      "El motivo de este nuevo reencuentro era la enfermedad terminal de su madre, quien había pedido explícitamente, en uno de sus últimos momentos de lucidez plena, que ambas hijas estuvieran presentes juntas durante sus últimas semanas, una petición que ni Delia ni Susana se sintieron con autoridad moral para rechazar, aunque ambas albergaban dudas privadas sobre si podrían sostener, día tras día, la convivencia forzada que aquello implicaba.",
      "Susana llegó primero a la casa familiar, con su teléfono sonando constantemente por asuntos laborales que se negaba a delegar del todo, y Delia llegó dos días después, con el hábito sencillo de su orden y una calma que a Susana, desde el primer instante, le pareció más una actuación estudiada que un estado genuino del alma, una sospecha que llevaba arrastrando, sin poder verificarla del todo, desde que su hermana había hecho los votos.",
      "Las primeras jornadas de convivencia transcurrieron con una cordialidad tensa, ambas hermanas turnándose para cuidar a la madre, evitando cuidadosamente cualquier tema que pudiera reabrir la vieja discusión sin resolver, hasta que una noche, agotadas ambas por la vigilia continua, Susana no pudo contener un comentario que llevaba años reprimiendo: que la decisión de Delia de encerrarse en un convento le parecía, en el fondo, una forma elegante de huir de las responsabilidades y complejidades de la vida real.",
      "Delia, contra lo que Susana esperaba de su hermana convertida en monja, no respondió con la mansedumbre resignada que Susana asociaba prejuiciosamente con la vida contemplativa, sino con una franqueza cortante que la sorprendió: le dijo que la vida que Susana había elegido, dedicada casi exclusivamente a acumular éxito profesional y patrimonio material, le parecía a ella una huida igualmente elegante, solo que hacia una dirección socialmente más prestigiosa y por lo tanto menos cuestionada.",
      "Aquel intercambio, lejos de profundizar la ruptura entre ambas, abrió paradójicamente una conversación más honesta de la que habían sostenido en años: ambas admitieron, por primera vez en voz alta, que sus caminos radicalmente opuestos respondían menos a convicciones filosóficas profundamente meditadas que al deseo adolescente de diferenciarse una de la otra, de dejar de ser vistas como dos mitades intercambiables de una misma persona, gemelas idénticas condenadas a una comparación constante desde la cuna.",
      "Su madre, en uno de sus últimos momentos de lucidez, alcanzó a escuchar fragmentos de aquella conversación desde la habitación contigua, y les pidió a ambas, con la voz debilitada pero todavía firme, que se sentaran junto a su cama, donde les confesó algo que ninguna de las dos sabía: que ella misma había alimentado, sin proponérselo del todo conscientemente, aquella rivalidad temprana entre las gemelas, comparándolas constantemente durante la infancia en un intento equivocado de estimular la excelencia individual de cada una.",
      "Aquella confesión materna no disolvió de un plumazo una década de distanciamiento emocional, pero les ofreció a ambas hermanas un marco distinto desde el cual reinterpretar su propia historia compartida: no como la simple consecuencia de una elección filosófica irreconciliable, sino como el resultado, en parte, de dinámicas familiares que ninguna de las dos había elegido conscientemente pero que ambas habían heredado y reproducido a su manera.",
      "Durante las últimas semanas de vida de la madre, Delia y Susana establecieron una rutina de convivencia que, sin borrar del todo las diferencias reales entre sus formas de entender la existencia, permitió una cercanía que ninguna de las dos recordaba haber sentido desde la adolescencia: Susana empezó a acompañar a Delia en sus rezos vespertinos, no por conversión repentina sino por simple compañía, y Delia, a su vez, se interesó genuinamente por los proyectos financieros que Susana lideraba, haciendo preguntas que revelaban una curiosidad desprovista ya de juicio moral automático.",
      "Tras el funeral de la madre, ambas hermanas acordaron, sin solemnidad excesiva, mantener un contacto regular que no dependiera ya de crisis familiares o funerales sucesivos, conscientes de que sus vidas seguirían discurriendo por orillas distintas del mismo río familiar, pero decididas, esta vez, a no dejar que la distancia entre esas orillas volviera a ensancharse hasta la incomunicación casi total que habían sostenido durante la última y dolorosa década.",
    ],
    questions: [
      {
        question: "What caused Delia and Susana's paths to diverge originally?",
        options: ["A financial dispute over inheritance", "An argument during a family dinner whose exact cause neither remembered clearly", "Their mother forced them to separate", "A disagreement about who would care for their father"],
        correctIndex: 1,
        explanation:
          "It stemmed from \"una discusión sobre el futuro que ninguna de las dos recordaba con exactitud.\"",
      },
      {
        question: "What accusation did Susana make against Delia during their argument?",
        options: ["That Delia had stolen money from the family", "That entering the convent was an elegant way of fleeing life's responsibilities", "That Delia never loved their mother", "That Delia was jealous of Susana's success"],
        correctIndex: 1,
        explanation:
          "Susana said Delia's choice \"le parecía... una forma elegante de huir de las responsabilidades y complejidades de la vida real.\"",
      },
      {
        question: "What did the mother confess to her daughters near the end of her life?",
        options: ["That she had a secret second family", "That she had unintentionally fueled their early rivalry by constantly comparing them as children", "That she never wanted twins", "That she preferred Susana over Delia"],
        correctIndex: 1,
        explanation:
          "She admitted she had \"alimentado... aquella rivalidad temprana entre las gemelas, comparándolas constantemente durante la infancia.\"",
      },
      {
        question: "How did the sisters' relationship change during their mother's final weeks?",
        options: ["It grew more distant and hostile", "They found unexpected closeness — Susana joined Delia's prayers, and Delia took genuine interest in Susana's work", "They stopped speaking entirely after the argument", "Susana decided to join the convent too"],
        correctIndex: 1,
        explanation:
          "Susana \"empezó a acompañar a Delia en sus rezos vespertinos\" and Delia \"se interesó genuinamente por los proyectos financieros que Susana lideraba.\"",
      },
    ],
  },
  {
    slug: "artisan-craft-replaced-machines",
    level: "C1/C2",
    title: "Las manos que tejían el silencio",
    subtitle:
      "A traditional weaver watches machines threaten to replace her craft and must decide what, if anything, is worth preserving.",
    paragraphs: [
      "Eusebia Callisaya llevaba tejiendo mantas de lana de oveja en su telar de palos desde los ocho años, cuando su abuela le enseñó los nudos y los patrones que databan, según la tradición oral de la comunidad, de generaciones anteriores a la llegada de los españoles, y a sus sesenta y siete años era una de las últimas cuatro mujeres del pueblo que todavía dominaban la técnica completa, desde el hilado de la lana cruda hasta el teñido con tintes vegetales extraídos de plantas locales.",
      "La cooperativa textil regional, gestionada por una organización que buscaba modernizar la producción artesanal de la zona para hacerla competitiva en mercados internacionales, había instalado meses atrás un taller con telares mecánicos importados, capaces de reproducir patrones tradicionales en una fracción del tiempo que exigía el trabajo manual, argumento que el gerente de la cooperativa, un hombre joven llamado Wilfredo Choquehuanca, presentaba como una oportunidad de supervivencia económica para una tradición que de otro modo, según él, corría el riesgo de desaparecer por simple falta de rentabilidad.",
      "Eusebia había asistido, con escepticismo silencioso, a la demostración inicial de los telares mecánicos, observando cómo las máquinas producían en dos horas lo que a ella le tomaba, trabajando con paciencia durante semanas, tejer una sola manta completa, y sintió una desazón que no supo articular del todo ante el propio Wilfredo, quien parecía genuinamente convencido de estar salvando, y no destruyendo, aquello que ella consideraba el corazón mismo de su oficio.",
      "Su hija, Rosalinda, que trabajaba en la ciudad como contadora y visitaba el pueblo solo ocasionalmente, le insistía en que aceptara trabajar para la cooperativa mecanizada, argumentando con una lógica pragmática que a Eusebia le costaba refutar del todo: el trabajo manual ya no generaba ingresos suficientes para sostener su vejez, mientras que un puesto de supervisión en el nuevo taller mecánico, aunque implicara renunciar al telar tradicional, le garantizaría un salario estable y una pensión digna.",
      "Eusebia pasó semanas debatiéndose internamente, consciente de que su resistencia podía interpretarse, incluso por ella misma en sus momentos de mayor honestidad, como un apego sentimental poco práctico frente a una realidad económica innegable: las nuevas generaciones del pueblo mostraban cada vez menos interés en aprender la técnica manual, agotadora y mal remunerada en comparación con otras oportunidades laborales disponibles ahora gracias a la conectividad y el transporte mejorados de la región.",
      "Sin embargo, examinando de cerca una de las mantas producidas por los telares mecánicos, Eusebia notó algo que confirmó una sospecha que llevaba semanas incubando: las máquinas reproducían los patrones geométricos tradicionales con una precisión impecable, pero no lograban replicar las pequeñas irregularidades intencionales que las tejedoras experimentadas introducían deliberadamente en cada pieza, imperfecciones rituales que, según la tradición de la comunidad, servían para que ningún objeto humano alcanzara una perfección que solo correspondía a lo divino.",
      "Le explicó aquello a Wilfredo con una paciencia que no sabía si él sabría apreciar del todo, mostrándole cómo cada una de sus propias mantas contenía, en algún punto específico del patrón, un hilo deliberadamente fuera de lugar, una discontinuidad diminuta que ella y las demás tejedoras de su generación introducían conscientemente como parte esencial del significado cultural de la pieza, no como un defecto sino como una firma espiritual imposible de programar en una máquina.",
      "Wilfredo, para sorpresa de Eusebia, no descartó aquella observación como simple nostalgia improductiva, sino que la tomó con seriedad genuina, proponiéndole un modelo híbrido que la cooperativa no había considerado hasta entonces: los telares mecánicos producirían las mantas de uso cotidiano y comercial masivo, mientras que Eusebia y las otras tres tejedoras tradicionales se dedicarían exclusivamente a producir, a un precio significativamente mayor, piezas ceremoniales certificadas como completamente artesanales, incluyendo las imperfecciones rituales imposibles de mecanizar.",
      "Eusebia aceptó aquella propuesta con una satisfacción cauta, consciente de que no representaba una victoria completa para la tradición tal como ella la había conocido —el volumen de producción manual disminuiría inevitablemente, y las nuevas generaciones seguirían mostrando poco interés en aprender la técnica completa—, pero al menos garantizaba que el conocimiento acumulado durante generaciones no desapareciera del todo, reducido a un nicho pequeño pero genuinamente valorado.",
      "Se dedicó entonces, con una energía renovada que sorprendió a su propia hija, a documentar meticulosamente cada patrón y cada nudo que conocía, grabando videos con la ayuda de un nieto adolescente que manejaba mejor que ella la tecnología necesaria, no para que las máquinas los reprodujeran de manera idéntica, sino para que alguna futura generación, si algún día decidía recuperar el interés perdido, encontrara el conocimiento preservado con el detalle suficiente para no tener que reinventarlo desde cero.",
      "Rosalinda, viendo el entusiasmo renovado de su madre, decidió finalmente aprender ella misma los rudimentos básicos del telar tradicional durante sus visitas ocasionales al pueblo, no con la intención de dedicarse profesionalmente al oficio, sino simplemente para asegurarse de que, cuando su madre ya no pudiera tejer, quedara al menos una persona más en la familia capaz de reconocer, con las manos y no solo con la vista, la diferencia exacta entre un patrón perfecto y uno verdaderamente vivo.",
    ],
    questions: [
      {
        question: "What made Eusebia one of the last artisans of her kind in the village?",
        options: ["She was the only one who owned a loom", "She was one of the last four women who still mastered the complete traditional weaving technique", "She was the village's only teacher", "She had won a national award"],
        correctIndex: 1,
        explanation:
          "She was \"una de las últimas cuatro mujeres del pueblo que todavía dominaban la técnica completa.\"",
      },
      {
        question: "What key difference did Eusebia notice between machine-made and hand-made blankets?",
        options: ["The machines used better quality wool", "The machines couldn't replicate the deliberate small irregularities woven in as a spiritual signature", "The machine-made blankets were more colorful", "The machines produced blankets that fell apart quickly"],
        correctIndex: 1,
        explanation:
          "Machines couldn't replicate \"las pequeñas irregularidades intencionales... imperfecciones rituales... una firma espiritual imposible de programar en una máquina.\"",
      },
      {
        question: "What hybrid model did Wilfredo ultimately propose?",
        options: ["Shutting down the mechanized workshop entirely", "Machines would make everyday commercial blankets while Eusebia's group made certified handmade ceremonial pieces at higher prices", "Eusebia would train to operate the machines instead of weaving by hand", "Selling the traditional looms to a museum"],
        correctIndex: 1,
        explanation:
          "Machines would produce daily-use blankets while the traditional weavers made \"piezas ceremoniales certificadas como completamente artesanales.\"",
      },
      {
        question: "What did Eusebia do to preserve her knowledge for the future?",
        options: ["She refused to share her techniques with anyone", "She documented her patterns and knots on video with her grandson's help", "She wrote a book that was never published", "She taught only her daughter and no one else"],
        correctIndex: 1,
        explanation:
          "She began \"documentar meticulosamente cada patrón y cada nudo... grabando videos con la ayuda de un nieto adolescente.\"",
      },
    ],
  },
  {
    slug: "war-correspondent-return-civilian-life",
    level: "C1/C2",
    title: "El ruido de las cosas quietas",
    subtitle:
      "A war correspondent's psychologically difficult return to ordinary civilian life after years covering distant conflicts.",
    paragraphs: [
      "Cuando Marcelo Undurraga regresó definitivamente a Santiago después de catorce años cubriendo conflictos armados en tres continentes distintos para una agencia internacional de noticias, descubrió que la tarea más difícil de su nueva vida no era encontrar trabajo estable ni readaptarse económicamente, sino algo mucho más elemental y, a la vez, mucho más difícil de explicarle a quienes no habían compartido su experiencia: aprender de nuevo a habitar la quietud ordinaria de una vida sin urgencia constante.",
      "El primer síntoma evidente apareció durante una cena familiar de bienvenida, cuando el sonido de unos fuegos artificiales lejanos, lanzados con motivo de alguna fiesta patronal del barrio, lo hizo agacharse instintivamente bajo la mesa, un reflejo que sus sobrinos pequeños encontraron divertido y que su hermana, alarmada, intentó disimular ante los demás comensales con una risa nerviosa que no engañó a nadie del todo.",
      "Su esposa, Carolina, quien lo había esperado con paciencia durante los períodos más prolongados de sus coberturas en zonas de conflicto, notó con preocupación creciente que Marcelo, ya instalado físicamente en la rutina hogareña, permanecía sin embargo emocionalmente ausente durante largos períodos, como si su mente continuara procesando escenas que su cuerpo ya no presenciaba directamente pero que su memoria se negaba a soltar del todo.",
      "Un terapeuta especializado en trauma ocupacional, al que acudió inicialmente por insistencia de Carolina más que por convicción propia, le explicó que el trastorno de estrés postraumático no se manifestaba únicamente en pesadillas explícitas o en recuerdos intrusivos de escenas violentas, sino también, y de manera más sutil, en una incapacidad progresiva para tolerar la quietud, para permanecer presente en momentos donde nada urgente demandaba su atención inmediata.",
      "Marcelo descubrió, en efecto, que encontraba mayor comodidad conversando sobre las atrocidades presenciadas durante sus años de corresponsalía —siempre con el distanciamiento profesional del periodista que reporta hechos, jamás con la vulnerabilidad emocional propia— que sosteniendo una conversación trivial sobre el menú semanal o los deberes escolares de sus sobrinos, temas que le resultaban, paradójicamente, mucho más difíciles de habitar con genuina presencia emocional.",
      "Su antiguo editor le ofreció, meses después de su regreso, un puesto estable en la redacción central, cubriendo temas nacionales de política doméstica, una oferta que representaba objetivamente una mejora considerable en términos de estabilidad y seguridad personal, pero que Marcelo rechazó inicialmente con una excusa vaga sobre no sentirse todavía preparado, sin poder articular del todo la verdadera razón: temía profundamente que la vida ordinaria, sin la adrenalina constante de las zonas de conflicto, le resultara insoportablemente vacía de sentido.",
      "Carolina, agotada de presenciar aquella lucha silenciosa sin saber exactamente cómo ayudar, le propuso un ejercicio que había aprendido durante sus propias sesiones de terapia de pareja: dedicar quince minutos diarios, sin teléfono ni distracciones, simplemente a describir en voz alta lo que veía y sentía en el momento presente, sin ninguna referencia a experiencias pasadas ni preocupaciones futuras, un ejercicio que a Marcelo le pareció al principio absurdamente simple y que, sin embargo, le resultó mucho más difícil de sostener de lo que había anticipado.",
      "Durante las primeras semanas de aquel ejercicio, Marcelo descubrió que apenas lograba mantener la atención en el presente durante más de un minuto antes de que su mente derivara, casi automáticamente, hacia recuerdos de coberturas pasadas o hacia preocupaciones abstractas sobre su propia utilidad futura, un patrón que el terapeuta le confirmó era característico de quienes habían pasado años operando en un estado de hipervigilancia constante que el cerebro no sabía todavía cómo desactivar.",
      "Aceptó finalmente, tras meses de indecisión, el puesto ofrecido por su antiguo editor, no porque hubiera resuelto del todo su ambivalencia interna, sino porque comprendió que la resolución completa quizás no fuera un requisito indispensable para intentarlo, y que la única manera de descubrir si la vida ordinaria podía todavía ofrecerle algún sentido genuino era habitándola, con toda su incomodidad inicial, en lugar de seguir postergando indefinidamente la decisión.",
      "Los primeros meses en la redacción nacional resultaron, en efecto, tan difíciles como había temido: cubrir disputas presupuestarias municipales le parecía trivial comparado con la urgencia moral de reportar sobre desplazamientos forzados de población civil, y más de una vez consideró seriamente renunciar y buscar otra asignación internacional que le devolviera aquella sensación de propósito que tanto extrañaba.",
      "Sin embargo, hacia el sexto mes, cubriendo una historia menor sobre una escuela pública en riesgo de cierre por falta de fondos, Marcelo se sorprendió a sí mismo genuinamente absorto en los detalles concretos de la vida de los niños afectados, sus rutinas cotidianas amenazadas por una decisión administrativa distante, y comprendió, con un alivio tan discreto que casi no supo reconocerlo al principio, que la urgencia moral no dependía necesariamente de la magnitud espectacular del conflicto, sino de la calidad de la atención genuina que uno estuviera dispuesto a prestarle a cualquier vida humana concreta, por ordinaria que pareciera desde fuera.",
    ],
    questions: [
      {
        question: "What instinctive reflex did Marcelo have during the family dinner?",
        options: ["He started crying uncontrollably", "He ducked under the table at the sound of distant fireworks", "He left the room immediately", "He fainted"],
        correctIndex: 1,
        explanation:
          "The fireworks sound \"lo hizo agacharse instintivamente bajo la mesa,\" a reflex his nephews found funny.",
      },
      {
        question: "What did the trauma therapist explain about PTSD's manifestation in Marcelo's case?",
        options: ["It only appears as nightmares", "It can appear subtly as an inability to tolerate stillness and be present in calm moments", "It has no effect on daily behavior", "It only affects sleep patterns"],
        correctIndex: 1,
        explanation:
          "The therapist explained it manifests as \"una incapacidad progresiva para tolerar la quietud, para permanecer presente.\"",
      },
      {
        question: "What exercise did Carolina suggest to help Marcelo?",
        options: ["Going to the gym every day", "Spending fifteen minutes daily describing aloud what he saw and felt in the present moment, without phone or distractions", "Writing a memoir about his experiences", "Taking a long vacation abroad"],
        correctIndex: 1,
        explanation:
          "She proposed \"dedicar quince minutos diarios, sin teléfono ni distracciones, simplemente a describir en voz alta lo que veía y sentía en el momento presente.\"",
      },
      {
        question: "What realization did Marcelo reach while covering the story about a public school at risk of closing?",
        options: ["That local news was worthless compared to international conflict reporting", "That moral urgency doesn't depend on the spectacular scale of a conflict but on the quality of attention given to any concrete human life", "That he should quit journalism entirely", "That he needed to return to war reporting immediately"],
        correctIndex: 1,
        explanation:
          "He understood \"que la urgencia moral no dependía necesariamente de la magnitud espectacular del conflicto, sino de la calidad de la atención genuina.\"",
      },
    ],
  },
  {
    slug: "linguist-extinct-language",
    level: "C1/C2",
    title: "Las últimas palabras del ilwen",
    subtitle:
      "A linguist races to document a nearly extinct language before its last fluent speaker passes away.",
    paragraphs: [
      "La lingüista Adelina Roquer llevaba seis años documentando el ilwen, una lengua indígena hablada originalmente por una comunidad de la Patagonia austral, cuando descubrió que doña Aurora Painemal, la última hablante completamente fluida, había sido diagnosticada de un deterioro cognitivo que amenazaba con borrar, en cuestión de meses, décadas de memoria lingüística que ningún otro ser humano vivo poseía con la misma profundidad.",
      "El ilwen, a diferencia de otras lenguas indígenas de la región que todavía contaban con comunidades numerosas de hablantes, había quedado reducido, tras generaciones de políticas asimilacionistas y migración forzada, a un puñado de hablantes pasivos que entendían fragmentos dispersos pero ya no podían producir oraciones completas, y a la propia Aurora, de noventa y un años, quien conservaba en su memoria un vocabulario y una estructura gramatical que Adelina llevaba años intentando registrar con la meticulosidad de quien sabe que documenta algo irrepetible.",
      "Adelina había pasado incontables tardes en la casa de Aurora, grabando horas de conversación espontánea, listas de vocabulario, cantos tradicionales y relatos orales que la anciana recordaba de su propia infancia, transcribiendo fonéticamente cada sonido con un sistema de notación que ella misma había tenido que adaptar, porque el ilwen poseía fonemas que el alfabeto fonético internacional estándar no capturaba con precisión suficiente.",
      "Con el diagnóstico reciente, el ritmo de trabajo que hasta entonces había sido pausado y metódico se transformó de golpe en una carrera contrarreloj angustiante: Adelina consultó con el neurólogo tratante para entender cuánto tiempo de lucidez cognitiva le quedaba a Aurora, siendo realistas, y aunque el médico se negó a ofrecer un plazo preciso, insinuó que convenía aprovechar cada sesión de trabajo como si pudiera ser, potencialmente, la última.",
      "La familia de Aurora, particularmente su nieto Bautista, quien había crecido sin aprender el ilwen porque sus propios padres, avergonzados por el estigma histórico asociado a la lengua indígena, habían optado por no transmitirla, observaba el trabajo de Adelina con sentimientos encontrados: gratitud genuina por la preservación de un patrimonio familiar que de otro modo desaparecería sin registro alguno, pero también una culpa incómoda por la generación de silencio que había interrumpido la transmisión natural de la lengua dentro de la propia familia.",
      "Adelina, consciente de aquella tensión, invitó a Bautista a participar directamente en las sesiones de grabación, no simplemente como espectador pasivo sino aprendiendo junto a su abuela los rudimentos básicos del ilwen, una decisión metodológica poco convencional para un proyecto de documentación puramente académica, pero que ella justificó ante el comité de investigación universitario argumentando que una lengua documentada sin hablantes vivos que la mantuvieran activa corría el riesgo de convertirse en un artefacto de museo, técnicamente preservado pero espiritualmente extinto.",
      "Aurora, al principio escéptica sobre la capacidad de su nieto adulto para aprender lo que ella consideraba una lengua reservada a quienes la habían mamado desde la cuna, se sorprendió gradualmente ante el esfuerzo genuino de Bautista, quien pasaba horas repitiendo fonemas difíciles hasta lograr una pronunciación aceptable, motivado por una urgencia propia que combinaba el amor filial con una conciencia creciente de la responsabilidad histórica que estaba asumiendo.",
      "Durante una de las últimas sesiones de lucidez plena de Aurora, antes de que su deterioro cognitivo se acelerara notablemente, la anciana le enseñó a Bautista una canción de cuna en ilwen que ella misma había cantado hacía décadas a sus propios hijos, una melodía que la madre de Bautista, presente en la habitación, escuchó con lágrimas silenciosas al reconocer fragmentos vagos de una música que recordaba de su propia infancia sin haber comprendido nunca del todo su significado.",
      "Adelina documentó aquel momento con un cuidado especial, consciente de que estaba presenciando algo más valioso que cualquier grabación técnica aislada: la transmisión viva, aunque tardía y parcial, de una lengua que hasta entonces parecía condenada a sobrevivir únicamente como archivo académico sin conexión emocional real con las generaciones futuras de la familia.",
      "El deterioro cognitivo de Aurora avanzó, en efecto, con una rapidez que confirmó los peores temores del neurólogo, y hacia el final del proceso la anciana ya solo lograba recordar fragmentos aislados del ilwen, mezclados de manera incoherente con el español que había aprendido en la escuela rural de su infancia, una regresión lingüística que Adelina documentó también, con la misma rigurosidad científica, como parte del registro completo del proceso.",
      "Tras el fallecimiento de Aurora, Adelina completó un diccionario y una gramática descriptiva del ilwen que la universidad publicó como recurso académico permanente, pero el logro que ella consideraba más significativo no figuraba en ninguna publicación formal: Bautista, ya con un dominio básico pero genuino de la lengua, había empezado a enseñarle las primeras palabras a su propia hija pequeña, asegurando que el ilwen, aunque reducido a un puñado de hablantes nuevos, no se extinguiera del todo como lengua viva, sino que sobreviviera, precaria pero real, un peldaño más allá de las páginas de cualquier diccionario académico.",
    ],
    questions: [
      {
        question: "Why did Adelina's work suddenly become urgent?",
        options: ["Aurora decided to move away", "Aurora was diagnosed with cognitive deterioration that threatened to erase her linguistic memory within months", "The university cut funding for the project", "A rival researcher tried to publish first"],
        correctIndex: 1,
        explanation:
          "Aurora \"había sido diagnosticada de un deterioro cognitivo que amenazaba con borrar, en cuestión de meses,\" her linguistic memory.",
      },
      {
        question: "Why had Bautista never learned Ilwen from his parents?",
        options: ["The language was legally banned", "His parents, ashamed of the historical stigma attached to the indigenous language, chose not to pass it on", "He refused to learn it as a child", "His parents had died before teaching him"],
        correctIndex: 1,
        explanation:
          "His parents \"avergonzados por el estigma histórico asociado a la lengua indígena, habían optado por no transmitirla.\"",
      },
      {
        question: "Why did Adelina invite Bautista to participate actively in the recording sessions?",
        options: ["Because the university required a family member present", "Because a documented language without living speakers risked becoming a spiritually extinct museum artifact", "Because Aurora refused to work without him", "Because he was paying for the research"],
        correctIndex: 1,
        explanation:
          "She argued that otherwise the language \"corría el riesgo de convertirse en un artefacto de museo, técnicamente preservado pero espiritualmente extinto.\"",
      },
      {
        question: "What did Adelina consider her most significant achievement, beyond the academic dictionary?",
        options: ["Winning an international linguistics prize", "Bautista beginning to teach the first words of Ilwen to his own young daughter", "Getting the language added to school curricula", "Publishing a bestselling book"],
        correctIndex: 1,
        explanation:
          "Bautista \"había empezado a enseñarle las primeras palabras a su propia hija pequeña,\" keeping the language alive beyond the dictionary.",
      },
    ],
  },
  {
    slug: "architect-ethical-cost-landmark",
    level: "C1/C2",
    title: "Los cimientos que nadie ve",
    subtitle:
      "An architect confronts the human cost buried beneath the construction of the landmark building that made his career.",
    paragraphs: [
      "Treinta años después de la inauguración de la Torre Meridional, el edificio que había definido su carrera y que las revistas especializadas seguían citando como un hito de la arquitectura contemporánea del país, Ignacio Bethencourt recibió la visita inesperada de una periodista de investigación, Yolanda Mercado, que preparaba un reportaje sobre las condiciones laborales durante la construcción de grandes obras públicas de aquella década.",
      "Yolanda le mostró documentos que Ignacio, para su propia vergüenza retrospectiva, reconoció haber visto de pasada en su momento sin detenerse demasiado a examinarlos: informes internos de la constructora contratada que documentaban jornadas laborales de dieciséis horas, medidas de seguridad deficientes, y al menos tres muertes de obreros durante la construcción que la empresa había gestionado mediante acuerdos económicos privados con las familias, evitando así cualquier investigación pública que pudiera retrasar la inauguración programada.",
      "Ignacio recordaba, en efecto, haber escuchado rumores vagos sobre condiciones laborales precarias durante las visitas periódicas que hacía a la obra en construcción, pero en su momento se había convencido a sí mismo, con la facilidad propia de quien no quiere complicar un proyecto que representaba la oportunidad profesional de su vida, de que aquellos rumores correspondían a exageraciones sindicales o a incidentes aislados sin relación directa con la responsabilidad última del diseño arquitectónico que él supervisaba.",
      "La investigación de Yolanda revelaba, sin embargo, que los plazos de construcción extremadamente ajustados, impuestos por el gobierno de la época ansioso de inaugurar la torre antes de una fecha electoral simbólica, habían generado presiones directas sobre la constructora para acelerar el ritmo de trabajo mediante turnos extendidos y recortes sistemáticos en las medidas de seguridad estándar, decisiones que Ignacio, como arquitecto principal del proyecto, había avalado tácitamente al no cuestionar públicamente el cronograma que la propia constructora le presentaba como viable.",
      "Durante los días posteriores a la entrevista con Yolanda, Ignacio revisó sus propios archivos personales de aquella época, encontrando correspondencia con el ingeniero jefe de obra en la que este le advertía, en términos técnicos cautelosos pero inequívocos, que el cronograma exigido representaba riesgos considerables para la seguridad de los trabajadores, una advertencia que Ignacio, según pudo comprobar con una incomodidad creciente, había respondido entonces con una nota breve pidiendo simplemente que se hicieran los ajustes necesarios para cumplir con la fecha de inauguración prevista.",
      "Aquel hallazgo lo confrontó con una versión de sí mismo que prefería no reconocer: no había sido un arquitecto ajeno e inocente ante las decisiones de la constructora, sino un participante activo, aunque indirecto, en la cadena de presiones que había priorizado el cumplimiento de un plazo político sobre la seguridad concreta de los obreros que materializaban, con su propio trabajo físico, el diseño que él firmaba con orgullo profesional.",
      "Consultó con su esposa, Beatriz, arquitecta también aunque retirada ya de la práctica profesional activa, sobre qué debía hacer con aquella información, y ella le sugirió, con la franqueza que solo permite una confianza matrimonial de varias décadas, que la pregunta relevante no era si debía sentirse culpable —eso, según Beatriz, era inevitable e incluso necesario— sino qué estaba dispuesto a hacer concretamente ahora, treinta años después, más allá de la culpa privada que no beneficiaba a nadie fuera de su propia conciencia.",
      "Ignacio decidió entonces colaborar activamente con la investigación de Yolanda, entregándole voluntariamente la correspondencia encontrada en sus archivos personales, incluyendo la nota que documentaba su propia responsabilidad indirecta en la aceleración del cronograma, un gesto que, según le advirtió su abogado, podía exponerlo a consecuencias legales o reputacionales considerables, dado que la torre seguía siendo, hasta el día de hoy, la obra más celebrada de toda su trayectoria profesional.",
      "El reportaje de Yolanda, publicado meses después, generó un debate público considerable sobre las condiciones laborales en la construcción de obras emblemáticas de aquella década, y aunque Ignacio no evitó cierto desgaste reputacional inevitable —algunas instituciones que planeaban homenajearlo por su trayectoria pospusieron indefinidamente aquellos reconocimientos—, encontró en el proceso una forma de reparación parcial que la culpa silenciosa jamás le hubiera ofrecido.",
      "Contactó, con la ayuda de Yolanda, a los familiares sobrevivientes de dos de los obreros fallecidos durante la construcción, ofreciéndoles testimonio público de reconocimiento sobre las circunstancias reales de aquellas muertes, un gesto que uno de los hijos, ya adulto, recibió con una gratitud cautelosa mezclada con un resentimiento comprensible por los treinta años de silencio institucional que habían precedido a aquel reconocimiento tardío.",
      "Ignacio no volvió a diseñar ningún proyecto de la envergadura de la Torre Meridional, dedicando en cambio sus últimos años de práctica profesional activa a colaborar con organizaciones sindicales de la construcción en el desarrollo de protocolos de seguridad laboral más rigurosos para obras públicas de gran escala, consciente de que ningún protocolo futuro podría reparar del todo el silencio cómplice de su juventud profesional, pero convencido también de que la reparación parcial, tardía e imperfecta, seguía siendo preferible a la comodidad indefinida del silencio.",
    ],
    questions: [
      {
        question: "What did journalist Yolanda Mercado's documents reveal about the Torre Meridional's construction?",
        options: ["The building used substandard materials", "Workers endured sixteen-hour shifts, deficient safety measures, and at least three deaths settled privately", "The construction company went bankrupt", "The building violated zoning laws"],
        correctIndex: 1,
        explanation:
          "The documents showed \"jornadas laborales de dieciséis horas, medidas de seguridad deficientes, y al menos tres muertes de obreros... que la empresa había gestionado mediante acuerdos económicos privados.\"",
      },
      {
        question: "What did Ignacio find in his own personal archives that troubled him?",
        options: ["Evidence that he had personally caused the accidents", "A warning from the chief engineer about safety risks, to which he had only asked for adjustments to meet the deadline", "Proof that the building was structurally unsound", "A confession from the construction company"],
        correctIndex: 1,
        explanation:
          "He found correspondence where the engineer warned of risks, and Ignacio had \"respondido... con una nota breve pidiendo simplemente que se hicieran los ajustes necesarios para cumplir con la fecha.\"",
      },
      {
        question: "What did Ignacio's wife Beatriz suggest was the relevant question for him now?",
        options: ["Whether he should sue the journalist", "Not whether he should feel guilty, but what he was concretely willing to do now, decades later", "Whether the building should be demolished", "Whether he should retire immediately"],
        correctIndex: 1,
        explanation:
          "She said the relevant question was \"qué estaba dispuesto a hacer concretamente ahora... más allá de la culpa privada.\"",
      },
      {
        question: "How did Ignacio spend his final years of professional practice?",
        options: ["Designing an even larger landmark building", "Collaborating with construction labor unions to develop more rigorous worker safety protocols", "Suing the original construction company", "Retiring completely from architecture with no further involvement"],
        correctIndex: 1,
        explanation:
          "He dedicated his final years \"a colaborar con organizaciones sindicales de la construcción en el desarrollo de protocolos de seguridad laboral más rigurosos.\"",
      },
    ],
  },
  {
    slug: "the-widows-edits",
    level: "C1/C2",
    title: "Las correcciones de la viuda",
    subtitle:
      "A translator preparing the complete works of a celebrated poet discovers that his widow secretly rewrote dozens of his poems after his death.",
    paragraphs: [
      "Cuando la editorial le encargó a Teresa Lozano la traducción al inglés de la obra completa de Anselmo Iturbe, el poeta vasco cuya muerte prematura, a los cuarenta y seis años, lo había convertido en una figura casi mítica de la literatura española de finales del siglo XX, ella aceptó con la mezcla de euforia y vértigo que produce la posibilidad de consagrar una década entera a un autor al que se venera desde la adolescencia.",
      "El proyecto incluía, por primera vez, el acceso a los manuscritos originales, custodiados durante casi treinta años por la viuda del poeta, Carmen Aldecoa, que había sido también su editora póstuma y la guardiana celosa de su legado. Carmen, ya octogenaria, había accedido a abrir el archivo familiar con la condición expresa de supervisar personalmente cualquier decisión sobre el texto.",
      "Durante los primeros meses, Teresa trabajó con las ediciones publicadas, cotejándolas con los manuscritos solo para resolver dudas puntuales de puntuación o de lectura. Fue un detalle aparentemente trivial lo que despertó su sospecha: en un poema muy conocido, la edición impresa decía \"la luz que nos sostiene\", mientras que el manuscrito, con la letra nerviosa e inconfundible de Iturbe, decía \"la luz que nos abandona\".",
      "Al principio lo atribuyó a una errata, pero la curiosidad profesional la llevó a revisar sistemáticamente cada poema publicado tras la muerte del autor. El resultado la dejó sin aliento: en cuarenta y tres de los ciento doce poemas póstumos, había diferencias significativas entre el manuscrito y la versión impresa, y todas apuntaban en la misma dirección. Donde Iturbe había escrito desesperanza, la edición ofrecía consuelo; donde había rabia, serenidad; donde había dudas sobre su matrimonio, devoción conyugal.",
      "Teresa comprendió que no se trataba de errores, sino de una reescritura deliberada y sostenida. Carmen había corregido, con una habilidad literaria considerable, la voz de su marido muerto, suavizando las aristas de una obra que, en su versión original, era mucho más sombría, más contradictoria y, a juicio de Teresa, infinitamente más poderosa. Los poemas que habían consagrado a Iturbe como el gran poeta de la esperanza eran, en buena medida, obra de su viuda.",
      "El dilema era de una complejidad que Teresa no había previsto. Por un lado, su deber como traductora y como filóloga era evidente: traducir lo que el autor había escrito, no lo que otros habían decidido que debería haber escrito. Por otro, sabía que revelar aquel descubrimiento supondría no solo desmontar la imagen pública de un poeta querido por millones de lectores, sino también exponer, en el último tramo de su vida, a una mujer que había dedicado tres décadas a construir aquel legado.",
      "Decidió, antes de tomar cualquier decisión, hablar con Carmen. La encontró en su piso de San Sebastián, rodeada de libros y fotografías del poeta. Teresa le mostró, con toda la delicadeza de que fue capaz, las copias de los manuscritos junto a las páginas impresas. Carmen las miró largo rato en silencio, sin sorpresa, como quien contempla una herida antigua que siempre supo que alguien acabaría descubriendo.",
      "Lo que Carmen le contó aquella tarde complicó aún más el asunto. Anselmo, le explicó, había escrito aquellos poemas durante los dos últimos años de su vida, atravesado por una depresión severa que lo llevó a varios intentos de suicidio, el último de los cuales, contra lo que siempre se había dicho públicamente, fue el que acabó con su vida. Carmen había reescrito los poemas, dijo, porque no soportaba la idea de que el mundo recordara a su marido por la desesperación que lo destruyó, y no por la luz que ella había conocido durante los veinte años anteriores.",
      "—Usted cree que traicioné su obra —le dijo Carmen, con una firmeza que no admitía condescendencia—. Yo creo que protegí al hombre. Los poemas que él escribió al final no eran él; eran la enfermedad hablando con su voz. Teresa no supo qué responder. Comprendía el argumento, incluso se conmovía ante él, pero no podía aceptar que alguien, aunque fuera por amor, decidiera qué parte de un escritor merecía sobrevivir.",
      "Durante semanas, Teresa consultó con colegas, con especialistas en ética editorial y con el director de la editorial. Las opiniones estaban profundamente divididas: algunos defendían que la verdad textual era innegociable; otros sostenían que la voluntad de los herederos y el contexto de la enfermedad justificaban, al menos, cierta prudencia. Nadie le ofreció una respuesta que la dejara en paz.",
      "Finalmente, Teresa propuso una solución que no satisfizo del todo a nadie, pero que le pareció la única honesta: una edición bilingüe que incluyera, en páginas enfrentadas, las dos versiones de cada poema alterado, precedida de un prólogo en el que se explicaría el origen de las diferencias sin juzgar las motivaciones de la viuda. Carmen tardó un mes en responder. Aceptó, con una condición: que el prólogo lo escribiera ella misma.",
      "La edición se publicó dos años después y provocó un intenso debate en el mundo literario. Algunos críticos acusaron a Carmen de manipulación imperdonable; otros consideraron su prólogo, de una honestidad desgarradora, uno de los textos más conmovedores escritos sobre el duelo y la enfermedad mental. Carmen murió pocos meses después de la publicación. Teresa conserva la carta con la que la anciana aceptó su propuesta, en la que, al final, había escrito una sola línea a mano: \"Quizás los lectores merecen conocer a los dos Anselmos. Yo tuve la suerte de amar a ambos\".",
    ],
    questions: [
      {
        question: "What detail first raised Teresa's suspicion?",
        options: ["A missing poem in the archive.", "A printed line reading \"la luz que nos sostiene\" where the manuscript said \"la luz que nos abandona\".", "A date that didn't match the poet's biography.", "Handwriting that wasn't Iturbe's."],
        correctIndex: 1,
        explanation:
          "\"La edición impresa decía 'la luz que nos sostiene', mientras que el manuscrito... decía 'la luz que nos abandona'.\"",
      },
      {
        question: "What pattern did the alterations follow?",
        options: ["They corrected spelling and grammar.", "They added new stanzas.", "They consistently replaced despair, anger and marital doubt with consolation, serenity and devotion.", "They removed references to the Basque Country."],
        correctIndex: 2,
        explanation:
          "\"Donde Iturbe había escrito desesperanza, la edición ofrecía consuelo; donde había rabia, serenidad; donde había dudas sobre su matrimonio, devoción conyugal.\"",
      },
      {
        question: "How did Carmen justify her rewriting?",
        options: ["She believed the late poems were the illness speaking in his voice, and she wanted to protect the man.", "She wanted to increase book sales.", "The publisher asked her to change them.", "She thought the poems were poorly written."],
        correctIndex: 0,
        explanation:
          "\"Los poemas que él escribió al final no eran él; eran la enfermedad hablando con su voz\" -- \"Yo creo que protegí al hombre.\"",
      },
      {
        question: "What solution did Teresa propose?",
        options: ["Publishing only the original manuscripts.", "Keeping the altered versions and saying nothing.", "Abandoning the translation.", "A bilingual edition showing both versions of each altered poem, with an explanatory prologue."],
        correctIndex: 3,
        explanation:
          "\"Una edición bilingüe que incluyera, en páginas enfrentadas, las dos versiones de cada poema alterado, precedida de un prólogo.\"",
      },
    ],
  },
  {
    slug: "the-second-reader",
    level: "C1/C2",
    title: "El segundo lector",
    subtitle:
      "A veteran radiologist in a hospital that has adopted AI diagnostics must decide whether to trust the machine or her own unease about a scan it has declared normal.",
    paragraphs: [
      "Cuando el hospital universitario donde trabajaba Ángeles Robledo implantó un sistema de inteligencia artificial para el análisis de mamografías, la dirección lo presentó como una revolución: el algoritmo, entrenado con millones de imágenes, detectaba tumores con una precisión estadísticamente superior a la de los radiólogos humanos y, sobre todo, lo hacía en segundos, lo que permitiría reducir listas de espera que en algunos casos superaban los cuatro meses.",
      "Ángeles, que llevaba veintiséis años leyendo mamografías, recibió la novedad con un escepticismo que sus colegas más jóvenes atribuyeron, con cierta condescendencia, a la resistencia generacional ante la tecnología. No era exactamente eso. Había leído los estudios y reconocía la eficacia del sistema; lo que le inquietaba era algo más difícil de formular: la manera en que la presencia de la máquina estaba transformando, casi imperceptiblemente, la atención de los propios radiólogos.",
      "El protocolo establecía que el algoritmo realizaba una primera lectura y un radiólogo humano actuaba como \"segundo lector\", revisando los casos. En la práctica, con cien o ciento cincuenta imágenes diarias por profesional, la revisión de los casos que la máquina declaraba normales se había vuelto cada vez más rápida, más superficial, casi ritual. Ángeles lo había notado en sí misma, y eso la perturbaba más que cualquier estadística.",
      "Una tarde de noviembre, al final de una jornada agotadora, se detuvo en la mamografía de una mujer de cuarenta y un años, Lucía Paredes, que el sistema había clasificado como normal, con un índice de confianza del noventa y siete por ciento. No había nada evidente: ninguna masa, ninguna microcalcificación sospechosa. Y, sin embargo, algo en la arquitectura del tejido, una leve distorsión en una zona que apenas ocupaba unos milímetros, le produjo una incomodidad que no sabía justificar.",
      "Ángeles sabía que aquella intuición podía no ser más que el producto del cansancio, o de ese sesgo que los psicólogos llaman aversión al algoritmo: la tendencia a desconfiar de la máquina precisamente cuando nos contradice. Solicitar pruebas adicionales tenía costes: angustia para la paciente, gasto para el sistema y, en un hospital que medía cada vez más la productividad de sus profesionales, una pequeña mancha en sus propios indicadores. Si se equivocaba, habría alarmado a una mujer sana sin motivo.",
      "Pasó varios minutos contemplando la imagen, ampliándola, comparándola con la mamografía anterior de la paciente, de dos años antes. La diferencia era tan sutil que dudó de si realmente existía o si la estaba proyectando. Consultó con un colega joven, Daniel, que miró la imagen durante unos segundos y se encogió de hombros: —El sistema tiene un noventa y siete por ciento de confianza. Yo no veo nada. ¿Tú qué ves exactamente?",
      "Ángeles no supo explicarlo con precisión, y esa incapacidad la hizo dudar aún más. Pensó en todos los casos en que su intuición había acertado a lo largo de su carrera, pero también, con honestidad incómoda, en los casos en que se había equivocado, en las biopsias innecesarias, en las mujeres a las que había hecho pasar semanas de miedo por una sombra que resultó no ser nada. La intuición clínica, lo sabía, era a la vez el mayor tesoro y la mayor trampa de su oficio.",
      "Finalmente, decidió solicitar una ecografía complementaria, justificándola en el informe con una frase deliberadamente vaga: \"Distorsión arquitectural sutil, correlación ecográfica recomendada\". Sabía que la dirección revisaba esos informes y que, en las reuniones mensuales, se comentaba el porcentaje de casos en que los radiólogos contradecían al algoritmo. El suyo ya era el más alto del servicio.",
      "La ecografía, realizada tres semanas después, reveló un carcinoma lobulillar de ocho milímetros, un tipo de tumor que, según la literatura médica, tiende precisamente a manifestarse como una distorsión del tejido y no como una masa definida, y que los algoritmos entrenados mayoritariamente con otros patrones detectan con menor eficacia. Detectado en esa fase, el pronóstico de Lucía era excelente. Seis meses más tarde, tal vez no lo habría sido.",
      "El caso tuvo consecuencias que Ángeles no esperaba. Lejos de convertirse en un argumento contra la inteligencia artificial, que ella nunca pretendió, sirvió para que el servicio revisara su protocolo: se decidió que los radiólogos dispondrían de un tiempo mínimo garantizado para la revisión de cada imagen, independientemente de la clasificación del algoritmo, y que los casos de discrepancia se analizarían conjuntamente para mejorar el entrenamiento del sistema.",
      "Meses después, Lucía Paredes pidió conocer a la radióloga que había leído su mamografía. Se encontraron en una cafetería cerca del hospital. Lucía le preguntó qué había visto aquel día que la máquina no vio. Ángeles tardó en responder. —Sinceramente, no lo sé —dijo al fin—. Quizás nada que pueda explicarse. Quizás solo que, por una vez, me detuve lo suficiente como para dudar.",
      "Ángeles sigue trabajando con el algoritmo, y reconoce que ha mejorado su propio trabajo en muchos aspectos. Pero en las sesiones de formación para los residentes, insiste siempre en la misma idea: que el peligro de las máquinas que casi nunca se equivocan no es que se equivoquen, sino que nos enseñen a dejar de mirar. —El segundo lector —les dice— no está ahí para confirmar lo que ya se ha decidido. Está ahí para seguir haciéndose preguntas.",
    ],
    questions: [
      {
        question: "What was Ángeles's real concern about the AI system?",
        options: ["That it was statistically inaccurate.", "That it would replace radiologists entirely.", "That it was subtly changing radiologists' own attention, making reviews rushed and ritual.", "That it was too expensive."],
        correctIndex: 2,
        explanation:
          "What troubled her was \"la manera en que la presencia de la máquina estaba transformando... la atención de los propios radiólogos.\"",
      },
      {
        question: "What were the costs of requesting additional tests that Ángeles weighed?",
        options: ["Anxiety for the patient, cost to the system and a mark on her own productivity indicators.", "Legal liability for the hospital.", "Damage to the machine's reputation.", "Delaying other patients' surgeries."],
        correctIndex: 0,
        explanation:
          "\"Angustia para la paciente, gasto para el sistema y... una pequeña mancha en sus propios indicadores.\"",
      },
      {
        question: "Why might the algorithm have missed this particular tumor?",
        options: ["The image quality was poor.", "The patient was too young.", "The system had been switched off.", "Lobular carcinoma tends to appear as tissue distortion rather than a defined mass, a pattern the algorithm detects less well."],
        correctIndex: 3,
        explanation:
          "It \"tiende precisamente a manifestarse como una distorsión del tejido y no como una masa definida,\" which algorithms trained on other patterns detect less effectively.",
      },
      {
        question: "According to Ángeles, what is the real danger of machines that are almost never wrong?",
        options: ["That they make costly mistakes.", "That they teach us to stop looking.", "That patients distrust them.", "That they are hard to update."],
        correctIndex: 1,
        explanation:
          "\"El peligro de las máquinas que casi nunca se equivocan no es que se equivoquen, sino que nos enseñen a dejar de mirar.\"",
      },
    ],
  },
  {
    slug: "the-authorized-biography",
    level: "C1/C2",
    title: "La biografía autorizada",
    subtitle:
      "A biographer commissioned by a revered novelist discovers that the defining episode of his life story never happened.",
    paragraphs: [
      "Cuando Gregorio Salinas, el novelista más leído y premiado de su generación, anunció a los ochenta y tres años que por fin autorizaba la redacción de su biografía, el mundo editorial recibió la noticia como un acontecimiento. Durante décadas, Salinas se había negado a hablar de su vida privada, alimentando con sus silencios una leyenda que la crítica había contribuido a engrandecer. Eligió para la tarea a Inés Carrasco, una biógrafa de cuarenta y cinco años conocida por su rigor documental.",
      "El núcleo de la leyenda de Salinas era un episodio que él mismo había narrado, de forma fragmentaria, en entrevistas y en el prólogo de su novela más célebre: a los diecisiete años, durante la posguerra, había pasado ocho meses en un campo de trabajo por haber repartido octavillas contra el régimen, y allí, según contaba, había decidido hacerse escritor al conocer a un maestro republicano encarcelado que le enseñó a leer a Machado en voz baja, a escondidas de los guardias.",
      "Aquel episodio había dado sentido a toda su obra, atravesada por la memoria de la represión y por una defensa conmovedora de la palabra como forma de resistencia. Generaciones de estudiantes lo habían leído como un testimonio. Críticos, académicos y políticos lo citaban como ejemplo de la dignidad de quienes habían sufrido la dictadura. Inés, como todos, daba por supuesta su veracidad.",
      "Durante los primeros meses de trabajo, Inés entrevistó largamente a Salinas en su casa de Segovia. El anciano era un conversador brillante, irónico y a menudo evasivo, que respondía con anécdotas deslumbrantes a las preguntas más concretas. Cuando Inés le pidió detalles sobre el campo de trabajo —nombres, fechas, compañeros—, Salinas se ensombreció y le dijo que había cosas de las que todavía le dolía hablar. Inés respetó su silencio.",
      "Fue en los archivos donde empezaron las grietas. Inés no encontró ningún registro del ingreso de Salinas en el campo que él mencionaba, a pesar de que la documentación de ese periodo se conservaba de forma bastante completa. Lo que sí encontró, en el archivo municipal de su pueblo natal, fue la matrícula de Gregorio Salinas en un colegio religioso de Valladolid durante exactamente los mismos meses en que, según su relato, había estado encarcelado.",
      "Al principio, Inés pensó que se trataba de un error administrativo, o de una falsificación deliberada realizada por su familia para protegerlo. Pero siguió investigando y localizó a un antiguo compañero de aquel colegio, un hombre de ochenta y cuatro años que recordaba perfectamente a Salinas: un chico tímido, lector voraz, hijo de una familia acomodada que nunca había tenido problemas con el régimen. Del maestro republicano no había rastro alguno.",
      "Inés sí encontró, sin embargo, a un hombre real que se parecía extraordinariamente al personaje del maestro: Anselmo Ruiz, un profesor de literatura represaliado que había pasado años en aquel campo de trabajo y que, al salir, había sobrevivido dando clases particulares en Valladolid. Entre sus alumnos, según constaba en unas cartas conservadas por su nieta, había un adolescente llamado Gregorio que acudía cada tarde a su casa a escuchar sus historias del campo.",
      "La conclusión era tan evidente como devastadora: Salinas no había vivido el episodio que había definido su vida y su obra. Lo había escuchado. Se había apropiado, con el paso de los años, de la experiencia de su maestro, hasta el punto de convertirla en la piedra angular de su propia biografía. Anselmo Ruiz había muerto en 1971, pobre y olvidado, sin que su nombre apareciera jamás en ninguna de las obras de su antiguo alumno.",
      "Inés se enfrentó a la decisión más difícil de su carrera. El contrato le otorgaba libertad editorial, pero publicar lo que había descubierto supondría destruir la reputación de un hombre de ochenta y tres años y cuestionar el significado de una obra que millones de personas amaban. Callarlo, en cambio, supondría convertirse en cómplice de una mentira y, sobre todo, condenar a Anselmo Ruiz a un segundo olvido.",
      "Volvió a Segovia con los documentos. Salinas los examinó en silencio durante un tiempo que pareció interminable. Después, con una voz que Inés no le había oído nunca, le dijo que llevaba sesenta años esperando aquel momento. Le contó que la mentira había empezado casi sin querer, en una entrevista juvenil en la que exageró su cercanía a la historia de su maestro, y que luego, a medida que crecía su fama, se volvió imposible desmentirla sin derrumbarlo todo.",
      "—Pensé que contando su historia como si fuera mía le hacía justicia —dijo—. Tardé demasiado en entender que lo que hacía era borrarlo. Salinas no le pidió que ocultara nada. Le pidió solo una cosa: que la biografía no terminara con su nombre, sino con el de Anselmo Ruiz, y que incluyera las cartas conservadas por la nieta del maestro.",
      "La biografía se publicó un año después de la muerte de Salinas. Provocó un escándalo considerable y un debate aún abierto sobre la relación entre verdad y ficción en la obra de los escritores. Algunos lectores se sintieron traicionados; otros consideraron que la confesión final engrandecía, paradójicamente, la dimensión moral del novelista. Lo que nadie discutió fue el último capítulo, dedicado íntegramente a Anselmo Ruiz, cuyo nombre figura hoy en una placa en la casa de Valladolid donde un adolescente escuchaba, cada tarde, historias que no eran suyas.",
    ],
    questions: [
      {
        question: "What was the core of Salinas's personal legend?",
        options: ["That he had fought in the Civil War.", "That at seventeen he spent eight months in a labor camp and decided to become a writer after meeting an imprisoned republican teacher.", "That he had lived in exile in Mexico.", "That he had been a political prisoner in the 1970s."],
        correctIndex: 1,
        explanation:
          "He claimed he had spent \"ocho meses en un campo de trabajo\" and decided to become a writer after meeting \"un maestro republicano encarcelado.\"",
      },
      {
        question: "What did Inés find in the municipal archive?",
        options: ["His prison record.", "A letter from the teacher.", "His enrollment in a religious school in Valladolid during the same months he claimed to be imprisoned.", "Evidence that he had never finished school."],
        correctIndex: 2,
        explanation:
          "She found \"la matrícula de Gregorio Salinas en un colegio religioso de Valladolid durante exactamente los mismos meses.\"",
      },
      {
        question: "What was the real origin of Salinas's story?",
        options: ["He had appropriated the experience of his teacher, Anselmo Ruiz, whose stories he heard as a teenager.", "It was the plot of a novel he read.", "His father had lived it.", "He invented it entirely for a publisher."],
        correctIndex: 0,
        explanation:
          "\"No había vivido el episodio... Lo había escuchado. Se había apropiado... de la experiencia de su maestro.\"",
      },
      {
        question: "What was Salinas's only request?",
        options: ["That the biography be destroyed.", "That it be published only in English.", "That his family approve it first.", "That the biography end with Anselmo Ruiz's name, not his own, and include the teacher's letters."],
        correctIndex: 3,
        explanation:
          "\"Que la biografía no terminara con su nombre, sino con el de Anselmo Ruiz, y que incluyera las cartas conservadas por la nieta del maestro.\"",
      },
    ],
  },
  {
    slug: "the-restitution",
    level: "C1/C2",
    title: "La restitución",
    subtitle:
      "A museum curator uncovers evidence that the jewel of her collection was looted, and must confront the institution that built its identity around it.",
    paragraphs: [
      "La máscara funeraria que presidía la sala principal del Museo de Culturas del Mundo de Madrid llevaba noventa años siendo su pieza más emblemática. Tallada en madera y recubierta de láminas de cobre, procedía, según la cartela, de una región del África occidental y había sido \"adquirida\" en 1934 por un coleccionista español que después la donó al museo. Aparecía en las guías turísticas, en los carteles institucionales y en el logotipo del propio museo.",
      "Beatriz Mendizábal, conservadora jefa del departamento de África desde hacía seis años, había contemplado la máscara miles de veces. Como buena parte de su generación de conservadores, había sido formada en un contexto en el que las preguntas sobre la procedencia de las colecciones coloniales empezaban a ocupar un lugar central, y sabía que muchas piezas de los museos europeos habían llegado a sus vitrinas mediante procesos que, examinados con honestidad, difícilmente podían llamarse adquisiciones.",
      "Con motivo del centenario del museo, la dirección le encargó una exposición sobre la historia de la colección. Beatriz aprovechó para revisar a fondo la documentación de la máscara, que nadie había examinado con detenimiento en décadas. En el archivo del coleccionista, legado al museo junto con la pieza, encontró un cuaderno de viaje que ningún investigador parecía haber leído completo.",
      "Las anotaciones del coleccionista, escritas con la naturalidad de quien no cree estar haciendo nada reprochable, describían con detalle cómo había obtenido la máscara. No la había comprado. La había retirado de un santuario durante una expedición militar de castigo organizada por la administración colonial francesa contra una aldea que se había negado a pagar impuestos. El coleccionista acompañaba a los oficiales como invitado y anotaba, con entusiasmo de aficionado, que los habitantes \"habían huido dejando tras de sí sus ídolos\".",
      "Beatriz leyó aquellas páginas varias veces antes de asimilar su significado. La pieza que definía la identidad del museo no era un testimonio de admiración por otra cultura, sino un botín de guerra. Y no se trataba de un objeto decorativo: según la investigación etnográfica posterior, aquel tipo de máscaras tenía una función ritual en las ceremonias funerarias, y su pérdida había supuesto para aquella comunidad una ruptura profunda con sus antepasados.",
      "Cuando presentó sus hallazgos a la dirección, la reacción fue una mezcla de alarma y resistencia. El director, un historiador del arte respetado y sinceramente comprometido con la renovación del museo, reconoció la gravedad del descubrimiento, pero le advirtió de sus implicaciones: la ley española no preveía mecanismos claros para la devolución de bienes de colecciones públicas, el patronato del museo se opondría, y abrir aquel caso significaría inevitablemente abrir el de cientos de piezas más.",
      "Beatriz comprendió que el argumento de fondo no era jurídico, sino identitario. Devolver la máscara supondría admitir que el relato con el que el museo se había presentado durante casi un siglo —el de una institución dedicada a celebrar la diversidad de las culturas humanas— se había construido, en parte, sobre el expolio. Y esa admisión resultaba mucho más costosa que cualquier procedimiento administrativo.",
      "Decidió no esperar a que la institución resolviera sus contradicciones. Contactó, a través de un antropólogo que trabajaba en la región, con los descendientes de la aldea, que seguía existiendo, aunque con otro nombre y dentro de las fronteras de un Estado independiente. Una delegación de la comunidad, encabezada por un jefe tradicional y una historiadora de la universidad nacional, aceptó viajar a Madrid para ver la máscara.",
      "El encuentro se produjo un lunes, con el museo cerrado al público. Beatriz nunca olvidaría el silencio que se hizo en la sala cuando el anciano jefe se detuvo frente a la vitrina. Durante varios minutos no dijo nada. Luego pidió que le permitieran rezar. La historiadora le explicó a Beatriz, en voz baja, que según la tradición oral de la aldea, desde la desaparición de la máscara no se había podido celebrar correctamente ningún rito funerario, y que tres generaciones de difuntos permanecían, en su concepción, sin haber sido plenamente despedidos.",
      "La visita de la delegación trascendió a la prensa y generó un debate público que el museo ya no pudo eludir. Durante meses, la dirección, el ministerio y los representantes de la comunidad negociaron las condiciones de una posible restitución. Beatriz fue apartada temporalmente de la organización de la exposición del centenario, en una decisión que la dirección justificó por razones organizativas y que ella interpretó, sin demasiadas dudas, como una sanción por haber forzado los tiempos de la institución.",
      "Dos años después, el Gobierno aprobó la devolución de la máscara, en el primer caso de restitución de una pieza de una colección pública estatal española a una comunidad africana. La exposición del centenario, finalmente, incluyó una sala dedicada a la historia de la máscara, con el cuaderno del coleccionista abierto en la página del saqueo y una vitrina vacía en el lugar que había ocupado durante noventa años.",
      "Beatriz viajó a la ceremonia de retorno. En la aldea, la máscara fue recibida con cantos y danzas que se prolongaron durante tres días, y se celebró, por primera vez en casi un siglo, un rito funerario colectivo por todos los antepasados que no habían podido ser despedidos. Al volver a Madrid, Beatriz se detuvo ante la vitrina vacía de la sala del centenario. Pensó que era, probablemente, la pieza más importante que el museo había exhibido nunca: la que obligaba a cada visitante a preguntarse qué más faltaba en otras vitrinas, y a quién.",
    ],
    questions: [
      {
        question: "What did the collector's travel notebook reveal?",
        options: ["That he had bought the mask at a fair price.", "That he had taken the mask from a shrine during a colonial punitive military expedition.", "That the mask was a forgery.", "That the villagers had given it as a gift."],
        correctIndex: 1,
        explanation:
          "\"No la había comprado. La había retirado de un santuario durante una expedición militar de castigo.\"",
      },
      {
        question: "According to Beatriz, what was the director's underlying reason for resisting?",
        options: ["Purely legal obstacles.", "Fear of losing tourists.", "It was a question of identity: admitting the museum's founding narrative was partly built on looting.", "The mask's high market value."],
        correctIndex: 2,
        explanation:
          "\"El argumento de fondo no era jurídico, sino identitario\" -- returning it meant admitting the museum's story was \"construido, en parte, sobre el expolio.\"",
      },
      {
        question: "What had the loss of the mask meant for the community, according to its oral tradition?",
        options: ["No funeral rite could be properly held, leaving three generations of the dead not fully bid farewell.", "They lost their main source of income.", "They were forced to move.", "Their chief lost his authority."],
        correctIndex: 0,
        explanation:
          "\"Desde la desaparición de la máscara no se había podido celebrar correctamente ningún rito funerario, y... tres generaciones de difuntos permanecían... sin haber sido plenamente despedidos.\"",
      },
      {
        question: "Why does Beatriz consider the empty display case so important?",
        options: ["It reminds visitors of the museum's founder.", "It will hold a replica soon.", "It shows the museum's financial losses.", "It forces each visitor to ask what else is missing from other display cases, and from whom."],
        correctIndex: 3,
        explanation:
          "\"La que obligaba a cada visitante a preguntarse qué más faltaba en otras vitrinas, y a quién.\"",
      },
    ],
  },
  {
    slug: "the-taste-of-exile",
    level: "C1/C2",
    title: "El sabor del exilio",
    subtitle:
      "A Venezuelan chef in Madrid tries to recreate the dish her mother cooked, and discovers that memory is an unreliable recipe.",
    paragraphs: [
      "Durante los siete años que llevaba en Madrid, Valeria Montilla había cocinado en tres restaurantes de prestigio, había obtenido una mención en una guía gastronómica y había abierto, con sus ahorros y un préstamo que todavía le quitaba el sueño, un pequeño local en el barrio de Lavapiés. Pero había un plato que nunca había sido capaz de reproducir: el pabellón criollo que su madre preparaba los domingos en su casa de Mérida, en los Andes venezolanos.",
      "Técnicamente, no había nada misterioso en la receta. El pabellón es, al fin y al cabo, uno de los platos más conocidos de Venezuela: carne mechada, caraotas negras, arroz blanco y tajadas de plátano maduro frito. Valeria lo había preparado cientos de veces, con ingredientes cuidadosamente seleccionados, y los clientes venezolanos que visitaban su restaurante lo elogiaban con entusiasmo. Pero ella sabía que no era el de su madre.",
      "Su madre había muerto en 2019, cuando Valeria ya vivía en España y, por la situación del país y sus propias circunstancias migratorias, no pudo volver a despedirse. Nunca le había pedido la receta. En su casa, cocinar no se aprendía anotando cantidades, sino mirando, probando y escuchando las instrucciones imprecisas de alguien que había aprendido de la misma manera: \"un puñito\", \"hasta que huela\", \"cuando se ponga bonito\".",
      "La obsesión se volvió más intensa a medida que pasaban los años. Valeria probaba variaciones: distintos cortes de carne, caraotas de diferentes procedencias, sofritos con más o menos ají dulce, papelón en lugar de azúcar. A veces se acercaba tanto que sentía un escalofrío, pero siempre faltaba algo, un matiz que no lograba identificar y que, precisamente por eso, se le escapaba cada vez que creía rozarlo.",
      "Fue su tía Carmela, la hermana menor de su madre, quien le dio la primera pista. Recién llegada a Madrid tras un largo proceso de reagrupación familiar, probó el pabellón de Valeria en el restaurante y, tras un silencio prolongado, le dijo: —Está buenísimo. Pero tu mamá no lo hacía así. Tu mamá lo hacía con lo que había. Valeria no entendió al principio lo que quería decir.",
      "Carmela le explicó que, durante los años de escasez que precedieron a la marcha de Valeria, su madre había tenido que improvisar constantemente. Cuando no había caraotas negras, usaba frijoles rojos. Cuando la carne era inalcanzable, mechaba lo que encontraba, a veces pollo, a veces incluso berenjena. El aceite se reutilizaba hasta el límite, el papelón se sustituía por lo que hubiera, y las especias dependían de lo que llegaba al mercado esa semana. El pabellón de los domingos que Valeria recordaba no era un plato fijo, sino una improvisación constante.",
      "Aquella revelación desconcertó a Valeria. Había pasado años buscando una receta definitiva que, en realidad, nunca había existido. Lo que recordaba no era un conjunto de ingredientes, sino una combinación irrepetible de circunstancias: la cocina estrecha de su casa, el ruido de la radio, la conversación de su madre con los vecinos, la escasez convertida en ingenio, y ella misma con catorce o quince años, sentada a la mesa sin sospechar que aquellos domingos se acabarían.",
      "Durante semanas, Valeria atravesó una especie de duelo tardío. Comprendió que su obsesión por reproducir el plato había sido, en el fondo, una manera de no aceptar que su madre había muerto sin que ella pudiera volver, y que el país de su infancia ya no existía tal como lo recordaba. Cada intento fallido de reproducir el sabor era, en cierto modo, un intento de regresar a un lugar y a un tiempo que ya no estaban disponibles.",
      "Carmela, que había vivido esos mismos años de escasez sin la distancia del exilio, le ofreció una perspectiva distinta. —Tu mamá no te dejó una receta —le dijo una tarde, mientras pelaban plátanos en la cocina del restaurante—. Te dejó una manera de cocinar. Cocinar con lo que hay, con quien está, donde estás. Eso es lo que tienes que hacer tú.",
      "Valeria decidió transformar el plato en lugar de reproducirlo. Creó en su restaurante lo que llamó \"el pabellón de los domingos\": un plato que cambiaba cada semana según los ingredientes de temporada del mercado de Lavapiés y según lo que le sugerían sus proveedores, muchos de ellos migrantes como ella. Un domingo llevaba garbanzos en lugar de caraotas; otro, cordero en lugar de ternera; otro, boniato en lugar de plátano. La estructura era venezolana; el contenido, del lugar donde ahora vivía.",
      "El plato se convirtió en el más solicitado del restaurante. Los clientes venezolanos lo encontraban extraño al principio, pero muchos acababan reconociendo en él algo profundamente familiar: no el sabor exacto de sus casas, sino la experiencia compartida de reinventarse lejos de ellas. Otros clientes, de Senegal, de Ecuador, de Bangladés, empezaron a proponerle ingredientes de sus propias cocinas.",
      "Valeria ya no busca el sabor exacto del pabellón de su madre. Ha aceptado que lo perdió, como perdió tantas otras cosas al irse. Pero cada domingo, cuando prueba la versión de esa semana antes de servirla, a veces siente algo parecido a aquel escalofrío que antes la perseguía. No es el sabor de su madre, dice. Es su manera de estar en el mundo, que ahora habita en su propia cocina. —El exilio te quita los lugares —les dice a los cocineros jóvenes que trabajan con ella—, pero no te puede quitar la forma en que aprendiste a quererlos.",
    ],
    questions: [
      {
        question: "Why had Valeria never gotten her mother's recipe?",
        options: ["Her mother refused to share it.", "It was written in a lost notebook.", "Cooking at home was learned by watching and tasting, with vague instructions, and she never asked.", "Her aunt kept it secret."],
        correctIndex: 2,
        explanation:
          "\"Nunca le había pedido la receta. En su casa, cocinar no se aprendía anotando cantidades, sino mirando, probando y escuchando las instrucciones imprecisas.\"",
      },
      {
        question: "What did Aunt Carmela mean by \"tu mamá lo hacía con lo que había\"?",
        options: ["During years of scarcity, her mother constantly improvised with whatever ingredients were available.", "Her mother used very expensive ingredients.", "Her mother always used the same exact recipe.", "Her mother didn't really know how to cook."],
        correctIndex: 0,
        explanation:
          "\"Durante los años de escasez... su madre había tenido que improvisar constantemente... El pabellón de los domingos... era una improvisación constante.\"",
      },
      {
        question: "What did Valeria realize her obsession had really been?",
        options: ["A way to win culinary awards.", "A business strategy.", "A way of avoiding accepting her mother's death and the loss of the country of her childhood.", "A way to please Venezuelan customers."],
        correctIndex: 2,
        explanation:
          "\"Había sido, en el fondo, una manera de no aceptar que su madre había muerto... y que el país de su infancia ya no existía tal como lo recordaba.\"",
      },
      {
        question: "What is \"el pabellón de los domingos\" at her restaurant?",
        options: ["An exact copy of her mother's recipe.", "A dish that changes weekly with seasonal market ingredients, keeping a Venezuelan structure.", "A dessert inspired by Madrid.", "A dish served only to family."],
        correctIndex: 1,
        explanation:
          "\"Un plato que cambiaba cada semana según los ingredientes de temporada... La estructura era venezolana; el contenido, del lugar donde ahora vivía.\"",
      },
    ],
  },
  {
    slug: "the-family-novel",
    level: "C1/C2",
    title: "La novela de mi familia",
    subtitle:
      "A novelist's autobiographical book becomes a bestseller, and her family must live with a version of themselves they never agreed to.",
    paragraphs: [
      "Cuando la segunda novela de Elena Arrieta se convirtió en el fenómeno editorial del año, con más de trescientos mil ejemplares vendidos, traducciones a veinte idiomas y una adaptación cinematográfica en marcha, la crítica la celebró como una obra de una honestidad brutal sobre la desintegración de una familia de clase media en la España de los años noventa. Lo que pocos lectores sabían era hasta qué punto aquella familia existía.",
      "La novela contaba la historia de una adolescente que asistía, entre la perplejidad y la rabia, al derrumbe del matrimonio de sus padres: el alcoholismo progresivo del padre, las infidelidades de la madre, el hermano mayor que se refugiaba en las drogas y una abuela que lo sabía todo y callaba. Elena había cambiado los nombres, la ciudad y algunos detalles, pero cualquiera que conociera a los Arrieta podía reconocerlos en cada página.",
      "Elena siempre había defendido, en entrevistas y en presentaciones, que la novela era ficción, aunque se nutriera de experiencias personales. \"Todo escritor escribe desde su propia vida\", repetía, \"pero la literatura transforma lo vivido en algo distinto\". Era un argumento que había leído en muchos autores a los que admiraba, y en el que creía sinceramente. Hasta que su familia empezó a leer el libro.",
      "Su padre, que llevaba doce años sobrio y había reconstruido con esfuerzo una relación cordial con sus hijos, dejó de responder a sus llamadas. Su madre, que se había vuelto a casar y vivía en un pequeño pueblo de Cantabria, descubrió que sus vecinos la miraban de otra manera desde que el libro llegó a la biblioteca municipal. Y su hermano, Javier, que había superado su adicción hacía años y trabajaba como educador social con jóvenes en riesgo, se enteró de que algunos de sus alumnos habían leído la novela y lo habían reconocido.",
      "Fue Javier quien, finalmente, la llamó. No gritó ni la insultó, lo que hizo la conversación aún más difícil. Le dijo, con una calma que ella percibió como agotamiento, que la novela era buena, probablemente muy buena, pero que ella había contado su historia sin preguntarle. —Tú elegiste cómo contar tu adolescencia —le dijo—. Pero también elegiste cómo contar la mía, y la de papá, y la de mamá. Y nosotros no pudimos elegir nada.",
      "Elena intentó defenderse. Le explicó que el personaje del hermano no era él, que había inventado situaciones, que la verdad literaria no coincidía con la verdad biográfica. Javier la escuchó en silencio y después le hizo una pregunta que ella no supo responder: —Entonces, ¿por qué la escena en la que me encuentras inconsciente en el baño es exactamente igual a lo que pasó? ¿Por qué pusiste la canción que sonaba aquella noche?",
      "Durante semanas, Elena fue incapaz de escribir. Releía su novela y ya no encontraba en ella la valentía que la crítica le atribuía, sino algo más incómodo: una apropiación. Se daba cuenta de que había utilizado el dolor de su familia como material literario, con una destreza técnica que precisamente le había permitido no preguntarse si tenía derecho a hacerlo. La ficción, que siempre había considerado una forma de protección, se le revelaba ahora como una coartada.",
      "Consultó con otros escritores. Algunos le dijeron que la literatura no podía someterse al permiso de los implicados, que ninguna gran obra autobiográfica se habría escrito si sus autores hubieran esperado la aprobación de sus familias. Otros, en cambio, le hablaron de las heridas que sus propios libros habían causado y de cómo, con los años, se habían arrepentido de no haber medido mejor el precio. Ninguna respuesta le parecía suficiente.",
      "La productora cinematográfica le pidió que colaborara en el guion de la película. La adaptación exigía hacer aún más explícitos algunos episodios, y el director quería rodar en la ciudad real donde había crecido la familia, para dar \"más autenticidad\" a la historia. Elena se dio cuenta de que la película amplificaría todo lo que su familia estaba sufriendo, y de que ya no tendría ningún control sobre la imagen de sus padres y su hermano proyectada en millones de pantallas.",
      "Tras largas conversaciones con su editora y con un abogado, Elena renunció a participar en el guion y solicitó que la película no se rodara en su ciudad natal ni utilizara ningún elemento identificable de su familia real, aunque eso supusiera renunciar a una parte considerable de los derechos económicos. La productora aceptó a regañadientes. La película se estrenó dos años después, con escaso éxito.",
      "Más difícil fue reparar lo personal. Elena escribió una carta a cada miembro de su familia, sin justificaciones ni argumentos literarios, reconociendo que había contado sus vidas sin su consentimiento y que lo sentía. Su madre respondió pocos días después con una carta breve y afectuosa. Su padre tardó un año en volver a hablar con ella. Javier nunca respondió por escrito, pero en Navidad apareció en su casa con una botella de vino y se quedó a cenar sin mencionar el libro.",
      "Elena sigue escribiendo, pero algo ha cambiado en su manera de entender su oficio. Su tercera novela, publicada cinco años después, es una obra completamente inventada, sobre una familia que no se parece a la suya. En la dedicatoria, escribió una frase que muchos lectores interpretaron como una declaración literaria y que su hermano entendió perfectamente: \"Para Javier, que me enseñó que toda historia tiene más de un autor\".",
    ],
    questions: [
      {
        question: "How had Elena always described her novel in interviews?",
        options: ["As a true memoir.", "As fiction nourished by personal experience, transformed by literature.", "As her brother's story.", "As a political essay."],
        correctIndex: 1,
        explanation:
          "She said the novel \"era ficción, aunque se nutriera de experiencias personales\" and that \"la literatura transforma lo vivido en algo distinto.\"",
      },
      {
        question: "What was Javier's central complaint?",
        options: ["That the novel was poorly written.", "That she had made money from it.", "That she had told his story without asking him, and he had no choice in it.", "That she had changed too many details."],
        correctIndex: 2,
        explanation:
          "\"Ella había contado su historia sin preguntarle... Y nosotros no pudimos elegir nada.\"",
      },
      {
        question: "How did Elena come to see fiction after Javier's call?",
        options: ["As an alibi that had allowed her not to ask whether she had the right to use her family's pain.", "As the only honest form of writing.", "As a form of therapy.", "As something unrelated to real life."],
        correctIndex: 0,
        explanation:
          "\"La ficción, que siempre había considerado una forma de protección, se le revelaba ahora como una coartada.\"",
      },
      {
        question: "What did Elena request regarding the film adaptation?",
        options: ["That she direct it herself.", "That her family act in it.", "That it be filmed in her hometown.", "That it not be shot in her hometown or use identifiable elements of her real family."],
        correctIndex: 3,
        explanation:
          "\"Solicitó que la película no se rodara en su ciudad natal ni utilizara ningún elemento identificable de su familia real.\"",
      },
    ],
  },
  {
    slug: "the-conductors-silence",
    level: "C1/C2",
    title: "El silencio del director",
    subtitle:
      "A celebrated orchestra conductor secretly losing his hearing must decide whether to hide his condition or reveal it before his final season.",
    paragraphs: [
      "Durante tres décadas, Álvaro Sandoval había sido considerado uno de los directores de orquesta más exigentes de Europa. Su oído era legendario: se contaba que era capaz de detectar, en una orquesta de cien músicos, a un segundo violín que tocaba ligeramente desafinado en un pasaje fortísimo. Los músicos lo temían y lo admiraban a partes iguales, y sus grabaciones de las sinfonías de Mahler eran consideradas referencias ineludibles.",
      "A los sesenta y cuatro años, meses antes de iniciar la que había anunciado como su última temporada al frente de la Orquesta Nacional, Álvaro empezó a notar que algo no iba bien. Primero fue un zumbido persistente en el oído izquierdo, que atribuyó al cansancio. Luego, una dificultad creciente para distinguir las frecuencias agudas, que se confundían en una especie de niebla sonora. El diagnóstico del otorrinolaringólogo fue inequívoco: una hipoacusia neurosensorial progresiva, irreversible.",
      "El médico le explicó que la pérdida avanzaría a un ritmo difícil de prever, pero que, con toda probabilidad, en uno o dos años no podría percibir con precisión buena parte del espectro orquestal. Los audífonos podrían ayudarle en la conversación cotidiana, pero no restituirían la finura auditiva que exigía su profesión. Álvaro salió de la consulta y caminó durante horas por Madrid, sin rumbo, incapaz de volver a casa.",
      "Durante los primeros meses, no se lo contó a nadie, salvo a su mujer, Pilar, que había sido violonchelista de la orquesta antes de retirarse. Empezó a desarrollar estrategias para ocultar su pérdida: estudiaba las partituras con una minuciosidad aún mayor que antes, memorizando cada detalle, y se colocaba en los ensayos de manera que el oído derecho, todavía en mejor estado, quedara orientado hacia las cuerdas. Confiaba cada vez más en la vista: en los gestos de los músicos, en el movimiento de los arcos, en las expresiones de los solistas.",
      "Sorprendentemente, durante un tiempo funcionó. Algunos críticos comentaron que sus interpretaciones habían ganado en claridad estructural, en una especie de lucidez arquitectónica que atribuyeron a la madurez. Álvaro leía aquellas críticas con una mezcla de alivio y vergüenza. Sabía que aquella claridad era, en parte, la consecuencia de que ya no oía los matices que antes lo absorbían, y de que se veía obligado a dirigir más desde el conocimiento de la partitura que desde la escucha.",
      "Pero la situación era cada vez más insostenible. En un ensayo de la Novena de Mahler, un pasaje de las flautas sonó claramente desafinado, y Álvaro no reaccionó. La concertino, Irene Vallejo, una violinista de cuarenta años que llevaba quince en la orquesta, lo miró con extrañeza. Al terminar el ensayo, pidió hablar con él a solas. Álvaro, que llevaba meses temiendo aquel momento, no intentó negarlo.",
      "Irene lo escuchó en silencio y después le planteó el dilema con una franqueza que él agradeció. La orquesta tenía derecho a saberlo, le dijo, no por curiosidad, sino porque su trabajo dependía de la relación de confianza con el director. Pero también reconoció que revelarlo podía desencadenar una crisis: la dirección artística probablemente cancelaría su temporada, y la prensa convertiría su enfermedad en un espectáculo. Le propuso buscar juntos una salida.",
      "Álvaro pasó varias semanas debatiéndose entre dos formas de dignidad que parecían excluirse mutuamente. Por un lado, la de terminar su carrera en silencio, sin convertir su declive en noticia, dirigiendo hasta el final las obras que había amado. Por otro, la de reconocer públicamente su limitación, aun a riesgo de que su legado quedara asociado para siempre a la imagen de un músico que no podía oír. Pilar le recordó que Beethoven había compuesto su Novena Sinfonía completamente sordo, y que su sordera no había disminuido su obra, sino que se había convertido en parte de su leyenda.",
      "Finalmente, Álvaro reunió a los cien músicos de la orquesta antes de un ensayo y les contó la verdad. Les explicó cómo había ocultado su pérdida, les pidió perdón por no haber confiado en ellos antes y les propuso una forma distinta de trabajar durante su última temporada: los jefes de cada sección asumirían una responsabilidad mayor en la afinación y el equilibrio, y él se concentraría en la estructura, el tempo y el sentido global de cada obra. Se hizo un silencio largo. Luego, los músicos empezaron a golpear sus atriles con los arcos, en el gesto tradicional de aprobación orquestal.",
      "Aquella última temporada se convirtió en una experiencia musical singular. La orquesta, obligada a escucharse a sí misma con una atención nueva, desarrolló una cohesión interna que muchos críticos calificaron de extraordinaria. Los músicos hablaban de una sensación de responsabilidad compartida que nunca habían experimentado con ningún director. Álvaro, por su parte, dirigía con una economía de gestos cada vez mayor, confiando en que la orquesta completaría lo que él ya no podía percibir.",
      "El último concierto, la Novena de Mahler, terminó con el célebre pasaje final en el que la música se desvanece casi hasta el silencio absoluto. Álvaro ya no podía oír aquellos últimos compases, extremadamente suaves. Mantuvo los brazos en alto durante casi un minuto después de que la última nota se extinguiera, y el público, contagiado por aquel silencio, tardó en romperlo con el aplauso. Más tarde, en una entrevista, explicó que en ese momento había comprendido algo que llevaba toda la vida buscando.",
      "—Durante treinta años pensé que dirigir consistía en oírlo todo —dijo—. Al final descubrí que consistía en confiar en los que oyen por ti. Hoy, Álvaro está prácticamente sordo. Da clases de dirección en una escuela superior de música, donde sus alumnos cuentan que es el profesor que más insiste en la importancia de escuchar. No a la orquesta, dicen, sino a las personas que la forman.",
    ],
    questions: [
      {
        question: "What was the doctor's diagnosis?",
        options: ["Temporary hearing loss due to fatigue.", "Progressive, irreversible sensorineural hearing loss.", "An ear infection.", "Tinnitus that would disappear."],
        correctIndex: 1,
        explanation:
          "\"Una hipoacusia neurosensorial progresiva, irreversible.\"",
      },
      {
        question: "Why did Álvaro feel both relief and shame reading the critics' praise?",
        options: ["The critics didn't know music.", "He hadn't conducted those concerts.", "The \"structural clarity\" they praised was partly a consequence of no longer hearing the nuances.", "The orchestra deserved the credit."],
        correctIndex: 2,
        explanation:
          "\"Aquella claridad era, en parte, la consecuencia de que ya no oía los matices que antes lo absorbían.\"",
      },
      {
        question: "What working method did Álvaro propose to the orchestra?",
        options: ["Section leaders would take greater responsibility for tuning and balance, while he focused on structure, tempo and overall meaning.", "Rehearsing with hearing aids.", "Cancelling the season.", "Having an assistant conductor lead every concert."],
        correctIndex: 0,
        explanation:
          "\"Los jefes de cada sección asumirían una responsabilidad mayor en la afinación y el equilibrio, y él se concentraría en la estructura, el tempo y el sentido global.\"",
      },
      {
        question: "What did Álvaro ultimately understand about conducting?",
        options: ["That it requires perfect hearing.", "That the conductor must control everything.", "That it depends mainly on memorizing scores.", "That it means trusting those who hear for you."],
        correctIndex: 3,
        explanation:
          "\"Al final descubrí que consistía en confiar en los que oyen por ti.\"",
      },
    ],
  },
  {
    slug: "the-transplanted-olive-trees",
    level: "C1/C2",
    title: "Los olivos trasplantados",
    subtitle:
      "A young agronomist working for a company that sells centuries-old olive trees to luxury gardens begins to question the trade that pays her salary.",
    paragraphs: [
      "Cuando Rocío Bermejo terminó el máster en Ingeniería Agronómica, aceptó sin pensarlo demasiado la primera oferta sólida que recibió: un puesto en una empresa de Jaén especializada en lo que el propio catálogo llamaba, con un eufemismo que al principio le pareció elegante, \"recuperación de olivos monumentales\". La empresa compraba olivos centenarios, algunos de más de mil años, a agricultores del interior de Andalucía, y los trasplantaba a jardines privados, hoteles de lujo y rotondas de urbanizaciones en toda Europa.",
      "Su trabajo consistía en evaluar el estado de los árboles antes de la compra, supervisar el arranque y garantizar que sobrevivieran al transporte y al trasplante. Era una tarea técnicamente fascinante, que exigía conocimientos de fisiología vegetal, de ingeniería del suelo y de logística. Un olivo de ochocientos años podía pesar más de diez toneladas, y moverlo sin matarlo era una operación de precisión quirúrgica.",
      "Durante el primer año, Rocío se sintió orgullosa de su trabajo. La empresa insistía en que salvaba árboles de una muerte segura: muchos de ellos estaban en fincas abandonadas, sin cuidados, y sus propietarios los habrían arrancado de todos modos para plantar olivares intensivos más rentables. Trasplantarlos, argumentaba el director, era darles una segunda vida y, además, dar a conocer al mundo la belleza del paisaje andaluz.",
      "Las dudas empezaron durante una compra en un pueblo de la sierra de Segura. El propietario, un agricultor de setenta y ocho años llamado Tobías, vendía un olivo que, según le contó, había plantado un antepasado suyo en tiempos de los Reyes Católicos. Lo vendía porque su pensión no le alcanzaba y porque sus hijos, que vivían en Barcelona, no querían saber nada de la tierra. Mientras las máquinas excavaban alrededor de las raíces, el anciano no dejó de mirar el árbol en ningún momento.",
      "Rocío supo después que la empresa había pagado a Tobías seiscientos euros por el olivo. Tres meses más tarde, en un catálogo destinado a clientes internacionales, encontró el mismo árbol, fotografiado en el jardín de una villa de la Costa Azul, con un precio de venta de cuarenta y dos mil euros. Aquel diferencial no era, en sí mismo, ilegal; la empresa asumía costes considerables de arranque, transporte y cuidados. Pero la desproporción la inquietó profundamente.",
      "Empezó a investigar por su cuenta. Descubrió que el comercio de olivos monumentales había crecido de forma exponencial en las dos últimas décadas, impulsado por la moda del paisajismo mediterráneo entre las élites del norte de Europa. Descubrió también que muchos de los árboles trasplantados morían en pocos años, incapaces de adaptarse a climas más fríos o a suelos distintos, aunque las empresas rara vez hacían un seguimiento de su destino. Y descubrió que, en algunas comarcas, la desaparición de los olivos centenarios estaba empobreciendo un paisaje cultural que tenía un enorme valor ecológico e histórico.",
      "Lo que más la afectó fue un estudio de una universidad andaluza que documentaba la pérdida de variedades genéticas únicas asociada a este comercio. Muchos de aquellos árboles milenarios eran portadores de variedades locales que ya no se cultivaban en ninguna otra parte, adaptadas durante siglos a condiciones climáticas muy específicas. Cada olivo arrancado podía suponer la pérdida de un patrimonio genético que, en un contexto de cambio climático, podría resultar valiosísimo para el futuro de la agricultura mediterránea.",
      "Rocío planteó sus dudas al director de la empresa, un hombre inteligente y pragmático que la escuchó con atención. Él no negó ninguno de los datos, pero le ofreció una perspectiva distinta: si ellos no compraban aquellos árboles, lo harían otros con menos escrúpulos, o los propietarios los arrancarían para leña. La empresa, al menos, garantizaba unos estándares técnicos y ofrecía a los agricultores un dinero que necesitaban. —El problema no somos nosotros —le dijo—, es un sistema que no valora estos árboles donde están.",
      "Rocío reconoció que aquel argumento contenía una parte de verdad incómoda. El abandono del campo, la baja rentabilidad del olivar tradicional y la ausencia de políticas públicas de protección eran el verdadero origen del problema. Pero también le parecía que aquel razonamiento servía para justificar cualquier cosa: siempre habría alguien con menos escrúpulos dispuesto a hacer lo mismo. Pasó meses debatiéndose entre la estabilidad de un buen empleo y la creciente convicción de que su trabajo contribuía a algo que consideraba una pérdida irreparable.",
      "Finalmente, dejó la empresa. Con dos compañeros de máster y el apoyo de una fundación ambiental, puso en marcha un proyecto alternativo: un programa de custodia del territorio que ofrecía a los propietarios de olivos monumentales una renta anual a cambio de mantener los árboles en su lugar y cuidarlos adecuadamente. La financiación procedía de apadrinamientos de particulares, empresas y ayuntamientos, y de un pequeño turismo sostenible que llevaba visitantes a conocer los olivos en su paisaje original.",
      "El primer propietario en unirse al programa fue Tobías, que todavía conservaba en su finca otros cinco olivos centenarios. Con la renta que recibía, pudo mantenerlos sin necesidad de venderlos. Rocío organizó en la finca de Tobías una jornada en la que investigadores de la universidad tomaron muestras para conservar las variedades genéticas de sus árboles en un banco de germoplasma. Tobías se pasó el día explicando a los visitantes la historia de cada olivo, con una elocuencia que sorprendió a todos.",
      "Hoy, el programa protege más de tres mil olivos monumentales en toda Andalucía. No ha acabado con el comercio de árboles centenarios, que sigue siendo legal y lucrativo, pero ha demostrado que existe otra manera de valorarlos. Rocío a veces piensa en el olivo de Tobías, plantado hace más de quinientos años y trasladado a un jardín donde probablemente nadie conoce su historia. No sabe si ha sobrevivido. Esa incertidumbre, dice, es la que le recuerda cada día por qué empezó: porque un árbol que ha resistido cinco siglos en un lugar no debería depender de que alguien, a dos mil kilómetros, se acuerde de regarlo.",
    ],
    questions: [
      {
        question: "How did the company justify transplanting ancient olive trees?",
        options: ["It claimed it saved trees from certain death in abandoned farms and gave them a second life.", "It said the trees were diseased.", "It said the trees were blocking roads.", "It said the government required it."],
        correctIndex: 0,
        explanation:
          "\"La empresa insistía en que salvaba árboles de una muerte segura... Trasplantarlos... era darles una segunda vida.\"",
      },
      {
        question: "What disturbed Rocío about Tobías's olive tree?",
        options: ["It died during the transplant.", "The company paid 600 euros for it and later listed it for 42,000 euros in a French villa.", "It was stolen from his land.", "It was sold to a hotel in Jaén."],
        correctIndex: 1,
        explanation:
          "\"La empresa había pagado a Tobías seiscientos euros por el olivo... con un precio de venta de cuarenta y dos mil euros.\"",
      },
      {
        question: "Why did the university study particularly affect Rocío?",
        options: ["It showed that transplanted trees always survive.", "It showed the trade was illegal.", "It documented the loss of unique genetic varieties potentially valuable in the face of climate change.", "It praised her company's work."],
        correctIndex: 2,
        explanation:
          "It documented \"la pérdida de variedades genéticas únicas\" that \"podría resultar valiosísimo para el futuro de la agricultura mediterránea.\"",
      },
      {
        question: "How does Rocío's alternative program work?",
        options: ["It buys trees and plants them in public parks.", "It lobbies to ban the trade.", "It pays farmers to plant new olive trees.", "It pays owners an annual income to keep and care for the trees in place, funded by sponsorships and sustainable tourism."],
        correctIndex: 3,
        explanation:
          "\"Ofrecía a los propietarios... una renta anual a cambio de mantener los árboles en su lugar... La financiación procedía de apadrinamientos... y de un pequeño turismo sostenible.\"",
      },
    ],
  },
  {
    slug: "the-candidate",
    level: "C1/C2",
    title: "La candidata",
    subtitle:
      "A small-town mayor who entered politics to fix a local injustice is offered a national candidacy, on the condition that she abandon the cause that brought her there.",
    paragraphs: [
      "Nadie en Villafranca del Río, una localidad industrial de doce mil habitantes en la ribera del Ebro, habría imaginado que Marta Gorostiza acabaría siendo alcaldesa. Era profesora de Biología en el instituto, madre de dos hijos y hasta los cuarenta y dos años no había militado en ningún partido. Entró en política casi por accidente, empujada por un problema concreto: la tasa de enfermedades respiratorias infantiles en el pueblo triplicaba la media regional, y ella sospechaba que tenía que ver con las emisiones de la planta química que daba trabajo a buena parte de la población.",
      "Durante dos años, Marta recogió datos con la obstinación de quien está acostumbrada a los métodos científicos: registros de urgencias pediátricas, mediciones de calidad del aire realizadas con sensores comprados por una asociación de padres, testimonios de médicos de familia. Presentó sus conclusiones en plenos municipales ante la indiferencia o la hostilidad del equipo de gobierno, que temía que cualquier conflicto con la empresa pusiera en riesgo los ochocientos empleos directos que generaba.",
      "Ante la falta de respuesta, un pequeño partido de ámbito regional le ofreció encabezar su lista en las elecciones municipales. Marta aceptó con la condición de que su programa tuviera un único eje central: exigir una evaluación independiente del impacto sanitario de la planta y, si se confirmaban sus sospechas, obligar a la empresa a invertir en tecnologías de reducción de emisiones. Para sorpresa general, ganó por un margen estrecho.",
      "Sus cuatro años de mandato fueron agotadores. Consiguió que la consejería de sanidad encargara un estudio epidemiológico a una universidad, que confirmó una correlación estadísticamente significativa entre las emisiones de la planta y las enfermedades respiratorias. Negoció durante meses con la empresa, que amenazó en varias ocasiones con trasladar su producción a otro país, y logró finalmente un acuerdo para instalar filtros que redujeron las emisiones en un cuarenta por ciento. Era un avance real, aunque insuficiente según los propios datos del estudio.",
      "Su gestión llamó la atención de la dirección nacional de uno de los grandes partidos del país, que buscaba perfiles independientes y con credibilidad para renovar su imagen. Le ofrecieron un puesto destacado en su lista al Congreso por la provincia, con opciones reales de convertirse en diputada y, según le insinuaron, de acceder en el futuro a responsabilidades de gobierno en materia de medio ambiente o de sanidad.",
      "La oferta llegó acompañada de una conversación discreta con un dirigente del partido. El grupo empresarial propietario de la planta de Villafranca tenía importantes intereses en otras regiones y mantenía una relación fluida con la dirección del partido. Le explicaron que, si aceptaba la candidatura, sería conveniente que dejara de insistir en la segunda fase de reducción de emisiones que ella misma había planteado como imprescindible. No se trataba de renunciar a sus principios, le dijeron, sino de entender que la política nacional exigía \"una visión más amplia\".",
      "Marta salió de aquella reunión con una sensación que tardó días en poder nombrar. No era exactamente indignación, porque la propuesta se había formulado con una cortesía impecable y con argumentos que no eran del todo absurdos. Era algo más inquietante: la constatación de que el poder que le ofrecían para cambiar las cosas a gran escala tenía como precio, precisamente, dejar de cambiar la cosa concreta que la había llevado a la política.",
      "Durante semanas, Marta sopesó la decisión. Algunos de sus colaboradores más cercanos la animaban a aceptar: desde el Congreso, argumentaban, podría impulsar leyes que protegieran a cientos de pueblos como Villafranca, en lugar de librar una batalla local contra una sola empresa. La renuncia a la segunda fase sería temporal, un peaje inevitable para acceder a un lugar desde el que su influencia sería infinitamente mayor. Era, al fin y al cabo, lo que hacían todos los políticos que llegaban a algún sitio.",
      "Otros, en cambio, le recordaban por qué había empezado. Una madre de la asociación de padres, cuyo hijo había sufrido tres ingresos hospitalarios por crisis asmáticas, le dijo algo que Marta no conseguía quitarse de la cabeza: —Si tú, que llegaste por esto, renuncias a esto, ¿quién va a creer que alguien entra en política por algo que no sea entrar en política?",
      "Marta pensó también en sus alumnos del instituto, a los que durante años había enseñado que la ciencia exige seguir los datos aunque conduzcan a conclusiones incómodas. Los datos del estudio epidemiológico eran claros: la reducción del cuarenta por ciento había mejorado la situación, pero los niveles seguían siendo perjudiciales. Aceptar la candidatura en esas condiciones significaba, en términos estrictos, aceptar que un número determinado de niños siguiera enfermando a cambio de una influencia política hipotética.",
      "Rechazó la oferta. Lo hizo en privado, sin declaraciones públicas ni acusaciones, porque no quería convertir la decisión en un gesto heroico que pudiera ser utilizado políticamente. Se presentó de nuevo a las elecciones municipales con el mismo pequeño partido regional y ganó con un margen más amplio. En su segundo mandato, con el respaldo de la asociación de padres, de la comunidad científica y de una parte creciente de los trabajadores de la propia planta, logró que la empresa aceptara la segunda fase de reducción de emisiones.",
      "Marta nunca llegó al Congreso. Algunos analistas políticos consideran que desperdició una oportunidad histórica y que su decisión fue ingenua. Ella no discute ese juicio; admite que quizás desde Madrid habría podido hacer más cosas, aunque nunca sabrá cuáles. Pero cuando le preguntan si se arrepiente, siempre responde con los mismos datos: en los últimos cinco años, los ingresos hospitalarios infantiles por enfermedades respiratorias en Villafranca han descendido un sesenta por ciento. —No sé cuánto vale una carrera política —dice—. Sé exactamente cuánto vale eso.",
    ],
    questions: [
      {
        question: "What problem pushed Marta into politics?",
        options: ["Unemployment in the town.", "Childhood respiratory illness rates that tripled the regional average, which she linked to a chemical plant.", "The closure of the high school.", "Corruption in the town council."],
        correctIndex: 1,
        explanation:
          "\"La tasa de enfermedades respiratorias infantiles en el pueblo triplicaba la media regional, y ella sospechaba que tenía que ver con las emisiones de la planta química.\"",
      },
      {
        question: "What condition was attached to the national candidacy?",
        options: ["That she leave her regional party publicly.", "That she move to Madrid immediately.", "That she stop pushing for the second phase of emissions reduction.", "That she close the chemical plant."],
        correctIndex: 2,
        explanation:
          "\"Sería conveniente que dejara de insistir en la segunda fase de reducción de emisiones.\"",
      },
      {
        question: "What did Marta find most unsettling about the offer?",
        options: ["That the power offered to change things on a large scale required her to stop changing the specific thing that brought her into politics.", "That it was rude.", "That it was illegal.", "That the party didn't respect women."],
        correctIndex: 0,
        explanation:
          "\"El poder que le ofrecían para cambiar las cosas a gran escala tenía como precio, precisamente, dejar de cambiar la cosa concreta que la había llevado a la política.\"",
      },
      {
        question: "What data does Marta cite when asked if she regrets her decision?",
        options: ["Her election results.", "The number of jobs saved.", "The plant's profits.", "A 60% drop in child hospital admissions for respiratory illness in five years."],
        correctIndex: 3,
        explanation:
          "\"Los ingresos hospitalarios infantiles por enfermedades respiratorias en Villafranca han descendido un sesenta por ciento.\"",
      },
    ],
  },
  {
    slug: "the-year-without-summer",
    level: "C1/C2",
    title: "El año sin verano",
    subtitle:
      "A climate scientist returns to her father's vineyard during a catastrophic harvest and struggles to reconcile her data with his refusal to accept it.",
    paragraphs: [
      "Candela Ibarra llevaba quince años investigando los efectos del cambio climático en la agricultura mediterránea desde un centro de investigación en Barcelona. Había publicado decenas de artículos en revistas científicas de prestigio, había participado como autora en informes internacionales y era una voz habitual en los medios cuando se hablaba de sequías, olas de calor o pérdidas de cosechas. Sin embargo, había un interlocutor al que nunca había conseguido convencer: su padre.",
      "Anselmo Ibarra tenía setenta y cuatro años y cultivaba, como antes su padre y su abuelo, un viñedo de doce hectáreas en una comarca del interior de Tarragona. Era un hombre inteligente, lector de periódicos y profundamente escéptico ante lo que él llamaba \"las profecías de los de la ciudad\". Cada vez que Candela intentaba hablarle de sus investigaciones, él respondía con la misma frase: —El tiempo siempre ha sido así. Mi abuelo ya se quejaba de las sequías.",
      "Aquel año, sin embargo, fue diferente. Un invierno sin apenas lluvias fue seguido de una primavera anómalamente cálida que adelantó la brotación de las cepas, y de una helada tardía en abril que quemó buena parte de los brotes. Después llegó un verano que batió todos los récords de temperatura: durante cuarenta y tres días consecutivos, el termómetro superó los treinta y ocho grados. Las uvas que habían sobrevivido a la helada se deshidrataron en las cepas antes de madurar.",
      "Candela volvió al pueblo en septiembre, en plena vendimia, a petición de su madre, que le dijo por teléfono que su padre no estaba bien. Lo encontró en el viñedo, recorriendo las hileras de cepas con una expresión que ella no le había visto nunca. La cosecha no llegaba al treinta por ciento de la de un año normal. Muchas de las uvas eran pasas diminutas y amargas. Algunas cepas, de más de sesenta años, se habían secado por completo.",
      "Durante los primeros días, padre e hija apenas hablaron del tema. Trabajaban juntos en la vendimia, en silencio, recogiendo lo poco que se podía salvar. Candela, que había escrito decenas de páginas técnicas sobre escenarios exactamente como aquel, descubrió que ninguno de sus conocimientos le servía para lo que estaba viviendo: la impotencia de ver cómo se perdía, en una sola temporada, el trabajo de un año entero y, quizás, de varias generaciones.",
      "Una noche, después de cenar, su padre sacó de un armario unos cuadernos que Candela no conocía. Eran los registros que su abuelo y luego su padre habían llevado durante casi ochenta años: fechas de brotación, de floración y de vendimia, cantidades recogidas, grados de las uvas, lluvias caídas. Anselmo los había guardado siempre como una curiosidad familiar, sin prestarles demasiada atención.",
      "Candela pasó toda la noche analizando aquellos cuadernos. Con la meticulosidad de su oficio, trasladó los datos a una hoja de cálculo y construyó gráficos. Los resultados eran de una claridad demoledora: en ochenta años, la fecha media de vendimia se había adelantado veintiséis días, la graduación alcohólica de las uvas había aumentado casi tres grados, y la frecuencia de los veranos con más de treinta días por encima de los treinta y cinco grados se había multiplicado por siete en las últimas dos décadas.",
      "A la mañana siguiente, Candela le enseñó los gráficos a su padre. No le habló de modelos climáticos ni de informes internacionales. Le mostró, sencillamente, lo que su propia familia había anotado con su propia letra durante ochenta años. Anselmo estudió los gráficos durante mucho tiempo, reconociendo en cada punto un año que recordaba: la vendimia de su boda, la del nacimiento de Candela, la del año en que murió su padre.",
      "—Esto no lo dicen los de la ciudad —murmuró al fin—. Esto lo decimos nosotros. Candela comprendió en ese momento algo que ninguna de sus publicaciones le había enseñado: que la resistencia de su padre no nacía de la ignorancia, sino de la desconfianza hacia un discurso que le llegaba desde fuera, desde instituciones y personas que no conocían su tierra. Los datos eran los mismos que ella había publicado mil veces. Lo que cambiaba era quién los había escrito.",
      "Durante el invierno siguiente, padre e hija trabajaron juntos en un plan para adaptar el viñedo. Candela consultó con colegas especialistas en viticultura, y Anselmo aportó su conocimiento íntimo de cada parcela, de cada orientación, de cada tipo de suelo. Decidieron replantar parte del viñedo con variedades más resistentes al calor, algunas de ellas variedades locales antiguas que su abuelo había abandonado décadas atrás por ser menos productivas. Instalaron sistemas de riego de apoyo y cambiaron las técnicas de poda para proteger mejor los racimos del sol.",
      "Anselmo, para sorpresa de toda la comarca, se convirtió en uno de los impulsores de una cooperativa de viticultores que empezó a compartir datos y estrategias de adaptación. En las reuniones, no hablaba de cambio climático en términos abstractos; enseñaba los cuadernos de su familia y animaba a los demás a buscar los suyos. Muchos viticultores descubrieron que también tenían registros similares, olvidados en cajones durante décadas.",
      "Candela ha incorporado los cuadernos de los viticultores de la comarca a su investigación, en un proyecto que combina el conocimiento científico con la memoria agrícola local. En las conferencias internacionales, suele mostrar una fotografía de los cuadernos de su abuelo, con su letra apretada y sus manchas de tierra. Explica que la ciencia del clima no necesita solo mejores modelos, sino mejores maneras de escuchar. —Mi padre no necesitaba que yo le enseñara los datos —dice—. Necesitaba que yo entendiera que él ya los tenía.",
    ],
    questions: [
      {
        question: "How did Anselmo usually respond to Candela's research?",
        options: ["He was fascinated by it.", "He said the weather had always been like this and his grandfather also complained of droughts.", "He asked her to publish more.", "He refused to discuss anything."],
        correctIndex: 1,
        explanation:
          "\"El tiempo siempre ha sido así. Mi abuelo ya se quejaba de las sequías.\"",
      },
      {
        question: "What sequence of events ruined that year's harvest?",
        options: ["Floods and a pest infestation.", "A hailstorm in August.", "A dry winter, a warm spring that advanced budding, a late April frost and a record-breaking hot summer.", "A fire in the vineyard."],
        correctIndex: 2,
        explanation:
          "\"Un invierno sin apenas lluvias... una primavera anómalamente cálida... una helada tardía en abril... un verano que batió todos los récords.\"",
      },
      {
        question: "What did the family notebooks reveal over eighty years?",
        options: ["Harvest dates had moved 26 days earlier, alcohol content rose almost 3 degrees, and very hot summers had multiplied sevenfold in two decades.", "That the vineyard had always been unprofitable.", "That the grandfather had exaggerated droughts.", "That rainfall had increased."],
        correctIndex: 0,
        explanation:
          "\"La fecha media de vendimia se había adelantado veintiséis días, la graduación... había aumentado casi tres grados, y la frecuencia de los veranos... se había multiplicado por siete.\"",
      },
      {
        question: "What did Candela understand about her father's resistance?",
        options: ["That he didn't understand science.", "That he was too old to change.", "That he was protecting his income.", "That it came not from ignorance but from distrust of a discourse imposed from outside by people who didn't know his land."],
        correctIndex: 3,
        explanation:
          "\"La resistencia de su padre no nacía de la ignorancia, sino de la desconfianza hacia un discurso que le llegaba desde fuera.\"",
      },
    ],
  },
];

// The original stories above are shared by C1 and C2 (no band). Then the
// stories written for C1, those written for C2, and the nonfiction texts
// for each (see Story.band).
export const C1C2_STORIES: Story[] = [...C1C2_SHARED, ...C1_BAND_STORIES, ...C2_BAND_STORIES, ...C1C2_NONFICTION, ...C1C2_ADDED_STORIES];

/** The C1/C2 texts for one of the two levels: the shared stories plus
 * those written for it. */
export function storiesForBand(band: "C1" | "C2"): Story[] {
  return C1C2_STORIES.filter((s) => !s.band || s.band === band);
}
