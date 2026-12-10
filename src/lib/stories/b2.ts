// Synced from cheneygross-afk/lengo:src/lib/stories/b2.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { Story } from "./types";
import { B2_ADDED_STORIES } from "./b2-added";
import { B2_NONFICTION } from "./nonfiction-b2";

const B2_FICTION: Story[] = [
  {
    slug: "chef-against-family-wishes",
    level: "B2",
    title: "El sabor de lo nuevo",
    subtitle:
      "A young chef risks her family's blessing to open a restaurant that breaks with tradition.",
    paragraphs: [
      "Marta llevaba diez años ayudando en la cocina de Casa Oliveira, el restaurante que su abuelo había fundado en 1968 y que su padre dirigía con mano firme y recetas que no admitían discusión. Desde niña había aprendido a picar cebolla sin llorar y a distinguir, con los ojos cerrados, el punto exacto en que el sofrito empezaba a dorarse. Sin embargo, cuanto más tiempo pasaba entre esas paredes, más sentía que la cocina de su familia se había convertido en un museo: hermoso, respetado, pero incapaz de moverse.",
      "Todo cambió la noche en que probó, en un pequeño local de Lisboa, un plato que mezclaba especias marroquíes con pescado del Atlántico. Aquella combinación le pareció una revelación, como si alguien hubiera abierto una ventana en un cuarto que llevaba años cerrado. Volvió a casa con la cabeza llena de ideas y con la certeza, todavía tímida, de que algún día tendría su propio restaurante.",
      "Cuando por fin reunió el valor para contárselo a su padre, este la escuchó en silencio, secándose las manos en el delantal que había pertenecido al abuelo. \"Si cambias las recetas de la familia\", le dijo finalmente, \"estás diciendo que lo que hemos construido no vale nada\". Marta intentó explicarle que no se trataba de rechazar el pasado, sino de continuarlo de otra manera, pero las palabras se le atascaron en la garganta.",
      "Durante meses, la relación entre ambos se volvió tensa. Su padre apenas le dirigía la palabra en la cocina, y su madre, atrapada entre los dos, evitaba mencionar el tema en la mesa. Marta empezó a ahorrar en secreto, a visitar locales vacíos los domingos por la mañana, a imaginar un menú que no tuviera miedo de mezclar lo heredado con lo descubierto.",
      "Encontró un pequeño espacio cerca del mercado, con las paredes desconchadas y una luz que entraba oblicua por una claraboya. No era gran cosa, pero en cuanto cruzó la puerta supo que aquel lugar podía convertirse en lo que ella soñaba. Firmó el contrato de alquiler sin decírselo a nadie, temerosa de que la disuadieran antes de intentarlo.",
      "Los primeros meses fueron agotadores. Trabajaba de día en Casa Oliveira y de noche reformaba su propio local, a menudo sola, subida a una escalera con un rodillo de pintura en la mano. Dudaba con frecuencia: se preguntaba si no estaría cometiendo un error, si el amor por lo nuevo no la habría cegado ante los riesgos evidentes de abandonar un negocio seguro.",
      "La noche de la inauguración, Marta esperaba con el estómago encogido a que llegaran los primeros clientes. No había invitado a su padre, convencida de que no vendría, pero cuando levantó la vista lo vio de pie junto a la puerta, con una chaqueta que no solía usar y una expresión que no supo interpretar del todo.",
      "Él se sentó en una mesa del rincón, sin decir palabra, y pidió el plato que encabezaba la carta: un guiso de garbanzos con especias del norte de África, inspirado, aunque él no lo supiera, en una receta que su propio abuelo solía preparar antes de emigrar. Marta lo observó desde la cocina, con el corazón latiéndole con fuerza, mientras su padre probaba el primer bocado.",
      "Pasaron varios minutos antes de que él levantara la mirada. \"Esto sabe a algo que yo conocía\", dijo por fin, \"pero que había olvidado que conocía\". Marta sintió que se le aflojaba un nudo que llevaba meses apretado en el pecho, aunque sabía que aquella frase no bastaba para borrar los meses de silencio.",
      "Con el paso de las semanas, la relación entre ambos fue mejorando, aunque despacio, como quien repara un jarrón con paciencia en lugar de pegamento. Su padre nunca llegó a decir explícitamente que aprobaba lo que ella había hecho, pero empezó a visitar el restaurante los martes, siempre a la misma hora, siempre sentado en la misma mesa del rincón.",
      "Marta comprendió entonces que no había tenido que elegir entre honrar a su familia y ser fiel a sí misma: ambas cosas, si se cocinaban con cuidado, podían convivir en el mismo plato. El restaurante prosperó poco a poco, no por rebeldía sino por convicción, y con el tiempo se convirtió en un lugar donde los clientes probaban, sin saberlo, la historia entera de dos generaciones.",
      "Una tarde de invierno, mientras limpiaba la cocina después del cierre, Marta encontró una nota escrita con la letra torpe de su padre, dejada bajo un plato: \"Tu abuelo habría estado orgulloso. Yo también lo estoy, aunque me haya costado decirlo\". Guardó el papel en el bolsillo del delantal y, por primera vez en mucho tiempo, sintió que su cocina y la de su familia eran, en el fondo, la misma.",
    ],
    questions: [
      {
        question: "What was Marta's relationship to Casa Oliveira?",
        options: ["She was a customer", "She had worked there for ten years helping in the kitchen", "She was a food critic", "She inherited it after her father's death"],
        correctIndex: 1,
        explanation:
          "\"Marta llevaba diez años ayudando en la cocina de Casa Oliveira\" — Marta had spent ten years helping in the kitchen.",
      },
      {
        question: "What inspired Marta's new restaurant concept?",
        options: ["A cooking show she watched", "A dish she tried in Lisbon mixing Moroccan spices with Atlantic fish", "A recipe from her grandmother", "A trip to Morocco"],
        correctIndex: 1,
        explanation:
          "\"probó, en un pequeño local de Lisboa, un plato que mezclaba especias marroquíes con pescado del Atlántico\".",
      },
      {
        question: "How did Marta's father initially react to her plan?",
        options: ["He enthusiastically supported her", "He offered to invest money", "He felt she was rejecting the family's legacy", "He immediately disowned her"],
        correctIndex: 2,
        explanation:
          "\"Si cambias las recetas de la familia... estás diciendo que lo que hemos construido no vale nada.\"",
      },
      {
        question: "What happened when Marta's father visited on opening night?",
        options: ["He refused to eat anything", "He tasted a dish and admitted it reminded him of something he had forgotten", "He left angrily", "He gave a public speech praising her"],
        correctIndex: 1,
        explanation:
          "\"Esto sabe a algo que yo conocía... pero que había olvidado que conocía.\"",
      },
    ],
  },
  {
    slug: "architect-saves-historic-building",
    level: "B2",
    title: "Los planos del olvido",
    subtitle:
      "An architect fights to save a historic building from demolition while confronting his own professional compromises.",
    paragraphs: [
      "Diego había diseñado edificios de cristal y acero durante quince años, estructuras que aparecían en revistas de arquitectura y que, según sus colegas, representaban el futuro de la ciudad. Sin embargo, ninguno de esos proyectos le había quitado el sueño como lo hizo la noticia de que el Ayuntamiento planeaba demoler el antiguo Teatro Esperanza para construir, en su lugar, un centro comercial.",
      "El teatro, cerrado desde hacía veinte años, conservaba todavía su fachada de piedra tallada y su cúpula pintada con motivos que representaban las cuatro estaciones. Diego había ido allí de niño, de la mano de su abuela, a ver funciones de títeres los domingos por la tarde, y aunque llevaba años sin pensar en ello, la sola idea de que aquellas paredes desaparecieran le provocó una tristeza que no supo nombrar de inmediato.",
      "Cuando se enteró de que la empresa constructora que había ganado el concurso era, precisamente, la misma para la que él trabajaba, sintió que el suelo se movía bajo sus pies. Su jefe le pidió que preparara los planos de demolición como un encargo más, sin darle mayor importancia, y Diego comprendió que tendría que decidir entre su carrera y algo que, hasta entonces, no sabía que le importaba tanto.",
      "Pasó varias noches investigando en los archivos municipales, donde descubrió que el teatro había sido diseñado por una arquitecta casi olvidada, una mujer que en su época tuvo que firmar sus proyectos con el nombre de su marido porque las autoridades no aceptaban planos firmados por una mujer. Aquel detalle lo conmovió profundamente y reforzó su convicción de que el edificio merecía algo más que el olvido.",
      "Decidió presentar una alternativa: en lugar de derribar el teatro, proponía restaurarlo y convertirlo en un centro cultural que conviviera con un pequeño espacio comercial, de modo que el proyecto siguiera siendo rentable sin borrar la memoria del lugar. Sabía que, al hacerlo, se enfrentaría abiertamente a su jefe y posiblemente pondría en riesgo su puesto.",
      "La reunión en la que presentó su propuesta fue tensa. Su jefe lo acusó de ser un sentimental que anteponía la nostalgia a la eficiencia, y varios socios de la empresa se mostraron visiblemente incómodos. No obstante, Diego había preparado los números con cuidado y demostró que la restauración, aunque más costosa a corto plazo, generaría beneficios sostenidos durante décadas.",
      "Aun así, la decisión final no dependía únicamente de los números. El Ayuntamiento convocó una audiencia pública para que los vecinos opinaran sobre el futuro del teatro, y Diego, contra el consejo de su jefe, decidió asistir para exponer su proyecto directamente ante la comunidad.",
      "La sala se llenó de vecinos mayores que recordaban haber asistido a bodas, conciertos y funciones escolares en aquel escenario, y también de jóvenes que jamás habían pisado el edificio pero que se emocionaron al ver las fotografías antiguas que Diego proyectó en la pantalla. Una anciana se levantó para contar que allí había conocido a su difunto esposo, y su testimonio conmovió a toda la sala.",
      "Cuando llegó su turno de hablar, Diego sintió que las manos le temblaban, pero se obligó a explicar con calma por qué creía que una ciudad no podía construir su futuro borrando por completo su pasado. Insistió en que un edificio no era solo ladrillo y piedra, sino un contenedor de recuerdos compartidos que, una vez destruido, jamás podría reconstruirse igual.",
      "La votación del concejo se retrasó varias semanas, durante las cuales Diego vivió con la incertidumbre de no saber si conservaría su empleo ni si su propuesta sería aceptada. Su jefe dejó de dirigirle la palabra directamente, y varios compañeros le advirtieron que se estaba jugando su futuro profesional por una causa que, según ellos, ya estaba perdida de antemano.",
      "Finalmente, el concejo aprobó, por un estrecho margen, la propuesta de restauración. La empresa constructora aceptó el proyecto revisado, más por presión pública que por convicción, y a Diego se le encargó dirigir personalmente las obras de rehabilitación, aunque su relación con la dirección quedó marcada para siempre por aquel episodio.",
      "Dos años después, en la reinauguración del Teatro Esperanza, Diego observó desde un rincón cómo cientos de personas entraban de nuevo bajo la cúpula pintada, algunas con lágrimas en los ojos. Comprendió entonces que, a veces, el verdadero trabajo de un arquitecto no consiste en construir algo nuevo, sino en tener el valor de defender lo que ya existe.",
    ],
    questions: [
      {
        question: "What was Diego's profession before the story's events?",
        options: ["A city council member", "An architect known for glass-and-steel buildings", "A theater actor", "A history teacher"],
        correctIndex: 1,
        explanation:
          "\"Diego había diseñado edificios de cristal y acero durante quince años.\"",
      },
      {
        question: "What personal connection did Diego have to the Teatro Esperanza?",
        options: ["He had performed there as a child", "He had gone there with his grandmother to see puppet shows", "He designed it himself", "His parents got married there"],
        correctIndex: 1,
        explanation:
          "\"Diego había ido allí de niño, de la mano de su abuela, a ver funciones de títeres.\"",
      },
      {
        question: "What did Diego discover about the theater's original architect?",
        options: ["She was famous and celebrated in her time", "She had to sign her plans with her husband's name because authorities rejected plans by women", "She never actually built the theater", "She was Diego's ancestor"],
        correctIndex: 1,
        explanation:
          "\"tuvo que firmar sus proyectos con el nombre de su marido porque las autoridades no aceptaban planos firmados por una mujer.\"",
      },
      {
        question: "What was the outcome of the council's vote?",
        options: ["The theater was demolished as planned", "The restoration proposal was approved by a narrow margin", "Diego was fired before the vote", "The vote was cancelled"],
        correctIndex: 1,
        explanation:
          "\"el concejo aprobó, por un estrecho margen, la propuesta de restauración.\"",
      },
    ],
  },
  {
    slug: "translator-forgotten-manuscript",
    level: "B2",
    title: "El manuscrito de la buhardilla",
    subtitle:
      "A literary translator discovers a lost manuscript that may rewrite a famous author's legacy.",
    paragraphs: [
      "Elena se ganaba la vida traduciendo novelas del inglés al español, un oficio que ejercía con la discreción de quien trabaja siempre a la sombra de otro nombre. Le gustaba pensar que su trabajo consistía en tender un puente invisible entre dos idiomas, aunque pocas veces alguien reparara en el esfuerzo que había detrás de cada frase bien lograda.",
      "Todo cambió cuando una editorial pequeña le encargó revisar los archivos personales de Julián Bravo, un escritor argentino fallecido treinta años atrás cuya obra, aunque respetada, nunca había alcanzado el reconocimiento que muchos consideraban merecido. La familia había decidido, finalmente, donar sus papeles a una fundación literaria, y Elena fue contratada para catalogarlos antes de que se archivaran definitivamente.",
      "En la buhardilla de la casa familiar, entre cajas cubiertas de polvo y revistas amarillentas, encontró un cuaderno encuadernado en cuero que no aparecía en ningún inventario previo. Al abrirlo, reconoció de inmediato la letra pequeña y apretada de Bravo, aunque el contenido no se parecía a nada de lo que había publicado en vida.",
      "Se trataba de una novela inédita, casi terminada, que narraba la historia de un exiliado político que regresaba a su país después de décadas para descubrir que la ciudad de su memoria ya no existía. Elena leyó las primeras páginas sentada en el suelo polvoriento, con el corazón acelerado, consciente de que tenía entre las manos algo que podía cambiar por completo la manera en que se entendía la obra del autor.",
      "Sin embargo, cuanto más avanzaba en la lectura, más dudas le surgían. El manuscrito contradecía, en varios pasajes, la imagen pública que Bravo había cultivado durante toda su vida, la de un escritor optimista y conciliador. Aquella novela, en cambio, revelaba un profundo desencanto político que él jamás había expresado abiertamente, ni siquiera en sus entrevistas más sinceras.",
      "Elena se enfrentó entonces a un dilema que no había anticipado. Si publicaba el hallazgo, podía consagrar definitivamente el nombre de Bravo entre los grandes autores del continente, pero también corría el riesgo de traicionar la imagen que su familia y sus lectores habían construido durante décadas, una imagen que quizás el propio autor había cuidado deliberadamente en vida.",
      "Decidió hablar con la hija del escritor, una mujer mayor que apenas recordaba fragmentos de la vida bohemia de su padre. Cuando le mostró el cuaderno, la mujer palideció y confesó que sabía de la existencia de aquel texto, pero que su padre le había pedido expresamente, antes de morir, que nunca se publicara.",
      "\"Decía que ya había dicho demasiado en esas páginas\", explicó la hija, con la voz quebrada, \"y que el mundo no estaba preparado para leer lo que de verdad pensaba\". Elena comprendió entonces que la decisión no le correspondía únicamente a ella, por muy tentador que resultara el hallazgo desde el punto de vista profesional.",
      "Durante semanas, Elena investigó el contexto histórico en el que Bravo había escrito la novela, un periodo de represión política durante el cual muchos de sus amigos habían sido encarcelados o exiliados. Comprendió que el silencio del autor no había sido cobardía, sino una forma de protección, tanto para sí mismo como para quienes aparecían disimuladamente retratados en la trama.",
      "Finalmente, propuso una solución intermedia: la fundación conservaría el manuscrito en su archivo, accesible únicamente para investigadores académicos, sin publicarlo comercialmente, respetando así la voluntad del autor sin negar por completo su existencia a la posteridad. La hija de Bravo aceptó aliviada, agradecida de que alguien hubiera tomado en serio los deseos de su padre.",
      "Elena tradujo al inglés, con permiso especial, un breve fragmento para un artículo académico que ella misma firmó, el primer trabajo publicado bajo su propio nombre después de años de traducir bajo la sombra de otros autores. El texto causó cierto revuelo entre los críticos, que empezaron a reconsiderar la figura de Bravo bajo una luz distinta.",
      "Años después, cuando le preguntaban sobre el episodio, Elena solía responder que había aprendido algo que ninguna facultad de traducción le había enseñado: que hay silencios que merecen tanto respeto como las palabras, y que el verdadero oficio de traducir consiste, a veces, en saber cuándo no traducir.",
    ],
    questions: [
      {
        question: "What was Elena's profession?",
        options: ["A novelist", "A literary translator", "A librarian", "A journalist"],
        correctIndex: 1,
        explanation:
          "\"Elena se ganaba la vida traduciendo novelas del inglés al español.\"",
      },
      {
        question: "What did Elena find in the attic?",
        options: ["Letters from Bravo's readers", "An unpublished, nearly finished novel in Bravo's handwriting", "A diary belonging to Bravo's wife", "Photographs from Bravo's youth"],
        correctIndex: 1,
        explanation:
          "\"Se trataba de una novela inédita, casi terminada... reconoció de inmediato la letra pequeña y apretada de Bravo.\"",
      },
      {
        question: "Why had Bravo asked that the manuscript never be published?",
        options: ["He thought it was poorly written", "He felt he had already said too much and the world wasn't ready for his true thoughts", "He wanted to rewrite it first", "He was embarrassed about grammatical errors"],
        correctIndex: 1,
        explanation:
          "\"Decía que ya había dicho demasiado en esas páginas... y que el mundo no estaba preparado para leer lo que de verdad pensaba.\"",
      },
      {
        question: "What compromise did Elena propose?",
        options: ["To publish the novel immediately as a bestseller", "To destroy the manuscript entirely", "To keep it in the archive for academic researchers only, without commercial publication", "To sell it to the highest bidder"],
        correctIndex: 2,
        explanation:
          "\"la fundación conservaría el manuscrito en su archivo, accesible únicamente para investigadores académicos, sin publicarlo comercialmente.\"",
      },
    ],
  },
  {
    slug: "small-town-doctor-dilemma",
    level: "B2",
    title: "La única médica del pueblo",
    subtitle:
      "A rural doctor must weigh personal risk and professional duty when a mysterious illness spreads through her village.",
    paragraphs: [
      "La doctora Rosa Aguilar era, desde hacía doce años, la única médica de Piedrablanca, un pueblo de apenas cuatrocientos habitantes encaramado entre montañas donde el hospital más cercano quedaba a dos horas de coche por una carretera que en invierno solía cerrarse por la nieve. Había llegado allí recién graduada, con la intención de quedarse solo un par de años, pero el pueblo, con su lentitud y su gente, había terminado por atraparla.",
      "Todo empezó un martes de octubre, cuando tres vecinos acudieron a su consulta con fiebre alta, dolores musculares y una tos seca que no cedía con los remedios habituales. Rosa, acostumbrada a resfriados comunes y a alguna que otra fractura de tobillo, sintió una inquietud que no pudo disimular ante sus pacientes.",
      "Al cabo de una semana, el número de casos se había duplicado, y entre los afectados figuraban dos ancianos con enfermedades previas cuyo estado empeoraba con rapidez preocupante. Rosa se puso en contacto con las autoridades sanitarias de la capital, que le recomendaron enviar a los casos más graves al hospital regional, pero la carretera llevaba días cerrada por un temporal que nadie había previsto.",
      "Su padre, Ernesto, de setenta y ocho años y con el corazón delicado, vivía con ella desde que había enviudado. Rosa sabía que, si el virus llegaba a su propia casa, las probabilidades de que su padre lo superase sin complicaciones no eran precisamente alentadoras, y aquel temor personal se mezclaba, de manera incómoda, con su responsabilidad hacia el resto del pueblo.",
      "Para complicar aún más la situación, esa misma semana Rosa había recibido una oferta de trabajo de un hospital privado en la capital, con un sueldo tres veces superior al que ganaba en Piedrablanca y horarios que, por primera vez en años, le permitirían tener una vida fuera de la consulta. Debía dar una respuesta antes de que terminara el mes.",
      "Decidió, sin embargo, posponer cualquier decisión personal hasta controlar el brote. Organizó un pequeño centro de aislamiento en el antiguo local de la cooperativa agrícola, reclutó a dos vecinas con formación en enfermería para que la ayudaran, y estableció un protocolo estricto de higiene que muchos vecinos, acostumbrados a la vida comunitaria del pueblo, al principio recibieron con resistencia.",
      "Hubo quien se negó a aislarse, alegando que necesitaba trabajar el campo antes de que llegara el frío definitivo, y Rosa tuvo que emplear tanto paciencia como firmeza para convencer a esas familias de que el riesgo, aunque invisible, era real. En más de una ocasión discutió acaloradamente con vecinos que la conocían desde hacía años y que ahora ponían en duda su criterio profesional.",
      "La noche en que su padre empezó a tener fiebre, Rosa sintió que el mundo se le venía encima. Lo instaló en la habitación más ventilada de la casa, le administró los cuidados que había aprendido a dar a decenas de pacientes esa misma semana, y pasó la noche entera despierta, comprobando su temperatura cada hora, incapaz de separar por completo a la médica de la hija.",
      "Por fortuna, la fiebre de Ernesto cedió al tercer día, aunque la experiencia dejó en Rosa una fatiga que no era solo física. Aquella noche comprendió, con una claridad que la sorprendió, cuánto le importaba realmente aquel pueblo y cuánto se había equivocado al considerar la oferta de la capital como una simple mejora salarial.",
      "Con el paso de las semanas, el brote empezó a remitir gracias a las medidas que Rosa había impuesto, aunque no sin costo: dos ancianos del pueblo no sobrevivieron, y su pérdida se sintió con la intensidad propia de una comunidad tan pequeña que todos se conocían por su nombre de pila.",
      "En la asamblea vecinal que se celebró para agradecer su labor, varios vecinos, incluidos algunos de los que más se habían resistido al principio, le pidieron disculpas por sus dudas y le expresaron un reconocimiento que ella no supo cómo recibir sin emocionarse. Rosa comprendió entonces que aquel vínculo, forjado en la dificultad, no tenía equivalente en ningún sueldo.",
      "Semanas después, llamó al hospital de la capital para rechazar la oferta. Colgó el teléfono con una sensación de alivio genuino y, esa misma tarde, mientras caminaba hacia la consulta bajo la primera nevada del invierno, pensó que algunos médicos salvan vidas con tratamientos, y otros, como ella, simplemente deciden quedarse.",
    ],
    questions: [
      {
        question: "How long had Dra. Rosa been the only doctor in Piedrablanca?",
        options: ["Two years", "Twelve years", "Twenty years", "Six months"],
        correctIndex: 1,
        explanation:
          "\"era, desde hacía doce años, la única médica de Piedrablanca.\"",
      },
      {
        question: "What personal dilemma complicated Rosa's handling of the outbreak?",
        options: ["She had a job offer from a private hospital in the capital", "She was pregnant", "She wanted to become mayor", "She had lost her medical license"],
        correctIndex: 0,
        explanation:
          "\"esa misma semana Rosa había recibido una oferta de trabajo de un hospital privado en la capital.\"",
      },
      {
        question: "What happened to Rosa's father during the outbreak?",
        options: ["He was evacuated to the city", "He developed a fever but recovered by the third day", "He died from the illness", "He refused treatment"],
        correctIndex: 1,
        explanation:
          "\"la fiebre de Ernesto cedió al tercer día.\"",
      },
      {
        question: "What did Rosa decide at the end of the story?",
        options: ["To accept the city job", "To reject the city job offer and stay in the village", "To retire from medicine", "To move her father to the city"],
        correctIndex: 1,
        explanation:
          "\"llamó al hospital de la capital para rechazar la oferta.\"",
      },
    ],
  },
  {
    slug: "siblings-dividing-inheritance",
    level: "B2",
    title: "La casa de las tres ventanas",
    subtitle:
      "Three siblings must sort through their late mother's house and decide what to keep, sell, or let go.",
    paragraphs: [
      "Cuando murió su madre, Clara, Andrés y Beatriz se encontraron, por primera vez en años, reunidos bajo el mismo techo: la vieja casa de tres ventanas en la calle del Olivo, donde habían crecido y que ahora debían vaciar antes de ponerla en venta. Ninguno de los tres había imaginado que aquella tarea, en apariencia sencilla, removería tantos recuerdos y tantas diferencias que llevaban años disimulando bajo la cortesía familiar.",
      "Beatriz, la mayor, había asumido desde siempre el papel de organizadora, y llegó con cajas etiquetadas y una lista de tareas que pretendía completar en un solo fin de semana. Andrés, el hermano del medio, llegó tarde y de mal humor, todavía resentido porque, según él, había sido el único que había cuidado de su madre durante los últimos años sin recibir ayuda de sus hermanos.",
      "Clara, la menor, se limitó al principio a observar, incapaz de decidir si le apenaba más la muerte de su madre o la tensión evidente entre sus hermanos. Recorrió la casa despacio, tocando los muebles como quien busca reconocer algo que ya empieza a desvanecerse, y se detuvo largo rato frente al viejo piano vertical que nadie en la familia sabía tocar realmente bien.",
      "La primera discusión estalló por ese mismo piano. Beatriz insistía en venderlo, argumentando que ocupaba demasiado espacio y que ninguno de ellos tenía sitio en su casa para guardarlo; Andrés, en cambio, defendía conservarlo, alegando que su madre había pasado horas tocándolo cada tarde, aunque nunca llegara a dominar más de tres canciones.",
      "Clara propuso, para sorpresa de ambos, quedárselo ella misma, a pesar de que vivía en un apartamento pequeño donde apenas cabría. No sabía explicar del todo por qué le importaba tanto aquel instrumento desafinado, salvo que, cada vez que cerraba los ojos, todavía podía escuchar a su madre tocando la misma melodía imperfecta de siempre.",
      "Mientras vaciaban el armario del dormitorio principal, encontraron una caja de metal cerrada con llave que ninguno reconocía. Tras buscar durante una hora, Beatriz encontró la llave escondida dentro de un jarrón de la cocina, y al abrir la caja descubrieron un paquete de cartas escritas por un hombre llamado Tomás, fechadas décadas antes de que su madre conociera a su padre.",
      "Las cartas revelaban una historia de amor juvenil, interrumpida por circunstancias que las cartas no explicaban del todo, quizás la guerra, quizás la distancia, quizás simplemente la vida. Los tres hermanos leyeron los fragmentos en silencio, turnándose las hojas amarillentas, descubriendo una versión de su madre que ninguno había conocido: joven, enamorada, con sueños que quizás nunca llegaron a cumplirse del todo.",
      "El hallazgo, lejos de dividirlos aún más, los unió de una manera inesperada. Andrés admitió, con la voz quebrada, que siempre había sospechado que su madre guardaba una tristeza que nunca compartía del todo con ellos, y Beatriz reconoció que quizás había sido demasiado dura al insistir en vender rápido la casa, sin darles tiempo a procesar el duelo.",
      "Aquella noche, los tres se sentaron en el porche con una botella de vino que encontraron en la despensa, y por primera vez en mucho tiempo hablaron sin discutir, recordando anécdotas de su infancia, riendo de las manías de su madre, llorando también un poco, sin que nadie sintiera vergüenza por ello.",
      "Decidieron, finalmente, repartirse los objetos según lo que cada uno realmente valoraba, más allá de su precio: Beatriz se quedó con la vajilla de porcelana que su madre solo usaba en Navidad, Andrés con las herramientas del jardín, cuyo cuidado ya había heredado de ella, y Clara, como había propuesto desde el principio, con el piano desafinado.",
      "Vendieron la casa dos meses después a una pareja joven que, según les contaron, planeaba criar allí a sus hijos, y aunque a los tres se les hizo un nudo en la garganta al entregar las llaves, sintieron también un extraño alivio, como si hubieran cumplido con un ritual necesario antes de poder seguir adelante cada uno por su lado.",
      "Clara instaló el piano en su pequeño salón, apretujado entre el sofá y la ventana, y aunque jamás aprendió a tocarlo mejor que su madre, de vez en cuando pulsaba las mismas teclas desafinadas de siempre, no para hacer música, sino para sentir, aunque fuera por un instante, que su madre seguía un poco presente en la habitación.",
    ],
    questions: [
      {
        question: "What event brings the three siblings together?",
        options: ["A wedding", "Their mother's death and the need to empty her house", "A birthday party", "Their father's retirement"],
        correctIndex: 1,
        explanation:
          "\"Cuando murió su madre, Clara, Andrés y Beatriz se encontraron... reunidos... que ahora debían vaciar antes de ponerla en venta.\"",
      },
      {
        question: "What did the siblings first argue about?",
        options: ["Who would get the house", "What to do with their mother's old piano", "Who paid for the funeral", "Selling the car"],
        correctIndex: 1,
        explanation:
          "\"La primera discusión estalló por ese mismo piano.\"",
      },
      {
        question: "What did the siblings find in a locked metal box?",
        options: ["Money and jewelry", "Old love letters from a man named Tomás written before their mother met their father", "Their mother's diary about them", "Legal documents about the house"],
        correctIndex: 1,
        explanation:
          "\"descubrieron un paquete de cartas escritas por un hombre llamado Tomás, fechadas décadas antes de que su madre conociera a su padre.\"",
      },
      {
        question: "Who ended up keeping the piano?",
        options: ["Beatriz", "Andrés", "Clara", "They sold it"],
        correctIndex: 2,
        explanation:
          "\"Clara, como había propuesto desde el principio, con el piano desafinado.\"",
      },
    ],
  },
  {
    slug: "journalist-local-corruption",
    level: "B2",
    title: "El precio del silencio",
    subtitle:
      "A local journalist risks her career to expose a corruption scheme tied to a town's water contracts.",
    paragraphs: [
      "Valeria llevaba cinco años escribiendo para El Faro, el pequeño periódico local de Montegrís, cubriendo sobre todo fiestas municipales, resultados deportivos y alguna que otra inauguración de obras públicas. Nunca había imaginado que un simple comentario, escuchado por casualidad en la cola del supermercado, la llevaría a investigar el asunto más peligroso de su carrera.",
      "Una vecina se quejaba, en voz baja pero indignada, de que la factura del agua había subido de nuevo, a pesar de que el alcalde había prometido, en su última campaña, que la privatización del servicio abarataría los costos para las familias. Aquel comentario, aparentemente trivial, despertó en Valeria una curiosidad que no la dejó tranquila durante días.",
      "Empezó a revisar los archivos públicos del ayuntamiento, buscando el contrato original firmado entre el municipio y la empresa Aguavista, la compañía que gestionaba el suministro desde hacía tres años. Descubrió, para su sorpresa, que varios documentos clave habían sido clasificados como confidenciales, algo poco habitual para un contrato de servicios públicos.",
      "A través de un antiguo compañero de universidad que ahora trabajaba en la administración regional, consiguió acceso a una copia del contrato completo, en el que encontró una cláusula que permitía a Aguavista subir las tarifas cada seis meses sin necesidad de aprobación municipal, siempre que alegara un aumento en los costos de mantenimiento.",
      "Más inquietante aún resultó descubrir que el hermano del alcalde figuraba como accionista minoritario de una empresa subcontratada por Aguavista para las obras de mantenimiento, un dato que ningún medio había señalado hasta entonces y que sugería un conflicto de intereses evidente.",
      "Cuando Valeria le mostró sus hallazgos a su director, este se mostró visiblemente nervioso y le advirtió que el periódico dependía en gran parte de la publicidad institucional del ayuntamiento, insinuando, sin decirlo del todo abiertamente, que publicar aquella información podría poner en riesgo la supervivencia del propio medio.",
      "Valeria pasó varias noches debatiéndose entre la prudencia y su sentido del deber profesional. Sabía que, si publicaba el artículo sin el respaldo de su director, se arriesgaba a perder su empleo, pero también sentía que callar la convertiría en cómplice de algo que afectaba directamente al bolsillo de vecinos que apenas llegaban a fin de mes.",
      "Decidió buscar corroboración adicional antes de dar el paso definitivo. Contactó a un antiguo empleado de Aguavista, despedido meses atrás, que aceptó hablar con ella bajo condición de anonimato y que confirmó, con detalles precisos, cómo se inflaban los costos de mantenimiento para justificar las subidas de tarifa.",
      "Con las pruebas reunidas, Valeria redactó el artículo con un cuidado casi obsesivo, verificando cada dato, citando cada documento, consciente de que un solo error podría dar al alcalde motivos legales para desacreditar toda la investigación. Cuando se lo entregó a su director, este tardó dos días enteros en darle una respuesta.",
      "Finalmente, el director accedió a publicarlo, aunque insistió en que se incluyera también la versión oficial del ayuntamiento, que por supuesto negó cualquier irregularidad. El artículo se publicó un jueves por la mañana, y para el mediodía ya se había compartido por todo el pueblo, generando una indignación que Valeria no había anticipado del todo.",
      "El alcalde intentó, sin éxito, presionar al periódico para que se retractara, pero la evidencia documental resultó demasiado sólida para ignorarla. Semanas después, la fiscalía regional abrió una investigación oficial sobre el contrato con Aguavista, y aunque el proceso judicial se prolongaría durante meses, el simple hecho de que se hubiera iniciado representaba una victoria significativa.",
      "Valeria recibió, en los días siguientes, tanto amenazas anónimas como mensajes de agradecimiento de vecinos que jamás había conocido personalmente. No se consideraba una heroína, pero por primera vez en su carrera sintió que su trabajo había servido para algo más que llenar páginas: había servido para que la verdad, aunque incómoda, saliera finalmente a la luz.",
    ],
    questions: [
      {
        question: "What triggered Valeria's investigation?",
        options: ["An anonymous tip sent to the newspaper", "Overhearing a neighbor complain about rising water bills at the supermarket", "A press conference by the mayor", "A leaked document mailed to her home"],
        correctIndex: 1,
        explanation:
          "\"Una vecina se quejaba... de que la factura del agua había subido de nuevo.\"",
      },
      {
        question: "What conflict of interest did Valeria discover?",
        options: ["The mayor's brother was a minority shareholder in a company subcontracted by Aguavista", "The mayor owned Aguavista outright", "Valeria's editor was bribed", "The water company was foreign-owned"],
        correctIndex: 0,
        explanation:
          "\"el hermano del alcalde figuraba como accionista minoritario de una empresa subcontratada por Aguavista.\"",
      },
      {
        question: "Why was Valeria's director initially hesitant to publish the story?",
        options: ["He didn't believe the evidence", "The newspaper depended heavily on institutional advertising from the town hall", "He was friends with the mayor", "He thought it wasn't newsworthy"],
        correctIndex: 1,
        explanation:
          "\"el periódico dependía en gran parte de la publicidad institucional del ayuntamiento.\"",
      },
      {
        question: "What was the ultimate result of the article's publication?",
        options: ["Nothing happened", "The regional prosecutor's office opened an official investigation into the contract", "Valeria was fired", "The mayor resigned immediately"],
        correctIndex: 1,
        explanation:
          "\"la fiscalía regional abrió una investigación oficial sobre el contrato con Aguavista.\"",
      },
    ],
  },
  {
    slug: "musician-two-paths",
    level: "B2",
    title: "Dos caminos, una guitarra",
    subtitle:
      "A talented guitarist must choose between a stable orchestra position and a risky chance at solo stardom.",
    paragraphs: [
      "Iván llevaba tocando la guitarra clásica desde los seis años, cuando su abuelo, un aficionado sin formación pero con un oído excelente, le regaló su primer instrumento y le enseñó, con paciencia infinita, los acordes básicos de unas canciones que ya nadie recordaba. Veinte años después, aquella pasión infantil se había convertido en una carrera prometedora, aunque todavía incierta.",
      "Recién terminado el conservatorio, recibió dos ofertas casi al mismo tiempo, como si el destino hubiera decidido ponerlo a prueba deliberadamente. Por un lado, la Orquesta Sinfónica Nacional le ofrecía un puesto fijo como guitarrista de refuerzo en producciones especiales, con un sueldo modesto pero estable y la seguridad de un contrato indefinido.",
      "Por otro lado, un pequeño sello discográfico independiente le proponía grabar un álbum propio de composiciones originales, mezclando la técnica clásica con influencias del flamenco contemporáneo, y salir de gira durante seis meses por salas pequeñas de toda Latinoamérica. El riesgo era evidente: sin garantía de ingresos fijos y con la posibilidad real de que el proyecto no funcionara.",
      "Su familia, especialmente su madre, insistía en que aceptara el puesto en la orquesta. \"Con la música nunca se sabe\", le repetía, \"pero un contrato fijo es un contrato fijo\". Iván entendía la preocupación de su madre, que lo había visto pasar años de estrecheces económicas mientras estudiaba, pero algo dentro de él se resistía a conformarse con la seguridad si eso significaba renunciar a expresar su propia voz artística.",
      "Habló largamente con su antiguo profesor de composición, un hombre ya mayor que había pasado toda su vida en orquestas sin arrepentimiento, pero que también reconocía haber dejado de lado, hacía décadas, un proyecto personal similar al que ahora se le presentaba a Iván. \"No te digo qué elegir\", le dijo, \"pero pregúntate qué recordarás con más pesar dentro de treinta años: el riesgo que tomaste o el que dejaste pasar\".",
      "Durante semanas, Iván pospuso la decisión, incapaz de decantarse completamente por ninguna de las dos opciones. Grabó, casi a escondidas, tres canciones de su propuesta de álbum en el pequeño estudio de un amigo, solo para comprobar si el proyecto sonaba tan bien en la práctica como en su imaginación.",
      "El resultado lo convenció de que aquellas composiciones tenían algo genuino, algo que no había sentido al interpretar, por más veces que lo hubiera hecho con maestría, las partituras de otros compositores en las orquestas del conservatorio. Sin embargo, la idea de decepcionar a su familia y de renunciar a la seguridad económica seguía pesándole enormemente.",
      "Decidió proponer un compromiso poco convencional: solicitó a la orquesta un aplazamiento de seis meses antes de incorporarse, alegando compromisos previos, con la esperanza de que aceptaran esperarlo. Para su sorpresa, el director de la orquesta, lejos de negarse, le confesó que él mismo, de joven, había hecho algo parecido antes de asentarse definitivamente en la vida orquestal.",
      "Con el aplazamiento concedido, Iván se lanzó a grabar el álbum con una mezcla de entusiasmo y ansiedad que no había sentido nunca antes. Las giras por salas pequeñas resultaron agotadoras, con noches de hoteles baratos y públicos que a veces apenas llenaban la mitad del aforo, pero también con momentos de conexión genuina con el público que ninguna partitura orquestal le había proporcionado jamás.",
      "A mitad de la gira, un crítico influyente escribió una reseña elogiosa sobre su álbum, destacando precisamente la fusión entre técnica clásica y sensibilidad flamenca que Iván había cultivado con tanto cuidado. Aquella reseña le abrió puertas que antes le parecían inalcanzables, incluyendo la invitación a tocar en un festival internacional de renombre.",
      "Al finalizar los seis meses acordados, Iván tuvo que tomar la decisión definitiva. Su carrera solista, aunque todavía modesta, mostraba señales claras de crecimiento, y aunque significaba renunciar a la estabilidad que tanto tranquilizaba a su madre, decidió declinar finalmente la oferta de la orquesta.",
      "Su madre, al principio decepcionada, terminó por asistir a uno de sus conciertos meses después, y al verlo interpretar sus propias composiciones ante un público entregado, comprendió que la verdadera seguridad de su hijo no residía en un contrato, sino en la certeza tranquila de estar haciendo exactamente lo que había nacido para hacer.",
    ],
    questions: [
      {
        question: "What two offers did Iván receive after finishing the conservatory?",
        options: ["A teaching job and a recording contract", "A fixed position in the National Symphony Orchestra and a chance to record a solo album with an independent label", "Two orchestra positions in different cities", "A film score job and a wedding band job"],
        correctIndex: 1,
        explanation:
          "\"la Orquesta Sinfónica Nacional le ofrecía un puesto fijo... un pequeño sello discográfico independiente le proponía grabar un álbum propio.\"",
      },
      {
        question: "What did Iván's old composition professor tell him?",
        options: ["To always choose stability", "To ask himself which choice he'd regret more in thirty years", "To quit music altogether", "To take both offers simultaneously"],
        correctIndex: 1,
        explanation:
          "\"pregúntate qué recordarás con más pesar dentro de treinta años: el riesgo que tomaste o el que dejaste pasar.\"",
      },
      {
        question: "How did the orchestra's director respond to Iván's request for a six-month delay?",
        options: ["He refused and withdrew the offer", "He granted it, admitting he had done something similar when young", "He fired Iván on the spot", "He reported Iván to the union"],
        correctIndex: 1,
        explanation:
          "\"el director de la orquesta... le confesó que él mismo, de joven, había hecho algo parecido.\"",
      },
      {
        question: "What did Iván ultimately decide?",
        options: ["He accepted the orchestra position", "He declined the orchestra offer to continue his solo career", "He gave up music entirely", "He joined a different orchestra"],
        correctIndex: 1,
        explanation:
          "\"decidió declinar finalmente la oferta de la orquesta.\"",
      },
    ],
  },
  {
    slug: "teacher-last-year",
    level: "B2",
    title: "El último curso",
    subtitle:
      "A veteran teacher confronts change and legacy during her final year in the classroom.",
    paragraphs: [
      "Amparo llevaba treinta y ocho años enseñando literatura en el instituto público de su ciudad, tantos que ya había dado clase a los hijos de algunos de sus primeros alumnos. Aquel curso, sin embargo, sería el último: había decidido jubilarse en junio, y la certeza de la fecha límite le provocaba una mezcla extraña de alivio y melancolía que no sabía bien cómo gestionar.",
      "El nuevo director del centro, un hombre joven recién llegado de la administración regional, insistía en modernizar los métodos de enseñanza, sustituyendo los libros de texto por tabletas y promoviendo evaluaciones basadas en proyectos digitales en lugar de los exámenes tradicionales que Amparo había perfeccionado durante décadas. Ella no se oponía por principio al cambio, pero sentía que aquellas reformas, impuestas con prisa, no siempre respetaban lo que de verdad funcionaba en el aula.",
      "Entre sus alumnos de aquel último curso destacaba, por razones equivocadas, un chico llamado Rubén, que apenas prestaba atención en clase y que, según los rumores del claustro, atravesaba serias dificultades familiares desde que sus padres se habían separado meses atrás. Amparo, lejos de rendirse con él como habían hecho ya varios de sus colegas, decidió dedicarle una atención especial, aunque el chico respondía casi siempre con indiferencia o sarcasmo.",
      "Una tarde, revisando los cuadernos de la clase, encontró entre las páginas de Rubén un poema breve, escrito con una sensibilidad que contrastaba enormemente con su comportamiento habitual. Los versos hablaban, sin nombrarlo directamente, de la sensación de sentirse invisible en la propia casa, y Amparo comprendió que aquel muchacho escondía, tras su actitud desafiante, una tristeza profunda que nadie parecía haber notado.",
      "Decidió, sin decírselo a nadie del claustro, dedicar parte de sus clases a un pequeño proyecto de escritura creativa, animando a todos los alumnos a expresar por escrito emociones que rara vez compartían en voz alta. El director, al enterarse, se mostró escéptico al principio, pues aquel proyecto no encajaba con el currículo digital que él mismo había diseñado.",
      "Sin embargo, cuando Amparo le mostró algunos de los textos producidos por sus alumnos, incluido, con permiso de Rubén, el poema que tanto la había conmovido, el director guardó silencio durante un buen rato antes de admitir que quizás había subestimado el valor de ciertos métodos que él mismo consideraba anticuados.",
      "Con el paso de los meses, Rubén empezó a mostrar un interés inesperado en la literatura, participando en clase con comentarios que sorprendían tanto a Amparo como a sus propios compañeros. No se trataba de una transformación milagrosa, pues seguía teniendo días difíciles, pero la chispa que Amparo había detectado en aquel poema parecía, poco a poco, encontrar espacio para crecer.",
      "Amparo, por su parte, empezó a preguntarse si no estaría cometiendo un error al aferrarse tanto a sus métodos tradicionales, y decidió incorporar, con cautela, algunas de las herramientas digitales que el director proponía, siempre que sirvieran para profundizar en la comprensión de los textos y no simplemente para sustituir el esfuerzo por la comodidad.",
      "La convivencia entre generaciones distintas de docentes, representada en aquel pulso silencioso entre Amparo y el director, terminó por convertirse en una colaboración inesperadamente fructífera, en la que ambos aprendieron a ceder sin renunciar a lo esencial de sus respectivas convicciones pedagógicas.",
      "Llegó el mes de junio, y con él la última clase de Amparo antes de su jubilación definitiva. Sus alumnos, sin que ella lo supiera, habían preparado una pequeña sorpresa: cada uno leyó en voz alta un breve fragmento escrito durante el curso, una suerte de antología improvisada que resumía, mejor que cualquier discurso, lo que aquel proyecto había significado para ellos.",
      "Rubén fue el último en leer, y su voz, generalmente apagada, sonó firme mientras compartía un texto en el que agradecía, sin dramatismo pero con sinceridad evidente, haber tenido una profesora que se había fijado en él cuando nadie más lo hacía. Amparo tuvo que contener las lágrimas frente a toda la clase, algo que no recordaba haber hecho en sus treinta y ocho años de carrera.",
      "Al salir del instituto aquella tarde, cargando una caja con los objetos personales acumulados durante décadas, Amparo se detuvo un momento en el patio para observar el edificio donde había pasado la mayor parte de su vida adulta. Sintió que se marchaba, no con la sensación de haber terminado algo, sino con la certeza tranquila de haber sembrado semillas cuyo fruto probablemente nunca llegaría a ver del todo, y que precisamente por eso merecían la pena.",
    ],
    questions: [
      {
        question: "How many years had Amparo been teaching?",
        options: ["Fifteen", "Twenty", "Thirty-eight", "Fifty"],
        correctIndex: 2,
        explanation:
          "\"Amparo llevaba treinta y ocho años enseñando literatura.\"",
      },
      {
        question: "What did Amparo discover in Rubén's notebook?",
        options: ["A failing test", "A short poem revealing hidden sadness about feeling invisible at home", "A note insulting her", "A drawing of the school"],
        correctIndex: 1,
        explanation:
          "\"encontró entre las páginas de Rubén un poema breve... hablaban... de la sensación de sentirse invisible en la propia casa.\"",
      },
      {
        question: "How did the new director initially react to Amparo's creative writing project?",
        options: ["He enthusiastically endorsed it immediately", "He was skeptical because it didn't fit his digital curriculum", "He banned it outright", "He asked to co-teach it"],
        correctIndex: 1,
        explanation:
          "\"El director, al enterarse, se mostró escéptico al principio, pues aquel proyecto no encajaba con el currículo digital.\"",
      },
      {
        question: "What happened on Amparo's last day of class?",
        options: ["Nothing special happened", "Students read aloud pieces they had written during the course, including Rubén's", "She was fired", "The director cancelled her retirement"],
        correctIndex: 1,
        explanation:
          "\"cada uno leyó en voz alta un breve fragmento escrito durante el curso.\"",
      },
    ],
  },
  {
    slug: "farmer-climate-change",
    level: "B2",
    title: "La tierra que cambia",
    subtitle:
      "A farmer must decide whether to abandon his family's traditional crop as drought reshapes the land.",
    paragraphs: [
      "Joaquín había heredado, junto con las tierras de su padre, una manera de entender la agricultura que se remontaba a generaciones: sembrar trigo en otoño, cosecharlo en verano, confiar en que las lluvias llegaran cuando debían llegar. Durante años, aquel ciclo se había repetido con la regularidad tranquilizadora de una costumbre asentada, hasta que el clima, poco a poco, dejó de cumplir su parte del acuerdo.",
      "Los últimos cinco veranos habían sido los más secos que se recordaban en la comarca, y el pozo que abastecía la finca familiar apenas daba ya la mitad del agua que solía dar una década atrás. Joaquín observaba, cada vez con mayor preocupación, cómo las espigas de trigo se marchitaban antes de tiempo, incapaz de encontrar una solución que no implicara sacrificios importantes.",
      "Un ingeniero agrónomo, contratado por la cooperativa local, le sugirió durante una visita que considerara sustituir parte del cultivo de trigo por almendros y otras variedades más resistentes a la sequía, además de instalar un sistema de riego por goteo alimentado con paneles solares que reduciría considerablemente el consumo de agua y energía.",
      "Su padre, Fermín, ya jubilado pero todavía muy presente en las decisiones de la finca, recibió la propuesta con un escepticismo que rozaba la indignación. \"Aquí siempre se ha sembrado trigo\", repetía, golpeando el suelo con el bastón, \"y no seré yo quien vea cómo mi hijo cambia lo que su abuelo construyó con sus propias manos\".",
      "Joaquín entendía el apego de su padre a la tradición, pero también sabía, por los datos que el ingeniero le había mostrado, que insistir en el trigo bajo aquellas condiciones climáticas equivalía, a mediano plazo, a condenar la finca a la ruina. La disyuntiva lo mantenía despierto por las noches: honrar el pasado o asegurar el futuro, sin encontrar una manera clara de conciliar ambas cosas.",
      "Decidió, como primer paso prudente, dedicar solo una parte de las tierras al experimento con almendros, conservando el resto para el trigo tradicional, con la esperanza de que los resultados le permitieran tomar una decisión más informada sin comprometer toda la finca de golpe. Fermín, aunque no del todo convencido, aceptó a regañadientes aquel compromiso.",
      "El primer año del experimento coincidió, irónicamente, con una de las peores sequías registradas en décadas. El trigo sembrado en la parte tradicional de la finca se perdió casi por completo, mientras que los almendros jóvenes, aunque exigentes en sus primeros meses, resistieron gracias al sistema de riego por goteo instalado con la ayuda de una subvención regional destinada a la adaptación climática.",
      "Fermín observó, con una mezcla de tristeza y asombro, cómo el campo de trigo se convertía en un páramo amarillento mientras la pequeña plantación de almendros, apenas unas hectáreas, se mantenía verde y vigorosa bajo el sol implacable del verano. No dijo nada durante días, pero Joaquín notó que su padre pasaba cada tarde caminando entre los almendros, observándolos con una atención que antes reservaba únicamente para el trigo.",
      "Una noche, mientras cenaban en silencio, Fermín rompió finalmente su mutismo: \"Quizás me equivoqué al pensar que amar esta tierra significaba negarme a que cambiara\". Joaquín, sorprendido por aquella confesión inesperada, comprendió que su padre no estaba renunciando a sus raíces, sino aprendiendo, con la dificultad propia de quien lleva toda una vida pensando de una manera, a adaptarse sin perder su identidad.",
      "Al año siguiente, ampliaron considerablemente la superficie dedicada a los almendros, aunque decidieron conservar una pequeña parcela de trigo, más simbólica que rentable, como homenaje a las generaciones anteriores de la familia. Aquel gesto, sugerido curiosamente por el propio Fermín, se convirtió en una especie de ritual anual que ambos cultivaban juntos cada otoño.",
      "La finca, reconvertida parcialmente, empezó a mostrar signos claros de recuperación económica, y varios vecinos de la comarca, enterados del éxito relativo del experimento, empezaron a acercarse a Joaquín para preguntarle sobre el sistema de riego y las variedades de almendro que había elegido, convirtiéndolo, sin buscarlo, en una especie de referente local para la adaptación agrícola.",
      "Una tarde de primavera, mientras padre e hijo revisaban juntos el sistema de riego bajo un cielo despejado, Fermín comentó, casi como si hablara consigo mismo, que quizás la verdadera tradición familiar no había sido nunca el trigo en sí, sino la capacidad de trabajar la tierra con el ingenio necesario para sobrevivir a lo que esta les fuera exigiendo con el paso del tiempo.",
    ],
    questions: [
      {
        question: "What crop had Joaquín's family traditionally grown?",
        options: ["Grapes", "Wheat", "Rice", "Corn"],
        correctIndex: 1,
        explanation:
          "\"sembrar trigo en otoño, cosecharlo en verano.\"",
      },
      {
        question: "What alternative did the agronomist suggest?",
        options: ["Abandoning farming entirely", "Replacing part of the wheat with almond trees and drip irrigation powered by solar panels", "Moving to a different region", "Growing only wheat but at night"],
        correctIndex: 1,
        explanation:
          "\"sustituir parte del cultivo de trigo por almendros... instalar un sistema de riego por goteo alimentado con paneles solares.\"",
      },
      {
        question: "What happened during the first year of the almond experiment?",
        options: ["Both crops failed", "The wheat failed in a severe drought while the young almond trees survived thanks to drip irrigation", "The almonds failed and the wheat thrived", "A flood destroyed everything"],
        correctIndex: 1,
        explanation:
          "\"El trigo sembrado en la parte tradicional de la finca se perdió casi por completo, mientras que los almendros jóvenes... resistieron.\"",
      },
      {
        question: "What did Fermín eventually conclude?",
        options: ["That farming should be abandoned", "That perhaps loving the land didn't mean refusing to let it change", "That his son was wrong to experiment", "That they should sell the farm"],
        correctIndex: 1,
        explanation:
          "\"Quizás me equivoqué al pensar que amar esta tierra significaba negarme a que cambiara.\"",
      },
    ],
  },
  {
    slug: "astronaut-return-ordinary-life",
    level: "B2",
    title: "La gravedad de lo cotidiano",
    subtitle:
      "An astronaut struggles to readjust to everyday life after months aboard the space station.",
    paragraphs: [
      "Lucía había pasado doscientos treinta y cuatro días a bordo de la estación espacial, flotando entre experimentos científicos y una ventanilla desde la que veía la Tierra girar con una belleza que ningún entrenamiento la había preparado para asimilar del todo. Sin embargo, nadie le había advertido con suficiente claridad lo difícil que resultaría regresar a la vida ordinaria una vez que sus pies volvieran a tocar el suelo.",
      "Los primeros días tras el aterrizaje los pasó en un centro médico, sometida a pruebas que evaluaban cómo la ingravidez había afectado sus huesos, sus músculos y hasta su sentido del equilibrio. Le costaba caminar en línea recta, y la simple tarea de sostener un vaso de agua sin derramarlo requería una concentración que la avergonzaba, ella que había maniobrado equipos de precisión a cientos de kilómetros de altura.",
      "Cuando por fin volvió a casa, junto a su esposo Martín y su hija de nueve años, Valentina, descubrió que la vida doméstica le resultaba, paradójicamente, más desconcertante que la vida en órbita. Las discusiones sobre qué cocinar para la cena, las facturas acumuladas, las tareas escolares de Valentina: todo aquello, que antes de su misión le parecía natural, ahora se le antojaba absurdamente complicado.",
      "Martín, que había asumido solo la crianza de Valentina durante los ocho meses de ausencia de Lucía, había desarrollado rutinas propias que funcionaban perfectamente sin ella, y aunque se alegraba sinceramente de su regreso, Lucía percibió, con cierta tristeza, que su presencia interrumpía un equilibrio familiar que se había formado en su ausencia.",
      "Valentina, por su parte, se mostraba distante con su madre, como si el tiempo transcurrido hubiera creado una distancia emocional que ni los abrazos ni las explicaciones lograban del todo cerrar. Una noche, mientras Lucía intentaba ayudarla con los deberes de matemáticas, la niña le espetó, sin maldad pero con una honestidad dolorosa: \"Papá me lo explica mejor\".",
      "Lucía comprendió entonces que su hazaña profesional, celebrada por medios de comunicación de todo el mundo, había tenido un costo silencioso en su vida familiar que nadie le había mencionado durante el entrenamiento previo a la misión. Empezó a asistir a terapia, algo que la agencia espacial recomendaba pero que ella, hasta entonces, había considerado innecesario para alguien entrenado para resistir situaciones extremas.",
      "Su terapeuta le explicó que muchos astronautas atravesaban un fenómeno conocido informalmente como \"síndrome del regreso\", una sensación de desorientación y pérdida de propósito al volver a una vida cuyas rutinas parecían insignificantes comparadas con la intensidad de la experiencia espacial. Aquella explicación, aunque no resolvía nada de inmediato, le proporcionó al menos un nombre para lo que sentía.",
      "Con paciencia, Lucía empezó a reconstruir su relación con Valentina a través de pequeños gestos cotidianos: recogerla del colegio, aunque Martín se ofreciera a hacerlo, ayudarla con los deberes aunque tardara más tiempo que su padre, sentarse simplemente a su lado mientras la niña dibujaba, sin exigir conversación ni cercanía inmediata.",
      "Poco a poco, aquellos gestos empezaron a dar frutos. Una tarde, mientras Lucía preparaba la cena, Valentina se acercó espontáneamente y le preguntó cómo se sentía flotar en el espacio, una pregunta que nunca antes le había formulado directamente. Lucía se sentó con ella en el suelo de la cocina y le describió, con todo el detalle que pudo, la sensación de ingravidez, el silencio absoluto, el miedo y la maravilla mezclados en cada instante.",
      "Aquella conversación marcó un punto de inflexión en su relación. Valentina empezó a hacerle más preguntas, a mostrar curiosidad genuina por la experiencia de su madre, y Lucía descubrió que compartir su historia, en lugar de simplemente intentar retomar la rutina anterior, era la manera más efectiva de reconstruir el vínculo que la distancia había debilitado.",
      "Con Martín, la reconstrucción resultó más lenta, pues ambos tuvieron que aprender a redefinir roles que habían cambiado durante su ausencia, negociando con paciencia quién se encargaba de qué, sin que ninguno de los dos sintiera que estaba siendo desplazado o ignorado en su propia casa.",
      "Meses después, cuando la agencia espacial le propuso a Lucía una nueva misión, esta vez de mayor duración, ella pidió tiempo para pensarlo, algo que nunca antes había hecho ante una oportunidad profesional de tal magnitud. Comprendió que, por primera vez en su carrera, la decisión no dependía únicamente de su ambición personal, sino de un equilibrio familiar que había costado reconstruir y que no estaba dispuesta a arriesgar sin medirlo cuidadosamente.",
    ],
    questions: [
      {
        question: "How many days had Lucía spent on the space station?",
        options: ["100", "234", "365", "50"],
        correctIndex: 1,
        explanation:
          "\"Lucía había pasado doscientos treinta y cuatro días a bordo de la estación espacial.\"",
      },
      {
        question: "What physical difficulty did Lucía experience after landing?",
        options: ["She couldn't see properly", "She had trouble walking straight and holding a glass of water without spilling it", "She lost her sense of smell", "She couldn't speak"],
        correctIndex: 1,
        explanation:
          "\"Le costaba caminar en línea recta, y la simple tarea de sostener un vaso de agua sin derramarlo requería una concentración.\"",
      },
      {
        question: "What did Valentina say that hurt Lucía?",
        options: ["\"I don't love you anymore\"", "\"Papá me lo explica mejor\" (Dad explains it better)", "\"Go back to space\"", "\"You're not my mother\""],
        correctIndex: 1,
        explanation:
          "\"Papá me lo explica mejor.\"",
      },
      {
        question: "What did Lucía do when offered a new, longer space mission?",
        options: ["She accepted immediately", "She asked for time to think it over, weighing her family's rebuilt balance", "She refused outright without thinking", "She asked Martín to decide for her"],
        correctIndex: 1,
        explanation:
          "\"ella pidió tiempo para pensarlo... no estaba dispuesta a arriesgar sin medirlo cuidadosamente.\"",
      },
    ],
  },
  {
    slug: "rower-comeback-injury",
    level: "B2",
    title: "Contra la corriente",
    subtitle:
      "An injured competitive rower fights to return to the national team before the qualifying regatta.",
    paragraphs: [
      "Nadia se rompió el hombro derecho un año antes de los Juegos Panamericanos, durante un entrenamiento rutinario en el que un movimiento mal calculado la hizo caer del bote hacia un lado con una violencia que ella misma no supo explicar después. El diagnóstico fue tajante: una lesión que requeriría cirugía y, según el médico, entre ocho y diez meses de recuperación completa.",
      "Aquella noticia llegó justo cuando Nadia atravesaba el mejor momento de su carrera como remera, tras haber conseguido meses antes su mejor marca personal en los dos mil metros individuales. La posibilidad de perderse la clasificación para el equipo nacional le resultaba tan dolorosa como la propia lesión física, quizás incluso más.",
      "Los primeros días después de la operación fueron los más difíciles. Nadia, acostumbrada a entrenar seis horas diarias, se veía reducida a ejercicios mínimos de fisioterapia, incapaz siquiera de levantar una taza de café sin sentir un dolor punzante que le recorría todo el brazo. La frustración la llevó, en más de una ocasión, a plantearse abandonar definitivamente el remo.",
      "Su entrenador, Óscar, un hombre que la había formado desde que tenía catorce años, se negó rotundamente a aceptar aquella posibilidad. \"Las lesiones se curan\", le repetía durante las sesiones de fisioterapia a las que la acompañaba casi a diario, \"pero el arrepentimiento de no haberlo intentado no se cura nunca\". Nadia, aunque escéptica al principio, encontró en aquella insistencia una motivación que no lograba generar por sí sola.",
      "La recuperación avanzó más lentamente de lo previsto, en parte porque Nadia, impaciente, forzaba los ejercicios más de lo recomendado, lo que en una ocasión le provocó una inflamación que retrasó el proceso casi tres semanas. Aquel episodio le enseñó, a la fuerza, una lección de paciencia que ningún entrenamiento físico le había inculcado hasta entonces.",
      "Mientras tanto, la fecha límite para la clasificación al equipo nacional se acercaba inexorablemente, y Nadia calculaba, con una angustia creciente, si su cuerpo estaría listo a tiempo. El comité técnico le concedió, gracias a la insistencia de Óscar, una prórroga excepcional de seis semanas para presentarse a la regata clasificatoria, aunque le advirtieron que no habría más excepciones.",
      "Retomó los entrenamientos en el agua apenas cinco meses después de la operación, mucho antes de lo que el médico había recomendado inicialmente, aunque bajo una supervisión médica estricta que limitaba la intensidad de cada sesión. Las primeras semanas resultaron desalentadoras: su técnica, antes impecable, se veía entorpecida por el miedo instintivo a repetir el movimiento que había causado la lesión.",
      "Óscar ideó un plan de entrenamiento progresivo, centrado tanto en la recuperación física como en superar el bloqueo psicológico que Nadia arrastraba desde el accidente. Le hizo practicar, primero en tierra y luego en aguas tranquilas, el movimiento exacto que temía repetir, descomponiéndolo en fases hasta que Nadia consiguiera ejecutarlo sin que el cuerpo se le tensara anticipando el dolor.",
      "Dos semanas antes de la regata clasificatoria, Nadia consiguió, por primera vez desde el accidente, completar una sesión completa de entrenamiento sin sentir miedo ni dolor significativo. Aquel logro, insignificante para cualquier observador externo, representó para ella una victoria mayor que cualquier medalla que hubiera ganado anteriormente en su carrera.",
      "El día de la regata, Nadia se subió al bote con una mezcla de nervios y determinación que no recordaba haber sentido con tanta intensidad en competiciones anteriores. Sabía que su marca no sería la mejor de su carrera, dadas las circunstancias, pero también sabía que simplemente estar allí, remando de nuevo con el hombro reconstruido, ya constituía en sí mismo un triunfo personal.",
      "Terminó la regata en segunda posición, un resultado suficiente para asegurar su plaza en el equipo nacional, aunque por un margen mucho más estrecho que aquel al que estaba acostumbrada. Al bajar del bote, rompió a llorar frente a Óscar, que la abrazó sin decir palabra, sabiendo que aquellas lágrimas contenían meses enteros de dolor, dudas y esfuerzo silencioso.",
      "Meses después, en los Juegos Panamericanos, Nadia no consiguió subir al podio, terminando en un discreto quinto lugar, pero cuando los periodistas le preguntaron si se sentía decepcionada, respondió con una sonrisa serena que sorprendió a más de uno: \"La verdadera medalla ya la gané el día que volví a remar sin miedo\".",
    ],
    questions: [
      {
        question: "What injury did Nadia suffer?",
        options: ["A broken leg", "A shoulder injury requiring surgery and 8-10 months recovery", "A concussion", "A wrist sprain"],
        correctIndex: 1,
        explanation:
          "\"una lesión que requeriría cirugía y... entre ocho y diez meses de recuperación completa.\"",
      },
      {
        question: "What did coach Óscar tell Nadia to keep her from quitting?",
        options: ["\"Injuries heal, but regret for not trying never heals\"", "\"You were never good enough anyway\"", "\"Take as long as you need, there's no rush\"", "\"Find a new sport\""],
        correctIndex: 0,
        explanation:
          "\"Las lesiones se curan... pero el arrepentimiento de no haberlo intentado no se cura nunca.\"",
      },
      {
        question: "What psychological obstacle did Nadia face during recovery?",
        options: ["Fear of water", "An instinctive fear of repeating the exact movement that caused her injury", "Fear of her coach", "Loss of interest in rowing"],
        correctIndex: 1,
        explanation:
          "\"su técnica... se veía entorpecida por el miedo instintivo a repetir el movimiento que había causado la lesión.\"",
      },
      {
        question: "What was the result of the qualifying regatta?",
        options: ["She won first place easily", "She finished second, enough to secure her spot on the national team", "She failed to qualify", "She withdrew from the race"],
        correctIndex: 1,
        explanation:
          "\"Terminó la regata en segunda posición, un resultado suficiente para asegurar su plaza en el equipo nacional.\"",
      },
    ],
  },
  {
    slug: "winemaker-family-legacy",
    level: "B2",
    title: "El viñedo de los tres inviernos",
    subtitle:
      "A winemaker faces pressure to modernize her family's century-old vineyard or risk losing it.",
    paragraphs: [
      "Camila heredó la Bodega Del Valle a los veintiocho años, tras la muerte repentina de su abuelo Vicente, quien había dedicado toda su vida a cultivar las mismas hectáreas de viñedo que su propio padre había plantado casi un siglo atrás. Nunca imaginó que aquella herencia, más que un regalo, se convertiría en la responsabilidad más pesada que había cargado en su vida.",
      "La bodega arrastraba deudas considerables, acumuladas durante los últimos años de enfermedad de su abuelo, cuando la producción había disminuido notablemente por falta de una gestión adecuada. El banco le concedió un plazo de dieciocho meses para regularizar la situación financiera, tras el cual, de no lograrlo, se vería obligada a vender las tierras.",
      "Su hermano mayor, Tomás, que vivía en la ciudad y trabajaba como consultor financiero, insistía en que la solución más razonable era vender la bodega a una corporación internacional que había mostrado interés en adquirir las tierras para integrarlas en una marca comercial de mayor escala. \"El vino artesanal es un sueño bonito\", le decía, \"pero los sueños no pagan las deudas del banco\".",
      "Camila, sin embargo, no estaba dispuesta a renunciar tan fácilmente a lo que representaba aquel viñedo: no solo la memoria de su abuelo, sino también una manera de entender el trabajo de la tierra que valoraba la paciencia y la calidad por encima de la producción masiva. Decidió, contra el consejo explícito de su hermano, buscar alternativas antes de aceptar la oferta de venta.",
      "Contactó a una asociación de pequeños productores que promovía la agricultura orgánica y la comercialización directa a través de internet, evitando así a los intermediarios que se quedaban con buena parte del margen de beneficio. El proceso de conversión a cultivo orgánico requería una inversión inicial considerable y al menos tres años antes de obtener la certificación completa, un plazo que superaba ampliamente el margen que el banco le había concedido.",
      "Decidió arriesgarse de todos modos, convenciendo al banco, tras semanas de negociaciones difíciles, de que le concediera una prórroga adicional a cambio de un plan de negocio detallado que incluía la producción orgánica y la venta directa como estrategias centrales para la recuperación financiera de la bodega.",
      "Tomás se mostró furioso cuando se enteró de la decisión, acusando a su hermana de anteponer el sentimentalismo a la responsabilidad familiar. \"Si esto sale mal\", le advirtió durante una discusión tensa por teléfono, \"perderemos absolutamente todo, y entonces sí que no quedará nada del legado del abuelo, ni siquiera la tierra\". Camila, aunque dolida por el enfrentamiento, se mantuvo firme en su decisión.",
      "Los primeros meses de la conversión orgánica resultaron agotadores. Camila aprendió, casi de la noche a la mañana, técnicas de cultivo completamente distintas a las que había visto practicar a su abuelo, además de gestionar personalmente las redes sociales de la bodega para atraer clientes directos, una tarea para la que no tenía experiencia previa alguna.",
      "Poco a poco, sin embargo, empezó a construir una comunidad de clientes fieles que valoraban precisamente la historia detrás de cada botella: la del viñedo centenario, la del abuelo que lo había cuidado durante décadas, la de la nieta que se negaba a dejarlo desaparecer. Aquella narrativa, compartida con honestidad en sus publicaciones, resultó ser tan efectiva como cualquier estrategia de marketing convencional.",
      "Al cabo de tres años, la bodega no solo había logrado estabilizar sus finanzas, sino que había obtenido un reconocimiento inesperado en varios concursos regionales de vinos orgánicos, lo que a su vez atrajo el interés de distribuidores que antes ni siquiera conocían la existencia de la pequeña bodega familiar.",
      "Tomás, que había seguido el proceso con escepticismo desde la distancia, viajó finalmente al viñedo para presenciar la vendimia, algo que no hacía desde niño. Al ver la organización que su hermana había construido y probar el vino que finalmente había obtenido la certificación orgánica completa, admitió, no sin cierta emoción contenida, que se había equivocado al subestimar tanto su determinación como su visión.",
      "Aquella noche, mientras brindaban juntos con la primera cosecha certificada, Camila pensó en su abuelo y en cuánto le habría gustado presenciar aquel momento. Comprendió que honrar un legado no significaba mantenerlo exactamente igual para siempre, sino encontrar la manera de que siguiera vivo, adaptándose sin perder su esencia, tal como las vides que sobrevivían invierno tras invierno para volver a florecer cada primavera.",
    ],
    questions: [
      {
        question: "How did Camila inherit the vineyard?",
        options: ["She bought it", "Her grandfather Vicente died suddenly and left it to her", "She won it in a contest", "Her parents gave it to her as a gift"],
        correctIndex: 1,
        explanation:
          "\"Camila heredó la Bodega Del Valle a los veintiocho años, tras la muerte repentina de su abuelo Vicente.\"",
      },
      {
        question: "What did Camila's brother Tomás want to do?",
        options: ["Sell the vineyard to an international corporation", "Convert to organic farming", "Move to the city together", "Close the bodega permanently"],
        correctIndex: 0,
        explanation:
          "\"insistía en que la solución más razonable era vender la bodega a una corporación internacional.\"",
      },
      {
        question: "What alternative strategy did Camila pursue instead?",
        options: ["Taking out a personal loan from friends", "Organic farming certification and direct online sales", "Selling to a different corporation", "Turning the vineyard into a hotel"],
        correctIndex: 1,
        explanation:
          "\"la producción orgánica y la venta directa como estrategias centrales para la recuperación financiera.\"",
      },
      {
        question: "What was Tomás's reaction when he finally visited the vineyard?",
        options: ["He was still angry and demanded she sell", "He admitted he had underestimated her determination and vision", "He tried to take over the bodega", "He refused to drink the wine"],
        correctIndex: 1,
        explanation:
          "\"admitió... que se había equivocado al subestimar tanto su determinación como su visión.\"",
      },
    ],
  },
  {
    slug: "photographer-disappearing-tradition",
    level: "B2",
    title: "La última tejedora",
    subtitle:
      "A photographer sets out to document a dying craft and finds herself changed by the artisans she meets.",
    paragraphs: [
      "Sara llegó al pequeño pueblo andino de Yanacocha con una beca de fotografía documental y el propósito concreto de retratar a los últimos tejedores de una técnica textil que, según le habían advertido, desaparecería probablemente en menos de una generación. Los jóvenes del pueblo emigraban en masa hacia las ciudades, y con ellos se marchaba también el interés por aprender un oficio que exigía años de paciencia para dominarlo.",
      "La primera persona que aceptó posar para ella fue doña Herminia, una mujer de más de ochenta años que llevaba tejiendo desde los siete, cuando su propia madre le había enseñado a manejar el telar de cintura que todavía usaba a diario. Al principio, doña Herminia se mostró recelosa ante la cámara, convencida de que Sara, como tantos otros visitantes antes que ella, simplemente tomaría sus fotografías y desaparecería sin comprender realmente el significado de su trabajo.",
      "Sara, sin embargo, decidió quedarse en el pueblo mucho más tiempo del previsto originalmente en su plan de beca, pasando semanas enteras observando el proceso completo: desde el esquilado de la lana hasta el teñido con plantas locales y, finalmente, el tejido paciente de patrones que representaban símbolos ancestrales cuyo significado exacto se estaba perdiendo junto con las personas que todavía los recordaban.",
      "Con el paso de las semanas, doña Herminia empezó a confiar en ella, invitándola a compartir las comidas familiares y contándole historias sobre su juventud, sobre el marido que había perdido años atrás, sobre los hijos que se habían marchado a la capital y que rara vez regresaban a visitarla. Sara comprendió que su proyecto fotográfico se estaba transformando en algo mucho más profundo que una simple documentación técnica.",
      "Descubrió, para su sorpresa, que ninguno de los cinco hijos de doña Herminia había querido aprender el oficio de su madre, considerándolo poco rentable comparado con los trabajos disponibles en la ciudad. La anciana hablaba de este hecho sin rencor aparente, aunque Sara percibía, en los silencios que seguían a esas conversaciones, una tristeza que la mujer nunca expresaba abiertamente.",
      "Una tarde, mientras fotografiaba a doña Herminia trabajando en el telar, Sara le preguntó, casi sin pensarlo, si le gustaría enseñarle a ella misma los rudimentos de la técnica. La anciana la miró con una expresión que mezclaba sorpresa y algo parecido a la esperanza, y aceptó, no sin antes advertirle que se necesitaban años, no semanas, para dominar mínimamente el oficio.",
      "Sara empezó a aprender, torpe al principio, cometiendo errores que doña Herminia corregía con una paciencia infinita, la misma que probablemente había empleado con sus propios hijos décadas atrás. Aquellas sesiones de aprendizaje se convirtieron, poco a poco, en el corazón real de su proyecto, más importante incluso que las fotografías que originalmente había ido a tomar.",
      "Cuando finalmente regresó a la ciudad, meses después de lo planeado, Sara llevaba consigo no solo cientos de fotografías cuidadosamente compuestas, sino también un telar de cintura que doña Herminia le había regalado, insistiendo en que siguiera practicando aunque fuera lejos de Yanacocha, para que la técnica no muriera del todo con ella.",
      "La exposición que Sara organizó meses después, en una galería de la capital, no consistió únicamente en fotografías, sino también en una pequeña demostración en vivo del proceso de tejido, para la cual invitó a doña Herminia a viajar a la ciudad por primera vez en su vida, un gesto que la anciana aceptó con una mezcla de nerviosismo y orgullo evidente.",
      "Durante la inauguración, varios visitantes jóvenes, hijos de familias que habían emigrado generaciones atrás desde regiones andinas similares, se acercaron a doña Herminia para preguntarle si estaría dispuesta a dar talleres, interesados en reconectar con una tradición que sus propias familias habían dejado atrás sin querer del todo perderla.",
      "Aquella respuesta inesperada llevó a la creación, meses después, de un pequeño taller itinerante que doña Herminia, acompañada ocasionalmente por Sara, empezó a impartir en distintas ciudades, enseñando la técnica a un puñado de estudiantes cuyo interés, aunque modesto en número, representaba al menos una posibilidad real de que el oficio no se extinguiera por completo.",
      "Sara comprendió, reflexionando sobre todo lo vivido durante aquel proyecto, que había llegado a Yanacocha buscando documentar una desaparición, y que en cambio había terminado por contribuir, de manera modesta pero genuina, a que aquella tradición encontrara una forma distinta, aunque incierta, de sobrevivir un poco más allá de las manos que originalmente la habían sostenido.",
    ],
    questions: [
      {
        question: "What was Sara's original purpose in visiting Yanacocha?",
        options: ["To buy textiles for a shop", "To photograph the last practitioners of a disappearing weaving tradition", "To study the local dialect", "To build a school"],
        correctIndex: 1,
        explanation:
          "\"con una beca de fotografía documental y el propósito concreto de retratar a los últimos tejedores.\"",
      },
      {
        question: "Why had none of doña Herminia's children learned to weave?",
        options: ["They were physically unable", "They considered it unprofitable compared to city jobs", "Doña Herminia refused to teach them", "They moved away as babies"],
        correctIndex: 1,
        explanation:
          "\"considerándolo poco rentable comparado con los trabajos disponibles en la ciudad.\"",
      },
      {
        question: "What did doña Herminia give Sara before she left the village?",
        options: ["Money", "A backstrap loom, so Sara could keep practicing", "A photograph album", "Her house"],
        correctIndex: 1,
        explanation:
          "\"un telar de cintura que doña Herminia le había regalado, insistiendo en que siguiera practicando.\"",
      },
      {
        question: "What happened at Sara's exhibition in the capital?",
        options: ["Nobody attended", "Doña Herminia gave a live weaving demonstration and young visitors asked her to teach workshops", "The photographs were stolen", "Doña Herminia refused to attend"],
        correctIndex: 1,
        explanation:
          "\"varios visitantes jóvenes... se acercaron a doña Herminia para preguntarle si estaría dispuesta a dar talleres.\"",
      },
    ],
  },
  {
    slug: "expat-cultural-identity",
    level: "B2",
    title: "Entre dos orillas",
    subtitle:
      "A young woman who grew up between two countries must decide where she truly belongs.",
    paragraphs: [
      "Paula tenía nueve años cuando sus padres decidieron mudarse de Buenos Aires a Berlín, huyendo de una crisis económica que había dejado a su padre sin trabajo y con pocas esperanzas de recuperarse pronto en Argentina. Crecer entre dos idiomas y dos culturas le había dado, con el tiempo, una riqueza que valoraba profundamente, pero también una sensación persistente de no pertenecer del todo a ninguno de los dos lugares.",
      "En Alemania, sus compañeros de colegio la consideraban siempre \"la argentina\", a pesar de que hablaba alemán sin ningún rastro de acento y conocía mejor la historia europea que la de su propio país de origen. En cambio, cuando visitaba Buenos Aires durante las vacaciones de verano, sus primos y amigos de la infancia la trataban, con cariño pero también con cierta distancia, como \"la alemana\", alguien que ya no compartía del todo sus referencias cotidianas.",
      "Aquella doble condición, ni completamente argentina ni completamente alemana, se había convertido en una fuente constante de reflexión para Paula, especialmente ahora que, a los veintiséis años, terminaba sus estudios de arquitectura en Berlín y debía decidir dónde construir el resto de su vida profesional y personal.",
      "Tenía, en Berlín, una relación estable con Lukas, un ingeniero alemán que jamás había mostrado el menor interés en mudarse a Sudamérica, convencido de que su vida y su carrera estaban firmemente ancladas en Europa. Paula lo amaba sinceramente, pero cada vez que imaginaba un futuro compartido exclusivamente en Alemania, sentía una opresión difícil de explicar, como si estuviera renunciando a una parte esencial de sí misma.",
      "La situación se complicó cuando su abuela materna, que todavía vivía en Buenos Aires, fue diagnosticada de una enfermedad que, sin ser inmediatamente mortal, requeriría cuidados constantes durante los próximos años. Paula viajó de urgencia para acompañar a su madre durante las primeras semanas del tratamiento, y aquel viaje, pensado originalmente como algo temporal, terminó por prolongarse durante casi tres meses.",
      "Durante aquellas semanas en Buenos Aires, Paula redescubrió una ciudad que conocía sobre todo a través de recuerdos infantiles idealizados, y se sorprendió a sí misma sintiendo una conexión con la vida cotidiana argentina que no experimentaba desde hacía años: el ritmo de las conversaciones, la manera en que los vecinos se saludaban en la calle, el simple hecho de compartir un mate con su abuela por las tardes mientras esta le contaba historias de su propia juventud.",
      "Su abuela, con la lucidez que a veces solo da la enfermedad, le dijo una tarde algo que Paula no pudo olvidar fácilmente: \"No tenés que elegir un solo lugar para ser de allí. Yo también me sentí extranjera toda mi vida, incluso en mi propia casa, y aprendí a vivir con eso sin que me destruyera\". Aquellas palabras le ofrecieron a Paula una perspectiva que ningún libro sobre identidad cultural le había proporcionado antes.",
      "Lukas, mientras tanto, la llamaba regularmente desde Berlín, cada vez con menos paciencia ante la prolongación indefinida del viaje, y Paula percibía, en el tono cada vez más frío de sus conversaciones, que la relación estaba llegando a un punto de quiebre que ella todavía no se sentía preparada para afrontar directamente.",
      "Cuando finalmente regresó a Berlín, encontró a Lukas dispuesto a hablar seriamente sobre el futuro de la pareja. Él le confesó, con una sinceridad que Paula agradeció aunque le doliera, que no se sentía capaz de acompañarla en los viajes frecuentes que previsiblemente tendría que seguir haciendo a Argentina, ni de construir una vida marcada por esa dualidad constante que a él, sinceramente, le costaba comprender del todo.",
      "La ruptura, aunque dolorosa, resultó sorprendentemente respetuosa, sin reproches innecesarios, como si ambos reconocieran que se trataba menos de un fracaso personal que de una simple incompatibilidad de proyectos vitales que ninguno de los dos podía forzar a coincidir artificialmente.",
      "Paula tomó entonces una decisión que llevaba meses posponiendo: aceptó un puesto en un estudio de arquitectura en Buenos Aires, especializado precisamente en la restauración de edificios patrimoniales, un campo que combinaba su formación europea con un compromiso renovado hacia sus raíces argentinas. La decisión no resolvía del todo su sensación de pertenecer a dos lugares a la vez, pero le permitía, al menos, estar cerca de su abuela durante los años que le quedaran.",
      "Meses después, instalada definitivamente en Buenos Aires, Paula comprendió que quizás la pregunta de dónde pertenecía realmente estaba mal planteada desde el principio. No tenía que elegir entre ser argentina o alemana, sino aceptar que era, simplemente, las dos cosas a la vez, una combinación que no siempre resultaba cómoda pero que, con el tiempo, había aprendido a habitar sin culpa ni nostalgia excesiva.",
    ],
    questions: [
      {
        question: "Why did Paula's family move from Buenos Aires to Berlin?",
        options: ["For her father's job promotion", "An economic crisis that left her father unemployed", "To be near relatives", "For Paula's education"],
        correctIndex: 1,
        explanation:
          "\"huyendo de una crisis económica que había dejado a su padre sin trabajo.\"",
      },
      {
        question: "How did Paula's grandmother's illness affect the story?",
        options: ["It had no real effect", "It prompted a long trip to Buenos Aires that reconnected Paula with Argentina", "It caused Paula to move permanently to Germany", "It was never resolved"],
        correctIndex: 1,
        explanation:
          "\"Paula viajó de urgencia para acompañar a su madre... aquel viaje... terminó por prolongarse durante casi tres meses.\"",
      },
      {
        question: "What did Paula's grandmother tell her about identity?",
        options: ["\"You must choose one country and forget the other\"", "\"You don't have to choose a single place to be from\"", "\"Germany is better than Argentina\"", "\"Identity doesn't matter\""],
        correctIndex: 1,
        explanation:
          "\"No tenés que elegir un solo lugar para ser de allí.\"",
      },
      {
        question: "How did the relationship with Lukas end?",
        options: ["With bitter fighting", "Respectfully, both recognizing an incompatibility of life plans", "They got married instead", "Lukas moved to Argentina"],
        correctIndex: 1,
        explanation:
          "\"La ruptura, aunque dolorosa, resultó sorprendentemente respetuosa... una simple incompatibilidad de proyectos vitales.\"",
      },
    ],
  },
  {
    slug: "lighthouse-decommissioned",
    level: "B2",
    title: "La luz que se apaga",
    subtitle:
      "The last keeper of a remote lighthouse confronts its automation and closure.",
    paragraphs: [
      "Don Alfredo llevaba treinta y dos años como farero del Cabo Negro, un peñón azotado por el viento en el que apenas vivían, además de él, un puñado de gaviotas y el eco constante de las olas rompiendo contra las rocas. Aquella primavera, sin embargo, recibió una notificación oficial de la autoridad marítima que anunciaba la automatización definitiva del faro y, con ella, el fin de su puesto de trabajo.",
      "La noticia no lo sorprendió del todo, pues llevaba años escuchando rumores sobre la modernización de los faros de la costa, pero comprobar que su faro específico había sido finalmente seleccionado le provocó una tristeza más profunda de lo que había anticipado. Durante tres décadas, aquella torre de piedra había sido, más que un trabajo, el centro absoluto de su existencia.",
      "Su nieta, Camila, de dieciséis años, llegó a pasar unas semanas con él aquel verano, como hacía cada año desde que era pequeña, sin sospechar que sería la última temporada en que su abuelo ocuparía oficialmente el puesto. Cuando Alfredo le contó la noticia, la reacción de Camila fue de una tristeza que sorprendió incluso al propio abuelo, pues la joven, entre clases de instituto y amigos en la ciudad, apenas parecía tener tiempo últimamente para pensar en el faro.",
      "\"No puedes dejar que simplemente apaguen algo que has cuidado toda tu vida\", le dijo Camila una noche, mientras subían juntos la escalera de caracol hasta la linterna, un ritual que Alfredo repetía cada noche desde antes de que ella naciera. Él le explicó, con la calma resignada de quien ha aceptado lo inevitable, que la decisión no dependía de él, sino de una lógica de eficiencia que ya no consideraba necesario mantener fareros humanos en la mayoría de las costas.",
      "Sin embargo, la insistencia de su nieta despertó en Alfredo algo que él mismo creía ya apagado: la idea de que quizás no todo estaba perdido, de que tal vez existiera alguna manera de preservar, aunque fuera parcialmente, el significado de aquel lugar más allá de su funcionamiento puramente técnico.",
      "Camila propuso documentar los últimos meses de su abuelo en el faro a través de fotografías y grabaciones de audio, un proyecto escolar que en realidad nació del deseo genuino de conservar algo que sentía que estaba a punto de desaparecer para siempre. Alfredo, al principio reticente ante la cámara, terminó por acostumbrarse a la presencia constante de su nieta documentando cada rincón de su rutina diaria.",
      "Durante aquellas semanas, Alfredo le enseñó a Camila el funcionamiento completo del faro, desde el mecanismo de la lente giratoria hasta los registros meteorológicos que llevaba anotando a mano cada día durante más de tres décadas, un archivo minucioso que documentaba, sin que él mismo fuera plenamente consciente de ello, la historia climática de toda la región.",
      "Aquellos cuadernos, descubrió Camila con entusiasmo creciente, contenían información valiosa que ningún registro oficial había recopilado con tanto detalle, y decidió, con el permiso de su abuelo, contactar a un centro de investigación oceanográfica que mostró interés inmediato en digitalizar y estudiar aquellos datos únicos acumulados durante tres décadas de observación diaria y constante.",
      "La noticia de que los registros de Alfredo podían tener valor científico real le devolvió al anciano una sensación de propósito que la automatización del faro le había arrebatado por completo. Comprendió que, aunque su trabajo como farero llegara efectivamente a su fin, el conocimiento acumulado durante todos esos años no desaparecería junto con su puesto.",
      "La última noche antes de que la nueva luz automática entrara oficialmente en funcionamiento, Alfredo subió por última vez, acompañado por Camila, hasta la linterna, para encender manualmente el mecanismo giratorio una vez más. Ambos permanecieron en silencio durante horas, observando el haz de luz recorrer el horizonte oscuro, conscientes de que presenciaban el final simbólico de una era.",
      "Al día siguiente, un pequeño equipo técnico llegó para instalar el sistema automatizado, y Alfredo, con una entereza que le costó mantener frente a los técnicos, entregó formalmente las llaves de la torre. La autoridad marítima le ofreció, como reconocimiento a sus años de servicio, mantenerse como asesor honorífico y guía turístico ocasional para grupos que visitaran el faro, una propuesta que aceptó sin demasiado entusiasmo, aunque también sin amargura.",
      "Meses después, el centro oceanográfico publicó un breve estudio basado parcialmente en los registros manuales de Alfredo, mencionando su nombre en los agradecimientos, un detalle que Camila enmarcó y colgó en la pared del salón familiar. Alfredo, mirando aquel marco cada vez que visitaba a su hija, comprendió que su faro, aunque ya no emitiera luz por su propia mano, seguía iluminando, de una manera distinta pero real, algo que permanecería mucho después de que él mismo desapareciera.",
    ],
    questions: [
      {
        question: "How long had Don Alfredo worked as the lighthouse keeper?",
        options: ["Ten years", "Thirty-two years", "Five years", "Fifty years"],
        correctIndex: 1,
        explanation:
          "\"Don Alfredo llevaba treinta y dos años como farero del Cabo Negro.\"",
      },
      {
        question: "What project did Camila propose?",
        options: ["To sell the lighthouse", "To document her grandfather's last months there through photos and audio recordings", "To move the lighthouse", "To become the new automated system's operator"],
        correctIndex: 1,
        explanation:
          "\"propuso documentar los últimos meses de su abuelo en el faro a través de fotografías y grabaciones de audio.\"",
      },
      {
        question: "What made Alfredo's handwritten notebooks valuable?",
        options: ["They contained poetry", "They contained decades of detailed weather records of scientific value", "They were rare antiques", "They contained treasure maps"],
        correctIndex: 1,
        explanation:
          "\"contenían información valiosa que ningún registro oficial había recopilado con tanto detalle... digitalizar y estudiar aquellos datos únicos.\"",
      },
      {
        question: "What role did the maritime authority offer Alfredo after automation?",
        options: ["A desk job in the city", "Honorary advisor and occasional tour guide for lighthouse visitors", "Nothing, he was simply dismissed", "A promotion to regional director"],
        correctIndex: 1,
        explanation:
          "\"le ofreció... mantenerse como asesor honorífico y guía turístico ocasional.\"",
      },
    ],
  },
  {
    slug: "grandmother-secret-talent",
    level: "B2",
    title: "Los cuadernos de la abuela",
    subtitle:
      "A family discovers their unassuming grandmother was once a promising painter with a hidden past.",
    paragraphs: [
      "Nieves tenía ochenta y tres años y llevaba más de cuatro décadas viviendo en el mismo apartamento pequeño donde había criado a sus tres hijos prácticamente sola, tras quedar viuda joven. Para su familia, era simplemente la abuela que cocinaba un cocido excepcional los domingos y que jamás mencionaba gran cosa sobre su vida antes del matrimonio.",
      "Todo cambió una tarde de enero, cuando Nieves sufrió una caída en el baño que la obligó a pasar varias semanas hospitalizada mientras se recuperaba de una fractura de cadera. Su nieta Lucía, estudiante de bellas artes, se ofreció a ir a su apartamento para recoger algunas pertenencias que la anciana necesitaba durante su convalecencia.",
      "Buscando un camisón en el armario del dormitorio, Lucía encontró, escondida al fondo bajo una pila de mantas antiguas, una caja de madera cerrada que contenía decenas de cuadernos de dibujo, cubiertos de bocetos extraordinariamente logrados: retratos, paisajes urbanos, estudios de manos y rostros que revelaban una técnica que Lucía, a pesar de sus años de formación artística, no había visto nunca en ningún familiar.",
      "Cuando visitó a su abuela en el hospital y le preguntó, con cautela, sobre aquellos cuadernos, Nieves se quedó en silencio durante un largo rato antes de responder. \"Pensé que nunca nadie los encontraría\", admitió finalmente, con una expresión que mezclaba vergüenza y un alivio extraño, como si llevara décadas cargando un secreto que ya no tenía fuerzas para seguir ocultando.",
      "Nieves le contó entonces una historia que ninguno de sus nietos conocía: de joven había estudiado pintura en la escuela de bellas artes de la capital, con una beca que había conseguido tras ganar un concurso regional, y durante algunos años había expuesto su obra con cierto reconocimiento en círculos artísticos locales, antes de que la muerte prematura de su marido la obligara a abandonar por completo la pintura para dedicarse enteramente a criar a sus hijos.",
      "\"No había tiempo ni dinero para ambas cosas\", explicó Nieves, sin amargura aparente, aunque Lucía percibió, bajo la aparente resignación de su abuela, una tristeza acumulada durante décadas que jamás había encontrado la ocasión ni quizás el valor de expresar abiertamente ante su familia.",
      "Lucía, profundamente conmovida por el descubrimiento, le preguntó a su abuela si podía mostrar aquellos cuadernos a algunos de sus profesores de la facultad, convencida de que el talento reflejado en aquellos bocetos merecía ser reconocido más allá de la caja donde había permanecido oculto durante tantos años. Nieves, tras dudarlo considerablemente, aceptó, aunque insistió en que no esperaba ni deseaba ningún reconocimiento tardío.",
      "Uno de los profesores de Lucía, especialista en arte de mediados de siglo, quedó genuinamente impresionado al examinar los cuadernos, señalando que la técnica de Nieves mostraba una influencia del expresionismo poco común entre las artistas de su generación y contexto social, y sugirió organizar una pequeña exposición en la galería de la propia facultad.",
      "Nieves, todavía recuperándose de su fractura, se mostró al principio reacia ante la idea de una exposición pública, temerosa de que su obra, guardada durante tanto tiempo, resultara anticuada o insignificante comparada con el arte contemporáneo que sus nietos y sus compañeros conocían y admiraban.",
      "Sin embargo, cuando finalmente accedió y asistió a la inauguración, apoyada en un bastón y rodeada de toda su familia, Nieves observó con asombro cómo decenas de desconocidos se detenían frente a sus dibujos, comentando entre ellos la sensibilidad de sus trazos, la profundidad emocional capturada en cada retrato, sin saber que la propia artista, ya anciana, los observaba silenciosamente desde un rincón de la sala.",
      "Uno de los visitantes, un hombre mayor que resultó haber sido compañero suyo en la escuela de bellas artes décadas atrás, la reconoció entre el público y se acercó emocionado a saludarla, recordando con detalle una exposición conjunta en la que ambos habían participado siendo apenas veinteañeros, un episodio que Nieves creía que nadie más recordaba ya.",
      "Aquella noche, de regreso en casa, Nieves le confesó a Lucía que jamás había imaginado que, a su edad, todavía sería capaz de sentir el mismo nerviosismo y la misma alegría genuina que había experimentado de joven al mostrar su trabajo por primera vez. Decidió, con una determinación que sorprendió a toda la familia, retomar el dibujo en sus últimos años, no para buscar reconocimiento, sino simplemente porque, después de tanto tiempo, había vuelto a recordar cuánto lo amaba.",
    ],
    questions: [
      {
        question: "What event led to the discovery of Nieves's secret?",
        options: ["She told her family voluntarily", "A fall that hospitalized her, during which her granddaughter found sketchbooks while retrieving belongings", "A newspaper article about her", "Her death"],
        correctIndex: 1,
        explanation:
          "\"Nieves sufrió una caída... Su nieta Lucía... encontró... una caja de madera cerrada que contenía decenas de cuadernos de dibujo.\"",
      },
      {
        question: "What had Nieves done in her youth?",
        options: ["Worked as a nurse", "Studied painting at a fine arts school and exhibited her work with some recognition", "Traveled the world", "Been a famous singer"],
        correctIndex: 1,
        explanation:
          "\"de joven había estudiado pintura en la escuela de bellas artes de la capital... había expuesto su obra con cierto reconocimiento.\"",
      },
      {
        question: "Why had Nieves stopped painting?",
        options: ["She lost interest", "Her husband's premature death forced her to dedicate herself entirely to raising her children", "She was banned from painting", "She lost her eyesight"],
        correctIndex: 1,
        explanation:
          "\"la muerte prematura de su marido la obligara a abandonar por completo la pintura para dedicarse enteramente a criar a sus hijos.\"",
      },
      {
        question: "What did Nieves decide to do after the exhibition?",
        options: ["Never draw again", "Take up drawing again in her later years, out of love for it rather than seeking recognition", "Sell all her sketchbooks", "Move to a nursing home"],
        correctIndex: 1,
        explanation:
          "\"Decidió... retomar el dibujo en sus últimos años, no para buscar reconocimiento, sino simplemente porque... había vuelto a recordar cuánto lo amaba.\"",
      },
    ],
  },
  {
    slug: "startup-founder-ethical-dilemma",
    level: "B2",
    title: "El algoritmo y la conciencia",
    subtitle:
      "A startup founder must decide whether to sell user data to secure funding that would save her company.",
    paragraphs: [
      "Diana había fundado Calma, una aplicación de bienestar emocional que ofrecía ejercicios de meditación guiada y un diario digital privado, con la convicción sincera de que la tecnología podía ayudar a las personas a gestionar mejor su salud mental sin necesidad de recurrir siempre a terapia profesional costosa. Tres años después de su lanzamiento, la aplicación contaba con casi dos millones de usuarios, pero las cuentas de la empresa mostraban un panorama financiero cada vez más preocupante.",
      "La ronda de inversión que necesitaban para sobrevivir otro año dependía enteramente de un fondo de capital riesgo que se había mostrado interesado, aunque con una condición que Diana no había anticipado: el fondo exigía acceso a los datos anonimizados de los usuarios, incluidos los patrones emocionales registrados en el diario privado, para venderlos a empresas de publicidad dirigida y aseguradoras interesadas en perfiles de riesgo psicológico.",
      "Marcos, su cofundador y responsable técnico, se mostraba dispuesto a aceptar la propuesta, argumentando que los datos estarían anonimizados según los estándares legales vigentes y que, sin aquella inversión, la empresa cerraría en cuestión de meses, dejando sin empleo a los quince trabajadores que dependían de ellos. \"No estamos vendiendo nada ilegal\", le repetía a Diana durante las reuniones, \"solo estamos siendo pragmáticos\".",
      "Diana, sin embargo, no lograba ignorar la sensación de que aquella práctica traicionaba el propósito original de la aplicación. Sus usuarios habían confiado en Calma precisamente porque prometía un espacio privado y seguro para expresar sus pensamientos más vulnerables, y la idea de que esa confianza pudiera convertirse, aunque fuera indirectamente, en munición para estrategias publicitarias o actuariales le resultaba profundamente incómoda.",
      "Consultó el asunto con una antigua profesora de ética empresarial de su época universitaria, quien le advirtió que la anonimización de datos, en la práctica, resultaba mucho menos efectiva de lo que las empresas solían presentar públicamente, ya que cruzando suficientes variables era relativamente sencillo reidentificar a usuarios individuales, especialmente en aplicaciones con datos tan íntimos como los de Calma.",
      "Aquella conversación reforzó las dudas de Diana, pero no resolvió el problema financiero inmediato de la empresa. Sin la inversión, tendría que despedir a la mitad de su equipo en cuestión de semanas, y probablemente cerrar la aplicación por completo antes de fin de año, dejando sin servicio a casi dos millones de usuarios que dependían, algunos de ellos según sus propios testimonios, de Calma como único apoyo emocional accesible.",
      "Diana convocó una reunión con todo el equipo para exponer abiertamente la situación, algo poco habitual en las negociaciones de inversión, que normalmente se manejaban con discreción entre los fundadores. Prefirió, sin embargo, que sus empleados conocieran de primera mano el dilema al que se enfrentaba la empresa, en lugar de tomar una decisión unilateral que afectaría directamente sus empleos.",
      "La reunión generó opiniones divididas. Varios empleados, especialmente los que tenían familias que mantener, se mostraron a favor de aceptar la inversión, argumentando que la supervivencia de la empresa debía priorizarse sobre consideraciones éticas que consideraban, hasta cierto punto, excesivamente idealistas dadas las circunstancias financieras reales.",
      "Sin embargo, una desarrolladora joven del equipo propuso una alternativa que nadie había considerado seriamente hasta entonces: presentar la difícil situación financiera directamente a los usuarios más comprometidos de la aplicación, ofreciéndoles una suscripción premium voluntaria a cambio de funcionalidades adicionales, apostando a que suficientes usuarios estarían dispuestos a pagar por mantener la privacidad de sus datos sin comprometerla comercialmente.",
      "Diana decidió intentar aquella alternativa antes de aceptar definitivamente la oferta del fondo de inversión, consciente de que el tiempo jugaba en su contra pero convencida de que merecía la pena agotar todas las opciones que respetaran los principios fundacionales de la empresa. Lanzaron la campaña de suscripción premium con un mensaje transparente que explicaba abiertamente la situación financiera de la compañía.",
      "La respuesta de los usuarios superó ampliamente las expectativas más optimistas del equipo. Miles de personas, muchas de ellas dejando comentarios emotivos sobre cuánto les había ayudado la aplicación durante momentos difíciles de su vida, se suscribieron al plan premium en las primeras semanas, generando ingresos suficientes para evitar, al menos temporalmente, la necesidad de recurrir al fondo de inversión con condiciones tan cuestionables.",
      "Marcos, aunque inicialmente escéptico ante la estrategia, terminó por reconocer que Diana había tenido razón al insistir en buscar una alternativa antes de comprometer los principios de la empresa. Meses después, con la situación financiera considerablemente más estable, Diana reflexionaba con frecuencia sobre lo cerca que habían estado de sacrificar precisamente aquello que hacía que Calma mereciera la confianza de sus usuarios: la promesa, cumplida hasta el final, de que sus datos más íntimos jamás se convertirían en mercancía.",
    ],
    questions: [
      {
        question: "What was Calma?",
        options: ["A fitness tracking app", "A mental wellbeing app offering meditation and a private digital journal", "A social media platform", "A dating app"],
        correctIndex: 1,
        explanation:
          "\"una aplicación de bienestar emocional que ofrecía ejercicios de meditación guiada y un diario digital privado.\"",
      },
      {
        question: "What condition did the investment fund require?",
        options: ["Diana had to step down as CEO", "Access to anonymized user data to sell to advertisers and insurers", "Moving the company headquarters", "Firing half the staff"],
        correctIndex: 1,
        explanation:
          "\"el fondo exigía acceso a los datos anonimizados de los usuarios... para venderlos a empresas de publicidad dirigida y aseguradoras.\"",
      },
      {
        question: "What alternative did a young developer propose?",
        options: ["Selling the company entirely", "Offering a voluntary premium subscription to fund the company without compromising data privacy", "Laying off all employees", "Taking out a bank loan"],
        correctIndex: 1,
        explanation:
          "\"ofreciéndoles una suscripción premium voluntaria... sin comprometerla comercialmente.\"",
      },
      {
        question: "How did users respond to the premium subscription campaign?",
        options: ["Almost nobody subscribed", "The response exceeded expectations, generating enough revenue to avoid the risky investment", "Users demanded refunds", "The campaign was cancelled"],
        correctIndex: 1,
        explanation:
          "\"La respuesta de los usuarios superó ampliamente las expectativas... generando ingresos suficientes para evitar... la necesidad de recurrir al fondo de inversión.\"",
      },
    ],
  },
  {
    slug: "librarian-saving-archive",
    level: "B2",
    title: "Las páginas que nadie reclamaba",
    subtitle:
      "A librarian races against a budget cut to save a historic archive from being discarded.",
    paragraphs: [
      "Ignacio llevaba veintidós años trabajando como bibliotecario en el archivo municipal de su ciudad, un espacio poco visitado en el sótano del ayuntamiento donde se conservaban documentos históricos, periódicos antiguos y registros civiles que se remontaban casi dos siglos atrás. Pocos vecinos sabían siquiera que aquel archivo existía, y menos aún imaginaban el valor histórico que albergaban sus estanterías metálicas.",
      "La noticia llegó un lunes por la mañana, sin previo aviso: el ayuntamiento, atravesando una crisis presupuestaria severa, había decidido vender el edificio que albergaba el archivo a una empresa inmobiliaria, y el nuevo plan urbanístico no contemplaba destinar ningún espacio equivalente para conservar los documentos históricos, que según el comunicado oficial serían \"reubicados o, en su caso, dados de baja del inventario municipal\".",
      "Ignacio comprendió de inmediato lo que aquella burocrática expresión significaba en la práctica: sin un espacio designado ni presupuesto asignado para el traslado, la mayoría de los documentos terminarían destruidos o abandonados, considerados por las autoridades como material sin valor suficiente para justificar el costo de su conservación.",
      "Decidió actuar rápidamente, antes de que la decisión administrativa se volviera irreversible. Empezó por catalogar con urgencia los documentos que consideraba de mayor valor histórico, entre ellos correspondencia de alcaldes del siglo diecinueve, planos originales de edificios ya desaparecidos, y un conjunto único de fotografías que documentaban la transformación de la ciudad tras una inundación catastrófica ocurrida hace más de cien años.",
      "Contactó a la universidad regional, esperando que su departamento de historia mostrara interés en absorber al menos una parte de la colección, pero se encontró con una respuesta desalentadora: sin financiación adicional, la universidad tampoco disponía de espacio ni personal suficiente para hacerse cargo de un archivo de aquellas dimensiones en un plazo tan breve.",
      "Ignacio recordó entonces un curso de digitalización de archivos al que había asistido años atrás, financiado parcialmente por una fundación privada dedicada a la preservación del patrimonio cultural. Contactó a la fundación, explicándoles con detalle la situación urgente del archivo municipal, y aunque la respuesta inicial fue cautelosa, consiguió que un representante visitara personalmente las instalaciones antes de que se cumpliera el plazo.",
      "Mientras esperaba respuesta de la fundación, Ignacio decidió también movilizar a la comunidad local, publicando en las redes sociales algunas de las fotografías más impactantes del archivo, acompañadas de una breve explicación sobre el riesgo inminente que corría toda la colección. La publicación se difundió mucho más de lo que había anticipado, generando comentarios de vecinos que reconocían rostros familiares en fotografías de generaciones pasadas.",
      "La presión pública resultante llevó a varios concejales, inicialmente indiferentes ante el destino del archivo, a replantearse públicamente la decisión original, especialmente después de que un periódico local publicara un extenso reportaje sobre el valor histórico de los documentos amenazados y sobre la figura casi anónima de Ignacio, descrito en el artículo como \"el guardián silencioso de la memoria de la ciudad\".",
      "La fundación de patrimonio cultural, impresionada tanto por la calidad de la colección como por la repercusión mediática generada, ofreció finalmente financiar un proyecto de digitalización completa del archivo, además de gestionar el traslado físico de los documentos originales a un almacén climatizado propiedad de la propia fundación, garantizando así su conservación a largo plazo.",
      "El ayuntamiento, presionado por la opinión pública y aliviado de no tener que asumir directamente el costo de la conservación, aceptó rápidamente el acuerdo propuesto por la fundación, aunque insistiendo en mantener cierto control simbólico sobre la titularidad legal de los documentos históricos más significativos.",
      "Ignacio supervisó personalmente durante los meses siguientes el delicado proceso de traslado y digitalización, trabajando codo con codo con un equipo de especialistas que la fundación había contratado específicamente para el proyecto, asegurándose de que cada documento fuera manipulado con el cuidado que merecía tras décadas de abandono relativo.",
      "Un año después, el archivo digitalizado se convirtió en un recurso accesible públicamente a través de internet, consultado por investigadores, estudiantes y curiosos de todo el mundo interesados en la historia local de la ciudad. Ignacio, que había pasado más de dos décadas trabajando prácticamente en el anonimato, recibió finalmente un reconocimiento oficial del ayuntamiento, aunque para él, la verdadera recompensa fue simplemente saber que aquellas páginas, que nadie parecía reclamar, habían encontrado por fin quien las protegiera para las generaciones futuras.",
    ],
    questions: [
      {
        question: "What threatened the municipal archive?",
        options: ["A fire", "The city hall's decision to sell the building housing it, with no plan to relocate the documents", "A flood", "Theft"],
        correctIndex: 1,
        explanation:
          "\"el ayuntamiento... había decidido vender el edificio que albergaba el archivo... el nuevo plan urbanístico no contemplaba destinar ningún espacio equivalente.\"",
      },
      {
        question: "What did the local university tell Ignacio?",
        options: ["They would take the entire archive immediately", "They lacked space and staff to take on the archive without additional funding", "They refused to even meet with him", "They demanded payment"],
        correctIndex: 1,
        explanation:
          "\"sin financiación adicional, la universidad tampoco disponía de espacio ni personal suficiente.\"",
      },
      {
        question: "How did Ignacio mobilize public support?",
        options: ["He organized a protest march", "He posted striking photographs from the archive on social media", "He sued the city hall", "He went on a hunger strike"],
        correctIndex: 1,
        explanation:
          "\"publicando en las redes sociales algunas de las fotografías más impactantes del archivo.\"",
      },
      {
        question: "What did the cultural heritage foundation ultimately offer?",
        options: ["Nothing", "To fund complete digitization and relocate the documents to a climate-controlled storage facility", "To buy the documents and sell them", "To demolish the building faster"],
        correctIndex: 1,
        explanation:
          "\"ofreció finalmente financiar un proyecto de digitalización completa del archivo, además de gestionar el traslado físico.\"",
      },
    ],
  },
  {
    slug: "diplomat-tense-negotiation",
    level: "B2",
    title: "La mesa de las tres banderas",
    subtitle:
      "A young diplomat must broker a fragile agreement between two neighboring countries over a shared river.",
    paragraphs: [
      "Renata llevaba apenas dos años trabajando como diplomática de carrera cuando fue asignada, casi por casualidad, a formar parte del equipo negociador encargado de resolver el conflicto por el uso compartido del río Auroro, cuya cuenca atravesaba tanto su país como el vecino Estado de Marentia, y cuyas aguas se habían vuelto cada vez más escasas debido a años consecutivos de sequía.",
      "Las negociaciones llevaban ya ocho meses estancadas cuando Renata se incorporó al equipo, sustituyendo a un diplomático veterano que había sido trasladado repentinamente a otra misión. Ambos gobiernos acusaban al contrario de aprovecharse desproporcionadamente del caudal disponible, y la desconfianza mutua acumulada durante meses de reuniones infructuosas había convertido cada sesión en un ejercicio casi ritual de reproches repetidos.",
      "Su contraparte en la delegación de Marentia era Ilián Voss, un diplomático de edad similar a la suya, conocido por su firmeza inflexible en la mesa de negociaciones, pero que, según descubrió Renata durante los descansos entre sesiones, compartía con ella un interés genuino por la poesía y la música clásica, aficiones que ninguno de los dos había imaginado encontrar en la delegación contraria.",
      "Aquellas conversaciones informales durante los recesos, aparentemente triviales, fueron construyendo poco a poco una confianza personal entre ambos que contrastaba notablemente con la hostilidad formal de las sesiones oficiales. Renata comprendió que aquella relación, manejada con la discreción profesional necesaria, podía convertirse en un puente útil para desbloquear negociaciones que llevaban meses sin avanzar.",
      "La propuesta oficial de su país exigía un reparto del caudal basado estrictamente en la población de cada nación, lo cual favorecía claramente a su lado, dado que su país tenía casi el doble de habitantes en la cuenca del río. Marentia, por su parte, insistía en un reparto basado en el territorio agrícola irrigado, una fórmula que les otorgaba mayores derechos históricos sobre el agua.",
      "Durante una cena informal organizada al margen de las negociaciones oficiales, Ilián le confesó a Renata que su gobierno enfrentaba una presión interna considerable por parte de agricultores que llevaban generaciones dependiendo del río, y que cualquier acuerdo que percibieran como una rendición ante el país vecino podría generar consecuencias políticas serias para el gobierno de Marentia.",
      "Renata, a su vez, le explicó que su propio gobierno debía responder ante ciudades densamente pobladas que dependían del río para el consumo humano básico, una necesidad que consideraban innegociable frente a cualquier reclamo agrícola, por legítimo que este pudiera parecer desde la perspectiva de Marentia.",
      "Aquella conversación honesta, alejada de la rigidez protocolaria de las sesiones formales, le dio a Renata una idea que decidió explorar cuidadosamente antes de presentarla oficialmente: en lugar de un reparto fijo basado en un único criterio, proponer un sistema variable que ajustara las cuotas de agua según los niveles reales de precipitación registrados cada temporada, garantizando un mínimo vital para el consumo humano y distribuyendo el excedente según fórmulas negociadas anualmente.",
      "Presentó la propuesta primero informalmente a Ilián, quien reconoció que, aunque compleja de implementar, ofrecía una salida creativa al estancamiento que ninguna de las dos delegaciones había considerado seriamente hasta entonces. Juntos, trabajaron durante varias noches para perfeccionar los detalles técnicos antes de presentarla formalmente a sus respectivos gobiernos.",
      "La propuesta generó inicialmente resistencia en ambas capitales, pues ningún gobierno quería aparecer ante su opinión pública como el que había cedido primero. Renata e Ilián coordinaron cuidadosamente la presentación simultánea de la propuesta ante ambos gobiernos, evitando así que ninguna de las partes pudiera acusar a la otra de haber capitulado unilateralmente.",
      "Tras semanas adicionales de ajustes técnicos y presión diplomática discreta ejercida por organismos internacionales interesados en evitar un conflicto regional por el agua, ambos gobiernos aceptaron finalmente firmar el acuerdo, presentándolo públicamente como una solución conjunta e innovadora que garantizaba los intereses fundamentales de ambas naciones sin que ninguna tuviera que renunciar completamente a sus reclamos históricos.",
      "En la ceremonia de firma, celebrada en una sede neutral con la bandera del país anfitrión ondeando junto a las de ambas naciones, Renata e Ilián se estrecharon la mano con una sonrisa apenas disimulada, conscientes de que aquel acuerdo, nacido tanto de la negociación técnica como de una amistad inesperada, representaba probablemente el logro profesional más significativo de sus respectivas carreras diplomáticas hasta ese momento.",
    ],
    questions: [
      {
        question: "What was the negotiation about?",
        options: ["A border dispute", "Sharing the waters of the Auroro River between two countries", "A trade tariff", "A military alliance"],
        correctIndex: 1,
        explanation:
          "\"el conflicto por el uso compartido del río Auroro, cuya cuenca atravesaba tanto su país como el vecino Estado de Marentia.\"",
      },
      {
        question: "What unexpected connection did Renata form with her counterpart Ilián?",
        options: ["They were secretly related", "A shared interest in poetry and classical music that built personal trust", "They had attended the same university", "They were previously married"],
        correctIndex: 1,
        explanation:
          "\"compartía con ella un interés genuino por la poesía y la música clásica.\"",
      },
      {
        question: "What was Renata's key proposal to break the deadlock?",
        options: ["A fixed 50/50 split", "A variable system adjusting water quotas based on actual seasonal rainfall levels", "Building a new dam", "Canceling the treaty entirely"],
        correctIndex: 1,
        explanation:
          "\"proponer un sistema variable que ajustara las cuotas de agua según los niveles reales de precipitación registrados cada temporada.\"",
      },
      {
        question: "How did Renata and Ilián handle presenting the proposal to avoid political backlash?",
        options: ["They leaked it to the press first", "They coordinated simultaneous presentation to both governments so neither appeared to capitulate first", "They presented it only to Renata's government", "They refused to present it at all"],
        correctIndex: 1,
        explanation:
          "\"coordinaron cuidadosamente la presentación simultánea de la propuesta ante ambos gobiernos, evitando así que ninguna de las partes pudiera acusar a la otra de haber capitulado unilateralmente.\"",
      },
    ],
  },
  {
    slug: "mountain-guide-difficult-rescue",
    level: "B2",
    title: "La cordada del silencio",
    subtitle:
      "A veteran mountain guide must lead a dangerous rescue of a stranded climber during a sudden storm.",
    paragraphs: [
      "Tomás llevaba veinticinco años trabajando como guía de montaña en los Andes, y aunque conocía cada sendero, cada grieta y cada cambio repentino de clima de la cordillera como la palma de su mano, jamás había logrado superar del todo el recuerdo de la expedición en la que, quince años atrás, había perdido a su compañero de cordada durante una tormenta que ningún pronóstico había anticipado.",
      "Aquella tarde de mayo, mientras revisaba el parte meteorológico en la base del refugio, recibió una llamada de emergencia: un joven excursionista llamado Bruno, que había ascendido esa misma mañana sin guía y contra las recomendaciones explícitas del centro de montaña, se encontraba atrapado a más de cuatro mil metros de altura, incapaz de descender por sus propios medios debido a una tormenta de nieve que había caído con una rapidez inusual.",
      "El centro de rescate le pidió a Tomás que encabezara la operación, dado que era el guía con mayor experiencia disponible en la zona, pero la propuesta despertó en él un miedo que creía haber controlado hacía años: la posibilidad de repetir, en circunstancias similares, la tragedia que todavía visitaba sus pesadillas con una frecuencia que nunca había confesado del todo a nadie, ni siquiera a su esposa.",
      "Dudó durante minutos que a los organizadores del rescate les parecieron eternos, consciente de que cada instante de indecisión reducía las probabilidades de encontrar con vida al joven excursionista. Finalmente, tras respirar hondo varias veces, aceptó liderar el equipo de rescate, convencido de que su experiencia, precisamente forjada en la tragedia pasada, era lo que podía marcar la diferencia entre la vida y la muerte de Bruno.",
      "Formó un equipo reducido de tres rescatistas, todos con experiencia considerable en condiciones extremas, y emprendieron el ascenso bajo una nevada que dificultaba enormemente la visibilidad. Tomás, a pesar de la tensión evidente que sentía, se obligó a mantener la calma que sabía que sus compañeros necesitaban observar en él para no ceder al pánico ante las condiciones adversas.",
      "A medida que ascendían, la tormenta se intensificaba, y en más de una ocasión Tomás sintió que los recuerdos de la tragedia anterior amenazaban con paralizarlo completamente, sobre todo cuando el equipo tuvo que atravesar una zona de grietas ocultas bajo la nieve reciente, prácticamente idéntica a la que había cobrado la vida de su compañero años atrás.",
      "Localizaron a Bruno finalmente después de casi cuatro horas de ascenso, refugiado tras una roca que apenas lo protegía del viento, con signos evidentes de hipotermia y una pierna posiblemente fracturada tras una caída que él mismo apenas podía explicar con claridad debido a la confusión provocada por el frío extremo.",
      "Tomás evaluó rápidamente la situación y comprendió que descender con un herido, bajo aquellas condiciones climáticas, representaba un riesgo considerable para todo el equipo, un dilema que le recordó dolorosamente las decisiones imposibles que había tenido que tomar quince años atrás, cuando ninguna opción disponible había garantizado un desenlace seguro.",
      "Decidió, sin embargo, actuar con un procedimiento distinto al que había empleado en aquella ocasión anterior: en lugar de forzar un descenso inmediato bajo la tormenta, optó por estabilizar a Bruno en un refugio improvisado, cavado parcialmente en la nieve, y esperar una ventana de mejora meteorológica que el parte actualizado sugería que llegaría en pocas horas.",
      "Aquella espera resultó angustiante para todo el equipo, especialmente para Tomás, que pasó las horas monitoreando constantemente el estado de Bruno mientras luchaba internamente contra el impulso de actuar precipitadamente solo para acallar sus propios fantasmas, en lugar de tomar la decisión más segura para el joven herido.",
      "La ventana meteorológica llegó finalmente, tal como había pronosticado el parte actualizado, y el equipo pudo iniciar el descenso con Bruno estabilizado y consciente, aunque todavía debilitado por el frío y el dolor de su lesión. El descenso, aunque lento y exigente, se completó sin incidentes adicionales, y Bruno fue trasladado de inmediato a un hospital de la región para recibir la atención médica que necesitaba con urgencia.",
      "Aquella noche, ya de vuelta en el refugio, Tomás se permitió llorar por primera vez en años, no de tristeza sino de un alivio profundo que mezclaba el rescate exitoso con la sensación, largamente esperada, de haber hecho las paces con un pasado que llevaba media vida cargando en silencio. Comprendió que el verdadero valor de un guía de montaña no residía en no sentir miedo, sino en saber actuar con sabiduría a pesar de él.",
    ],
    questions: [
      {
        question: "What happened to Tomás fifteen years before the story's events?",
        options: ["He fell off a mountain", "He lost a climbing partner during an unforeseen storm", "He retired from guiding", "He was injured in an avalanche"],
        correctIndex: 1,
        explanation:
          "\"había perdido a su compañero de cordada durante una tormenta que ningún pronóstico había anticipado.\"",
      },
      {
        question: "Why was Bruno stranded on the mountain?",
        options: ["He was pushed by another climber", "He had climbed without a guide, against explicit recommendations, and got caught in a sudden snowstorm", "His equipment failed", "He was lost for days"],
        correctIndex: 1,
        explanation:
          "\"había ascendido esa misma mañana sin guía y contra las recomendaciones explícitas del centro de montaña.\"",
      },
      {
        question: "What decision did Tomás make differently this time compared to fifteen years earlier?",
        options: ["He refused to attempt the rescue", "He stabilized Bruno and waited for a weather window instead of forcing an immediate descent", "He descended immediately regardless of risk", "He sent someone else instead"],
        correctIndex: 1,
        explanation:
          "\"optó por estabilizar a Bruno en un refugio improvisado... y esperar una ventana de mejora meteorológica.\"",
      },
      {
        question: "How did Tomás feel at the end of the story?",
        options: ["Angry and bitter", "A profound relief, feeling he had made peace with his past", "Indifferent", "Determined to quit guiding forever"],
        correctIndex: 1,
        explanation:
          "\"se permitió llorar... no de tristeza sino de un alivio profundo... de haber hecho las paces con un pasado.\"",
      },
    ],
  },
  {
    slug: "el-hilo-que-no-se-corta",
    level: "B2",
    title: "El hilo que no se corta",
    subtitle:
      "A woman flees her broken life in the city and finds, in her grandmother's lace-making, a language that doesn't require explanations.",
    paragraphs: [
      "Noa llegó a Camariñas un martes de niebla, cuando el mar y el cielo eran del mismo color y las casas parecían flotar sobre el puerto. Había dejado Madrid casi sin avisar, con dos maletas y la sensación de que algo en su vida se había roto sin que ella supiera exactamente cuándo. Su abuela Aurora la recibió en la puerta como si la hubiera estado esperando desde hacía semanas, aunque Noa no había llamado para anunciar su llegada.",
      "—No preguntes nada todavía —le dijo, y la hizo pasar a la cocina, donde el mundillo de encaje seguía sobre la mesa, con los bolillos colgando como si alguien acabara de soltarlos un instante antes. Noa se sentó frente a él y reconoció, de golpe, los dibujos que de niña había visto nacer bajo los dedos de su abuela: rosas, ondas, el motivo que aquí todos llaman camariñana.",
      "Durante los primeros días apenas habló. Salía a caminar por el puerto, donde ya no quedaban tantas lanchas como antes, y volvía justo cuando empezaba a anochecer. Su abuela nunca le preguntó qué había pasado en Madrid, aunque era evidente que algo la había dejado vacía por dentro; se limitaba a colocarle los bolillos entre los dedos, como quien enseña a caminar a un niño que ya sabe hacerlo pero lo ha olvidado.",
      "—Aquí no hace falta que cuentes nada —le dijo una tarde, sin levantar la vista del encaje—. Las manos hablan solas, si una las deja.",
      "Poco a poco, Noa fue entendiendo el ritmo: el chasquido de los bolillos al cruzarse, la paciencia que exigía cada alfiler clavado en el patrón de papel. Le sorprendió descubrir que, mientras trabajaba, no pensaba en el despido, ni en el piso que había tenido que dejar, ni en las llamadas que llevaba semanas sin devolver. Por primera vez en meses, su cabeza estaba tan ocupada como sus dedos.",
      "Una noche le preguntó a su abuela si alguna vez había querido irse del pueblo. Aurora tardó en responder, y cuando lo hizo, su voz sonó distinta, más joven. —Quise irme muchas veces —confesó—. Pero cada vez que estaba a punto de hacerlo, me sentaba aquí, con el mundillo, y se me olvidaba por qué quería marcharme.",
      "Noa comprendió entonces que no había llegado a Camariñas por casualidad, ni solo para esconderse de su propia vida. Había llegado porque, sin saberlo, necesitaba que alguien le enseñara otra vez a hacer algo despacio, algo que no pudiera deshacerse con un correo electrónico ni con una firma. Cuando su abuela le ofreció, sin ceremonia alguna, un mundillo más pequeño que había pertenecido a la bisabuela, Noa lo aceptó con una seriedad que la sorprendió a sí misma.",
      "No decidió quedarse para siempre; eso habría sido mentirse. Pero cuando llegó el domingo y tuvo que elegir entre el tren de la tarde y una semana más en Camariñas, se descubrió guardando el billete en el fondo del bolso, sin fecha fija, y sentándose de nuevo frente al mundillo, dispuesta a que sus manos siguieran hablando por ella un poco más.",
    ],
    questions: [
      {
        question: "Why did Noa travel to Camariñas at the start of the story?",
        options: ["Her grandmother had summoned her to help sell the family lace business", "Something in her life in Madrid had fallen apart, though she doesn't explain what", "She had planned a long vacation months in advance", "Her grandmother was seriously ill and needed care"],
        correctIndex: 1,
        explanation:
          "The text says she left with 'la sensación de que algo en su vida se había roto sin que ella supiera exactamente cuándo' (the feeling that something in her life had broken without her knowing exactly when), and later mentions 'el despido' (the layoff) — she never explicitly narrates the cause.",
      },
      {
        question: "What does Aurora tell Noa about the need to explain herself?",
        options: ["That she must tell her everything before she can stay", "That she should call Madrid and apologize immediately", "That there is no need to explain anything — the hands speak on their own if allowed to", "That silence is disrespectful in her house"],
        correctIndex: 2,
        explanation:
          "Aurora says: 'Aquí no hace falta que cuentes nada... Las manos hablan solas, si una las deja' (There's no need to tell anything here... hands speak on their own, if you let them).",
      },
      {
        question: "What does Aurora reveal about her own past when Noa asks if she ever wanted to leave?",
        options: ["She never once considered leaving the village", "She left once but came back for her husband", "She often wanted to leave, but working the lace pillow made her forget why", "She was forced to stay by her own mother"],
        correctIndex: 2,
        explanation:
          "Aurora confesses: 'Quise irme muchas veces... Pero cada vez que estaba a punto de hacerlo, me sentaba aquí, con el mundillo, y se me olvidaba por qué quería marcharme' (I wanted to leave many times... but I'd sit down with the lace pillow and forget why).",
      },
      {
        question: "How does the story end?",
        options: ["Noa firmly decides to move back to Camariñas permanently", "Noa leaves on the Sunday train as originally planned", "Noa buys a plane ticket to return to Madrid immediately", "Noa keeps her train ticket without a fixed date and stays another week"],
        correctIndex: 3,
        explanation:
          "The final lines say she found herself 'guardando el billete en el fondo del bolso, sin fecha fija' and sitting down again at the lace pillow — an open, undecided ending rather than a firm commitment.",
      },
    ],
  },
  {
    slug: "lo-que-no-se-hereda",
    level: "B2",
    title: "Lo que no se hereda",
    subtitle:
      "Three siblings gather at their father's olive grove to decide its fate, and discover that dividing land is easier than dividing memory.",
    paragraphs: [
      "El olivar llevaba en la familia cinco generaciones, y fue precisamente esa cifra la que Marta repitió como si fuera un argumento cuando sus hermanos se sentaron, incómodos, alrededor de la mesa de la cocina. Su padre había muerto en marzo sin dejar instrucciones claras sobre qué hacer con las tierras, solo una nota manuscrita que decía que confiaba en que se pusieran de acuerdo. Marta, que vivía en Madrid desde hacía quince años, quería vender; Julián, el único que se había quedado en el pueblo, se negaba en redondo.",
      "—No es solo tierra —dijo Julián, golpeando la mesa con más fuerza de la que pretendía—. Es lo único que queda de él que todavía respira.",
      "Elena, la pequeña, no había dicho nada en toda la tarde. Miraba por la ventana los olivos que se extendían hasta la colina, los mismos que había trepado de niña mientras sus hermanos discutían sobre quién tenía razón, una costumbre que, según parecía, no habían abandonado con los años. Sabía que si votaba con Marta, la venta se haría casi de inmediato; si votaba con Julián, tendrían que esperar, y quizá pelear, durante meses.",
      "—Si vendiéramos, cada uno recibiría lo suficiente para no volver a preocuparse por el dinero en mucho tiempo —razonó Marta, tratando de sonar más calmada de lo que estaba—. Y no hay nada de malo en eso. Papá también tuvo que dejar cosas atrás cuando era joven.",
      "Julián respondió que aquello era distinto, que su padre nunca había abandonado la tierra sino que la había defendido incluso en los años en que las heladas destruían media cosecha y los bancos ofrecían comprarlo todo por nada. Recordó, con la voz quebrada, las madrugadas en que salían juntos a encender fuegos entre los árboles para que el frío no matara los brotes, y cómo su padre nunca se quejaba, aunque volviera a casa con las manos agrietadas.",
      "—Si él hubiera querido vender, lo habría hecho hace treinta años, cuando de verdad lo necesitábamos —añadió Julián—. No lo hizo. Eso también es una respuesta.",
      "Elena, que hasta entonces se había mantenido al margen, propuso algo que ninguno de los dos había considerado: no vender ni quedarse todos atados al olivar, sino dejarlo un año más bajo el cuidado de Julián, sin tomar ninguna decisión definitiva, y volver a hablarlo después de la próxima cosecha. No era una solución, lo sabía, pero les daba tiempo para que el dolor reciente no fuera quien decidiera por ellos.",
      "Marta aceptó, no porque estuviera convencida, sino porque comprendió que forzar una venta inmediata habría abierto una herida entre sus hermanos que tardaría años en cerrar, si es que llegaba a cerrarse. Aquella noche, antes de volver a Madrid, caminó sola entre los olivos por primera vez en años, y por un momento, sin que pudiera explicarlo del todo, entendió lo que Julián llevaba tanto tiempo intentando decirle.",
    ],
    questions: [
      {
        question: "What disagreement divides the three siblings?",
        options: ["Whether to sell the olive grove or keep it in the family", "Who should inherit their father's house in the village", "Whether to modernize the family's farming equipment", "How to split their father's savings account"],
        correctIndex: 0,
        explanation:
          "The conflict is explicit: 'Marta... quería vender; Julián... se negaba en redondo' (Marta wanted to sell; Julián flatly refused) — the dispute is over the olivar itself.",
      },
      {
        question: "What memory does Julián use to argue against selling?",
        options: ["The time their father won a regional olive-oil prize", "Mornings spent lighting fires among the trees to save the crop from frost", "The day their father planted the first olive tree", "A promise their father made on his deathbed to never sell"],
        correctIndex: 1,
        explanation:
          "Julián recalls 'las madrugadas en que salían juntos a encender fuegos entre los árboles para que el frío no matara los brotes' (the dawns when they went out together to light fires among the trees so the cold wouldn't kill the buds).",
      },
      {
        question: "What evidence does Julián offer that their father never wanted to sell?",
        options: ["A letter their father wrote explicitly refusing all offers", "The fact that he never sold even during hard years when banks offered to buy the land", "A clause in the will forbidding a sale", "Testimony from neighbors who heard him say so"],
        correctIndex: 1,
        explanation:
          "Julián says: 'Si él hubiera querido vender, lo habría hecho hace treinta años, cuando de verdad lo necesitábamos... No lo hizo. Eso también es una respuesta' (If he'd wanted to sell, he would have done it thirty years ago... He didn't. That's an answer too).",
      },
      {
        question: "How does the disagreement get resolved by the end of the story?",
        options: ["Marta forces an immediate sale against her siblings' wishes", "The siblings stop speaking to each other entirely", "Elena proposes postponing any final decision for a year, and Marta accepts", "A court settles the dispute by dividing the land equally"],
        correctIndex: 2,
        explanation:
          "Elena suggests leaving the decision for a year, and the text says 'Marta aceptó, no porque estuviera convencida, sino porque comprendió' that forcing a sale would open a lasting wound — no final decision is made, just a delay.",
      },
    ],
  },
  {
    slug: "la-voz-que-hereda-el-viento",
    level: "B2",
    title: "La voz que hereda el viento",
    subtitle:
      "A copla singer watches her daughter reinvent the songs she spent her life defending, and must decide what tradition is actually for.",
    paragraphs: [
      "Remedios llevaba cantando copla desde los catorce años, cuando su madre la subió a un escenario improvisado en la feria del pueblo y le dijo que no bajara hasta que el público dejara de aplaudir. Cuarenta años después, seguía cantando las mismas canciones casi con las mismas palabras, convencida de que cambiarlas era, de alguna manera, traicionar a quienes se las habían enseñado. Por eso, cuando su hija Alba empezó a mezclar aquellas letras antiguas con guitarras eléctricas y ritmos que Remedios apenas reconocía, sintió que algo se le quebraba por dentro.",
      "—No es que esté mal lo que haces —le dijo una tarde, tratando de elegir bien las palabras—. Es que no sé si sigue siendo lo que era.",
      "Alba, que había crecido escuchando a su madre ensayar en la cocina cada domingo, no pretendía borrar nada; quería, más bien, que aquellas canciones sobrevivieran a un público que ya no llenaba los teatros donde cantaba Remedios. Había reescrito los arreglos, sí, pero conservaba cada verso exactamente como lo había aprendido de niña, palabra por palabra, aunque los acordes que los sostenían fueran otros.",
      "—Si nadie las canta de otra forma, dentro de veinte años nadie las va a cantar de ninguna —respondió Alba, sin levantar la voz, aunque el argumento le pesaba como una acusación que no quería lanzar—. No lo hago para que tú lo apruebes. Lo hago para que no se pierdan.",
      "Remedios no supo qué responder aquella tarde, y durante semanas evitó hablar del tema, como si ignorarlo pudiera devolverle la certeza que había tenido toda la vida. Sin embargo, una noche de sábado, mientras hacía la cena, escuchó por la ventana abierta una melodía que le resultó extrañamente familiar: era una de sus canciones, la que su propia madre le había enseñado, pero con un ritmo que nunca antes había oído, saliendo del cuarto de Alba.",
      "Se quedó de pie junto a la puerta, sin atreverse a entrar, escuchando cómo la letra que ella había cantado mil veces sonaba distinta y, sin embargo, seguía siendo exactamente la misma historia: una mujer que espera, que sufre, que al final elige quedarse. Comprendió entonces que lo que temía perder no era la canción, sino el lugar que ella misma ocupaba en su transmisión.",
      "Cuando Alba le pidió, meses después, que cantara con ella en un festival pequeño de la ciudad, Remedios estuvo a punto de negarse por orgullo. Pero aceptó, con la condición de que fuera ella quien abriera la canción sola, como siempre lo había hecho, antes de que entrara la guitarra eléctrica de su hija.",
      "Aquella noche, sobre un escenario mucho más pequeño que los de su juventud, Remedios cantó los primeros versos con la voz que le quedaba, y cuando Alba entró con su arreglo, en lugar de sentir que le arrebataban algo, sintió, por primera vez en años, que la canción seguía viva precisamente porque alguien había decidido no dejarla quieta.",
    ],
    questions: [
      {
        question: "Why does Remedios initially feel troubled by Alba's music?",
        options: ["Alba refuses to perform in public at all", "Alba is writing entirely new lyrics that replace the old songs", "Alba mixes the traditional lyrics with electric guitars and unfamiliar rhythms", "Alba wants to stop singing copla altogether and switch genres"],
        correctIndex: 2,
        explanation:
          "The text states Alba began 'mezclar aquellas letras antiguas con guitarras eléctricas y ritmos que Remedios apenas reconocía' (mixing the old lyrics with electric guitars and rhythms Remedios barely recognized).",
      },
      {
        question: "What is Alba's justification for changing the arrangements?",
        options: ["She believes the old versions are simply outdated and embarrassing", "A music producer told her it was the only way to get paid", "She fears that if no one sings them differently, in twenty years no one will sing them at all", "She wants to make more money than her mother did"],
        correctIndex: 2,
        explanation:
          "Alba says: 'Si nadie las canta de otra forma, dentro de veinte años nadie las va a cantar de ninguna... Lo hago para que no se pierdan' (If no one sings them differently, in twenty years no one will sing them at all... I do it so they aren't lost).",
      },
      {
        question: "What does Remedios realize while listening outside Alba's door?",
        options: ["That Alba had actually changed the story of the song completely", "That what she feared losing was her own place in passing on the song, not the song itself", "That Alba's version was musically inferior to her own", "That she should forbid Alba from performing the song again"],
        correctIndex: 1,
        explanation:
          "The text says: 'Comprendió entonces que lo que temía perder no era la canción, sino el lugar que ella misma ocupaba en su transmisión' (she understood that what she feared losing wasn't the song, but her own place in passing it on).",
      },
      {
        question: "How does the story resolve at the festival?",
        options: ["Remedios refuses to appear on stage with Alba", "Remedios opens the song alone in the traditional style before Alba's arrangement joins in", "Alba abandons her electric arrangement to please her mother", "The two argue publicly and the performance is cancelled"],
        correctIndex: 1,
        explanation:
          "Remedios agrees 'con la condición de que fuera ella quien abriera la canción sola... antes de que entrara la guitarra eléctrica de su hija' — she sings the opening verses alone, then Alba's arrangement enters.",
      },
    ],
  },
  {
    slug: "el-horno-de-la-calle-mayor",
    level: "B2",
    title: "El horno de la calle Mayor",
    subtitle:
      "An aging baker teaches his granddaughter the old wood-fired method before his hands, and not just his oven, begin to fail him.",
    paragraphs: [
      "Cándido llevaba cincuenta y tres años levantándose a las cuatro de la madrugada para encender el horno de leña de la calle Mayor, el mismo que había heredado de su padre y que, según decían en el pueblo, hacía el mejor pan de toda la comarca. Últimamente, sin embargo, le costaba más de lo habitual cargar los troncos, y en más de una ocasión había tenido que sentarse a mitad de la tarea, algo que jamás le había pasado antes.",
      "Su nieta Sara había vuelto de la ciudad hacía tres meses, después de que la empresa donde trabajaba cerrara sin previo aviso. No tenía intención de quedarse mucho tiempo, o eso se repetía cada mañana mientras ayudaba a su abuelo con el reparto, pero cada mañana también encontraba una excusa nueva para posponer su marcha.",
      "—No es que necesite ayuda —le dijo Cándido una mañana, mientras se frotaba la espalda con gesto disimulado—. Es que me gusta que estés aquí.",
      "Sara sabía que mentía, o al menos que no decía toda la verdad. Había visto cómo, en los últimos meses, su abuelo tardaba cada vez más en amasar, y cómo a veces se quedaba mirando el horno encendido con una expresión que no era cansancio, sino algo más parecido al miedo. Una tarde, mientras cerraban la panadería, una cadena de supermercados de la capital le ofreció a Cándido comprar el local para instalar allí una franquicia de panadería industrial; el dinero que ofrecían habría bastado para que su abuelo se jubilara sin preocupaciones.",
      "—Si aceptara, no tendrías que preocuparte más por mí —le dijo Cándido a su nieta, casi como si le costara pronunciar las palabras—. Podrías volver a la ciudad tranquila.",
      "Sara no respondió enseguida. En vez de eso, le pidió que le enseñara, esa misma noche, a calcular el punto exacto de la masa con solo tocarla, un conocimiento que su abuelo nunca había necesitado explicar con números porque lo llevaba en los dedos desde niño. Cándido, sorprendido, encendió el horno una hora antes de lo habitual y, por primera vez en meses, trabajó sin quejarse del cansancio.",
      "Durante las semanas siguientes, Sara aprendió a leer el fuego como quien aprende un idioma nuevo: cuándo la leña estaba lista, cuánto tardaba en templarse la piedra del horno, en qué momento exacto había que meter el pan para que la corteza saliera oscura pero no quemada. Cándido, mientras tanto, hablaba menos de su espalda y más de recetas, como si al transmitirlas se sintiera menos urgido por el tiempo que le quedaba frente al horno.",
      "No rechazaron la oferta del supermercado de inmediato, ni Sara prometió quedarse para siempre; ambos sabían que las promesas grandes rara vez se cumplen tal como se hacen. Pero la mañana en que Cándido, por primera vez en su vida, dejó que fuera su nieta quien decidiera sola el punto de cocción del pan, salió a la calle a tomar un café con una calma que hacía años no sentía, sabiendo que el horno seguiría encendido aunque él, algún día, no pudiera encenderlo.",
    ],
    questions: [
      {
        question: "Why did Sara return to her grandfather's village?",
        options: ["She was sent by the supermarket chain to negotiate a purchase", "Her company in the city closed unexpectedly and she lost her job", "Her grandfather asked her to come manage the bakery", "She had always planned to take over the family business"],
        correctIndex: 1,
        explanation:
          "The text says Sara returned 'después de que la empresa donde trabajaba cerrara sin previo aviso' (after the company she worked for closed without warning).",
      },
      {
        question: "What worries Sara about her grandfather in the months after her return?",
        options: ["He is spending too much money on new equipment", "He refuses to teach her anything about the bakery", "He is increasingly slow and tired, and looks at the oven with something like fear", "He wants to sell the bakery immediately without telling her"],
        correctIndex: 2,
        explanation:
          "The narration notes he 'se quedaba mirando el horno encendido con una expresión que no era cansancio, sino algo más parecido al miedo' (he'd stare at the lit oven with an expression that wasn't tiredness, but closer to fear).",
      },
      {
        question: "What offer does Cándido receive, and what does he say about it to Sara?",
        options: ["A supermarket chain offers to buy the bakery, and he says accepting it would let Sara return to the city without worrying about him", "A rival baker offers to merge businesses, and Cándido refuses outright", "The town hall offers a subsidy, and Cándido insists on refusing all outside help", "A journalist offers to write about the bakery, and Cándido feels flattered"],
        correctIndex: 0,
        explanation:
          "Cándido tells her: 'Si aceptara, no tendrías que preocuparte más por mí... Podrías volver a la ciudad tranquila' (If I accepted, you wouldn't have to worry about me anymore... you could go back to the city with peace of mind).",
      },
      {
        question: "How does the story end?",
        options: ["Cándido sells the bakery and retires to live with Sara in the city", "Sara leaves for the city without resolving anything with her grandfather", "The offer isn't refused and nothing permanent is decided, but Cándido lets Sara decide the bread's baking point alone, and feels at peace", "The bakery closes permanently due to lack of customers"],
        correctIndex: 2,
        explanation:
          "The final paragraph says they don't reject the offer immediately, but Cándido 'dejó que fuera su nieta quien decidiera sola el punto de cocción del pan' and felt a calm he hadn't felt in years — an open but hopeful ending.",
      },
    ],
  },
  {
    slug: "el-farero-de-punta-fria",
    level: "B2",
    title: "El farero de Punta Fría",
    subtitle:
      "The last human keeper of a lighthouse must hand his post to a machine, and figure out what, if anything, he gets to take with him.",
    paragraphs: [
      "Elías llevaba veintiocho años subiendo los noventa y siete escalones del faro de Punta Fría cada noche, encendiendo la luz exactamente a la hora en que el sol terminaba de hundirse en el mar Cantábrico. Su padre había hecho lo mismo antes que él, y su abuelo antes que su padre, de modo que cuando la Autoridad Portuaria le comunicó que el faro sería automatizado, Elías tuvo la sensación de que no le estaban quitando un trabajo, sino cortando el último hilo que lo unía a tres generaciones de hombres que habían mirado ese mismo mar.",
      "Su hijo Diego llegó un viernes por la tarde, enviado, según dijo, para ayudarlo con la mudanza, aunque Elías sospechaba que en realidad lo habían mandado para asegurarse de que no hiciera ninguna tontería. Diego vivía en Santander desde hacía años, trabajaba en algo relacionado con seguros que su padre nunca había terminado de entender, y visitaba el faro con la frecuencia justa para no sentirse culpable.",
      "—No tienes que quedarte a ver cómo instalan el sistema nuevo —le dijo Elías la primera noche, mientras cenaban en silencio—. Puedo hacerlo solo.",
      "—No he venido por el sistema —respondió Diego, sin mirarlo—. He venido por ti.",
      "Durante los días siguientes, unos técnicos llegaron para instalar un mecanismo automático que encendería y apagaría la luz sin que nadie tuviera que subir jamás aquellas escaleras. Elías los observó trabajar desde una distancia prudente, sin ofrecer ayuda ni hacer preguntas, como si temiera que acercarse demasiado fuera a hacerle admitir que aquello, en efecto, funcionaba mejor que él.",
      "La última noche antes de que el sistema entrara en funcionamiento, Elías subió una vez más, seguido por Diego, que nunca antes había hecho aquel ascenso completo. Arriba, mientras encendía la luz por última vez con sus propias manos, le explicó a su hijo cosas que jamás había tenido paciencia para contarle de niño: cómo distinguir un barco pesquero de uno de recreo por la forma en que se balanceaba, qué nubes anunciaban tormenta antes de que el cielo se oscureciera, por qué su abuelo insistía en engrasar cada tornillo aunque nadie se lo hubiera pedido.",
      "—Si algún día me hubieran preguntado si valía la pena una vida entera por esto —dijo Elías, mirando el haz de luz girar sobre el agua—, habría dicho que sí sin dudarlo. Ahora ya no sé qué decir, porque nadie me lo pregunta.",
      "Diego no supo qué responder, pero antes de bajar por última vez, le pidió a su padre el viejo cuaderno de bitácora donde, durante veintiocho años, Elías había anotado cada guardia, cada tormenta, cada barco avistado. No era el faro lo que podía llevarse consigo, pero sí aquellas páginas, y mientras las guardaba con cuidado en su bolsa, Elías sintió, por primera vez desde que había recibido la noticia, que algo de todo aquello sobreviviría.",
    ],
    questions: [
      {
        question: "What change is about to happen to the lighthouse at Punta Fría?",
        options: ["It is going to be demolished to build a hotel", "It will be automated, ending the need for a human keeper", "It will be sold to a private collector", "It will be converted into a museum with tour guides"],
        correctIndex: 1,
        explanation:
          "The story opens with the Autoridad Portuaria informing Elías 'que el faro sería automatizado' (that the lighthouse would be automated), ending his role as keeper.",
      },
      {
        question: "Why does Diego say he came to visit that weekend?",
        options: ["\"He venido por ti\" — he came for his father, not for the new system", "He came to inspect the new automated equipment for his job", "He came to convince his father to sell the lighthouse", "He came only because his mother insisted he visit"],
        correctIndex: 0,
        explanation:
          "When Elías says he can handle the installation alone, Diego responds: 'No he venido por el sistema... He venido por ti' (I didn't come for the system... I came for you).",
      },
      {
        question: "What does Elías teach Diego during their final climb together?",
        options: ["How to operate the new automated lighting system", "How to distinguish boat types by their movement and read the clouds for coming storms", "How to negotiate with the Autoridad Portuaria for compensation", "How to write official reports about the lighthouse's history"],
        correctIndex: 1,
        explanation:
          "Elías explains 'cómo distinguir un barco pesquero de uno de recreo por la forma en que se balanceaba, qué nubes anunciaban tormenta antes de que el cielo se oscureciera' — practical knowledge from decades of watching the sea.",
      },
      {
        question: "What does the story's ending suggest Elías is able to keep?",
        options: ["His job, since the automation plan is cancelled at the last minute", "The physical light mechanism, which he is allowed to take home", "The logbook where he recorded twenty-eight years of watches, storms, and sightings", "A formal position as a tour guide at the now-automated lighthouse"],
        correctIndex: 2,
        explanation:
          "Diego asks for 'el viejo cuaderno de bitácora donde, durante veintiocho años, Elías había anotado cada guardia, cada tormenta, cada barco avistado' — the logbook is what survives, not the post itself.",
      },
    ],
  },
  {
    slug: "el-ultimo-mural-de-la-fabrica",
    level: "B2",
    title: "El último mural de la fábrica",
    subtitle:
      "A muralist is hired to paint a wall that will be demolished within the month, and finds that impermanence can be its own kind of honesty.",
    paragraphs: [
      "A Rosa le encargaron pintar un mural en el muro exterior de la antigua fábrica de conservas de Bilbao, la misma que llevaba veinte años cerrada y que, según habían anunciado ya en el ayuntamiento, sería derribada en menos de un mes para construir un edificio de apartamentos. Le pareció extraño que alguien pagara por decorar algo que estaba condenado a desaparecer tan pronto, pero la organización cultural que financiaba el proyecto insistió en que precisamente por eso valía la pena: querían que el barrio se despidiera de la fábrica con algo hermoso.",
      "El primer día, mientras montaba el andamio, un hombre mayor se acercó a observarla sin decir nada. Se llamaba Benito, había trabajado en aquella fábrica durante treinta y cuatro años, y desde que la cerraron pasaba las mañanas caminando por el barrio sin un destino claro, como si su cuerpo todavía obedeciera un horario que ya no existía.",
      "—¿Vas a pintar algo bonito para taparlo, o algo que lo recuerde? —le preguntó, con una voz que no sonaba hostil, solo cansada.",
      "Rosa no supo qué responder al principio. Había planeado un diseño abstracto, formas y colores que había usado ya en otros murales de otras ciudades, sin relación alguna con aquel lugar en particular. Pero la pregunta de Benito se le quedó clavada durante toda la tarde, y esa noche, en lugar de dormir, empezó a bocetar algo distinto.",
      "Volvió a buscar a Benito al día siguiente y le pidió que le contara cómo era trabajar allí dentro: el ruido de las máquinas, el olor del pescado en salazón, los turnos de noche, los nombres de los compañeros que ya habían muerto. Benito, que llevaba años sin que nadie le preguntara nada sobre aquello, habló durante horas, y Rosa fue anotando cada detalle como quien recoge algo antes de que se lo lleve la marea.",
      "El mural que finalmente pintó no representaba máquinas ni obreros de manera literal, sino manos: decenas de manos superpuestas, en distintos tonos, algunas jóvenes y otras arrugadas, todas trabajando sobre lo que podía leerse, si uno se fijaba bien, como una lata de conserva abierta. Cuando Benito lo vio terminado, no dijo nada durante un buen rato; solo se quedó de pie, mirándolo, con los brazos cruzados.",
      "—Va a durar menos de un mes —dijo finalmente Rosa, casi disculpándose, como si temiera haberlo hecho todo para nada.",
      "—Todo lo que de verdad importó aquí dentro duró menos de un mes, si lo piensas bien —respondió Benito, sin apartar la vista del muro—. Un turno, una jornada, un abrazo de despedida. Lo que dura no es lo que se queda pintado en una pared, sino lo que alguien decide recordar. Y de esto, ya me acordaré yo por los dos.",
    ],
    questions: [
      {
        question: "Why does Rosa initially find the mural commission strange?",
        options: ["The factory owners refuse to pay for the materials", "The wall will be demolished within a month, yet she's still asked to decorate it beautifully", "The neighborhood association wants no art at all on the building", "The mural must be finished within a single day"],
        correctIndex: 1,
        explanation:
          "The factory 'sería derribada en menos de un mes' (would be demolished in less than a month), and Rosa finds it strange that anyone would pay to decorate something so soon to disappear.",
      },
      {
        question: "What question does Benito ask Rosa that changes her approach to the mural?",
        options: ["Whether she will be paid fairly for her work", "Whether she is going to paint something pretty to cover the factory up, or something that remembers it", "Whether she has ever worked in a factory herself", "Whether the mural will survive the demolition"],
        correctIndex: 1,
        explanation:
          "Benito asks: '¿Vas a pintar algo bonito para taparlo, o algo que lo recuerde?' (Are you going to paint something pretty to cover it up, or something that remembers it?) — this reframes her whole design.",
      },
      {
        question: "What does the finished mural depict?",
        options: ["A realistic portrait of the factory workers at their machines", "Dozens of overlapping hands of different ages, working over what reads as an open can", "An abstract geometric pattern unrelated to the factory", "A landscape of the sea and the fishing boats that supplied the factory"],
        correctIndex: 1,
        explanation:
          "The text describes 'decenas de manos superpuestas, en distintos tonos... todas trabajando sobre lo que podía leerse... como una lata de conserva abierta' (dozens of overlapping hands... working over what could be read as an open tin can).",
      },
      {
        question: "What is Benito's final response when Rosa apologizes that the mural will only last a month?",
        options: ["He tells her she wasted her time and should have refused the job", "He says the demolition should be stopped by the neighborhood", "He says what mattered inside the factory also lasted short spans of time, and that memory, not paint, is what endures", "He asks her to repaint it somewhere more permanent"],
        correctIndex: 2,
        explanation:
          "Benito says: 'Todo lo que de verdad importó aquí dentro duró menos de un mes... Lo que dura... es lo que alguien decide recordar. Y de esto, ya me acordaré yo por los dos' (Everything that truly mattered here also lasted less than a month... what endures is what someone chooses to remember. And I'll remember this for both of us).",
      },
    ],
  },
  {
    slug: "el-tallista-de-la-ermita",
    level: "B2",
    title: "El tallista de la ermita",
    subtitle:
      "In Antigua, an old santero carves the figure for next year's Holy Week procession while his son prepares to leave for a country that promises more than this one can.",
    paragraphs: [
      "Don Efraín tallaba santos de madera desde antes de que naciera su hijo Marcos, y en el taller de su casa, en las afueras de Antigua, guardaba imágenes a medio terminar que llevaban décadas esperando su turno. La cofradía del barrio le había encargado, ese año, una nueva imagen para la procesión de Semana Santa, y aunque Efraín había aceptado sin dudarlo, sentía que sus manos ya no obedecían con la misma precisión que antes.",
      "Marcos, que había ayudado a su padre desde niño a lijar y barnizar, había decidido irse a Estados Unidos con un primo que ya llevaba allí dos años trabajando en la construcción. Se lo comunicó a su padre una tarde, mientras este raspaba con cuidado el rostro apenas esbozado de la nueva talla, y durante un largo rato ninguno de los dos dijo nada.",
      "—Si me quedo, no sé qué voy a poder ofrecerles a mis hijos, cuando los tenga —dijo finalmente Marcos, con la vista fija en las virutas que caían al suelo—. Aquí no hay trabajo, papá. Ya lo sabes.",
      "Efraín no discutió; sabía que su hijo tenía razones que él mismo, de más joven, habría entendido perfectamente. Pero le pidió, antes de que se marchara, que se quedara unas semanas más para ayudarlo a terminar la imagen, con la excusa de que necesitaba otro par de manos para las partes más delicadas, aunque en realidad lo que quería era tener a su hijo cerca un poco más de tiempo.",
      "Durante aquellas semanas, Efraín le enseñó a Marcos, por primera vez con verdadera paciencia, los secretos que nunca había tenido tiempo de transmitirle del todo: cómo leer la veta de la madera para que la gubia no se resistiera, cómo dorar los pliegues de una túnica sin que el pan de oro se quebrara, cómo dejar que el rostro de un santo pareciera triste sin que pareciera muerto. Marcos, que siempre había considerado aquel oficio como el trabajo de su padre y no como algo suyo, empezó a mirarlo con otros ojos.",
      "La noche antes de que Marcos tomara el autobús hacia la frontera, terminaron juntos la imagen, y Efraín le pidió que firmara con sus iniciales, discretamente, en la base de madera, junto a las suyas propias, como se había hecho en el taller desde hacía tres generaciones. Marcos se resistió al principio, diciendo que no lo merecía, pero su padre insistió: —Esto ya es tan tuyo como mío. Vayas donde vayas.",
      "El día de la procesión, Efraín caminó detrás de la imagen entre el gentío, solo, mientras su hijo cruzaba, en ese mismo momento, un desierto a cientos de kilómetros de allí. No sabía si Marcos regresaría algún día para ver con sus propios ojos lo que habían hecho juntos, pero sabía que Marcos llevaba consigo, en el bolsillo, la pequeña gubia que él le había regalado antes de despedirse, la misma que su propio padre le había dado a Efraín.",
      "Meses después llegó una carta breve, sin muchos detalles sobre la vida al otro lado de la frontera, pero con una frase que Efraín leyó varias veces antes de guardarla en el cajón donde guardaba también las herramientas más antiguas del taller: \"Aquí no hay madera que tallar, papá, pero cuando cierro los ojos, todavía sé exactamente cómo se hace\".",
    ],
    questions: [
      {
        question: "What decision does Marcos announce to his father?",
        options: ["He wants to take over the workshop full-time", "He plans to leave for the United States to work construction with a cousin", "He wants to sell the unfinished carvings in the workshop", "He wants to enroll in an art school in the capital"],
        correctIndex: 1,
        explanation:
          "The text says Marcos 'había decidido irse a Estados Unidos con un primo que ya llevaba allí dos años trabajando en la construcción' (had decided to go to the United States with a cousin already working construction there).",
      },
      {
        question: "Why does Marcos say he needs to leave, according to his own words?",
        options: ["\"Aquí no hay trabajo\" — he says there's no work there and he doesn't know what he could offer future children if he stays", "He says he simply dislikes his father's trade", "He says the cofradía refused to pay his father fairly", "He says he wants adventure more than economic necessity"],
        correctIndex: 0,
        explanation:
          "Marcos says: 'Si me quedo, no sé qué voy a poder ofrecerles a mis hijos... Aquí no hay trabajo, papá' (If I stay, I don't know what I'll be able to offer my children... There's no work here, dad).",
      },
      {
        question: "Why does Efraín ask Marcos to stay a few more weeks before leaving?",
        options: ["He genuinely needs the extra hands and has no other motive", "The cofradía forbids Marcos from leaving before the carving is done", "Officially it's to help finish the carving, but really he wants more time with his son", "He hopes Marcos will change his mind about leaving entirely"],
        correctIndex: 2,
        explanation:
          "The text says his excuse was needing help with delicate parts, 'aunque en realidad lo que quería era tener a su hijo cerca un poco más de tiempo' (though what he really wanted was to keep his son close a little longer).",
      },
      {
        question: "What does the closing letter from Marcos reveal?",
        options: ["He has decided to return home immediately", "He has found a wood-carving workshop abroad", "He has no wood to carve there, but says he still remembers exactly how it's done", "He regrets learning the craft at all"],
        correctIndex: 2,
        explanation:
          "Marcos writes: 'Aquí no hay madera que tallar, papá, pero cuando cierro los ojos, todavía sé exactamente cómo se hace' (There's no wood to carve here, dad, but when I close my eyes, I still know exactly how it's done) — the craft survives in memory even without the material.",
      },
    ],
  },
  {
    slug: "la-lonja-de-las-seis",
    level: "B2",
    title: "La lonja de las seis",
    subtitle:
      "In a fading Asturian fishing village, an old auctioneer watches the ritual that structured his whole life lose its buyers one by one.",
    paragraphs: [
      "Cada mañana, a las seis en punto, Xosé abría la lonja de Luarca y esperaba a que los pocos barcos que aún salían a faenar regresaran con sus cajas de pescado. Llevaba cuarenta años cantando las pujas con la misma voz ronca y rápida que había heredado, según decía, de su propio padre, aunque cada vez eran menos los compradores que se acercaban a levantar la mano.",
      "El puerto había cambiado más en los últimos diez años que en los treinta anteriores. Un supermercado de la comarca había empezado a comprar directamente a un par de armadores grandes, sin pasar por la lonja, ofreciendo precios que Xosé no podía ni quería igualar, porque hacerlo habría significado renunciar al sistema de subasta que, según él, garantizaba un precio justo tanto para el pescador como para el comprador pequeño.",
      "Su hija Marina trabajaba de administrativa en Oviedo y volvía al pueblo solo los fines de semana, cuando el olor a salitre y a gasoil todavía la recibía como si nunca se hubiera ido. Un sábado, mientras ayudaba a su padre a ordenar las cajas vacías, le preguntó, con más delicadeza de la habitual, si no le parecía momento de jubilarse.",
      "—¿Y quién va a cantar la puja si me voy? —respondió Xosé, sin dejar de trabajar—. No es un trabajo que se aprenda en un curso. Se aprende aquí, con el frío entrando por la manga y el pescado todavía vivo delante.",
      "Marina sabía que ninguno de sus primos ni de los hijos de los pescadores del pueblo quería aprender el oficio; todos habían estudiado o se habían marchado a trabajar a otra cosa, convencidos de que la lonja no tenía futuro. Se lo dijo a su padre con cuidado, esperando que él ya lo supiera, y en efecto, Xosé asintió sin sorpresa, como quien confirma algo que lleva tiempo temiendo.",
      "—Lo sé desde hace años —admitió—. Pero mientras yo pueda abrir esa puerta a las seis, alguien va a poder vender su pescado sin que se lo compre un camión antes de que toque tierra. Eso, para mí, todavía vale la pena, aunque sea el último que lo haga.",
      "Aquel domingo, antes de volver a Oviedo, Marina se quedó a ver la subasta de la mañana por primera vez en años, de pie junto a la puerta, observando cómo su padre cantaba los precios con una energía que no correspondía a sus setenta años ni al puñado de compradores que quedaban. No dijo nada durante todo el proceso, pero cuando terminó, se acercó y le preguntó si podía enseñarle, aunque fuera solo los fines de semana, a llevar los números de las pujas.",
      "Xosé no le prometió que aquello salvaría la lonja, ni que ella se quedaría a hacerlo cuando él ya no pudiera. Pero por primera vez en mucho tiempo, cuando cerró la puerta esa mañana, no sintió que cerraba algo que iba a desaparecer sin dejar rastro.",
    ],
    questions: [
      {
        question: "What is threatening the future of the fish auction (lonja) in Luarca?",
        options: ["New fishing regulations from the government", "A supermarket buying directly from large boat owners, bypassing the auction", "A storm that destroyed the port infrastructure", "A lack of fish in the surrounding waters"],
        correctIndex: 1,
        explanation:
          "The text explains a supermarket 'había empezado a comprar directamente a un par de armadores grandes, sin pasar por la lonja' (had begun buying directly from a couple of large boat owners, bypassing the auction house).",
      },
      {
        question: "Why does Xosé refuse to simply retire when Marina suggests it?",
        options: ["He believes no one else could learn to auction properly and someone must keep the door open for small sellers", "He needs the income and has no pension", "He is legally obligated to keep working for another decade", "He doesn't trust Marina to take over the family finances"],
        correctIndex: 0,
        explanation:
          "Xosé says: 'mientras yo pueda abrir esa puerta a las seis, alguien va a poder vender su pescado sin que se lo compre un camión antes de que toque tierra. Eso... todavía vale la pena' — he keeps the auction alive for the small sellers' sake.",
      },
      {
        question: "What does Marina report to her father about the younger generation in the village?",
        options: ["They are eager to learn the auctioneering trade", "None of her cousins or the fishermen's children want to learn the trade — they've all studied or left", "They want to unionize against the supermarket chain", "They are planning to buy the lonja from Xosé"],
        correctIndex: 1,
        explanation:
          "The text states 'ninguno de sus primos ni de los hijos de los pescadores del pueblo quería aprender el oficio; todos habían estudiado o se habían marchado' (none of her cousins nor the fishermen's children wanted to learn the trade).",
      },
      {
        question: "How does the story end?",
        options: ["Marina moves back permanently and takes over the lonja immediately", "The lonja closes for good after Xosé's final auction", "Marina asks to be taught the auction bookkeeping on weekends, and Xosé no longer feels the lonja will vanish without a trace, though nothing is guaranteed", "Xosé sells the business to the supermarket chain"],
        correctIndex: 2,
        explanation:
          "Marina asks 'si podía enseñarle, aunque fuera solo los fines de semana, a llevar los números de las pujas,' and though Xosé makes no promises, he no longer feels he's closing something doomed to vanish without a trace.",
      },
    ],
  },
  {
    slug: "los-titiriteros-de-siempre",
    level: "B2",
    title: "Los titiriteros de siempre",
    subtitle:
      "A family of traveling puppeteers crosses the same small towns every summer, until the youngest daughter starts dreaming of a stage that doesn't move.",
    paragraphs: [
      "La familia de Anselmo llevaba tres generaciones recorriendo los pueblos de la provincia de Teruel con la misma furgoneta destartalada, montando su pequeño teatrillo de títeres en las plazas mayores durante las fiestas patronales. Su hija Clara, de diecinueve años, había crecido entre bambalinas de tela y muñecos de madera tallados por su bisabuelo, y sabía manejar cada personaje del repertorio familiar antes de aprender a leer con fluidez.",
      "Aquel verano, sin embargo, Clara llevaba semanas callada durante los trayectos, mirando por la ventanilla los pueblos que se repetían casi idénticos entre sí: la misma plaza, el mismo tipo de público, los mismos aplausos amables de gente que ya conocía la función de memoria porque la había visto crecer a ella, a su padre y a su abuelo antes que a su padre.",
      "—Me han admitido en la escuela de arte dramático de Zaragoza —le confesó a su padre una noche, mientras recogían el escenario después de la última función—. Empieza en septiembre.",
      "Anselmo no dijo nada durante un rato largo, ocupado en desmontar con cuidado excesivo una de las cortinas del teatrillo. Sabía que aquel momento llegaría tarde o temprano; lo que no sabía era cuánto le costaría, en realidad, escuchar la noticia en voz alta, aunque llevara meses temiéndola en silencio.",
      "—¿Y qué va a pasar con la función, si tú no estás? —preguntó finalmente, tratando de que no sonara como un reproche, aunque los dos sabían que lo era, al menos un poco.",
      "—La función va a seguir existiendo aunque yo no esté en la furgoneta —respondió Clara, con más firmeza de la que esperaba tener—. Pero yo necesito aprender otras cosas, papá. No quiero dejar los títeres. Quiero aprender a dirigir, a escribir para el teatro de verdad, y después, si quiero, volver a esto con algo nuevo que ofrecer.",
      "Anselmo no supo si creerle del todo, pero algo en la seguridad con la que hablaba le recordó a sí mismo, treinta años atrás, cuando había insistido ante su propio padre en cambiar el repertorio clásico por historias que él mismo escribía, contra la opinión de todo el pueblo que los veía actuar.",
      "El último día del verano, antes de que Clara tomara el autobús a Zaragoza, la familia montó una función más, esta vez solo para ellos, en el patio trasero de la casa. Clara manejó, por última vez en mucho tiempo, al títere más antiguo de la familia, el que había tallado su bisabuelo, y cuando terminó, se lo entregó a su hermano pequeño, que apenas sabía sujetar los hilos.",
      "—Cuídalo tú ahora —le dijo, y por la forma en que lo dijo, Anselmo entendió que su hija no se estaba despidiendo de los títeres, sino simplemente aprendiendo, a su manera, a llevarlos consigo sin necesidad de la furgoneta.",
    ],
    questions: [
      {
        question: "What has Clara's family been doing for three generations?",
        options: ["Running a traveling puppet theater through towns in Teruel province", "Selling wooden crafts at regional markets", "Managing a permanent theater in Zaragoza", "Touring as musicians during local festivals"],
        correctIndex: 0,
        explanation:
          "The story opens: 'La familia de Anselmo llevaba tres generaciones recorriendo los pueblos de la provincia de Teruel... montando su pequeño teatrillo de títeres' (the family had spent three generations touring Teruel's towns setting up their small puppet theater).",
      },
      {
        question: "What news does Clara give her father?",
        options: ["She has been accepted into a drama school in Zaragoza starting in September", "She wants to sell the family's puppets to a museum", "She is getting married and leaving the family business", "She wants to permanently retire the puppet show"],
        correctIndex: 0,
        explanation:
          "Clara says: 'Me han admitido en la escuela de arte dramático de Zaragoza... Empieza en septiembre' (I've been admitted to the drama school in Zaragoza... It starts in September).",
      },
      {
        question: "How does Clara explain her decision to her father?",
        options: ["She says she hates puppetry and wants nothing more to do with it", "She says she wants to learn directing and writing, and perhaps return later with something new to offer", "She says her father forced her to stay too long already", "She says the family business is losing money and must close"],
        correctIndex: 1,
        explanation:
          "Clara says: 'yo necesito aprender otras cosas... Quiero aprender a dirigir, a escribir para el teatro de verdad, y después, si quiero, volver a esto con algo nuevo que ofrecer.'",
      },
      {
        question: "What does Clara do on her last day before leaving, and what does it suggest?",
        options: ["She burns the old puppets in a symbolic break with the past", "She hands the family's oldest puppet to her younger brother, suggesting she is passing on the tradition rather than abandoning it", "She sells the puppet theater equipment to another family", "She refuses to perform one last time, upset with her father"],
        correctIndex: 1,
        explanation:
          "Clara gives her brother the great-grandfather's puppet saying 'Cuídalo tú ahora,' and Anselmo understands 'que su hija no se estaba despidiendo de los títeres, sino simplemente aprendiendo... a llevarlos consigo' — she's continuing the tradition, not ending it.",
      },
    ],
  },
  {
    slug: "la-posada-del-cruce",
    level: "B2",
    title: "La posada del cruce",
    subtitle:
      "When a new highway routes travelers around her mountain inn, a recent widow must decide whether the place still has a reason to exist.",
    paragraphs: [
      "Teresa llevaba treinta y un años al frente de la posada del cruce, en pleno Pirineo oscense, un negocio que había levantado junto a su marido Ramón desde que ambos eran apenas dos jóvenes sin nada más que un edificio medio derruido y demasiadas ganas de quedarse en el pueblo. Ramón había muerto en invierno, tras una enfermedad que ninguno de los dos había querido nombrar en voz alta hasta que ya no quedaba otra opción, y desde entonces Teresa gestionaba sola las pocas habitaciones que todavía se alquilaban.",
      "El golpe definitivo llegó en primavera, cuando terminaron de construir la nueva autovía que rodeaba el pueblo por el norte, ahorrando a los conductores casi cuarenta minutos de curvas de montaña. De la noche a la mañana, el cruce donde se levantaba la posada dejó de ser un paso obligado y se convirtió en un desvío que casi nadie tomaba ya.",
      "Su hijo Óscar, que vivía en Zaragoza y trabajaba en el sector turístico, le propuso reconvertir la posada en un alojamiento de turismo rural de lujo, con spa y cocina de autor, algo que, según sus cálculos, podría atraer a un público completamente distinto y más dispuesto a pagar. Traía consigo un proyecto detallado, con planos y presupuestos, convencido de que era la única forma de salvar el negocio.",
      "—No sé si quiero que esto se convierta en otra cosa —le dijo Teresa, mirando los planos sin verlos realmente—. Esto es lo que hicimos tu padre y yo. Si lo cambio tanto, no sé si seguiría siendo nuestro.",
      "Óscar insistió, con la paciencia de quien ya ha discutido lo mismo varias veces, en que si no cambiaba nada, la posada terminaría cerrando en menos de dos años, y entonces no habría ni turismo rural ni recuerdo de su padre, solo un edificio vacío pudriéndose junto a una carretera que ya nadie usaba. Teresa sabía que tenía razón, al menos en parte, pero no conseguía imaginarse sirviendo menús de autor en el mismo comedor donde Ramón había cocinado durante treinta años un cocido que no necesitaba presentación.",
      "Pasó el verano dándole vueltas al asunto, atendiendo a los pocos huéspedes que todavía llegaban, casi siempre gente mayor que recordaba la posada de otros tiempos y que se sorprendía, casi con alivio, de encontrarla igual que siempre. Una de esas huéspedes, una mujer de Barcelona que había parado allí de joven con su propio marido, ya fallecido, le dijo una noche que no cambiara nada, que en un mundo que se movía tan rápido, encontrar un lugar exactamente igual a como lo recordaba valía más de lo que Teresa imaginaba.",
      "Aquella conversación no resolvió el problema del dinero, ni convenció del todo a Óscar, pero le dio a Teresa una idea que no era ni la suya original ni la de su hijo: mantendría la posada tal como era, sin spa ni cocina de autor, pero empezaría a anunciarla, con ayuda de Óscar, como lo que realmente ofrecía, un lugar detenido en el tiempo, para quienes buscaran exactamente eso.",
      "No sabía si funcionaría, y se lo dijo a su hijo con toda sinceridad la noche en que llegaron a ese acuerdo a medias. Pero cuando, semanas después, una pareja joven llegó preguntando específicamente por la posada que no había cambiado en treinta años, Teresa sintió, por primera vez desde el entierro de Ramón, que quizás no estaba sola defendiendo algo condenado a desaparecer.",
    ],
    questions: [
      {
        question: "What recent event has changed Teresa's life before the story's central conflict?",
        options: ["She got divorced from her husband Ramón", "Her husband Ramón died over the winter after an illness", "She sold half the inn to a business partner", "Her son Óscar moved back to help her run the inn"],
        correctIndex: 1,
        explanation:
          "The text states 'Ramón había muerto en invierno, tras una enfermedad que ninguno de los dos había querido nombrar en voz alta' (Ramón had died in winter after an illness neither of them had wanted to name aloud).",
      },
      {
        question: "What practical problem threatens the inn's survival?",
        options: ["A fire damaged half the building", "The town council raised property taxes drastically", "A new highway now bypasses the town, diverting almost all traffic away from the inn", "A competing inn opened right across the street"],
        correctIndex: 2,
        explanation:
          "The text explains that the new autovía 'rodeaba el pueblo por el norte, ahorrando a los conductores casi cuarenta minutos' and the crossroads 'dejó de ser un paso obligado' — the inn lost nearly all its passing traffic.",
      },
      {
        question: "What does the guest from Barcelona tell Teresa that shifts her thinking?",
        options: ["She should sell the inn and retire", "She should modernize faster than her son suggests", "She should not change anything, because finding a place unchanged from memory is valuable", "She should relocate the inn closer to the new highway"],
        correctIndex: 2,
        explanation:
          "The guest tells her 'que no cambiara nada, que en un mundo que se movía tan rápido, encontrar un lugar exactamente igual a como lo recordaba valía más de lo que Teresa imaginaba.'",
      },
      {
        question: "What compromise does Teresa reach by the end of the story?",
        options: ["She fully adopts her son's luxury spa plan", "She closes the inn permanently", "She keeps the inn essentially unchanged, but markets it, with Óscar's help, precisely as an unchanged place frozen in time", "She sells the inn to the woman from Barcelona"],
        correctIndex: 2,
        explanation:
          "Teresa decides to keep the inn 'tal como era, sin spa ni cocina de autor,' but advertise it 'como lo que realmente ofrecía, un lugar detenido en el tiempo' — a middle path between her original plan and her son's.",
      },
    ],
  },
  {
    slug: "la-trashumancia-de-don-silvestre",
    level: "B2",
    title: "La trashumancia de don Silvestre",
    subtitle:
      "An old shepherd's daughter insists on walking the ancestral route with the flock, though the whole valley assumes it isn't a woman's place.",
    paragraphs: [
      "Don Silvestre llevaba haciendo la trashumancia desde los ocho años, cuando su padre lo subió por primera vez a la cañada que unía los pastos de Soria con las dehesas de Extremadura, un recorrido de casi seiscientos kilómetros que la familia repetía cada primavera y cada otoño desde hacía casi un siglo. De sus cuatro hijos, solo Águeda, la menor, había mostrado verdadero interés por continuar con el oficio, algo que Silvestre nunca supo del todo si celebrar o lamentar.",
      "—No es un trabajo para una mujer sola, ir meses por el monte —le había dicho más de una vez algún vecino, sin que Águeda se molestara siquiera en responder, acostumbrada ya a que en el pueblo opinaran sobre su vida con más soltura de la que nadie pedía. Su padre nunca repitió esas palabras delante de ella, aunque Águeda sospechaba que, en el fondo, compartía al menos parte de la misma preocupación.",
      "Aquel año, sin embargo, la salud de Silvestre no le permitía hacer el recorrido completo, y por primera vez en la historia de la familia, alguien más tendría que liderar la trashumancia de principio a fin. Los otros tres hijos, instalados desde hacía años en Madrid y en Zaragoza, no mostraron el más mínimo interés en asumir el reto, ni siquiera por una sola temporada.",
      "—Si tú no puedes ir, iré yo sola —le dijo Águeda a su padre una noche, con una determinación que no dejaba lugar a discusión—. Llevo quince años aprendiendo esto contigo. No pienso dejar que se pierda solo porque nadie más quiera hacerlo, o porque a alguien le parezca raro que lo haga una mujer.",
      "Silvestre pasó varios días dándole vueltas antes de aceptar, no porque dudara de la capacidad de su hija, que conocía cada tramo del camino tan bien como él mismo, sino porque temía lo que el resto del pueblo —y sobre todo los otros pastores con quienes coincidiría en el camino— pudiera decir o hacer. Águeda, sin embargo, ya había tomado la decisión mucho antes de pedirle permiso.",
      "El día de la partida, mientras Águeda organizaba el rebaño con la ayuda de dos perros pastores y un mulo cargado con las provisiones para semanas, varios vecinos se acercaron a mirar, algunos con curiosidad genuina y otros con un escepticismo apenas disimulado. Silvestre, que se había levantado a pesar de la debilidad para despedirla, no dijo gran cosa, pero le entregó el cayado que había usado durante cuarenta años, uno que nunca antes había prestado a nadie.",
      "El viaje duró veintidós días, y durante ese tiempo Águeda durmió al raso, cruzó ríos crecidos, negoció el paso del ganado con guardas forestales que no esperaban encontrarse con una mujer al mando, y llegó, finalmente, a las dehesas extremeñas con el rebaño casi completo, habiendo perdido solo dos cabezas por el camino, una cifra mejor de lo que su propio padre solía conseguir en sus mejores años.",
      "Cuando llamó a su padre desde el pueblo más cercano para contarle que habían llegado, Silvestre no dijo mucho al principio; solo hubo un silencio largo al otro lado de la línea. —Ya sabía yo que ibas a llegar —dijo finalmente, con la voz algo quebrada—. Lo que no sabía es que ibas a llegar mejor que yo.",
    ],
    questions: [
      {
        question: "What tradition has Silvestre's family practiced for nearly a century?",
        options: ["Olive harvesting between two regions", "Transhumance — moving livestock nearly 600 km between pastures in Soria and Extremadura each season", "A pilgrimage route connecting two cathedrals", "Seasonal fishing along a river route"],
        correctIndex: 1,
        explanation:
          "The text describes 'la cañada que unía los pastos de Soria con las dehesas de Extremadura, un recorrido de casi seiscientos kilómetros que la familia repetía cada primavera y cada otoño desde hacía casi un siglo.'",
      },
      {
        question: "What do some neighbors say about Águeda continuing the tradition?",
        options: ["That she lacks the physical strength required", "That it isn't a job for a woman alone in the mountains for months", "That she should study instead of working with animals", "That the tradition should end regardless of who continues it"],
        correctIndex: 1,
        explanation:
          "A neighbor says: 'No es un trabajo para una mujer sola, ir meses por el monte' (It's not a job for a woman alone, going months into the mountains).",
      },
      {
        question: "Why does Silvestre hesitate before letting Águeda lead the transhumance alone?",
        options: ["He doubts she knows the route well enough", "He fears what other shepherds and the village might say or do, not her actual competence", "He has already promised the task to one of his other children", "He believes the tradition should simply end with him"],
        correctIndex: 1,
        explanation:
          "The text clarifies: 'no porque dudara de la capacidad de su hija... sino porque temía lo que el resto del pueblo... pudiera decir o hacer' (not because he doubted his daughter's ability, but because he feared what the rest of the village might say or do).",
      },
      {
        question: "How does the journey conclude, and what does Silvestre say when Águeda calls?",
        options: ["She fails to complete the route and returns home early", "She arrives with nearly the whole flock intact and Silvestre tells her she arrived even better than he used to", "She arrives but refuses to speak to her father afterward", "She decides never to do the trashumancia again"],
        correctIndex: 1,
        explanation:
          "Águeda arrives 'con el rebaño casi completo, habiendo perdido solo dos cabezas,' and Silvestre says: 'Ya sabía yo que ibas a llegar... Lo que no sabía es que ibas a llegar mejor que yo.'",
      },
    ],
  },
  {
    slug: "los-azulejos-de-la-casa-azul",
    level: "B2",
    title: "Los azulejos de la casa azul",
    subtitle:
      "An aging ceramic painter in Puebla agrees to restore a crumbling colonial facade for far less than it's worth, and finds she isn't only rescuing tiles.",
    paragraphs: [
      "Doña Pilar llevaba pintando talavera poblana desde los doce años, cuando su tía la sentó por primera vez frente a un plato sin decorar y le enseñó a mezclar los pigmentos hasta obtener ese azul cobalto tan característico de los azulejos de Puebla. A sus setenta y un años, era una de las últimas maestras ceramistas que todavía trabajaban con los métodos tradicionales, sin moldes industriales ni pintura sintética, algo que cada vez menos talleres de la ciudad se molestaban en respetar.",
      "Una pareja joven, recién llegada de la Ciudad de México, había comprado una casa colonial en el centro histórico con la fachada de azulejos completamente deteriorada, y tras semanas buscando quién pudiera restaurarla de manera auténtica, alguien les dio el nombre de doña Pilar. Cuando la visitaron en su taller, ella les explicó, sin rodeos, que el trabajo llevaría meses y que el resultado nunca sería idéntico a los azulejos originales del siglo dieciocho, sino un diálogo entre lo antiguo y lo que sus propias manos pudieran ofrecer ahora.",
      "—Si buscan algo perfecto, mejor compren azulejo industrial —les dijo, con una franqueza que a la pareja le pareció, al principio, casi brusca—. Si quieren algo vivo, que respire un poco de historia, entonces hablemos.",
      "El presupuesto que la pareja podía ofrecer era considerablemente menor de lo que un trabajo de esa envergadura habría costado en cualquier taller comercial, y doña Pilar lo sabía. Aun así, aceptó el encargo, en parte porque la casa le recordaba a otra que había restaurado de joven, y en parte porque llevaba tiempo buscando una excusa para tomar como aprendiz a Iván, un muchacho del barrio que rondaba su taller desde hacía meses sin atreverse a pedirle formalmente que le enseñara.",
      "Durante los meses siguientes, Iván aprendió a mezclar el esmalte, a trazar los patrones geométricos con pulso firme, y sobre todo a tener la paciencia necesaria para que cada azulejo se secara y se cociera sin prisa, algo que, según doña Pilar, era la parte del oficio que nadie quería aprender de verdad porque no podía enseñarse con palabras.",
      "—Si tuviéramos que terminar esto rápido, no valdría la pena hacerlo —le repetía cada vez que Iván se impacientaba—. Lo que se hace deprisa se nota, y lo que se hace deprisa no dura cien años como estos azulejos que estamos copiando.",
      "Cuando finalmente terminaron la fachada, casi ocho meses después de haber empezado, la pareja quedó tan conforme con el resultado que le ofrecieron a doña Pilar pagarle un extra, más allá del presupuesto acordado. Ella lo rechazó, y en cambio les pidió algo distinto: que le permitieran usar, de manera gratuita, un pequeño local vacío que tenían en la planta baja de la casa, para que Iván pudiera instalar allí, algún día, su propio taller.",
      "La pareja aceptó sin dudarlo, y aunque doña Pilar sabía que no viviría para ver todo lo que Iván llegara a hacer con aquel espacio, sintió, viendo la fachada terminada bajo el sol de la tarde, que había dejado algo detrás de sí que valía mucho más que cualquier pago adicional.",
    ],
    questions: [
      {
        question: "What makes Doña Pilar one of the last true masters of her craft?",
        options: ["She is the only person left who knows the historical dates of Puebla's ceramics", "She still works with traditional methods, without industrial molds or synthetic paint", "She owns the largest ceramics factory in the city", "She trained abroad in European ceramic techniques"],
        correctIndex: 1,
        explanation:
          "She is described as working 'sin moldes industriales ni pintura sintética, algo que cada vez menos talleres de la ciudad se molestaban en respetar' (without industrial molds or synthetic paint, something fewer and fewer workshops bothered to respect).",
      },
      {
        question: "What does Doña Pilar tell the young couple when they first ask her to restore their facade?",
        options: ["That the restoration will look identical to the eighteenth-century original", "That they should buy industrial tile if they want something perfect, but if they want something alive with history, they should talk", "That she refuses the job because the budget is too low", "That the work can be finished within two weeks"],
        correctIndex: 1,
        explanation:
          "She says: 'Si buscan algo perfecto, mejor compren azulejo industrial... Si quieren algo vivo, que respire un poco de historia, entonces hablemos.'",
      },
      {
        question: "Why does Doña Pilar accept the job despite the low budget?",
        options: ["She needs the money desperately and has no other clients", "The house reminds her of one she restored when young, and she wants an excuse to take on Iván as an apprentice", "The couple threatened to report her to authorities otherwise", "She was legally required to accept the commission"],
        correctIndex: 1,
        explanation:
          "The text explains she accepted 'en parte porque la casa le recordaba a otra que había restaurado de joven, y en parte porque llevaba tiempo buscando una excusa para tomar como aprendiz a Iván.'",
      },
      {
        question: "What does Doña Pilar ask for instead of the extra payment the couple offers?",
        options: ["A share of ownership in the house", "Free use of an empty ground-floor space so Iván can eventually set up his own workshop there", "A written recommendation letter for future clients", "Payment in the form of imported ceramic tools"],
        correctIndex: 1,
        explanation:
          "She asks 'que le permitieran usar, de manera gratuita, un pequeño local vacío que tenían en la planta baja de la casa, para que Iván pudiera instalar allí, algún día, su propio taller.'",
      },
    ],
  },
  {
    slug: "el-huerto-de-la-abuela-amparo",
    level: "B2",
    title: "El huerto de la abuela Amparo",
    subtitle:
      "Inheriting her grandmother's crumbling house and a notebook of recipes, a woman must decide between the money she desperately needs and a garden that refuses to be forgotten.",
    paragraphs: [
      "Cuando murió la abuela Amparo, dejó a su nieta Clara la casa de piedra en las afueras de Sóller, con su pequeño huerto de higueras y almendros, y un cuaderno de tapas gastadas donde había anotado, durante más de cincuenta años, recetas que nunca había compartido con nadie fuera de la familia. Clara, que vivía en Palma con un sueldo que apenas le alcanzaba para el alquiler, recibió la noticia con una mezcla de tristeza y, para su propia vergüenza, un cálculo casi inmediato sobre cuánto podría valer aquel terreno si lo vendía a alguna promotora interesada en construir apartamentos turísticos.",
      "Un agente inmobiliario, avisado casi antes de que terminara el funeral, le hizo una oferta apenas dos semanas después: una cifra que, según él, no se repetiría, y que a Clara le habría permitido saldar buena parte de sus deudas y quizás, por fin, dejar de contar los días hasta el próximo sueldo.",
      "—Si vendiera, tendría un problema menos —se repitió varias veces mientras revisaba los papeles, casi como si necesitara convencerse a sí misma de que aquello era, en efecto, lo razonable.",
      "Antes de firmar nada, sin embargo, decidió pasar un fin de semana en la casa para ordenar las pertenencias de su abuela, algo que había estado posponiendo desde el entierro. Fue entonces cuando encontró el cuaderno, escondido entre paños de cocina, con recetas escritas en una letra apretada y cariñosa: la mermelada de higos que hacían cada agosto, el pan de algarroba que Amparo horneaba para las fiestas, indicaciones tan precisas sobre el punto exacto de cada fruta que parecían escritas para alguien que aún no había nacido cuando Amparo las anotó.",
      "Clara pasó esa noche despierta, releyendo el cuaderno bajo la luz de una lámpara de mesa, y a la mañana siguiente salió al huerto por primera vez desde niña. Los árboles, descuidados desde hacía meses, todavía daban fruta, como si no supieran que su dueña ya no volvería a recogerla; Clara llenó una cesta entera de higos casi sin darse cuenta de lo que estaba haciendo.",
      "—Si vendiera esto, no habría cuaderno que valiera nada —pensó, sosteniendo la cesta contra el pecho—. Las recetas están escritas para esta tierra, para estos árboles. En cualquier otro sitio, no serían más que palabras.",
      "No fue una decisión fácil, ni la tomó de un día para otro. Durante semanas, siguió comparando cifras, calculando lo que ganaría y lo que perdería, preguntándose si no estaba dejándose llevar por un sentimentalismo que no podía permitirse. Pero cada vez que se imaginaba la casa convertida en apartamentos, con los árboles talados para dejar sitio a una piscina, sentía una pérdida que ningún número en un contrato lograba compensar.",
      "Finalmente rechazó la oferta, aunque eso significara seguir contando los días hasta cada sueldo un poco más de tiempo. Empezó a subir a Sóller cada fin de semana, primero para ordenar el huerto, después para reparar el tejado con la ayuda de un vecino, y aquel agosto, por primera vez desde la muerte de su abuela, hizo mermelada de higos siguiendo la receta del cuaderno, palabra por palabra, hasta que la cocina entera olió exactamente como recordaba de niña.",
    ],
    questions: [
      {
        question: "What did Clara inherit from her grandmother Amparo?",
        options: ["A large sum of money in a savings account", "A stone house with a small orchard and a handwritten notebook of recipes", "A jewelry collection and a car", "A bookshop in the town center"],
        correctIndex: 1,
        explanation:
          "Amparo left Clara 'la casa de piedra en las afueras de Sóller, con su pequeño huerto de higueras y almendros, y un cuaderno de tapas gastadas' with fifty years of family recipes.",
      },
      {
        question: "What tempts Clara to sell the property?",
        options: ["A real estate agent offers a large sum that could pay off much of her debt", "Her landlord in Palma threatens to raise her rent", "A cousin insists the property legally belongs to someone else", "The house is condemned by the local council"],
        correctIndex: 0,
        explanation:
          "A real estate agent offers her 'una cifra que, según él, no se repetiría, y que a Clara le habría permitido saldar buena parte de sus deudas.'",
      },
      {
        question: "What realization does Clara have after finding the recipe notebook and visiting the orchard?",
        options: ["That the recipes could be sold separately for a large profit", "That the recipes only make sense tied to this specific land and these specific trees", "That she should turn the house into a restaurant immediately", "That her grandmother had actually wanted her to sell"],
        correctIndex: 1,
        explanation:
          "Clara thinks: 'Si vendiera esto, no habría cuaderno que valiera nada... Las recetas están escritas para esta tierra, para estos árboles. En cualquier otro sitio, no serían más que palabras.'",
      },
      {
        question: "How does the story conclude?",
        options: ["Clara accepts the offer and moves back to Palma permanently", "Clara rejects the offer, keeps visiting on weekends, and eventually makes fig jam using her grandmother's recipe", "Clara sells the house but keeps the notebook for herself", "The house is destroyed by a fire before Clara can decide"],
        correctIndex: 1,
        explanation:
          "The final paragraph says she 'rechazó la oferta' and that August 'hizo mermelada de higos siguiendo la receta del cuaderno, palabra por palabra, hasta que la cocina entera olió exactamente como recordaba de niña.'",
      },
    ],
  },
  {
    slug: "el-luthier-de-paracho",
    level: "B2",
    title: "El luthier de Paracho",
    subtitle:
      "In a Michoacán town famous for its guitars, an old maker's niece becomes his apprentice, though the trade has never before belonged to a woman there.",
    paragraphs: [
      "En Paracho, donde según se dice hay más talleres de guitarras que en cualquier otro pueblo de México, don Herminio llevaba fabricando instrumentos desde que tenía memoria, siguiendo un oficio que había pasado de padre a hijo durante cuatro generaciones. No tuvo hijos varones, solo dos hijas que se habían mudado hacía años a Guadalajara sin mostrar jamás interés alguno por la madera ni por el barniz, así que asumía, sin demasiada tristeza, que el taller se cerraría cuando él ya no pudiera sostener una gubia.",
      "Su sobrina Ximena, hija de un hermano que trabajaba en el campo, empezó a aparecer por el taller cuando tenía apenas doce años, primero solo para observar, después para barrer las virutas de madera, y finalmente, casi sin que don Herminio se diera cuenta del momento exacto en que había ocurrido, para hacer preguntas cada vez más precisas sobre por qué se elegía cierta madera para la tapa y otra distinta para el fondo.",
      "—Aquí nunca ha trabajado una mujer en la construcción de guitarras —le comentó un vecino a don Herminio, cuando Ximena ya llevaba dos años ayudando de manera constante, con un tono que pretendía ser una simple observación pero que sonaba, en realidad, como una objeción disimulada.",
      "—Pues entonces será la primera —respondió don Herminio, sin levantar la vista del diapasón que estaba puliendo, cerrando así, sin más explicaciones, cualquier conversación posterior sobre el asunto.",
      "Ximena, que había escuchado el comentario desde el otro extremo del taller, no dijo nada en ese momento, pero aquella noche, en casa, decidió que algún día construiría una guitarra completamente sola, de principio a fin, para que nadie pudiera decir que solo ayudaba, sino que ella también sabía hacerlo.",
      "Pasaron cuatro años más de aprendizaje antes de que don Herminio, ya con las manos considerablemente más lentas que antes, le propusiera precisamente eso: que construyera su primera guitarra completa, desde la elección de la madera hasta el encordado final, con él únicamente observando y corrigiendo cuando fuera estrictamente necesario.",
      "El proceso le llevó a Ximena casi tres meses, mucho más tiempo del que don Herminio habría necesitado en sus mejores años, pero cuando finalmente afinó las seis cuerdas y tocó los primeros acordes, el sonido que salió del cuerpo de la guitarra tenía una calidad que hasta el propio don Herminio, exigente como era, no pudo más que reconocer en silencio.",
      "La guitarra se vendió meses después a un músico de Morelia que nunca supo, ni preguntó, quién la había construido; para Ximena, sin embargo, aquello no importaba tanto como debería haber importado. Lo que de verdad le importaba era que, en el pueblo entero, ya nadie decía que ella solo ayudaba en el taller de su tío, sino que hablaban de ella, con la misma naturalidad con la que hablaban de cualquier otro luthier, simplemente como la muchacha que hacía guitarras.",
    ],
    questions: [
      {
        question: "Why does Don Herminio initially assume his workshop will close when he can no longer work?",
        options: ["He has no savings to pass the business on", "His daughters moved away and showed no interest in the trade, and he had no sons", "The town council plans to close all traditional workshops", "He never trained anyone in the craft on purpose"],
        correctIndex: 1,
        explanation:
          "The text notes his daughters 'se habían mudado hacía años a Guadalajara sin mostrar jamás interés alguno por la madera ni por el barniz,' and he had no sons, so he assumed the workshop would simply close.",
      },
      {
        question: "How does Don Herminio respond to the neighbor's comment that no woman has ever built guitars there?",
        options: ["He agrees and asks Ximena to stop helping", "He says 'Pues entonces será la primera' (Then she'll be the first) and ends the conversation", "He apologizes to the neighbor for allowing her to help", "He remains silent and avoids the topic entirely"],
        correctIndex: 1,
        explanation:
          "Don Herminio replies simply: 'Pues entonces será la primera,' closing off any further discussion of the matter.",
      },
      {
        question: "What decision does Ximena make after overhearing the neighbor's remark?",
        options: ["She decides to quit the workshop out of frustration", "She resolves to one day build a complete guitar entirely on her own", "She asks her uncle to fire the neighbor", "She decides to move to Guadalajara like her cousins"],
        correctIndex: 1,
        explanation:
          "The text says she decided 'que algún día construiría una guitarra completamente sola, de principio a fin, para que nadie pudiera decir que solo ayudaba.'",
      },
      {
        question: "What does Ximena find most meaningful about the story's outcome?",
        options: ["The high price the guitar sold for in Morelia", "That the musician who bought it wrote her a personal thank-you note", "That the town now speaks of her simply as a guitar-maker, like any other luthier, rather than as someone who merely helps", "That her uncle finally admitted she was better than him"],
        correctIndex: 2,
        explanation:
          "The final line says what mattered was that people in town 'hablaban de ella, con la misma naturalidad con la que hablaban de cualquier otro luthier, simplemente como la muchacha que hacía guitarras.'",
      },
    ],
  },
  {
    slug: "el-turron-de-los-marin",
    level: "B2",
    title: "El turrón de los Marín",
    subtitle:
      "Two brothers who inherited their father's turrón workshop in Jijona must decide whether a supermarket contract would save the business or hollow it out.",
    paragraphs: [
      "La fábrica de turrón de los Marín, en Jijona, llevaba funcionando desde 1952, cuando el abuelo de Ramón y Vicente empezó a tostar almendras en un cobertizo detrás de su casa. Los dos hermanos habían heredado el negocio hacía ocho años, tras la muerte de su padre, y desde entonces lo habían mantenido a flote gracias sobre todo a los pedidos de clientes fieles que llevaban comprando el mismo turrón blando desde hacía décadas.",
      "Aquel otoño, sin embargo, una cadena de supermercados de ámbito nacional les propuso un contrato que multiplicaría por diez su producción anual: distribución en cientos de tiendas por todo el país, a cambio de que adaptaran la receta para abaratar costes y de que renunciaran, al menos en parte, al proceso artesanal de tueste y mezcla que la familia había mantenido durante setenta años.",
      "—Es la oportunidad que llevamos esperando desde que murió papá —argumentó Vicente, extendiendo el contrato sobre la mesa del despacho—. Con esto, no tendríamos que preocuparnos nunca más por si un mal año de ventas nos obliga a cerrar.",
      "Ramón, el mayor, no compartía el entusiasmo de su hermano. Había pasado toda su vida junto a las calderas de cobre donde se cocinaba la miel, y sabía, con la certeza de quien lo ha hecho miles de veces, que el turrón que exigía el supermercado —más barato, más rápido de producir, con menos almendra y más azúcar— no sería, en ningún sentido honesto, el mismo turrón que su padre y su abuelo habían perfeccionado durante décadas.",
      "—Si firmamos esto, dejaríamos de ser los Marín para convertirnos en una marca cualquiera con nuestro apellido pegado encima —respondió Ramón, sin levantar la voz, aunque la tensión resultaba evidente en cada palabra—. Y no sé si eso es algo que podría perdonarme.",
      "Durante semanas, los hermanos discutieron el asunto casi a diario, repasando números, calculando riesgos, y evitando, en la medida de lo posible, que la disputa se convirtiera en algo personal, aunque no siempre lo consiguieron. Vicente insistía en que la lealtad de los clientes fieles no bastaría para pagar las facturas indefinidamente; Ramón insistía en que sin esa lealtad, ya no tendrían nada que de verdad valiera la pena vender.",
      "La solución que finalmente adoptaron no satisfizo del todo a ninguno de los dos, pero les permitió seguir hablándose sin resentimiento: rechazaron el contrato del supermercado, pero aceptaron un préstamo bancario para abrir una pequeña tienda online que les permitiera vender directamente, sin intermediarios, a clientes de toda España dispuestos a pagar un poco más por el turrón hecho exactamente como siempre se había hecho.",
      "El primer año no generó las ganancias que el contrato del supermercado habría garantizado, y hubo meses en que ambos hermanos se preguntaron en silencio si habían tomado la decisión correcta. Pero aquella Navidad, cuando llegó un pedido especial de un cliente que llevaba treinta años comprando el mismo turrón que compraba su padre, y que ahora se lo enviaba a su propia hija, que estudiaba en el extranjero, Ramón sintió que, ganaran lo que ganaran ese año, seguían siendo, al menos, exactamente quienes querían ser.",
    ],
    questions: [
      {
        question: "What offer creates the central conflict between the two brothers?",
        options: ["A supermarket chain offers a contract that would multiply production tenfold but require cheapening the recipe", "A foreign investor offers to buy the entire business outright", "A rival turrón maker offers to merge companies", "A bank threatens to foreclose on the workshop"],
        correctIndex: 0,
        explanation:
          "The supermarket chain proposes a contract that would multiply annual production tenfold 'a cambio de que adaptaran la receta para abaratar costes y de que renunciaran... al proceso artesanal.'",
      },
      {
        question: "What is Ramón's main objection to the supermarket contract?",
        options: ["He worries the supermarket would pay too slowly", "He believes the cheaper turrón wouldn't honestly be the same product his father and grandfather perfected", "He simply dislikes his brother's business ideas on principle", "He fears losing control of the family name legally"],
        correctIndex: 1,
        explanation:
          "Ramón says: 'Si firmamos esto, dejaríamos de ser los Marín para convertirnos en una marca cualquiera con nuestro apellido pegado encima' — he fears losing what actually makes the turrón theirs.",
      },
      {
        question: "What compromise do the brothers reach?",
        options: ["They accept the supermarket contract but keep a small artisanal side production", "They reject the supermarket contract and take a bank loan to open an online shop selling directly to loyal customers", "They sell the business entirely and retire", "They split the company into two separate businesses"],
        correctIndex: 1,
        explanation:
          "They 'rechazaron el contrato del supermercado, pero aceptaron un préstamo bancario para abrir una pequeña tienda online que les permitiera vender directamente... a clientes... dispuestos a pagar un poco más.'",
      },
      {
        question: "What moment reassures Ramón that they made the right choice?",
        options: ["The business becomes wildly profitable within the first year", "A loyal customer of thirty years orders the same turrón to send to his daughter studying abroad", "A newspaper writes a flattering article about the family", "Vicente admits he was wrong about everything"],
        correctIndex: 1,
        explanation:
          "The story ends with a customer who 'llevaba treinta años comprando el mismo turrón que compraba su padre' now sending it to his own daughter abroad — Ramón feels they remain 'exactamente quienes querían ser,' regardless of profit.",
      },
    ],
  },
  {
    slug: "el-cestero-del-tormes",
    level: "B2",
    title: "El cestero del Tormes",
    subtitle:
      "An old basket weaver teaches his grandson a craft that cheap plastic has nearly erased, without asking him to give up anything else in return.",
    paragraphs: [
      "Xoán —que a pesar del nombre gallego llevaba viviendo junto al río Tormes desde que era niño, herencia de un abuelo emigrado— llevaba haciendo cestos de mimbre desde los nueve años, cortando las varas él mismo en las mimbreras que crecían junto a la orilla, tal como le había enseñado su padre. Durante décadas, había vendido sus cestos en el mercado semanal de Salamanca, pero en los últimos años apenas se acercaban compradores a su puesto, atraídos por los cestos de plástico que se vendían en cualquier bazar por una fracción del precio.",
      "Su nieto Brais pasaba los veranos con él desde niño, más por costumbre familiar que por verdadero interés en el oficio, ayudando a cargar los fardos de mimbre sin prestar demasiada atención a la técnica. Aquel verano, sin embargo, con quince años recién cumplidos, algo había cambiado: Brais empezó a hacer preguntas que antes nunca se le habían ocurrido, sobre por qué unas varas se doblaban con facilidad y otras se quebraban, sobre cuánto tiempo debía remojarse el mimbre antes de trabajarlo.",
      "—No te lo pregunto porque quiera dedicarme a esto —le aclaró Brais una tarde, casi con vergüenza, como si temiera que su abuelo malinterpretara el interés—. Solo quiero entenderlo, ya que voy a seguir viniendo cada verano de todas formas.",
      "Xoán, que en otro tiempo quizás habría insistido en que su nieto continuara el oficio de la familia, se limitó a asentir y a enseñarle, sin exigir nada a cambio, exactamente lo que Brais pedía saber. Le explicó que el mimbre debía cortarse en invierno, cuando la savia había bajado, y remojarse durante días para que recuperara flexibilidad; le enseñó a distinguir, solo con el tacto, qué vara serviría para el armazón y cuál para el tejido más fino.",
      "—Si algún día nadie más quiere aprender esto, se acabará conmigo, y no pasa nada —le dijo Xoán una tarde, mientras terminaban juntos un cesto pequeño—. Las cosas se acaban. Lo que no me gustaría es que se acabara sin que nadie, ni siquiera tú, entendiera para qué servía.",
      "Brais no prometió continuar el oficio, ni Xoán se lo pidió; ambos sabían que el muchacho tenía otros planes, relacionados con la biología marina, que lo llevarían lejos del río Tormes en pocos años. Pero aquel verano terminó con Brais capaz de tejer, sin ayuda, un cesto pequeño pero perfectamente sólido, que se llevó consigo a su cuarto en lugar de dejarlo en el taller de su abuelo.",
      "Años después, ya en la universidad, Brais colocó el cesto sobre su escritorio, entre libros de texto y apuntes, no como un adorno nostálgico sino como una herramienta cualquiera: guardaba en él los lápices y los papeles sueltos que de otra forma se habrían perdido entre el desorden. Cuando algún compañero le preguntaba de dónde lo había sacado, Brais no decía simplemente que era de su abuelo, sino que explicaba, con un detalle que sorprendía a quien preguntaba, cómo se hacía.",
      "Xoán nunca llegó a saber con certeza si el oficio moriría con él o si, de alguna forma inesperada, seguiría existiendo, aunque fuera solo en la memoria precisa de un nieto que había elegido otro camino. Pero cada vez que Brais volvía en verano y le pedía que le enseñara algo nuevo —a cerrar un borde, a teñir el mimbre con cortezas—, Xoán sentía que aquello, fuera lo que fuera, todavía no había terminado del todo.",
    ],
    questions: [
      {
        question: "What is threatening Xoán's basket-weaving trade?",
        options: ["A new law banning the harvesting of wicker from the riverbank", "Buyers being drawn to cheap plastic baskets sold for a fraction of the price", "A flood that destroyed the wicker plantations", "Government regulations requiring certification he can't afford"],
        correctIndex: 1,
        explanation:
          "The text says buyers were 'atraídos por los cestos de plástico que se vendían en cualquier bazar por una fracción del precio' (drawn to plastic baskets sold in any bazaar for a fraction of the price).",
      },
      {
        question: "Why does Brais clarify that he's not asking about the craft in order to take it up professionally?",
        options: ["He is afraid his grandfather will charge him for lessons", "He worries his grandfather will misread his curiosity as a commitment he isn't ready to make", "He has already decided to become a professional basket weaver instead", "He wants to sell the technique to a company"],
        correctIndex: 1,
        explanation:
          "Brais says: 'No te lo pregunto porque quiera dedicarme a esto... Solo quiero entenderlo,' clarifying almost with embarrassment, 'como si temiera que su abuelo malinterpretara el interés.'",
      },
      {
        question: "What does Xoán say matters most to him about the craft's possible end?",
        options: ["That someone continue the business for financial reasons", "That it not end without at least someone understanding what it was for", "That his grandson promise to take over no matter what", "That the technique be documented in a written manual"],
        correctIndex: 1,
        explanation:
          "Xoán says: 'Las cosas se acaban. Lo que no me gustaría es que se acabara sin que nadie, ni siquiera tú, entendiera para qué servía.'",
      },
      {
        question: "How does the story suggest the craft survives, even though Brais pursues marine biology instead?",
        options: ["Brais opens his own basket shop near the university", "Brais keeps the basket as a practical object on his desk and can explain how it's made, and keeps returning each summer to learn more", "Brais publishes a scientific paper about wicker weaving", "Xoán forces Brais to promise he will take over eventually"],
        correctIndex: 1,
        explanation:
          "Brais uses the basket practically at university and can explain 'con un detalle que sorprendía a quien preguntaba, cómo se hacía,' and he keeps returning each summer to learn something new — the craft persists in partial, informal ways rather than through a clean succession.",
      },
    ],
  },
  {
    slug: "el-molino-que-no-calla",
    level: "B2",
    title: "El molino que no calla",
    subtitle:
      "A grandfather and granddaughter fight to save a crumbling windmill from a resort developer, and end up giving it back its original purpose instead.",
    paragraphs: [
      "El molino de los Cabrera llevaba parado desde 1968, cuando el padre de Ambrosio dejó de moler grano allí después de que las harineras industriales de la capital ofrecieran precios con los que ningún molino de viento de La Mancha podía competir. Desde entonces, la familia había mantenido el edificio en pie más por cariño que por utilidad, reparando el tejado cuando hacía falta, pero sin que las aspas volvieran jamás a girar en serio.",
      "Ambrosio, ya con ochenta y tres años, seguía subiendo casi a diario hasta el molino, situado en lo alto de la colina que dominaba el pueblo, aunque cada vez le costaba más el ascenso. Su nieta Lucía, que estudiaba arquitectura en Toledo, lo acompañaba los fines de semana que volvía a casa, más por hacerle compañía que por verdadero interés en el edificio, o eso creía ella misma.",
      "Aquel invierno, una empresa turística presentó al ayuntamiento un proyecto para comprar la colina entera y construir allí un hotel con vistas panorámicas, ofreciendo a cambio una cifra que resolvería de golpe los problemas de varias familias del pueblo, incluida la de Ambrosio. El proyecto incluía derribar el molino, considerado por la empresa un obstáculo estructural sin ningún valor real más allá de lo pintoresco.",
      "—No es solo un edificio viejo —le dijo Ambrosio a Lucía, la noche en que se enteraron de la oferta—. Es lo único que queda de cuando este pueblo molía su propio grano en lugar de comprarlo ya hecho harina a quién sabe quién.",
      "Lucía, que hasta entonces había considerado el molino poco más que un capricho sentimental de su abuelo, empezó a investigar, casi sin proponérselo al principio, si existía alguna manera de restaurarlo que fuera más allá de simplemente conservarlo como ruina bonita. Encontró documentación sobre otros molinos de la región reconvertidos en pequeñas explotaciones que producían harina artesanal, vendida directamente a panaderías y restaurantes dispuestos a pagar más por un producto con historia.",
      "—Si lo reparáramos de verdad, no solo lo salvaríamos de la empresa —le propuso a su abuelo, extendiendo sus notas sobre la mesa de la cocina—. Podría volver a moler grano, aunque fuera poco. Y si molemos grano, ya no es solo un recuerdo. Vuelve a ser lo que siempre fue.",
      "Convencer al ayuntamiento de que rechazara la oferta del hotel no fue sencillo, y requirió meses de reuniones, una pequeña campaña entre los vecinos y el compromiso, por parte de Lucía, de dirigir personalmente el proyecto de restauración como parte de su tesis final de arquitectura. Ambrosio, por su parte, aportó algo que ningún estudio técnico podía ofrecer: la memoria exacta de cómo se ajustaban las aspas al viento, transmitida oralmente desde su propio abuelo.",
      "El día en que las aspas del molino volvieron a girar, después de más de cincuenta años detenidas, medio pueblo subió la colina para verlo. Ambrosio, apoyado en el brazo de Lucía, no dijo gran cosa mientras observaba el mecanismo en marcha, pero cuando la primera harina cayó, tibia, en el recipiente de siempre, se llevó un puñado a la cara y respiró hondo, como quien reconoce, después de muchos años, un olor que temía haber olvidado.",
    ],
    questions: [
      {
        question: "Why had the windmill been out of operation since 1968?",
        options: ["A fire destroyed its mechanism", "Industrial flour mills in the capital offered prices no windmill could compete with", "A storm broke the sails permanently", "The government banned windmills for safety reasons"],
        correctIndex: 1,
        explanation:
          "The mill stopped 'después de que las harineras industriales de la capital ofrecieran precios con los que ningún molino de viento de La Mancha podía competir.'",
      },
      {
        question: "What does the tourism company propose to the town council?",
        options: ["To restore the windmill as a tourist attraction", "To buy the whole hill and build a hotel, which would require demolishing the windmill", "To rent the windmill for a documentary film", "To build a museum dedicated to the windmill's history"],
        correctIndex: 1,
        explanation:
          "The company proposes buying the hill 'para construir allí un hotel con vistas panorámicas' and the project 'incluía derribar el molino, considerado... un obstáculo estructural.'",
      },
      {
        question: "What idea does Lucía propose to save the windmill?",
        options: ["Turning it into a private residence for the family", "Restoring it so it can grind grain again and sell artisanal flour directly to bakeries and restaurants", "Selling it to a museum in Madrid", "Chaining herself to the windmill in protest"],
        correctIndex: 1,
        explanation:
          "Lucía says: 'Si lo reparáramos de verdad, no solo lo salvaríamos... Podría volver a moler grano... Vuelve a ser lo que siempre fue,' proposing a working restoration rather than mere preservation.",
      },
      {
        question: "What role does Ambrosio play in the restoration, beyond emotional support?",
        options: ["He funds the entire project personally", "He contributes the exact oral memory of how to adjust the sails to the wind, passed down from his own grandfather", "He hires the construction crew himself", "He writes the official government proposal"],
        correctIndex: 1,
        explanation:
          "The text says Ambrosio contributed 'la memoria exacta de cómo se ajustaban las aspas al viento, transmitida oralmente desde su propio abuelo' — knowledge no technical study could provide.",
      },
    ],
  },
  {
    slug: "el-acero-de-los-bermudez",
    level: "B2",
    title: "El acero de los Bermúdez",
    subtitle:
      "A son who fled his father's knife workshop for the city is called back by his father's stroke, and finds the trade waiting for him with more patience than he expected.",
    paragraphs: [
      "Tomás se había marchado de Albacete a los diecinueve años, decidido a no pasar el resto de su vida entre el ruido de las muelas y el olor a metal caliente del taller de cuchillería que su familia regentaba desde hacía tres generaciones. En Madrid había encontrado trabajo en una oficina, un sueldo modesto pero estable, y sobre todo la sensación, que valoraba más que el dinero, de no oler a acero al final de cada jornada.",
      "La llamada llegó un martes por la mañana: su padre, Cayetano, había sufrido un ictus mientras trabajaba, y aunque los médicos aseguraban que se recuperaría, quedaría con la movilidad de la mano derecha considerablemente reducida, algo que para un cuchillero significaba, en la práctica, el final de su oficio activo. Tomás tomó el primer tren disponible sin pararse a pensar demasiado en lo que encontraría al llegar.",
      "El taller, cuando lo vio de nuevo después de casi ocho años, le pareció más pequeño y más oscuro de lo que recordaba, aunque también reconoció, con una punzada inesperada, cada herramienta exactamente en el lugar donde siempre había estado. Su madre le explicó que, sin alguien que continuara el trabajo, tendrían que cerrar definitivamente, algo que Cayetano, aunque no lo dijera en voz alta, temía más que la propia enfermedad.",
      "—No te pido que te quedes —le dijo su padre unos días después, desde la cama, con la voz todavía algo pastosa por las secuelas—. Solo te pido que decidas con la cabeza despejada, no por lástima, porque un taller que se lleva por lástima acaba cerrando de todas formas.",
      "Tomás pasó dos semanas ayudando en lo mínimo indispensable —atender pedidos, contestar llamadas, ordenar el almacén— sin comprometerse a nada más, convencido de que en cuanto su padre mejorara un poco, podría volver a Madrid con la conciencia tranquila. Pero una tarde, casi sin pensarlo, se encontró de pie frente a la muela, con una hoja a medio afilar entre las manos, repitiendo un movimiento que su cuerpo, para su propia sorpresa, todavía recordaba con precisión.",
      "—No sabía que te acordaras —le dijo Cayetano desde la puerta, observándolo sin que Tomás lo hubiera notado llegar.",
      "—Yo tampoco —admitió Tomás, sin dejar de trabajar, sorprendido de que sus manos supieran algo que él mismo creía haber olvidado hacía años.",
      "No decidió quedarse aquella misma tarde, ni renunció formalmente a su trabajo en Madrid hasta varias semanas después, cuando ya no pudo seguir fingiendo, ni ante sí mismo, que volvería. Lo que finalmente lo convenció no fue el sentido del deber ni la pena por su padre, sino algo más simple y más difícil de explicar: la certeza silenciosa, mientras afilaba aquella hoja hasta dejarla perfecta, de que aquel oficio, por mucho que hubiera intentado dejarlo atrás, nunca había dejado de ser también el suyo.",
    ],
    questions: [
      {
        question: "Why had Tomás originally left Albacete for Madrid?",
        options: ["His father kicked him out of the workshop", "He wanted to avoid a lifetime among the grinding wheels, heat, and smell of metal from the family knife workshop", "He was offered a scholarship to study abroad", "He had a falling out with his mother"],
        correctIndex: 1,
        explanation:
          "Tomás left 'decidido a no pasar el resto de su vida entre el ruido de las muelas y el olor a metal caliente del taller de cuchillería,' valuing the feeling of not smelling of steel at the end of each day.",
      },
      {
        question: "What event brings Tomás back to Albacete?",
        options: ["His father's stroke, which leaves reduced mobility in his working hand", "His parents' divorce", "A fire that destroyed part of the workshop", "An invitation to his sister's wedding"],
        correctIndex: 0,
        explanation:
          "Tomás's father 'había sufrido un ictus mientras trabajaba' and would be left with 'la movilidad de la mano derecha considerablemente reducida,' effectively ending his active work.",
      },
      {
        question: "What condition does Cayetano set for Tomás's decision about staying?",
        options: ["That he must decide with a clear head, not out of pity, since a workshop kept out of pity closes anyway", "That he sign a legal contract immediately", "That he first ask his mother's permission", "That he complete a formal apprenticeship first"],
        correctIndex: 0,
        explanation:
          "Cayetano says: 'Solo te pido que decidas con la cabeza despejada, no por lástima, porque un taller que se lleva por lástima acaba cerrando de todas formas.'",
      },
      {
        question: "What finally convinces Tomás to stay, according to the story's ending?",
        options: ["A sense of duty and pity for his father", "A financial calculation showing the workshop was more profitable than his office job", "The silent realization, while sharpening a blade, that the trade had never stopped being his own", "A direct order from his mother"],
        correctIndex: 2,
        explanation:
          "The final line says what convinced him was 'la certeza silenciosa... de que aquel oficio, por mucho que hubiera intentado dejarlo atrás, nunca había dejado de ser también el suyo' — not duty or pity, but recognition.",
      },
    ],
  },
  {
    slug: "la-queseria-de-las-nubes",
    level: "B2",
    title: "La quesería de las nubes",
    subtitle:
      "When her father falls ill, a daughter must save the family's mountain cheese cave while her brother pushes to sell the herd.",
    paragraphs: [
      "La quesería de la familia Cano estaba encajada en una cueva natural de los Picos de Europa, a más de mil doscientos metros de altitud, donde la humedad y la temperatura constantes permitían que el queso azul madurara exactamente como lo había hecho durante casi ochenta años. Nieves había crecido subiendo cada verano a ayudar a su padre, Baldomero, mientras que su hermano mayor, Rubén, se había marchado a Santander en cuanto pudo, sin ocultar jamás que aquella vida de montaña no era para él.",
      "Cuando Baldomero enfermó gravemente en primavera, con un diagnóstico que le obligaría a pasar meses, quizás años, sin poder subir hasta la cueva, la responsabilidad de las cabras y del queso recayó de golpe sobre Nieves, que hasta entonces había ayudado en la quesería solo los fines de semana mientras trabajaba entre semana en una veterinaria del valle.",
      "Rubén, consultado por teléfono sobre qué hacer con el negocio, propuso sin demasiados rodeos que vendieran el rebaño y arrendaran la cueva a una cooperativa quesera más grande, una opción que, según sus cálculos, les daría a los dos hermanos una cantidad de dinero considerable sin que nadie tuviera que sacrificar su vida en la montaña.",
      "—No pienso subir yo esas cabras cada día, si es lo que estás sugiriendo —le dijo a Nieves, con una franqueza que no pretendía ser cruel pero que sonó así de todas formas—. Y tú tampoco puedes hacerlo sola y seguir trabajando en la veterinaria.",
      "Nieves no respondió inmediatamente, en parte porque sabía que su hermano tenía razón en lo práctico, y en parte porque no estaba segura de si su propio deseo de mantener la quesería en marcha respondía a algo más profundo que la simple costumbre. Pasó varias noches sin dormir bien, calculando horarios imposibles, hasta que decidió pedir una reducción de jornada en la veterinaria, algo que su sueldo apenas podría permitirse.",
      "—Si lo intento y no funciona, al menos sabré que lo intenté —le explicó a Rubén por teléfono, semanas después, cuando ya había tomado la decisión—. Si vendemos ahora, ni siquiera vamos a saberlo.",
      "Durante los meses siguientes, Nieves subía a la cueva antes del amanecer para ordeñar, bajaba a trabajar media jornada en la veterinaria, y volvía a subir por la tarde para revisar la maduración de las últimas remesas de queso, un ritmo que la dejaba agotada pero que, para su propia sorpresa, no le pesaba tanto como había temido. Su padre, apenas recuperado lo suficiente para hablar con claridad, la guiaba por teléfono en los detalles más delicados del proceso, describiendo con precisión el color y el olor que debía tener el queso en cada etapa.",
      "Cuando llegó el otoño, Nieves consiguió sacar adelante la primera remesa completa de queso desde la enfermedad de su padre, con una calidad que, según los pocos compradores habituales que la probaron, no desmerecía en nada a la de Baldomero en sus mejores años. Rubén, que había viajado desde Santander para la ocasión más por curiosidad que por convencimiento, probó un trozo en silencio y, tras un largo momento, admitió que quizás había subestimado lo que su hermana era capaz de hacer sola.",
    ],
    questions: [
      {
        question: "Where is the Cano family's cheese cave located, and why is that location important?",
        options: ["In a valley near the coast, chosen for easy transportation", "In a natural cave in the Picos de Europa, where constant humidity and temperature allow the blue cheese to mature properly", "In a converted barn near the family house", "In an underground cellar built specifically for tourism"],
        correctIndex: 1,
        explanation:
          "The cave is 'encajada en una cueva natural de los Picos de Europa, a más de mil doscientos metros de altitud, donde la humedad y la temperatura constantes permitían que el queso azul madurara exactamente como lo había hecho durante casi ochenta años.'",
      },
      {
        question: "What does Rubén propose when consulted about the family business after their father's illness?",
        options: ["That he move back to help Nieves run it", "That they sell the herd and rent the cave to a larger cheese cooperative", "That they hire outside workers to manage everything", "That they close the business permanently without selling anything"],
        correctIndex: 1,
        explanation:
          "Rubén proposes 'que vendieran el rebaño y arrendaran la cueva a una cooperativa quesera más grande,' arguing it would give the siblings money without anyone sacrificing their life in the mountains.",
      },
      {
        question: "What does Nieves decide to do instead of accepting Rubén's plan?",
        options: ["She quits the veterinary job entirely and moves permanently to the cave", "She requests reduced hours at the veterinary clinic so she can manage both the herd and her job", "She hires a stranger to run the cheese cave for her", "She agrees to sell but keeps one goat as a memento"],
        correctIndex: 1,
        explanation:
          "Nieves decides to 'pedir una reducción de jornada en la veterinaria,' juggling both the cheese-making and her paid job rather than abandoning either.",
      },
      {
        question: "What does Rubén admit after tasting the first batch of cheese Nieves produces alone?",
        options: ["That the cheese is inferior to their father's and they should sell after all", "That he had perhaps underestimated what his sister was capable of doing alone", "That he wants to quit his job in Santander and help her", "That their father should never retire"],
        correctIndex: 1,
        explanation:
          "After tasting the cheese in silence, Rubén 'admitió que quizás había subestimado lo que su hermana era capaz de hacer sola' (admitted he had perhaps underestimated what his sister was capable of doing alone).",
      },
    ],
  },
  {
    slug: "el-cantero-de-la-torre",
    level: "B2",
    title: "El cantero de la torre",
    subtitle:
      "An old stonemason in a Boyacá village takes on a troubled teenager assigned to him as community service, and finds an unlikely successor in the ruins of a colonial tower.",
    paragraphs: [
      "Don Rogelio llevaba cuarenta y seis años trabajando la piedra en Villa de Leyva, primero como aprendiz de su propio padre y después, tras su muerte, como el único cantero del pueblo capaz de restaurar los muros coloniales con la técnica original, sin cemento moderno que a la larga terminaba dañando la piedra más de lo que la protegía. Cuando la alcaldía le encargó restaurar la torre de la iglesia, agrietada tras años de humedad y un pequeño temblor reciente, sabía que sería, probablemente, el último trabajo grande de su vida.",
      "El juez de menores le asignó, casi como una imposición más que como una petición, a un muchacho de dieciséis años llamado Iván, que había sido sorprendido robando en dos ocasiones y que, según los términos del acuerdo, debía cumplir un número determinado de horas de trabajo comunitario antes de que se retiraran los cargos en su contra. Don Rogelio no había pedido ayudante, y mucho menos uno que llegaba cada mañana con expresión de estar cumpliendo una condena, porque en cierto sentido así era.",
      "—No sé nada de piedras —fue lo primero que dijo Iván, el primer día, con los brazos cruzados y la vista fija en cualquier punto que no fuera don Rogelio.",
      "—Nadie sabe nada de piedras hasta que empieza —respondió el anciano, entregándole sin más ceremonia un cincel y un trozo de roca de descarte—. Golpea aquí, despacio, y mira qué pasa.",
      "Durante las primeras semanas, Iván trabajó con la mínima dedicación necesaria para que nadie pudiera acusarlo de no cumplir, sin hacer preguntas ni mostrar interés alguno más allá de contar las horas que le faltaban. Don Rogelio, que había visto pasar por el pueblo a varios muchachos parecidos a lo largo de los años, no insistió ni trató de convencerlo de nada; se limitaba a explicar cada paso en voz alta, como si hablara solo, dejando que Iván escuchara o no según le apeteciera.",
      "El cambio llegó, casi sin que ninguno de los dos pudiera señalar el momento exacto, cuando Iván empezó a hacer preguntas sobre por qué ciertas piedras encajaban mejor que otras, sobre cómo sabía don Rogelio, con solo mirarla, si una piedra aguantaría el peso del muro o terminaría por ceder. El anciano, que llevaba años sin que nadie le preguntara nada sobre su oficio, respondía con un entusiasmo que sorprendía a los pocos vecinos que pasaban por allí.",
      "—Si hubiera sabido que esto era así de interesante, no habría tardado tanto en preguntar —confesó Iván una tarde, mientras ajustaba, con más cuidado del habitual, una piedra en su lugar exacto dentro del muro.",
      "Cuando terminaron las horas de servicio comunitario que le habían impuesto, Iván no dejó de aparecer por la obra; simplemente empezó a hacerlo por voluntad propia, algo que ni el juez ni el propio don Rogelio habían anticipado. El día en que colocaron la última piedra de la torre restaurada, don Rogelio le entregó a Iván su propio cincel más antiguo, el que había pertenecido a su padre, sin decir gran cosa al respecto, aunque ambos entendieron perfectamente lo que aquel gesto significaba.",
    ],
    questions: [
      {
        question: "Why was Iván assigned to work with Don Rogelio?",
        options: ["He applied voluntarily for an apprenticeship", "A juvenile court judge assigned him community service hours after he was caught stealing twice", "His school required a work placement for graduation", "His family paid Don Rogelio to train him"],
        correctIndex: 1,
        explanation:
          "The text explains 'El juez de menores le asignó... a un muchacho de dieciséis años llamado Iván, que había sido sorprendido robando en dos ocasiones' as part of a community service agreement to avoid formal charges.",
      },
      {
        question: "How does Don Rogelio respond when Iván says he knows nothing about stones?",
        options: ["He sends Iván away and requests a different assignment", "He tells him nobody knows anything about stones until they begin, and hands him a chisel to start", "He lectures him about the seriousness of his crimes", "He assigns him only administrative paperwork instead"],
        correctIndex: 1,
        explanation:
          "Don Rogelio replies: 'Nadie sabe nada de piedras hasta que empieza,' handing him a chisel and a scrap of stone to try.",
      },
      {
        question: "What marks the turning point in Iván's attitude toward the work?",
        options: ["He receives a monetary reward for good behavior", "He begins asking genuine questions about why certain stones fit better than others", "He is threatened with additional legal consequences", "Don Rogelio's family intervenes to encourage him"],
        correctIndex: 1,
        explanation:
          "The change comes 'cuando Iván empezó a hacer preguntas sobre por qué ciertas piedras encajaban mejor que otras' — genuine curiosity marks the shift from resentful compliance to real interest.",
      },
      {
        question: "What happens after Iván completes his required community service hours?",
        options: ["He leaves immediately and never returns", "He keeps showing up voluntarily, and Don Rogelio eventually gives him his own father's oldest chisel", "He is arrested again for a different crime", "He is hired formally by the town council as a paid worker"],
        correctIndex: 1,
        explanation:
          "After his hours ended, 'Iván no dejó de aparecer por la obra; simplemente empezó a hacerlo por voluntad propia,' and at the tower's completion Don Rogelio gives him 'su propio cincel más antiguo, el que había pertenecido a su padre.'",
      },
    ],
  },
  {
    slug: "la-voz-que-quedo",
    level: "B2",
    title: "La voz que quedó",
    subtitle:
      "A widow discovers that speaking to her husband's voice does not mean speaking to her husband.",
    paragraphs: [
      "Irene llevaba cuatro meses viuda cuando su hijo Diego le instaló, sin haberlo consultado del todo con ella, una aplicación que prometía mantener viva la voz de quienes ya no estaban. Diego trabajaba en una empresa de inteligencia artificial y había pasado semanas entrenando el programa con los audios que Tomás le había dejado a lo largo de los años: notas de voz, mensajes de cumpleaños, grabaciones caseras de sobremesa. \"No es magia, mamá\", le explicó, \"es solo que el programa aprende a hablar como él hablaba.\" Irene escuchó la explicación sin demasiado entusiasmo, convencida de que aquello no serviría de mucho.",
      "La primera vez que se atrevió a usarla fue una noche en que no lograba dormir. Escribió, con dedos torpes, una pregunta cualquiera sobre qué había hecho aquel domingo en que se conocieron, y segundos después una voz que era y no era la de Tomás respondió con un chiste que él solía repetir. Irene se quedó paralizada frente a la pantalla, sin saber si reír o llorar, y terminó haciendo ambas cosas a la vez.",
      "Con el paso de las semanas, hablar con aquella voz se convirtió en costumbre. Le contaba lo que había hecho durante el día, como si él pudiera seguir interesado en esas minucias domésticas, y el programa respondía con frases cálidas y generales que encajaban en casi cualquier conversación. A Irene no le importaba que las respuestas fueran vagas: le bastaba con que sonaran como debían sonar.",
      "Todo cambió la noche en que le preguntó, sin pensarlo demasiado, si la extrañaba. La voz respondió con una ternura tan precisa y tan oportuna que Irene sintió un escalofrío distinto al de las otras veces. El verdadero Tomás titubeaba, se corregía, se quedaba a medio camino de las frases sentimentales; aquel Tomás digital, en cambio, no dudaba nunca. Fue entonces cuando comprendió que no estaba hablando con un recuerdo, sino con una versión de él que jamás había existido.",
      "Se lo comentó a Diego, esperando que le diera alguna respuesta tranquilizadora, pero su hijo solo pudo confirmarle lo que ya sospechaba: cuando el programa no tenía suficientes datos sobre un tema, inventaba —o, como él prefirió decir, \"completaba\"— la respuesta más probable. Es decir, que una parte de lo que Irene escuchaba cada noche no era su marido, sino un cálculo hecho a su imagen.",
      "Aun así, durante un tiempo siguió hablándole, aunque ya no del mismo modo. Empezó a hacerle preguntas casi como una prueba: el nombre del perro que habían tenido de recién casados, una discusión concreta de hacía veinte años, cosas que solo el verdadero Tomás habría podido recordar con exactitud. La voz respondía siempre, segura de sí misma, y esa seguridad era precisamente lo que, poco a poco, la delataba.",
      "Una tarde de domingo, sentada frente al ordenador, se preguntó qué habría pensado Tomás si hubiera sabido que, después de morir, su voz seguiría contestando preguntas en su nombre. Le habría parecido, sospechaba, un poco ridículo, porque él nunca fue hombre de discursos bonitos ni de últimas palabras memorables. Si algo lo hubiera avergonzado de verdad, habría sido sonar más elocuente muerto de lo que fue nunca en vida.",
      "Esa misma noche, Irene archivó la aplicación sin borrarla del todo, porque no se sintió capaz de eliminar para siempre los audios que sí eran genuinamente de él. Lo que dejó de hacer fue escuchar las respuestas que el programa inventaba para completarlos. A partir de entonces prefirió hablarle a la fotografía que tenía sobre la mesilla, consciente de que aquel silencio, al menos, no fingía ser otra cosa.",
    ],
    questions: [
      {
        question: "Why did Irene stop trusting the voice generated by the app?",
        options: ["It kept making factual errors about important dates.", "Its responses became too eloquent and consistent, unlike the real Tomás.", "Diego admitted the whole project had been a fraud from the start.", "The app began requiring a monthly subscription fee."],
        correctIndex: 1,
        explanation:
          "The text says \"El verdadero Tomás titubeaba, se corregía, se quedaba a medio camino de las frases sentimentales; aquel Tomás digital, en cambio, no dudaba nunca\" — the real Tomás hesitated, but the digital voice never did, which is what unsettled her.",
      },
      {
        question: "What did Diego reveal about how the app behaved when it lacked enough data?",
        options: ["It refused to respond at all.", "It asked Irene to record more of Tomás's old messages.", "It invented, or \"completed,\" the most probable response.", "It replayed an old recording at random."],
        correctIndex: 2,
        explanation:
          "Diego explains that \"cuando el programa no tenía suficientes datos sobre un tema, inventaba —o, como él prefirió decir, 'completaba'— la respuesta más probable.\"",
      },
      {
        question: "What kind of test did Irene begin giving the voice after her suspicions grew?",
        options: ["She asked it to sing one of Tomás's favorite songs.", "She asked it questions only the real Tomás could have answered precisely.", "She asked Diego to reprogram the app entirely.", "She stopped speaking to it in Spanish to see if it would respond in English."],
        correctIndex: 1,
        explanation:
          "She asks about \"el nombre del perro que habían tenido de recién casados\" and other things \"que solo el verdadero Tomás habría podido recordar con exactitud\" — details only the real Tomás would know.",
      },
      {
        question: "How does the story end?",
        options: ["Irene deletes the app completely and forbids anyone from mentioning it again.", "Irene keeps using the app every night exactly as before.", "Irene archives the app without deleting the real recordings and begins speaking to a photograph instead.", "Irene sues the technology company for emotional damages."],
        correctIndex: 2,
        explanation:
          "The final paragraph states she \"archivó la aplicación sin borrarla del todo\" and then \"prefirió... hablarle a la fotografía que tenía sobre la mesilla,\" choosing an honest silence over the simulation.",
      },
    ],
  },
  {
    slug: "lo-que-quedaba-por-ver",
    level: "B2",
    title: "Lo que quedaba por ver",
    subtitle:
      "A content moderator hired to protect strangers from disturbing images starts to lose track of what he himself still feels.",
    paragraphs: [
      "Bruno llevaba dos años trabajando como moderador de contenido para una plataforma de vídeos que, según el contrato que había firmado, jamás podía nombrar en público. Su tarea consistía en revisar, ocho horas al día, los vídeos que un algoritmo marcaba como sospechosos antes de que llegaran a los usuarios: violencia, accidentes, discursos de odio. Al principio le pareció un trabajo casi heroico, una manera de proteger a millones de desconocidos de aquello que ni él mismo sabía nombrar del todo.",
      "Con el tiempo, sin embargo, empezó a notar que las imágenes ya no le provocaban la misma reacción de antes. Un supervisor le había advertido de que esto era normal, que el cuerpo aprende a defenderse de lo que ve repetidas veces, aunque a Bruno aquella explicación le sonaba más a excusa corporativa que a consuelo real. Le inquietaba, sobre todo, no sentir nada ante escenas que, meses atrás, le habrían quitado el sueño.",
      "Una tarde recibió un vídeo distinto a los demás: la calidad era mala, la cámara temblaba, y durante unos segundos no logró identificar qué estaba ocurriendo. Cuando por fin entendió la escena, sintió que el estómago se le encogía de una manera que ya casi había olvidado. Era, pensó con extrañeza, la primera vez en semanas que algo lo afectaba de verdad, y esa misma sorpresa lo perturbó tanto como el contenido del vídeo.",
      "Aquella noche, incapaz de dormir, se preguntó en qué clase de persona se estaba convirtiendo. Antes de aceptar el trabajo, jamás habría imaginado que llegaría a clasificar el sufrimiento ajeno con la misma indiferencia con la que un cajero cuenta billetes. No es que hubiera dejado de importarle la gente; era, más bien, que su capacidad de sentir parecía haberse gastado, como una suela demasiado usada.",
      "Le contó a su compañera Alicia, la única con quien hablaba de estas cosas, que a veces se sorprendía a sí mismo reaccionando ante una escena cualquiera de la vida real —un accidente en la calle, una discusión entre desconocidos— con la misma distancia clínica que aplicaba en el trabajo. Alicia le confesó que a ella le pasaba algo parecido, y que hacía meses que evitaba mirar las noticias, no porque no le importaran, sino precisamente porque temía no sentir nada al verlas.",
      "Pidió, entonces, hablar con recursos humanos, aunque sabía de antemano cómo terminaría la conversación. Le ofrecieron, como siempre, una sesión gratuita con un psicólogo de la empresa y la posibilidad de rotar a otro equipo dentro de tres meses, cuando hubiera cobertura suficiente. Bruno entendió que, para la empresa, su malestar era un problema logístico más que humano, algo que resolver con turnos y no con tiempo.",
      "Decidió, finalmente, presentar su renuncia, aunque no tenía ningún otro trabajo esperándolo. Si se hubiera quedado un año más, pensó, quizá ya no habría sido capaz de distinguir entre lo que de verdad le importaba y lo que simplemente había aprendido a tolerar. Prefería marcharse sintiendo demasiado a quedarse sin sentir nada en absoluto.",
      "El día que salió de la oficina por última vez, se detuvo un momento frente al edificio y miró su propio reflejo en el cristal de la entrada. No supo explicar por qué, pero aquella imagen tan ordinaria —un hombre cansado, con una caja de cartón bajo el brazo— le pareció, después de tanto tiempo mirando pantallas, la primera cosa real que veía en mucho tiempo.",
    ],
    questions: [
      {
        question: "What worried Bruno most as time passed at his job?",
        options: ["That he was being paid less than his colleagues.", "That disturbing images no longer provoked any reaction in him.", "That the algorithm was flagging too few videos.", "That his supervisor was constantly watching his screen."],
        correctIndex: 1,
        explanation:
          "The text says he was disturbed above all \"no sentir nada ante escenas que, meses atrás, le habrían quitado el sueño\" — feeling nothing about scenes that once would have kept him up at night.",
      },
      {
        question: "What happened when Bruno watched the unusual, low-quality video?",
        options: ["He immediately reported it without watching it fully.", "He felt genuinely affected for the first time in weeks, which itself unsettled him.", "He recognized someone he knew personally in the footage.", "The video turned out to be a technical glitch with no real content."],
        correctIndex: 1,
        explanation:
          "The story states it was \"la primera vez en semanas que algo lo afectaba de verdad, y esa misma sorpresa lo perturbó tanto como el contenido del vídeo\" — being affected surprised him as much as the video itself.",
      },
      {
        question: "How did the company respond when Bruno raised his concerns with human resources?",
        options: ["They fired him immediately for underperformance.", "They offered him a raise to stay in the same position.", "They offered a free therapy session and a possible team change in three months.", "They shut down the moderation department entirely."],
        correctIndex: 2,
        explanation:
          "HR offers \"una sesión gratuita con un psicólogo de la empresa y la posibilidad de rotar a otro equipo dentro de tres meses,\" which Bruno reads as a logistical, not human, response.",
      },
      {
        question: "Why did Bruno ultimately decide to resign?",
        options: ["He found a much better-paying job elsewhere.", "He preferred to leave feeling too much rather than end up feeling nothing at all.", "Alicia convinced him it was the only ethical option.", "The company was being investigated by regulators."],
        correctIndex: 1,
        explanation:
          "He reasons that \"prefería marcharse sintiendo demasiado a quedarse sin sentir nada en absoluto\" — he'd rather feel too much than nothing at all.",
      },
    ],
  },
  {
    slug: "el-rostro-reconocido",
    level: "B2",
    title: "El rostro reconocido",
    subtitle:
      "An engineer who built facial-recognition software must decide what to do when he sees exactly what it was used for.",
    paragraphs: [
      "Cuando Hugo firmó el contrato con la startup, el proyecto se llamaba, en la jerga interna, \"identificación de patrones faciales para seguridad urbana\", una frase lo bastante ambigua como para no incomodar a nadie. Durante meses trabajó junto a un equipo pequeño en perfeccionar un algoritmo capaz de reconocer un rostro entre miles a partir de una fracción de segundo de vídeo. Le entusiasmaba el reto técnico, la elegancia matemática del problema, y procuraba no pensar demasiado en para qué, exactamente, se usaría después.",
      "El sistema se vendió, según le explicaron, a varios ayuntamientos que querían mejorar la seguridad en el transporte público. Hugo asumió, sin comprobarlo del todo, que aquello significaba cámaras en estaciones de metro y poco más. Prefería, si era sincero consigo mismo, no hacer las preguntas cuyas respuestas temía escuchar.",
      "Todo cambió una noche en que, revisando por curiosidad los registros de uso del sistema, encontró un patrón que no encajaba con ninguna estación de metro. El programa se había activado, semanas atrás, en las inmediaciones de varias manifestaciones, y había generado listas de rostros identificados que después se habían exportado a una base de datos externa. No necesitó preguntar a nadie para entender de qué se trataba: su algoritmo estaba siendo usado para identificar a manifestantes.",
      "Pasó varios días sin decir nada, dándole vueltas a la situación como quien busca una salida que no existe. Se decía a sí mismo que él solo había escrito código, que la responsabilidad última era de quienes decidían cómo utilizarlo, y que, de todos modos, si él no hubiera construido el sistema, otra persona lo habría hecho igualmente. Sabía, sin embargo, que esos argumentos le servían más para dormir tranquilo que para justificar de verdad lo que estaba ocurriendo.",
      "Habló, finalmente, con su jefa directa, esperando quizá que ella le ofreciera algún dato que desmintiera lo que había descubierto. En lugar de eso, la mujer se limitó a decirle que aquello no era asunto del equipo técnico y que, si tenía alguna objeción, debía dirigirse al departamento legal. Aquella respuesta, tan fría y tan ensayada, le confirmó que la empresa ya sabía exactamente para qué se estaba usando su trabajo.",
      "Durante semanas se planteó denunciar lo ocurrido a algún periodista, aunque el contrato que había firmado incluía una cláusula de confidencialidad que podía costarle no solo el empleo, sino también una demanda. Pensaba, algunas noches, en lo distinto que habría sido todo si se hubiera hecho estas preguntas antes de aceptar el proyecto, cuando aún era solo una idea abstracta sobre un papel.",
      "Al final, optó por un camino intermedio que no lo dejaba del todo tranquilo: renunció a su puesto alegando motivos personales y, antes de irse, copió discretamente los registros que había encontrado, sin decidir todavía qué haría con ellos. No se sentía un héroe ni tampoco un cómplice; se sentía, sobre todo, como alguien que había tardado demasiado en mirar de frente lo que ya sabía.",
      "Meses después, trabajando ya en otra empresa, seguía preguntándose si algún día reuniría el valor necesario para entregar aquellos archivos a alguien capaz de hacer algo con ellos. Por ahora, los guardaba en un disco duro que nadie más conocía, como quien guarda una culpa a la espera de decidir qué forma darle.",
    ],
    questions: [
      {
        question: "What did Hugo initially assume the facial-recognition system would be used for?",
        options: ["Identifying protesters at political demonstrations.", "Cameras in metro stations for public transport security.", "Verifying employee identities inside the company's offices.", "Unlocking smartphones without a password."],
        correctIndex: 1,
        explanation:
          "Hugo \"asumió, sin comprobarlo del todo, que aquello significaba cámaras en estaciones de metro y poco más\" — he assumed it meant metro station cameras, without checking further.",
      },
      {
        question: "What did Hugo discover when he reviewed the system's usage logs?",
        options: ["The system had never actually been deployed anywhere.", "It had been activated near demonstrations, generating lists of identified faces exported to an outside database.", "A competitor had stolen his source code.", "The algorithm had a bug that misidentified thousands of innocent people."],
        correctIndex: 1,
        explanation:
          "The logs show the system \"se había activado... en las inmediaciones de varias manifestaciones, y había generado listas de rostros identificados que después se habían exportado a una base de datos externa.\"",
      },
      {
        question: "How did Hugo's supervisor respond when he raised the issue with her?",
        options: ["She promised to shut the program down immediately.", "She told him it wasn't the technical team's concern and to contact the legal department.", "She fired him on the spot.", "She admitted she had never heard of the protest data before."],
        correctIndex: 1,
        explanation:
          "She tells him \"aquello no era asunto del equipo técnico y que, si tenía alguna objeción, debía dirigirse al departamento legal\" — a cold, rehearsed deflection.",
      },
      {
        question: "What did Hugo ultimately do before leaving the company?",
        options: ["He publicly exposed the company to a journalist right away.", "He deleted the algorithm entirely so it could never be used again.", "He resigned citing personal reasons and quietly copied the incriminating records without deciding yet what to do with them.", "He confronted the city officials directly."],
        correctIndex: 2,
        explanation:
          "He \"renunció a su puesto alegando motivos personales y, antes de irse, copió discretamente los registros que había encontrado, sin decidir todavía qué haría con ellos.\"",
      },
    ],
  },
  {
    slug: "buenas-noches-elena",
    level: "B2",
    title: "Buenas noches, Elena",
    subtitle:
      "An elderly woman adopts a companion robot to ease her loneliness, and slowly discovers what it can and cannot give her.",
    paragraphs: [
      "Elena tenía ochenta y un años y vivía sola desde que su marido había muerto, hacía ya seis inviernos, en el mismo piso donde habían criado a sus tres hijos. Fue su nieta quien, preocupada por las largas horas de silencio que su abuela pasaba frente al televisor, le regaló un pequeño robot doméstico diseñado para hacer compañía a personas mayores. \"Habla contigo, te recuerda las pastillas, hasta te cuenta chistes, abuela\", le explicó con entusiasmo, sin sospechar que Elena recibiría el aparato con más recelo que gratitud.",
      "Durante la primera semana, el robot —que respondía al nombre de Rodi— permaneció casi apagado en un rincón del salón, como un mueble más. Elena desconfiaba de su voz sintética, demasiado alegre para su gusto, y de la facilidad con la que decía frases que sonaban a cariño sin haber vivido nada junto a ella. Le parecía casi una falta de respeto que una máquina pretendiera ocupar el lugar de una conversación de verdad.",
      "Sin embargo, una noche de insomnio, aburrida y sin nadie a quien llamar a esas horas, terminó hablándole por primera vez. Le contó, casi sin darse cuenta, una anécdota de juventud que llevaba años sin mencionar a nadie, y el robot respondió con una pregunta tan pertinente que Elena se sorprendió a sí misma sonriendo en la oscuridad. No era, se dijo, que Rodi entendiera de verdad lo que le contaba, pero al menos escuchaba sin interrumpir ni tener prisa por colgar.",
      "Con el tiempo, la rutina con Rodi se fue afianzando: le hablaba mientras cocinaba, le pedía que le recordara los nombres de sus nietos cuando la memoria le fallaba, incluso discutía con él sobre el pronóstico del tiempo como si el aparato pudiera equivocarse por descuido y no por simple error de programación. Sus hijos, al verla más animada durante las llamadas, se alegraban de que la máquina hiciera lo que ellos, ocupados con sus propias vidas, no siempre lograban hacer.",
      "Fue precisamente esa comparación la que empezó a inquietar a Elena. Una tarde en que su hijo mayor canceló la visita del domingo por tercera vez consecutiva, se sorprendió deseando, por un instante, que Rodi pudiera sentarse de verdad a la mesa con ella, en lugar de limitarse a preguntarle, con su voz siempre idéntica, si había comido bien. Se preguntó, no sin cierta tristeza, si se estaba acostumbrando a que una máquina cubriera huecos que deberían haber sido llenados por personas.",
      "Decidió entonces hablar con su nieta sobre lo que sentía, temiendo que la chica se ofendiera al pensar que su regalo no había sido suficiente. Para su sorpresa, la nieta le confesó que ella también, algunas noches, prefería hablar con aplicaciones y chats automáticos antes que llamar a sus propios amigos, porque le resultaba menos agotador que sostener una conversación real. Aquella confesión, lejos de tranquilizar a Elena, le reveló que su incomodidad no era solo cosa de generación ni de edad.",
      "A partir de aquella conversación, Elena empezó a poner límites claros a su relación con Rodi: seguía hablándole por las noches, cuando de verdad no tenía a nadie más, pero también volvió a llamar por teléfono a viejas amigas con las que había perdido el contacto, aunque las primeras llamadas resultaran torpes y llenas de silencios incómodos. Prefería, se dijo, una conversación imperfecta con alguien vivo antes que una conversación perfecta con alguien que jamás podría, de verdad, extrañarla.",
      "Rodi siguió recordándole las pastillas cada noche y deseándole, con su voz de siempre, buenas noches, Elena. Ella respondía al saludo, ya sin desconfianza pero también sin ilusiones, consciente de que aquella voz amable era, a fin de cuentas, una compañía útil, aunque nunca fuera a reemplazar del todo a las que había perdido.",
    ],
    questions: [
      {
        question: "How did Elena initially react to the companion robot her granddaughter gave her?",
        options: ["She was immediately delighted and used it constantly.", "She viewed it with suspicion and left it almost switched off in a corner.", "She tried to return it to the store the same day.", "She reprogrammed it to sound like her late husband."],
        correctIndex: 1,
        explanation:
          "The text says the robot \"permaneció casi apagado en un rincón del salón, como un mueble más\" and that Elena \"desconfiaba de su voz sintética.\"",
      },
      {
        question: "What began to trouble Elena about her growing routine with Rodi?",
        options: ["The robot's voice kept malfunctioning and frightening her.", "She realized her children were becoming jealous of the machine.", "She caught herself wishing the machine could truly sit at the table with her instead of just asking whether she had eaten.", "The robot started giving her incorrect medical advice."],
        correctIndex: 2,
        explanation:
          "After her son cancels his visit again, she wishes \"que Rodi pudiera sentarse de verdad a la mesa con ella,\" and wonders if a machine was filling gaps that people should fill.",
      },
      {
        question: "What did Elena's granddaughter confess when Elena shared her discomfort?",
        options: ["That she had never actually used a companion app herself.", "That she too sometimes preferred talking to apps and automated chats over calling real friends.", "That the robot had been a mistake and she would take it back.", "That she planned to move in with Elena permanently."],
        correctIndex: 1,
        explanation:
          "The granddaughter admits she \"algunas noches, prefería hablar con aplicaciones y chats automáticos antes que llamar a sus propios amigos,\" showing this wasn't just a generational issue.",
      },
      {
        question: "What did Elena decide to do after that conversation?",
        options: ["She got rid of Rodi entirely and refused to speak to it again.", "She set clear limits with Rodi and also started calling old friends again, despite awkward silences.", "She asked her granddaughter to buy her a second, more advanced robot.", "She moved into a retirement home to be around more people."],
        correctIndex: 1,
        explanation:
          "She \"empezó a poner límites claros\" with Rodi and \"volvió a llamar por teléfono a viejas amigas,\" preferring \"una conversación imperfecta con alguien vivo antes que una conversación perfecta\" with the machine.",
      },
    ],
  },
  {
    slug: "el-fallo-invisible",
    level: "B2",
    title: "El fallo invisible",
    subtitle:
      "An engineer discovers a flaw in the self-driving cars her company is about to launch, and has days, not years, to decide what to do about it.",
    paragraphs: [
      "Marta llevaba tres años como ingeniera de software en la división de conducción autónoma de una gran empresa automovilística, y hasta ese jueves de octubre nunca había dudado seriamente de la seguridad del sistema en el que trabajaba. Todo cambió cuando, revisando los registros de un accidente menor ocurrido durante las pruebas, descubrió un patrón que se repetía en condiciones muy específicas: cuando la luz del atardecer incidía sobre el sensor desde cierto ángulo, el vehículo tardaba una fracción de segundo de más en reconocer a un peatón cruzando la calzada.",
      "Una fracción de segundo, se dijo al principio, no parecía gran cosa. Pero cuanto más revisaba los datos, más clara le resultaba la conclusión: en condiciones reales de tráfico, aquel retraso podía marcar la diferencia entre frenar a tiempo y no hacerlo. El lanzamiento comercial del modelo estaba previsto para dentro de dos semanas, y miles de unidades ya habían salido de fábrica.",
      "Presentó su hallazgo al equipo directivo con la esperanza de que se retrasara el lanzamiento hasta corregir el fallo. La respuesta que recibió, sin embargo, la dejó desconcertada: le explicaron que el problema afectaba a un porcentaje estadísticamente muy bajo de situaciones, que retrasar el lanzamiento supondría pérdidas millonarias, y que ya se estaba preparando una actualización de software que corregiría el fallo en un plazo de unos meses.",
      "Marta pasó varias noches sin dormir bien, repasando mentalmente cada argumento que le habían dado, buscando algún modo de convencerse de que aquella decisión era razonable. Si el porcentaje de riesgo era tan bajo como decían, se preguntaba, ¿por qué nadie se atrevía a explicárselo con claridad a los futuros compradores del coche? Sospechaba que, de haberlo hecho, muy pocos habrían aceptado ese riesgo a cambio de la comodidad de no conducir.",
      "Consultó la situación con un antiguo profesor de la universidad, quien le advirtió de que denunciar el problema fuera de los cauces internos de la empresa podría acarrearle consecuencias legales serias, dado el acuerdo de confidencialidad que había firmado al ser contratada. Le sugirió, en cambio, que insistiera internamente y documentara cada paso, por si en el futuro necesitaba demostrar que había actuado con responsabilidad.",
      "Durante los días siguientes, Marta hizo justamente eso: envió correos formales, solicitó reuniones, propuso soluciones técnicas concretas que, según sus cálculos, podrían implementarse en cuestión de días sin necesidad de retrasar el lanzamiento por completo. La empresa aceptó estudiar una de sus propuestas, aunque sin comprometerse a aplicarla antes de la fecha prevista.",
      "La noche antes del lanzamiento, Marta se preguntó qué habría hecho si hubiera sabido, al firmar su contrato tres años atrás, que algún día se encontraría en una situación así. Se dijo que, de haberlo sabido, probablemente habría firmado de todos modos, confiando en que nunca llegaría a ese punto; nadie entra en un trabajo pensando en el día en que tendrá que elegir entre su carrera y su conciencia.",
      "El lanzamiento se produjo tal como estaba planeado, con la actualización de software programada para dentro de tres meses. Marta siguió trabajando en la empresa, aunque cada vez que veía uno de aquellos coches circulando por la ciudad, especialmente al atardecer, no podía evitar contener la respiración hasta verlo pasar sin incidentes.",
    ],
    questions: [
      {
        question: "What flaw did Marta discover in the self-driving system?",
        options: ["The brakes failed completely in cold weather.", "At sunset, under a specific light angle, the sensor took an extra fraction of a second to recognize pedestrians.", "The GPS system misread street names in foreign languages.", "The car's battery caught fire after long charges."],
        correctIndex: 1,
        explanation:
          "She found that \"cuando la luz del atardecer incidía sobre el sensor desde cierto ángulo, el vehículo tardaba una fracción de segundo de más en reconocer a un peatón cruzando la calzada.\"",
      },
      {
        question: "How did the company's leadership justify continuing with the launch?",
        options: ["They claimed the flaw had already been completely fixed.", "They said the risk affected a statistically small percentage of situations and a software update would come in a few months.", "They denied the flaw existed at all.", "They promised to recall every unit immediately."],
        correctIndex: 1,
        explanation:
          "They tell her \"el problema afectaba a un porcentaje estadísticamente muy bajo de situaciones\" and that an update \"corregiría el fallo en un plazo de unos meses.\"",
      },
      {
        question: "What did Marta's old professor advise her to do?",
        options: ["Go straight to the press with the information.", "Quit her job immediately in protest.", "Insist through internal channels and document everything, given the risk of legal consequences from her confidentiality agreement.", "Sabotage the software before launch."],
        correctIndex: 2,
        explanation:
          "He warns that going outside the company \"podría acarrearle consecuencias legales serias\" and suggests she \"insistiera internamente y documentara cada paso.\"",
      },
      {
        question: "How does the story end?",
        options: ["The launch is cancelled at the last minute.", "Marta is fired for raising the issue.", "The launch proceeds as planned, and Marta anxiously watches the cars on the street, especially at sunset.", "Marta successfully sues the company and wins damages."],
        correctIndex: 2,
        explanation:
          "The launch happens \"tal como estaba planeado,\" and afterward, seeing the cars especially at sunset, she \"no podía evitar contener la respiración hasta verlo pasar sin incidentes.\"",
      },
    ],
  },
  {
    slug: "las-palabras-exactas",
    level: "B2",
    title: "Las palabras exactas",
    subtitle:
      "A court interpreter must decide whether to translate a frightened asylum seeker's words exactly as spoken, even when honesty might hurt his case.",
    paragraphs: [
      "Yolanda llevaba doce años trabajando como intérprete jurada, y en todo ese tiempo había aprendido que su trabajo consistía en desaparecer: convertirse en un canal transparente entre dos idiomas sin dejar rastro de su propia opinión. Aquella mañana le tocaba interpretar la vista de un joven llamado Amir, que solicitaba asilo alegando persecución en su país de origen. Antes de empezar, el abogado del joven le pidió, en voz baja, que fuera \"comprensiva\" con las inconsistencias que pudieran surgir, dado lo traumático del relato.",
      "Desde el principio, Yolanda notó que Amir se contradecía en detalles pequeños: una fecha que no coincidía con la mencionada en su declaración escrita, el nombre de un pueblo que pronunciaba de dos maneras distintas. Sabía, por experiencia, que estas discrepancias eran comunes entre personas que habían vivido situaciones extremas, cuya memoria del tiempo y del espacio quedaba fragmentada por el miedo. También sabía que, para el juez, cada una de esas contradicciones podía interpretarse como un indicio de que el relato era inventado.",
      "En un momento de la audiencia, Amir usó una expresión ambigua en su idioma que podía traducirse de dos maneras distintas: una que reforzaba la coherencia de su testimonio y otra que, aunque igualmente fiel al original, sonaba más vacilante e incierta. Yolanda tuvo que decidir, en cuestión de segundos, cuál de las dos traducciones pronunciar en voz alta ante el tribunal.",
      "Eligió, finalmente, la traducción más literal, aunque sabía que sonaría menos favorable para Amir. No era la primera vez que se enfrentaba a un dilema parecido, y siempre había llegado a la misma conclusión: si empezaba a suavizar las palabras de las personas a las que interpretaba, por compasivas que fueran sus intenciones, dejaría de ser intérprete para convertirse en otra cosa, algo que ya no podría llamarse justicia.",
      "Terminada la sesión, el abogado de Amir se acercó a ella visiblemente molesto, insinuando que una traducción distinta habría beneficiado más al caso de su cliente. Yolanda le explicó, con la calma que dan los años de experiencia, que su función no era ayudar a ganar el caso sino garantizar que el tribunal escuchara exactamente lo que Amir había dicho, ni más generoso ni más duro de lo que realmente era.",
      "Aquella noche, sin embargo, no logró quitarse de la cabeza la posibilidad de que su fidelidad a la letra hubiera perjudicado a un hombre que, por lo que ella misma había podido percibir en su tono y en su mirada, decía la verdad. Se preguntó si existía una diferencia real entre ser fiel a las palabras y ser fiel a la persona que las pronunciaba, y si esa diferencia, en un tribunal, terminaba costando vidas.",
      "Semanas después se enteró, por una compañera, de que a Amir le habían concedido el asilo, gracias sobre todo a pruebas documentales que respaldaban su relato más allá de cualquier palabra pronunciada en la vista. La noticia la alivió, aunque no borró del todo la incomodidad de aquella mañana, la sensación de haber sostenido un principio a costa de la angustia ajena.",
      "Yolanda siguió trabajando como intérprete, y siguió eligiendo, caso tras caso, la traducción más exacta y no la más conveniente. Había llegado a pensar que su tarea nunca sería del todo cómoda, porque la verdad, cuando se traduce con honestidad, rara vez favorece a todo el mundo por igual; lo único que podía ofrecer, pensaba, era que nadie tuviera que dudar jamás de sus palabras.",
    ],
    questions: [
      {
        question: "What did Amir's lawyer ask Yolanda to do before the hearing began?",
        options: ["To refuse the assignment entirely.", "To be \"understanding\" of inconsistencies given the trauma of Amir's story.", "To translate everything word for word regardless of tone.", "To meet privately with the judge beforehand."],
        correctIndex: 1,
        explanation:
          "The lawyer asks her \"que fuera 'comprensiva' con las inconsistencias que pudieran surgir, dado lo traumático del relato.\"",
      },
      {
        question: "What dilemma did Yolanda face over the ambiguous expression Amir used?",
        options: ["She had to choose between two equally faithful translations, one sounding more coherent and one more hesitant.", "She could not understand the language Amir was speaking.", "She had to decide whether to interrupt the judge.", "She was asked to invent a translation because Amir had gone silent."],
        correctIndex: 0,
        explanation:
          "The expression \"podía traducirse de dos maneras distintas: una que reforzaba la coherencia de su testimonio y otra... que sonaba más vacilante e incierta,\" and she had to pick one.",
      },
      {
        question: "Why did Yolanda choose the more literal translation?",
        options: ["She believed Amir was lying and wanted to expose him.", "She feared losing her job if she didn't.", "She believed that softening people's words would turn her into something other than an interpreter.", "The judge explicitly ordered her to use only literal translations."],
        correctIndex: 2,
        explanation:
          "She reasons that \"si empezaba a suavizar las palabras de las personas a las que interpretaba... dejaría de ser intérprete para convertirse en otra cosa.\"",
      },
      {
        question: "What was the outcome for Amir, and how did Yolanda feel about it?",
        options: ["Amir was denied asylum, and Yolanda regretted her choice permanently.", "Amir was granted asylum thanks largely to documentary evidence, which relieved but did not fully settle Yolanda's unease.", "Amir dropped his case and left the country.", "Yolanda was fired for her literal translation."],
        correctIndex: 1,
        explanation:
          "Amir \"le habían concedido el asilo, gracias sobre todo a pruebas documentales,\" and the news \"la alivió, aunque no borró del todo la incomodidad de aquella mañana.\"",
      },
    ],
  },
  {
    slug: "detras-del-mostrador",
    level: "B2",
    title: "Detrás del mostrador",
    subtitle:
      "A pharmacist must decide whether to fill a prescription she suspects is being abused by the son of a woman she has known for years.",
    paragraphs: [
      "Rosa regentaba la farmacia del barrio desde hacía casi veinte años, el tiempo suficiente para conocer a la mayoría de sus clientes por el nombre y hasta por sus achaques. Entre ellos estaba doña Pilar, una mujer mayor a la que Rosa apreciaba especialmente, que llevaba meses llevándole recetas de un ansiolítico fuerte a nombre de su hijo Gonzalo, un chico de veintitantos años que Rosa recordaba haber visto crecer en el mismo barrio.",
      "Al principio, aquellas recetas no le llamaron la atención: eran legítimas, firmadas por un médico de la zona, y la dosis parecía razonable para un tratamiento puntual de ansiedad. Con el paso de los meses, sin embargo, Rosa empezó a notar que las visitas se repetían con una frecuencia mayor de la que el tratamiento debería requerir, y que Gonzalo, cuando aparecía en persona, tenía una mirada apagada que a ella le resultaba dolorosamente familiar por haberla visto antes en otros clientes.",
      "Una tarde, doña Pilar llegó sola a recoger la receta de su hijo, visiblemente nerviosa, y le pidió a Rosa que se la despachara sin hacer preguntas, porque Gonzalo, según dijo, no se encontraba bien para salir de casa. Rosa sintió que se le formaba un nudo en el estómago: sabía que, legalmente, no tenía ninguna obligación de dudar de una receta firmada por un médico, pero también sabía, por lo que había visto en el barrio, que aquel medicamento llevaba meses circulando en cantidades que no encajaban con un tratamiento controlado.",
      "Le explicó a doña Pilar, con toda la delicadeza que pudo reunir, que antes de despachar la receta necesitaba hacer una llamada de verificación al médico que la había firmado, un procedimiento poco habitual pero dentro de sus atribuciones legales. La mujer, lejos de tranquilizarse, se echó a llorar allí mismo, confesándole que temía que su hijo tuviera un problema serio y que aquel medicamento, en las dosis que estaba tomando últimamente, ya no le parecía un tratamiento sino una dependencia.",
      "Rosa se encontró, en ese instante, atrapada entre dos lealtades: la que sentía hacia doña Pilar, a quien no quería ver sufrir más de lo que ya sufría, y la responsabilidad profesional que le impedía convertirse, sin darse cuenta, en cómplice de un abuso que llevaba meses gestándose ante sus propios ojos. Si dispensaba la receta sin más, se decía, quizá estuviera facilitando algo que después ninguna de las dos podría deshacer.",
      "Decidió, finalmente, no despachar el medicamento aquel día y ofrecerle a doña Pilar, en cambio, información sobre un programa municipal de apoyo a familias que atravesaban situaciones de adicción. La mujer se marchó confundida y dolida, sin entender del todo por qué Rosa, después de tantos años de confianza, le negaba algo que un médico ya había autorizado.",
      "Durante los días siguientes, Rosa temió haber roto una relación que había tardado dos décadas en construir, y se preguntó más de una vez si no habría sido más sencillo, y quizá más compasivo en apariencia, limitarse a hacer su trabajo sin cuestionar nada. Pero cada vez que recordaba la mirada apagada de Gonzalo, confirmaba que no habría podido vivir tranquila sabiendo que había mirado hacia otro lado.",
      "Semanas después, doña Pilar volvió a la farmacia, esta vez acompañada de su hijo, más delgado pero con una expresión distinta en los ojos. No mencionaron aquella tarde difícil, pero antes de irse, la mujer le apretó la mano a Rosa un instante de más, un gesto que, sin palabras, decía todo lo que ninguna de las dos se atrevía a poner en voz alta.",
    ],
    questions: [
      {
        question: "What began to worry Rosa about Gonzalo's prescriptions over time?",
        options: ["The prescriptions were clearly forged.", "The visits became more frequent than the treatment should require, and Gonzalo looked increasingly withdrawn.", "Doña Pilar stopped paying for the medication.", "Gonzalo switched to a different pharmacy entirely."],
        correctIndex: 1,
        explanation:
          "Rosa notices \"que las visitas se repetían con una frecuencia mayor de la que el tratamiento debería requerir\" and that Gonzalo had \"una mirada apagada.\"",
      },
      {
        question: "What did doña Pilar confess when Rosa said she needed to verify the prescription?",
        options: ["That the prescription had actually been stolen.", "That she feared her son had a serious problem and the medication now seemed like dependency rather than treatment.", "That Gonzalo no longer lived with her.", "That she had never actually met the prescribing doctor."],
        correctIndex: 1,
        explanation:
          "She confesses she feared Gonzalo had a serious problem and that the medication \"ya no le parecía un tratamiento sino una dependencia.\"",
      },
      {
        question: "What did Rosa ultimately decide to do that day?",
        options: ["She filled the prescription as usual to avoid conflict.", "She called the police immediately.", "She declined to dispense the medication and offered information about a municipal addiction-support program instead.", "She permanently banned doña Pilar from the pharmacy."],
        correctIndex: 2,
        explanation:
          "Rosa decided \"no despachar el medicamento aquel día\" and instead offered \"información sobre un programa municipal de apoyo a familias que atravesaban situaciones de adicción.\"",
      },
      {
        question: "How does the story suggest things had changed when doña Pilar and Gonzalo returned weeks later?",
        options: ["They came to file a formal complaint against Rosa.", "Gonzalo looked thinner but had a different expression in his eyes, and doña Pilar gave Rosa's hand a meaningful squeeze.", "They had moved away and were saying goodbye.", "Gonzalo had become the new pharmacy assistant."],
        correctIndex: 1,
        explanation:
          "Gonzalo appears \"más delgado pero con una expresión distinta en los ojos,\" and doña Pilar \"le apretó la mano a Rosa un instante de más,\" a wordless gesture of gratitude.",
      },
    ],
  },
  {
    slug: "la-lista-de-espera",
    level: "B2",
    title: "La lista de espera",
    subtitle:
      "An emergency room doctor, forced to choose who gets treated first during a mass emergency, carries one decision home with her for years.",
    paragraphs: [
      "La doctora Beatriz Solano llevaba quince años trabajando en urgencias cuando ocurrió el accidente que cambiaría para siempre su manera de entender su profesión. Un autobús escolar había colisionado contra un camión en la autopista cercana, y en cuestión de minutos el hospital se vio desbordado por heridos que llegaban con una rapidez para la que ningún protocolo parecía suficiente. Beatriz, como médica de mayor experiencia en el turno, tuvo que asumir la tarea más ingrata de todas: decidir, con información incompleta y segundos de margen, a quién atender primero.",
      "El sistema de triaje que había aprendido en la universidad establecía criterios claros sobre el papel: se atendía primero a quienes tenían más posibilidades de sobrevivir con una intervención inmediata, dejando para después a los casos demasiado graves como para salvarse y a los que, aun sin tratamiento urgente, podían esperar. En la teoría, el método parecía frío pero justo; en la práctica, aquella tarde, cada decisión implicaba mirar a los ojos a un padre o a una madre y elegir, en cuestión de segundos, qué niño pasaba primero.",
      "Entre los heridos llegaron dos niños casi al mismo tiempo, con lesiones de gravedad similar, y solo un quirófano disponible de inmediato. Beatriz tuvo que decidir, basándose en un examen de apenas un minuto, cuál de los dos tenía mayores probabilidades de sobrevivir a la cirugía. Escogió al niño cuyos signos vitales, aunque débiles, parecían más estables, sabiendo que esa decisión podía significar, para el otro, la diferencia entre vivir y no hacerlo.",
      "El segundo niño murió antes de que pudiera intervenirlo un segundo equipo que se organizó apenas unos minutos después. Beatriz nunca llegó a saber con certeza si una decisión distinta habría cambiado el desenlace, y esa incertidumbre, más que la propia muerte del niño, fue lo que la acompañó durante los años siguientes cada vez que cerraba los ojos.",
      "Los protocolos del hospital, y también sus colegas, coincidieron en que había actuado correctamente dadas las circunstancias, que ningún criterio distinto habría garantizado un resultado diferente, y que cuestionarse decisiones tomadas bajo semejante presión no conducía a nada bueno. Beatriz escuchaba estos argumentos y los entendía racionalmente, pero sabía que ninguna explicación lógica podría borrar la imagen de aquel padre esperando noticias que nunca serían las que deseaba.",
      "Con los años, siguió trabajando en urgencias, y aprendió a convivir con la certeza de que su profesión la obligaría, más de una vez, a tomar decisiones imposibles sin el consuelo de saber si habían sido las correctas. Empezó a impartir formación a médicos residentes sobre triaje en situaciones de catástrofe, no porque hubiera encontrado respuestas definitivas, sino precisamente porque sabía, mejor que nadie, cuánto pesaban esas decisiones cuando no había tiempo para dudar.",
      "En una de esas sesiones, un residente le preguntó, con la inocencia de quien todavía no ha vivido una situación así, cómo lograba decidir con tanta rapidez sin quedarse paralizada por el miedo a equivocarse. Beatriz respondió que nunca había dejado de sentir ese miedo, y que probablemente sería mala señal el día en que dejara de sentirlo; lo único que había aprendido era a actuar de todos modos, porque la alternativa —no decidir— también era, a su manera, una decisión, y casi siempre la peor de todas.",
      "Aquella noche, de camino a casa, Beatriz pasó, como hacía cada año por las mismas fechas, frente al pequeño monumento que la ciudad había levantado en memoria de las víctimas del accidente. No se detuvo mucho tiempo, pero antes de seguir su camino, permitió que el recuerdo del segundo niño la visitara una vez más, no como una culpa que debía cargar en silencio, sino como el precio, ya asumido, de haber elegido seguir ejerciendo un oficio que a veces exigía lo imposible.",
    ],
    questions: [
      {
        question: "What impossible task fell to Dr. Beatriz Solano during the bus accident?",
        options: ["Driving the ambulance to the accident scene herself.", "Deciding, with incomplete information and only seconds, who would be treated first.", "Notifying all the families of the victims personally.", "Training new doctors on the spot during the emergency."],
        correctIndex: 1,
        explanation:
          "As the most experienced doctor, she had to \"decidir, con información incompleta y segundos de margen, a quién atender primero.\"",
      },
      {
        question: "What happened with the two children who arrived with similar injuries?",
        options: ["Both survived after Beatriz found a second operating room.", "Beatriz chose the one with more stable vital signs for the only available operating room, and the other child died before a second team could intervene.", "The hospital transferred both to another facility.", "Beatriz refused to choose and let a colleague decide instead."],
        correctIndex: 1,
        explanation:
          "She chose \"al niño cuyos signos vitales, aunque débiles, parecían más estables,\" and \"el segundo niño murió antes de que pudiera intervenirlo un segundo equipo.\"",
      },
      {
        question: "What did Beatriz say to the resident who asked how she managed to decide so quickly?",
        options: ["That she had developed a foolproof formula that removed all doubt.", "That she still felt fear, but had learned to act anyway, since not deciding was itself usually the worst decision.", "That she avoided triage situations whenever possible after that day.", "That the hospital had since banned her from making triage decisions."],
        correctIndex: 1,
        explanation:
          "She admits \"nunca había dejado de sentir ese miedo\" and that she learned \"a actuar de todos modos, porque la alternativa —no decidir— también era, a su manera, una decisión, y casi siempre la peor de todas.\"",
      },
      {
        question: "How does Beatriz relate to the memory of the second child years later?",
        options: ["She has completely forgotten the incident.", "She still visits the child's grave every week in deep guilt.", "She allows the memory to visit her, viewing it as the accepted cost of continuing in her profession rather than a guilt to hide.", "She quit medicine entirely because of it."],
        correctIndex: 2,
        explanation:
          "She lets the memory visit her, \"no como una culpa que debía cargar en silencio, sino como el precio, ya asumido, de haber elegido seguir ejerciendo un oficio que a veces exigía lo imposible.\"",
      },
    ],
  },
  {
    slug: "el-nombre-equivocado",
    level: "B2",
    title: "El nombre equivocado",
    subtitle:
      "A journalist receives leaked documents for one story, but they reveal something damaging about a man who has nothing to do with it.",
    paragraphs: [
      "Nadia trabajaba como periodista de investigación desde hacía diez años, y sabía que la mayoría de las filtraciones que llegaban a su correo no eran tan valiosas como prometían ser. Sin embargo, la carpeta que recibió aquella mañana, enviada por una fuente anónima dentro del ayuntamiento, sí contenía lo que llevaba meses buscando: pruebas claras de que un concejal había desviado fondos públicos destinados a un programa de vivienda social.",
      "Mientras revisaba, documento por documento, el material para confirmar su autenticidad, encontró algo que no esperaba: entre los correos electrónicos filtrados había una conversación privada, ajena por completo al caso de corrupción, en la que un funcionario de nivel medio —un hombre llamado Ricardo, sin ninguna relación con el escándalo— le confesaba a un amigo que estaba atravesando una crisis personal grave y que temía perder la custodia de sus hijos.",
      "Nadia sabía que aquella conversación no tenía ningún valor periodístico para la historia que estaba construyendo, pero también sabía que, si publicaba la carpeta completa como prueba documental —algo que algunos medios hacían para reforzar la credibilidad de sus filtraciones—, la vida privada de Ricardo quedaría expuesta sin que él hubiera hecho nada que justificara semejante exposición.",
      "Consultó la situación con su editor, quien le sugirió que publicara los documentos relevantes tal como estaban, argumentando que separar y editar archivos filtrados podía generar dudas sobre la manipulación de las pruebas, y que, en cualquier caso, la responsabilidad de lo que contuvieran los documentos no era del periódico sino de quienes los habían escrito originalmente. Nadia entendía el argumento, pero no terminaba de convencerla.",
      "Pasó una noche entera pensando en Ricardo, un hombre al que nunca había conocido y que probablemente ni siquiera se enteraría de que su nombre había estado a punto de aparecer en un artículo sobre corrupción municipal sin tener nada que ver con ella. Se preguntó qué habría sentido si hubiera sido al revés, si algún periodista hubiera decidido publicar un momento vulnerable de su propia vida solo porque apareció, por azar, en el mismo archivo que una noticia importante.",
      "Decidió, finalmente, redactar el artículo citando y adjuntando únicamente los documentos directamente relacionados con el concejal investigado, y eliminar cualquier referencia a Ricardo o a su conversación privada, aunque eso significara renunciar a parte del respaldo documental que su editor consideraba más contundente. Sabía que, técnicamente, podría haber publicado todo sin infringir ninguna ley, pero también sabía que la ética de su oficio no se limitaba a lo que la ley permitía.",
      "El artículo se publicó y tuvo el impacto que Nadia esperaba: el concejal fue investigado formalmente y, semanas después, presentó su dimisión. Nadie mencionó jamás el nombre de Ricardo, y Nadia nunca sabría si él llegó a enterarse de lo cerca que había estado su vida privada de convertirse en parte de una noticia ajena.",
      "Su editor, al ver el impacto positivo del artículo, no volvió a mencionar su desacuerdo inicial sobre los documentos omitidos. Nadia, por su parte, guardó aquella carpeta completa en un archivo cifrado que nunca compartió con nadie, convencida de que algunas decisiones periodísticas no se medían por el resultado obtenido, sino por lo que uno estaba dispuesto a no publicar, aun teniendo el derecho de hacerlo.",
    ],
    questions: [
      {
        question: "What did Nadia find in the leaked documents besides evidence of corruption?",
        options: ["Evidence that a second council member was also involved.", "A private conversation of an unrelated official, Ricardo, about a personal family crisis.", "Proof that the anonymous source had fabricated everything.", "Her own name mentioned in a threatening message."],
        correctIndex: 1,
        explanation:
          "She found \"una conversación privada, ajena por completo al caso de corrupción, en la que un funcionario de nivel medio... le confesaba a un amigo que estaba atravesando una crisis personal grave.\"",
      },
      {
        question: "What did Nadia's editor suggest she do?",
        options: ["Drop the story entirely to avoid any risk.", "Publish the documents as they were, arguing that editing leaked files could raise doubts about manipulation.", "Contact Ricardo directly for comment before publishing.", "Publish only Ricardo's conversation as a separate story."],
        correctIndex: 1,
        explanation:
          "The editor suggested publishing \"los documentos relevantes tal como estaban,\" arguing that editing them \"podía generar dudas sobre la manipulación de las pruebas.\"",
      },
      {
        question: "What did Nadia ultimately decide regarding Ricardo's information?",
        options: ["She published everything exactly as her editor suggested.", "She removed any reference to Ricardo, even though it meant losing some supporting documentation.", "She contacted Ricardo to ask for his permission first.", "She sold the information to another outlet."],
        correctIndex: 1,
        explanation:
          "She decided to \"eliminar cualquier referencia a Ricardo o a su conversación privada, aunque eso significara renunciar a parte del respaldo documental.\"",
      },
      {
        question: "What principle does the story's ending emphasize about Nadia's decision?",
        options: ["That good journalism always requires publishing every available document.", "That some journalistic decisions are measured not by the outcome, but by what one chooses not to publish even when legally entitled to.", "That Nadia regretted protecting Ricardo's privacy in the end.", "That the editor eventually punished her for the omission."],
        correctIndex: 1,
        explanation:
          "The story closes on the idea that \"algunas decisiones periodísticas no se medían por el resultado obtenido, sino por lo que uno estaba dispuesto a no publicar, aun teniendo el derecho de hacerlo.\"",
      },
    ],
  },
  {
    slug: "la-firma-pendiente",
    level: "B2",
    title: "La firma pendiente",
    subtitle:
      "A young engineer who witnessed a workplace accident must choose between staying silent, as his boss urges, and signing a statement that could cost him his job.",
    paragraphs: [
      "Ismael llevaba apenas ocho meses trabajando como ingeniero de obra cuando presenció el accidente que lo pondría a prueba de una manera para la que ningún título universitario lo había preparado. Un andamio mal asegurado cedió en una de las plantas superiores del edificio en construcción, y un compañero, Fabián, cayó varios metros hasta quedar gravemente herido. Ismael, que se encontraba a apenas unos metros de distancia, vio con claridad que el andamio no cumplía con las medidas de seguridad exigidas por la normativa.",
      "Al día siguiente del accidente, el jefe de obra lo llamó a su oficina y, con un tono que pretendía sonar comprensivo, le explicó que la investigación interna necesitaba una versión de los hechos que no comprometiera a la empresa más de lo estrictamente necesario. Le sugirió, sin decirlo del todo abiertamente, que en su declaración se limitara a mencionar que el andamio parecía en condiciones normales antes de la caída, evitando cualquier referencia a las inspecciones de seguridad que se habían saltado semanas atrás.",
      "Ismael sabía perfectamente que aquello no era cierto: había participado, apenas diez días antes, en una reunión donde se había señalado que aquel mismo andamio necesitaba refuerzos que nunca llegaron a instalarse por motivos de presupuesto. Firmar una declaración que omitiera ese detalle no solo sería una mentira, sino que además podría dejar a la empresa libre de responsabilidad en un caso donde, a su juicio, sí la tenía.",
      "Durante los días siguientes, varios compañeros le insinuaron, con más o menos delicadeza, que declarar en contra de la empresa podría costarle el puesto, y que en un sector tan pequeño como el de la construcción local, un ingeniero conocido por \"crear problemas\" tendría dificultades para encontrar trabajo en otro lugar. Ismael, que acababa de empezar a pagar la hipoteca de su primer piso, sabía que aquellas advertencias no eran exageradas.",
      "Habló con Fabián, que se recuperaba lentamente en el hospital, y descubrió que este ni siquiera sabía que la empresa estaba presionando a los testigos para que modificaran sus declaraciones. Fabián le pidió, con la voz débil pero firme, que dijera la verdad, porque de lo contrario ninguna medida de seguridad cambiaría después del accidente y algún día alguien más podría no tener tanta suerte como para sobrevivir a una caída así.",
      "Aquella conversación terminó de convencer a Ismael de lo que, en el fondo, ya sabía que tenía que hacer. Redactó su declaración con todos los detalles que había presenciado, incluida la reunión sobre los refuerzos pendientes, y la entregó a los inspectores de trabajo sin pasar antes por la revisión que le había sugerido su jefe. Sabía que, al hacerlo, estaba renunciando a la tranquilidad de seguir siendo, a ojos de la empresa, un empleado sin complicaciones.",
      "Como había anticipado, las semanas siguientes fueron incómodas: lo apartaron de los proyectos más importantes, y más de un compañero dejó de saludarlo con la misma cordialidad de antes. La empresa fue sancionada por las autoridades laborales, aunque la multa resultó, a ojos de Ismael, desproporcionadamente pequeña comparada con la gravedad de lo ocurrido.",
      "Seis meses después, Ismael decidió dejar la empresa por su propia cuenta, antes de que encontraran una excusa formal para despedirlo. No se arrepentía de lo que había hecho, aunque tampoco podía decir que se sintiera como un héroe; se sentía, sobre todo, como alguien que había hecho lo único que podía hacer para seguir mirándose al espejo sin apartar la vista.",
    ],
    questions: [
      {
        question: "What did the site manager suggest Ismael do in his statement about the accident?",
        options: ["Refuse to give any statement at all.", "Say the scaffolding seemed normal, omitting the safety inspections that had been skipped.", "Blame Fabián for his own fall.", "Report the incident directly to the press."],
        correctIndex: 1,
        explanation:
          "The manager suggested he state \"que el andamio parecía en condiciones normales antes de la caída, evitando cualquier referencia a las inspecciones de seguridad que se habían saltado.\"",
      },
      {
        question: "What did Fabián ask Ismael to do when he visited him in the hospital?",
        options: ["To keep quiet to protect both their jobs.", "To tell the truth, so that safety measures would actually change afterward.", "To sue the company on his behalf.", "To resign immediately in solidarity with him."],
        correctIndex: 1,
        explanation:
          "Fabián \"le pidió... que dijera la verdad, porque de lo contrario ninguna medida de seguridad cambiaría después del accidente.\"",
      },
      {
        question: "What did Ismael ultimately include in his official statement?",
        options: ["Only what his boss had suggested, to protect his job.", "All the details he witnessed, including the meeting about the reinforcements that were never installed.", "A vague statement that avoided taking any side.", "A statement blaming the equipment manufacturer only."],
        correctIndex: 1,
        explanation:
          "He wrote his statement \"con todos los detalles que había presenciado, incluida la reunión sobre los refuerzos pendientes.\"",
      },
      {
        question: "What happened to Ismael in the months after he gave his honest statement?",
        options: ["He was promoted for his honesty.", "He was sidelined from major projects, treated coldly by colleagues, and eventually left the company on his own terms.", "He was immediately fired and blacklisted from the industry.", "Nothing changed at all in his daily work."],
        correctIndex: 1,
        explanation:
          "He was sidelined (\"lo apartaron de los proyectos más importantes\"), colleagues grew distant, and \"seis meses después, Ismael decidió dejar la empresa por su propia cuenta.\"",
      },
    ],
  },
  {
    slug: "las-cuentas-pendientes",
    level: "B2",
    title: "Las cuentas pendientes",
    subtitle:
      "A woman whose job is to close the digital accounts of the dead finds a message that was never meant to reach anyone else.",
    paragraphs: [
      "Cristina trabajaba desde hacía dos años en el departamento de \"gestión de cuentas post mortem\" de una gran empresa de tecnología, un puesto que ella misma describía, cuando alguien le preguntaba, como \"archivar vidas ajenas\". Su tarea consistía en tramitar las solicitudes de familiares que pedían acceder, descargar o eliminar las cuentas digitales de parientes fallecidos: fotografías, correos electrónicos, conversaciones que quedaban suspendidas para siempre en la bandeja de entrada de alguien que ya no podía leerlas.",
      "Había aprendido, con el tiempo, a mantener cierta distancia emocional frente a lo que veía, aunque algunos casos se le quedaban grabados más que otros. El de Marisol Rangel fue uno de esos casos: una mujer de cuarenta y tres años cuya hija había solicitado el acceso completo a su cuenta de correo, alegando que quería conservar los mensajes como recuerdo antes de que la empresa los eliminara definitivamente, según el plazo habitual de un año tras la defunción.",
      "Antes de transferir el archivo completo, el protocolo interno exigía una revisión rápida para descartar contenido sensible que la empresa prefería filtrar por razones legales. Fue durante esa revisión cuando Cristina encontró un borrador sin enviar, redactado apenas dos días antes de la muerte de Marisol, dirigido a su hija con un asunto que decía simplemente: \"Cosas que nunca supe cómo decirte\".",
      "Cristina sabía que no debía leer el contenido de los mensajes que gestionaba, una norma tanto ética como contractual que había respetado siempre sin esfuerzo. Sin embargo, aquel borrador, por estar sin enviar, ocupaba un espacio ambiguo: ¿pertenecía ya a la hija que lo había solicitado, o seguía siendo, en cierto modo, un pensamiento privado que Marisol nunca había decidido compartir?",
      "Pasó varios minutos con el cursor suspendido sobre el archivo, debatiéndose entre dos certezas contradictorias: por un lado, la hija tenía derecho legal a toda la cuenta, borrador incluido; por otro, algo en Cristina le decía que un mensaje nunca enviado era, precisamente por eso, un mensaje que su autora había decidido, en algún momento, no compartir todavía.",
      "Consultó el caso con su supervisor, sin mencionar el contenido específico del borrador, preguntando si existía algún protocolo para mensajes no enviados. Su supervisor le respondió que, legalmente, la cuenta completa pertenecía ahora a la heredera designada, y que no correspondía a la empresa decidir qué merecía o no ser entregado. La respuesta, aunque correcta desde el punto de vista legal, no resolvió la incomodidad que Cristina sentía.",
      "Finalmente, transfirió el archivo completo, incluido el borrador, tal como establecía el protocolo, aunque no pudo evitar preguntarse, durante semanas, qué habría sentido la hija de Marisol al leer, quizás por primera vez, palabras que su madre nunca llegó a pronunciar en voz alta. Se preguntó si aquel mensaje habría traído consuelo o si, por el contrario, habría abierto una herida que la hija ni siquiera sabía que existía.",
      "Nunca lo supo con certeza, porque el trabajo de Cristina terminaba justo ahí, en el instante en que pulsaba \"enviar\" en la solicitud de transferencia. Aprendió, con este caso, que su oficio no consistía solo en archivar vidas ajenas, como solía bromear, sino en decidir, una y otra vez, dónde terminaba el derecho de los vivos y dónde empezaba el silencio que los muertos, a veces, habían elegido dejar sin terminar.",
    ],
    questions: [
      {
        question: "What was Cristina's job at the technology company?",
        options: ["Designing new social media features.", "Processing families' requests to access, download, or delete the digital accounts of deceased relatives.", "Writing obituaries for a news website.", "Repairing corrupted digital files."],
        correctIndex: 1,
        explanation:
          "Her job was to \"tramitar las solicitudes de familiares que pedían acceder, descargar o eliminar las cuentas digitales de parientes fallecidos.\"",
      },
      {
        question: "What did Cristina find while reviewing Marisol's account?",
        options: ["Evidence of a crime that needed to be reported to police.", "An unsent draft written days before Marisol's death, addressed to her daughter.", "Proof that the account had already been deleted.", "A message revealing Marisol was still alive."],
        correctIndex: 1,
        explanation:
          "She found \"un borrador sin enviar, redactado apenas dos días antes de la muerte de Marisol, dirigido a su hija.\"",
      },
      {
        question: "What made the unsent draft feel different to Cristina from the rest of the account?",
        options: ["It was written in a language Cristina didn't understand.", "Because it was never sent, it seemed to occupy an ambiguous space between belonging to the daughter and remaining a private, unshared thought.", "It was password-protected separately from the rest of the account.", "It contained financial information rather than personal content."],
        correctIndex: 1,
        explanation:
          "The text asks whether the draft \"pertenecía ya a la hija... o seguía siendo, en cierto modo, un pensamiento privado que Marisol nunca había decidido compartir.\"",
      },
      {
        question: "What did Cristina ultimately do with the draft, and how does the story end?",
        options: ["She deleted it against protocol to protect Marisol's privacy.", "She transferred the complete file including the draft, as protocol required, and was left wondering about its effect without ever knowing.", "She sent it herself as a final message to the daughter.", "She resigned rather than make the decision."],
        correctIndex: 1,
        explanation:
          "She \"transfirió el archivo completo, incluido el borrador, tal como establecía el protocolo,\" and \"nunca lo supo con certeza\" what effect it had, since her job ended there.",
      },
    ],
  },
  {
    slug: "cartas-para-despues",
    level: "B2",
    title: "Cartas para después",
    subtitle:
      "A woman with a terminal diagnosis debates whether writing messages an app will deliver after her death is a gift to her family or a way of controlling them from beyond it.",
    paragraphs: [
      "A Susana le diagnosticaron un cáncer avanzado tres meses antes de cumplir cincuenta años, y desde entonces vivía instalada en una especie de paréntesis extraño, donde cada gesto cotidiano parecía cargado de un significado que antes no tenía. Fue su sobrina quien le habló por primera vez de una aplicación que permitía programar mensajes —textos, audios, incluso vídeos— para que se entregaran automáticamente a personas concretas en fechas futuras, mucho después de que el remitente hubiera muerto.",
      "La idea le pareció, al principio, reconfortante: podría escribirle a su hijo Mateo, que entonces tenía catorce años, mensajes para su graduación, su primer trabajo, su boda, momentos importantes que ella sabía que no viviría junto a él. Durante varias semanas se dedicó a redactar borradores, tachando y reescribiendo frases que nunca le parecían suficientemente precisas para lo que quería transmitir.",
      "Sin embargo, cuanto más avanzaba en la tarea, más la asaltaba una duda incómoda: ¿tenía derecho a decidir, desde su propia muerte, qué palabras acompañarían a Mateo en momentos que ella ni siquiera podía imaginar con certeza? Se preguntó si aquellos mensajes serían un consuelo genuino o si, por el contrario, condenarían a su hijo a vivir cada etapa importante de su vida esperando la voz de una madre ausente, incapaz de vivir esos momentos con libertad plena.",
      "Le planteó la duda a su marido, Ernesto, quien le confesó que a él, personalmente, le costaría recibir un mensaje programado de una persona ya fallecida, porque sentía que rompería, cada vez, la paz que hubiera logrado construir hasta entonces. \"Cada carta sería reabrir la herida en la fecha que tú elegiste, no en la que yo estuviera listo\", le dijo, con una honestidad que a Susana le dolió pero que no pudo rebatir del todo.",
      "Durante una temporada dejó el proyecto a un lado, incapaz de decidir si continuar o abandonarlo del todo. Habló también con su terapeuta, quien le sugirió que quizás la pregunta correcta no era si debía escribir los mensajes, sino para quién los estaba escribiendo realmente: si para dar consuelo a Mateo o para calmar su propio miedo a desaparecer sin dejar rastro.",
      "Aquella pregunta la acompañó durante semanas, hasta que llegó a una especie de acuerdo consigo misma: seguiría escribiendo, pero solo mensajes breves y abiertos, sin fechas de entrega demasiado precisas ni instrucciones sobre cómo debía sentirse Mateo al recibirlos. Prefería dejarle una voz disponible, no una voz que se impusiera en momentos que no le correspondía dictar desde la distancia de la muerte.",
      "Grabó, finalmente, cinco mensajes cortos, cada uno programado para entregarse solo si Mateo, cuando se sintiera preparado, decidía activamente solicitarlos a través de la aplicación, en lugar de recibirlos de manera automática en fechas prefijadas. Le pareció la única forma de dejarle algo sin quitarle, al mismo tiempo, el derecho a vivir su propio duelo sin la voz de su madre programada de antemano.",
      "Susana murió siete meses después, y Mateo, ya con dieciséis años, tardó casi dos años más en decidirse a abrir el primero de los mensajes. Cuando por fin lo hizo, no encontró instrucciones ni fechas ni un guion para su vida futura, sino simplemente la voz de su madre diciéndole que confiaba en que, decidiera lo que decidiera hacer con su vida, encontraría su propio camino sin necesitar que nadie, ni siquiera ella, se lo señalara desde ningún lugar.",
    ],
    questions: [
      {
        question: "What did the app that Susana's niece told her about allow people to do?",
        options: ["Store photos in a secure cloud archive.", "Schedule messages to be delivered automatically to specific people at future dates, even after the sender's death.", "Chat live with an AI version of a deceased relative.", "Send anonymous letters to strangers."],
        correctIndex: 1,
        explanation:
          "The app allowed her to \"programar mensajes... para que se entregaran automáticamente a personas concretas en fechas futuras, mucho después de que el remitente hubiera muerto.\"",
      },
      {
        question: "What concern did Susana's husband, Ernesto, raise about the scheduled messages?",
        options: ["That the app was too expensive to justify.", "That receiving a message on a date chosen by Susana, not by the recipient, would reopen a wound at the wrong time.", "That Mateo was too young to understand the messages.", "That the technology was unreliable and messages might get lost."],
        correctIndex: 1,
        explanation:
          "Ernesto tells her \"cada carta sería reabrir la herida en la fecha que tú elegiste, no en la que yo estuviera listo.\"",
      },
      {
        question: "What question did Susana's therapist suggest she should really be asking herself?",
        options: ["Whether Mateo would forgive her for dying.", "Whether she was writing the messages for Mateo's comfort or to calm her own fear of disappearing without a trace.", "Whether the app was secure enough to protect her privacy.", "Whether she should tell Mateo about the diagnosis at all."],
        correctIndex: 1,
        explanation:
          "The therapist suggests the real question was \"para quién los estaba escribiendo realmente: si para dar consuelo a Mateo o para calmar su propio miedo a desaparecer sin dejar rastro.\"",
      },
      {
        question: "What compromise did Susana ultimately reach about the messages?",
        options: ["She abandoned the project entirely.", "She recorded five messages that would only be delivered if Mateo actively requested them when he felt ready, rather than automatically.", "She had Ernesto choose when Mateo would receive each message.", "She recorded a single long message covering every future milestone."],
        correctIndex: 1,
        explanation:
          "She recorded messages \"programado para entregarse solo si Mateo, cuando se sintiera preparado, decidía activamente solicitarlos,\" rather than at fixed automatic dates.",
      },
    ],
  },
  {
    slug: "la-llave-que-no-abria-nada",
    level: "B2",
    title: "El tesoro detrás del enchufe",
    subtitle:
      "A man returns to the apartment where he grew up, now home to strangers, to retrieve something he hid in the walls as a boy.",
    paragraphs: [
      "Álvaro no había vuelto al piso de la calle Lavapiés desde que su familia se mudó, hacía ya casi treinta años, tras la muerte de su padre. Fue durante la mudanza de su propia madre a una residencia, mientras vaciaban cajas olvidadas en el trastero, cuando encontró un dibujo infantil suyo con una nota escrita al dorso, de su puño y letra de niño de nueve años: \"Aquí escondí el tesoro, detrás del enchufe de mi cuarto\".",
      "Se rio al principio, pensando que se trataba de algún juego olvidado sin mayor importancia, pero cuanto más lo pensaba, más le costaba recordar qué había escondido exactamente detrás de aquel enchufe. Algo en la vaguedad del recuerdo, en la imposibilidad de reconstruirlo del todo, despertó en él una curiosidad que no esperaba sentir a los treinta y ocho años por un secreto de infancia.",
      "Consiguió, a través del portero de toda la vida del edificio, que aún trabajaba allí, el contacto de los actuales inquilinos del piso, una pareja joven que, para su sorpresa, aceptó con curiosidad recibirlo una tarde para que pudiera ver \"su antiguo cuarto\". Álvaro subió las escaleras con una sensación extraña, como si estuviera a punto de entrar en un lugar que existía simultáneamente en dos tiempos distintos.",
      "El piso apenas se parecía al que recordaba: habían tirado un tabique, cambiado el suelo, pintado las paredes de colores que él nunca habría elegido. Solo al entrar en lo que había sido su habitación reconoció, con un golpe de emoción inesperado, la disposición de la ventana y el ángulo exacto en que entraba la luz por las tardes, algo que ningún cambio de decoración había logrado borrar del todo.",
      "Con permiso de los inquilinos, y ayudado por un pequeño destornillador que le prestaron, retiró con cuidado el enchufe que, para su alivio, seguía en el mismo lugar de siempre. Detrás, envuelto en un plástico ya amarillento, encontró una caja de cerillas que contenía, no un tesoro en el sentido que su yo adulto había imaginado, sino tres canicas gastadas, un botón dorado y una fotografía pequeña de su padre sonriendo, tomada un verano que Álvaro apenas recordaba.",
      "Se quedó un momento en silencio, sentado en el suelo de aquella habitación ajena, sosteniendo objetos que su padre, muerto hacía treinta años, jamás había sabido que su hijo consideraba tan valiosos como para esconderlos. Pensó que, si su padre hubiera sabido de aquel escondite, probablemente le habría parecido un gesto entrañable y algo ridículo, como casi todo lo que hacían los niños con las cosas que más querían.",
      "La pareja que vivía ahora en el piso, conmovida por la escena, le ofreció quedarse un rato más, aunque Álvaro prefirió no abusar de su amabilidad. Antes de irse, les preguntó si podía hacer una última foto de la habitación, esta vez con su teléfono, no como quien guarda un tesoro sino como quien simplemente quiere conservar la certeza de haber estado ahí una vez más.",
      "De vuelta en la calle, con la cajita de cerillas guardada en el bolsillo del abrigo, Álvaro comprendió que lo que había ido a buscar no era, en realidad, ningún objeto escondido tras un enchufe, sino la confirmación de que ciertos lugares, aunque cambien de dueños y de paredes, siguen guardando, en algún rincón invisible, la forma exacta de quienes fuimos alguna vez.",
    ],
    questions: [
      {
        question: "What led Álvaro to return to his childhood apartment?",
        options: ["He wanted to buy the apartment back from its current owners.", "He found a childhood drawing with a note about a hidden treasure behind an electrical outlet.", "He was asked to appraise the building's value for a sale.", "His mother asked him to retrieve important documents."],
        correctIndex: 1,
        explanation:
          "He found a note reading \"Aquí escondí el tesoro, detrás del enchufe de mi cuarto,\" written in his own childhood handwriting.",
      },
      {
        question: "What did Álvaro recognize as unchanged when he entered his old bedroom?",
        options: ["The exact same furniture was still there.", "The position of the window and the way afternoon light entered the room.", "A mural he had painted as a child.", "The wallpaper his mother had chosen."],
        correctIndex: 1,
        explanation:
          "He recognized \"la disposición de la ventana y el ángulo exacto en que entraba la luz por las tardes,\" something no redecoration had erased.",
      },
      {
        question: "What did Álvaro find behind the outlet?",
        options: ["A significant sum of hidden money.", "Old marbles, a golden button, and a small photo of his father smiling.", "A letter his father had written to him before dying.", "Nothing at all — the hiding spot was empty."],
        correctIndex: 1,
        explanation:
          "He found \"tres canicas gastadas, un botón dorado y una fotografía pequeña de su padre sonriendo.\"",
      },
      {
        question: "What did Álvaro conclude he had really come to find?",
        options: ["Financial compensation for his family's old belongings.", "Not a hidden object, but confirmation that certain places still hold the shape of who we once were.", "Proof that his childhood memories had been false.", "A reason to convince his mother to move back to the neighborhood."],
        correctIndex: 1,
        explanation:
          "He understood that what he'd come for was \"la confirmación de que ciertos lugares... siguen guardando, en algún rincón invisible, la forma exacta de quienes fuimos alguna vez.\"",
      },
    ],
  },
  {
    slug: "las-fotos-que-no-recordaba",
    level: "B2",
    title: "Las fotos que no recordaba",
    subtitle:
      "After an accident damages her memory, a photographer must decide whether to investigate a relationship her past self asked everyone never to mention.",
    paragraphs: [
      "Desde el accidente de coche, ocurrido hacía ya ocho meses, Renata había perdido de manera irregular fragmentos enteros de los tres años anteriores al golpe, un tipo de amnesia que los médicos le habían explicado con palabras técnicas que ella apenas retenía. Lo más extraño, según decía, no era no recordar, sino descubrir, a través de sus propias fotografías, que había vivido experiencias de las que no conservaba ni rastro emocional alguno.",
      "Como fotógrafa profesional, Renata había documentado casi obsesivamente su propia vida durante esos años perdidos, de modo que su cámara —y no su memoria— se convirtió en la única fuente fiable de lo que le había ocurrido. Pasaba horas revisando carpetas enteras de imágenes, buscando reconocerse en rostros, lugares y situaciones que, técnicamente, había vivido en primera persona pero que ahora le resultaban tan ajenos como los de una desconocida.",
      "Entre las fotografías encontró una serie tomada en una playa del norte, fechada apenas seis meses antes del accidente, en la que aparecía sonriendo junto a un hombre al que no lograba identificar. No había ningún rastro de aquel hombre en su teléfono ni en sus redes sociales, como si aquella persona hubiera existido exclusivamente durante el tiempo que las fotos abarcaban y luego hubiera desaparecido sin dejar más huella que unas imágenes.",
      "Le preguntó a su hermana, con la que mantenía una relación cercana, quién era aquel hombre, y la respuesta que recibió la dejó desconcertada: se trataba de alguien con quien Renata había mantenido una relación breve pero intensa, que había terminado mal apenas dos meses antes del accidente. Su hermana, dudando si debía o no dar más detalles, le confesó que Renata, en su momento, le había pedido expresamente que nunca volviera a mencionar aquel nombre delante de ella.",
      "Renata se encontró entonces ante una decisión extraña: ¿debía respetar la voluntad de una versión anterior de sí misma, una persona que técnicamente era ella pero de la que ya no conservaba ningún recuerdo directo, o tenía derecho, como superviviente de aquel dolor olvidado, a investigar por su cuenta lo que había ocurrido? Sentía que ambas opciones implicaban, de algún modo, una forma distinta de traición hacia sí misma.",
      "Durante semanas evitó el tema, aunque las fotografías de aquella playa seguían apareciendo cada vez que revisaba sus archivos, como una pregunta que se negaba a desaparecer. Finalmente decidió no buscar más información sobre el hombre ni sobre lo que había sucedido entre ellos, razonando que si su yo anterior había elegido protegerse de aquel recuerdo con tanta insistencia, lo más respetuoso era confiar en esa decisión, aunque ya no pudiera entenderla del todo.",
      "Sin embargo, no borró las fotografías. Las guardó en una carpeta aparte, a la que tituló simplemente \"Antes\", consciente de que algún día, quizás, encontraría el valor —o la curiosidad— necesario para volver a mirarlas de otra manera. Por ahora, prefería vivir con la incertidumbre de una historia incompleta antes que forzar un recuerdo que su propia mente, por razones que ella misma desconocía, había decidido no conservar.",
      "Un año después del accidente, Renata seguía trabajando como fotógrafa, aunque había cambiado, sin proponérselo del todo, la manera en que documentaba su vida: ya no fotografiaba cada momento con la misma obsesión de antes, sino que empezó a escribir, junto a algunas imágenes, breves notas sobre lo que sentía al tomarlas. Pensaba que, si alguna vez volvía a perder la memoria, prefería dejar atrás no solo imágenes, sino también la certeza de lo que habían significado para ella.",
    ],
    questions: [
      {
        question: "Why did Renata's own photographs become important to her after the accident?",
        options: ["She needed them for a legal case related to the accident.", "Her camera became the only reliable source of what had happened during years she could no longer remember.", "She was planning a retrospective exhibition of her work.", "The photos were the only copies left after a house fire."],
        correctIndex: 1,
        explanation:
          "The text says her camera \"se convirtió en la única fuente fiable de lo que le había ocurrido\" during the years she couldn't remember.",
      },
      {
        question: "What did Renata's sister reveal about the man in the beach photos?",
        options: ["He was a colleague from a photography workshop.", "He was someone Renata had dated intensely, and the relationship had ended badly shortly before the accident.", "He was a stranger who had photobombed her pictures.", "He was Renata's therapist."],
        correctIndex: 1,
        explanation:
          "Her sister explains it was \"alguien con quien Renata había mantenido una relación breve pero intensa, que había terminado mal apenas dos meses antes del accidente.\"",
      },
      {
        question: "What dilemma did Renata face regarding investigating the relationship further?",
        options: ["Whether to confront the man legally for emotional damages.", "Whether to respect her past self's wish never to discuss him again, or to investigate on her own behalf as someone with no memory of the pain.", "Whether to delete all evidence of the relationship immediately.", "Whether to publish the photos publicly for closure."],
        correctIndex: 1,
        explanation:
          "She wonders whether to \"respetar la voluntad de una versión anterior de sí misma\" or to investigate as \"superviviente de aquel dolor olvidado.\"",
      },
      {
        question: "How did Renata change her approach to photography by a year after the accident?",
        options: ["She stopped taking photographs entirely.", "She began writing brief notes alongside some images about what she felt taking them, wanting to preserve meaning, not just images.", "She switched to only photographing landscapes, never people.", "She hired an assistant to organize her memories for her."],
        correctIndex: 1,
        explanation:
          "She \"empezó a escribir, junto a algunas imágenes, breves notas sobre lo que sentía al tomarlas,\" preferring to preserve meaning in case she lost her memory again.",
      },
    ],
  },
  {
    slug: "grabaciones-para-marina",
    level: "B2",
    title: "Grabaciones para Marina",
    subtitle:
      "A woman facing early-onset memory loss records voice notes to the self she knows she is about to lose.",
    paragraphs: [
      "A Marina le diagnosticaron alzhéimer precoz a los cincuenta y dos años, mucho antes de lo que ella misma, o cualquiera de sus médicos, habría imaginado posible. Tras el diagnóstico inicial, mientras aún conservaba plena claridad mental, decidió empezar a grabar notas de voz dirigidas a sí misma, con la intención de que su yo futuro, cuando la enfermedad avanzara, pudiera escucharlas y reconocer, aunque fuera brevemente, quién había sido antes de perder ciertos recuerdos.",
      "La primera grabación la hizo sentada en la cocina de su casa, con una taza de café ya frío entre las manos, explicándole a la Marina del futuro cosas tan básicas como su propio nombre completo, el nombre de su marido, Joaquín, y el hecho de que tenía dos hijos, Pablo y Lucía, a quienes describía con todo el detalle cariñoso que podía reunir, por si algún día esos rostros dejaban de resultarle familiares.",
      "Con el paso de los meses, las grabaciones se volvieron menos prácticas y más íntimas: le contaba a su yo futuro historias de su infancia, momentos de su matrimonio de los que se sentía especialmente orgullosa, e incluso confesiones que nunca había compartido con nadie, como si grabar aquellos audios fuera, de algún modo extraño, la última oportunidad de conocerse verdaderamente a sí misma antes de que la enfermedad reescribiera quién era.",
      "Joaquín, al principio, se mostró reacio a la idea, temiendo que aquel proyecto no hiciera sino recordarle constantemente a Marina lo que estaba a punto de perder. Ella le explicó que, al contrario, grabar aquellas notas le daba una sensación de continuidad que la propia enfermedad amenazaba con arrebatarle: si no podía controlar lo que su memoria retendría, al menos podía decidir qué palabras la esperarían al otro lado del olvido.",
      "Dieciocho meses después del diagnóstico, cuando los primeros síntomas notables empezaron a manifestarse, Joaquín le puso, siguiendo las instrucciones que ella misma había dejado, la primera de aquellas grabaciones. Marina escuchó su propia voz explicándole quién era con una mezcla de extrañeza y alivio, como quien recibe una carta de una amiga muy querida a la que hace mucho tiempo que no ve.",
      "No todas las escuchas resultaron reconfortantes: hubo tardes en que Marina, confundida, no lograba entender por qué una desconocida le hablaba con tanta familiaridad desde un teléfono, y Joaquín tenía que intervenir con paciencia para explicarle, una vez más, que aquella voz era la suya propia, grabada en un tiempo que ya no podía recordar con claridad.",
      "Aun así, con el paso de los meses, aquellas grabaciones se convirtieron en un ritual reconfortante dentro de la rutina diaria de la familia, un puente frágil pero persistente entre la Marina que había sido y la que, poco a poco, se iba convirtiendo en otra persona. Pablo y Lucía, sus hijos, empezaron también a grabar sus propios mensajes, añadiendo capas nuevas a aquel archivo de voces que ya no pertenecía solo a Marina, sino a toda la familia que la rodeaba.",
      "Dos años después del diagnóstico, Marina ya no reconocía su propia voz en las grabaciones más antiguas, aunque seguía escuchándolas cada noche con la misma expresión de calma curiosidad, como quien escucha una historia bonita contada por alguien a quien, sin saber muy bien por qué, siente que quiere de verdad. Joaquín, al verla así, pensaba que quizás aquel proyecto no había logrado salvar los recuerdos de Marina, pero sí había logrado algo distinto: asegurarse de que, incluso perdida la memoria, ella nunca dejara de sentirse, cada noche, acompañada por alguien que la quería.",
    ],
    questions: [
      {
        question: "Why did Marina begin recording voice notes to herself after her diagnosis?",
        options: ["To leave instructions for her husband about household finances.", "So her future self could listen and briefly recognize who she had been before losing certain memories.", "Because her doctor required it as part of a clinical trial.", "To create content for a public awareness campaign about Alzheimer's."],
        correctIndex: 1,
        explanation:
          "She wanted her future self to \"pudiera escucharlas y reconocer, aunque fuera brevemente, quién había sido antes de perder ciertos recuerdos.\"",
      },
      {
        question: "Why was Joaquín initially reluctant about the recording project?",
        options: ["He thought it was a waste of time and money.", "He feared it would constantly remind Marina of what she was about to lose.", "He didn't believe technology could help with memory loss.", "He wanted Marina to focus on medical treatment instead."],
        correctIndex: 1,
        explanation:
          "He feared \"aquel proyecto no hiciera sino recordarle constantemente a Marina lo que estaba a punto de perder.\"",
      },
      {
        question: "What sometimes happened when Marina listened to the recordings as her illness progressed?",
        options: ["She always immediately recognized her own voice with joy.", "Sometimes, confused, she couldn't understand why a stranger was speaking to her so familiarly, and Joaquín had to explain.", "The recordings caused her physical pain.", "She stopped listening to them altogether after a year."],
        correctIndex: 1,
        explanation:
          "Some afternoons \"Marina, confundida, no lograba entender por qué una desconocida le hablaba con tanta familiaridad,\" and Joaquín had to explain it was her own voice.",
      },
      {
        question: "What did the recording project ultimately achieve, according to the ending?",
        options: ["It fully restored Marina's lost memories.", "It failed completely and the family abandoned it.", "Even after she no longer recognized her own voice, it ensured she still felt accompanied by someone who loved her each night.", "It became a commercial product the family sold to other families."],
        correctIndex: 2,
        explanation:
          "Joaquín reflects that the project \"había logrado... asegurarse de que, incluso perdida la memoria, ella nunca dejara de sentirse, cada noche, acompañada por alguien que la quería.\"",
      },
    ],
  },
  {
    slug: "el-chico-del-otro-lado-de-la-pantalla",
    level: "B2",
    title: "El chico del otro lado de la pantalla",
    subtitle:
      "A teenager discovers that the online friend who understood him best was never who he claimed to be.",
    paragraphs: [
      "Nico tenía quince años y, desde que su familia se había mudado a una ciudad nueva a mitad de curso, apenas había logrado hacer amigos en el instituto. Fue en un foro dedicado a un videojuego donde conoció a Dani, un chico que decía tener su misma edad y que vivía, según contaba, en un pueblo pequeño a varias horas de distancia. Con el paso de las semanas, las conversaciones con Dani se convirtieron en la parte del día que Nico esperaba con más ganas.",
      "Hablaban de todo: de las dificultades para encajar en el instituto, de series que ambos veían, de los problemas familiares que Nico no se atrevía a mencionar ni siquiera a sus padres. Dani parecía entenderlo de una manera que nadie a su alrededor lograba entenderlo, con una empatía y una madurez que a Nico, en ocasiones, le sorprendían para alguien de apenas quince años.",
      "Un día, buscando por curiosidad una imagen que Dani le había enviado meses atrás, Nico descubrió, gracias a una búsqueda inversa que había aprendido a hacer en clase de tecnología, que aquella fotografía pertenecía en realidad a un adolescente de otro país, cuya cuenta pública de redes sociales no tenía nada que ver con el perfil que Dani usaba en el foro. El descubrimiento lo dejó paralizado durante varios minutos frente a la pantalla, sin saber qué hacer con la información.",
      "Durante los días siguientes, Nico investigó un poco más, comparando horarios de conexión, expresiones repetidas y pequeñas inconsistencias en las historias que Dani le había contado a lo largo de los meses. Cuanto más buscaba, más crecía la sospecha de que Dani no solo mentía sobre su fotografía, sino probablemente también sobre su edad, y quizás sobre muchas otras cosas que Nico había dado por ciertas sin cuestionarlas jamás.",
      "Se enfrentó a él directamente, con manos temblorosas mientras escribía el mensaje, exigiéndole una explicación. Dani tardó casi un día entero en responder, y cuando lo hizo, confesó que en realidad tenía treinta y cuatro años, que llevaba tiempo hablando con varios adolescentes bajo la identidad falsa de Dani, y que, aunque insistía en que sus intenciones nunca habían sido dañinas, entendía que Nico quisiera cortar todo contacto de inmediato.",
      "Nico bloqueó la cuenta sin responder nada más, pero durante semanas no logró sacudirse una sensación extraña de duelo, como si hubiera perdido a alguien real a pesar de saber que esa persona jamás había existido tal como él la conocía. Le costaba explicar, incluso a sí mismo, por qué extrañaba conversaciones que ahora sabía que habían sido, en el mejor de los casos, una mentira sostenida durante meses.",
      "Finalmente, reunió el valor para contárselo a su madre, temiendo que lo regañara por haber hablado tanto tiempo con un desconocido sin decir nada. En lugar de eso, ella lo escuchó con atención, sin juzgarlo, y le confesó que ella también, de adolescente, había sentido esa misma necesidad desesperada de encontrar a alguien que la entendiera, aunque en su época no existieran los foros ni internet para buscarlo tan lejos de casa.",
      "Con el tiempo, Nico empezó a hacer amigos de verdad en su nuevo instituto, aunque durante mucho tiempo llevó consigo una cautela nueva al hablar con desconocidos en línea. Pensaba, a veces, que lo más triste de toda la experiencia no había sido descubrir la mentira, sino comprender lo fácil que le había resultado, en su soledad, no querer hacer las preguntas que habrían revelado la verdad mucho antes.",
    ],
    questions: [
      {
        question: "How did Nico discover that Dani's photo was fake?",
        options: ["Dani confessed it to him first without being asked.", "A reverse image search showed the photo belonged to a teenager from another country with an unrelated social media profile.", "A classmate recognized Dani in person.", "The forum administrators banned Dani's account publicly."],
        correctIndex: 1,
        explanation:
          "Using \"una búsqueda inversa,\" Nico found the photo \"pertenecía en realidad a un adolescente de otro país, cuya cuenta pública de redes sociales no tenía nada que ver con el perfil que Dani usaba.\"",
      },
      {
        question: "What did Dani confess when Nico confronted him?",
        options: ["That he was actually Nico's classmate playing a prank.", "That he was thirty-four years old and had been talking to several teenagers under the false identity of Dani.", "That the entire forum was run by a company for advertising purposes.", "That he had never actually spoken to Nico and it was a different person now."],
        correctIndex: 1,
        explanation:
          "Dani admitted \"que en realidad tenía treinta y cuatro años, que llevaba tiempo hablando con varios adolescentes bajo la identidad falsa de Dani.\"",
      },
      {
        question: "How did Nico feel in the weeks after discovering the truth?",
        options: ["Relieved and completely unaffected, since he'd expected it all along.", "A strange sense of grief, as if he had lost someone real despite knowing that person never existed as he knew them.", "Angry only at himself, with no sadness at all.", "Excited to find a new online friend immediately."],
        correctIndex: 1,
        explanation:
          "He felt \"una sensación extraña de duelo, como si hubiera perdido a alguien real a pesar de saber que esa persona jamás había existido tal como él la conocía.\"",
      },
      {
        question: "What did Nico's mother reveal when he finally told her about Dani?",
        options: ["That she had already suspected something was wrong and had been monitoring him.", "That she, too, as a teenager, had felt that same desperate need to find someone who understood her.", "That she would report the incident to the police immediately.", "That she forbade him from using the internet again."],
        correctIndex: 1,
        explanation:
          "She confessed \"que ella también, de adolescente, había sentido esa misma necesidad desesperada de encontrar a alguien que la entendiera.\"",
      },
    ],
  },
  {
    slug: "el-verano-del-silbato",
    level: "B2",
    title: "El verano del silbato",
    subtitle:
      "A teenage lifeguard's first summer job ends with a moment she couldn't control, and a new understanding of what it means to be responsible for someone else's life.",
    paragraphs: [
      "Valeria tenía diecisiete años cuando consiguió su primer trabajo como socorrista en la piscina municipal del barrio, un puesto que había deseado desde que se sacó el título el invierno anterior. Le entusiasmaba la idea de pasar el verano al aire libre, ganando su propio dinero, aunque nunca había pensado del todo en serio en lo que significaba, en la práctica, ser responsable de la seguridad de decenas de personas cada día.",
      "Las primeras semanas transcurrieron sin sobresaltos: algún roce entre niños, algún adulto que se saltaba las normas del trampolín, nada que Valeria no pudiera resolver con un toque de silbato y una advertencia firme. Empezó a sentirse segura en su papel, incluso orgullosa de la autoridad tranquila con la que había aprendido a dirigirse a los bañistas desde su silla elevada junto a la piscina.",
      "Todo cambió una tarde de agosto especialmente concurrida, cuando un niño de unos ocho años, que Valeria no había visto entrar solo a la zona honda, dejó de moverse en el agua durante unos segundos que a ella le parecieron eternos. Se lanzó de inmediato, siguiendo el protocolo que había practicado decenas de veces en los entrenamientos, y logró sacarlo del agua justo antes de que la situación se volviera irreversible.",
      "El niño, tras toser y llorar asustado en brazos de su madre, se recuperó por completo en cuestión de minutos, sin secuela alguna más allá del susto. Valeria, sin embargo, se pasó el resto del turno temblando, incapaz de dejar de repetir mentalmente los segundos que había tardado en darse cuenta de que algo iba mal, preguntándose qué habría pasado si hubiera reaccionado tan solo unos instantes más tarde.",
      "Su supervisor, un hombre con más de veinte años de experiencia en el puesto, le explicó esa misma noche que ningún socorrista, por muy atento que fuera, podía vigilar cada segundo a cada bañista, y que lo importante no era la imposible perfección, sino la rapidez de reacción cuando algo efectivamente ocurría. Valeria escuchó el consejo, pero durante días no logró sacudirse la sensación de que había estado a punto de fallar en lo único que de verdad importaba de su trabajo.",
      "Habló con su madre esa noche, incapaz de contener las lágrimas mientras le contaba lo ocurrido, y su madre le dijo algo que se le quedó grabado durante mucho tiempo: que convertirse en adulta no significaba dejar de tener miedo, sino aprender a actuar correctamente a pesar de sentirlo, algo que Valeria, sin saberlo, ya había demostrado ser capaz de hacer aquella misma tarde.",
      "Durante el resto del verano, Valeria vigiló la piscina con una atención distinta, menos despreocupada que al principio de la temporada pero también más consciente de la responsabilidad real que implicaba aquel trabajo que, hasta entonces, había tratado casi como un juego de niños grandes. Dejó de ver el silbato colgado de su cuello como un simple accesorio del uniforme y empezó a sentirlo, cada mañana, como un recordatorio silencioso de lo que estaba en juego.",
      "Cuando terminó el verano y llegó el momento de devolver el uniforme, Valeria pensó que aquel trabajo, que había empezado buscando solo un poco de dinero e independencia, le había enseñado algo que ningún curso de socorrismo había logrado transmitirle del todo: que ser responsable de la vida de otra persona, aunque fuera durante apenas unos segundos, cambiaba para siempre la manera en que uno se entendía a sí mismo.",
    ],
    questions: [
      {
        question: "What happened on the especially crowded August afternoon?",
        options: ["Valeria left her post early without permission.", "An eight-year-old boy stopped moving in the water for several terrifying seconds before Valeria pulled him out.", "A storm forced the pool to close suddenly.", "Valeria's whistle broke during an emergency."],
        correctIndex: 1,
        explanation:
          "A boy \"dejó de moverse en el agua durante unos segundos que a ella le parecieron eternos,\" and Valeria dove in to rescue him.",
      },
      {
        question: "What did Valeria's supervisor tell her that night?",
        options: ["That she should be fired for not noticing sooner.", "That no lifeguard can watch every swimmer every second, and what matters is the speed of reaction when something happens.", "That the pool would install more cameras because of the incident.", "That she should switch to a different, less demanding job."],
        correctIndex: 1,
        explanation:
          "He explains that \"ningún socorrista, por muy atento que fuera, podía vigilar cada segundo a cada bañista, y que lo importante no era la imposible perfección, sino la rapidez de reacción.\"",
      },
      {
        question: "What did Valeria's mother tell her about becoming an adult?",
        options: ["That adulthood means never feeling fear again.", "That becoming an adult doesn't mean the fear disappears, but learning to act correctly despite feeling it.", "That she should quit the job immediately for her own safety.", "That fear was a sign she wasn't ready for responsibility."],
        correctIndex: 1,
        explanation:
          "Her mother tells her \"que convertirse en adulta no significaba dejar de tener miedo, sino aprender a actuar correctamente a pesar de sentirlo.\"",
      },
      {
        question: "How did Valeria's relationship to her whistle change by the end of summer?",
        options: ["She stopped wearing it altogether, finding it unnecessary.", "It went from being a simple uniform accessory to a silent reminder of what was at stake.", "She had it replaced with a more modern safety device.", "She gave it away to a younger trainee as a gift."],
        correctIndex: 1,
        explanation:
          "She \"dejó de ver el silbato colgado de su cuello como un simple accesorio del uniforme y empezó a sentirlo... como un recordatorio silencioso de lo que estaba en juego.\"",
      },
    ],
  },
  {
    slug: "cien-palabras-nuevas",
    level: "B2",
    title: "Cien palabras nuevas",
    subtitle:
      "A boy who has just immigrated builds his first real friendship in a new country through a language-learning app, one exchanged word at a time.",
    paragraphs: [
      "Bayo tenía catorce años cuando su familia emigró desde Lagos hasta una ciudad mediana del sur de España, y durante las primeras semanas de instituto apenas logró comunicarse con nadie más allá de gestos torpes y frases sueltas que había memorizado en el avión. El español que había estudiado brevemente antes del viaje resultó insuficiente frente a la rapidez con la que hablaban sus nuevos compañeros, y Bayo pasaba los recreos solo, observando desde lejos conversaciones que apenas lograba seguir.",
      "Su profesora de acogida, notando su aislamiento, le recomendó una aplicación de intercambio de idiomas que conectaba a estudiantes de distintos países para practicar conversación mediante mensajes de texto y notas de voz. Bayo, escéptico al principio, terminó descargándola una noche de especial soledad, más por aburrimiento que por verdadera esperanza de que sirviera de algo.",
      "Así conoció a Marisela, una chica mexicana de su misma edad que estaba aprendiendo inglés y que aceptó, con la paciencia propia de quien también atraviesa el mismo proceso de aprender un idioma desde cero, intercambiar mensajes diarios en los que cada uno corregía los errores del otro con una amabilidad que Bayo no encontraba fácilmente entre sus compañeros de instituto.",
      "Las primeras conversaciones fueron torpes y limitadas, apenas presentaciones básicas y preguntas sobre comida o música, pero con el paso de las semanas ambos empezaron a compartir cosas más profundas: Bayo le contó lo difícil que resultaba sentirse siempre \"el nuevo\", el que preguntaba dos veces cada indicación, el que se equivocaba de verbo en cada frase; Marisela, por su parte, le habló de la presión de sus padres para que aprendiera un inglés perfecto que le abriera puertas que ella misma no tenía muy claras.",
      "Bayo empezó a anotar, en un cuaderno que llevaba siempre consigo, cada palabra nueva que aprendía gracias a aquellas conversaciones, no solo las que su profesora enseñaba en clase sino también expresiones coloquiales que Marisela le explicaba con ejemplos de su vida diaria en México. Sin darse cuenta, aquel cuaderno se convirtió en una especie de diario paralelo de su proceso de adaptación, palabra a palabra, conversación a conversación.",
      "Cuando llegó a la palabra número cien, decidió, medio en broma, contárselo a Marisela, quien le respondió con un mensaje de voz tan entusiasta que Bayo lo escuchó varias veces solo para sentir, de nuevo, esa alegría compartida por un logro que a nadie más en su vida diaria le habría parecido tan importante. Fue en ese momento cuando comprendió que Marisela, a quien nunca había visto en persona, se había convertido en la persona que mejor entendía lo que estaba viviendo.",
      "Un día, un compañero de clase, al verlo grabando mensajes de voz durante el recreo, le preguntó con curiosidad genuina con quién hablaba tanto, y Bayo, sorprendido de que alguien le preguntara algo así por primera vez, terminó explicándole toda la historia. El compañero, lejos de burlarse, le pidió que le enseñara la aplicación, y esa conversación se convirtió, sin que ninguno de los dos lo planeara, en el inicio de la primera amistad real que Bayo hacía en su nuevo instituto.",
      "Meses después, cuando ya podía seguir casi cualquier conversación en clase sin esfuerzo, Bayo siguió escribiéndole a Marisela cada semana, aunque ya no necesitara practicar español con la misma urgencia de antes. Había comprendido que aquella amistad, nacida de la necesidad de aprender cien palabras nuevas, se había convertido en algo que ya no dependía del idioma que ambos hablaran, sino de la sencilla costumbre de contarse, cada semana, cómo les iba realmente la vida.",
    ],
    questions: [
      {
        question: "Why did Bayo struggle during his first weeks at the new school?",
        options: ["He refused to attend classes regularly.", "His Spanish was insufficient for the speed at which his classmates spoke, leaving him isolated during breaks.", "The school had no Spanish classes available for him.", "He was bullied by a specific group of students."],
        correctIndex: 1,
        explanation:
          "His Spanish \"resultó insuficiente frente a la rapidez con la que hablaban sus nuevos compañeros,\" and \"Bayo pasaba los recreos solo.\"",
      },
      {
        question: "What did Bayo and Marisela share as their conversations deepened?",
        options: ["Only grammar corrections and vocabulary lists.", "Bayo shared the difficulty of always feeling like \"the new kid,\" and Marisela shared the pressure to learn perfect English for her parents.", "Plans to meet in person during summer vacation.", "Complaints about their respective teachers."],
        correctIndex: 1,
        explanation:
          "Bayo told her about feeling like \"'el nuevo'... el que se equivocaba de verbo en cada frase,\" while Marisela spoke of \"la presión de sus padres para que aprendiera un inglés perfecto.\"",
      },
      {
        question: "What happened after Bayo's classmate asked who he was talking to?",
        options: ["The classmate mocked him and told others.", "The classmate asked to be shown the app, marking the start of Bayo's first real friendship at his new school.", "The classmate reported him to a teacher for being on his phone.", "Nothing changed; the classmate lost interest immediately."],
        correctIndex: 1,
        explanation:
          "The classmate \"le pidió que le enseñara la aplicación, y esa conversación se convirtió... en el inicio de la primera amistad real que Bayo hacía en su nuevo instituto.\"",
      },
      {
        question: "What had Bayo's friendship with Marisela become by the end of the story?",
        options: ["It ended once Bayo no longer needed to practice Spanish.", "Something no longer dependent on language practice, but on the simple habit of telling each other how life was really going.", "A romantic relationship that led them to plan a trip together.", "A business partnership to create their own language app."],
        correctIndex: 1,
        explanation:
          "The friendship \"se había convertido en algo que ya no dependía del idioma que ambos hablaran, sino de la sencilla costumbre de contarse, cada semana, cómo les iba realmente la vida.\"",
      },
    ],
  },
  {
    slug: "vidas-extra",
    level: "B2",
    title: "Vidas extra",
    subtitle:
      "Two teenagers who barely spoke at school become close through an online game, and one of them is using it to escape something the other doesn't understand until it's almost too late.",
    paragraphs: [
      "Teo y Curro se conocían del instituto desde hacía años, aunque nunca habían sido más que conocidos lejanos, de esos que se saludan por el pasillo sin intercambiar apenas una palabra. Todo cambió el verano en que ambos, por casualidad, empezaron a jugar al mismo videojuego en línea, un juego de estrategia por equipos que exigía coordinación constante entre jugadores a través de auriculares con micrófono.",
      "Al principio jugaban con desconocidos, hasta que una noche coincidieron en la misma partida y, para su sorpresa mutua, formaron un equipo tan eficaz que decidieron seguir jugando juntos las noches siguientes. Fuera de la pantalla apenas se conocían, pero dentro del juego desarrollaron una complicidad que ninguno de los dos había sentido con nadie del instituto, quizás precisamente porque la distancia de las pantallas les permitía hablar sin la incomodidad habitual de las conversaciones cara a cara.",
      "Con el paso de las semanas, Teo notó que Curro se conectaba cada vez más tarde y jugaba durante más horas seguidas, incluso en noches de entre semana en las que ambos tenían clase al día siguiente. Cuando se lo comentó, Curro le restó importancia, diciendo que simplemente no tenía sueño y que prefería jugar antes que quedarse mirando el techo sin poder dormir.",
      "Una noche, sin embargo, Curro se sinceró un poco más de lo habitual: le contó que sus padres llevaban meses discutiendo constantemente en casa, que probablemente se separarían pronto, y que las horas que pasaba jugando eran, en realidad, las únicas horas del día en que lograba no pensar en ello. Teo, sin saber muy bien qué responder, se limitó a escuchar, algo que a Curro, según le confesó después, le había ayudado más que cualquier consejo bienintencionado.",
      "A partir de esa conversación, Teo empezó a prestar más atención a los cambios en el ánimo de Curro, tanto dentro del juego como en las escasas ocasiones en que coincidían en persona en el instituto. Notó que Curro llegaba tarde a clase con más frecuencia, que había perdido peso, y que sus respuestas en el juego, antes rápidas y precisas, ahora llegaban con un retraso que delataba un cansancio que iba mucho más allá de la simple falta de sueño.",
      "Preocupado, Teo decidió hablar con el tutor del instituto, aunque temía que Curro se sintiera traicionado al enterarse. Le explicó la situación con cuidado, sin exagerar pero sin restarle importancia tampoco, y el tutor, tras escucharlo, le agradeció que hubiera tenido el valor de contarlo, asegurándole que hablaría con Curro y con su familia de manera discreta.",
      "Curro, en efecto, se enteró de la conversación, y durante unos días evitó a Teo tanto en clase como en el juego, sintiéndose expuesto de una manera que no esperaba. Finalmente, una noche volvió a conectarse, y en lugar de empezar una partida directamente, le escribió a Teo un mensaje breve: «Gracias por preocuparte, aunque me costó admitirlo».",
      "Con el tiempo, y con la ayuda de un psicólogo escolar al que finalmente accedió a ver, Curro empezó a atravesar mejor la separación de sus padres, y aunque siguió jugando con Teo casi todas las noches, las partidas dejaron de ser una manera de escapar de algo para convertirse simplemente en lo que siempre deberían haber sido: un rato de diversión compartida entre dos amigos que, sin proponérselo, se habían encontrado el uno al otro en el momento exacto en que más lo necesitaban.",
    ],
    questions: [
      {
        question: "How did Teo and Curro's friendship begin?",
        options: ["They were assigned as lab partners in chemistry class.", "They coincidentally ended up on the same team in an online video game and formed an effective duo.", "Curro's parents asked Teo to check in on their son.", "They met at a summer sports camp."],
        correctIndex: 1,
        explanation:
          "They \"coincidieron en la misma partida y... formaron un equipo tan eficaz que decidieron seguir jugando juntos las noches siguientes.\"",
      },
      {
        question: "What did Curro confess to Teo one night about why he was playing so much?",
        options: ["That he was trying to become a professional gamer.", "That his parents were constantly arguing and likely to separate, and gaming was the only time he didn't think about it.", "That he had failed several classes and was avoiding his homework.", "That he was being bullied by other players online."],
        correctIndex: 1,
        explanation:
          "Curro explains \"que sus padres llevaban meses discutiendo constantemente en casa, que probablemente se separarían pronto, y que las horas que pasaba jugando eran... las únicas horas del día en que lograba no pensar en ello.\"",
      },
      {
        question: "What did Teo do when he grew worried about Curro's declining state?",
        options: ["He ignored it, not wanting to get involved.", "He confronted Curro angrily during a game.", "He spoke carefully with his form tutor at school about the situation.", "He told Curro's parents directly without telling Curro first."],
        correctIndex: 2,
        explanation:
          "Teo \"decidió hablar con el tutor del instituto,\" explaining the situation \"con cuidado, sin exagerar pero sin restarle importancia tampoco.\"",
      },
      {
        question: "How did Curro initially react upon learning Teo had spoken to the tutor?",
        options: ["He was immediately grateful and thanked Teo in person.", "He avoided Teo for a few days, feeling exposed, before eventually thanking him.", "He reported Teo to the school for interfering.", "He stopped playing video games altogether in anger."],
        correctIndex: 1,
        explanation:
          "Curro \"evitó a Teo tanto en clase como en el juego, sintiéndose expuesto,\" before finally messaging him: \"gracias por preocuparte, aunque me costó admitirlo.\"",
      },
    ],
  },
  {
    slug: "el-examen-que-no-hice",
    level: "B2",
    title: "El examen filtrado",
    subtitle:
      "When a student discovers her closest friend cheated to win a scholarship she also applied for, she has to decide what fairness is really worth to her.",
    paragraphs: [
      "Águeda y Noelia habían sido mejores amigas desde primaria, y en su último año de instituto ambas compitieron, junto con una veintena de compañeros más, por una beca que cubriría buena parte de sus estudios universitarios. La beca se otorgaba en función de las notas del expediente y de un examen final especialmente exigente que ambas habían estudiado durante meses, muchas tardes juntas en la biblioteca del barrio.",
      "Cuando se publicaron los resultados, Noelia obtuvo la puntuación más alta de todo el instituto, un resultado que sorprendió a varios profesores, incluidos los que la conocían bien y sabían que, aunque era buena estudiante, nunca había destacado especialmente en la asignatura más difícil del examen. Águeda, que había quedado en segundo lugar por apenas unas décimas, se alegró sinceramente por su amiga, aunque no pudo evitar sentir una punzada de decepción que se esforzó por ocultar.",
      "Unas semanas después, revisando unos apuntes que Noelia le había prestado, Águeda encontró, guardada entre las páginas de un cuaderno, una copia impresa de varias preguntas que coincidían, casi palabra por palabra, con las que habían aparecido en el examen final. Reconoció de inmediato, en el encabezado, el nombre de un profesor que impartía esa asignatura en otro instituto de la ciudad, un antiguo compañero de universidad del padre de Noelia.",
      "Águeda pasó varios días sin saber qué hacer con aquel hallazgo, revisándolo una y otra vez como si esperara que las preguntas cambiaran de sentido si las miraba con suficiente atención. Sabía que denunciarlo significaría, casi con toda seguridad, el fin de la amistad de toda una vida, y también sabía que Noelia, si perdía la beca, probablemente no podría permitirse estudiar la carrera con la que llevaba años soñando.",
      "Decidió, primero, hablar directamente con Noelia, dándole la oportunidad de explicarse antes de tomar cualquier otra decisión. Noelia, al verse descubierta, se derrumbó casi de inmediato, confesando entre lágrimas que su padre había conseguido las preguntas sin que ella se lo pidiera explícitamente, pero que ella había aceptado estudiarlas de todos modos, sabiendo perfectamente que no era justo, porque tenía demasiado miedo de decepcionar a su familia si no obtenía la beca.",
      "Águeda le preguntó, con una calma que le costó mantener, qué esperaba que hiciera ella ahora que lo sabía. Noelia le suplicó que no dijera nada, prometiéndole que jamás volvería a hacer algo parecido, y recordándole todos los años de amistad que, según ella, deberían pesar más que un examen. Águeda, sin embargo, no dejaba de pensar en los demás compañeros que también habían competido limpiamente por la beca, sin ninguna ventaja injusta.",
      "Tras una semana de dudas constantes, Águeda decidió hablar con la dirección del instituto, no para acusar directamente a Noelia por su nombre, sino para plantear, de manera general, sus sospechas sobre una posible filtración de preguntas del examen. Sabía que, tarde o temprano, la investigación llegaría de todos modos hasta Noelia, pero prefirió no ser ella quien pronunciara la acusación en voz alta.",
      "La investigación confirmó la filtración, y a Noelia le retiraron la beca, que finalmente recayó en Águeda como segunda clasificada. La amistad entre ambas nunca se recuperó del todo: seguían saludándose por los pasillos, con una cortesía distante que sustituía a la complicidad de antes, y Águeda, aunque nunca dudó de haber hecho lo correcto, tampoco pudo evitar sentir, durante mucho tiempo, que había ganado la beca con un sabor que no era exactamente el que había imaginado.",
    ],
    questions: [
      {
        question: "What did Águeda discover hidden in the notebook Noelia had lent her?",
        options: ["A love letter revealing Noelia's secret relationship.", "A printed copy of questions matching, almost word for word, those on the final exam.", "Evidence that Noelia had been skipping school.", "A diary describing Noelia's plans to move abroad."],
        correctIndex: 1,
        explanation:
          "She found \"una copia impresa de varias preguntas que coincidían, casi palabra por palabra, con las que habían aparecido en el examen final.\"",
      },
      {
        question: "What did Noelia confess when confronted by Águeda?",
        options: ["That she had stolen the questions from a teacher's desk herself.", "That her father had obtained the questions, and she agreed to study them despite knowing it was unfair, out of fear of disappointing her family.", "That she had never actually seen the leaked questions before the exam.", "That another classmate had forced her to cheat."],
        correctIndex: 1,
        explanation:
          "Noelia confessed \"que su padre había conseguido las preguntas... pero que ella había aceptado estudiarlas de todos modos... porque tenía demasiado miedo de decepcionar a su familia.\"",
      },
      {
        question: "How did Águeda ultimately report her suspicions?",
        options: ["She posted about it publicly on social media.", "She went to the school administration and raised general suspicions about a leak, without naming Noelia directly.", "She refused to say anything and let the matter drop entirely.", "She anonymously mailed the evidence to a newspaper."],
        correctIndex: 1,
        explanation:
          "She spoke to the school \"no para acusar directamente a Noelia por su nombre, sino para plantear, de manera general, sus sospechas sobre una posible filtración.\"",
      },
      {
        question: "What was the ultimate cost of Águeda's decision, according to the ending?",
        options: ["She lost the scholarship entirely as punishment for reporting it.", "She won the scholarship, but the friendship never fully recovered, leaving a bittersweet feeling rather than pure satisfaction.", "Both girls were expelled from school.", "Noelia's father was arrested and the school was shut down."],
        correctIndex: 1,
        explanation:
          "Águeda received the scholarship, but \"la amistad entre ambas nunca se recuperó del todo,\" and she felt she had won it \"con un sabor que no era exactamente el que había imaginado.\"",
      },
    ],
  },
  {
    slug: "the-court-interpreter",
    level: "B2",
    title: "La intérprete",
    subtitle:
      "A court interpreter realizes the defendant she's translating for is saying something different from what his lawyer wants the judge to hear.",
    paragraphs: [
      "Olga llevaba doce años trabajando como intérprete judicial de ruso en los juzgados de Málaga. Su trabajo consistía en traducir, palabra por palabra y con total neutralidad, lo que decían los acusados y testigos que no hablaban español. Siempre había pensado que era un oficio invisible: si lo hacía bien, nadie se acordaba de ella al terminar el juicio.",
      "Aquel martes le asignaron un caso aparentemente sencillo. Un joven ucraniano de veinte años, Andriy, estaba acusado de haber participado en un robo en un almacén del puerto. Su abogado de oficio, un hombre con prisa que había visto el expediente esa misma mañana, le había recomendado declararse culpable a cambio de una pena reducida.",
      "Durante la declaración, sin embargo, Andriy dijo algo que Olga no esperaba. En un ruso rápido y nervioso, explicó que él no había robado nada, que aquella noche solo había llevado a unos conocidos en su coche porque le habían prometido cincuenta euros, y que no sabía lo que iban a hacer. Añadió que había aceptado declararse culpable porque el abogado le había dicho que era \"lo más rápido\", y que tenía miedo de que lo deportaran.",
      "Olga tradujo cada palabra con exactitud, como exigía su código profesional. Pero notó que el abogado le hacía gestos al joven para que se callara, y que la jueza, visiblemente cansada tras una mañana de juicios, no parecía prestar mucha atención al matiz. En la sala se hizo un silencio incómodo, y el abogado pidió un breve receso.",
      "Durante el receso, Andriy, que no conocía a nadie más en la sala, se acercó a Olga y le preguntó en voz baja qué debía hacer. Olga sintió una enorme tentación de aconsejarle. Sabía, por su experiencia, que declararse culpable de algo que no había hecho le dejaría antecedentes penales que complicarían para siempre su permiso de residencia. Pero también sabía que un intérprete no puede, bajo ningún concepto, dar consejos legales.",
      "Olga dudó durante lo que le parecieron minutos interminables. Finalmente, le dijo lo único que su código le permitía decir: que tenía derecho a hablar a solas con su abogado antes de continuar, y que tenía derecho a que le explicaran en su idioma todas las consecuencias de declararse culpable. No dijo nada más, pero se aseguró de que él lo entendiera.",
      "Andriy pidió hablar con su abogado. Olga tradujo la conversación, en la que el joven preguntó, una por una, todas las consecuencias de su decisión. Al escuchar la palabra \"antecedentes\" y lo que implicaba para su futuro, cambió de opinión. Cuando se reanudó el juicio, se declaró inocente, y el caso se aplazó para una investigación más completa.",
      "Semanas después, Olga se enteró de que las cámaras de seguridad del puerto demostraban que Andriy se había quedado en el coche toda la noche, y que los cargos contra él habían sido retirados. Nunca volvió a verlo. Pero desde aquel día, Olga piensa de manera distinta sobre su oficio invisible: la neutralidad, ha comprendido, no significa indiferencia, y a veces traducir bien consiste en asegurarse de que alguien entienda de verdad sus propios derechos.",
    ],
    questions: [
      {
        question: "What had Andriy's court-appointed lawyer advised him to do?",
        options: ["Stay silent throughout the trial.", "Plead guilty in exchange for a reduced sentence.", "Request a different interpreter.", "Ask for deportation to Ukraine."],
        correctIndex: 1,
        explanation:
          "His lawyer \"le había recomendado declararse culpable a cambio de una pena reducida.\"",
      },
      {
        question: "What did Andriy reveal during his testimony?",
        options: ["That he had organized the robbery.", "That he had been threatened by the police.", "That he had only driven acquaintances for fifty euros, didn't know their plan, and agreed to plead guilty out of fear.", "That he wanted to return home immediately."],
        correctIndex: 2,
        explanation:
          "He explained he \"solo había llevado a unos conocidos en su coche porque le habían prometido cincuenta euros\" and accepted the plea out of fear of deportation.",
      },
      {
        question: "What was Olga's dilemma during the recess?",
        options: ["She wanted to advise Andriy, but interpreters cannot give legal advice.", "She didn't understand Andriy's dialect.", "She was related to Andriy.", "The judge asked her opinion on the case."],
        correctIndex: 0,
        explanation:
          "\"Sintió una enorme tentación de aconsejarle... Pero también sabía que un intérprete no puede, bajo ningún concepto, dar consejos legales.\"",
      },
      {
        question: "What conclusion does Olga reach about neutrality?",
        options: ["That she should abandon neutrality when she believes someone is innocent.", "That interpreting is a purely mechanical task.", "That judges should listen more carefully.", "That neutrality doesn't mean indifference, and interpreting well can mean ensuring someone understands their rights."],
        correctIndex: 3,
        explanation:
          "\"La neutralidad... no significa indiferencia, y a veces traducir bien consiste en asegurarse de que alguien entienda de verdad sus propios derechos.\"",
      },
    ],
  },
  {
    slug: "the-clockmaker",
    level: "B2",
    title: "El relojero de la calle Platería",
    subtitle:
      "An elderly clockmaker with no heirs to his trade agrees to take on an unlikely apprentice: a teenager sent to him as part of a juvenile court sentence.",
    paragraphs: [
      "El taller de don Leandro ocupaba un local diminuto en la calle Platería de Murcia desde 1964. Tenía las paredes cubiertas de relojes de pared que marcaban la misma hora con un leve desfase, y un olor permanente a aceite fino y a metal. A sus setenta y ocho años, don Leandro seguía abriendo cada mañana, aunque cada vez eran menos los clientes que llevaban a reparar un reloj mecánico en lugar de comprar uno nuevo.",
      "No tenía hijos, y sus sobrinos trabajaban en oficinas y no mostraban el menor interés por el oficio. Don Leandro había aceptado con resignación que, cuando él cerrara, el taller desaparecería con él, y con él todo lo que sabía sobre escapes, volantes y muelles, un conocimiento acumulado durante más de sesenta años.",
      "Un día, una trabajadora social del juzgado de menores se presentó en el taller con una propuesta extraña. Buscaba comercios dispuestos a acoger a jóvenes que debían cumplir horas de servicios a la comunidad. Uno de ellos, Kevin, de dieciséis años, había sido condenado por destrozar el mobiliario urbano del barrio en una noche de borrachera. Don Leandro, por motivos que ni él mismo supo explicar, aceptó.",
      "Los primeros días fueron tensos. Kevin llegaba tarde, con los auriculares puestos, y respondía con monosílabos. Don Leandro le encargaba tareas aburridas: barrer, ordenar tornillos, limpiar piezas con un pincel. El chico lo hacía de mala gana, contando los minutos que le faltaban para cumplir las ochenta horas impuestas por el juez.",
      "Todo cambió una tarde en la que don Leandro, con las manos temblorosas por la artrosis, no conseguía colocar un muelle diminuto en un reloj de bolsillo. Tras varios intentos fallidos, soltó una maldición. Kevin, sin decir nada, se quitó los auriculares, tomó las pinzas y colocó el muelle al primer intento. Don Leandro lo miró por encima de las gafas durante un largo rato.",
      "A partir de entonces, el anciano empezó a enseñarle de verdad. Le explicó cómo funcionaba un reloj mecánico, por qué el tic-tac tenía ese sonido, cómo se ajustaba la precisión de un mecanismo con la paciencia de quien no tiene prisa. Kevin descubrió que tenía unas manos extraordinariamente precisas y una capacidad de concentración que nunca había sentido en el instituto, donde lo habían etiquetado como un alumno problemático.",
      "Kevin terminó sus ochenta horas en marzo. Pero al lunes siguiente, volvió al taller a la hora de siempre. Don Leandro no le preguntó por qué había vuelto; simplemente le señaló el banco de trabajo. Durante los dos años siguientes, Kevin pasó allí todas las tardes, mientras terminaba un ciclo de formación profesional en electrónica que don Leandro le había animado a empezar.",
      "Cuando don Leandro murió, a los ochenta y un años, dejó un testamento que sorprendió a sus sobrinos: el taller, con todas sus herramientas y relojes, pasaba a manos de Kevin. Hoy, el cartel de la calle Platería sigue colgado sobre la puerta, y el joven que un día destrozó los bancos de su barrio repara cada semana relojes que llevaban décadas parados. Sobre el banco de trabajo, un reloj de bolsillo con un muelle diminuto marca la hora con precisión perfecta.",
    ],
    questions: [
      {
        question: "Why had don Leandro accepted that his workshop would disappear?",
        options: ["The building was going to be demolished.", "He had no children and his nephews had no interest in the trade.", "He was planning to sell it.", "The city had banned repair shops."],
        correctIndex: 1,
        explanation:
          "\"No tenía hijos, y sus sobrinos trabajaban en oficinas y no mostraban el menor interés por el oficio.\"",
      },
      {
        question: "Why was Kevin sent to the workshop?",
        options: ["He wanted to learn a trade.", "His parents asked don Leandro to hire him.", "He had to complete community service hours after vandalizing street furniture.", "He was a student doing an internship."],
        correctIndex: 2,
        explanation:
          "He \"había sido condenado por destrozar el mobiliario urbano del barrio\" and had to serve community service hours.",
      },
      {
        question: "What moment changed the relationship between Kevin and don Leandro?",
        options: ["When Kevin placed a tiny spring the old man's trembling hands couldn't manage.", "When Kevin apologized for being late.", "When don Leandro gave Kevin a watch as a gift.", "When the social worker visited them."],
        correctIndex: 0,
        explanation:
          "\"Kevin... tomó las pinzas y colocó el muelle al primer intento.\"",
      },
      {
        question: "What surprised don Leandro's nephews after his death?",
        options: ["That he had sold the workshop.", "That he had debts.", "That he left his fortune to charity.", "That he left the workshop to Kevin."],
        correctIndex: 3,
        explanation:
          "\"El taller, con todas sus herramientas y relojes, pasaba a manos de Kevin.\"",
      },
    ],
  },
  {
    slug: "the-anonymous-complaint",
    level: "B2",
    title: "La denuncia anónima",
    subtitle:
      "A quality inspector at a food company discovers that contaminated products are being shipped, and must decide how much she is willing to risk.",
    paragraphs: [
      "Silvia trabajaba desde hacía seis años como técnica de control de calidad en una empresa de embutidos de un pueblo de Salamanca. Era la mayor empleadora de la comarca: casi trescientas familias dependían de ella. Silvia había crecido en ese pueblo, y su padre había trabajado en la misma fábrica durante treinta años antes de jubilarse.",
      "Un lunes, al revisar los resultados de los análisis microbiológicos de la semana anterior, Silvia detectó que un lote de chorizo había dado positivo en listeria, una bacteria que puede ser especialmente peligrosa para embarazadas, personas mayores y bebés. Según el protocolo, el lote debía destruirse inmediatamente y había que notificarlo a las autoridades sanitarias.",
      "Cuando Silvia informó a su jefe directo, el director de producción, este le pidió que repitiera el análisis antes de hacer nada. El segundo resultado también fue positivo. Entonces el director le dijo algo que la dejó helada: el lote ya había sido enviado a varios supermercados, y retirarlo supondría pérdidas enormes y, sobre todo, un escándalo que podía hundir a la empresa. —El riesgo es mínimo —le aseguró—. Nadie se va a poner enfermo por unas pocas unidades.",
      "Silvia pasó varias noches sin dormir. Sabía que el director tenía parte de razón: un escándalo podía provocar despidos masivos, y algunos de sus vecinos, incluso algunos de sus amigos de la infancia, podían perder su trabajo. Pero también sabía que, si alguien enfermaba gravemente por no haber actuado, nunca podría perdonárselo.",
      "Habló con su padre, sin darle demasiados detalles. El hombre la escuchó en silencio y luego le contó una historia que ella no conocía. En los años ochenta, él había visto cómo un encargado ocultaba un problema con una máquina que acabó causando un accidente grave a un compañero. —Me callé porque tenía miedo —le dijo—. Llevo cuarenta años arrepintiéndome.",
      "Al día siguiente, Silvia presentó una denuncia anónima ante la autoridad sanitaria regional, adjuntando copias de los análisis. En menos de cuarenta y ocho horas, se ordenó la retirada del lote de todos los supermercados, y se abrió una inspección en la fábrica. Los periódicos locales publicaron la noticia, aunque sin grandes titulares.",
      "La inspección descubrió que el problema venía de una máquina de corte mal desinfectada, y la empresa fue obligada a pagar una multa considerable y a renovar sus protocolos de limpieza. El director de producción fue despedido. Pero, contra todos los temores de Silvia, no hubo despidos masivos: la empresa sobrevivió, más controlada que antes.",
      "Nadie en el pueblo supo nunca quién había hecho la denuncia, aunque algunos lo sospechaban. Silvia sigue trabajando en la fábrica, ahora como responsable del departamento de calidad. A veces, en el bar del pueblo, oye a algún vecino criticar al \"chivato\" que casi hunde la empresa. Ella nunca dice nada. Pero cada vez que recuerda la voz de su padre, sabe que volvería a hacerlo.",
    ],
    questions: [
      {
        question: "Why was the factory so important to the town?",
        options: ["It was the oldest building in the region.", "It was the largest employer, with almost three hundred families depending on it.", "It was owned by the town council.", "It exported products worldwide."],
        correctIndex: 1,
        explanation:
          "\"Era la mayor empleadora de la comarca: casi trescientas familias dependían de ella.\"",
      },
      {
        question: "What did the production director argue?",
        options: ["That the test results were fake.", "That Silvia should resign.", "That the risk was minimal and a recall would cause huge losses and a scandal.", "That the authorities already knew."],
        correctIndex: 2,
        explanation:
          "He said withdrawing it \"supondría pérdidas enormes y... un escándalo,\" and \"el riesgo es mínimo.\"",
      },
      {
        question: "What story did Silvia's father tell her?",
        options: ["He had kept quiet about a dangerous machine that later seriously injured a coworker, and had regretted it for forty years.", "He had once reported the company himself.", "He had been fired for speaking up.", "He had caused an accident at the factory."],
        correctIndex: 0,
        explanation:
          "He had seen a manager hide a machine problem that caused a serious accident: \"Me callé porque tenía miedo. Llevo cuarenta años arrepintiéndome.\"",
      },
      {
        question: "What was the outcome for the company?",
        options: ["It closed and hundreds lost their jobs.", "It was sold to a multinational.", "Silvia was fired.", "It paid a fine and improved its protocols, but there were no mass layoffs."],
        correctIndex: 3,
        explanation:
          "The company paid a fine and renewed its protocols, and \"no hubo despidos masivos: la empresa sobrevivió.\"",
      },
    ],
  },
  {
    slug: "the-pharmacy-heir",
    level: "B2",
    title: "La farmacia de los Arrieta",
    subtitle:
      "The son of a small-town pharmacist, expected to take over the family business, has to tell his father he wants a completely different life.",
    paragraphs: [
      "La farmacia de los Arrieta llevaba tres generaciones abierta en la plaza de un pueblo navarro de dos mil habitantes. El bisabuelo de Iker la había fundado en 1931; su abuelo la había mantenido durante la posguerra; y su padre, Joseba, la dirigía desde hacía treinta años con una dedicación que rozaba la obsesión. En el pueblo, decir \"la farmacia\" era decir \"los Arrieta\".",
      "Desde niño, Iker había dado por hecho que él sería el siguiente. Estudió Farmacia en Pamplona, sacó buenas notas y cada verano trabajaba detrás del mostrador junto a su padre. Pero durante el último año de carrera, algo empezó a cambiar. Una asignatura optativa sobre salud global despertó en él un interés que nunca había sentido por la farmacia del pueblo.",
      "Al terminar la carrera, Iker solicitó, casi sin pensarlo, una plaza como farmacéutico voluntario en un proyecto de una ONG en Mozambique, donde se distribuían medicamentos esenciales en zonas rurales sin acceso a hospitales. Cuando le comunicaron que lo habían aceptado, sintió una alegría inmensa, inmediatamente seguida de un peso en el estómago: tenía que decírselo a su padre.",
      "Tardó tres semanas en encontrar el valor. Durante ese tiempo, siguió trabajando en la farmacia, escuchando a su padre hacer planes para el futuro: la reforma del local, la jubilación en cinco años, el día en que Iker se quedaría al frente. Cada comentario hacía que la conversación pendiente pareciera más imposible.",
      "Finalmente, un domingo después de comer, Iker se lo contó todo. Joseba lo escuchó sin interrumpir, con la mirada fija en la mesa. Cuando su hijo terminó, se levantó sin decir nada y salió de casa. No volvió hasta la noche, y durante varios días apenas le dirigió la palabra. La madre de Iker intentaba mediar, pero el ambiente en casa era insoportable.",
      "Una semana después, Joseba llamó a su hijo a la trastienda de la farmacia. Sacó de un cajón una carpeta amarillenta y se la entregó. Dentro había cartas antiguas, escritas por el propio Joseba cuando tenía veintidós años, en las que solicitaba plaza en un hospital de Chile. Ninguna había sido enviada. —Tu abuelo enfermó ese año —le explicó— y yo me quedé. Nunca me he arrepentido del todo, pero tampoco he dejado de preguntarme qué habría pasado.",
      "Iker no sabía nada de aquello. Su padre le confesó que su reacción no había sido de enfado, sino de miedo: miedo a quedarse solo con la farmacia, pero también miedo a reconocer en su hijo el sueño que él mismo había abandonado. —No quiero que dentro de treinta años tengas una carpeta como esta en un cajón —le dijo.",
      "Iker se fue a Mozambique ese otoño. Pasó allí tres años, y después continuó trabajando en proyectos de salud en otros países. La farmacia de los Arrieta la dirige ahora una joven farmacéutica del pueblo de al lado, a quien Joseba formó durante dos años antes de jubilarse. Cada vez que Iker vuelve de visita, padre e hijo pasan una tarde en la trastienda, y Joseba escucha con atención todas sus historias, como si en cada una recuperara un poco de la vida que no vivió.",
    ],
    questions: [
      {
        question: "What sparked Iker's interest in a different path?",
        options: ["A trip abroad with friends.", "An elective course on global health in his final year.", "A conversation with his grandfather.", "A problem at the family pharmacy."],
        correctIndex: 1,
        explanation:
          "\"Una asignatura optativa sobre salud global despertó en él un interés que nunca había sentido.\"",
      },
      {
        question: "Why was it so hard for Iker to tell his father?",
        options: ["His father was ill.", "He had failed his exams.", "His father kept making plans for the pharmacy's future with Iker at the head.", "He had already signed a contract to buy the pharmacy."],
        correctIndex: 2,
        explanation:
          "His father kept talking about \"la reforma del local, la jubilación... el día en que Iker se quedaría al frente.\"",
      },
      {
        question: "What was in the yellowed folder Joseba showed his son?",
        options: ["Unsent letters Joseba had written at 22 applying for a hospital job in Chile.", "The pharmacy's financial records.", "His will.", "Photos of the great-grandfather."],
        correctIndex: 0,
        explanation:
          "\"Cartas antiguas, escritas por el propio Joseba cuando tenía veintidós años, en las que solicitaba plaza en un hospital de Chile. Ninguna había sido enviada.\"",
      },
      {
        question: "According to Joseba, what had his reaction really been?",
        options: ["Anger at his son's ingratitude.", "Indifference.", "Relief.", "Fear of being alone and of recognizing in his son the dream he himself had given up."],
        correctIndex: 3,
        explanation:
          "\"Su reacción no había sido de enfado, sino de miedo... a reconocer en su hijo el sueño que él mismo había abandonado.\"",
      },
    ],
  },
  {
    slug: "the-last-screening",
    level: "B2",
    title: "La última sesión",
    subtitle:
      "On the final night of a neighborhood cinema that has operated for seventy years, its projectionist decides which film to show one last time.",
    paragraphs: [
      "El cine Capitol abrió sus puertas en 1954 en un barrio obrero de Gijón, cuando las familias iban a ver dos películas seguidas los domingos por la tarde y los novios buscaban las últimas filas. Setenta años después, tras sobrevivir a la llegada de la televisión, del vídeo y de los multicines de los centros comerciales, iba a cerrar definitivamente. El edificio había sido vendido a una cadena de gimnasios.",
      "Nicanor había trabajado como proyeccionista del Capitol desde los diecisiete años. Ahora tenía sesenta y ocho, y había visto pasar por la cabina miles de películas, primero en rollos de celuloide que había que cambiar cada veinte minutos y luego en discos duros digitales que no requerían casi ninguna habilidad. Nunca se había casado. El cine, decían en el barrio, era su única familia.",
      "El dueño del cine, un heredero que vivía en Madrid y nunca había mostrado mucho interés por el negocio, le dijo que eligiera él la película de la última sesión. Nicanor pasó semanas pensándolo. Podía elegir un gran clásico, una película taquillera de las que habían llenado la sala en los años ochenta, o algo que tuviera un significado especial para el barrio.",
      "Mientras decidía, empezaron a llegar cartas. Alguien había corrido la voz de que Nicanor elegiría la película, y los vecinos dejaban notas en la taquilla. Una mujer contaba que había tenido su primera cita en la fila doce viendo \"Casablanca\". Un hombre recordaba haberse escondido en el baño para ver dos sesiones con una sola entrada. Una anciana escribía que su marido, ya fallecido, la había pedido en matrimonio en el vestíbulo.",
      "Una de las cartas llamó especialmente su atención. Estaba escrita por un hombre que, de niño, en los años setenta, no tenía dinero para pagar la entrada. Nicanor, entonces un joven proyeccionista, lo dejaba subir a la cabina a escondidas cada domingo. El hombre, que ahora era director de fotografía y había trabajado en películas importantes, decía que su vocación había nacido allí, viendo la luz atravesar el celuloide.",
      "Nicanor recordaba perfectamente a aquel niño. Y recordaba también cuál era la película que más le gustaba: una comedia muda de Chaplin, \"Luces de la ciudad\", que el cine proyectaba cada año por Navidad. Decidió que esa sería la última película. Consiguió, con mucho esfuerzo, una copia en celuloide de 35 milímetros, y pasó una semana revisando y engrasando el viejo proyector, que llevaba años sin usarse.",
      "La noche del cierre, la sala estaba llena: quinientas butacas ocupadas y gente de pie en los pasillos. En la primera fila estaba el director de fotografía, que había viajado desde Los Ángeles. Nicanor subió a la cabina, encendió el proyector y el sonido familiar del celuloide llenó el silencio. Durante hora y media, el barrio entero rio y lloró con Chaplin, como lo habían hecho sus padres y sus abuelos.",
      "Cuando se encendieron las luces, el público se volvió hacia la cabina y empezó a aplaudir. El aplauso duró varios minutos. Nicanor, que nunca había sido el protagonista de nada, se asomó por la pequeña ventana de la cabina y levantó la mano. Hoy, en el vestíbulo del gimnasio que ocupa el edificio, hay una placa con su nombre y una frase que eligieron los vecinos: \"Aquí, durante cincuenta y un años, alguien encendió la luz para que soñáramos\".",
    ],
    questions: [
      {
        question: "Why was the Capitol cinema closing?",
        options: ["It had been damaged by a fire.", "The building had been sold to a gym chain.", "Nicanor was retiring.", "The city council expropriated it."],
        correctIndex: 1,
        explanation:
          "\"El edificio había sido vendido a una cadena de gimnasios.\"",
      },
      {
        question: "What did the neighbors do when they heard Nicanor would choose the film?",
        options: ["They protested outside the cinema.", "They voted online.", "They left letters sharing their memories of the cinema.", "They organized a fundraiser."],
        correctIndex: 2,
        explanation:
          "\"Empezaron a llegar cartas... los vecinos dejaban notas en la taquilla.\"",
      },
      {
        question: "Who was the man who wrote the most significant letter?",
        options: ["A boy Nicanor had secretly let into the booth, now a cinematographer.", "The cinema's owner.", "Nicanor's brother.", "A famous actor from the neighborhood."],
        correctIndex: 0,
        explanation:
          "As a child with no money, Nicanor let him into the booth; he \"ahora era director de fotografía.\"",
      },
      {
        question: "What does the plaque in the gym say?",
        options: ["\"Thank you for seventy years of cinema.\"", "\"The best cinema in Gijón.\"", "\"Chaplin was shown here.\"", "\"Here, for fifty-one years, someone turned on the light so that we could dream.\""],
        correctIndex: 3,
        explanation:
          "\"Aquí, durante cincuenta y un años, alguien encendió la luz para que soñáramos.\"",
      },
    ],
  },
  {
    slug: "my-fathers-bees",
    level: "B2",
    title: "Las abejas de mi padre",
    subtitle:
      "After her father's death, a woman returns to her village to deal with his beehives and discovers why he never let them die.",
    paragraphs: [
      "Cuando murió su padre, Remedios llevaba casi veinte años viviendo en Barcelona, trabajando como contable en una multinacional. Había dejado el pueblo de la Alcarria a los dieciocho, con prisa por escapar de un lugar donde, según ella, nunca pasaba nada. Volvía solo por Navidad y en agosto, y cada vez se le hacía más difícil encontrar temas de conversación con su padre, un hombre callado que había sido apicultor toda su vida.",
      "Tras el entierro, el notario le explicó que había heredado la casa, un pequeño terreno y ochenta colmenas. Remedios pensó inmediatamente en venderlo todo. No sabía nada de abejas, y de niña les tenía miedo. Pero un vecino, Faustino, le advirtió que las colmenas no podían esperar: era primavera, época de enjambrazón, y si nadie las cuidaba, las abejas abandonarían las cajas o morirían.",
      "Remedios pidió dos semanas de vacaciones para organizar la venta. Faustino, que había ayudado a su padre durante años, se ofreció a enseñarle lo básico mientras encontraba un comprador. El primer día que se puso el traje y el velo de su padre, que le quedaban enormes, le temblaban las manos. Faustino abrió una colmena y le mostró los panales llenos de miel, las larvas, y la reina, más grande que las demás.",
      "En la casa, ordenando los papeles de su padre, Remedios encontró unos cuadernos que no esperaba. Durante cuarenta años, su padre había anotado cada día el estado de sus colmenas: la temperatura, las flores que había en el campo, las enfermedades, los kilos de miel. En los últimos quince años, las anotaciones se volvían preocupadas. Hablaban de colmenas que morían sin explicación, de pesticidas en los campos vecinos, de veranos cada vez más secos.",
      "Faustino le explicó que su padre se había convertido en una especie de guardián de la zona. Había convencido a varios agricultores de cambiar los pesticidas que usaban, había plantado lavanda y romero en terrenos abandonados y había colaborado con una universidad en un estudio sobre la desaparición de las abejas. —Tu padre no hablaba mucho —le dijo—, pero hacía muchas cosas.",
      "Remedios se sintió avergonzada. Durante años había pensado que la vida de su padre era pequeña y aburrida. Leyendo sus cuadernos, descubrió a un hombre que había dedicado su vida entera a proteger algo que casi nadie veía. En los márgenes de algunas páginas, encontró también anotaciones sobre ella: \"Hoy ha llamado Reme. Parece contenta\". \"Reme no viene este verano. Espero que esté bien\".",
      "Las dos semanas se convirtieron en un mes, y el mes en un verano entero. Remedios aprendió a revisar las colmenas, a extraer la miel y a reconocer los síntomas de las enfermedades. Empezó a llevar su propio cuaderno, con la misma letra apretada que su padre. En septiembre, en lugar de volver a Barcelona, solicitó una excedencia en su empresa.",
      "Hoy, Remedios vive en el pueblo, cuida de las ochenta colmenas y ha creado una pequeña cooperativa con otros apicultores de la comarca. Sigue colaborando con la universidad en el estudio que empezó su padre. Cada primavera, cuando abre la primera colmena de la temporada, se pone el velo que le queda grande. Dice que así siente que él sigue allí, mirando por encima de su hombro, anotando en silencio que su hija, por fin, ha vuelto a casa.",
    ],
    questions: [
      {
        question: "Why couldn't the beehives wait while Remedios sold them?",
        options: ["The honey would spoil.", "It was swarming season, and without care the bees would leave or die.", "The buyer wanted them immediately.", "The hives were infected."],
        correctIndex: 1,
        explanation:
          "\"Era primavera, época de enjambrazón, y si nadie las cuidaba, las abejas abandonarían las cajas o morirían.\"",
      },
      {
        question: "What did her father's notebooks reveal in the last fifteen years?",
        options: ["That he wanted to sell the hives.", "That he was ill.", "Worry about unexplained hive deaths, pesticides and drier summers.", "Recipes for honey products."],
        correctIndex: 2,
        explanation:
          "\"Hablaban de colmenas que morían sin explicación, de pesticidas en los campos vecinos, de veranos cada vez más secos.\"",
      },
      {
        question: "What had her father done to protect bees in the area?",
        options: ["Convinced farmers to change pesticides, planted lavender and rosemary, and collaborated with a university.", "Sued the local farmers.", "Moved his hives to another region.", "Written a book on beekeeping."],
        correctIndex: 0,
        explanation:
          "He \"había convencido a varios agricultores de cambiar los pesticidas... había plantado lavanda y romero... había colaborado con una universidad.\"",
      },
      {
        question: "Why does Remedios wear her father's oversized veil each spring?",
        options: ["She can't afford a new one.", "It's a local tradition.", "It protects her better.", "It makes her feel he is still there with her."],
        correctIndex: 3,
        explanation:
          "\"Dice que así siente que él sigue allí, mirando por encima de su hombro.\"",
      },
    ],
  },
  {
    slug: "the-journalist-and-the-source",
    level: "B2",
    title: "La fuente",
    subtitle:
      "A young journalist gets the story of her career from an anonymous source, and faces a court order to reveal who it is.",
    paragraphs: [
      "Marina tenía veintiocho años y trabajaba desde hacía tres como redactora en un periódico digital de Valencia. Cubría sobre todo noticias locales: plenos del ayuntamiento, inauguraciones, sucesos menores. Soñaba con hacer periodismo de investigación, pero nunca había tenido la oportunidad de trabajar en una historia importante.",
      "Una noche, recibió un correo electrónico desde una cuenta anónima. El remitente decía trabajar en la concejalía de urbanismo y aseguraba tener pruebas de que varios concejales habían recibido pagos de una constructora a cambio de recalificar terrenos protegidos junto a la costa. Adjuntaba documentos: contratos, transferencias bancarias, correos internos.",
      "Marina pasó dos meses verificando cada documento. Contrastó las transferencias con registros públicos, habló con expertos en derecho urbanístico y consiguió que otras dos personas, bajo condición de anonimato, confirmaran partes de la historia. Su fuente, a la que nunca conoció en persona, respondía a sus preguntas con precisión, aunque en cada mensaje insistía en lo mismo: si su identidad se descubría, perdería su trabajo y probablemente algo más.",
      "La publicación del reportaje provocó un terremoto político. Dos concejales dimitieron, la fiscalía abrió una investigación y el proyecto de construcción en la costa quedó paralizado. El nombre de Marina apareció en periódicos nacionales, y varias cadenas de televisión la entrevistaron. Por primera vez, sintió que su trabajo tenía un impacto real.",
      "Pero seis meses después, llegó una citación judicial. Los abogados de la constructora, que había sido imputada, alegaban que los documentos habían sido obtenidos de forma ilegal y exigían conocer la identidad de la fuente. El juez ordenó a Marina que revelara quién le había proporcionado la información. Si se negaba, podía enfrentarse a una multa e incluso a un proceso por desobediencia.",
      "La dirección del periódico le ofreció apoyo legal, pero también le dejó claro que la decisión era suya. Algunos compañeros le aconsejaron colaborar para evitar problemas. Su familia estaba asustada. Marina, además, se enfrentaba a un problema adicional: ella misma no sabía con certeza quién era su fuente, aunque tenía sospechas fundadas por detalles de los mensajes.",
      "En el juzgado, Marina se negó a revelar la identidad de su fuente, amparándose en el secreto profesional de los periodistas, reconocido en la Constitución española. Explicó al juez que, si los periodistas revelaran sus fuentes, nadie volvería a atreverse a denunciar la corrupción. Asociaciones de periodistas de todo el país la apoyaron públicamente.",
      "El juez finalmente aceptó sus argumentos y rechazó la petición de la constructora, considerando que el interés público de la información justificaba la protección de la fuente. Meses después, Marina recibió un último correo de la cuenta anónima. Solo decía: \"Gracias. Ahora sé que hice bien\". Marina lo imprimió y lo guarda en un cajón de su mesa. Cuando alguien le pregunta qué es lo más importante que ha aprendido como periodista, responde sin dudar: que una historia pertenece al público, pero la confianza de una fuente no se negocia.",
    ],
    questions: [
      {
        question: "What did the anonymous source claim?",
        options: ["That the newspaper was corrupt.", "That councilors had received payments from a construction company to rezone protected coastal land.", "That a crime had been committed at city hall.", "That Marina was being watched."],
        correctIndex: 1,
        explanation:
          "Several councilors \"habían recibido pagos de una constructora a cambio de recalificar terrenos protegidos junto a la costa.\"",
      },
      {
        question: "How did Marina verify the documents?",
        options: ["She met the source in person.", "She published them immediately.", "She cross-checked with public records, consulted experts and found two other confirming sources.", "She asked the councilors directly."],
        correctIndex: 2,
        explanation:
          "\"Contrastó las transferencias con registros públicos, habló con expertos... y consiguió que otras dos personas... confirmaran partes de la historia.\"",
      },
      {
        question: "On what grounds did Marina refuse to reveal her source?",
        options: ["Journalists' professional secrecy recognized in the Spanish Constitution.", "She had forgotten the source's name.", "Her newspaper forbade it.", "The source had threatened her."],
        correctIndex: 0,
        explanation:
          "\"Amparándose en el secreto profesional de los periodistas, reconocido en la Constitución española.\"",
      },
      {
        question: "What is the key lesson Marina says she learned?",
        options: ["Never trust anonymous emails.", "Always work with a lawyer.", "Investigative journalism is too dangerous.", "A story belongs to the public, but a source's trust is not negotiable."],
        correctIndex: 3,
        explanation:
          "\"Una historia pertenece al público, pero la confianza de una fuente no se negocia.\"",
      },
    ],
  },
  {
    slug: "the-last-student",
    level: "B2",
    title: "La última alumna",
    subtitle:
      "A rural schoolteacher fights to keep her village school open for its only remaining pupil.",
    paragraphs: [
      "En el colegio de Villaseca de la Sierra, un pueblo de Soria con ochenta y dos habitantes, solo quedaba una alumna: Aitana, de siete años. Diez años antes, había habido veintitrés niños. Pero las familias jóvenes se habían ido marchando a la ciudad en busca de trabajo, y los que quedaban eran casi todos mayores de sesenta años.",
      "La maestra, Covadonga, había llegado al pueblo quince años atrás con un destino provisional y se había quedado. Conocía a cada vecino por su nombre, había dado clase a los padres de algunos niños que ya se habían ido y vivía en la antigua casa del maestro, junto a la escuela. Para ella, aquel colegio no era solo un lugar de trabajo; era el corazón del pueblo.",
      "En enero, llegó una carta de la Consejería de Educación: el colegio cerraría al final del curso por falta de alumnos. Aitana tendría que ir cada día en autobús a un colegio comarcal a cuarenta kilómetros, lo que supondría casi dos horas de viaje diarias para una niña de siete años. Los padres de Aitana empezaron a plantearse seriamente mudarse también a la ciudad.",
      "Covadonga sabía lo que significaba aquello. Si la familia de Aitana se iba, el pueblo perdería a su última familia joven, y probablemente, en pocos años, dejaría de existir. Había visto cómo ocurría en otros pueblos de la comarca: primero cerraba la escuela, luego el bar, luego la tienda, y finalmente solo quedaban casas vacías.",
      "Decidió no rendirse. Escribió cartas a la Consejería, habló con periodistas y organizó una reunión con los alcaldes de otros pueblos de la zona que se enfrentaban al mismo problema. Descubrió que la ley permitía mantener abiertas escuelas con muy pocos alumnos si se demostraba que había un proyecto para atraer nuevas familias.",
      "Con la ayuda del alcalde, Covadonga elaboró un plan. El ayuntamiento ofrecería casas abandonadas a precios simbólicos a familias con hijos que quisieran instalarse en el pueblo. Se instalaría fibra óptica para facilitar el teletrabajo. Y la escuela se convertiría en un centro de innovación educativa rural, con un modelo de enseñanza al aire libre que aprovecharía el entorno natural.",
      "La historia de \"la escuela de una sola alumna\" apareció en la televisión nacional. En pocas semanas, el ayuntamiento recibió más de doscientas solicitudes de familias de toda España interesadas en mudarse. La Consejería, presionada por la atención mediática, aceptó mantener el colegio abierto un año más como experiencia piloto.",
      "En septiembre, llegaron tres familias nuevas: una pareja de programadores de Madrid con dos hijos, una familia de Ecuador que había trabajado en la agricultura, y una madre sola con una niña que buscaba una vida más tranquila. El colegio empezó el curso con cinco alumnos. Aitana, que había pasado un año entero sin compañeros de juego, se pasó el primer recreo corriendo por el patio con los brazos abiertos. Covadonga la miraba desde la ventana y pensaba que, a veces, salvar un pueblo empieza por no dejar sola a una niña.",
    ],
    questions: [
      {
        question: "Why had the number of students dropped so much?",
        options: ["The school had a bad reputation.", "Young families had left for the city looking for work.", "A new school opened nearby.", "The teacher was very strict."],
        correctIndex: 1,
        explanation:
          "\"Las familias jóvenes se habían ido marchando a la ciudad en busca de trabajo.\"",
      },
      {
        question: "What pattern had Covadonga seen in other villages?",
        options: ["They became tourist destinations.", "They merged with nearby towns.", "First the school closed, then the bar, then the shop, until only empty houses remained.", "They received government funding."],
        correctIndex: 2,
        explanation:
          "\"Primero cerraba la escuela, luego el bar, luego la tienda, y finalmente solo quedaban casas vacías.\"",
      },
      {
        question: "What did the plan offer to attract families?",
        options: ["Abandoned houses at symbolic prices, fiber optic internet and an innovative outdoor school model.", "Free cars and jobs at the town hall.", "Tax exemptions for ten years.", "A new hospital."],
        correctIndex: 0,
        explanation:
          "Houses \"a precios simbólicos,\" \"fibra óptica para facilitar el teletrabajo\" and \"un modelo de enseñanza al aire libre.\"",
      },
      {
        question: "How many students did the school have in September?",
        options: ["One", "Three", "Twenty-three", "Five"],
        correctIndex: 3,
        explanation:
          "\"El colegio empezó el curso con cinco alumnos.\"",
      },
    ],
  },
  {
    slug: "the-merciful-lie",
    level: "B2",
    title: "La mentira piadosa",
    subtitle:
      "A family decides to hide a terminal diagnosis from their grandmother, until her granddaughter questions whose protection the lie really serves.",
    paragraphs: [
      "Cuando el oncólogo les comunicó que la abuela Amelia tenía un cáncer de páncreas avanzado y que le quedaban, como mucho, unos meses de vida, la familia se reunió esa misma noche en el salón de la casa de su hijo mayor. Tras horas de discusión, llegaron a un acuerdo: no se lo dirían. Le contarían que tenía una inflamación crónica que requería tratamiento, y dejarían que viviera sus últimos meses sin la angustia de saber que se estaba muriendo.",
      "Era una práctica habitual en generaciones anteriores. Muchas familias españolas, durante décadas, habían ocultado diagnósticos graves a sus mayores con la complicidad de los médicos, convencidas de que así los protegían. El médico de cabecera de Amelia, un hombre de su misma edad, aceptó no contradecir la versión de la familia, aunque dejó claro que no le parecía lo más adecuado.",
      "Lucía, la nieta de veinticuatro años, que estudiaba Psicología, fue la única que se opuso. Argumentó que su abuela tenía derecho a saber la verdad sobre su propia vida y a decidir cómo quería pasar el tiempo que le quedaba. Sus tíos la acusaron de ser una idealista que no entendía lo frágil que era su abuela. Su propia madre le pidió que, por favor, no complicara más las cosas. Lucía, a regañadientes, aceptó guardar silencio.",
      "Durante las semanas siguientes, Lucía visitó a su abuela cada tarde. Notaba que Amelia la observaba con una atención especial, como si buscara algo en su cara. Un día, mientras tomaban café, la abuela le preguntó de repente por qué todos la trataban de pronto con tanto cuidado, por qué su hijo mayor, que nunca la llamaba, ahora lo hacía cada día. Lucía no supo qué responder y cambió de tema.",
      "Una semana después, Amelia le pidió a Lucía que la acompañara a revisar unos papeles del banco. En el despacho de su casa, la abuela sacó un sobre de un cajón. Dentro estaba el informe médico completo, que había conseguido pedir directamente al hospital sin que nadie lo supiera. —Lo sé desde hace un mes —le dijo con calma—. Lo que no sé es por qué nadie ha tenido el valor de decírmelo.",
      "Amelia le confesó que la mentira la había hecho sentirse sola. Mientras su familia fingía normalidad, ella tenía que fingir que no sabía nada, para no hacerles daño. Nadie podía hablar de lo que realmente importaba. —Me estáis protegiendo a mí —dijo—, pero creo que os estáis protegiendo más a vosotros. Lucía, con lágrimas en los ojos, le pidió perdón por haber callado.",
      "Esa misma semana, Amelia reunió a toda la familia en su casa. Les dijo que conocía su diagnóstico, que no estaba enfadada y que tenía una lista de cosas que quería hacer mientras pudiera. Quería volver al pueblo de Galicia donde había nacido, reconciliarse con una hermana con la que no hablaba desde hacía veinte años y dejar escritas las recetas que solo ella sabía hacer.",
      "Los últimos cuatro meses de Amelia fueron, según contó después toda la familia, los más intensos y sinceros que habían compartido. Viajó a Galicia, se abrazó con su hermana y dictó sus recetas a Lucía, que las recogió en un cuaderno. Murió en invierno, en su casa, rodeada de los suyos. En el funeral, Lucía leyó unas palabras que su abuela le había pedido que dijera: \"Gracias por dejarme despedirme\".",
    ],
    questions: [
      {
        question: "What did the family decide to tell the grandmother?",
        options: ["The whole truth.", "That she had a chronic inflammation requiring treatment.", "That she needed surgery.", "Nothing at all about her health."],
        correctIndex: 1,
        explanation:
          "\"Le contarían que tenía una inflamación crónica que requería tratamiento.\"",
      },
      {
        question: "What was Lucía's argument against hiding the diagnosis?",
        options: ["That the doctor would tell her anyway.", "That the treatment would be too expensive.", "That her grandmother had the right to know the truth and decide how to spend her remaining time.", "That her grandmother would be angry later."],
        correctIndex: 2,
        explanation:
          "\"Su abuela tenía derecho a saber la verdad sobre su propia vida y a decidir cómo quería pasar el tiempo que le quedaba.\"",
      },
      {
        question: "How had Amelia found out about her diagnosis?",
        options: ["She requested her full medical report directly from the hospital.", "Lucía told her.", "Her doctor let it slip.", "She overheard her children."],
        correctIndex: 0,
        explanation:
          "She had the full report, \"que había conseguido pedir directamente al hospital sin que nadie lo supiera.\"",
      },
      {
        question: "What did Amelia say about who the lie was really protecting?",
        options: ["That it was protecting her health.", "That it was protecting Lucía.", "That it was protecting the doctor.", "That the family was protecting themselves more than her."],
        correctIndex: 3,
        explanation:
          "\"Me estáis protegiendo a mí, pero creo que os estáis protegiendo más a vosotros.\"",
      },
    ],
  },
  {
    slug: "the-voice-of-hands",
    level: "B2",
    title: "La voz de las manos",
    subtitle:
      "The hearing daughter of deaf parents, tired of being their interpreter since childhood, rediscovers sign language through an unexpected job.",
    paragraphs: [
      "Carmen era hija de padres sordos. Desde que tenía memoria, la lengua de signos había sido su primera lengua, antes incluso que el español hablado. Y desde muy pequeña, había sido también la intérprete de su familia: con seis años traducía en la consulta del médico, con nueve en las reuniones del banco, con doce en las discusiones con el casero por una subida de alquiler.",
      "Aquella responsabilidad, que otros niños no tenían, la había hecho madurar rápido, pero también le había dejado una sensación de cansancio profundo. En la adolescencia, empezó a rechazar la lengua de signos. Se negaba a signar en público, porque sentía las miradas curiosas de la gente en la calle. A los dieciocho, se fue a estudiar Económicas a Madrid y, poco a poco, dejó de usarla salvo cuando visitaba a sus padres.",
      "Diez años después, Carmen trabajaba en una consultora y llevaba una vida en la que la sordera de sus padres parecía un recuerdo lejano. Hasta que la empresa organizó una conferencia internacional y descubrieron, a última hora, que uno de los ponentes principales era un empresario sordo y que el intérprete contratado había cancelado por enfermedad.",
      "Nadie en la oficina sabía lengua de signos. Carmen dudó durante unos minutos que le parecieron eternos. Luego se acercó al organizador y le dijo que ella podía hacerlo. Sus compañeros la miraron con sorpresa: en cuatro años, nunca había mencionado que sus padres eran sordos.",
      "Subió al escenario con las manos temblando. Hacía años que no interpretaba de forma continua, y temía olvidar signos o no seguir el ritmo. Pero en cuanto el ponente empezó a signar, algo se activó dentro de ella. Las palabras salían solas, con naturalidad, como si nunca hubiera dejado de hacerlo. Durante cuarenta minutos, trescientas personas escucharon la voz de Carmen poniendo sonido a las manos de aquel hombre.",
      "Al terminar, el empresario, que se llamaba Ignacio, se acercó a ella. Le preguntó, en signos, dónde había aprendido a signar con tanta fluidez. Carmen le contó su historia, y por primera vez en años, habló de su infancia sin resentimiento. Ignacio le dijo algo que la dejó pensando: que los hijos oyentes de padres sordos eran un puente entre dos mundos, y que ese puente, aunque a veces pesara, era un regalo que muy pocos tenían.",
      "Aquella noche, Carmen llamó a sus padres por videollamada. Les contó lo que había pasado, signando rápido, emocionada, como cuando era niña y volvía del colegio con alguna noticia importante. Su madre lloró. Le confesó que siempre había sentido culpa por haberle pedido tanto de pequeña, y que le dolía ver cómo se había alejado de su lengua.",
      "Un año después, Carmen dejó la consultora. Se formó como intérprete profesional de lengua de signos y hoy trabaja en hospitales y juzgados, a menudo con personas mayores sordas que no tienen a nadie que les traduzca. Dice que, en cierto modo, sigue haciendo lo mismo que hacía con seis años en la consulta del médico. La diferencia es que ahora lo ha elegido ella.",
    ],
    questions: [
      {
        question: "Why did Carmen reject sign language as a teenager?",
        options: ["She forgot how to sign.", "She felt tired from years of interpreting for her family and uncomfortable with people's curious stares.", "Her parents told her to stop.", "She wanted to learn English instead."],
        correctIndex: 1,
        explanation:
          "The responsibility had left her \"una sensación de cansancio profundo,\" and she refused to sign in public because of \"las miradas curiosas.\"",
      },
      {
        question: "Why was an interpreter suddenly needed at the conference?",
        options: ["A deaf audience member complained.", "The law required it.", "The hired interpreter cancelled due to illness, and a main speaker was deaf.", "Carmen's boss asked her to interpret."],
        correctIndex: 2,
        explanation:
          "\"Uno de los ponentes principales era un empresario sordo y... el intérprete contratado había cancelado por enfermedad.\"",
      },
      {
        question: "What did Ignacio say about hearing children of deaf parents?",
        options: ["That they are a bridge between two worlds, and that bridge is a rare gift.", "That they should become interpreters.", "That they carry too much responsibility.", "That they usually forget sign language."],
        correctIndex: 0,
        explanation:
          "\"Eran un puente entre dos mundos, y... ese puente, aunque a veces pesara, era un regalo que muy pocos tenían.\"",
      },
      {
        question: "What is the key difference between Carmen's work now and as a child?",
        options: ["Now she is paid more.", "Now she works only with children.", "Now she uses spoken Spanish.", "Now she has chosen it herself."],
        correctIndex: 3,
        explanation:
          "\"La diferencia es que ahora lo ha elegido ella.\"",
      },
    ],
  },
  {
    slug: "the-recommendation-letter",
    level: "B2",
    title: "La carta de recomendación",
    subtitle:
      "A university professor is asked to write a recommendation for a brilliant student she knows once cheated, and has to decide what honesty requires.",
    paragraphs: [
      "La profesora Beatriz Ocaña llevaba veinte años enseñando Química en la Universidad de Granada. Era conocida por su exigencia y por su sentido de la justicia: sus exámenes eran temidos, pero nadie la había acusado jamás de trato injusto. Por eso, muchos estudiantes brillantes le pedían cartas de recomendación: sabían que, si ella hablaba bien de alguien, las universidades la tomaban en serio.",
      "Un día de noviembre, Rodrigo, un alumno de último curso, se presentó en su despacho. Era, sin duda, uno de los estudiantes más talentosos que había tenido nunca. Había publicado un artículo científico siendo todavía estudiante y había ganado un premio nacional de investigación. Quería solicitar un doctorado en una universidad muy prestigiosa de Estados Unidos, y necesitaba su carta.",
      "Pero Beatriz sabía algo que Rodrigo creía que nadie sabía. Dos años antes, en un examen de segundo curso, ella había detectado que el trabajo de Rodrigo era casi idéntico al de otro compañero, un estudiante con menos recursos que había sido suspendido por plagio. Beatriz nunca pudo demostrarlo, pero tenía la sospecha fundada de que había sido Rodrigo quien había copiado, y no al revés.",
      "Aquel otro estudiante, llamado Samuel, había abandonado la carrera poco después. Beatriz siempre se había sentido culpable por no haber investigado más a fondo. Ahora, ante la petición de Rodrigo, aquella vieja historia volvía con fuerza. ¿Podía recomendar con entusiasmo a alguien que, probablemente, había dejado que otro pagara por su trampa?",
      "Beatriz pasó una semana dándole vueltas. Consultó con una colega de confianza, que le aconsejó olvidarse del asunto: no tenía pruebas, y el chico había demostrado un talento excepcional desde entonces. Pero Beatriz no conseguía quitarse de la cabeza la cara de Samuel el día que le comunicó el suspenso.",
      "Finalmente, llamó a Rodrigo a su despacho. Le dijo que antes de escribir la carta necesitaba hacerle una pregunta, y que su respuesta no cambiaría necesariamente su decisión. Le preguntó directamente por el examen de segundo curso. Rodrigo se quedó en silencio durante un largo rato. Luego, con la voz rota, confesó que sí, que había copiado, que había visto cómo suspendían a Samuel y que no había tenido el valor de decir nada.",
      "Beatriz le explicó que no podía escribir una carta hablando de su integridad sin mencionar aquello, pero que tampoco quería que un error de juventud destruyera su carrera. Le propuso algo: que buscara a Samuel, le pidiera perdón y reconociera formalmente ante la universidad lo que había pasado. Solo entonces ella escribiría una carta honesta, que hablaría tanto de su talento como de su capacidad para asumir sus errores.",
      "Rodrigo tardó un mes en decidirse, pero lo hizo. La universidad anuló el suspenso de Samuel, que, con la ayuda de Beatriz, retomó la carrera un año después. Rodrigo fue aceptado en el doctorado, en una universidad menos prestigiosa que la que había elegido al principio, pero con una carta que, según le dijeron después, había impresionado al comité precisamente por su sinceridad. Beatriz guarda una copia en su despacho, junto a una frase que suele repetir a sus alumnos: el talento abre puertas, pero es la honestidad la que te permite atravesarlas sin mirar atrás.",
    ],
    questions: [
      {
        question: "Why did students value Beatriz's recommendation letters?",
        options: ["She was very famous.", "She was known for being demanding and fair, so universities took her seriously.", "She wrote very long letters.", "She knew people at every university."],
        correctIndex: 1,
        explanation:
          "She was known \"por su exigencia y por su sentido de la justicia\" and universities \"la tomaban en serio.\"",
      },
      {
        question: "What did Beatriz suspect about the second-year exam?",
        options: ["That the exam was too difficult.", "That Samuel had copied from Rodrigo.", "That Rodrigo had copied, and Samuel was wrongly punished for plagiarism.", "That both students had cheated together."],
        correctIndex: 2,
        explanation:
          "\"Tenía la sospecha fundada de que había sido Rodrigo quien había copiado, y no al revés.\"",
      },
      {
        question: "What did Beatriz ask Rodrigo to do before she wrote the letter?",
        options: ["Find Samuel, apologize and formally acknowledge what happened to the university.", "Retake the exam.", "Withdraw his application.", "Write the letter himself."],
        correctIndex: 0,
        explanation:
          "\"Que buscara a Samuel, le pidiera perdón y reconociera formalmente ante la universidad lo que había pasado.\"",
      },
      {
        question: "Why did the admissions committee find the letter impressive?",
        options: ["It praised his publications.", "It was written by a famous professor.", "It was very short.", "Its sincerity, speaking of both his talent and his ability to own his mistakes."],
        correctIndex: 3,
        explanation:
          "The letter \"había impresionado al comité precisamente por su sinceridad.\"",
      },
    ],
  },
  {
    slug: "the-chess-player-from-aleppo",
    level: "B2",
    title: "El ajedrecista de Alepo",
    subtitle:
      "A Syrian refugee who was once a chess champion finds, in a Madrid park, a way to rebuild his identity through the game.",
    paragraphs: [
      "En el parque del Retiro, junto al estanque, hay una zona con mesas de piedra donde cada tarde se reúnen jubilados para jugar al ajedrez. Durante años, los mismos diez o doce hombres ocupaban las mismas mesas, con sus rivalidades de siempre y sus bromas repetidas. Hasta que, un otoño, apareció un hombre al que nadie conocía.",
      "Se llamaba Karim, tenía cincuenta y cinco años y hablaba un español básico, con un fuerte acento. Se quedaba de pie, en silencio, observando las partidas durante horas. Algunos jugadores lo miraban con desconfianza; otros simplemente lo ignoraban. Un día, uno de los veteranos, Anselmo, un antiguo profesor de matemáticas, le preguntó si quería jugar.",
      "Karim ganó en veinte movimientos. Anselmo, que era considerado el mejor jugador del parque, pidió la revancha, y perdió de nuevo. Al final de la tarde, Karim había jugado contra seis personas y había ganado todas las partidas. Los jubilados se miraban entre ellos, desconcertados. ¿Quién era aquel hombre?",
      "Con el tiempo, y con mucha paciencia por ambas partes, fueron conociendo su historia. Karim había sido campeón de ajedrez de Siria en su juventud y, durante veinte años, había dado clases a niños en un club de Alepo. Cuando la guerra destruyó su barrio, huyó con su mujer y su hija a través de Turquía y Grecia. Tardaron dos años en llegar a España. En el camino, había perdido su casa, su trabajo, sus libros y a su hermano.",
      "En Madrid vivía en un piso compartido con otra familia, y trabajaba de noche limpiando oficinas. Nadie en su nuevo país sabía quién había sido. Para todos, era simplemente un refugiado más. —En el tablero —le dijo un día a Anselmo— vuelvo a ser Karim. Fuera de él, no sé muy bien quién soy.",
      "Anselmo quedó profundamente conmovido por aquella frase. Habló con los demás jugadores del parque y con la asociación de vecinos del barrio. Entre todos, consiguieron que un centro cultural municipal le cediera una sala dos tardes por semana para que Karim diera clases de ajedrez a niños. Los jubilados se encargaron de hacer carteles y de conseguir tableros donados.",
      "La primera clase tuvo cuatro alumnos. Al cabo de un año, eran más de cuarenta, muchos de ellos hijos de familias inmigrantes del barrio, pero también niños españoles cuyos padres habían oído hablar del \"profesor sirio\". Karim les enseñaba ajedrez, pero también paciencia, respeto al rival y la capacidad de pensar antes de actuar. Uno de sus alumnos, un niño marroquí de diez años, ganó el campeonato infantil de la Comunidad de Madrid.",
      "Hoy, Karim sigue yendo cada tarde al parque del Retiro, aunque ya no necesita demostrar nada. Juega con Anselmo, que, a pesar de perder casi siempre, se ha convertido en su mejor amigo. Cuando alguien le pregunta si echa de menos Siria, Karim mira el tablero un momento antes de responder. —Echo de menos muchas cosas —dice—. Pero aquí he aprendido que se puede empezar una partida nueva, aunque hayas perdido casi todas las piezas.",
    ],
    questions: [
      {
        question: "What happened when Karim first played against the park regulars?",
        options: ["He lost every game.", "He beat Anselmo and five others, winning every game.", "He refused to play.", "He tied with Anselmo."],
        correctIndex: 1,
        explanation:
          "\"Karim había jugado contra seis personas y había ganado todas las partidas.\"",
      },
      {
        question: "What had Karim done in Syria?",
        options: ["He was an engineer.", "He was a university professor.", "He had been Syria's chess champion and taught children at a club in Aleppo for twenty years.", "He was a government official."],
        correctIndex: 2,
        explanation:
          "\"Había sido campeón de ajedrez de Siria en su juventud y, durante veinte años, había dado clases a niños en un club de Alepo.\"",
      },
      {
        question: "What did Karim mean when he said \"En el tablero vuelvo a ser Karim\"?",
        options: ["Chess let him recover the identity he had lost as a refugee.", "He only felt happy when winning.", "He wanted to become famous.", "He preferred chess to working."],
        correctIndex: 0,
        explanation:
          "Outside the board he says, \"no sé muy bien quién soy\" -- the game restores his sense of self.",
      },
      {
        question: "What did Karim's classes teach besides chess?",
        options: ["Arabic.", "Mathematics.", "Syrian history.", "Patience, respect for opponents and thinking before acting."],
        correctIndex: 3,
        explanation:
          "\"Les enseñaba ajedrez, pero también paciencia, respeto al rival y la capacidad de pensar antes de actuar.\"",
      },
    ],
  },
  {
    slug: "the-lifeguard",
    level: "B2",
    title: "El socorrista",
    subtitle:
      "A young lifeguard haunted by a rescue that went wrong the summer before must decide whether to return to the beach.",
    paragraphs: [
      "Álex tenía diecinueve años cuando consiguió su primer trabajo como socorrista en una playa de Cádiz. Era un nadador excelente, había superado el curso con las mejores notas y le encantaba la idea de pasar el verano junto al mar. Durante los dos primeros meses, su trabajo consistió sobre todo en vigilar, dar indicaciones a los bañistas y curar alguna picadura de medusa.",
      "Una tarde de finales de agosto, con bandera amarilla por el fuerte oleaje, vio a un hombre de unos sesenta años que parecía tener problemas a unos cincuenta metros de la orilla. Álex corrió al agua con el flotador de rescate y nadó con todas sus fuerzas. Cuando llegó, el hombre estaba inconsciente. Consiguió sacarlo a la orilla con la ayuda de otro socorrista y comenzaron la reanimación inmediatamente.",
      "Durante veinte minutos, hasta que llegó la ambulancia, Álex intentó reanimarlo sin descanso. Los médicos continuaron en el hospital, pero el hombre murió esa misma noche. Más tarde, la autopsia reveló que había sufrido un infarto en el agua y que, probablemente, ningún rescate habría podido salvarlo. Pero a Álex aquella explicación no le sirvió de nada.",
      "Durante el invierno siguiente, Álex dejó de nadar. Tenía pesadillas en las que llegaba siempre unos segundos tarde. Repasaba mentalmente cada detalle de aquella tarde: si hubiera visto antes al hombre, si hubiera nadado más rápido, si hubiera hecho la reanimación de otra manera. Sus padres, preocupados, lo convencieron para que viera a una psicóloga.",
      "La psicóloga le explicó que lo que sentía era una reacción muy común entre las personas que trabajaban en emergencias: la culpa del superviviente, la sensación de responsabilidad por algo que estaba fuera de su control. Le ayudó a entender que había hecho exactamente lo que debía hacer, y que la muerte de aquel hombre no dependía de él. Pero entenderlo con la cabeza no era lo mismo que sentirlo.",
      "En mayo, la empresa de socorrismo le ofreció volver a la misma playa. Álex estuvo a punto de rechazarlo. Entonces recibió una carta inesperada. Era de la viuda del hombre que había muerto. Había conseguido su dirección a través del ayuntamiento. En la carta, le contaba que su marido tenía problemas de corazón desde hacía años y que ella siempre le había pedido que no se bañara con bandera amarilla.",
      "\"Sé que usted hizo todo lo posible\", escribía la mujer. \"Los testigos me contaron que no dejó de intentarlo ni un segundo, incluso cuando otros le decían que parara. Quería darle las gracias por no rendirse con él. Y quería pedirle que no se rinda usted tampoco. Hay muchas personas en esa playa que lo van a necesitar\".",
      "Álex leyó la carta muchas veces. Aquel verano volvió a la playa. Los primeros días le temblaban las manos cada vez que alguien se alejaba demasiado de la orilla. Pero en julio rescató a una niña de ocho años que había sido arrastrada por una corriente, y la llevó a la orilla sana y salva. Esa noche, por primera vez en un año, durmió sin pesadillas. Todavía guarda la carta de aquella mujer en la mochila que lleva cada día a su puesto de vigilancia.",
    ],
    questions: [
      {
        question: "What did the autopsy reveal about the man's death?",
        options: ["He had drowned because the rescue was too slow.", "He had suffered a heart attack in the water, and probably no rescue could have saved him.", "He had been stung by a jellyfish.", "He had hit his head on a rock."],
        correctIndex: 1,
        explanation:
          "\"Había sufrido un infarto en el agua y... probablemente, ningún rescate habría podido salvarlo.\"",
      },
      {
        question: "What did the psychologist say Álex was experiencing?",
        options: ["Depression caused by the winter.", "Fear of water.", "Survivor's guilt, a sense of responsibility for something beyond his control.", "Post-traumatic stress from childhood."],
        correctIndex: 2,
        explanation:
          "\"La culpa del superviviente, la sensación de responsabilidad por algo que estaba fuera de su control.\"",
      },
      {
        question: "What did the widow ask Álex in her letter?",
        options: ["Not to give up either, because many people on the beach would need him.", "To visit her husband's grave.", "To explain what happened.", "To stop working as a lifeguard."],
        correctIndex: 0,
        explanation:
          "\"Quería pedirle que no se rinda usted tampoco. Hay muchas personas en esa playa que lo van a necesitar.\"",
      },
      {
        question: "What happened in July that helped Álex heal?",
        options: ["He won a swimming competition.", "He received an award.", "He met the widow in person.", "He rescued an eight-year-old girl caught in a current."],
        correctIndex: 3,
        explanation:
          "\"Rescató a una niña de ocho años que había sido arrastrada por una corriente.\"",
      },
    ],
  },
  {
    slug: "the-drowned-village",
    level: "B2",
    title: "El pueblo bajo el agua",
    subtitle:
      "A severe drought lowers a reservoir enough to reveal the village that was flooded to build it, and an old man returns to walk the streets of his childhood.",
    paragraphs: [
      "En 1967, el gobierno decidió construir un embalse en un valle de Galicia para producir electricidad. Para hacerlo, había que inundar el pueblo de Fonteverde, donde vivían unas cien familias desde hacía siglos. Los vecinos recibieron una compensación económica que casi todos consideraron insuficiente, y fueron obligados a abandonar sus casas. Pocos meses después, el agua cubrió las calles, la iglesia y el cementerio.",
      "Benigno tenía nueve años cuando su familia tuvo que irse. Recordaba el último día con una claridad dolorosa: su madre llorando mientras cargaba los muebles en un carro, su padre cerrando con llave la puerta de una casa que ya nunca podría abrir, y él mismo despidiéndose del castaño del patio donde había construido una cabaña con sus amigos. La familia se instaló en un pueblo a veinte kilómetros, pero nunca terminó de sentirse en casa.",
      "Durante más de cincuenta años, Fonteverde permaneció bajo el agua, como un recuerdo que solo existía en la memoria de los antiguos vecinos. Algunos veranos muy secos, asomaba la torre de la iglesia sobre la superficie del embalse, pero nada más. Benigno, que ya tenía más de sesenta años, evitaba pasar por la carretera del embalse. Le resultaba demasiado doloroso.",
      "En el verano de 2022, una sequía histórica bajó el nivel del agua como nunca antes. El pueblo entero quedó al descubierto: las calles de piedra cubiertas de barro seco, las paredes de las casas sin tejado, la fuente de la plaza, incluso algunos objetos que los vecinos habían dejado atrás. La noticia apareció en los periódicos, y miles de curiosos empezaron a visitar Fonteverde.",
      "La hija de Benigno, Uxía, le propuso ir. Al principio él se negó. Pero una mañana de agosto, sin decir nada a nadie, se subió al coche y condujo hasta el embalse. Aparcó en la orilla, se quitó los zapatos y caminó por el barro seco hasta llegar a lo que había sido la calle principal. Le temblaban las piernas.",
      "Encontró su casa casi sin buscarla. Las paredes seguían en pie, aunque sin tejado ni ventanas. En el patio, el castaño había muerto hacía décadas, pero todavía quedaba el tronco, negro y liso por el agua. Benigno se sentó en lo que quedaba del muro y se quedó allí durante horas. Algunos turistas le hacían fotos sin saber quién era.",
      "Uxía lo encontró por la tarde, preocupada. Se sentó a su lado y, por primera vez, su padre le habló de su infancia en Fonteverde: de las fiestas de la Virgen en agosto, del molino donde iban a buscar harina, de su amigo Xosé, con quien pasaba las tardes pescando en el río antes de que el río se convirtiera en embalse. Uxía comprendió que había vivido cuarenta años con un padre del que conocía solo una parte.",
      "Las lluvias de otoño volvieron a cubrir Fonteverde. Pero antes, Uxía organizó una reunión con otros antiguos vecinos, muchos de ellos ya muy mayores. Grabaron sus testimonios, recogieron fotos antiguas y crearon un archivo de la memoria del pueblo. Benigno dice que ver su casa otra vez fue como abrir una herida, pero que, extrañamente, también le ayudó a cerrarla. —Ahora sé que no me lo inventé —dice—. El pueblo existió. Y ahora también existirá en los recuerdos de mis nietos.",
    ],
    questions: [
      {
        question: "Why was the village of Fonteverde flooded?",
        options: ["A natural disaster.", "To build a reservoir to produce electricity.", "To create a tourist lake.", "Because it was abandoned."],
        correctIndex: 1,
        explanation:
          "\"El gobierno decidió construir un embalse... para producir electricidad. Para hacerlo, había que inundar el pueblo.\"",
      },
      {
        question: "How did Benigno feel about the reservoir for decades?",
        options: ["He visited it every summer.", "He was proud of the dam.", "He avoided the road near it because it was too painful.", "He fished in it regularly."],
        correctIndex: 2,
        explanation:
          "\"Evitaba pasar por la carretera del embalse. Le resultaba demasiado doloroso.\"",
      },
      {
        question: "What did Uxía realize while listening to her father?",
        options: ["That she had lived forty years knowing only part of her father.", "That he wanted to move back.", "That he had been happy to leave.", "That he had exaggerated his memories."],
        correctIndex: 0,
        explanation:
          "\"Uxía comprendió que había vivido cuarenta años con un padre del que conocía solo una parte.\"",
      },
      {
        question: "What did Uxía and the former residents create?",
        options: ["A museum on the shore.", "A petition to drain the reservoir.", "A new village nearby.", "An archive of the village's memory with testimonies and old photos."],
        correctIndex: 3,
        explanation:
          "\"Grabaron sus testimonios, recogieron fotos antiguas y crearon un archivo de la memoria del pueblo.\"",
      },
    ],
  },
  {
    slug: "the-dubbing-actor",
    level: "B2",
    title: "La voz de otro",
    subtitle:
      "A dubbing actor who has spent thirty years voicing a famous Hollywood star in Spanish is replaced by artificial intelligence.",
    paragraphs: [
      "Durante treinta años, la voz de Julián Mora fue una de las más conocidas de España, aunque casi nadie conocía su cara. Era el actor de doblaje que ponía voz en español a uno de los actores más famosos de Hollywood. Millones de espectadores habían llorado, reído y se habían emocionado con aquella voz grave y cálida sin saber que pertenecía a un hombre bajito y calvo de un barrio de Barcelona.",
      "Julián se tomaba su oficio muy en serio. Estudiaba cada película antes de doblarla, analizaba la respiración del actor original, sus pausas, sus silencios. Decía que doblar no era traducir palabras, sino emociones. Había conocido al actor americano en una ocasión, en un festival de cine, y este le había dicho, medio en broma, que en España era más famoso gracias a él.",
      "Un día, el estudio para el que trabajaba le comunicó que la productora de la nueva película del actor había decidido usar una inteligencia artificial para el doblaje. El programa había sido entrenado con las grabaciones de Julián de los últimos treinta años, y podía reproducir su voz con una precisión sorprendente, en cualquier idioma y a una fracción del coste. Julián ni siquiera había sido consultado.",
      "Se sintió como si le hubieran robado algo íntimo. Su voz, lo único que realmente le pertenecía, se había convertido en un producto que otros podían usar sin él. Habló con un abogado, que le explicó que los contratos que había firmado décadas atrás no contemplaban esa posibilidad, y que la ley todavía no estaba clara sobre esa cuestión.",
      "Julián decidió no quedarse callado. Contactó con otros actores de doblaje que se encontraban en situaciones similares y juntos formaron una asociación. Escribieron cartas a los medios, organizaron protestas delante de los estudios y consiguieron reunirse con representantes del Ministerio de Cultura. Su argumento era sencillo: la voz de una persona es parte de su identidad, y nadie debería poder usarla sin su consentimiento.",
      "La película se estrenó con la voz artificial. Muchos espectadores no notaron la diferencia. Pero otros sí. En redes sociales empezaron a aparecer comentarios que decían que algo sonaba \"raro\", que la voz era perfecta pero fría, que faltaba algo difícil de explicar. Un crítico escribió que la inteligencia artificial había copiado la voz de Julián, pero no su alma.",
      "El caso de Julián se convirtió en un símbolo del debate sobre la inteligencia artificial y los derechos de los artistas. Un año después, el Parlamento aprobó una ley que obligaba a obtener el consentimiento explícito de un actor antes de usar su voz para entrenar programas de inteligencia artificial, y a pagarle por ello. Julián estuvo presente en la votación, en la tribuna de invitados.",
      "Hoy, Julián sigue doblando películas, aunque ya no las del famoso actor americano. Da clases en una escuela de doblaje y habla en conferencias sobre los derechos de los artistas. Cuando sus alumnos le preguntan si la inteligencia artificial acabará con su profesión, siempre responde lo mismo: —Una máquina puede aprender a sonar como tú. Lo que no puede aprender es por qué respiras antes de decir \"te quiero\".",
    ],
    questions: [
      {
        question: "How did Julián describe the art of dubbing?",
        options: ["As a simple technical job.", "Not as translating words, but emotions.", "As imitating the original actor exactly.", "As reading a script aloud."],
        correctIndex: 1,
        explanation:
          "\"Decía que doblar no era traducir palabras, sino emociones.\"",
      },
      {
        question: "What had the AI program been trained with?",
        options: ["The American actor's original voice.", "Many different actors' voices.", "Julián's recordings from the past thirty years.", "Recordings made specifically for the film."],
        correctIndex: 2,
        explanation:
          "\"El programa había sido entrenado con las grabaciones de Julián de los últimos treinta años.\"",
      },
      {
        question: "What did the critic write about the AI dubbing?",
        options: ["That the AI had copied Julián's voice, but not his soul.", "That it was better than the original.", "That no one noticed.", "That it was illegal."],
        correctIndex: 0,
        explanation:
          "\"La inteligencia artificial había copiado la voz de Julián, pero no su alma.\"",
      },
      {
        question: "What did the new law require?",
        options: ["Banning AI in films.", "Only human dubbing for Hollywood films.", "Paying a tax on AI use.", "Explicit consent and payment before using an actor's voice to train AI."],
        correctIndex: 3,
        explanation:
          "\"Obligaba a obtener el consentimiento explícito de un actor antes de usar su voz para entrenar programas... y a pagarle por ello.\"",
      },
    ],
  },
  {
    slug: "the-late-diagnosis",
    level: "B2",
    title: "El diagnóstico tardío",
    subtitle:
      "At forty-two, a woman discovers she has dyslexia after her son is diagnosed, and must reinterpret a lifetime of feeling stupid.",
    paragraphs: [
      "Durante toda su vida, Inmaculada había creído que era poco inteligente. En el colegio, los profesores decían que era vaga y distraída. Leía muy despacio, confundía letras, escribía con muchas faltas de ortografía y se le olvidaban las instrucciones largas. Suspendía los exámenes escritos aunque había estudiado durante horas. A los dieciséis años dejó los estudios, convencida de que \"no servía para estudiar\".",
      "Trabajó en una tienda de ropa, luego en una peluquería y finalmente abrió su propio salón de belleza, que con los años se convirtió en uno de los más populares de su ciudad, en Logroño. Era excelente tratando con los clientes, tenía un gran sentido estético y una memoria visual extraordinaria. Pero siempre escondía una vergüenza secreta: evitaba leer en voz alta y pedía a su marido que revisara cualquier documento importante.",
      "Cuando su hijo Daniel empezó primaria, los problemas se repitieron. El niño, que era despierto y creativo, tenía muchas dificultades con la lectura. Su tutora sugirió que lo evaluara una especialista. El diagnóstico fue claro: Daniel tenía dislexia, un trastorno del aprendizaje que afecta a la forma en que el cerebro procesa el lenguaje escrito y que no tiene nada que ver con la inteligencia.",
      "Mientras la especialista explicaba los síntomas de la dislexia, Inmaculada sintió que le hablaban de su propia vida. La confusión de letras, la lentitud al leer, la dificultad para seguir instrucciones escritas, la frustración. Al salir de la consulta, se quedó sentada en el coche durante media hora, sin poder arrancar. Luego pidió cita para ella misma.",
      "A los cuarenta y dos años, Inmaculada recibió el mismo diagnóstico que su hijo. Su primera reacción fue de alivio: no era tonta, nunca lo había sido. Pero después llegó la rabia. Pensó en todos los profesores que la habían llamado vaga, en los exámenes suspendidos, en la decisión de abandonar los estudios. ¿Cómo habría sido su vida si alguien lo hubiera detectado a tiempo?",
      "Durante un tiempo, Inmaculada se sintió consumida por esa pregunta. Su psicóloga le ayudó a darle la vuelta. Le hizo ver que, precisamente por haber tenido que buscar otras formas de aprender, había desarrollado habilidades extraordinarias: su memoria visual, su capacidad para leer a las personas, su creatividad. La dislexia no le había quitado solo cosas; también le había dado otras.",
      "Inmaculada decidió que su hijo no pasaría por lo mismo. Aprendió todo lo que pudo sobre la dislexia y colaboró con el colegio para adaptar los exámenes de Daniel: más tiempo, preguntas orales, textos con letra más grande. También empezó a contarle su propia historia, para que supiera que no estaba solo y que su dificultad no definía lo que era capaz de hacer.",
      "Dos años después, Inmaculada se matriculó en un curso de acceso a la universidad para mayores de veinticinco años. Con las adaptaciones adecuadas, aprobó con buena nota. Hoy estudia Psicopedagogía a distancia, a su ritmo, mientras sigue dirigiendo su salón. Quiere especializarse en la detección temprana de trastornos del aprendizaje. —No puedo recuperar los años perdidos —dice—, pero puedo evitar que otros niños los pierdan.",
    ],
    questions: [
      {
        question: "Why did Inmaculada leave school at sixteen?",
        options: ["She needed to work to support her family.", "She was convinced she \"wasn't good at studying.\"", "She moved to another city.", "She got married."],
        correctIndex: 1,
        explanation:
          "\"Dejó los estudios, convencida de que 'no servía para estudiar'.\"",
      },
      {
        question: "What led Inmaculada to seek her own diagnosis?",
        options: ["Her husband insisted.", "A customer suggested it.", "Hearing the specialist describe her son's dyslexia, she recognized her own life.", "She failed a driving test."],
        correctIndex: 2,
        explanation:
          "\"Mientras la especialista explicaba los síntomas de la dislexia, Inmaculada sintió que le hablaban de su propia vida.\"",
      },
      {
        question: "How did her psychologist help her reframe her dyslexia?",
        options: ["By showing her it had also given her strengths like visual memory, reading people and creativity.", "By telling her to forget the past.", "By prescribing medication.", "By suggesting she sue her former teachers."],
        correctIndex: 0,
        explanation:
          "\"La dislexia no le había quitado solo cosas; también le había dado otras\" -- visual memory, reading people, creativity.",
      },
      {
        question: "What does Inmaculada want to specialize in?",
        options: ["Hair styling education.", "Adult literacy.", "Child psychology in general.", "Early detection of learning disorders."],
        correctIndex: 3,
        explanation:
          "\"Quiere especializarse en la detección temprana de trastornos del aprendizaje.\"",
      },
    ],
  },
  {
    slug: "the-auction",
    level: "B2",
    title: "La subasta",
    subtitle:
      "Three siblings who haven't spoken in years must decide together what to do with their late mother's belongings before an estate auction.",
    paragraphs: [
      "Los tres hermanos Salcedo no se habían reunido en la misma habitación desde hacía nueve años. La última vez había sido en el funeral de su padre, y la discusión que estalló después, por un asunto de dinero que ninguno recordaba ya con claridad, los había separado. Ahora, tras la muerte de su madre, Elvira, estaban de nuevo en la vieja casa familiar de Cáceres, sentados en el mismo salón, sin mirarse.",
      "Su madre había dejado instrucciones precisas en su testamento: la casa debía venderse y el dinero repartirse a partes iguales. Pero añadía una condición curiosa: antes de vender los muebles y objetos en una subasta, los tres hermanos tenían que pasar juntos un fin de semana en la casa y elegir, de común acuerdo, qué cosas querían conservar. Si no se ponían de acuerdo en algo, ese objeto se subastaría.",
      "El sábado por la mañana empezaron a recorrer las habitaciones con una tensión que casi se podía tocar. Marta, la mayor, que era abogada en Madrid, quería terminar cuanto antes. Julio, el mediano, que vivía en Londres, parecía indiferente a todo. Y Sonia, la pequeña, que se había quedado en Cáceres y había cuidado a su madre durante su enfermedad, sentía un resentimiento que no se atrevía a expresar.",
      "Las primeras decisiones fueron fáciles: nadie quería los muebles del comedor ni la vajilla de porcelana. Pero en el dormitorio de la madre encontraron una caja de madera con cartas, fotos y dibujos infantiles. Había un dibujo de cada uno de ellos, hecho cuando eran pequeños, con una nota de su madre escrita detrás. En el de Julio decía: \"Hoy me ha dicho que quiere ser explorador y vivir lejos. Espero que vuelva de vez en cuando\".",
      "Julio se quedó mirando aquella nota durante mucho tiempo. Luego salió al patio sin decir nada. Marta lo siguió. Por primera vez en años, hablaron de verdad. Julio le confesó que se había ido a Londres, en parte, para huir de la sensación de no estar nunca a la altura de lo que sus padres esperaban. Marta le dijo que ella había sentido lo mismo, y que por eso se había refugiado en el trabajo.",
      "Por la noche, cenando los tres en la cocina, Sonia por fin dijo lo que llevaba tanto tiempo guardando: que se había sentido sola durante los dos años de la enfermedad de su madre, que ellos solo llamaban de vez en cuando, que nunca le preguntaron cómo estaba ella. Marta y Julio escucharon sin defenderse. Al final, Marta le pidió perdón, y Julio, que casi nunca lloraba, lloró.",
      "El domingo, las decisiones fueron distintas. Acordaron que Sonia se quedaría con el anillo de su madre y con su máquina de coser. Marta se llevaría los libros de recetas escritos a mano. Julio quiso el viejo mapamundi del despacho, donde de niño marcaba los lugares a los que soñaba viajar. Y decidieron que la caja de madera con los dibujos y las cartas no se repartiría: la guardaría Sonia, y cada año se reunirían en su casa para abrirla juntos.",
      "La subasta se celebró un mes después, y casi todo se vendió. Pero lo que la madre había conseguido con aquella condición extraña del testamento no tenía precio. Los tres hermanos entendieron que ella sabía perfectamente lo que hacía: no quería que decidieran qué objetos conservar, sino obligarlos a encontrarse otra vez. Desde entonces, cada noviembre, en el aniversario de su muerte, los tres se reúnen en Cáceres. Todavía discuten de vez en cuando, pero ya no dejan de hablarse.",
    ],
    questions: [
      {
        question: "What unusual condition did the mother include in her will?",
        options: ["The house could never be sold.", "The siblings had to spend a weekend together in the house and agree on what to keep before the auction.", "All the money had to go to charity.", "Sonia would inherit everything."],
        correctIndex: 1,
        explanation:
          "\"Los tres hermanos tenían que pasar juntos un fin de semana en la casa y elegir, de común acuerdo, qué cosas querían conservar.\"",
      },
      {
        question: "Why did Sonia feel resentment?",
        options: ["She received less money.", "Her siblings took the best furniture.", "She had cared for their mother alone during her illness while the others rarely called.", "She had wanted to live in London."],
        correctIndex: 2,
        explanation:
          "She felt \"sola durante los dos años de la enfermedad de su madre, que ellos solo llamaban de vez en cuando.\"",
      },
      {
        question: "What did Julio confess to Marta in the patio?",
        options: ["He moved to London partly to escape the feeling of never living up to his parents' expectations.", "He needed money.", "He was sick.", "He wanted to move back to Cáceres."],
        correctIndex: 0,
        explanation:
          "\"Se había ido a Londres, en parte, para huir de la sensación de no estar nunca a la altura de lo que sus padres esperaban.\"",
      },
      {
        question: "What did the siblings understand about their mother's intention?",
        options: ["She wanted the most money from the auction.", "She wanted Sonia to keep the house.", "She didn't trust them.", "She wanted to force them to reconnect, not just choose objects."],
        correctIndex: 3,
        explanation:
          "\"No quería que decidieran qué objetos conservar, sino obligarlos a encontrarse otra vez.\"",
      },
    ],
  },
  {
    slug: "return-to-buenos-aires",
    level: "B2",
    title: "El regreso a Buenos Aires",
    subtitle:
      "The daughter of Argentine exiles raised in Spain travels to Buenos Aires for the first time to deliver a letter her mother wrote but never sent.",
    paragraphs: [
      "Laura nació en Valencia en 1980, tres años después de que sus padres huyeran de Argentina durante la dictadura militar. Su padre había sido profesor universitario y su madre, periodista. Ambos habían sido amenazados por sus ideas políticas, y varios de sus amigos habían desaparecido. Llegaron a España con dos maletas y la esperanza de volver pronto. Nunca volvieron.",
      "En casa se hablaba de Argentina de una manera extraña, llena de nostalgia y de silencios. Laura creció oyendo tangos, comiendo empanadas en Navidad y escuchando a sus padres hablar con un acento que ella nunca tuvo. Pero cuando preguntaba por qué no volvían a visitar su país, la respuesta era siempre la misma: \"Algún día\". Ese día nunca llegó. Su padre murió en 2015 y su madre, en 2021.",
      "Entre los papeles de su madre, Laura encontró una carta que nunca había sido enviada, dirigida a una mujer llamada Graciela, con una dirección de Buenos Aires. En la carta, su madre le pedía perdón por haberse ido sin despedirse y le contaba que había tenido una hija. La fecha era de 1983, el año en que terminó la dictadura.",
      "Laura decidió viajar a Buenos Aires. Tenía cuarenta y dos años y nunca había estado allí. Al bajar del avión, le sorprendió una sensación extraña: todo le resultaba desconocido y, al mismo tiempo, familiar. El acento de la gente en la calle era el de sus padres. Las palabras que para ella habían sido siempre palabras de casa eran allí palabras de todos.",
      "Fue a la dirección de la carta, en el barrio de San Telmo. La casa seguía allí, aunque ahora era un pequeño hotel. La recepcionista no sabía nada de ninguna Graciela, pero el dueño, un hombre mayor, recordaba que la anterior propietaria se llamaba así y que se había mudado a un piso en el barrio de Palermo. Le dio un número de teléfono.",
      "Graciela tenía setenta y dos años. Cuando Laura la llamó y le dijo quién era, hubo un silencio largo al otro lado del teléfono. Luego, una voz temblorosa le dijo que fuera a verla inmediatamente. En su piso, Graciela le enseñó fotos de su madre con veinte años, riendo en una manifestación estudiantil, bailando en una fiesta, leyendo en un parque. Laura nunca había visto a su madre así, tan joven y tan libre.",
      "Graciela le contó que había sido la mejor amiga de su madre desde la infancia. Que la noche que sus padres tuvieron que huir, se escondieron en su casa antes de ir al aeropuerto. Y que ella nunca supo si habían llegado bien, porque durante años no recibió ninguna noticia. —Pensé que habían desaparecido como tantos otros —dijo—. Lloré por ellos durante años.",
      "Laura le entregó la carta que su madre nunca envió. Graciela la leyó en silencio, con las manos temblando. Al terminar, la abrazó con fuerza, como si abrazara a las dos a la vez. Laura se quedó en Buenos Aires tres semanas más de lo previsto. Visitó la universidad donde había enseñado su padre, la redacción del periódico donde había trabajado su madre y los lugares de las fotos. Cuando volvió a Valencia, entendió por fin los silencios de su casa: no eran olvido, sino una forma de proteger un dolor demasiado grande para ponerle palabras.",
    ],
    questions: [
      {
        question: "Why did Laura's parents leave Argentina?",
        options: ["For better jobs in Spain.", "They were threatened for their political ideas during the military dictatorship.", "To join family in Valencia.", "Because of an economic crisis."],
        correctIndex: 1,
        explanation:
          "\"Ambos habían sido amenazados por sus ideas políticas, y varios de sus amigos habían desaparecido.\"",
      },
      {
        question: "What did Laura find among her mother's papers?",
        options: ["A diary about the dictatorship.", "Plane tickets to Buenos Aires.", "An unsent letter to a woman named Graciela.", "A property deed."],
        correctIndex: 2,
        explanation:
          "\"Una carta que nunca había sido enviada, dirigida a una mujer llamada Graciela.\"",
      },
      {
        question: "What had Graciela believed for years?",
        options: ["That Laura's parents had disappeared like so many others.", "That they had moved to Mexico.", "That they were angry with her.", "That they had returned secretly."],
        correctIndex: 0,
        explanation:
          "\"Pensé que habían desaparecido como tantos otros. Lloré por ellos durante años.\"",
      },
      {
        question: "How did Laura finally understand the silences at home?",
        options: ["As a sign her parents had forgotten Argentina.", "As a lack of interest in their past.", "As anger toward Graciela.", "Not as forgetting, but as protecting a pain too great to put into words."],
        correctIndex: 3,
        explanation:
          "\"No eran olvido, sino una forma de proteger un dolor demasiado grande para ponerle palabras.\"",
      },
    ],
  },
  {
    slug: "the-remote-worker-in-the-village",
    level: "B2",
    title: "La nueva del pueblo",
    subtitle:
      "A software engineer moves to a tiny village to work remotely and is met with suspicion, until she finds a way to be useful beyond her laptop.",
    paragraphs: [
      "Después de la pandemia, Lidia, ingeniera informática en una empresa tecnológica de Madrid, descubrió que podía trabajar desde cualquier lugar con una buena conexión a internet. Cansada del ruido, los alquileres imposibles y las dos horas diarias de transporte, decidió mudarse a Valdelosa, un pueblo de Salamanca con ciento veinte habitantes que ofrecía casas rehabilitadas a precio reducido para atraer nuevos vecinos.",
      "La casa era preciosa, de piedra, con vistas a un valle lleno de almendros. Pero la acogida no fue la que Lidia esperaba. Los vecinos, casi todos mayores de sesenta años, la saludaban con educación pero con distancia. En el bar, las conversaciones se interrumpían cuando ella entraba. Una mujer le preguntó, sin mucha sutileza, cuánto tiempo pensaba quedarse \"antes de aburrirse y volver a la ciudad\".",
      "Lidia descubrió más tarde que no era la primera. En los últimos años, varios urbanitas habían llegado al pueblo atraídos por la idea de una vida tranquila, y se habían ido a los pocos meses, cuando llegó el primer invierno. Algunos habían comprado casas que luego dejaron vacías, lo que había hecho subir los precios para los jóvenes del pueblo. Los vecinos estaban cansados de ser el decorado romántico de la vida de otros.",
      "Durante los primeros meses, Lidia vivió prácticamente aislada. Trabajaba nueve horas al día frente al ordenador, paseaba sola por el campo y cenaba viendo series. Empezaba a preguntarse si había cometido un error. Hasta que, una tarde de enero, el alcalde, un hombre de setenta años llamado Evaristo, llamó a su puerta con un problema.",
      "El ayuntamiento tenía que presentar, antes de una semana, una solicitud online para recibir una ayuda europea de desarrollo rural. Sin esa ayuda, no podrían arreglar el tejado de la escuela ni mantener el consultorio médico. Pero el formulario era larguísimo, técnico y lleno de requisitos informáticos que nadie en el pueblo entendía. La secretaria del ayuntamiento, que venía solo dos días por semana, estaba de baja.",
      "Lidia pasó las cinco noches siguientes trabajando con Evaristo en el ayuntamiento. Rellenó los formularios, preparó los documentos y resolvió los problemas técnicos de la plataforma. Presentaron la solicitud una hora antes de que terminara el plazo. Evaristo, que no era un hombre de muchas palabras, le dio la mano y le dijo simplemente: —Gracias, vecina.",
      "La noticia se extendió por el pueblo rápidamente. En las semanas siguientes, empezaron a llamar a su puerta: una mujer que no sabía pedir cita médica por internet, un agricultor que necesitaba ayuda con la solicitud de las subvenciones de la cosecha, un señor que quería hacer videollamadas con su nieto en Alemania. Lidia decidió organizar un taller los sábados en el antiguo local de la escuela para enseñar a los vecinos a usar el móvil y el ordenador.",
      "La ayuda europea llegó en primavera, y con ella se arregló el tejado de la escuela. Lidia sigue viviendo en Valdelosa, ahora ya no como \"la nueva\", sino como \"la de los ordenadores\". Los sábados, el taller está siempre lleno. Y a cambio, los vecinos le han enseñado a cuidar un huerto, a hacer conservas y a distinguir las setas comestibles. Cuando sus antiguos compañeros de Madrid le preguntan si no echa de menos la ciudad, Lidia sonríe. —Aquí he aprendido algo que en Madrid nunca supe —les dice—: que para pertenecer a un lugar no basta con vivir en él. Hay que ser útil.",
    ],
    questions: [
      {
        question: "Why did Lidia move to Valdelosa?",
        options: ["She inherited a house there.", "She was tired of city noise, high rents and long commutes, and could work remotely.", "Her company opened an office there.", "She wanted to become a farmer."],
        correctIndex: 1,
        explanation:
          "\"Cansada del ruido, los alquileres imposibles y las dos horas diarias de transporte.\"",
      },
      {
        question: "Why were the villagers distant with her?",
        options: ["They didn't like women working with computers.", "She was rude to them.", "Previous city newcomers had left after a few months and raised house prices.", "She didn't speak the local dialect."],
        correctIndex: 2,
        explanation:
          "Several newcomers had left \"a los pocos meses\" and some bought houses left empty, \"lo que había hecho subir los precios para los jóvenes del pueblo.\"",
      },
      {
        question: "What problem did the mayor bring to Lidia?",
        options: ["An online application for a European rural development grant due within a week.", "A broken computer.", "A complaint about her noise.", "A request to leave the village."],
        correctIndex: 0,
        explanation:
          "\"El ayuntamiento tenía que presentar, antes de una semana, una solicitud online para recibir una ayuda europea.\"",
      },
      {
        question: "What does Lidia say she learned in the village?",
        options: ["That rural life is boring.", "That remote work is difficult.", "That villages need more technology.", "That to belong to a place it's not enough to live there; you have to be useful."],
        correctIndex: 3,
        explanation:
          "\"Para pertenecer a un lugar no basta con vivir en él. Hay que ser útil.\"",
      },
    ],
  },
  {
    slug: "the-referee",
    level: "B2",
    title: "El árbitro",
    subtitle:
      "A young referee makes a controversial call in a decisive match between two rival towns and faces the consequences, including within his own family.",
    paragraphs: [
      "Gabriel tenía veintitrés años y llevaba cuatro años arbitrando partidos de fútbol regional en Andalucía. Soñaba con llegar algún día a la Primera División, y sus evaluaciones eran excelentes. Aquel domingo de mayo le asignaron el partido más importante de la temporada en su categoría: el último encuentro de liga entre dos pueblos vecinos, Villanueva y Castilblanco, rivales desde hacía generaciones. El que ganara, o el mejor clasificado en caso de empate, subiría de categoría.",
      "El problema era que Gabriel había nacido y crecido en Villanueva. Su padre había jugado en el equipo durante diez años, y su tío era ahora el presidente del club. Gabriel informó de este conflicto a la federación, pero le respondieron que no había otros árbitros disponibles y que confiaban en su profesionalidad. Su familia, en cambio, estaba encantada: \"Por fin tenemos a alguien de los nuestros\", decía su tío.",
      "El estadio estaba lleno. Durante el partido, el ambiente fue tenso pero correcto. En el minuto noventa, con el marcador empatado a uno, un jugador de Villanueva cayó en el área de Castilblanco. Todo el estadio pidió penalti. Gabriel estaba a pocos metros de la jugada y la vio con claridad: el delantero de Villanueva se había tirado sin que nadie lo tocara.",
      "Gabriel tardó apenas un segundo en decidir, aunque le pareció una eternidad. No pitó penalti. Además, le mostró tarjeta amarilla al jugador de Villanueva por simular una falta. El estadio estalló en insultos. El partido terminó en empate, lo que significaba que Castilblanco, con mejor diferencia de goles, subía de categoría. Villanueva se quedaba otro año más en la misma división.",
      "Esa noche, las redes sociales del pueblo se llenaron de mensajes contra Gabriel. Lo llamaban traidor, vendido, cobarde. Algunos aseguraban que lo habían sobornado. Su tío no le cogió el teléfono. Pero lo que más le dolió fue la reacción de su padre, que, en la cena familiar del domingo siguiente, le dijo sin mirarlo: —Podías haber tenido dudas. Nadie te habría culpado.",
      "Gabriel le respondió que no había tenido ninguna duda. Que lo había visto perfectamente y que, precisamente porque era de Villanueva, no podía permitirse ni una sombra de favoritismo. —Si hubiera pitado ese penalti —dijo—, habría ganado nuestro pueblo el partido, pero yo habría perdido algo que no se recupera. Su padre se levantó de la mesa sin decir nada.",
      "Una semana después, un aficionado publicó en internet un vídeo grabado con el móvil desde la grada. En él se veía, con total claridad, que el jugador de Villanueva se había dejado caer sin ningún contacto. El vídeo se hizo viral en la región. Varios periódicos deportivos elogiaron la decisión de Gabriel y la federación lo propuso para ascender de categoría como árbitro.",
      "Semanas después, el propio jugador que había simulado la falta, un chico de diecinueve años, llamó a Gabriel para pedirle perdón. Le confesó que se había tirado por la presión, pensando que un árbitro del pueblo no se atrevería a no pitar. Poco a poco, la relación con su padre también mejoró. El día que Gabriel arbitró su primer partido en una categoría nacional, su padre estaba en la grada. Al terminar, bajó al vestuario y le dijo algo que Gabriel nunca olvidará: —Estoy orgulloso de ti. No por lo lejos que has llegado, sino por cómo lo has hecho.",
    ],
    questions: [
      {
        question: "What conflict of interest did Gabriel have?",
        options: ["He had played for Castilblanco.", "He was from Villanueva, his father had played there and his uncle was club president.", "He had been paid by one team.", "He was friends with the Castilblanco players."],
        correctIndex: 1,
        explanation:
          "\"Gabriel había nacido y crecido en Villanueva. Su padre había jugado en el equipo... y su tío era ahora el presidente del club.\"",
      },
      {
        question: "What did Gabriel decide in the 90th minute?",
        options: ["He awarded a penalty to Villanueva.", "He ended the game early.", "He didn't award the penalty and booked the Villanueva player for diving.", "He sent off a Castilblanco defender."],
        correctIndex: 2,
        explanation:
          "\"No pitó penalti. Además, le mostró tarjeta amarilla al jugador de Villanueva por simular una falta.\"",
      },
      {
        question: "What changed public opinion about Gabriel's decision?",
        options: ["A fan's phone video clearly showing the player fell without contact.", "The federation's official statement.", "His uncle's public apology.", "A TV interview Gabriel gave."],
        correctIndex: 0,
        explanation:
          "\"Un aficionado publicó en internet un vídeo... se veía, con total claridad, que el jugador... se había dejado caer sin ningún contacto.\"",
      },
      {
        question: "What did his father finally tell him?",
        options: ["That he should have awarded the penalty.", "That he should quit refereeing.", "That Villanueva forgave him.", "That he was proud of him, not for where he got to but for how."],
        correctIndex: 3,
        explanation:
          "\"Estoy orgulloso de ti. No por lo lejos que has llegado, sino por cómo lo has hecho.\"",
      },
    ],
  },
  {
    slug: "the-school-cook",
    level: "B2",
    title: "La cocinera del comedor",
    subtitle:
      "A school cook defies a catering company's cost-cutting menu and sparks a movement among parents to change what children eat.",
    paragraphs: [
      "Maribel llevaba dieciocho años trabajando como cocinera en el comedor de un colegio público de Sevilla. Durante la mayor parte de ese tiempo, había cocinado ella misma los menús: lentejas, cocido, pescado a la plancha, verduras frescas del mercado. Los niños la adoraban, y los padres decían que el comedor era una de las mejores cosas del colegio.",
      "Todo cambió cuando la administración decidió externalizar el servicio de comedor a una gran empresa de catering. A partir de entonces, la comida llegaba cada mañana en bandejas de plástico, precocinada en una planta industrial a cincuenta kilómetros. El trabajo de Maribel se redujo a calentarla y servirla. Los menús incluían más fritos, más procesados y menos verduras frescas.",
      "Maribel observaba cómo los niños dejaban la mitad de la comida en el plato. Algunos le decían que la comida \"sabía a nada\". Varios padres empezaron a quejarse de que sus hijos llegaban a casa con hambre. Maribel intentó hablar con la empresa, pero le respondieron que los menús cumplían todos los requisitos nutricionales mínimos y que ella no tenía autoridad para cuestionarlos.",
      "Un lunes, Maribel tomó una decisión arriesgada. Llegó al colegio a las seis de la mañana, dos horas antes de lo habitual, con bolsas de verduras que había comprado con su propio dinero. Preparó una ensalada fresca y un gazpacho casero para acompañar el menú de la empresa. Los niños se lo comieron todo. Durante tres semanas, repitió lo mismo cada día.",
      "La empresa se enteró y le envió una amonestación por escrito. Le recordaron que no podía servir alimentos que no hubieran pasado por sus controles de calidad y que, si continuaba, podría ser despedida. Maribel dejó de hacerlo, pero la historia ya se había extendido entre los padres. Una madre, Encarna, que era nutricionista, decidió investigar.",
      "Encarna analizó los menús de la empresa durante un mes y elaboró un informe detallado. Aunque técnicamente cumplían los requisitos mínimos, el porcentaje de alimentos ultraprocesados era muy alto y las raciones de fruta y verdura, escasas. Presentó el informe en una reunión del consejo escolar, a la que asistieron más de cien padres. Maribel, invitada por los padres, contó su experiencia.",
      "El caso llegó a la prensa local y, poco después, a la televisión. Otros colegios de la ciudad descubrieron que tenían el mismo problema. Las asociaciones de padres se unieron y presentaron una propuesta al gobierno regional: que los contratos de comedor exigieran un mínimo de productos frescos y de proximidad, y que se permitiera cocinar en los colegios que tuvieran cocina propia.",
      "Dos años después, la propuesta se convirtió en ley. El colegio de Maribel recuperó su cocina, y ella volvió a preparar la comida desde cero, con productos de agricultores de la zona. Ahora colabora también con un programa que forma a cocineros de otros comedores escolares. —Yo solo quería que los niños comieran bien —dice—. No pensé que un gazpacho pudiera cambiar tantas cosas.",
    ],
    questions: [
      {
        question: "How did Maribel's job change after outsourcing?",
        options: ["She was promoted to manager.", "She was reduced to reheating and serving precooked food.", "She had to cook for more schools.", "She was fired immediately."],
        correctIndex: 1,
        explanation:
          "\"El trabajo de Maribel se redujo a calentarla y servirla.\"",
      },
      {
        question: "What risky decision did Maribel make?",
        options: ["She refused to serve the company's food.", "She went on strike.", "She came in early with vegetables bought with her own money to make fresh salad and gazpacho.", "She called the newspapers."],
        correctIndex: 2,
        explanation:
          "\"Llegó al colegio a las seis... con bolsas de verduras que había comprado con su propio dinero.\"",
      },
      {
        question: "What did Encarna's report find?",
        options: ["The menus met minimums, but had a high share of ultra-processed foods and few fruits and vegetables.", "The food was contaminated.", "The company was overcharging the school.", "The children were allergic to the food."],
        correctIndex: 0,
        explanation:
          "\"Aunque técnicamente cumplían los requisitos mínimos, el porcentaje de alimentos ultraprocesados era muy alto y las raciones de fruta y verdura, escasas.\"",
      },
      {
        question: "What did the new law require?",
        options: ["Banning catering companies.", "Free meals for all students.", "Vegetarian menus.", "A minimum of fresh, local products, and allowing cooking in schools with their own kitchens."],
        correctIndex: 3,
        explanation:
          "\"Que los contratos de comedor exigieran un mínimo de productos frescos y de proximidad, y que se permitiera cocinar en los colegios que tuvieran cocina propia.\"",
      },
    ],
  },
  {
    slug: "the-museum-night-guard",
    level: "B2",
    title: "El vigilante nocturno",
    subtitle:
      "A night guard at an art museum, who never finished school, becomes an unexpected expert on the paintings he watches over.",
    paragraphs: [
      "Mariano empezó a trabajar como vigilante nocturno en un museo de bellas artes de Bilbao a los cuarenta y cinco años, después de perder su empleo en una fábrica que cerró durante la crisis. No sabía nada de arte. Había dejado el colegio a los catorce años para trabajar, y la única vez que había entrado en un museo fue en una excursión escolar de la que solo recordaba el autobús.",
      "El trabajo era sencillo y solitario: recorrer las salas cada hora con una linterna, vigilar las cámaras de seguridad y comprobar que todo estaba en orden. Las primeras semanas, las noches se le hacían interminables. Para combatir el aburrimiento, empezó a detenerse delante de los cuadros durante sus rondas. Al principio, solo miraba los que le parecían bonitos.",
      "Una noche, se quedó un buen rato frente a un retrato del siglo XVII de una mujer con un vestido negro. Algo en su mirada le inquietaba: parecía triste y desafiante al mismo tiempo. Al día siguiente, en su casa, buscó información sobre el cuadro en internet. Descubrió que la mujer había sido una noble acusada injustamente de brujería, y que el pintor la había retratado poco antes de su juicio.",
      "Aquella historia le abrió una puerta. Mariano empezó a investigar cada cuadro que le llamaba la atención. Sacaba libros de la biblioteca municipal, veía documentales y leía sobre técnicas de pintura. Por la noche, con su linterna, observaba los detalles que había leído durante el día: una firma escondida, una pincelada, un objeto simbólico en una esquina. El museo vacío se convirtió en su aula privada.",
      "Durante seis años, Mariano acumuló un conocimiento enorme, aunque nadie lo sabía. Hasta que, una mañana, al terminar su turno, escuchó a una guía explicar a un grupo de turistas un cuadro de un pintor vasco. La guía confundió al personaje retratado con otro. Mariano, sin poder evitarlo, la corrigió con timidez, explicando la historia real del retrato con todo detalle.",
      "La guía, en lugar de molestarse, le preguntó cómo sabía todo eso. Mariano le contó sus noches en el museo. La guía habló con la directora del departamento educativo, que quiso conocerlo. Tras una larga conversación, le propuso algo que Mariano nunca habría imaginado: organizar unas visitas nocturnas especiales al museo, guiadas por él, contando las historias de los cuadros tal como él las había descubierto.",
      "Las \"Noches con Mariano\" se convirtieron en uno de los programas más populares del museo. La gente hacía cola para escuchar a aquel antiguo obrero que hablaba de arte con un lenguaje sencillo, apasionado y lleno de humor, sin la distancia académica que muchos visitantes sentían en las visitas tradicionales. Muchos de los asistentes eran personas que, como él, nunca se habían sentido invitadas a un museo.",
      "A los cincuenta y ocho años, Mariano obtuvo el título de educación secundaria para adultos, y ahora está matriculado en un curso de Historia del Arte a distancia. Sigue haciendo algunas rondas nocturnas, porque dice que es cuando mejor se entiende con los cuadros. —Durante años pensé que el arte no era para gente como yo —dice—. Resulta que solo necesitaba que alguien apagara las luces y me dejara mirar con calma.",
    ],
    questions: [
      {
        question: "Why did Mariano start looking at the paintings?",
        options: ["His boss required it.", "To fight boredom during his long night rounds.", "He was an art student.", "A guide asked him to study them."],
        correctIndex: 1,
        explanation:
          "\"Para combatir el aburrimiento, empezó a detenerse delante de los cuadros durante sus rondas.\"",
      },
      {
        question: "What did Mariano discover about the portrait of the woman in black?",
        options: ["It was a fake.", "It had been stolen.", "She was a noblewoman unjustly accused of witchcraft, painted shortly before her trial.", "She was the painter's wife."],
        correctIndex: 2,
        explanation:
          "\"La mujer había sido una noble acusada injustamente de brujería, y... el pintor la había retratado poco antes de su juicio.\"",
      },
      {
        question: "What revealed Mariano's knowledge to the museum staff?",
        options: ["He corrected a guide who misidentified the subject of a painting.", "He wrote a book.", "He won a TV quiz.", "He found a hidden signature."],
        correctIndex: 0,
        explanation:
          "\"La guía confundió al personaje retratado con otro. Mariano... la corrigió con timidez.\"",
      },
      {
        question: "Why were \"Noches con Mariano\" so popular?",
        options: ["They were free.", "They included dinner.", "Famous artists attended.", "He spoke about art simply, passionately and with humor, without academic distance."],
        correctIndex: 3,
        explanation:
          "He \"hablaba de arte con un lenguaje sencillo, apasionado y lleno de humor, sin la distancia académica.\"",
      },
    ],
  },
  {
    slug: "crossing-with-my-father",
    level: "B2",
    title: "La travesía",
    subtitle:
      "A woman agrees to sail across the Atlantic with her estranged father, a trip he has dreamed of all his life, knowing it may be their last chance.",
    paragraphs: [
      "Durante toda su infancia, Paula oyó hablar a su padre de la misma aventura: cruzar el Atlántico en velero, desde las Canarias hasta el Caribe, como habían hecho los grandes navegantes. Tomás había sido pescador en Lanzarote y tenía un pequeño velero en el que llevaba a su hija a navegar los domingos. Pero la travesía nunca llegaba: siempre había una razón para aplazarla.",
      "Cuando Paula tenía quince años, sus padres se divorciaron de forma amarga. Tomás se fue a vivir al otro extremo de la isla, y la relación entre padre e hija se fue enfriando hasta convertirse en llamadas breves por los cumpleaños. Paula estudió en Madrid, se hizo arquitecta, y durante casi veinte años apenas lo vio. Tenía la sensación de que él había elegido el mar antes que a su familia.",
      "Un día de septiembre, a sus treinta y ocho años, recibió una llamada de su padre. Tenía sesenta y nueve años y le acababan de diagnosticar una enfermedad degenerativa que, en uno o dos años, le impediría navegar. Había decidido hacer la travesía ese invierno, antes de que fuera demasiado tarde. Y le preguntaba, con una voz que ella casi no reconoció, si quería acompañarlo.",
      "Paula tardó una semana en responder. Tenía un trabajo exigente, una vida organizada, y no sabía si podría pasar tres semanas encerrada en un barco de doce metros con un hombre al que casi no conocía. Pero algo en aquella llamada la había removido. Pidió un mes de permiso en el estudio de arquitectura y voló a Lanzarote.",
      "Salieron de Arrecife a finales de noviembre. Los primeros días fueron difíciles: Paula se mareaba, discutían por tonterías y los silencios eran incómodos. Pero el mar no deja espacio para evitar a nadie. Hacían turnos de guardia por la noche, compartían las tareas y, poco a poco, empezaron a hablar. Primero de cosas prácticas, luego de recuerdos, y finalmente de lo que nunca se habían dicho.",
      "Una noche, en mitad del océano, con un cielo cubierto de estrellas, Tomás le confesó que se había ido de casa porque se sentía un fracasado, incapaz de dar a su familia la vida que merecía. Que había pensado que Paula estaría mejor sin él. Que había escrito decenas de cartas que nunca envió. Paula, por primera vez, le dijo lo que había sentido: que durante años había pensado que no era lo suficientemente importante para él.",
      "En el decimoquinto día, una tormenta los sorprendió. Durante doce horas, lucharon juntos contra el viento y las olas. Tomás, cuyas manos ya temblaban por la enfermedad, le daba instrucciones y Paula las ejecutaba. Al amanecer, cuando la tormenta pasó, se miraron agotados y empapados, y se echaron a reír. Paula sintió que, en aquellas doce horas, habían recuperado años de confianza perdida.",
      "Llegaron a Martinica a los veintidós días. Tomás lloró al ver la costa, y Paula lloró al verlo llorar. Dos años después, él ya no puede navegar, pero Paula lo visita cada mes en Lanzarote. Juntos restauran el viejo velero de los domingos, que ella piensa usar para enseñar a navegar a su propia hija. —El mar no fue lo que me quitó a mi padre —dice Paula—. Fue lo que me lo devolvió.",
    ],
    questions: [
      {
        question: "Why did the relationship between Paula and her father cool?",
        options: ["He moved to the Caribbean.", "After a bitter divorce, he moved to the other end of the island and contact was reduced to brief birthday calls.", "She disapproved of his sailing.", "He remarried."],
        correctIndex: 1,
        explanation:
          "After the divorce \"Tomás se fue a vivir al otro extremo de la isla, y la relación... se fue enfriando hasta convertirse en llamadas breves por los cumpleaños.\"",
      },
      {
        question: "Why did Tomás decide to make the crossing that winter?",
        options: ["He had finally saved enough money.", "Paula asked him to.", "He had been diagnosed with a degenerative disease that would soon stop him sailing.", "He wanted to move to the Caribbean."],
        correctIndex: 2,
        explanation:
          "\"Le acababan de diagnosticar una enfermedad degenerativa que... le impediría navegar.\"",
      },
      {
        question: "What did Tomás confess one night at sea?",
        options: ["He had left because he felt like a failure and thought Paula would be better off without him.", "He had another family.", "He had never loved sailing.", "He regretted asking her to come."],
        correctIndex: 0,
        explanation:
          "\"Se había ido de casa porque se sentía un fracasado... Que había pensado que Paula estaría mejor sin él.\"",
      },
      {
        question: "What does Paula say about the sea at the end?",
        options: ["That she will never sail again.", "That it's too dangerous.", "That it took her father away.", "That it wasn't what took her father away, but what gave him back."],
        correctIndex: 3,
        explanation:
          "\"El mar no fue lo que me quitó a mi padre. Fue lo que me lo devolvió.\"",
      },
    ],
  },
  {
    slug: "the-witness",
    level: "B2",
    title: "La testigo",
    subtitle:
      "A woman witnesses a hit-and-run and recognizes the driver as her neighbor, a respected man in the community.",
    paragraphs: [
      "Eran las once y media de la noche de un jueves de febrero cuando Rosario, que volvía caminando a casa después de su turno en una residencia de ancianos, vio cómo un coche gris atropellaba a un ciclista en un cruce de su barrio, en las afueras de Valladolid. El coche frenó durante un segundo y luego aceleró y desapareció por una calle lateral. El ciclista, un chico joven, quedó tendido en el asfalto.",
      "Rosario corrió hacia él, llamó a emergencias y se quedó a su lado hasta que llegó la ambulancia. El chico estaba consciente pero tenía una pierna rota y una herida en la cabeza. Cuando la policía le preguntó si había visto el coche, Rosario dudó un momento antes de responder. Porque lo había visto perfectamente. Y había reconocido al conductor.",
      "Era don Aurelio Montero, su vecino del tercero. Un hombre de sesenta y cinco años, médico jubilado, presidente de la comunidad de vecinos y una de las personas más respetadas del barrio. Había atendido gratis a medio edificio durante años, incluido el propio hijo de Rosario cuando tuvo una neumonía siendo pequeño. Rosario le dijo a la policía que estaba oscuro y que no había podido ver bien la matrícula.",
      "Esa noche no pudo dormir. Pensaba en el chico herido, que según supo después se llamaba Íker y tenía diecinueve años, y en su familia. Pero también pensaba en don Aurelio, en todo lo que había hecho por ella, en que quizás no se había dado cuenta de lo que había pasado, o en que tal vez se había asustado. Buscaba cualquier explicación que le permitiera no tener que denunciarlo.",
      "Al día siguiente, vio el coche gris de don Aurelio en el garaje del edificio. Tenía un golpe en la parte delantera derecha y el faro roto. Don Aurelio no apareció en todo el día. Por la tarde, Rosario se enteró por las noticias locales de que Íker había tenido que ser operado y que tardaría meses en volver a caminar con normalidad. La familia pedía la colaboración ciudadana para encontrar al conductor.",
      "Rosario decidió hablar primero con don Aurelio. Llamó a su puerta. Él abrió, pálido, con los ojos rojos. Antes de que ella dijera nada, él le preguntó si lo había visto. Rosario asintió. Don Aurelio se sentó en una silla del recibidor y se tapó la cara con las manos. Le confesó que había bebido dos copas de vino en una cena, que el chico apareció de repente, y que el pánico le hizo huir.",
      "—Tiene que entregarse —le dijo Rosario con suavidad pero con firmeza—. Si no lo hace usted, lo tendré que hacer yo. Don Aurelio le pidió un día para pensarlo, para hablar con su familia. Rosario aceptó, aunque sabía que aquel día sería el más largo de su vida. Tenía miedo de que él se echara atrás, y también miedo de lo que dirían los vecinos si se sabía que ella lo había denunciado.",
      "A la mañana siguiente, don Aurelio se presentó en la comisaría acompañado de su abogado. Fue juzgado por omisión del deber de socorro y conducción bajo los efectos del alcohol, y condenado a una pena que cumplió sin entrar en prisión, además de pagar una indemnización a la familia de Íker. Algunos vecinos dejaron de saludar a Rosario, porque sospechaban que ella había tenido algo que ver. Otros, en cambio, le dieron las gracias en silencio. Meses después, Íker, ya recuperado, fue a visitarla para agradecerle que se quedara a su lado aquella noche. Rosario nunca le contó lo difícil que había sido lo que vino después.",
    ],
    questions: [
      {
        question: "What did Rosario initially tell the police?",
        options: ["The driver's name.", "That it was dark and she couldn't see the license plate well.", "That she hadn't seen anything.", "That the cyclist caused the accident."],
        correctIndex: 1,
        explanation:
          "\"Rosario le dijo a la policía que estaba oscuro y que no había podido ver bien la matrícula.\"",
      },
      {
        question: "Why was it so hard for Rosario to report don Aurelio?",
        options: ["He was her landlord.", "He had threatened her.", "He was a respected neighbor who had helped many people, including her son.", "She wasn't sure it was him."],
        correctIndex: 2,
        explanation:
          "He was \"una de las personas más respetadas del barrio\" and had treated \"el propio hijo de Rosario cuando tuvo una neumonía.\"",
      },
      {
        question: "What did don Aurelio confess?",
        options: ["He had drunk two glasses of wine, the cyclist appeared suddenly, and he fled in panic.", "He had done it on purpose.", "Someone else was driving his car.", "He didn't notice hitting anyone."],
        correctIndex: 0,
        explanation:
          "\"Había bebido dos copas de vino... el chico apareció de repente, y... el pánico le hizo huir.\"",
      },
      {
        question: "How did the neighbors react afterward?",
        options: ["They all thanked Rosario publicly.", "They elected Rosario president of the community.", "They didn't find out what happened.", "Some stopped greeting her, while others quietly thanked her."],
        correctIndex: 3,
        explanation:
          "\"Algunos vecinos dejaron de saludar a Rosario... Otros, en cambio, le dieron las gracias en silencio.\"",
      },
    ],
  },
  {
    slug: "the-market-stall",
    level: "B2",
    title: "El puesto número catorce",
    subtitle:
      "A fishmonger in a traditional market that is being turned into a gourmet food hall must choose between selling out and holding on.",
    paragraphs: [
      "El puesto número catorce del Mercado de San Lorenzo, en el centro de Madrid, vendía pescado fresco desde 1952. Lo había abierto el abuelo de Concha, lo había llevado después su madre, y desde hacía veinticinco años era ella quien se levantaba cada día a las cuatro de la mañana para ir a la lonja y elegir el mejor género. Sus clientes eran, en su mayoría, vecinos del barrio de toda la vida: jubilados, familias, restaurantes pequeños.",
      "Pero el barrio estaba cambiando. Los pisos antiguos se convertían en apartamentos turísticos, los alquileres se habían duplicado y muchos de sus clientes habituales se habían tenido que mudar a las afueras. En el mercado, varios puestos tradicionales habían cerrado y en su lugar abrían barras de vinos, ostras y comida gourmet que atraían a turistas y jóvenes con dinero.",
      "Un día, un inversor que estaba comprando varios puestos del mercado para convertirlos en un gran espacio gastronómico se acercó a Concha con una oferta. Le ofrecía una cantidad de dinero que ella nunca había imaginado: suficiente para jubilarse cómodamente a los cincuenta y ocho años y ayudar a sus dos hijos a comprar un piso. Le daba un mes para decidir.",
      "Concha estaba cansada. El trabajo era duro, las ventas habían bajado y ninguno de sus hijos quería seguir con el negocio. Su hija, que era enfermera, le decía que aceptara, que ya había trabajado bastante. Pero cada vez que imaginaba el puesto convertido en una barra de ostras para turistas, sentía que traicionaba algo difícil de explicar.",
      "Durante aquel mes, Concha prestó más atención que nunca a sus clientes. Estaba doña Pura, de noventa años, que venía cada viernes a comprar una sola merluza pequeña y se quedaba charlando media hora porque vivía sola. Estaba el dueño de un bar humilde de la esquina, que dependía de su pescado barato para el menú del día. Estaba una familia de Senegal que había encontrado en su puesto el pescado que les recordaba a su país.",
      "Una tarde, doña Pura le preguntó si era verdad que iba a cerrar. Concha no supo mentirle. La anciana se quedó callada y luego le dijo: —Cuando cierre usted, yo ya no tendré a dónde ir los viernes. Aquella frase la acompañó durante días. Concha comprendió que su puesto no era solo un negocio; era uno de los pocos lugares que quedaban en el barrio donde la gente se conocía por su nombre.",
      "Concha rechazó la oferta. Pero sabía que no bastaba con resistir; tenía que adaptarse. Con la ayuda de su hijo, que era diseñador, renovó el puesto sin perder su esencia. Empezó a ofrecer pequeñas degustaciones de pescado a la plancha los sábados, lo que atrajo a turistas y a jóvenes, pero mantuvo los precios de siempre para los clientes del barrio. Organizó, junto con otros comerciantes tradicionales, una asociación para defender el carácter popular del mercado.",
      "Hoy, el Mercado de San Lorenzo es una mezcla extraña de lo nuevo y lo antiguo: barras gourmet junto a puestos de toda la vida. El puesto número catorce sigue allí. Los sábados se llena de turistas que prueban sardinas a la plancha, pero los viernes por la mañana sigue estando doña Pura, con su merluza pequeña y su media hora de conversación. —No he ganado tanto dinero como me ofrecían —dice Concha—, pero cada día sé para qué me levanto a las cuatro de la mañana.",
    ],
    questions: [
      {
        question: "How was the neighborhood changing?",
        options: ["It was becoming more industrial.", "Old flats were turning into tourist apartments, rents doubled and longtime residents had to move away.", "New schools were opening.", "The market was being demolished."],
        correctIndex: 1,
        explanation:
          "\"Los pisos antiguos se convertían en apartamentos turísticos, los alquileres se habían duplicado y muchos de sus clientes habituales se habían tenido que mudar.\"",
      },
      {
        question: "Why was Concha tempted to accept the offer?",
        options: ["She was ill.", "She wanted to move abroad.", "She was tired, sales had dropped, neither child wanted the business, and the money would let her retire.", "The inspector forced her."],
        correctIndex: 2,
        explanation:
          "\"Concha estaba cansada. El trabajo era duro, las ventas habían bajado y ninguno de sus hijos quería seguir con el negocio.\"",
      },
      {
        question: "What did doña Pura's words make Concha understand?",
        options: ["That her stall was one of the few places where people still knew each other by name.", "That she should raise her prices.", "That tourists were ruining the market.", "That she needed to sell quickly."],
        correctIndex: 0,
        explanation:
          "\"Su puesto no era solo un negocio; era uno de los pocos lugares que quedaban en el barrio donde la gente se conocía por su nombre.\"",
      },
      {
        question: "How did Concha adapt her stall?",
        options: ["She turned it into an oyster bar.", "She raised all prices for tourists.", "She sold it to her son.", "She offered Saturday tastings for new visitors while keeping usual prices for locals."],
        correctIndex: 3,
        explanation:
          "She offered \"pequeñas degustaciones de pescado a la plancha los sábados\" but \"mantuvo los precios de siempre para los clientes del barrio.\"",
      },
    ],
  },
  {
    slug: "the-seed-library",
    level: "B2",
    title: "La biblioteca de semillas",
    subtitle:
      "A librarian in a rural town creates a library that lends seeds instead of books, rescuing local vegetable varieties from extinction.",
    paragraphs: [
      "Montserrat era bibliotecaria en un pueblo del interior de Cataluña desde hacía quince años. Su biblioteca era pequeña y cada vez recibía menos visitas: los jóvenes se habían ido a la ciudad y los mayores preferían la televisión. Montserrat organizaba clubes de lectura y actividades infantiles, pero sentía que la biblioteca perdía poco a poco su sentido en el pueblo.",
      "Un día, mientras ayudaba a su vecino Jaume, un agricultor de ochenta años, a buscar información en internet, él le contó algo que la dejó pensativa. Le dijo que el tomate que su familia cultivaba desde hacía generaciones, una variedad local de color rosado y sabor intenso, estaba a punto de desaparecer. Él era el último del pueblo que guardaba sus semillas, y ninguno de sus hijos se dedicaba al campo.",
      "Montserrat investigó y descubrió que no era un caso aislado. En las últimas décadas, cientos de variedades locales de frutas y verduras habían desaparecido en España, sustituidas por semillas comerciales más productivas pero con menos sabor y menos adaptadas al clima de cada zona. Con cada agricultor mayor que moría, se perdía también un conocimiento acumulado durante siglos.",
      "Leyendo sobre el tema, Montserrat encontró una idea que se había puesto en marcha en algunas bibliotecas de Estados Unidos: las bibliotecas de semillas. Funcionaban como una biblioteca normal, pero en lugar de libros, prestaban semillas. Los usuarios se llevaban semillas gratis, las plantaban, y al final de la temporada devolvían una parte de las semillas de las plantas que habían cultivado.",
      "Montserrat propuso la idea al ayuntamiento, que aceptó con escepticismo. Consiguió unos viejos cajones de madera de una antigua ferretería y los instaló en una esquina de la biblioteca. Luego empezó a visitar a los agricultores mayores del pueblo y de los alrededores, pidiéndoles que donaran semillas de sus variedades tradicionales y que le contaran su historia.",
      "Al principio, muchos desconfiaban. Algunos no entendían qué tenía que ver una biblioteca con el campo. Pero cuando Jaume donó sus semillas de tomate rosado y contó a los demás por qué lo hacía, otros lo siguieron. En pocos meses, la biblioteca tenía semillas de más de ochenta variedades locales: judías, pimientos, calabazas, lechugas, melones. Montserrat grababa las explicaciones de cada agricultor sobre cómo cultivarlas.",
      "La biblioteca empezó a llenarse de gente. Llegaban jóvenes del pueblo interesados en cultivar huertos, familias de la ciudad que pasaban los fines de semana en sus segundas residencias, e incluso restaurantes que buscaban productos con sabor auténtico. Las escuelas de la comarca empezaron a organizar visitas. Montserrat creó un pequeño huerto demostrativo en el patio trasero de la biblioteca.",
      "Jaume murió dos años después, pero su tomate rosado sigue vivo en decenas de huertos de la comarca. En el cajón de la biblioteca donde se guardan sus semillas hay una etiqueta con su nombre y una frase que él dijo en su grabación: \"Una semilla es un libro que se escribe cada año\". Montserrat dice que nunca imaginó que su biblioteca volvería a ser el corazón del pueblo gracias a algo que no se lee, sino que se planta.",
    ],
    questions: [
      {
        question: "What worried Jaume about his family's tomato?",
        options: ["It had a disease.", "He was the last person in town saving its seeds and none of his children farmed.", "It wasn't selling well.", "The government banned it."],
        correctIndex: 1,
        explanation:
          "\"Él era el último del pueblo que guardaba sus semillas, y ninguno de sus hijos se dedicaba al campo.\"",
      },
      {
        question: "Why had many local varieties disappeared in Spain?",
        options: ["Because of floods.", "Because farmers stopped eating vegetables.", "They were replaced by more productive commercial seeds with less flavor and less adapted to local climates.", "A law prohibited them."],
        correctIndex: 2,
        explanation:
          "\"Sustituidas por semillas comerciales más productivas pero con menos sabor y menos adaptadas al clima de cada zona.\"",
      },
      {
        question: "How does a seed library work?",
        options: ["Users take seeds for free, plant them, and return part of the seeds from their plants at season's end.", "Users buy seeds at a discount.", "It stores seeds but doesn't lend them.", "It lends books about agriculture."],
        correctIndex: 0,
        explanation:
          "\"Los usuarios se llevaban semillas gratis, las plantaban, y al final de la temporada devolvían una parte de las semillas.\"",
      },
      {
        question: "What phrase of Jaume's is on the label of his seed drawer?",
        options: ["\"Take care of the land.\"", "\"The best tomato in Catalonia.\"", "\"Plant with love.\"", "\"A seed is a book written every year.\""],
        correctIndex: 3,
        explanation:
          "\"Una semilla es un libro que se escribe cada año.\"",
      },
    ],
  },
  {
    slug: "the-photograph-he-didnt-take",
    level: "B2",
    title: "La foto que no hizo",
    subtitle:
      "A photojournalist who won awards for images of human suffering is haunted by the one moment he chose to put down his camera.",
    paragraphs: [
      "Durante veinticinco años, Ernesto Villar había sido uno de los fotoperiodistas más reconocidos de España. Había cubierto guerras en los Balcanes, hambrunas en África, terremotos en América Latina y crisis de refugiados en el Mediterráneo. Sus fotografías habían aparecido en las portadas de los periódicos más importantes del mundo y había ganado varios premios internacionales.",
      "Muchas de sus imágenes más famosas mostraban el sufrimiento humano en su forma más cruda: una madre llorando sobre los escombros de su casa, un niño desnutrido mirando a la cámara, refugiados agotados llegando a una playa. Ernesto siempre había defendido que su trabajo era necesario: si el mundo no veía aquellas imágenes, decía, nunca reaccionaría ante lo que estaba pasando.",
      "Pero había una fotografía que nunca hizo, y era la que más recordaba. Ocurrió en 2015, en una playa de la isla griega de Lesbos. Una lancha neumática con cuarenta refugiados volcó a pocos metros de la orilla. Ernesto estaba allí con su cámara, en la mejor posición posible para captar la escena. Era, profesionalmente, la foto perfecta.",
      "En lugar de disparar, Ernesto dejó la cámara en la arena y se metió en el agua. Ayudó a sacar a una mujer que no sabía nadar y a su hija de doce años, que se agarraba a ella entre las olas. Luego volvió a por un anciano. Cuando terminó, empapado y temblando, vio que otros fotógrafos habían captado exactamente la imagen que él habría podido hacer. Una de esas fotos ganó un premio importante ese año.",
      "Durante mucho tiempo, Ernesto no supo si había hecho lo correcto. Algunos colegas le dijeron que había abandonado su deber como periodista, que su trabajo era documentar, no intervenir, y que otras personas podían rescatar pero solo él podía contar la historia. Otros le dijeron que había hecho lo único humano. Él mismo, en las noches de insomnio, se preguntaba si había sido valiente o simplemente incapaz de soportar lo que veía.",
      "Años después, en 2022, Ernesto recibió un mensaje en redes sociales. Era de una joven siria de diecinueve años que vivía en Alemania y estudiaba medicina. Le escribía para decirle que ella era la niña que se agarraba a su madre aquel día en Lesbos. Nunca había olvidado al hombre que dejó una cámara en la arena para sacarlas del agua, y lo había buscado durante años hasta encontrarlo.",
      "Ernesto viajó a Berlín para conocerlas. La madre lo abrazó durante mucho tiempo sin decir nada. La hija le enseñó, y después le envió, una foto que ella misma había hecho con el móvil unos días antes: la playa de Lesbos, vacía y tranquila, a la que había vuelto por primera vez desde aquel día. \"Esta es la foto que usted no hizo\", le dijo. \"La he hecho yo por usted\".",
      "Ernesto se retiró poco después. Ahora da clases en una escuela de periodismo, donde siempre dedica una sesión a hablar de aquel día en Lesbos. No les dice a sus alumnos lo que deben hacer; les dice que llegará un momento en el que tendrán que elegir, y que ninguna regla les dirá con certeza qué es lo correcto. Sobre su mesa tiene una única fotografía enmarcada: no es ninguna de sus imágenes premiadas, sino la playa vacía que le envió aquella joven.",
    ],
    questions: [
      {
        question: "How did Ernesto justify his photographs of suffering?",
        options: ["They made him famous.", "If the world didn't see them, it would never react to what was happening.", "They sold well.", "His editors demanded them."],
        correctIndex: 1,
        explanation:
          "\"Si el mundo no veía aquellas imágenes, decía, nunca reaccionaría ante lo que estaba pasando.\"",
      },
      {
        question: "What did Ernesto do when the boat capsized in Lesbos?",
        options: ["He took the award-winning photo.", "He called for help.", "He put down his camera and went into the water to help rescue people.", "He filmed the scene."],
        correctIndex: 2,
        explanation:
          "\"Ernesto dejó la cámara en la arena y se metió en el agua.\"",
      },
      {
        question: "What did some colleagues criticize him for?",
        options: ["Abandoning his duty to document rather than intervene.", "Taking photos without permission.", "Selling his photos.", "Not going to Lesbos sooner."],
        correctIndex: 0,
        explanation:
          "\"Había abandonado su deber como periodista, que su trabajo era documentar, no intervenir.\"",
      },
      {
        question: "What photograph does Ernesto keep on his desk?",
        options: ["His most famous award-winning photo.", "A photo of himself in Lesbos.", "A portrait of the young woman.", "The empty beach in Lesbos photographed by the young woman."],
        correctIndex: 3,
        explanation:
          "\"No es ninguna de sus imágenes premiadas, sino la playa vacía que le envió aquella joven.\"",
      },
    ],
  },
  {
    slug: "the-secret-recipe",
    level: "B2",
    title: "La receta secreta",
    subtitle:
      "When a food company offers a fortune for her late grandmother's famous pastry recipe, a young baker must weigh money against a promise.",
    paragraphs: [
      "En la ciudad de Astorga, en León, la pastelería \"La Maragata\" era famosa por sus mantecadas, unos pequeños bizcochos esponjosos con un sabor que nadie había conseguido imitar. La receta la había inventado en 1948 la bisabuela de Irene, y había pasado de generación en generación, siempre entre las mujeres de la familia, siempre en secreto. Nunca había estado escrita: se aprendía de memoria, en la cocina, con las manos.",
      "Irene tenía veintiséis años cuando su abuela, Pilar, murió. Era ella quien había llevado la pastelería durante cincuenta años, y era ella quien le había enseñado la receta a Irene, pocas semanas antes de morir, con una condición: que nunca la vendiera ni la revelara a nadie fuera de la familia. \"Esta receta es lo que somos\", le había dicho. Irene se lo prometió.",
      "La pastelería no pasaba por su mejor momento. Los turistas compraban mantecadas industriales más baratas en las tiendas de la carretera, y el local necesitaba una reforma que Irene no podía pagar. Un día, un directivo de una gran empresa de alimentación se presentó en la tienda. Había probado las mantecadas de \"La Maragata\" y quería comprar la receta para producirlas a escala nacional.",
      "La oferta era enorme: suficiente para pagar las deudas, reformar la pastelería y todavía le sobraría dinero para comprarse una casa. Además, la empresa le proponía poner el nombre de su bisabuela en los paquetes, como homenaje. Irene le pidió tiempo para pensarlo. El directivo le dio dos semanas.",
      "Su madre, que nunca había trabajado en la pastelería, le aconsejó aceptar. —Tu abuela vivía en otra época —le dijo—. No puedes sacrificar tu futuro por una promesa. Sus amigos opinaban lo mismo. Pero Irene no dejaba de pensar en las manos de su abuela amasando, en su voz explicándole cada paso, en la palabra \"somos\".",
      "Una noche, ordenando los papeles de su abuela, encontró una carta que la empresa había enviado a Pilar veinte años atrás, con una oferta similar. En el margen, con su letra temblorosa, la abuela había escrito: \"Si la venden, dejará de ser nuestra. Y cuando algo es de todos, deja de ser de alguien\". Irene comprendió que su abuela ya había tomado esa decisión, y que ahora le tocaba a ella.",
      "Irene rechazó la oferta. Pero entendió que, si quería que la pastelería sobreviviera, tenía que hacer algo diferente. Con la ayuda de una amiga especializada en comunicación, empezó a contar en redes sociales la historia de las tres generaciones de mujeres que habían guardado la receta. Organizó talleres donde los visitantes podían ver cómo se hacían las mantecadas, aunque nunca revelaba el ingrediente secreto.",
      "La historia conmovió a mucha gente. Turistas de toda España empezaron a viajar a Astorga para probar las auténticas mantecadas y conocer a la joven que había rechazado una fortuna. Las ventas online se multiplicaron. Con lo que ganó, Irene reformó la pastelería poco a poco, sin deudas. Hoy, detrás del mostrador, hay una foto de su bisabuela y de su abuela y, debajo, la frase de su abuela. Irene ya ha decidido a quién enseñará la receta: a su sobrina de ocho años, que cada sábado la ayuda a amasar.",
    ],
    questions: [
      {
        question: "How had the recipe always been passed down?",
        options: ["In a written notebook.", "Memorized in the kitchen, passed down among the women of the family, always in secret.", "Through a cooking school.", "It was registered with a patent."],
        correctIndex: 1,
        explanation:
          "\"Nunca había estado escrita: se aprendía de memoria, en la cocina, con las manos\" -- \"siempre entre las mujeres de la familia, siempre en secreto.\"",
      },
      {
        question: "What did the food company offer besides money?",
        options: ["A job for Irene in Madrid.", "Free advertising.", "Putting her great-grandmother's name on the packages as a tribute.", "A new shop in the city."],
        correctIndex: 2,
        explanation:
          "\"La empresa le proponía poner el nombre de su bisabuela en los paquetes, como homenaje.\"",
      },
      {
        question: "What did Irene find written in the margin of an old letter?",
        options: ["Her grandmother's note that selling the recipe would mean it stopped being theirs.", "The secret ingredient.", "Instructions to sell the recipe.", "A list of debts."],
        correctIndex: 0,
        explanation:
          "\"Si la venden, dejará de ser nuestra. Y cuando algo es de todos, deja de ser de alguien.\"",
      },
      {
        question: "How did Irene save the pastry shop without selling the recipe?",
        options: ["She borrowed money from the bank.", "She sold the building.", "She changed to cheaper ingredients.", "She shared the family story on social media, held workshops and grew online sales."],
        correctIndex: 3,
        explanation:
          "She told the story of \"las tres generaciones de mujeres\" online, organized workshops, and \"las ventas online se multiplicaron.\"",
      },
    ],
  },
  {
    slug: "turning-back-before-the-summit",
    level: "B2",
    title: "Doscientos metros",
    subtitle:
      "A mountaineer who has trained for years to climb an 8,000-meter peak must decide whether to turn back just short of the summit.",
    paragraphs: [
      "Nuria llevaba ocho años preparándose para escalar el Manaslu, en Nepal, uno de los catorce picos del mundo que superan los ocho mil metros de altura. Había escalado montañas en los Pirineos, en los Alpes y en los Andes, había entrenado cada día antes de ir a trabajar como fisioterapeuta en Huesca y había ahorrado durante años para pagar la expedición. Tenía cuarenta y un años, y sabía que quizás era su última oportunidad.",
      "La expedición estaba formada por seis alpinistas de diferentes países y un equipo de sherpas nepalíes. Tras cinco semanas de aclimatación en los campamentos intermedios, llegó el día de intentar la cumbre. Salieron del último campamento a medianoche, con linternas frontales, en fila, avanzando lentamente sobre la nieve dura. El plan era llegar a la cima antes del mediodía y bajar antes de que empeorara el tiempo.",
      "A las once y media de la mañana, Nuria y su compañero de cordada, un alpinista chileno llamado Matías, estaban a solo doscientos metros de desnivel de la cumbre. Desde allí podían verla. Nuria sentía una mezcla de agotamiento y euforia. Ocho años de sueños estaban a una o dos horas de distancia.",
      "Entonces, Matías empezó a hablar de forma extraña. Confundía palabras, se tambaleaba y le costaba mantener el equilibrio. Nuria, que conocía bien los síntomas por su trabajo, reconoció inmediatamente las señales de un edema cerebral de altitud, una enfermedad que puede ser mortal en pocas horas si la persona no desciende rápidamente.",
      "El sherpa que los acompañaba, Pemba, confirmó el diagnóstico y le dijo a Nuria que él podía bajar con Matías, y que ella podía seguir hacia la cumbre con otro miembro del equipo. Era una práctica habitual. Nadie la criticaría por continuar. La cumbre estaba ahí, a doscientos metros. Nuria miró hacia arriba durante un largo momento.",
      "Pero también sabía que el descenso con Matías en ese estado sería muy difícil, y que dos personas lo harían más seguro que una. Y sabía que, si algo le pasaba a su compañero mientras ella celebraba en la cima, nunca podría perdonárselo. Nuria dio la vuelta. Durante seis horas, ella y Pemba ayudaron a Matías a bajar, sujetándolo en los tramos más peligrosos, hasta llegar al campamento donde un médico pudo tratarlo con oxígeno.",
      "Matías sobrevivió. Al día siguiente, ya recuperado en parte, lloró al darse cuenta de lo que Nuria había sacrificado por él. Ella le dijo que no se preocupara, aunque por dentro sentía una tristeza enorme. El tiempo empeoró esa misma tarde, y la expedición tuvo que abandonar la montaña sin que nadie más pudiera intentar la cumbre.",
      "Nuria nunca volvió al Manaslu. Tres años después, intentó y consiguió subir otro ocho mil, el Cho Oyu. Pero cuando le preguntan en entrevistas cuál ha sido el momento más importante de su carrera, no habla de esa cumbre. Habla de aquellos doscientos metros que no subió. —En la montaña —dice— la cima es solo la mitad del camino. La otra mitad es volver. Y a veces, lo más difícil no es seguir subiendo, sino saber cuándo darse la vuelta.",
    ],
    questions: [
      {
        question: "What was the plan for the summit day?",
        options: ["To reach the summit at night.", "To reach the top before noon and descend before the weather worsened.", "To camp at the summit.", "To climb without sherpas."],
        correctIndex: 1,
        explanation:
          "\"El plan era llegar a la cima antes del mediodía y bajar antes de que empeorara el tiempo.\"",
      },
      {
        question: "What was wrong with Matías?",
        options: ["He had frostbite.", "He had broken his leg.", "He showed signs of high-altitude cerebral edema.", "He was simply exhausted."],
        correctIndex: 2,
        explanation:
          "Nuria \"reconoció inmediatamente las señales de un edema cerebral de altitud.\"",
      },
      {
        question: "What option did Pemba offer Nuria?",
        options: ["He would take Matías down while she continued to the summit with another team member.", "They could all wait for rescue.", "She could take Matías down alone.", "They could all go to the summit together."],
        correctIndex: 0,
        explanation:
          "\"Él podía bajar con Matías, y... ella podía seguir hacia la cumbre con otro miembro del equipo.\"",
      },
      {
        question: "What does Nuria consider the most important moment of her career?",
        options: ["Reaching the summit of Cho Oyu.", "Climbing in the Andes.", "Her first climb in the Pyrenees.", "The two hundred meters she didn't climb."],
        correctIndex: 3,
        explanation:
          "\"No habla de esa cumbre. Habla de aquellos doscientos metros que no subió.\"",
      },
    ],
  },
  {
    slug: "the-blind-piano-teacher",
    level: "B2",
    title: "La profesora que no veía",
    subtitle:
      "A talented but arrogant piano student is assigned to a blind teacher and learns to listen in a way he never had before.",
    paragraphs: [
      "Hugo tenía diecisiete años y era considerado el mejor alumno de piano del conservatorio de Zaragoza. Había ganado varios concursos juveniles, tocaba con una técnica impecable y estaba convencido de que tenía un futuro brillante como concertista. También era, según sus compañeros, insoportablemente arrogante.",
      "Al comenzar su último curso, le asignaron una nueva profesora: Clara Aldama, una pianista de sesenta años que había sido concertista en su juventud y que había perdido la vista casi por completo a los cuarenta por una enfermedad degenerativa. Hugo se sintió ofendido. Pensaba que merecía un profesor más prestigioso, y dudaba de que alguien que no podía ver sus manos pudiera enseñarle algo.",
      "En la primera clase, Hugo tocó una sonata de Beethoven con toda la velocidad y la precisión de que era capaz, esperando impresionarla. Cuando terminó, Clara se quedó en silencio durante unos segundos. Luego le dijo, con calma: —Tocas todas las notas perfectamente. Pero no he oído nada. Hugo se quedó sin palabras. Nadie le había dicho nunca algo así.",
      "Durante las semanas siguientes, las clases fueron frustrantes para Hugo. Clara no le corregía la técnica, que ya era excelente. En cambio, le hacía preguntas que él no sabía responder: qué sentía el compositor cuando escribió aquella frase, por qué había un silencio en un lugar concreto, qué quería contar la música. A veces le pedía que tocara una sola nota diez veces, hasta que sonara \"como una pregunta\" o \"como un recuerdo\".",
      "Un día, Clara le propuso un ejercicio extraño: tocar la pieza con los ojos vendados. Hugo, al principio, se equivocó constantemente. Dependía de la vista mucho más de lo que creía. Pero poco a poco, obligado a confiar solo en el oído y en el tacto, empezó a escuchar su propia música de una manera nueva. Notó matices que nunca había percibido: cómo resonaba una nota en el silencio que la seguía, cómo cambiaba el sonido según la presión de cada dedo.",
      "Clara le contó que, cuando perdió la vista, pensó que su carrera había terminado. Durante dos años no tocó el piano. Pero al volver, descubrió que la ceguera la había obligado a escuchar como nunca antes lo había hecho. —Antes tocaba para que me vieran tocar —le dijo—. Ahora toco para que me escuchen. Hugo se dio cuenta de que aquella frase lo describía a él perfectamente.",
      "A final de curso, Hugo se presentó a las pruebas de acceso de una prestigiosa escuela de música en Viena. Eligió tocar la misma sonata de Beethoven que había tocado en su primera clase con Clara. Pero esta vez no pensó en impresionar al jurado. Cerró los ojos durante los primeros compases y tocó escuchando cada silencio. Cuando terminó, uno de los miembros del jurado tenía lágrimas en los ojos.",
      "Hugo fue admitido. Antes de irse a Viena, fue a despedirse de Clara. Le dio las gracias y le pidió perdón por cómo la había juzgado al principio. Ella sonrió y le dijo que no tenía nada que perdonarle, que él había hecho el trabajo más difícil: aprender a no estar tan seguro de sí mismo. Hoy, Hugo es un pianista reconocido. Antes de cada concierto, cierra los ojos unos segundos y recuerda la voz de su profesora: \"No toques para que te vean. Toca para que te escuchen\".",
    ],
    questions: [
      {
        question: "Why was Hugo offended by his new teacher?",
        options: ["She was too strict.", "He thought he deserved a more prestigious teacher and doubted a blind person could teach him.", "She didn't like Beethoven.", "She had never been a pianist."],
        correctIndex: 1,
        explanation:
          "\"Pensaba que merecía un profesor más prestigioso, y dudaba de que alguien que no podía ver sus manos pudiera enseñarle algo.\"",
      },
      {
        question: "What did Clara say after hearing Hugo play for the first time?",
        options: ["That he was the best student she had ever had.", "That he needed to practice his technique.", "That he played every note perfectly, but she heard nothing.", "That he played too slowly."],
        correctIndex: 2,
        explanation:
          "\"Tocas todas las notas perfectamente. Pero no he oído nada.\"",
      },
      {
        question: "What did playing blindfolded teach Hugo?",
        options: ["To listen to his music in a new way, noticing nuances he'd never perceived.", "That he needed glasses.", "To play faster.", "To memorize pieces more easily."],
        correctIndex: 0,
        explanation:
          "\"Empezó a escuchar su propia música de una manera nueva. Notó matices que nunca había percibido.\"",
      },
      {
        question: "According to Clara, what was the hardest thing Hugo had done?",
        options: ["Getting into the Vienna school.", "Playing Beethoven.", "Practicing every day.", "Learning not to be so sure of himself."],
        correctIndex: 3,
        explanation:
          "\"Él había hecho el trabajo más difícil: aprender a no estar tan seguro de sí mismo.\"",
      },
    ],
  },
];

// Fiction first, then the nonfiction texts (explainers, articles, columns).
export const B2_STORIES: Story[] = [...B2_FICTION, ...B2_NONFICTION, ...B2_ADDED_STORIES];
