// Synced from cheneygross-afk/lengo:src/lib/stories/a1.ts by scripts/sync-content.mjs -- edit it there, not here.
import { A1_STARTER_STORIES } from "./a1-starter";
import { A1_ADDED_STORIES } from "./a1-added";
import type { Story } from "./types";

export const A1_STORIES: Story[] = [
  ...A1_STARTER_STORIES,
  {
    slug: "marta-driving-test",
    level: "A1",
    title: "El examen de conducir",
    subtitle:
      "Marta is very nervous about her driving theory test, but she knows more than she thinks.",
    paragraphs: [
      "Marta tiene treinta y dos años y no tiene carné de conducir. Hoy es lunes y tiene el examen teórico. Marta está muy nerviosa. No duerme bien la noche antes del examen.",
      "Por la mañana, Marta va al centro de exámenes con su amigo Pablo. Pablo conduce todos los días. \"Las señales no son un monstruo\", dice Pablo con una sonrisa. Marta sonríe un poco, pero todavía tiene miedo.",
      "En la sala hay treinta personas. Una mujer reparte los exámenes. Marta lee las primeras preguntas. Son sobre las señales de tráfico, y Marta estudia las señales todos los días. Respira profundo y empieza.",
      "Poco a poco, Marta entiende cada pregunta. Recuerda sus clases en la autoescuela. Escribe las respuestas con calma y revisa todo dos veces. El examen no es tan difícil.",
      "Al final, Marta entrega el examen. Está contenta y también un poco cansada. Pablo espera en la puerta. \"¿Qué tal?\", pregunta. \"Creo que voy a aprobar\", responde Marta.",
      "Esa noche, Marta recibe un correo electrónico. El correo dice: \"Resultado: apto\". ¡Marta aprueba! Ahora tiene el examen práctico, con un coche de verdad. Pero Marta ya no tiene tanto miedo.",
    ],
    questions: [
      {
        question: "Why is Marta nervous?",
        options: ["She is late", "She has her driving theory test today", "Her car is broken", "Pablo is sick"],
        correctIndex: 1,
        explanation:
          "\"Hoy es lunes y tiene el examen teórico. Marta está muy nerviosa.\"",
      },
      {
        question: "What does Pablo say to encourage Marta?",
        options: ["\"You are going to fail anyway\"", "\"The examiner is scary\"", "\"Road signs aren't a monster\"", "\"Let's go home\""],
        correctIndex: 2,
        explanation:
          "Pablo says, \"Las señales no son un monstruo\" (road signs aren't a monster).",
      },
      {
        question: "What are the first questions about?",
        options: ["Car engines", "Traffic signs", "Speed limits in other countries", "Parking fines"],
        correctIndex: 1,
        explanation:
          "\"Son sobre las señales de tráfico.\"",
      },
      {
        question: "What does the email say?",
        options: ["That she failed", "That she passed (\"apto\")", "That the test is tomorrow", "That she needs more classes"],
        correctIndex: 1,
        explanation:
          "\"El correo dice: 'Resultado: apto'. ¡Marta aprueba!\"",
      },
    ],
  },
  {
    slug: "family-beach-trip",
    level: "A1",
    title: "Un día en la playa",
    subtitle:
      "A family spends a sunny day at the beach and builds a giant sandcastle together.",
    paragraphs: [
      "La familia López vive cerca del mar. Un sábado por la mañana, deciden ir a la playa. El papá prepara sándwiches y la mamá busca las toallas. Los niños, Sofía y Diego, están muy contentos.",
      "En el coche, todos cantan canciones y miran el cielo azul. Cuando llegan a la playa, el sol brilla mucho. Sofía corre hacia el agua con una sonrisa grande. Diego lleva un balde y una pala amarilla.",
      "Los niños construyen un castillo de arena cerca del agua. Diego pone agua en el balde y Sofía hace las paredes altas. El papá ayuda con las torres y la mamá decora el castillo con conchas. El castillo es el más grande de la playa.",
      "Después, toda la familia nada en el mar. El agua está fría, pero lo pasan muy bien. Diego aprende a flotar con la ayuda de su papá. Sofía busca conchas de colores cerca de las rocas.",
      "A la hora de comer, la familia se sienta bajo una sombrilla grande. Comen los sándwiches y beben agua fresca. Sofía comparte sus conchas con su hermano. Diego dice que este es el mejor día del verano.",
      "Por la tarde, el sol empieza a bajar y el cielo cambia de color. La familia recoge sus cosas y camina hacia el coche. Todos están cansados pero muy felices. En casa, Sofía guarda una concha especial para recordar el día.",
    ],
    questions: [
      {
        question: "What do the children build near the water?",
        options: ["A sandcastle", "A boat", "A tent", "A fire pit"],
        correctIndex: 0,
        explanation:
          "The text says the kids build \"un castillo de arena\" (a sandcastle).",
      },
      {
        question: "Who helps Diego learn to float?",
        options: ["His sister", "His mom", "His dad", "A lifeguard"],
        correctIndex: 2,
        explanation:
          "The text says Diego aprende a flotar \"con la ayuda de su papá\" (with his dad's help).",
      },
      {
        question: "What does Sofía keep to remember the day?",
        options: ["A photo", "A special seashell", "A sandwich", "A towel"],
        correctIndex: 1,
        explanation:
          "The text says Sofía guarda \"una concha especial para recordar el día\" (a special shell to remember the day).",
      },
    ],
  },
  {
    slug: "new-puppy-first-trick",
    level: "A1",
    title: "El nuevo cachorro",
    subtitle:
      "A boy adopts a new puppy and patiently teaches it to sit.",
    paragraphs: [
      "Tomás tiene ocho años y quiere un perro desde hace mucho tiempo. Un día, su familia va a un refugio de animales. Allí, Tomás ve un cachorro pequeño y marrón. El cachorro mueve la cola y Tomás sonríe mucho.",
      "La familia decide llevar al cachorro a casa. Tomás lo llama Rocky porque es fuerte y valiente. Rocky corre por toda la casa y huele todos los muebles. Al principio, Rocky está un poco nervioso.",
      "Cada día, Tomás juega con Rocky en el jardín. Le da agua fresca y comida especial para cachorros. Rocky empieza a conocer a Tomás y ya no tiene miedo. Rápidamente, los dos se hacen muy buenos amigos.",
      "Tomás quiere enseñar un truco a Rocky. Todos los días, dice \"siéntate\" y le da un premio pequeño. Al principio, Rocky no entiende y solo salta. Pero Tomás tiene paciencia y practica cada tarde.",
      "Después de dos semanas, pasa algo increíble. Tomás dice \"siéntate\" y Rocky se sienta al instante. Tomás grita de alegría y abraza a su perro. Toda la familia celebra el nuevo truco de Rocky.",
      "Ahora, Rocky sabe muchos más trucos. Tomás está muy orgulloso de su perro inteligente. Cada noche, Rocky duerme cerca de la cama de Tomás. Los dos son una familia perfecta.",
    ],
    questions: [
      {
        question: "Where does Tomás's family get the puppy?",
        options: ["From a pet store", "From an animal shelter", "From a neighbor", "From a farm"],
        correctIndex: 1,
        explanation:
          "The text says the family goes to \"un refugio de animales\" (an animal shelter).",
      },
      {
        question: "What trick does Tomás teach Rocky?",
        options: ["Roll over", "Shake hands", "Sit", "Fetch"],
        correctIndex: 2,
        explanation:
          "Tomás repeats the word \"siéntate\" (sit) while training the puppy.",
      },
      {
        question: "How long does it take before Rocky learns the trick?",
        options: ["One day", "Two weeks", "Six months", "One year"],
        correctIndex: 1,
        explanation:
          "The text says \"Después de dos semanas\" (after two weeks) Rocky finally sits on command.",
      },
    ],
  },
  {
    slug: "surprise-birthday-party",
    level: "A1",
    title: "La fiesta sorpresa",
    subtitle:
      "Friends secretly plan a surprise birthday party for a classmate who thinks everyone forgot.",
    paragraphs: [
      "Hoy es el cumpleaños de Elena, pero ella está triste. Piensa que sus amigos no recuerdan su cumpleaños porque nadie habla del tema. En realidad, sus amigos planean una fiesta sorpresa. Todos guardan el secreto con mucho cuidado.",
      "Después de la escuela, Elena camina a casa muy despacio. Su amiga Carla la invita a su casa \"para estudiar\". Elena no quiere ir, pero acepta la invitación. Ella no sabe qué pasa en realidad.",
      "Cuando Elena abre la puerta de la casa de Carla, las luces están apagadas. De repente, todos gritan \"¡Sorpresa!\" y las luces se encienden. Elena ve a todos sus amigos y también a su familia. Hay globos de colores y un pastel de chocolate.",
      "Elena no puede creer lo que ve. Empieza a reír y también a llorar de felicidad. Sus amigos cantan la canción de cumpleaños con mucha energía. Elena abraza a Carla y le da las gracias.",
      "Durante la fiesta, todos bailan y comen pastel delicioso. Elena recibe muchos regalos bonitos de sus amigos. Su hermano pequeño le da un dibujo especial. Elena dice que es la mejor sorpresa de su vida.",
      "Al final de la noche, Elena ayuda a limpiar la casa de Carla. Le da las gracias a cada amigo por guardar el secreto. Elena aprende que sus amigos siempre piensan en ella. Ese cumpleaños, Elena nunca lo olvida.",
    ],
    questions: [
      {
        question: "Why is Elena sad at the start of the story?",
        options: ["She is sick", "She thinks her friends forgot her birthday", "She lost her homework", "She has to move away"],
        correctIndex: 1,
        explanation:
          "The text says she \"piensa que sus amigos no recuerdan su cumpleaños\" (thinks her friends don't remember her birthday).",
      },
      {
        question: "Where does the surprise party take place?",
        options: ["At Elena's house", "At school", "At Carla's house", "At a restaurant"],
        correctIndex: 2,
        explanation:
          "Elena is invited to \"la casa de Carla\" (Carla's house), where the party happens.",
      },
      {
        question: "What does Elena's little brother give her?",
        options: ["A special drawing", "A new phone", "A book", "A puppy"],
        correctIndex: 0,
        explanation:
          "The text says her brother gives her \"un dibujo especial\" (a special drawing).",
      },
    ],
  },
  {
    slug: "grandmothers-soup-recipe",
    level: "A1",
    title: "La sopa de la abuela",
    subtitle:
      "A boy visits his grandmother and learns the secret ingredient in her famous vegetable soup.",
    paragraphs: [
      "Cada domingo, Andrés visita a su abuela Rosa. Su abuela vive en una casa pequeña con un jardín bonito. Ella siempre prepara una sopa de verduras muy famosa. Toda la familia dice que es la mejor sopa del mundo.",
      "Hoy, Andrés quiere aprender a preparar la sopa. Su abuela sonríe y le dice: \"¡Vamos a cocinar juntos!\" Primero, lavan las verduras: zanahorias, papas y cebollas. Andrés corta las verduras con mucho cuidado.",
      "La abuela Rosa pone las verduras en una olla grande con agua. También agrega sal y un poco de pimienta. Andrés pregunta cuál es el secreto de la sopa. Su abuela solo sonríe y no responde todavía.",
      "Mientras la sopa se cocina, la casa huele muy bien. Andrés y su abuela hablan sobre la escuela y los amigos. Después de una hora, la sopa está lista para comer. La abuela sirve dos platos calientes.",
      "Antes de comer, la abuela toma un frasco pequeño de la cocina. Dentro hay hierbas frescas de su jardín. \"Este es mi secreto\", dice ella, y pone las hierbas en la sopa. Andrés prueba la sopa y sonríe mucho.",
      "\"¡Está deliciosa, abuela!\", dice Andrés con la boca llena. Su abuela le da un abrazo grande y feliz. Ahora, Andrés también conoce el secreto de la sopa. Los domingos con su abuela son sus días favoritos.",
    ],
    questions: [
      {
        question: "What vegetables do Andrés and his grandmother wash first?",
        options: ["Corn, peppers, and beans", "Carrots, potatoes, and onions", "Tomatoes, garlic, and spinach", "Peas, rice, and celery"],
        correctIndex: 1,
        explanation:
          "The text lists \"zanahorias, papas y cebollas\" (carrots, potatoes, and onions).",
      },
      {
        question: "What is grandma's secret ingredient?",
        options: ["Extra salt", "Fresh herbs from her garden", "A special cheese", "Lemon juice"],
        correctIndex: 1,
        explanation:
          "She adds \"hierbas frescas de su jardín\" (fresh herbs from her garden) and calls it her secret.",
      },
      {
        question: "About how long does the soup cook?",
        options: ["Ten minutes", "One hour", "All day", "Five hours"],
        correctIndex: 1,
        explanation:
          "The text says \"Después de una hora, la sopa está lista\" (after one hour, the soup is ready).",
      },
    ],
  },
  {
    slug: "first-soccer-goal",
    level: "A1",
    title: "El primer gol de Marcos",
    subtitle:
      "A boy who always sits on the bench finally gets his chance to play and score.",
    paragraphs: [
      "Marcos juega en el equipo de fútbol de su escuela. Le gusta mucho el fútbol, pero casi nunca juega en los partidos. Generalmente, se sienta en el banco y mira a sus compañeros. Marcos sueña con meter un gol algún día.",
      "Hoy es el partido más importante del año. El entrenador mira a todos los jugadores en el banco. De repente, dice el nombre de Marcos. \"¡Marcos, entra al partido!\", grita el entrenador.",
      "Marcos corre al campo con el corazón acelerado. Sus compañeros le pasan el balón varias veces. Él corre rápido y pone en práctica lo que aprende en los entrenamientos. El público grita y anima a todo el equipo.",
      "En el segundo tiempo, un compañero pasa el balón a Marcos. Marcos ve la portería y respira profundo. Con mucha fuerza, patea el balón hacia la portería. ¡El balón entra! Es un gol.",
      "Todo el estadio grita de alegría. Los compañeros de Marcos corren hacia él y lo abrazan. El entrenador sonríe desde el banco y aplaude fuerte. Marcos no puede creerlo: ¡por fin mete un gol!",
      "Después del partido, la familia de Marcos lo espera afuera. Su papá le da un abrazo enorme y está muy orgulloso. Esa noche, Marcos duerme con una sonrisa en la cara. Es el mejor día de su vida como futbolista.",
    ],
    questions: [
      {
        question: "What does Marcos usually do during games?",
        options: ["He scores goals", "He sits on the bench", "He plays goalkeeper", "He watches from home"],
        correctIndex: 1,
        explanation:
          "The text says he \"se sienta en el banco\" (sits on the bench) and rarely plays.",
      },
      {
        question: "When does Marcos score his goal?",
        options: ["In the first half", "During practice", "In the second half", "After the game ends"],
        correctIndex: 2,
        explanation:
          "The text states the goal happens \"En el segundo tiempo\" (in the second half).",
      },
      {
        question: "How does the crowd react to the goal?",
        options: ["They stay silent", "They leave the stadium", "They shout with joy", "They boo the team"],
        correctIndex: 2,
        explanation:
          "The text says \"Todo el estadio grita de alegría\" (the whole stadium shouts with joy).",
      },
    ],
  },
  {
    slug: "autumn-leaves-adventure",
    level: "A1",
    title: "Las hojas de otoño",
    subtitle:
      "Two siblings spend an autumn afternoon collecting colorful leaves for a school project.",
    paragraphs: [
      "Es octubre y las hojas de los árboles cambian de color. Lucía y su hermano Iván caminan por el parque después de la escuela. El aire es fresco y el cielo está gris. Los dos llevan bolsas para recoger hojas.",
      "Su maestra pide un proyecto especial sobre el otoño. Cada estudiante necesita hojas de diferentes colores. Lucía busca hojas rojas y naranjas cerca de un árbol grande. Iván encuentra hojas amarillas cerca del lago.",
      "De repente, el viento sopla fuerte y muchas hojas caen. Lucía e Iván corren y saltan entre las hojas en el suelo. Se ríen mucho y juegan como niños pequeños. Las hojas hacen un sonido especial bajo sus pies.",
      "Después de jugar, los hermanos continúan su búsqueda. Encuentran una hoja muy grande con muchos colores diferentes. También encuentran pequeñas bellotas cerca de un roble. Ponen todo con cuidado dentro de sus bolsas.",
      "Cuando llegan a casa, su mamá les prepara chocolate caliente. Lucía e Iván ponen todas las hojas en la mesa. Escogen las hojas más bonitas para el proyecto de la escuela. Su mamá los ayuda a pegar las hojas en un cartón.",
      "Al día siguiente, Lucía presenta el proyecto en clase. La maestra dice que las hojas son hermosas y coloridas. Lucía piensa en la tarde divertida con su hermano en el parque. El otoño ahora es su estación favorita.",
    ],
    questions: [
      {
        question: "What does the teacher ask students to bring for the project?",
        options: ["Rocks of different sizes", "Leaves of different colors", "Photos of animals", "Flowers from home"],
        correctIndex: 1,
        explanation:
          "The text says each student needs \"hojas de diferentes colores\" (leaves of different colors).",
      },
      {
        question: "What do the siblings do when the wind blows the leaves down?",
        options: ["They go home immediately", "They run and jump among the leaves", "They cry", "They call their teacher"],
        correctIndex: 1,
        explanation:
          "The text says they \"corren y saltan entre las hojas en el suelo\" (run and jump among the leaves on the ground).",
      },
      {
        question: "What does mom help them do at home?",
        options: ["Bake a cake", "Glue the leaves onto cardboard", "Plant a tree", "Wash their clothes"],
        correctIndex: 1,
        explanation:
          "The text says mom helps them \"pegar las hojas en un cartón\" (glue the leaves onto cardboard).",
      },
    ],
  },
  {
    slug: "helping-mr-martin",
    level: "A1",
    title: "El señor Martín necesita ayuda",
    subtitle:
      "A boy helps his elderly neighbor fix his fence and discovers a new friendship.",
    paragraphs: [
      "El señor Martín es el vecino de Diego. Es un hombre mayor que vive solo en la casa de al lado. Un día, Diego ve que la cerca del jardín del señor Martín está rota. El señor Martín intenta arreglarla, pero es difícil para él.",
      "Diego decide ayudar a su vecino. \"Señor Martín, ¿puedo ayudarlo?\", pregunta Diego con una sonrisa. El señor Martín está sorprendido, pero acepta la ayuda con gusto. Los dos empiezan a trabajar juntos en la cerca.",
      "Diego sostiene las tablas de madera mientras el señor Martín usa el martillo. Trabajan por dos horas bajo el sol de la tarde. El señor Martín cuenta historias interesantes de su juventud. Diego escucha con mucha atención y hace preguntas.",
      "Finalmente, la cerca está reparada y está muy bien. El señor Martín está muy agradecido con Diego. \"Eres un buen chico\", dice él. Después trae limonada fría para los dos. Están en el jardín y hablan un poco más.",
      "Desde ese día, Diego visita al señor Martín cada semana. A veces lo ayuda con el jardín o con las compras. Los sábados, el señor Martín enseña ajedrez a Diego. Ya no está solo, y Diego tiene un nuevo amigo especial.",
      "Los padres de Diego están muy orgullosos de él. Dicen que ayudar a los vecinos es muy importante. Diego aprende que la amistad no depende de la edad. El señor Martín y Diego ahora son grandes amigos.",
    ],
    questions: [
      {
        question: "What is broken at the start of the story?",
        options: ["The window", "The fence", "The car", "The roof"],
        correctIndex: 1,
        explanation:
          "The text says \"la cerca del jardín del señor Martín está rota\" (Mr. Martín's garden fence is broken).",
      },
      {
        question: "What does Mr. Martín teach Diego on Saturdays?",
        options: ["Chess", "Guitar", "Cooking", "Painting"],
        correctIndex: 0,
        explanation:
          "The text says \"Los sábados, el señor Martín enseña ajedrez a Diego\" (On Saturdays, Mr. Martín teaches Diego chess).",
      },
      {
        question: "What lesson does Diego learn by the end?",
        options: ["Fences are hard to fix", "Friendship doesn't depend on age", "Neighbors should be avoided", "Chess is too difficult"],
        correctIndex: 1,
        explanation:
          "The text states Diego learns that \"la amistad no depende de la edad\" (friendship doesn't depend on age).",
      },
    ],
  },
  {
    slug: "grandpas-garden",
    level: "A1",
    title: "El jardín del abuelo",
    subtitle:
      "A girl plants her first tomato seeds with her grandfather and watches them grow all summer.",
    paragraphs: [
      "El abuelo de Valentina tiene un jardín grande detrás de su casa. Cada primavera, planta tomates, lechuga y flores de colores. Este año, Valentina quiere ayudar por primera vez. Su abuelo está muy contento con la idea.",
      "Un sábado de abril, el abuelo le da a Valentina unas semillas de tomate. \"Estas semillas necesitan tierra, agua y sol\", explica el abuelo. Valentina hace un hoyo pequeño en la tierra con sus manos. Con cuidado, pone las semillas y las cubre.",
      "Cada mañana, Valentina va al jardín antes de la escuela. Riega las plantas con una regadera pequeña y verde. También quita las malas hierbas cerca de las semillas. El abuelo le enseña a cuidar las plantas cada día.",
      "Después de dos semanas, Valentina ve algo verde en la tierra. Son las primeras hojas pequeñas de sus plantas de tomate. Ella salta de alegría y llama a su abuelo rápidamente. \"¡Mira, abuelo, mis plantas crecen!\", grita Valentina.",
      "Durante el verano, las plantas crecen mucho más altas. Aparecen flores amarillas y después pequeños tomates verdes. Valentina cuenta los tomates todos los días con mucha emoción. Poco a poco, los tomates cambian de color a rojo.",
      "En agosto, Valentina y su abuelo cosechan los primeros tomates. Los llevan a la cocina y preparan una ensalada fresca. Toda la familia come la ensalada y dice que es deliciosa. Valentina se siente muy orgullosa de su primer jardín.",
    ],
    questions: [
      {
        question: "What three things does grandpa say the seeds need?",
        options: ["Soil, water, and sun", "Sand, ice, and shade", "Rocks, wind, and rain", "Salt, air, and dark"],
        correctIndex: 0,
        explanation:
          "Grandpa explains the seeds need \"tierra, agua y sol\" (soil, water, and sun).",
      },
      {
        question: "How long after planting does Valentina see the first sprouts?",
        options: ["Two days", "Two weeks", "Two months", "One year"],
        correctIndex: 1,
        explanation:
          "The text says \"Después de dos semanas\" (after two weeks) she sees the first green leaves.",
      },
      {
        question: "What do they make with the first tomatoes?",
        options: ["A soup", "A fresh salad", "A pie", "A juice"],
        correctIndex: 1,
        explanation:
          "The text says they prepare \"una ensalada fresca\" (a fresh salad) with the tomatoes.",
      },
    ],
  },
  {
    slug: "the-lost-teddy-bear",
    level: "A1",
    title: "Las llaves perdidas",
    subtitle:
      "Lucía has a job interview in an hour, and she can't find her keys anywhere.",
    paragraphs: [
      "Son las ocho de la mañana. Lucía tiene una entrevista de trabajo a las nueve. Está lista: tiene la ropa, el currículum y el bolso. Pero no encuentra las llaves de casa.",
      "Lucía busca en la cocina. Mira en la mesa, en los cajones y al lado de la cafetera. No hay llaves. \"¡No es posible!\", dice.",
      "Después busca en el salón. Mira debajo del sofá y entre los cojines. Encuentra una moneda, un bolígrafo y un calcetín. Pero las llaves no están allí.",
      "Lucía llama a su compañera de piso, Inés. Inés está en el trabajo. \"¿Y en tu abrigo de ayer?\", pregunta Inés. Lucía corre al dormitorio.",
      "Mira en los bolsillos del abrigo azul. No hay nada. Son las ocho y media. Lucía está muy nerviosa. Tiene que salir ya.",
      "Entonces abre la puerta del piso... y allí están las llaves, en la cerradura, por fuera. ¡Toda la noche en la puerta!",
      "Lucía toma las llaves, ríe y sale corriendo. Llega a la entrevista a las nueve menos cinco. Y la primera pregunta de la entrevista es: \"¿Es usted una persona organizada?\"",
    ],
    questions: [
      {
        question: "What time is Lucía's job interview?",
        options: ["At eight", "At half past eight", "At nine", "At ten"],
        correctIndex: 2,
        explanation:
          "\"Lucía tiene una entrevista de trabajo a las nueve.\"",
      },
      {
        question: "What does she find between the sofa cushions?",
        options: ["Her keys", "A coin, a pen and a sock", "Her phone", "A letter from Inés"],
        correctIndex: 1,
        explanation:
          "\"Encuentra una moneda, un bolígrafo y un calcetín.\"",
      },
      {
        question: "Where are the keys?",
        options: ["In her blue coat", "In the kitchen drawer", "In the lock, on the outside of the door", "In Inés's bag"],
        correctIndex: 2,
        explanation:
          "\"Allí están las llaves, en la cerradura, por fuera.\"",
      },
      {
        question: "What is the first question at the interview?",
        options: ["\"Do you speak English?\"", "\"Are you an organized person?\"", "\"Where do you live?\"", "\"Why are you late?\""],
        correctIndex: 1,
        explanation:
          "The first question is \"¿Es usted una persona organizada?\"",
      },
    ],
  },
  {
    slug: "a-day-at-the-zoo",
    level: "A1",
    title: "El primer día en el zoológico",
    subtitle:
      "Daniel starts a new job as an assistant elephant keeper, and a young elephant gives him a very wet welcome.",
    paragraphs: [
      "Daniel tiene veinticinco años. Hoy es su primer día de trabajo en el zoológico de la ciudad. Es el nuevo ayudante de Carmen, la cuidadora de los elefantes.",
      "Carmen tiene cincuenta años y mucha experiencia. \"Los elefantes son muy inteligentes\", dice. \"Y un poco bromistas.\" Daniel no entiende la última palabra.",
      "Por la mañana, Daniel limpia la casa de los elefantes con una manguera. Es un trabajo duro. Hay mucha agua y mucho barro.",
      "Después, Carmen y Daniel dan comida a los animales: manzanas, plátanos y zanahorias. La elefanta más joven se llama Tula. Tula tiene dos años y es muy curiosa.",
      "A mediodía llegan muchos visitantes. Tula camina hacia el lago. Toma agua con la trompa y mira a Daniel.",
      "De repente, ¡Tula echa toda el agua sobre Daniel! Los visitantes ríen y aplauden. Daniel está mojado de la cabeza a los pies.",
      "Carmen también ríe. \"¿Ahora entiendes la palabra 'bromista'?\", pregunta. Daniel ríe también. Es un primer día muy mojado, pero muy bonito.",
    ],
    questions: [
      {
        question: "What is Daniel's new job?",
        options: ["Zoo ticket seller", "Assistant to the elephant keeper", "Veterinarian", "Tour guide"],
        correctIndex: 1,
        explanation:
          "\"Es el nuevo ayudante de Carmen, la cuidadora de los elefantes.\"",
      },
      {
        question: "What does Daniel do in the morning?",
        options: ["He feeds the lions", "He cleans the elephant house with a hose", "He sells tickets", "He paints a sign"],
        correctIndex: 1,
        explanation:
          "\"Daniel limpia la casa de los elefantes con una manguera.\"",
      },
      {
        question: "How old is Tula?",
        options: ["Two", "Five", "Twenty-five", "Fifty"],
        correctIndex: 0,
        explanation:
          "\"Tula tiene dos años y es muy curiosa.\"",
      },
      {
        question: "What does Tula do at midday?",
        options: ["She runs away", "She sprays all the water from her trunk over Daniel", "She eats Daniel's lunch", "She sleeps by the lake"],
        correctIndex: 1,
        explanation:
          "\"¡Tula echa toda el agua sobre Daniel!\"",
      },
    ],
  },
  {
    slug: "saturday-at-the-market",
    level: "A1",
    title: "Sábado en el mercado",
    subtitle:
      "A boy helps his mother shop at the outdoor market and discovers a new fruit he loves.",
    paragraphs: [
      "Todos los sábados, Mateo va al mercado con su mamá. El mercado está lleno de colores, olores y sonidos. Hay puestos de frutas, verduras, flores y pan fresco. Mateo lleva una bolsa de tela para las compras.",
      "Primero, van al puesto de frutas. La mamá de Mateo compra manzanas, plátanos y naranjas. El vendedor sonríe y tiene una fruta pequeña para Mateo. \"¿Qué fruta es esta?\", pregunta Mateo con curiosidad.",
      "\"Se llama mango\", responde el vendedor amablemente. Mateo prueba el mango y le encanta el sabor dulce. Le pide a su mamá varios mangos para la casa. Su mamá dice que sí y compra una bolsa llena.",
      "Después, caminan hacia el puesto de verduras. Compran tomates, zanahorias y una lechuga grande. El vendedor de verduras conoce a la mamá de Mateo desde hace años. Hablan un momento sobre el clima y la familia.",
      "Mateo también quiere comprar flores para su abuela. En el puesto de flores, escoge unas flores amarillas bonitas. Su mamá paga por las flores y Mateo las carga con cuidado. Las flores huelen muy dulce en sus manos.",
      "Al final, compran pan fresco de una panadería pequeña. Caminan a casa con las bolsas llenas de comida. Mateo piensa en el mango delicioso todo el camino. Esa tarde, come mango con toda su familia y sonríe feliz.",
    ],
    questions: [
      {
        question: "What new fruit does Mateo try at the market?",
        options: ["Mango", "Pineapple", "Kiwi", "Papaya"],
        correctIndex: 0,
        explanation:
          "The vendor tells him \"Se llama mango\" (it's called mango).",
      },
      {
        question: "Who does Mateo want to buy flowers for?",
        options: ["His teacher", "His mom", "His grandmother", "His friend"],
        correctIndex: 2,
        explanation:
          "The text says he \"quiere comprar flores para su abuela\" (wants to buy flowers for his grandmother).",
      },
      {
        question: "What vegetables does the mother buy?",
        options: ["Corn, peas, and beans", "Tomatoes, carrots, and a big lettuce", "Peppers, garlic, and onions", "Spinach, celery, and cucumbers"],
        correctIndex: 1,
        explanation:
          "The text lists \"tomates, zanahorias y una lechuga grande\" (tomatoes, carrots, and a big lettuce).",
      },
    ],
  },
  {
    slug: "kite-in-the-park",
    level: "A1",
    title: "La cometa en el parque",
    subtitle:
      "A girl and her father build a homemade kite and fly it for the first time on a windy day.",
    paragraphs: [
      "Isabel quiere una cometa desde hace mucho tiempo. Su papá tiene una idea especial para el fin de semana. \"Vamos a hacer una cometa nosotros mismos\", dice él con entusiasmo. Isabel salta de alegría con la idea.",
      "El sábado por la mañana, buscan materiales en casa. Usan papel de colores, dos palos de madera y un poco de cuerda. Isabel dibuja estrellas y soles en el papel. Su papá ata los palos con mucho cuidado.",
      "Después de una hora de trabajo, la cometa está lista. Es amarilla y azul, con una cola larga de tela. Isabel está muy orgullosa de su cometa hecha en casa. Los dos caminan al parque cerca de su casa.",
      "En el parque, hace mucho viento ese día. Isabel sostiene la cometa mientras su papá sostiene la cuerda. \"¡Corre!\", dice su papá, y los dos corren juntos por el pasto. La cometa empieza a subir poco a poco hacia el cielo.",
      "De repente, un viento fuerte levanta la cometa muy alto. Isabel grita de emoción y sostiene la cuerda con fuerza. La cometa vuela sobre los árboles, bajo las nubes blancas. Otros niños del parque miran la cometa con admiración.",
      "Después de volar la cometa por una hora, caminan a casa cansados pero felices. Isabel dice que su cometa es la mejor del parque. Su papá sonríe y le da un abrazo grande. Esa noche, Isabel sueña con volar su cometa otra vez.",
    ],
    questions: [
      {
        question: "What materials do they use to make the kite?",
        options: ["Plastic, glue, and rope", "Colored paper, wooden sticks, and string", "Metal wire and cloth", "Cardboard and tape"],
        correctIndex: 1,
        explanation:
          "The text says they use \"papel de colores, dos palos de madera y un poco de cuerda\" (colored paper, two wooden sticks, and some string).",
      },
      {
        question: "What colors is the finished kite?",
        options: ["Red and green", "Yellow and blue", "Black and white", "Pink and purple"],
        correctIndex: 1,
        explanation:
          "The text says \"Es amarilla y azul\" (it is yellow and blue).",
      },
      {
        question: "About how long do they fly the kite at the park?",
        options: ["Ten minutes", "About an hour", "All day", "Five minutes"],
        correctIndex: 1,
        explanation:
          "The text says \"Después de volar la cometa por una hora\" (after flying the kite for an hour).",
      },
    ],
  },
  {
    slug: "learning-to-swim",
    level: "A1",
    title: "Aprendo a nadar",
    subtitle:
      "A boy who is afraid of the water overcomes his fear during summer swimming lessons.",
    paragraphs: [
      "Bruno tiene siete años y tiene miedo del agua profunda. Este verano, sus papás lo inscriben en clases de natación. Bruno no está muy contento con la idea al principio. Prefiere jugar en el jardín y no ir a la piscina.",
      "El primer día de clase, Bruno se queda cerca del borde de la piscina. Su instructora se llama Carla y es muy paciente con él. \"No hay prisa, Bruno\", le dice ella con una sonrisa. Poco a poco, Bruno pone los pies en el agua.",
      "Durante las primeras clases, Bruno solo practica en la parte poco profunda. Aprende a mover los brazos y las piernas correctamente. Carla le enseña a poner la cara en el agua sin miedo. Bruno practica todos los días con mucha paciencia.",
      "Después de dos semanas, Bruno ya no tiene tanto miedo. Puede flotar en el agua sin ayuda de nadie. Carla le dice que está listo para nadar solo. Bruno respira profundo y decide intentarlo.",
      "Con mucho esfuerzo, Bruno nada de un lado a otro de la piscina. Sus brazos se mueven y sus piernas patalean con fuerza. Cuando llega al otro lado, Bruno grita de alegría. Sus papás, que miran desde las sillas, aplauden mucho.",
      "Al final del verano, Bruno nada como un pez en el agua. Ya no tiene miedo de la piscina profunda. Su instructora Carla está muy orgullosa de su progreso. Bruno dice que nadar ahora es su actividad favorita.",
    ],
    questions: [
      {
        question: "Why doesn't Bruno want to take swimming lessons at first?",
        options: ["He is afraid of deep water", "He doesn't like his instructor", "He prefers soccer", "He is too tired"],
        correctIndex: 0,
        explanation:
          "The text says Bruno \"tiene miedo del agua profunda\" (is afraid of deep water).",
      },
      {
        question: "What is the swim instructor's name?",
        options: ["Ana", "Carla", "Rosa", "Nora"],
        correctIndex: 1,
        explanation:
          "The text names her: \"Su instructora se llama Carla\" (his instructor is named Carla).",
      },
      {
        question: "How long does it take before Bruno can float without help?",
        options: ["Two days", "Two weeks", "Two months", "One year"],
        correctIndex: 1,
        explanation:
          "The text says \"Después de dos semanas, Bruno ya no tiene tanto miedo\" and can float, after two weeks.",
      },
    ],
  },
  {
    slug: "sunday-family-dinner",
    level: "A1",
    title: "La cena familiar del domingo",
    subtitle:
      "Cousins from out of town visit for a big Sunday dinner, and a shy boy finds a new friend.",
    paragraphs: [
      "Cada domingo, la familia de Julián se reúne para cenar juntos. Hoy es especial porque sus primos de otra ciudad vienen de visita. Julián está un poco nervioso porque no conoce bien a su primo Emilio. Julián es tímido con personas nuevas.",
      "La mamá de Julián prepara arroz, pollo y una ensalada grande. La casa huele muy rico toda la tarde. Julián ayuda a poner los platos y los vasos en la mesa. Su hermana pone las servilletas al lado de cada plato.",
      "Cuando llegan los primos, Julián se esconde un poco detrás de su papá. Emilio tiene la misma edad que Julián y lleva una pelota de fútbol. \"¿Quieres jugar antes de cenar?\", pregunta Emilio con una sonrisa amable. Julián dice que sí y los dos van al jardín.",
      "Los dos primos juegan fútbol por veinte minutos antes de cenar. Se ríen mucho y se hacen amigos rápidamente. Julián ya no se siente tímido con Emilio. Los dos hablan de sus juegos favoritos mientras juegan.",
      "A la hora de cenar, toda la familia se sienta junta en la mesa grande. Hay mucha comida deliciosa y muchas conversaciones alegres. Julián se sienta al lado de Emilio y comparten historias divertidas. El abuelo cuenta un chiste y todos ríen mucho.",
      "Después de la cena, todos comen un pastel de manzana. Julián y Emilio prometen jugar fútbol otra vez pronto. La familia se despide con abrazos grandes en la puerta. Julián piensa que los domingos en familia son los mejores días.",
    ],
    questions: [
      {
        question: "Why is Julián nervous at the start of the story?",
        options: ["He forgot to do his homework", "He doesn't know his cousin well and is shy", "He is in trouble with his parents", "He doesn't like rice"],
        correctIndex: 1,
        explanation:
          "The text says Julián \"no conoce bien a su primo Emilio\" and \"es tímido con personas nuevas\" (doesn't know his cousin well and is shy with new people).",
      },
      {
        question: "What does Emilio bring with him?",
        options: ["A video game", "A soccer ball", "A book", "A guitar"],
        correctIndex: 1,
        explanation:
          "The text says Emilio \"lleva una pelota de fútbol\" (carries a soccer ball).",
      },
      {
        question: "What dessert do they eat after dinner?",
        options: ["Chocolate cake", "Ice cream", "Apple cake", "Cookies"],
        correctIndex: 2,
        explanation:
          "The text says they eat \"un pastel de manzana\" (an apple cake).",
      },
    ],
  },
  {
    slug: "rainy-day-blanket-fort",
    level: "A1",
    title: "Un domingo sin luz",
    subtitle:
      "Two flatmates plan a lazy Sunday of films, but a power cut gives them a very different evening.",
    paragraphs: [
      "Es domingo y llueve mucho. Ana y Jorge comparten un piso pequeño en Bilbao. Hoy no quieren salir. Quieren ver una película en el sofá.",
      "A las cuatro, ¡no hay luz! La televisión y el wifi no funcionan. Los móviles tienen poca batería. \"¿Y ahora qué hacemos?\", pregunta Jorge.",
      "Ana busca velas en la cocina. Encuentra tres velas y una caja de cerillas. Jorge encuentra un juego de cartas viejo en un cajón.",
      "Con la luz de las velas, juegan a las cartas en la mesa del salón. Jorge gana la primera partida. Ana gana la segunda y la tercera.",
      "A las siete tienen hambre. La cocina es eléctrica y no funciona. En la nevera hay pan, queso, tomates y jamón. Preparan unos bocadillos y abren una botella de vino.",
      "Hablan mucho: de su trabajo, de sus familias, de sus viajes. Ana y Jorge viven juntos desde hace un año, pero normalmente hablan poco. Hoy hablan tres horas.",
      "A las diez, vuelve la luz. La televisión funciona otra vez. Jorge mira a Ana y pregunta: \"¿Otra partida?\" Ana apaga la televisión y sonríe.",
    ],
    questions: [
      {
        question: "Where do Ana and Jorge live?",
        options: ["In a house in Madrid", "In a small shared flat in Bilbao", "In a hotel", "With their parents"],
        correctIndex: 1,
        explanation:
          "\"Ana y Jorge comparten un piso pequeño en Bilbao.\"",
      },
      {
        question: "What happens at four o'clock?",
        options: ["A friend arrives", "The power goes out", "The rain stops", "They go to the cinema"],
        correctIndex: 1,
        explanation:
          "\"A las cuatro, ¡no hay luz!\"",
      },
      {
        question: "Who wins most of the card games?",
        options: ["Jorge", "Ana", "Nobody", "They don't finish"],
        correctIndex: 1,
        explanation:
          "\"Jorge gana la primera partida. Ana gana la segunda y la tercera.\"",
      },
      {
        question: "What does Ana do when the power comes back?",
        options: ["She watches a film", "She goes to bed", "She turns off the TV and smiles", "She calls her family"],
        correctIndex: 2,
        explanation:
          "\"Ana apaga la televisión y sonríe.\"",
      },
    ],
  },
  {
    slug: "the-new-student",
    level: "A1",
    title: "La estudiante nueva",
    subtitle:
      "A shy new girl at school makes her first friend at lunchtime through a shared love of drawing.",
    paragraphs: [
      "Sara es una estudiante nueva en la escuela. Su familia vive en la ciudad desde hace solo una semana. Sara no conoce a nadie y se siente muy sola. El primer día de clases, ella está muy nerviosa.",
      "En la clase, la maestra presenta a Sara a todos los estudiantes. Algunos niños sonríen, pero Sara no habla mucho. A la hora del almuerzo, Sara se sienta sola en una mesa. Saca su cuaderno y empieza a dibujar un gato.",
      "Una niña llamada Julia ve el dibujo de Sara desde otra mesa. Julia se acerca con curiosidad. \"¡Qué bonito dibujo!\", dice Julia con una sonrisa. \"¿Te gusta dibujar?\", pregunta ella a Sara.",
      "Sara sonríe por primera vez ese día. \"Sí, me encanta dibujar animales\", responde Sara con más confianza. Julia se sienta a su lado y saca su propio cuaderno. Las dos empiezan a dibujar juntas y hablan sobre sus animales favoritos.",
      "Julia invita a Sara a jugar en el recreo con sus otras amigas. Sara está un poco nerviosa, pero acepta la invitación. Las niñas juegan y se ríen mucho en el patio. Sara ya no se siente tan sola como antes.",
      "Al final del día, Sara camina a casa con una sonrisa grande. Le cuenta a su mamá sobre su nueva amiga Julia. Su mamá está muy contenta de escuchar la buena noticia. Sara piensa que su nueva escuela puede ser un buen lugar.",
    ],
    questions: [
      {
        question: "Why does Sara feel alone on her first day?",
        options: ["She is new and doesn't know anyone", "She forgot her lunch", "Her teacher is mean to her", "She missed the bus"],
        correctIndex: 0,
        explanation:
          "The text says \"Sara no conoce a nadie y se siente muy sola\" (Sara doesn't know anyone and feels very alone).",
      },
      {
        question: "What is Sara drawing when Julia notices her?",
        options: ["A house", "A cat", "A flower", "Her family"],
        correctIndex: 1,
        explanation:
          "The text says Sara \"empieza a dibujar un gato\" (starts to draw a cat).",
      },
      {
        question: "What does Julia invite Sara to do?",
        options: ["Do homework together", "Play at recess with her other friends", "Go to her house after school", "Join the soccer team"],
        correctIndex: 1,
        explanation:
          "The text says Julia invites her \"a jugar en el recreo con sus otras amigas\" (to play at recess with her other friends).",
      },
    ],
  },
  {
    slug: "camping-in-the-mountains",
    level: "A1",
    title: "Acampando en las montañas",
    subtitle:
      "A family's first camping trip is nearly ruined by rain until they spot something magical in the sky.",
    paragraphs: [
      "La familia Ruiz decide acampar en las montañas por primera vez. Empacan una tienda de campaña, sacos de dormir y linternas. Los niños, Pedro y Lola, están muy emocionados por la aventura. El viaje en coche dura casi tres horas.",
      "Cuando llegan, el papá arma la tienda de campaña cerca de un río. Lola ayuda a recoger piedras y ramas pequeñas para el campamento. Pedro explora el área cerca de los árboles altos. El aire de la montaña es fresco y limpio.",
      "Por la tarde, cocinan salchichas en una fogata pequeña. Todos se sientan alrededor del fuego y cuentan historias. De repente, empieza a llover fuerte y todos corren a la tienda. La familia está un poco triste porque quiere ver las estrellas.",
      "Dentro de la tienda, juegan a las cartas mientras escuchan la lluvia. Después de una hora, la lluvia para completamente. El papá sale primero y mira hacia arriba con sorpresa. \"¡Vengan rápido, miren el cielo!\", grita él muy emocionado.",
      "Toda la familia sale de la tienda y mira hacia arriba. El cielo está lleno de estrellas brillantes, más que nunca antes. Lola cuenta las estrellas y Pedro busca la Luna entre las nubes. Nunca ven un cielo tan hermoso en la ciudad.",
      "Esa noche, duermen en la tienda escuchando los sonidos del bosque. Al día siguiente, caminan cerca del río antes de volver a casa. Pedro dice que quiere acampar otra vez el próximo verano. Toda la familia está de acuerdo con una gran sonrisa.",
    ],
    questions: [
      {
        question: "Where do they set up the tent?",
        options: ["Near a river", "On top of a hill", "In a parking lot", "Next to their car"],
        correctIndex: 0,
        explanation:
          "The text says the dad sets up the tent \"cerca de un río\" (near a river).",
      },
      {
        question: "What do they do inside the tent while it rains?",
        options: ["Sleep right away", "Play cards", "Cook dinner", "Read maps"],
        correctIndex: 1,
        explanation:
          "The text says \"juegan a las cartas mientras escuchan la lluvia\" (they play cards while listening to the rain).",
      },
      {
        question: "What do they see after the rain stops?",
        options: ["A rainbow", "A sky full of bright stars", "Other campers", "Wild animals"],
        correctIndex: 1,
        explanation:
          "The text says \"El cielo está lleno de estrellas brillantes\" (the sky is full of bright stars).",
      },
    ],
  },
  {
    slug: "the-guitar-lesson",
    level: "A1",
    title: "La lección de guitarra",
    subtitle:
      "A frustrated beginner almost gives up on guitar until he finally plays his first full song.",
    paragraphs: [
      "Diego recibe una guitarra de regalo en su cumpleaños. Está muy emocionado, pero no sabe tocar ni una nota. Sus papás lo inscriben en clases con un maestro llamado Rafael. La primera clase es un poco difícil para Diego.",
      "Rafael le enseña a Diego cómo sostener la guitarra correctamente. También le enseña los nombres de las cuerdas. Al principio, a Diego le duelen un poco los dedos. Practicar es más difícil de lo que Diego piensa.",
      "Durante las primeras semanas, Diego solo aprende tres acordes simples. Practica todos los días después de la escuela, aunque a veces se frustra. Un día, no puede tocar un acorde correctamente y quiere dejar la guitarra. \"Esto es muy difícil\", piensa Diego con tristeza.",
      "Su hermana mayor escucha su frustración y decide ayudar. \"Al principio es difícil para todos los músicos\", le dice ella con paciencia. Ella le muestra un video de sus canciones favoritas. Diego decide intentarlo una vez más con más calma.",
      "Poco a poco, los dedos de Diego se sienten más fuertes. Los acordes ya no son tan difíciles como antes. Después de dos meses de práctica, Diego puede tocar una canción completa. Se siente muy orgulloso de su progreso.",
      "En la siguiente clase, Diego toca la canción para Rafael. Su maestro sonríe y aplaude con mucho entusiasmo. \"¡Excelente trabajo, Diego!\", dice Rafael feliz. Esa noche, Diego toca la canción para toda su familia en la sala.",
    ],
    questions: [
      {
        question: "Who teaches Diego's guitar lessons?",
        options: ["His sister", "Rafael", "His dad", "A friend from school"],
        correctIndex: 1,
        explanation:
          "The text says his teacher is \"un maestro llamado Rafael\" (a teacher named Rafael).",
      },
      {
        question: "Who helps Diego when he wants to quit?",
        options: ["His older sister", "His mom", "Rafael", "A classmate"],
        correctIndex: 0,
        explanation:
          "The text says \"Su hermana mayor escucha su frustración y decide ayudar\" (his older sister hears his frustration and decides to help).",
      },
      {
        question: "How long does it take before Diego can play a full song?",
        options: ["One week", "Two months", "One year", "One day"],
        correctIndex: 1,
        explanation:
          "The text says \"Después de dos meses de práctica, Diego puede tocar una canción completa\" (after two months of practice).",
      },
    ],
  },
  {
    slug: "the-first-snow",
    level: "A1",
    title: "La primera nieve",
    subtitle:
      "A boy who has never seen snow before wakes up to a white world and builds his first snowman.",
    paragraphs: [
      "Iker vive en una ciudad donde nunca nieva. Un día de invierno, su familia se muda a un pueblo en las montañas. Iker escucha que allí a veces nieva mucho. Él no conoce la nieve en persona.",
      "Una noche, el cielo está muy gris y hace mucho frío. Iker se duerme pensando en la posibilidad de nieve. A la mañana siguiente, pasa algo diferente cuando abre los ojos. La luz que entra por la ventana es muy blanca y brillante.",
      "Iker corre a la ventana y no puede creer lo que ve. ¡Todo el pueblo está cubierto de nieve blanca! Los árboles, los techos y las calles están completamente blancos. Iker grita de alegría y despierta a toda su familia.",
      "Rápidamente, Iker se pone un abrigo, botas y guantes calientes. Sale al jardín y siente la nieve fría bajo sus pies por primera vez. Su hermana pequeña sale también con una sonrisa enorme. Los dos deciden construir un muñeco de nieve juntos.",
      "Primero, hacen una bola grande de nieve para el cuerpo. Después, hacen una bola más pequeña para la cabeza. Usan piedras pequeñas para los ojos y una zanahoria para la nariz. El muñeco de nieve queda muy gracioso y bonito.",
      "Su papá les toma una foto al lado del muñeco de nieve. Iker está muy feliz de vivir su primer día de nieve. Esa noche, toma chocolate caliente y mira la nieve por la ventana. Iker piensa que el invierno en las montañas es mágico.",
    ],
    questions: [
      {
        question: "Why has Iker never seen snow before?",
        options: ["He is afraid of the cold", "He lives in a city where it never snows", "He always stays inside in winter", "He moved away before it ever snowed"],
        correctIndex: 1,
        explanation:
          "The text says Iker \"vive en una ciudad donde nunca nieva\" (lives in a city where it never snows).",
      },
      {
        question: "What do they use for the snowman's nose?",
        options: ["A button", "A carrot", "A stick", "A stone"],
        correctIndex: 1,
        explanation:
          "The text says they use \"una zanahoria para la nariz\" (a carrot for the nose).",
      },
      {
        question: "Who builds the snowman with Iker?",
        options: ["His dad", "His mom", "His little sister", "A neighbor"],
        correctIndex: 2,
        explanation:
          "The text says \"Su hermana pequeña sale también\" and the two decide to build the snowman \"juntos\" (his little sister comes out too, and they build it together).",
      },
    ],
  },
  {
    slug: "el-pastel-de-cumpleanos-de-mama",
    level: "A1",
    title: "El pastel de cumpleaños de mamá",
    subtitle:
      "A family bakes a birthday cake together to surprise their mother.",
    paragraphs: [
      "Hoy es el cumpleaños de mamá. Papá y los niños tienen un plan especial. Van a hacer un pastel de chocolate. Mamá no sabe nada.",
      "Papá saca los huevos, la harina y el azúcar. Los niños ayudan en la cocina. Ana mezcla la harina con el azúcar. Su hermano Luis rompe los huevos.",
      "Papá pone el pastel en el horno. Pronto, el pastel huele muy bien. Los niños esperan con mucha paciencia. Miran el reloj todo el tiempo.",
      "Después de una hora, el pastel está listo. Es grande y tiene un color marrón bonito. Papá lo saca del horno con cuidado.",
      "Ana decora el pastel con fresas rojas. Luis escribe \"Feliz cumpleaños\" con chocolate blanco. El pastel está precioso.",
      "Mamá entra en la cocina. Ve el pastel y sonríe. \"¡Qué sorpresa tan bonita!\", dice mamá. Ella está muy feliz.",
      "Toda la familia come el pastel junta. Mamá dice que es el mejor pastel del mundo. Es un día perfecto para la familia.",
    ],
    questions: [
      {
        question: "Whose birthday is it in the story?",
        options: ["Papá", "Mamá", "Ana", "Luis"],
        correctIndex: 1,
        explanation:
          "The story begins \"Hoy es el cumpleaños de mamá\" (Today is mom's birthday).",
      },
      {
        question: "What flavor cake does the family make?",
        options: ["Vanilla", "Strawberry", "Chocolate", "Lemon"],
        correctIndex: 2,
        explanation:
          "The text says they \"Van a hacer un pastel de chocolate\" (are going to make a chocolate cake).",
      },
      {
        question: "Who decorates the cake with strawberries?",
        options: ["Papá", "Luis", "Mamá", "Ana"],
        correctIndex: 3,
        explanation:
          "It says \"Ana decora el pastel con fresas rojas\" (Ana decorates the cake with red strawberries).",
      },
      {
        question: "How does mamá react when she sees the cake?",
        options: ["She is angry", "She is sad", "She smiles and is very happy", "She doesn't notice it"],
        correctIndex: 2,
        explanation:
          "The story says \"Ve el pastel y sonríe... Ella está muy feliz\" (She sees the cake and smiles... She is very happy).",
      },
    ],
  },
  {
    slug: "el-loro-parlanchin",
    level: "A1",
    title: "El loro parlanchín",
    subtitle:
      "A family's new parrot learns to repeat funny words around the house.",
    paragraphs: [
      "La familia García tiene un loro nuevo. El loro es verde y amarillo. Se llama Pepe. Pepe vive en una jaula grande en la sala.",
      "Pepe es muy inteligente. Le gusta repetir las palabras de la familia. Cada mañana dice \"¡Buenos días!\" muy fuerte.",
      "El hijo pequeño, Tomás, enseña palabras nuevas a Pepe. Tomás dice \"hola\" muchas veces. Pepe repite \"hola, hola, hola\".",
      "Un día, papá busca sus llaves. No las encuentra. De repente, Pepe dice \"¡las llaves están aquí!\". Papá está muy sorprendido.",
      "Las llaves están debajo del sofá. Papá las encuentra gracias a Pepe. Toda la familia se ríe mucho.",
      "Por las noches, Pepe también dice \"buenas noches\" antes de dormir. Le gusta mucho la atención de la familia.",
      "Ahora Pepe es parte importante de la familia. Todos los días aprende palabras nuevas. Es el loro más divertido del barrio.",
    ],
    questions: [
      {
        question: "What color is the parrot?",
        options: ["Blue and red", "Green and yellow", "White", "Black"],
        correctIndex: 1,
        explanation:
          "The story says \"El loro es verde y amarillo\" (The parrot is green and yellow).",
      },
      {
        question: "Who teaches Pepe new words?",
        options: ["Papá", "Mamá", "Tomás", "A neighbor"],
        correctIndex: 2,
        explanation:
          "It says \"Tomás enseña palabras nuevas a Pepe\" (Tomás teaches new words to Pepe).",
      },
      {
        question: "What does Pepe help papá find?",
        options: ["His shoes", "His phone", "His keys", "His glasses"],
        correctIndex: 2,
        explanation:
          "Papá \"busca sus llaves\" (looks for his keys) and Pepe says \"¡las llaves están aquí!\" (the keys are here).",
      },
      {
        question: "Where are the keys found?",
        options: ["In the kitchen", "Under the sofa", "On the table", "In the car"],
        correctIndex: 1,
        explanation:
          "The text says \"Las llaves están debajo del sofá\" (The keys are under the sofa).",
      },
    ],
  },
  {
    slug: "el-gato-no-quiere-el-bano",
    level: "A1",
    title: "El gato no quiere el baño",
    subtitle:
      "A girl tries to give her stubborn cat a bath, with messy but funny results.",
    paragraphs: [
      "Sofía tiene un gato blanco. Se llama Nube. Nube está muy sucio hoy. Sofía decide bañar a su gato.",
      "Sofía prepara el agua tibia en el baño. Pone jabón especial para gatos. Todo está listo para el baño de Nube.",
      "Pero Nube no quiere entrar en el agua. El gato corre por toda la casa. Sofía corre detrás de él.",
      "Nube se esconde debajo de la cama. Sofía busca a su gato con paciencia. Al final, encuentra a Nube en un rincón.",
      "Sofía lleva a Nube al baño con cuidado. El gato maúlla mucho. No le gusta el agua para nada.",
      "Sofía lava a Nube rápidamente. Usa una toalla suave después. El gato está mojado pero limpio.",
      "Al final, Nube está muy contento. Se seca al sol en la ventana. Sofía está feliz porque su gato está limpio.",
    ],
    questions: [
      {
        question: "What is the cat's name?",
        options: ["Sofía", "Nube", "Blanco", "Tibia"],
        correctIndex: 1,
        explanation:
          "The story says \"Se llama Nube\" (His name is Nube).",
      },
      {
        question: "Where does the cat hide?",
        options: ["Under the bed", "In the kitchen", "Outside", "In the closet"],
        correctIndex: 0,
        explanation:
          "It says \"Nube se esconde debajo de la cama\" (Nube hides under the bed).",
      },
      {
        question: "How does the cat feel about the water?",
        options: ["He loves it", "He doesn't like it at all", "He is scared of Sofía", "He is sleepy"],
        correctIndex: 1,
        explanation:
          "The text says \"No le gusta el agua para nada\" (He doesn't like the water at all).",
      },
      {
        question: "What does the cat do after the bath?",
        options: ["He runs away", "He sleeps in the bathtub", "He dries in the sun", "He eats"],
        correctIndex: 2,
        explanation:
          "The story says \"Se seca al sol en la ventana\" (He dries off in the sun by the window).",
      },
    ],
  },
  {
    slug: "panqueques-del-sabado",
    level: "A1",
    title: "Panqueques del sábado",
    subtitle:
      "A dad and his kids make pancakes for a fun Saturday breakfast.",
    paragraphs: [
      "Los sábados son especiales en casa de Diego. Su papá hace panqueques para el desayuno. Toda la familia ayuda en la cocina.",
      "Papá mezcla la harina, la leche y los huevos en un bol grande. Diego revuelve la mezcla con una cuchara. Su hermana Lucía pone la sartén en el fuego.",
      "Papá pone un poco de mantequilla en la sartén. La cocina huele muy rico. Los panqueques empiezan a cocinarse.",
      "Diego quiere panqueques con forma de corazón. Papá hace un panqueque especial para él. Lucía prefiere panqueques redondos y grandes.",
      "Los panqueques están listos en pocos minutos. Son dorados y suaves. Toda la familia pone la mesa junta.",
      "Diego pone miel en sus panqueques. Lucía prefiere fresas y azúcar. A mamá le gustan los panqueques con mantequilla.",
      "La familia desayuna junta y habla del fin de semana. Es un sábado perfecto. Diego ya quiere hacer panqueques otra vez.",
    ],
    questions: [
      {
        question: "Who makes the pancakes?",
        options: ["Mamá", "Papá", "Lucía", "A neighbor"],
        correctIndex: 1,
        explanation:
          "The story says \"Su papá hace panqueques para el desayuno\" (His dad makes pancakes for breakfast).",
      },
      {
        question: "What shape pancake does Diego want?",
        options: ["Round", "Square", "Heart-shaped", "Star-shaped"],
        correctIndex: 2,
        explanation:
          "It says \"Diego quiere panqueques con forma de corazón\" (Diego wants heart-shaped pancakes).",
      },
      {
        question: "What does Lucía put on her pancakes?",
        options: ["Honey", "Strawberries and sugar", "Butter", "Nothing"],
        correctIndex: 1,
        explanation:
          "The text says \"Lucía prefiere fresas y azúcar\" (Lucía prefers strawberries and sugar).",
      },
      {
        question: "When does this pancake tradition happen?",
        options: ["Every Monday", "On Saturdays", "Only on birthdays", "Only in summer"],
        correctIndex: 1,
        explanation:
          "The story opens with \"Los sábados son especiales en casa de Diego\" (Saturdays are special at Diego's house).",
      },
    ],
  },
  {
    slug: "el-jardin-de-tomates",
    level: "A1",
    title: "El jardín de tomates",
    subtitle:
      "A family grows tomatoes together and turns them into a tasty dinner.",
    paragraphs: [
      "En el patio de la casa hay un jardín pequeño. La familia Ruiz cultiva tomates allí. Cada mañana, riegan las plantas con agua.",
      "Los tomates son verdes al principio. Con el sol y el agua, los tomates crecen mucho. Poco a poco se ponen rojos.",
      "La hija menor, Marta, cuida las plantas todos los días. Le gusta mucho la jardinería. Habla con las plantas cuando las riega.",
      "Un día de verano, los tomates están perfectos. Son grandes, rojos y jugosos. Es hora de recogerlos del jardín.",
      "Marta y su mamá recogen muchos tomates en una cesta. Los tomates pesan bastante. La cesta está muy llena.",
      "Por la noche, mamá cocina una salsa de tomate. Usa los tomates frescos del jardín. La cocina huele a tomate y albahaca.",
      "La familia cena pasta con la salsa de tomate. Todos dicen que es la mejor pasta del año. Marta está muy orgullosa de sus tomates.",
    ],
    questions: [
      {
        question: "Where do the tomatoes grow?",
        options: ["In a store", "In the backyard garden", "In the kitchen", "At a friend's house"],
        correctIndex: 1,
        explanation:
          "The story says \"En el patio de la casa hay un jardín pequeño\" (There is a small garden in the house's patio).",
      },
      {
        question: "Who takes care of the plants every day?",
        options: ["Papá", "Mamá", "Marta", "A neighbor"],
        correctIndex: 2,
        explanation:
          "It says \"La hija menor, Marta, cuida las plantas todos los días\" (The youngest daughter, Marta, takes care of the plants every day).",
      },
      {
        question: "What does mamá make with the tomatoes?",
        options: ["Soup", "A sauce for pasta", "A juice", "A salad"],
        correctIndex: 1,
        explanation:
          "The text says \"mamá cocina una salsa de tomate\" (mom cooks a tomato sauce), which they eat with pasta.",
      },
      {
        question: "How does Marta feel at the end of the story?",
        options: ["Sad", "Bored", "Proud", "Tired"],
        correctIndex: 2,
        explanation:
          "The story ends \"Marta está muy orgullosa de sus tomates\" (Marta is very proud of her tomatoes).",
      },
    ],
  },
  {
    slug: "la-tormenta-de-la-noche",
    level: "A1",
    title: "La tormenta de la noche",
    subtitle:
      "A family gathers together at home to stay cozy during a nighttime thunderstorm.",
    paragraphs: [
      "Es de noche y hay una tormenta grande. El cielo está muy oscuro. Se oyen truenos fuertes afuera.",
      "La pequeña Elena tiene un poco de miedo. Los truenos son muy ruidosos. Elena corre al cuarto de sus padres.",
      "Mamá abraza a Elena con cariño. \"No pasa nada, mi amor\", dice mamá. \"La tormenta no puede entrar en la casa.\"",
      "Papá enciende unas velas en la sala. Toda la familia está junta en el sofá. Afuera, la lluvia cae muy fuerte.",
      "Papá cuenta una historia divertida para distraer a Elena. Ella escucha con atención. Poco a poco, Elena está más tranquila.",
      "El hermano de Elena, Pablo, cuenta los segundos entre el relámpago y el trueno. \"¡La tormenta está lejos!\", dice Pablo.",
      "Después de un rato, la tormenta pasa. El cielo está más tranquilo. Elena se duerme feliz entre sus padres.",
    ],
    questions: [
      {
        question: "What frightens Elena?",
        options: ["A dog", "The dark", "Loud thunder", "A spider"],
        correctIndex: 2,
        explanation:
          "The story says \"Los truenos son muy ruidosos\" (The thunder is very loud), and Elena is scared of it.",
      },
      {
        question: "Where does Elena run to?",
        options: ["The kitchen", "Her parents' room", "The garden", "Her brother's room"],
        correctIndex: 1,
        explanation:
          "It says \"Elena corre al cuarto de sus padres\" (Elena runs to her parents' room).",
      },
      {
        question: "What does papá do to calm Elena?",
        options: ["He sings a song", "He tells a fun story", "He turns on the TV", "He calls a doctor"],
        correctIndex: 1,
        explanation:
          "The text says \"Papá cuenta una historia divertida para distraer a Elena\" (Papá tells a fun story to distract Elena).",
      },
      {
        question: "What does Pablo do during the storm?",
        options: ["He counts the seconds between lightning and thunder", "He cries", "He goes outside", "He sleeps"],
        correctIndex: 0,
        explanation:
          "It says \"Pablo cuenta los segundos entre el relámpago y el trueno\" (Pablo counts the seconds between the lightning and the thunder).",
      },
    ],
  },
  {
    slug: "el-conejo-en-el-jardin",
    level: "A1",
    title: "El conejo en el jardín",
    subtitle:
      "A pet rabbit gets loose in the yard and eats the family's vegetables.",
    paragraphs: [
      "La familia Torres tiene un conejo blanco. Se llama Copito. Copito vive en una jaula en el jardín.",
      "Un día, la puerta de la jaula está abierta. Copito sale y explora el jardín. Está muy contento de estar libre.",
      "En el jardín hay un huerto con lechugas y zanahorias. A Copito le gustan mucho las verduras. Empieza a comer las lechugas.",
      "El hijo mayor, Iván, ve a Copito en el huerto. \"¡Copito, no!\", grita Iván. Pero el conejo sigue comiendo.",
      "Iván trae unas zanahorias de la cocina. Las pone en el suelo cerca de la jaula. Copito ve las zanahorias y va hacia ellas.",
      "Copito entra en la jaula para comer las zanahorias. Iván cierra la puerta con cuidado. Ahora el conejo está seguro otra vez.",
      "El huerto tiene menos lechugas ahora, pero no importa. La familia se ríe de la aventura de Copito. Van a cerrar la jaula mejor la próxima vez.",
    ],
    questions: [
      {
        question: "What is the rabbit's name?",
        options: ["Iván", "Torres", "Copito", "Lechuga"],
        correctIndex: 2,
        explanation:
          "The story says \"Se llama Copito\" (His name is Copito).",
      },
      {
        question: "What does the rabbit eat in the garden?",
        options: ["Flowers", "Lettuce", "Bread", "Only grass"],
        correctIndex: 1,
        explanation:
          "It says \"Empieza a comer las lechugas\" (He starts eating the lettuce).",
      },
      {
        question: "How does Iván get the rabbit back into the cage?",
        options: ["He chases it", "He uses carrots", "He calls a neighbor", "He waits all day"],
        correctIndex: 1,
        explanation:
          "The text says Iván \"trae unas zanahorias\" and \"Copito ve las zanahorias y va hacia ellas\" (brings carrots and Copito sees the carrots and goes toward them).",
      },
      {
        question: "What does the family decide to do afterward?",
        options: ["Give away the rabbit", "Close the cage door better next time", "Build a bigger garden", "Stop growing vegetables"],
        correctIndex: 1,
        explanation:
          "The story ends \"Van a cerrar la jaula mejor la próxima vez\" (They are going to close the cage better next time).",
      },
    ],
  },
  {
    slug: "un-dia-de-mucho-viento",
    level: "A1",
    title: "Un día de mucho viento",
    subtitle:
      "A very windy day blows the family's laundry all over the yard.",
    paragraphs: [
      "Hoy hace mucho viento. Las nubes se mueven muy rápido en el cielo. Los árboles se mueven de un lado a otro.",
      "Mamá pone la ropa limpia en la cuerda del patio. Hay camisas, calcetines y toallas. El viento empieza a soplar más fuerte.",
      "De repente, el viento se lleva una camisa. La camisa vuela por todo el patio. Después, un calcetín también vuela lejos.",
      "Los niños, Marco y Sara, corren para atrapar la ropa. Es muy divertido. Marco atrapa la camisa cerca del árbol.",
      "Sara corre detrás del calcetín. El calcetín cae encima de una flor. Sara lo recoge y se ríe mucho.",
      "Mamá también busca las toallas. Una toalla está en el techo del garaje. Papá la baja con una escalera.",
      "Al final, toda la ropa está en una cesta grande. La familia entra en casa a descansar. Es un día de viento muy divertido.",
    ],
    questions: [
      {
        question: "What is mamá doing at the start of the story?",
        options: ["Cooking", "Hanging clean laundry outside", "Cleaning windows", "Reading"],
        correctIndex: 1,
        explanation:
          "The story says \"Mamá pone la ropa limpia en la cuerda del patio\" (Mom puts the clean laundry on the patio clothesline).",
      },
      {
        question: "What happens because of the wind?",
        options: ["The laundry gets wet", "The laundry flies away", "The trees fall down", "It starts to rain"],
        correctIndex: 1,
        explanation:
          "It says \"el viento se lleva una camisa. La camisa vuela por todo el patio\" (the wind carries off a shirt; the shirt flies around the whole patio).",
      },
      {
        question: "Where does the sock land?",
        options: ["On a flower", "In a tree", "On the roof", "In the street"],
        correctIndex: 0,
        explanation:
          "The text says \"El calcetín cae encima de una flor\" (The sock falls onto a flower).",
      },
      {
        question: "Where is one of the towels stuck?",
        options: ["In the garden", "On the garage roof", "In the car", "Under a chair"],
        correctIndex: 1,
        explanation:
          "It says \"Una toalla está en el techo del garaje\" (A towel is on the garage roof).",
      },
    ],
  },
  {
    slug: "la-abuela-teje-una-bufanda",
    level: "A1",
    title: "La abuela teje una bufanda",
    subtitle:
      "A grandmother teaches her granddaughter how to knit a warm scarf for winter.",
    paragraphs: [
      "La abuela Rosa sabe tejer muy bien. Todos los inviernos, teje ropa para su familia. Hoy quiere enseñarle a tejer a su nieta Valentina.",
      "Valentina tiene ocho años. Está muy emocionada de aprender. Se sienta al lado de su abuela en el sofá.",
      "La abuela tiene lana de muchos colores. Valentina elige el color azul. \"Es mi color favorito\", dice Valentina.",
      "La abuela muestra los movimientos con las agujas. Primero es difícil para Valentina. Sus manos no saben qué hacer.",
      "Poco a poco, Valentina practica más. Sus movimientos son más fáciles ahora. La bufanda empieza a crecer, vuelta a vuelta.",
      "Después de varios días, la bufanda azul está terminada. Es un poco corta, pero muy bonita. Valentina está muy orgullosa.",
      "Valentina le da la bufanda a su abuela como regalo. \"¡Gracias, mi amor!\", dice la abuela feliz. Ahora la abuela tiene una bufanda especial de su nieta.",
    ],
    questions: [
      {
        question: "What does abuela Rosa know how to do well?",
        options: ["Cook", "Knit", "Paint", "Sing"],
        correctIndex: 1,
        explanation:
          "The story says \"La abuela Rosa sabe tejer muy bien\" (Grandma Rosa knows how to knit very well).",
      },
      {
        question: "What color yarn does Valentina choose?",
        options: ["Red", "Green", "Blue", "Yellow"],
        correctIndex: 2,
        explanation:
          "It says \"Valentina elige el color azul\" (Valentina chooses the color blue).",
      },
      {
        question: "How does Valentina feel when she finishes the scarf?",
        options: ["Disappointed", "Proud", "Bored", "Tired"],
        correctIndex: 1,
        explanation:
          "The text says \"Valentina está muy orgullosa\" (Valentina is very proud).",
      },
      {
        question: "Who receives the finished scarf as a gift?",
        options: ["Valentina", "Valentina's mom", "Abuela Rosa", "A friend"],
        correctIndex: 2,
        explanation:
          "The story ends \"Valentina le da la bufanda a su abuela como regalo\" (Valentina gives the scarf to her grandma as a gift).",
      },
    ],
  },
  {
    slug: "el-desayuno-en-la-cama",
    level: "A1",
    title: "El desayuno en la cama",
    subtitle:
      "Two kids surprise their mother with breakfast in bed on a Sunday morning.",
    paragraphs: [
      "Es domingo por la mañana. Los hermanos Nico y Emma se despiertan temprano. Tienen un plan secreto para mamá.",
      "Van a la cocina en silencio. Papá los ayuda un poco. Preparan tostadas, fruta y un jugo de naranja.",
      "Nico pone las tostadas en un plato bonito. Emma corta un plátano y unas fresas. Papá hace el café de mamá.",
      "Ponen todo en una bandeja grande. Emma pone una flor pequeña al lado del plato. \"¡Está perfecto!\", dice Nico.",
      "Los niños caminan despacio hacia el cuarto de mamá. Tienen mucho cuidado con la bandeja. No quieren derramar el jugo.",
      "Mamá está dormida todavía. Emma dice suavemente: \"¡Buenos días, mamá!\". Mamá abre los ojos y ve la bandeja.",
      "Mamá está muy sorprendida y feliz. \"¡Qué desayuno tan rico!\", dice mamá. Abraza a sus dos hijos con mucho cariño.",
    ],
    questions: [
      {
        question: "What day of the week is it?",
        options: ["Saturday", "Sunday", "Monday", "Friday"],
        correctIndex: 1,
        explanation:
          "The story begins \"Es domingo por la mañana\" (It is Sunday morning).",
      },
      {
        question: "Who helps the kids in the kitchen?",
        options: ["Grandma", "A neighbor", "Papá", "No one"],
        correctIndex: 2,
        explanation:
          "It says \"Papá los ayuda un poco\" (Papá helps them a little).",
      },
      {
        question: "What does Emma put next to the plate?",
        options: ["A card", "A small flower", "A candle", "A toy"],
        correctIndex: 1,
        explanation:
          "The text says \"Emma pone una flor pequeña al lado del plato\" (Emma puts a small flower next to the plate).",
      },
      {
        question: "How does mamá react to breakfast in bed?",
        options: ["She is upset", "She is surprised and happy", "She is not hungry", "She goes back to sleep"],
        correctIndex: 1,
        explanation:
          "The story says \"Mamá está muy sorprendida y feliz\" (Mom is very surprised and happy).",
      },
    ],
  },
  {
    slug: "la-tortuga-lenta",
    level: "A1",
    title: "La tortuga lenta",
    subtitle:
      "A boy searches the whole house for his slow, missing pet turtle.",
    paragraphs: [
      "Bruno tiene una tortuga pequeña. Se llama Tito. Tito vive en una caja con agua y piedras.",
      "Un día, Bruno no encuentra a Tito en su caja. \"¡Tito no está!\", dice Bruno preocupado. Empieza a buscar por toda la casa.",
      "Bruno mira debajo del sofá. No hay nada allí. Luego mira detrás de las cortinas. Tito tampoco está allí.",
      "Bruno camina muy despacio, igual que Tito. Piensa dónde puede estar una tortuga tan lenta. Decide buscar en la cocina.",
      "En la cocina, hay un plato con lechuga en el suelo. Bruno mira detrás del plato. ¡Allí está Tito, comiendo tranquilo!",
      "Bruno está muy contento de encontrar a su tortuga. \"¡Qué lento eres, Tito!\", dice Bruno con una sonrisa.",
      "Bruno lleva a Tito de vuelta a su caja. Ahora Bruno cierra la caja con más cuidado. No quiere perder a Tito otra vez.",
    ],
    questions: [
      {
        question: "What is the turtle's name?",
        options: ["Bruno", "Tito", "Lento", "Sofá"],
        correctIndex: 1,
        explanation:
          "The story says \"Se llama Tito\" (His name is Tito).",
      },
      {
        question: "Where does Bruno finally find the turtle?",
        options: ["In the bathroom", "In the kitchen", "In the garden", "In his bedroom"],
        correctIndex: 1,
        explanation:
          "It says \"En la cocina, hay un plato con lechuga... ¡Allí está Tito!\" (In the kitchen, there is a plate with lettuce... There is Tito!).",
      },
      {
        question: "What is the turtle doing when Bruno finds him?",
        options: ["Sleeping", "Eating lettuce", "Swimming", "Hiding under a chair"],
        correctIndex: 1,
        explanation:
          "The text says \"¡Allí está Tito, comiendo tranquilo!\" (There is Tito, calmly eating!).",
      },
      {
        question: "What does Bruno do at the end to prevent this from happening again?",
        options: ["He gets a new turtle", "He closes the box more carefully", "He sells the turtle", "He puts it outside"],
        correctIndex: 1,
        explanation:
          "The story ends \"Bruno cierra la caja con más cuidado\" (Bruno closes the box more carefully).",
      },
    ],
  },
  {
    slug: "galletas-para-el-vecino",
    level: "A1",
    title: "Galletas para el vecino",
    subtitle:
      "A family bakes cookies together to welcome their new elderly neighbor.",
    paragraphs: [
      "Hay un vecino nuevo en la calle. Se llama don Carlos y es una persona mayor. Vive solo en la casa azul.",
      "La familia Pérez quiere ser amable con don Carlos. Deciden hacer galletas para darle la bienvenida. Toda la familia ayuda en la cocina.",
      "Mamá mezcla la mantequilla con el azúcar. Los niños, Rita y Bruno, añaden harina y chocolate. La cocina huele delicioso.",
      "Papá pone las galletas en el horno. Rita y Bruno esperan con impaciencia. Miran por la ventana del horno.",
      "Después de quince minutos, las galletas están listas. Son doradas y huelen a chocolate. Bruno pone las galletas en una caja bonita.",
      "La familia camina hasta la casa de don Carlos. Rita toca el timbre con cuidado. Don Carlos abre la puerta con una sonrisa.",
      "\"¡Bienvenido al barrio!\", dice papá. Don Carlos recibe la caja de galletas muy contento. Ahora tiene nuevos amigos en su calle.",
    ],
    questions: [
      {
        question: "Who is don Carlos?",
        options: ["The mailman", "A new elderly neighbor", "Bruno's uncle", "A teacher"],
        correctIndex: 1,
        explanation:
          "The story says \"Se llama don Carlos y es una persona mayor\" and calls him a \"vecino nuevo\" (new neighbor).",
      },
      {
        question: "What does the family decide to make for him?",
        options: ["A cake", "Bread", "Cookies", "Soup"],
        correctIndex: 2,
        explanation:
          "It says \"Deciden hacer galletas para darle la bienvenida\" (They decide to make cookies to welcome him).",
      },
      {
        question: "Who adds the flour and chocolate to the mix?",
        options: ["Mamá", "Papá", "Rita and Bruno", "Don Carlos"],
        correctIndex: 2,
        explanation:
          "The text says \"Los niños, Rita y Bruno, añaden harina y chocolate\" (The kids, Rita and Bruno, add flour and chocolate).",
      },
      {
        question: "How does don Carlos react to the gift?",
        options: ["He is confused", "He is happy and smiles", "He refuses it", "He is not home"],
        correctIndex: 1,
        explanation:
          "The story says \"Don Carlos abre la puerta con una sonrisa\" and \"recibe la caja de galletas muy contento\" (opens the door with a smile and receives the box of cookies very happily).",
      },
    ],
  },
  {
    slug: "el-pez-dorado",
    level: "A1",
    title: "El pez dorado",
    subtitle:
      "A boy cleans his goldfish's tank and gives it a bigger new home.",
    paragraphs: [
      "Adrián tiene un pez dorado. Se llama Sol. Sol vive en una pecera pequeña en su cuarto.",
      "Un sábado, Adrián decide limpiar la pecera. El agua está un poco sucia. Sol nada de un lado a otro.",
      "Adrián pone a Sol en un vaso con agua limpia por un momento. Luego, limpia la pecera con cuidado. Quita las piedras y las lava bien.",
      "Mamá tiene una buena idea. \"¿Por qué no compramos una pecera más grande?\", pregunta mamá. Adrián está muy feliz con la idea.",
      "Van juntos a la tienda de mascotas. Compran una pecera grande y bonita. También compran piedras de colores nuevas.",
      "En casa, Adrián prepara la pecera nueva. Pone agua limpia y las piedras de colores. Todo está listo para Sol.",
      "Adrián pone a Sol en su nueva casa. El pez nada feliz por todo el espacio. Ahora Sol tiene una pecera mucho más grande.",
    ],
    questions: [
      {
        question: "What is the fish's name?",
        options: ["Adrián", "Dorado", "Sol", "Pecera"],
        correctIndex: 2,
        explanation:
          "The story says \"Se llama Sol\" (His name is Sol).",
      },
      {
        question: "What does Adrián do with the fish while cleaning the tank?",
        options: ["He puts the fish in a glass of clean water", "He lets the fish swim in the sink", "He gives the fish to a neighbor", "He empties the tank without moving the fish"],
        correctIndex: 0,
        explanation:
          "It says \"Adrián pone a Sol en un vaso con agua limpia por un momento\" (Adrián puts Sol in a glass of clean water for a moment).",
      },
      {
        question: "What does mamá suggest?",
        options: ["Getting a new fish", "Buying a bigger tank", "Giving the fish away", "Cleaning the tank less often"],
        correctIndex: 1,
        explanation:
          "The text says mamá asks \"¿Por qué no compramos una pecera más grande?\" (Why don't we buy a bigger tank?).",
      },
      {
        question: "How does the fish seem in its new home?",
        options: ["Scared", "Happy, swimming around the space", "Hungry", "Sick"],
        correctIndex: 1,
        explanation:
          "The story ends \"El pez nada feliz por todo el espacio\" (The fish swims happily through all the space).",
      },
    ],
  },
  {
    slug: "la-manana-con-niebla",
    level: "A1",
    title: "La mañana con niebla",
    subtitle:
      "A family wakes up to a thick, mysterious fog covering their whole street.",
    paragraphs: [
      "Esta mañana, todo está diferente. Hay mucha niebla en la calle. No se puede ver casi nada.",
      "Clara mira por la ventana de su cuarto. Normalmente ve el árbol grande y la casa de enfrente. Hoy solo ve una nube blanca.",
      "\"¡Papá, no veo nada afuera!\", dice Clara. Papá se ríe un poco. \"Es niebla, mi amor. Es normal en las mañanas frías.\"",
      "Clara y su papá salen a caminar un poco. El aire está fresco y húmedo. Todo está muy silencioso y tranquilo.",
      "De repente, ven la forma de un gato entre la niebla. Es el gato del vecino. Camina despacio por la acera.",
      "Poco a poco, el sol empieza a salir. La niebla desaparece lentamente. Las casas y los árboles aparecen otra vez.",
      "Al final de la mañana, el cielo está claro y azul. Clara puede ver toda la calle. La niebla es una aventura especial para ella.",
    ],
    questions: [
      {
        question: "What covers the street this morning?",
        options: ["Snow", "Rain", "Fog", "Smoke"],
        correctIndex: 2,
        explanation:
          "The story says \"Hay mucha niebla en la calle\" (There is a lot of fog on the street).",
      },
      {
        question: "What can Clara see from her window this morning?",
        options: ["The tree and house across the street", "Only a white cloud", "The sun", "Her friends"],
        correctIndex: 1,
        explanation:
          "It says \"Hoy solo ve una nube blanca\" (Today she only sees a white cloud).",
      },
      {
        question: "What animal do they see in the fog?",
        options: ["A dog", "A bird", "A cat", "A rabbit"],
        correctIndex: 2,
        explanation:
          "The text says \"ven la forma de un gato entre la niebla\" (they see the shape of a cat in the fog).",
      },
      {
        question: "What happens to the fog by the end of the story?",
        options: ["It gets thicker", "It turns to rain", "It disappears as the sun comes out", "It stays all day"],
        correctIndex: 2,
        explanation:
          "It says \"el sol empieza a salir. La niebla desaparece lentamente\" (the sun starts to come out; the fog slowly disappears).",
      },
    ],
  },
  {
    slug: "papa-arregla-la-silla",
    level: "A1",
    title: "Papá arregla la silla",
    subtitle:
      "A dad and his son fix a broken kitchen chair together on a Sunday afternoon.",
    paragraphs: [
      "En la cocina hay una silla vieja. Una pata de la silla está rota. Nadie puede sentarse en ella.",
      "Papá decide arreglar la silla el domingo. Su hijo Tomás quiere ayudar. \"¿Puedo ayudarte, papá?\", pregunta Tomás.",
      "Papá busca sus herramientas en el garaje. Tiene un martillo, clavos y pegamento especial para madera. Pone todo en el suelo del patio.",
      "Primero, papá limpia la pata rota. Pone pegamento en la madera. Tomás sostiene la pata con cuidado mientras papá trabaja.",
      "Papá usa el martillo para poner unos clavos pequeños. Tomás mira con atención cada movimiento. Quiere aprender a arreglar cosas también.",
      "Después de una hora, la silla está lista. Papá prueba la silla con cuidado. La pata está fuerte otra vez.",
      "Tomás se sienta en la silla arreglada. \"¡Funciona muy bien!\", dice Tomás contento. Papá está orgulloso de su ayudante pequeño.",
    ],
    questions: [
      {
        question: "What is broken in the kitchen?",
        options: ["A table", "A chair leg", "A window", "A door"],
        correctIndex: 1,
        explanation:
          "The story says \"Una pata de la silla está rota\" (A leg of the chair is broken).",
      },
      {
        question: "When does papá fix the chair?",
        options: ["On Monday", "On Sunday", "At night", "During breakfast"],
        correctIndex: 1,
        explanation:
          "It says \"Papá decide arreglar la silla el domingo\" (Papá decides to fix the chair on Sunday).",
      },
      {
        question: "What does Tomás do while papá works?",
        options: ["He watches TV", "He holds the chair leg carefully", "He plays outside", "He reads a book"],
        correctIndex: 1,
        explanation:
          "The text says \"Tomás sostiene la pata con cuidado mientras papá trabaja\" (Tomás carefully holds the leg while papá works).",
      },
      {
        question: "How does the chair feel after the repair?",
        options: ["Still broken", "Strong again", "Wobbly", "Painted a new color"],
        correctIndex: 1,
        explanation:
          "The story says \"La pata está fuerte otra vez\" (The leg is strong again).",
      },
    ],
  },
  {
    slug: "el-chocolate-caliente",
    level: "A1",
    title: "El chocolate caliente",
    subtitle:
      "On a very cold afternoon, a grandmother makes hot chocolate for her grandchildren.",
    paragraphs: [
      "Hoy hace mucho frío afuera. El cielo está gris y el viento es fuerte. Los niños Iris y Beto están en casa de su abuela.",
      "\"Tengo frío, abuela\", dice Iris. La abuela sonríe y va a la cocina. \"Voy a preparar algo especial para ustedes\", dice.",
      "La abuela pone leche en una olla. Añade chocolate y un poco de azúcar. La cocina empieza a oler muy dulce.",
      "Beto mira la olla con curiosidad. \"¿Qué es eso, abuela?\", pregunta. \"Es chocolate caliente. Es perfecto para un día frío\", responde la abuela.",
      "La abuela sirve el chocolate en dos tazas grandes. Pone una nube pequeña de crema encima de cada taza. Las tazas están calientes.",
      "Iris y Beto se sientan cerca de la ventana. Toman el chocolate caliente despacio. Desde adentro, calentitos y felices, miran el viento.",
      "\"Este es el mejor chocolate del mundo, abuela\", dice Beto. La abuela los abraza con cariño. El frío ya no les importa.",
    ],
    questions: [
      {
        question: "How is the weather described in the story?",
        options: ["Hot and sunny", "Cold and windy with a gray sky", "Rainy", "Snowy"],
        correctIndex: 1,
        explanation:
          "The story says \"hace mucho frío afuera. El cielo está gris y el viento es fuerte\" (it is very cold outside; the sky is gray and the wind is strong).",
      },
      {
        question: "What does abuela make for the kids?",
        options: ["Soup", "Hot chocolate", "Tea", "Coffee"],
        correctIndex: 1,
        explanation:
          "The text says \"Es chocolate caliente\" (It is hot chocolate).",
      },
      {
        question: "What does abuela put on top of the hot chocolate?",
        options: ["Chocolate chips", "A small cloud of cream", "Cinnamon", "Marshmallows"],
        correctIndex: 1,
        explanation:
          "It says \"Pone una nube pequeña de crema encima de cada taza\" (She puts a small cloud of cream on top of each cup).",
      },
      {
        question: "How do the kids feel by the end of the story?",
        options: ["Still cold and unhappy", "Warm and happy", "Sleepy", "Bored"],
        correctIndex: 1,
        explanation:
          "The story says they are \"calentitos y felices\" (warm and happy) and \"El frío ya no les importa\" (the cold no longer bothers them).",
      },
    ],
  },
  {
    slug: "las-flores-de-primavera",
    level: "A1",
    title: "Las flores de primavera",
    subtitle:
      "A family plants colorful flowers in their garden to welcome the arrival of spring.",
    paragraphs: [
      "Llega la primavera y los días son más cálidos. El sol brilla más y los pájaros cantan por la mañana. Es el momento perfecto para el jardín.",
      "La familia Vega quiere plantar flores nuevas. Van a la tienda de plantas el sábado. Compran semillas de muchos colores.",
      "En casa, papá prepara la tierra del jardín. La mamá y los niños abren los paquetes de semillas. Hay semillas de flores rojas, amarillas y moradas.",
      "Cada persona planta un tipo de flor. La pequeña Luna planta las semillas amarillas. Su hermano planta las rojas cerca de la puerta.",
      "Riegan las semillas todos los días con mucho cuidado. Esperan pacientemente. El sol ayuda a las plantas a crecer rápido.",
      "Después de dos semanas, aparecen las primeras flores. Son pequeñas pero muy bonitas. Luna está muy emocionada de verlas.",
      "Al final de la primavera, el jardín está lleno de colores. Hay flores rojas, amarillas y moradas por todas partes. La familia disfruta del jardín cada tarde.",
    ],
    questions: [
      {
        question: "What season is arriving in the story?",
        options: ["Summer", "Autumn", "Spring", "Winter"],
        correctIndex: 2,
        explanation:
          "The story begins \"Llega la primavera\" (Spring is arriving).",
      },
      {
        question: "What does the family buy at the store?",
        options: ["Vegetables", "Flower seeds", "Trees", "Garden tools"],
        correctIndex: 1,
        explanation:
          "It says \"Compran semillas de muchos colores\" (They buy seeds of many colors).",
      },
      {
        question: "What color seeds does Luna plant?",
        options: ["Red", "Yellow", "Purple", "Blue"],
        correctIndex: 1,
        explanation:
          "The text says \"La pequeña Luna planta las semillas amarillas\" (Little Luna plants the yellow seeds).",
      },
      {
        question: "How long does it take for the first flowers to appear?",
        options: ["One day", "One week", "Two weeks", "A whole year"],
        correctIndex: 2,
        explanation:
          "The story says \"Después de dos semanas, aparecen las primeras flores\" (After two weeks, the first flowers appear).",
      },
    ],
  },
  {
    slug: "el-hamster-escapa",
    level: "A1",
    title: "El hámster escapa",
    subtitle:
      "A family's pet hamster gets out of its cage and hides somewhere in the house.",
    paragraphs: [
      "Leo tiene un hámster pequeño. Se llama Nuez. Nuez vive en una jaula en el cuarto de Leo.",
      "Una tarde, Leo abre la jaula para darle comida a Nuez. Por descuido, no cierra bien la puerta. Nuez sale de la jaula muy rápido.",
      "\"¡Mamá, Nuez no está en la jaula!\", grita Leo asustado. Toda la familia empieza a buscar al hámster por la casa.",
      "Papá mira debajo de los muebles con una linterna. Mamá busca en la cocina. Leo busca en su propio cuarto con mucho cuidado.",
      "Su hermana pequeña, Vera, tiene una idea. \"Los hámsters buscan comida\", dice Vera. Pone unas semillas en el suelo cerca de la jaula.",
      "Todos esperan en silencio. Después de unos minutos, Nuez sale de detrás de una caja. Camina hacia las semillas despacio.",
      "Leo agarra a Nuez con mucho cuidado. Lo pone otra vez en la jaula. Esta vez, Leo cierra la puerta muy bien.",
    ],
    questions: [
      {
        question: "What is the hamster's name?",
        options: ["Leo", "Vera", "Nuez", "Mamá"],
        correctIndex: 2,
        explanation:
          "The story says \"Se llama Nuez\" (His name is Nuez).",
      },
      {
        question: "How does the hamster escape?",
        options: ["Someone lets it out on purpose", "The cage door isn't closed properly", "It chews through the cage", "A cat opens the cage"],
        correctIndex: 1,
        explanation:
          "It says Leo \"no cierra bien la puerta. Nuez sale de la jaula\" (doesn't close the door properly; Nuez gets out of the cage).",
      },
      {
        question: "What is Vera's idea to find the hamster?",
        options: ["Call its name", "Put seeds near the cage", "Look outside", "Ask a neighbor"],
        correctIndex: 1,
        explanation:
          "The text says Vera \"pone unas semillas en el suelo cerca de la jaula\" (puts some seeds on the floor near the cage).",
      },
      {
        question: "What does Leo do differently at the end?",
        options: ["He gets a bigger cage", "He closes the door very well this time", "He gives away the hamster", "He stops feeding it"],
        correctIndex: 1,
        explanation:
          "The story ends \"Leo cierra la puerta muy bien\" (Leo closes the door very well).",
      },
    ],
  },
  {
    slug: "la-pizza-familiar",
    level: "A1",
    title: "La pizza familiar",
    subtitle:
      "A family makes homemade pizza together, each person choosing their own toppings.",
    paragraphs: [
      "Los viernes por la noche son especiales en casa de Marta. Toda la familia hace pizza junta. Es una tradición que les gusta mucho.",
      "Mamá prepara la masa con harina, agua y un poco de sal. La masa es suave y elástica. Los niños ayudan a estirarla en la mesa.",
      "Cada persona elige sus ingredientes favoritos. A Marta le gusta el queso y el jamón. A su hermano Pablo le gustan los champiñones.",
      "Papá pone salsa de tomate en la masa. Después, cada niño pone sus ingredientes en su parte de la pizza. La pizza tiene muchos colores.",
      "Papá pone la pizza en el horno caliente. Toda la familia espera en la cocina. El olor a queso y tomate llena la casa.",
      "Después de veinte minutos, la pizza está lista. El queso está dorado y burbujeante. Todos están muy hambrientos.",
      "La familia se sienta a la mesa y come la pizza junta. Marta dice que su parte con jamón es la más rica. Los viernes de pizza son el momento favorito de la semana.",
    ],
    questions: [
      {
        question: "When do they make pizza together?",
        options: ["Sunday mornings", "Friday nights", "Wednesday afternoons", "Saturday lunch"],
        correctIndex: 1,
        explanation:
          "The story says \"Los viernes por la noche son especiales en casa de Marta. Toda la familia hace pizza junta\" (Friday nights are special at Marta's house; the whole family makes pizza together).",
      },
      {
        question: "What does mamá make the dough with?",
        options: ["Rice and water", "Flour, water, and salt", "Corn and milk", "Only water"],
        correctIndex: 1,
        explanation:
          "It says mamá \"prepara la masa con harina, agua y un poco de sal\" (prepares the dough with flour, water, and a little salt).",
      },
      {
        question: "What topping does Pablo like?",
        options: ["Ham", "Mushrooms", "Pineapple", "Olives"],
        correctIndex: 1,
        explanation:
          "The text says \"A su hermano Pablo le gustan los champiñones\" (His brother Pablo likes mushrooms).",
      },
      {
        question: "How long does the pizza cook?",
        options: ["Five minutes", "Ten minutes", "Twenty minutes", "One hour"],
        correctIndex: 2,
        explanation:
          "The story says \"Después de veinte minutos, la pizza está lista\" (After twenty minutes, the pizza is ready).",
      },
    ],
  },
  {
    slug: "ventana-con-hielo",
    level: "A1",
    title: "Ventana con hielo",
    subtitle:
      "On the coldest morning of the year, two siblings discover ice patterns on their bedroom window.",
    paragraphs: [
      "Es una mañana muy fría de invierno. Cuando Iris se despierta, ve algo extraño en su ventana. Hay dibujos blancos de hielo en el cristal.",
      "\"¡Mira esto!\", dice Iris a su hermano Diego. Los dos miran la ventana con los ojos muy abiertos. El hielo forma líneas como plantas y estrellas.",
      "\"¿Por qué hay hielo dentro de la casa?\", pregunta Diego. Mamá explica: \"Hace mucho frío afuera. El agua en la ventana se congela por la noche.\"",
      "Los niños tocan el cristal con un dedo. Está muy frío. El hielo se derrite un poco donde tocan.",
      "Diego quiere dibujar las formas de hielo en un papel. Busca sus colores y una hoja blanca. Dibuja las líneas y las estrellas de hielo.",
      "Mamá prepara chocolate caliente para los dos. \"Es un buen día para quedarse en casa\", dice mamá. Iris y Diego están de acuerdo.",
      "Después del desayuno, el sol sale y el hielo de la ventana desaparece. Pero Diego todavía tiene su dibujo especial. Va a guardarlo para siempre.",
    ],
    questions: [
      {
        question: "What do the siblings see on their window?",
        options: ["Raindrops", "Ice patterns", "A spider web", "Dust"],
        correctIndex: 1,
        explanation:
          "The story says \"Hay dibujos blancos de hielo en el cristal\" (There are white ice drawings on the glass).",
      },
      {
        question: "Why does mamá say the ice forms on the window?",
        options: ["Someone painted the window", "The water on the window freezes at night because it's very cold", "The window is broken", "It's a special glass"],
        correctIndex: 1,
        explanation:
          "Mamá explains \"Hace mucho frío afuera. El agua en la ventana se congela por la noche\" (It's very cold outside. The water on the window freezes at night).",
      },
      {
        question: "What does Diego do with the ice patterns?",
        options: ["He photographs them", "He draws them on paper", "He scrapes them off", "He ignores them"],
        correctIndex: 1,
        explanation:
          "The text says \"Diego quiere dibujar las formas de hielo en un papel\" (Diego wants to draw the ice shapes on paper).",
      },
      {
        question: "What happens to the ice by the end of the story?",
        options: ["It stays all week", "It disappears when the sun comes out", "It turns to snow", "It breaks the window"],
        correctIndex: 1,
        explanation:
          "It says \"el sol sale y el hielo de la ventana desaparece\" (the sun comes out and the ice on the window disappears).",
      },
    ],
  },
  {
    slug: "el-club-de-lectura",
    level: "A1",
    title: "El club de lectura",
    subtitle:
      "A shy girl named Ana makes a new friend at her school's Thursday reading club.",
    paragraphs: [
      "Ana entra en la biblioteca de la escuela. Hay un club de lectura los jueves. A Ana le gusta leer libros de aventuras.",
      "El club tiene seis estudiantes. Cada semana, ellos leen un libro diferente. Hoy leen un libro sobre un dragón.",
      "Ana no habla mucho porque es un poco tímida. Pero le gusta escuchar las ideas de sus compañeros. Ella escribe notas en un cuaderno.",
      "Uno de los niños se llama Diego. Diego lee muy rápido y siempre tiene preguntas interesantes. Ana quiere ser amiga de Diego.",
      "Después de leer, los estudiantes hablan del libro. Diego pregunta: \"¿Por qué está triste el dragón?\" Ana piensa un momento y responde.",
      "Ana dice: \"El dragón está triste porque no tiene amigos.\" Diego sonríe. Le gusta mucho la respuesta de Ana.",
      "Al final del club, Diego invita a Ana a leer el próximo libro juntos. Ana está muy feliz. Ahora tiene un nuevo amigo en el club.",
    ],
    questions: [
      {
        question: "On what day does the reading club meet?",
        options: ["Monday", "Wednesday", "Thursday", "Friday"],
        correctIndex: 2,
        explanation:
          "The story says the club meets \"los jueves\" (on Thursdays).",
      },
      {
        question: "What book do the students read today?",
        options: ["A book about a princess", "A book about a dragon", "A book about a robot", "A book about a dog"],
        correctIndex: 1,
        explanation:
          "The text says \"leen un libro sobre un dragón\" (they read a book about a dragon).",
      },
      {
        question: "How is Ana described in the story?",
        options: ["Talkative", "A bit shy", "Angry", "Tired"],
        correctIndex: 1,
        explanation:
          "The story states Ana \"es un poco tímida\" (is a bit shy).",
      },
      {
        question: "What does Diego invite Ana to do at the end?",
        options: ["Play soccer", "Eat lunch", "Read the next book together", "Go to the library alone"],
        correctIndex: 2,
        explanation:
          "Diego \"invita a Ana a leer el próximo libro juntos\" (invites Ana to read the next book together).",
      },
    ],
  },
  {
    slug: "la-feria-de-ciencias",
    level: "A1",
    title: "La feria de empleo",
    subtitle:
      "Two friends go to a job fair: an engineer with ten copies of his CV and a cook with a box of biscuits.",
    paragraphs: [
      "Hoy hay una feria de empleo en la universidad. Lucas y Sara son amigos. Los dos buscan trabajo.",
      "Lucas es ingeniero. Quiere trabajar en una empresa de energía solar. Lleva diez currículums en una carpeta.",
      "Sara es cocinera. Quiere trabajar en un hotel grande. Lleva su currículum y una caja de galletas.",
      "En la feria hay muchas empresas y mucha gente. Lucas habla con una empresa de paneles solares. Explica sus proyectos con mucha energía.",
      "Sara visita el puesto de una cadena de hoteles. Habla con la jefa de cocina y abre su caja de galletas.",
      "La jefa de cocina prueba una galleta. \"¡Qué rica!\", dice. \"¿Puedes venir a una prueba el lunes?\"",
      "Por la tarde, Lucas recibe una llamada. La empresa de paneles solares quiere una entrevista con él el martes.",
      "Lucas y Sara celebran con un café. \"La próxima vez, yo también llevo galletas\", dice Lucas. Sara ríe.",
    ],
    questions: [
      {
        question: "Where is the job fair?",
        options: ["At a hotel", "At the university", "At a solar panel factory", "At a café"],
        correctIndex: 1,
        explanation:
          "\"Hoy hay una feria de empleo en la universidad.\"",
      },
      {
        question: "What does Sara bring besides her CV?",
        options: ["Ten copies of her CV", "A box of biscuits", "A cake", "Coffee"],
        correctIndex: 1,
        explanation:
          "\"Lleva su currículum y una caja de galletas.\"",
      },
      {
        question: "What does the head chef ask Sara?",
        options: ["To come for a trial on Monday", "To send her CV by email", "To make more biscuits", "To call on Tuesday"],
        correctIndex: 0,
        explanation:
          "\"¿Puedes venir a una prueba el lunes?\"",
      },
      {
        question: "What happens to Lucas in the afternoon?",
        options: ["He gets a call: the solar company wants an interview on Tuesday", "He loses his folder", "He gets a job at the hotel", "He goes home"],
        correctIndex: 0,
        explanation:
          "\"Lucas recibe una llamada. La empresa de paneles solares quiere una entrevista con él el martes.\"",
      },
    ],
  },
  {
    slug: "el-actor-nuevo",
    level: "A1",
    title: "El actor nuevo",
    subtitle:
      "A shy new student named Pablo auditions for the school play and wins an important role.",
    paragraphs: [
      "En la clase de teatro, la profesora anuncia una obra nueva. La obra se llama \"El rey y el zorro\". Todos los estudiantes quieren un papel.",
      "Pablo es un estudiante nuevo en la clase de teatro. Él es un poco tímido, pero le gusta mucho actuar. Pablo practica todos los días en casa.",
      "La profesora organiza las audiciones. Cada estudiante lee unas líneas frente a la clase. Pablo está nervioso, pero respira profundo.",
      "Cuando es el turno de Pablo, él lee el texto del zorro. Habla con voz fuerte y clara. Sus compañeros escuchan con atención.",
      "La profesora sonríe después de la audición de Pablo. \"Tienes mucho talento\", dice ella. Pablo está muy sorprendido.",
      "Al día siguiente, la profesora anuncia los papeles. Pablo va a ser el zorro en la obra. Sus compañeros lo felicitan.",
      "Pablo llama a su familia con la buena noticia. Está muy feliz y un poco nervioso también. Ahora practica su texto cada noche.",
    ],
    questions: [
      {
        question: "What is the name of the school play?",
        options: ["El rey y el zorro", "El lobo y la luna", "La reina del mar", "El gato negro"],
        correctIndex: 0,
        explanation:
          "The story says \"La obra se llama 'El rey y el zorro'.\"",
      },
      {
        question: "How is Pablo described?",
        options: ["Very tall", "A bit shy but he likes acting a lot", "Very angry", "Bored"],
        correctIndex: 1,
        explanation:
          "The text says \"Él es un poco tímido, pero le gusta mucho actuar.\"",
      },
      {
        question: "What role does Pablo get?",
        options: ["The king", "The fox", "The narrator", "He does not get a role"],
        correctIndex: 1,
        explanation:
          "The story says \"Pablo va a ser el zorro en la obra\" (Pablo is going to be the fox in the play).",
      },
      {
        question: "What does Pablo do every night now?",
        options: ["Sleeps early", "Watches television", "Practices his lines", "Plays video games"],
        correctIndex: 2,
        explanation:
          "The text ends with \"Ahora practica su texto cada noche\" (Now he practices his lines every night).",
      },
    ],
  },
  {
    slug: "la-competencia-de-deletreo",
    level: "A1",
    title: "La noche de preguntas",
    subtitle:
      "Every Thursday, Elena's team plays the quiz at her local bar. Tonight is the final of the year.",
    paragraphs: [
      "Elena trabaja en un banco. Los jueves por la noche, va al bar de su barrio. Allí hay un concurso de preguntas.",
      "Elena juega con su equipo: Pedro, Rosa y Tomás. El equipo se llama \"Los Sabios\". Elena estudia toda la semana: geografía, historia y deportes.",
      "Este jueves es la final del año. El premio es una cena para cuatro personas en un buen restaurante.",
      "El bar está lleno. Hay doce equipos. Las preguntas son difíciles. \"¿Cuál es la capital de Australia?\" Elena escribe la respuesta: Canberra.",
      "Después de cuarenta preguntas, dos equipos tienen los mismos puntos: Los Sabios y Las Lechuzas. Marisa, la amiga de Elena, es la capitana de Las Lechuzas.",
      "Hay una última pregunta: \"¿Cuántos huesos tiene el cuerpo humano?\" Los dos equipos escriben: doscientos seis. ¡Otra vez los mismos puntos!",
      "El dueño del bar ríe. \"Bueno, una cena para ocho personas\", dice. El sábado, los dos equipos cenan juntos. Ahora todos son amigos.",
    ],
    questions: [
      {
        question: "Where is the quiz?",
        options: ["At Elena's bank", "At the bar in her neighborhood", "At a restaurant", "At Marisa's house"],
        correctIndex: 1,
        explanation:
          "\"Los jueves por la noche, va al bar de su barrio. Allí hay un concurso de preguntas.\"",
      },
      {
        question: "What is the prize for the final?",
        options: ["Money", "A trip to Australia", "Dinner for four at a good restaurant", "A book"],
        correctIndex: 2,
        explanation:
          "\"El premio es una cena para cuatro personas en un buen restaurante.\"",
      },
      {
        question: "Who is the captain of the other team?",
        options: ["Rosa", "Marisa, Elena's friend", "The bar owner", "Tomás"],
        correctIndex: 1,
        explanation:
          "\"Marisa, la amiga de Elena, es la capitana de Las Lechuzas.\"",
      },
      {
        question: "How does the bar owner solve the tie?",
        options: ["He asks another question", "He gives the prize to Elena's team", "He gives a dinner for eight people", "He cancels the prize"],
        correctIndex: 2,
        explanation:
          "\"Bueno, una cena para ocho personas.\"",
      },
    ],
  },
  {
    slug: "el-estuche-perdido",
    level: "A1",
    title: "El estuche perdido",
    subtitle:
      "Carlos loses his special pencil case at school, and his friend Rosa helps him find it.",
    paragraphs: [
      "Carlos busca su estuche de lápices por toda la clase. No está en su mochila. No está debajo de la mesa tampoco.",
      "Carlos está muy preocupado porque el estuche es un regalo de su abuela. Tiene lápices de colores y una goma especial adentro. Sin el estuche, Carlos no puede terminar su dibujo.",
      "Su amiga Rosa ve la cara triste de Carlos. \"¿Qué buscas?\", pregunta Rosa. Carlos explica el problema con voz baja.",
      "Rosa decide ayudar a Carlos. Los dos buscan en la biblioteca y en el patio. No encuentran el estuche en ningún lugar.",
      "Rosa tiene una idea. \"¿Tiene alguien tu estuche?\", pregunta ella. Carlos recuerda algo importante de repente.",
      "En la clase de arte, Miguel usa el estuche de Carlos. Los dos amigos caminan hacia la mesa de Miguel. El estuche está ahí, debajo de un papel.",
      "Miguel pide perdón y le devuelve el estuche. Carlos está muy contento de tener su estuche otra vez. Rosa y Carlos son buenos amigos ahora.",
    ],
    questions: [
      {
        question: "Who gave Carlos the pencil case?",
        options: ["His mom", "His grandmother", "His sister", "His teacher"],
        correctIndex: 1,
        explanation:
          "The story says the pencil case \"es un regalo de su abuela\" (is a gift from his grandmother).",
      },
      {
        question: "Who helps Carlos look for the pencil case?",
        options: ["Miguel", "Rosa", "His mom", "The teacher"],
        correctIndex: 1,
        explanation:
          "The text says \"Rosa decide ayudar a Carlos\" (Rosa decides to help Carlos).",
      },
      {
        question: "Where do they finally find the pencil case?",
        options: ["In the library", "In the yard", "On Miguel's table", "In Carlos's backpack"],
        correctIndex: 2,
        explanation:
          "The story says \"El estuche está ahí\" referring to \"la mesa de Miguel\" (Miguel's table), under a paper.",
      },
      {
        question: "Why does Miguel have the pencil case?",
        options: ["He steals it", "He uses it during art class", "He finds it on the floor", "It is his own pencil case"],
        correctIndex: 1,
        explanation:
          "The text says \"En la clase de arte, Miguel usa el estuche de Carlos\" (In art class, Miguel uses Carlos's pencil case).",
      },
    ],
  },
  {
    slug: "la-clase-de-ajedrez",
    level: "A1",
    title: "La clase de ajedrez",
    subtitle:
      "Iván loses a chess match to a new classmate but learns a valuable new strategy from her.",
    paragraphs: [
      "Todos los martes, Iván va a la clase de ajedrez después de la escuela. Le gusta mucho pensar en las jugadas. Su pieza favorita es el caballo.",
      "En la clase hay ocho mesas con tableros de ajedrez. Los estudiantes juegan en parejas. El profesor camina entre las mesas y observa.",
      "Hoy Iván juega contra una niña nueva. Se llama Nora y es muy buena jugadora. Iván está un poco nervioso.",
      "El juego dura treinta minutos. Nora mueve sus piezas con mucho cuidado. Iván piensa mucho antes de cada jugada.",
      "Al final, Nora gana el juego con una jugada inteligente. Iván no está triste porque aprende algo nuevo. \"Buena jugada\", dice Iván.",
      "Nora le enseña a Iván una nueva estrategia con el caballo. Iván escucha con mucho interés. Ahora quiere practicar más en casa.",
      "Al final de la clase, Iván y Nora deciden ser compañeros de juego cada semana. El profesor está contento porque los dos estudiantes trabajan bien juntos.",
    ],
    questions: [
      {
        question: "What is Iván's favorite chess piece?",
        options: ["The rook", "The knight", "The queen", "The pawn"],
        correctIndex: 1,
        explanation:
          "The story says \"Su pieza favorita es el caballo\" (His favorite piece is the knight).",
      },
      {
        question: "What is the name of the new girl who wins the game?",
        options: ["Rosa", "Elena", "Nora", "Marta"],
        correctIndex: 2,
        explanation:
          "The text says \"Se llama Nora y es muy buena jugadora\" (Her name is Nora and she is a very good player).",
      },
      {
        question: "How long does the game last?",
        options: ["Fifteen minutes", "Thirty minutes", "One hour", "Five minutes"],
        correctIndex: 1,
        explanation:
          "The story says \"El juego dura treinta minutos\" (The game lasts thirty minutes).",
      },
      {
        question: "What do Iván and Nora decide at the end?",
        options: ["To stop playing chess", "To be game partners every week", "To switch clubs", "To play only once"],
        correctIndex: 1,
        explanation:
          "The text says they \"deciden ser compañeros de juego cada semana\" (decide to be game partners every week).",
      },
    ],
  },
  {
    slug: "el-equipo-de-baloncesto",
    level: "A1",
    title: "El equipo de baloncesto",
    subtitle:
      "Hugo is nervous about basketball tryouts but makes the school team thanks to his speed.",
    paragraphs: [
      "Hugo quiere estar en el equipo de baloncesto de la escuela. Las pruebas son el lunes por la tarde. Hugo practica los tiros todos los días en el parque.",
      "En las pruebas, hay veinte estudiantes en la cancha. El entrenador explica los ejercicios. Todos corren, saltan y practican tiros.",
      "Hugo está nervioso porque no es muy alto. Pero él corre muy rápido y pasa el balón bien. El entrenador observa con atención.",
      "Durante un ejercicio, Hugo pasa el balón a su compañero en el momento perfecto. El equipo anota una canasta. El entrenador sonríe y escribe algo en su papel.",
      "Al final de las pruebas, el entrenador habla con cada estudiante. \"Tu velocidad es muy buena\", dice el entrenador a Hugo. Hugo está feliz con el comentario.",
      "Al día siguiente, la escuela publica la lista del equipo. Hugo busca su nombre con nervios. ¡Su nombre está en la lista!",
      "Hugo llama a sus padres con la buena noticia. Su familia está muy orgullosa de él. Ahora Hugo practica cada día para el primer partido.",
    ],
    questions: [
      {
        question: "When are the basketball tryouts?",
        options: ["Monday afternoon", "Friday morning", "Saturday", "Sunday"],
        correctIndex: 0,
        explanation:
          "The story says \"Las pruebas son el lunes por la tarde\" (Tryouts are Monday afternoon).",
      },
      {
        question: "Why is Hugo nervous?",
        options: ["He does not run fast", "He is not very tall", "He does not like basketball", "He arrives late"],
        correctIndex: 1,
        explanation:
          "The text says \"Hugo está nervioso porque no es muy alto\" (Hugo is nervous because he is not very tall).",
      },
      {
        question: "What does the coach praise about Hugo?",
        options: ["His height", "His speed", "His strength", "His voice"],
        correctIndex: 1,
        explanation:
          "The coach says \"Tu velocidad es muy buena\" (Your speed is very good).",
      },
      {
        question: "What is the final result for Hugo?",
        options: ["Hugo does not make the team", "Hugo's name is on the team list", "Hugo gets injured", "The team loses"],
        correctIndex: 1,
        explanation:
          "The story says \"¡Su nombre está en la lista!\" (His name is on the list!).",
      },
    ],
  },
  {
    slug: "la-bicicleta-nueva",
    level: "A1",
    title: "La bicicleta nueva",
    subtitle:
      "Vera learns to ride her new bike without training wheels with help from her older brother.",
    paragraphs: [
      "Vera recibe una bicicleta nueva de color azul. Es un regalo de cumpleaños. Vera quiere aprender a montar sin las ruedas pequeñas.",
      "Su hermano mayor, Tomás, decide ayudarla. Van al parque cerca de su casa. El parque tiene un camino largo y plano.",
      "Tomás sostiene la bicicleta mientras Vera se sube. Vera pone los pies en los pedales con cuidado. Está un poco nerviosa al principio.",
      "\"No mires el suelo, mira adelante\", dice Tomás. Vera mira hacia el camino. Empieza a pedalear despacio.",
      "Tomás corre al lado de la bicicleta y sostiene el asiento. Poco a poco, Vera pedalea más rápido. De repente, Tomás suelta la bicicleta sin decir nada.",
      "Vera monta sola por unos segundos. Luego mira hacia atrás y ve a Tomás lejos. \"¡Estoy montando sola!\", grita ella muy emocionada.",
      "Vera practica en el parque toda la tarde. Ahora monta su bicicleta con mucha confianza. Está muy orgullosa de su nuevo talento.",
    ],
    questions: [
      {
        question: "What color is Vera's new bike?",
        options: ["Red", "Blue", "Green", "Yellow"],
        correctIndex: 1,
        explanation:
          "The story says \"Vera recibe una bicicleta nueva de color azul\" (Vera receives a new blue bike).",
      },
      {
        question: "Who helps Vera learn to ride?",
        options: ["Her dad", "Her older brother Tomás", "Her mom", "Her cousin"],
        correctIndex: 1,
        explanation:
          "The text says \"Su hermano mayor, Tomás, decide ayudarla\" (Her older brother, Tomás, decides to help her).",
      },
      {
        question: "What advice does Tomás give Vera?",
        options: ["\"Look at the ground\"", "\"Don't look at the ground, look ahead\"", "\"Pedal slowly always\"", "\"Use the training wheels\""],
        correctIndex: 1,
        explanation:
          "Tomás says \"No mires el suelo, mira adelante\" (Don't look at the ground, look ahead).",
      },
      {
        question: "What happens when Tomás lets go of the bike?",
        options: ["Vera falls", "Vera rides on her own", "Vera stops", "Tomás holds it again"],
        correctIndex: 1,
        explanation:
          "The story says \"Vera monta sola por unos segundos\" (Vera rides alone for a few seconds).",
      },
    ],
  },
  {
    slug: "el-concurso-de-dibujo",
    level: "A1",
    title: "El concurso de dibujo",
    subtitle:
      "Isabel draws a dolphin for the town library's drawing contest and wins second place.",
    paragraphs: [
      "La biblioteca del pueblo organiza un concurso de dibujo. El tema es \"Mi animal favorito\". Isabel decide dibujar un delfín.",
      "Isabel practica su dibujo muchas veces en casa. Usa lápices azules y grises. Su mamá la ayuda con los detalles del agua.",
      "El día del concurso, muchos niños llegan a la biblioteca con sus dibujos. Hay dibujos de perros, gatos, leones y pájaros. Isabel pone su dibujo en la mesa con los otros.",
      "Un grupo de jueces camina por la sala. Miran cada dibujo con cuidado. Isabel espera con las manos juntas.",
      "Los jueces hablan entre ellos por unos minutos. Después, anuncian los ganadores. Isabel escucha su nombre con sorpresa.",
      "Isabel gana el segundo lugar en el concurso. Recibe un libro nuevo y un certificado. Está muy contenta con su premio.",
      "En casa, Isabel pone el certificado en la pared de su cuarto. Ya piensa en un nuevo dibujo para el próximo año. Quiere dibujar una tortuga marina.",
    ],
    questions: [
      {
        question: "What is the theme of the drawing contest?",
        options: ["My family", "My favorite animal", "My city", "My favorite food"],
        correctIndex: 1,
        explanation:
          "The story says \"El tema es 'Mi animal favorito'.\"",
      },
      {
        question: "What animal does Isabel draw?",
        options: ["A dog", "A lion", "A dolphin", "A bird"],
        correctIndex: 2,
        explanation:
          "The text says \"Isabel decide dibujar un delfín\" (Isabel decides to draw a dolphin).",
      },
      {
        question: "What place does Isabel win?",
        options: ["First place", "Second place", "Third place", "No place"],
        correctIndex: 1,
        explanation:
          "The story says \"Isabel gana el segundo lugar en el concurso\" (Isabel wins second place in the contest).",
      },
      {
        question: "What does Isabel want to draw next year?",
        options: ["A dolphin again", "A sea turtle", "A cat", "A horse"],
        correctIndex: 1,
        explanation:
          "The text ends with \"Quiere dibujar una tortuga marina\" (She wants to draw a sea turtle).",
      },
    ],
  },
  {
    slug: "la-clase-de-baile",
    level: "A1",
    title: "La clase de baile",
    subtitle:
      "Clara practices hard for a dance recital and performs salsa with her partner in front of the families.",
    paragraphs: [
      "Todos los miércoles, Clara va a su clase de baile en el centro comunitario. Le gusta mucho bailar salsa. Su profesora se llama Rosa.",
      "Hoy la profesora anuncia un espectáculo especial. Los estudiantes van a bailar frente a las familias. Clara está emocionada, pero también nerviosa.",
      "Clara practica los pasos nuevos con su compañero, Javier. Los dos cuentan los pasos en voz alta: \"Uno, dos, tres, y giro.\"",
      "Al principio, Clara comete algunos errores con los giros. Javier la ayuda con paciencia. \"Practicamos otra vez\", dice él con una sonrisa.",
      "Las semanas pasan y Clara mejora mucho. Ya baila los pasos sin pensar mucho. Está muy orgullosa de su progreso.",
      "El día del espectáculo, el salón está lleno de familias. Clara ve a sus padres en la primera fila. Su corazón late muy rápido.",
      "La música empieza y Clara baila con Javier. Los dos bailan perfectamente juntos. Al final, todos aplauden con mucha alegría.",
    ],
    questions: [
      {
        question: "On what day is Clara's dance class?",
        options: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        correctIndex: 2,
        explanation:
          "The story says \"Todos los miércoles, Clara va a su clase de baile\" (Every Wednesday, Clara goes to her dance class).",
      },
      {
        question: "What kind of dance does Clara like?",
        options: ["Ballet", "Salsa", "Tango", "Hip hop"],
        correctIndex: 1,
        explanation:
          "The text says \"Le gusta mucho bailar salsa\" (She likes dancing salsa very much).",
      },
      {
        question: "Who is Clara's dance partner?",
        options: ["Pablo", "Miguel", "Javier", "Hugo"],
        correctIndex: 2,
        explanation:
          "The story says \"Clara practica los pasos nuevos con su compañero, Javier.\"",
      },
      {
        question: "Where do Clara's parents sit during the show?",
        options: ["In the last row", "Near the door", "In the front row", "Standing up"],
        correctIndex: 2,
        explanation:
          "The text says \"Clara ve a sus padres en la primera fila\" (Clara sees her parents in the front row).",
      },
    ],
  },
  {
    slug: "la-biblioteca-del-barrio",
    level: "A1",
    title: "La biblioteca del barrio",
    subtitle:
      "Nora enjoys a storytime at her neighborhood library and checks out a book about space.",
    paragraphs: [
      "La biblioteca del barrio abre un espacio nuevo para niños. Tiene sillones cómodos y muchos libros de colores. Nora visita la biblioteca cada sábado.",
      "Hoy hay una actividad especial: un bibliotecario lee un cuento en voz alta. Muchos niños se sientan en el suelo para escuchar. Nora se sienta cerca de la ventana.",
      "El cuento habla de un ratón que viaja por el mundo. Los niños escuchan con mucha atención. Algunos hacen preguntas sobre el ratón.",
      "Después del cuento, el bibliotecario invita a los niños a buscar sus propios libros. Nora camina entre los estantes altos. Busca un libro sobre el espacio.",
      "Nora encuentra un libro con fotos de planetas y estrellas. Le gusta mucho la portada azul. Decide llevar el libro a casa.",
      "En la mesa de préstamos, el bibliotecario escanea el libro de Nora. \"Tienes tres semanas para leerlo\", explica él. Nora sonríe y guarda el libro en su mochila.",
      "En casa, Nora lee el libro con su hermano pequeño. Los dos miran las fotos de los planetas juntos. Nora ya quiere volver a la biblioteca el próximo sábado.",
    ],
    questions: [
      {
        question: "On what day does Nora visit the library?",
        options: ["Friday", "Saturday", "Sunday", "Monday"],
        correctIndex: 1,
        explanation:
          "The story says \"Nora visita la biblioteca cada sábado\" (Nora visits the library every Saturday).",
      },
      {
        question: "What is the storytime story about?",
        options: ["A mouse that travels the world", "A princess", "A dragon", "A boat"],
        correctIndex: 0,
        explanation:
          "The text says \"El cuento habla de un ratón que viaja por el mundo.\"",
      },
      {
        question: "What topic does Nora look for a book about?",
        options: ["Animals", "Space", "Sports", "Cooking"],
        correctIndex: 1,
        explanation:
          "The story says \"Busca un libro sobre el espacio\" (She looks for a book about space).",
      },
      {
        question: "How long can Nora keep the book?",
        options: ["One week", "Two weeks", "Three weeks", "One month"],
        correctIndex: 2,
        explanation:
          "The librarian says \"Tienes tres semanas para leerlo\" (You have three weeks to read it).",
      },
    ],
  },
  {
    slug: "el-desfile-del-pueblo",
    level: "A1",
    title: "El desfile del pueblo",
    subtitle:
      "Pedro and his family watch their town's annual parade, from a school band to a fire truck.",
    paragraphs: [
      "Cada año, el pueblo organiza un desfile en la calle principal. Hay música, banderas y muchos colores. Toda la familia de Pedro va a ver el desfile.",
      "Pedro y su hermana buscan un buen lugar cerca de la plaza. Se sientan en la acera con otras familias. Todos esperan con emoción.",
      "Primero pasa la banda de música de la escuela. Los músicos tocan trompetas y tambores. Pedro reconoce a su amigo Hugo con un tambor grande.",
      "Después pasan varias carrozas decoradas con flores. Una carroza tiene la forma de un barco. Otra carroza tiene globos de muchos colores.",
      "Pedro ve un grupo de bailarines con trajes tradicionales. Ellos bailan y sonríen mientras caminan. La gente aplaude mucho.",
      "Al final del desfile, pasa un camión de bomberos rojo. Los bomberos saludan a los niños. Pedro y su hermana saludan con las manos.",
      "Después del desfile, la familia camina por la plaza. Comen algo en un puesto pequeño. Pedro dice que este es su desfile favorito de todos.",
    ],
    questions: [
      {
        question: "Where do Pedro and his sister sit to watch the parade?",
        options: ["Inside a car", "On the sidewalk near the plaza", "At home", "On the bus"],
        correctIndex: 1,
        explanation:
          "The story says \"Se sientan en la acera con otras familias\" (They sit on the sidewalk with other families).",
      },
      {
        question: "What instrument does Pedro's friend Hugo play?",
        options: ["A trumpet", "A big drum", "A guitar", "A violin"],
        correctIndex: 1,
        explanation:
          "The text says \"Pedro reconoce a su amigo Hugo con un tambor grande\" (Pedro recognizes his friend Hugo with a big drum).",
      },
      {
        question: "What shape is one of the decorated floats?",
        options: ["An airplane", "A boat", "A race car", "A house"],
        correctIndex: 1,
        explanation:
          "The story says \"Una carroza tiene la forma de un barco\" (One float has the shape of a boat).",
      },
      {
        question: "What passes at the end of the parade?",
        options: ["A flower float", "A fire truck", "A music band", "A group of dancers"],
        correctIndex: 1,
        explanation:
          "The text says \"Al final del desfile, pasa un camión de bomberos rojo\" (At the end of the parade, a red fire truck passes).",
      },
    ],
  },
  {
    slug: "la-panaderia-de-la-esquina",
    level: "A1",
    title: "La panadería de la esquina",
    subtitle:
      "Lucía visits the corner bakery alone for the first time and does a perfect job buying bread.",
    paragraphs: [
      "En la esquina de la calle hay una panadería pequeña. El panadero se llama don Alberto. Todas las mañanas, el olor a pan llega hasta la casa de Lucía.",
      "Un sábado, Lucía decide visitar la panadería sola por primera vez. Lucía tiene dinero y una lista corta de su mamá. Lucía camina con mucho cuidado.",
      "Dentro de la panadería, hay pan de muchas formas y colores. Don Alberto saluda a Lucía con una sonrisa grande. \"¿Qué necesitas hoy?\", pregunta él.",
      "Lucía mira su lista: dos panes y unos pasteles pequeños. Ella señala los pasteles en el estante. Don Alberto los pone en una bolsa de papel.",
      "Lucía cuenta el dinero con cuidado, como le enseña su mamá. Don Alberto cuenta el cambio en voz alta. Lucía guarda las monedas en su bolsillo.",
      "\"Gracias, y buen trabajo hoy\", dice don Alberto. Lucía sonríe orgullosa. Camina de vuelta a casa con la bolsa de pan.",
      "En casa, su mamá abre la bolsa y ve todo correcto. \"¡Es un trabajo perfecto!\", dice su mamá. Lucía está muy contenta con su primera visita sola.",
    ],
    questions: [
      {
        question: "What is the baker's name?",
        options: ["Don Pedro", "Don Alberto", "Don Carlos", "Don Miguel"],
        correctIndex: 1,
        explanation:
          "The story says \"El panadero se llama don Alberto.\"",
      },
      {
        question: "What is on Lucía's shopping list?",
        options: ["Bread and milk", "Two loaves of bread and some small pastries", "Only pastries", "Fruit and bread"],
        correctIndex: 1,
        explanation:
          "The text says her list has \"dos panes y unos pasteles pequeños\" (two breads and some small pastries).",
      },
      {
        question: "What does Lucía do with the money?",
        options: ["She loses it", "She counts it carefully", "She forgets it at home", "She gives it all without counting"],
        correctIndex: 1,
        explanation:
          "The story says \"Lucía cuenta el dinero con cuidado\" (Lucía counts the money carefully).",
      },
      {
        question: "What does Lucía's mom say at the end?",
        options: ["\"Come back tomorrow\"", "\"It's a perfect job!\"", "\"You did not buy well\"", "\"You need help\""],
        correctIndex: 1,
        explanation:
          "Her mom says \"¡Es un trabajo perfecto!\" (It's a perfect job!).",
      },
    ],
  },
  {
    slug: "la-estacion-de-bomberos",
    level: "A1",
    title: "La estación de bomberos",
    subtitle:
      "Javier's class visits the fire station, and he decides he wants to be a firefighter too.",
    paragraphs: [
      "La clase de Javier visita la estación de bomberos del pueblo. Todos los estudiantes suben a un autobús amarillo. Javier está muy emocionado por la visita.",
      "En la estación, un bombero alto los recibe con una sonrisa. Se llama Marcos y trabaja allí desde hace muchos años. Marcos muestra el camión rojo grande a los niños.",
      "El camión tiene una escalera muy larga. También tiene mangueras enormes para el agua. Los niños hacen muchas preguntas sobre el camión.",
      "Marcos explica cómo funciona el uniforme de bombero. El uniforme es pesado y resistente al fuego. Un niño pregunta: \"¿Tienes miedo del fuego?\"",
      "Marcos responde con calma: \"Un poco, pero tenemos mucho entrenamiento.\" Los niños escuchan con atención. Javier piensa que Marcos es muy valiente.",
      "Después, los niños se suben al camión de bomberos por turnos. Javier toca la sirena con permiso de Marcos. La sirena suena muy fuerte y todos ríen.",
      "Al final de la visita, Marcos regala a cada niño una pequeña insignia de papel. Javier guarda la insignia con mucho cuidado. Esa noche, Javier decide que quiere ser bombero también.",
    ],
    questions: [
      {
        question: "What is the firefighter's name?",
        options: ["Carlos", "Marcos", "Javier", "Pedro"],
        correctIndex: 1,
        explanation:
          "The story says \"Se llama Marcos y trabaja allí desde hace muchos años.\"",
      },
      {
        question: "Besides the ladder, what else does the truck have?",
        options: ["Only a siren", "Enormous hoses for water", "A radio", "Only lights"],
        correctIndex: 1,
        explanation:
          "The text says \"También tiene mangueras enormes para el agua\" (It also has enormous hoses for water).",
      },
      {
        question: "What does Javier get to use on the truck?",
        options: ["The steering wheel", "The siren", "The ladder", "The door"],
        correctIndex: 1,
        explanation:
          "The story says \"Javier toca la sirena con permiso de Marcos\" (Javier sounds the siren with Marcos's permission).",
      },
      {
        question: "What does Javier decide at the end of the story?",
        options: ["To never ride a fire truck again", "That he wants to be a firefighter", "That he wants to be a teacher", "That he is afraid of fire"],
        correctIndex: 1,
        explanation:
          "The text ends with \"Javier decide que quiere ser bombero también\" (Javier decides he wants to be a firefighter too).",
      },
    ],
  },
  {
    slug: "el-autobus-numero-diez",
    level: "A1",
    title: "El autobús número diez",
    subtitle:
      "Miguel gives up his bus seat for an elderly woman and enjoys hearing about her garden.",
    paragraphs: [
      "Todos los días, Miguel toma el autobús número diez para ir a la escuela. El viaje dura veinte minutos. A Miguel le gusta mirar por la ventana.",
      "Hoy, el autobús está muy lleno de gente. Miguel encuentra el último asiento libre, cerca de la puerta, y se sienta con su mochila.",
      "En la siguiente parada, sube una señora mayor con muchas bolsas. La señora busca un lugar para sentarse, pero no hay espacio. Miguel piensa un momento.",
      "Miguel se levanta y ofrece su lugar a la señora. \"Muchas gracias, joven\", dice la señora con una sonrisa. Miguel se siente muy bien por ayudar.",
      "La señora habla con Miguel durante el viaje. Ella le cuenta sobre su jardín y sus tomates. Miguel escucha con mucho interés.",
      "Cuando el autobús llega cerca de la escuela, Miguel se despide de la señora. \"¡Que tengas un buen día!\", dice ella. Miguel baja del autobús con una sonrisa.",
      "En la escuela, Miguel cuenta la historia a su maestra. La maestra dice que ayudar a otros es muy importante. Miguel está orgulloso de su buena acción.",
    ],
    questions: [
      {
        question: "How long does Miguel's bus ride last?",
        options: ["Ten minutes", "Twenty minutes", "Thirty minutes", "One hour"],
        correctIndex: 1,
        explanation:
          "The story says \"El viaje dura veinte minutos\" (The trip lasts twenty minutes).",
      },
      {
        question: "What does Miguel do for the elderly woman?",
        options: ["Gives her money", "Offers her his seat", "Carries her bags home", "Nothing"],
        correctIndex: 1,
        explanation:
          "The text says \"Miguel se levanta y ofrece su lugar a la señora\" (Miguel stands up and offers his seat to the woman).",
      },
      {
        question: "What does the woman talk about?",
        options: ["Her job", "Her garden and her tomatoes", "Her family", "The weather"],
        correctIndex: 1,
        explanation:
          "The story says \"Ella le cuenta sobre su jardín y sus tomates\" (She tells him about her garden and her tomatoes).",
      },
      {
        question: "How does Miguel feel at the end of the story?",
        options: ["Sad", "Angry", "Proud", "Tired"],
        correctIndex: 2,
        explanation:
          "The text says \"Miguel está orgulloso de su buena acción\" (Miguel is proud of his good deed).",
      },
    ],
  },
  {
    slug: "el-viaje-en-tren",
    level: "A1",
    title: "El viaje en tren",
    subtitle:
      "Elena's family takes their first train ride to visit a big city near the sea.",
    paragraphs: [
      "La familia de Elena va a viajar en tren por primera vez. Van a visitar una ciudad grande cerca del mar. Elena está muy emocionada por el viaje.",
      "En la estación, hay mucha gente y muchos trenes diferentes. Elena mira el tablero grande con los horarios. Su papá busca el andén correcto.",
      "El tren de la familia sale a las diez de la mañana. Ellos suben rápido con sus maletas. Elena encuentra un asiento cerca de la ventana.",
      "Durante el viaje, Elena mira el paisaje que pasa rápido. Ve montañas, campos verdes y pequeños pueblos. El tren pasa por un túnel largo y oscuro.",
      "Elena come un sándwich y bebe agua durante el viaje. Su hermano pequeño duerme en el asiento de al lado. El viaje dura tres horas.",
      "Finalmente, el tren llega a la ciudad grande. Elena ve muchos edificios altos desde la ventana. Está muy contenta de llegar.",
      "La familia baja del tren y camina hacia la salida de la estación. Elena ya quiere explorar la ciudad nueva. El viaje en tren es una aventura perfecta.",
    ],
    questions: [
      {
        question: "What time does the train leave?",
        options: ["8:00 a.m.", "10:00 a.m.", "2:00 p.m.", "6:00 p.m."],
        correctIndex: 1,
        explanation:
          "The story says \"El tren de la familia sale a las diez de la mañana.\"",
      },
      {
        question: "What does Elena see through the window?",
        options: ["Only buildings", "Mountains, green fields, and small towns", "The ocean the whole time", "Nothing, she sleeps"],
        correctIndex: 1,
        explanation:
          "The text says \"Ve montañas, campos verdes y pequeños pueblos\" (She sees mountains, green fields, and small towns).",
      },
      {
        question: "How long does the trip last?",
        options: ["One hour", "Two hours", "Three hours", "Four hours"],
        correctIndex: 2,
        explanation:
          "The story says \"El viaje dura tres horas\" (The trip lasts three hours).",
      },
      {
        question: "Where is Elena's family going?",
        options: ["To the mountains", "To a big city near the sea", "To their grandparents' house", "To another country"],
        correctIndex: 1,
        explanation:
          "The text says they \"van a visitar una ciudad grande cerca del mar\" (are going to visit a big city near the sea).",
      },
    ],
  },
  {
    slug: "vacaciones-en-la-ciudad",
    level: "A1",
    title: "Vacaciones en la ciudad",
    subtitle:
      "Diego explores a big city on vacation, visiting an art museum and riding an open-top tour bus.",
    paragraphs: [
      "Diego y su familia pasan unas vacaciones en una ciudad grande. Se quedan en un hotel cerca del centro. Diego ve edificios muy altos por primera vez.",
      "El primer día, ellos caminan por las calles llenas de gente. Hay tiendas, restaurantes y músicos en las esquinas. Diego mira todo con los ojos muy abiertos.",
      "Su mamá quiere visitar un museo de arte famoso. Diego prefiere ver los carros y los autobuses de la ciudad. Al final, la familia decide visitar el museo por la mañana.",
      "En el museo, hay pinturas enormes de muchos colores. Un guía explica la historia de cada pintura. Diego encuentra una pintura de un perro y sonríe.",
      "Por la tarde, la familia sube a un autobús turístico. El autobús no tiene techo y Diego puede ver todo desde arriba. El viento sopla en su cara.",
      "Desde el autobús, Diego ve un parque enorme con un lago. También ve una torre muy alta en el centro de la ciudad. Toma muchas fotos con la cámara de su papá.",
      "Por la noche, la familia cena en un restaurante pequeño. Diego cuenta su día favorito de las vacaciones. Está feliz de conocer una ciudad tan grande.",
    ],
    questions: [
      {
        question: "Where does Diego's family stay?",
        options: ["At a friend's house", "In a hotel near the center", "At a campsite", "On a boat"],
        correctIndex: 1,
        explanation:
          "The story says \"Se quedan en un hotel cerca del centro\" (They stay in a hotel near the center).",
      },
      {
        question: "What does Diego's mom want to visit?",
        options: ["A park", "An art museum", "A beach", "A zoo"],
        correctIndex: 1,
        explanation:
          "The text says \"Su mamá quiere visitar un museo de arte famoso.\"",
      },
      {
        question: "What kind of bus do they ride in the afternoon?",
        options: ["A school bus", "A tour bus with no roof", "A regular city bus", "They do not ride a bus"],
        correctIndex: 1,
        explanation:
          "The story says \"El autobús no tiene techo\" (The bus has no roof), describing the tour bus.",
      },
      {
        question: "What does Diego see from the bus?",
        options: ["A huge park with a lake", "Only shops", "A river", "A mountain"],
        correctIndex: 0,
        explanation:
          "The text says \"Diego ve un parque enorme con un lago\" (Diego sees a huge park with a lake).",
      },
    ],
  },
  {
    slug: "el-acuario",
    level: "A1",
    title: "El acuario",
    subtitle:
      "Rosa's class visits the aquarium and sees sharks, an octopus, penguins, and sea turtles.",
    paragraphs: [
      "La clase de Rosa visita el acuario de la ciudad. Todos los estudiantes están muy emocionados. El acuario tiene peces de muchos colores.",
      "Primero, los estudiantes ven un tanque enorme con tiburones. Los tiburones nadan despacio y tranquilos. Rosa está un poco nerviosa, pero también fascinada.",
      "Después, caminan hacia una sala con pulpos. Un pulpo cambia de color frente a los estudiantes. \"¡Es mágico!\", dice Rosa muy sorprendida.",
      "En otra sala, hay un tanque especial donde los niños pueden tocar estrellas de mar. Rosa toca una estrella de mar con mucho cuidado. La estrella se siente dura y un poco áspera.",
      "Un guía del acuario habla sobre los pingüinos. Los pingüinos nadan rápido en el agua fría. Rosa ríe cuando un pingüino salta fuera del agua.",
      "A la hora del almuerzo, la clase come cerca de un tanque grande con tortugas marinas. Las tortugas nadan despacio cerca del vidrio. Rosa observa una tortuga mientras come su sándwich.",
      "Antes de salir, Rosa compra un pequeño peluche de pulpo en la tienda del acuario. Está muy contenta con su día. Quiere volver al acuario con su familia pronto.",
    ],
    questions: [
      {
        question: "Which animal changes color in the story?",
        options: ["The shark", "The octopus", "The penguin", "The turtle"],
        correctIndex: 1,
        explanation:
          "The story says \"Un pulpo cambia de color frente a los estudiantes\" (An octopus changes color in front of the students).",
      },
      {
        question: "What can the children touch at the aquarium?",
        options: ["Sharks", "Penguins", "Sea stars", "Octopuses"],
        correctIndex: 2,
        explanation:
          "The text says there is a tank \"donde los niños pueden tocar estrellas de mar\" (where children can touch sea stars).",
      },
      {
        question: "What does Rosa buy at the gift shop?",
        options: ["A book", "An octopus plush toy", "A t-shirt", "A photo"],
        correctIndex: 1,
        explanation:
          "The story says \"Rosa compra un pequeño peluche de pulpo\" (Rosa buys a small octopus plush toy).",
      },
      {
        question: "Near what do they eat lunch?",
        options: ["A tank with sharks", "A tank with sea turtles", "The aquarium entrance", "The gift shop"],
        correctIndex: 1,
        explanation:
          "The text says \"la clase come cerca de un tanque grande con tortugas marinas\" (the class eats near a large tank with sea turtles).",
      },
    ],
  },
  {
    slug: "el-parque-de-atracciones",
    level: "A1",
    title: "El parque de atracciones",
    subtitle:
      "Tomás rides a roller coaster for the first time with his cousins and wins a stuffed bear.",
    paragraphs: [
      "Hoy es un día especial porque Tomás va al parque de atracciones con sus primos. El parque tiene muchos juegos y colores brillantes. Es la primera vez que Tomás visita un parque de atracciones.",
      "Primero, los primos suben a la rueda de la fortuna. Desde arriba, Tomás ve todo el parque, muy pequeño. También ve las montañas a lo lejos.",
      "Después, ellos caminan hacia la montaña rusa más grande del parque. Tomás está un poco nervioso porque es su primera vez en esa montaña rusa. Su prima Isabel le toma la mano.",
      "La montaña rusa sube muy alto y luego baja muy rápido. Tomás grita fuerte, pero también sonríe mucho. Al final, quiere subir otra vez inmediatamente.",
      "Al mediodía, la familia come algodón de azúcar y palomitas de maíz. Tomás elige un algodón de azúcar rosado. Todos se sientan en una mesa cerca de los juegos.",
      "Por la tarde, ellos juegan en varios puestos de juegos. Tomás gana un oso de peluche pequeño en un juego de lanzar pelotas. Está muy orgulloso de su premio.",
      "Al final del día, Tomás está cansado pero muy feliz. Le da las gracias a sus primos por un día perfecto. Ya piensa en su próxima visita al parque.",
    ],
    questions: [
      {
        question: "What ride do they go on first?",
        options: ["The roller coaster", "The Ferris wheel", "The bumper cars", "The carousel"],
        correctIndex: 1,
        explanation:
          "The story says \"los primos suben a la rueda de la fortuna\" (the cousins go on the Ferris wheel) first.",
      },
      {
        question: "Who holds Tomás's hand?",
        options: ["His mom", "His cousin Isabel", "His dad", "A friend"],
        correctIndex: 1,
        explanation:
          "The text says \"Su prima Isabel le toma la mano\" (His cousin Isabel takes his hand).",
      },
      {
        question: "What does Tomás win at a game booth?",
        options: ["A toy car", "A stuffed bear", "Money", "A free ticket"],
        correctIndex: 1,
        explanation:
          "The story says \"Tomás gana un oso de peluche pequeño\" (Tomás wins a small stuffed bear).",
      },
      {
        question: "What snack does Tomás choose?",
        options: ["Popcorn", "Ice cream", "Pink cotton candy", "An apple"],
        correctIndex: 2,
        explanation:
          "The text says \"Tomás elige un algodón de azúcar rosado\" (Tomás chooses pink cotton candy).",
      },
    ],
  },
  {
    slug: "el-barco-pequeno",
    level: "A1",
    title: "El barco pequeño",
    subtitle:
      "Sara rides her uncle's small boat for the first time and sees a group of dolphins at sea.",
    paragraphs: [
      "El tío de Sara tiene un barco pequeño de color blanco. Un domingo, Sara y su familia van al puerto para pasear en el barco. Es la primera vez que Sara sube a un barco.",
      "Su tío explica las reglas de seguridad antes de salir. Todos usan un chaleco salvavidas de color naranja. Sara se siente un poco nerviosa, pero también emocionada.",
      "El barco sale despacio del puerto. El agua del mar está muy tranquila hoy. Sara mira las olas pequeñas cerca del barco.",
      "Después de unos minutos, el tío acelera un poco el barco. El viento sopla fuerte en la cara de Sara. Ella se ríe mucho con la velocidad.",
      "En medio del mar, ellos ven un grupo de delfines. Los delfines nadan cerca del barco y saltan fuera del agua. Sara grita de alegría al ver a los delfines.",
      "El tío para el barco por un momento. Todos observan a los delfines en silencio. Es un momento muy especial para toda la familia.",
      "Al regresar al puerto, Sara está muy contenta con el paseo. Le da las gracias a su tío por la aventura. Quiere subir al barco otra vez el próximo domingo.",
    ],
    questions: [
      {
        question: "What color is the life vest Sara wears?",
        options: ["Yellow", "Red", "Orange", "Blue"],
        correctIndex: 2,
        explanation:
          "The story says \"Todos usan un chaleco salvavidas de color naranja\" (Everyone wears an orange life vest).",
      },
      {
        question: "What do they see in the middle of the sea?",
        options: ["Sharks", "Dolphins", "Whales", "Turtles"],
        correctIndex: 1,
        explanation:
          "The text says \"ellos ven un grupo de delfines\" (they see a group of dolphins).",
      },
      {
        question: "Whose boat is it?",
        options: ["Sara's dad's", "Sara's uncle's", "A friend's", "The school's"],
        correctIndex: 1,
        explanation:
          "The story begins \"El tío de Sara tiene un barco pequeño\" (Sara's uncle has a small boat).",
      },
      {
        question: "When does Sara want to ride the boat again?",
        options: ["Never again", "Next Sunday", "Tomorrow", "In a year"],
        correctIndex: 1,
        explanation:
          "The text ends with \"Quiere subir al barco otra vez el próximo domingo\" (She wants to ride the boat again next Sunday).",
      },
    ],
  },
  {
    slug: "visit-to-the-dentist",
    level: "A1",
    title: "La visita al dentista",
    subtitle:
      "A boy is afraid of his first dentist appointment, but the dentist turns out to be kind and funny.",
    paragraphs: [
      "Diego tiene siete años. Hoy tiene una cita con el dentista por primera vez. Diego no quiere ir. Él piensa que el dentista es malo y que la visita duele mucho.",
      "Su mamá lo lleva en el coche. En el camino, ella le dice: \"El dentista solo mira tus dientes. Es muy rápido.\" Diego no dice nada. Mira por la ventana y abraza a su perro de peluche.",
      "La sala de espera es grande y bonita. Hay libros, juguetes y un acuario con peces de colores. Diego mira los peces y se siente un poco mejor. Un pez naranja es su favorito.",
      "Después, una mujer con ropa azul dice su nombre. Es la doctora Rivas. Ella es alta y tiene una voz suave. \"Hola, Diego. ¿Cómo se llama tu perro?\", pregunta. \"Se llama Toby\", responde Diego.",
      "La doctora Rivas mira primero los dientes de Toby. \"¡Qué dientes tan limpios tiene Toby!\", dice. Diego se ríe. Luego, él abre la boca. La doctora cuenta sus dientes con un espejo pequeño. No duele nada.",
      "Al final, la doctora le da un cepillo de dientes verde y una pegatina de un león. \"Tienes dientes muy fuertes, Diego\", dice ella. Diego está muy contento.",
      "En el coche, Diego le dice a su mamá: \"El dentista no es malo. ¡Es divertido!\" Ahora Diego se lava los dientes tres veces al día con su cepillo verde.",
    ],
    questions: [
      {
        question: "Why doesn't Diego want to go to the dentist?",
        options: ["He is tired", "He thinks the visit hurts a lot", "He wants to play soccer", "He doesn't like his mom's car"],
        correctIndex: 1,
        explanation:
          "The text says Diego thinks \"la visita duele mucho\" (the visit hurts a lot).",
      },
      {
        question: "What helps Diego feel a little better in the waiting room?",
        options: ["Watching the fish in the aquarium", "Eating a snack", "Talking on the phone", "Reading a comic"],
        correctIndex: 0,
        explanation:
          "\"Diego mira los peces y se siente un poco mejor\" (Diego looks at the fish and feels a little better).",
      },
      {
        question: "Whose teeth does the dentist look at first?",
        options: ["Diego's mom's", "Her own", "Toby the stuffed dog's", "The fish's"],
        correctIndex: 2,
        explanation:
          "\"La doctora Rivas mira primero los dientes de Toby\" -- Toby is Diego's stuffed dog.",
      },
      {
        question: "What does Diego get at the end of the visit?",
        options: ["A toy car and candy", "A book about fish", "A new stuffed animal", "A green toothbrush and a lion sticker"],
        correctIndex: 3,
        explanation:
          "The dentist gives him \"un cepillo de dientes verde y una pegatina de un león.\"",
      },
    ],
  },
  {
    slug: "moving-day",
    level: "A1",
    title: "El día de la mudanza",
    subtitle:
      "A girl is sad to leave her old house, until she sees her new bedroom and meets the girl next door.",
    paragraphs: [
      "Hoy es un día especial para la familia de Carla. Es el día de la mudanza. La familia va a vivir en una casa nueva en otra parte de la ciudad.",
      "Hay muchas cajas en la casa vieja. Hay cajas en la cocina, en la sala y en los dormitorios. Carla pone sus libros, su ropa y sus juguetes en tres cajas grandes. En cada caja escribe: \"CARLA\".",
      "Carla está triste. Le gusta mucho su casa vieja. Su dormitorio es pequeño, pero tiene una ventana bonita. Desde la ventana, ella ve un árbol grande con pájaros.",
      "Un camión grande llega a las nueve. Dos hombres fuertes llevan las cajas y los muebles al camión. Papá ayuda con el sofá. Mamá lleva las plantas en el coche.",
      "La casa nueva es amarilla y tiene un jardín. El dormitorio nuevo de Carla es grande y tiene paredes azules. ¡El azul es su color favorito! Y delante de la ventana hay un árbol también.",
      "Por la tarde, una niña llama a la puerta. Se llama Inés y vive en la casa de al lado. Tiene ocho años, como Carla. Inés trae un plato de galletas de su mamá.",
      "Las dos niñas comen galletas en el jardín y hablan mucho. Esa noche, en su cama nueva, Carla sonríe. La casa nueva es diferente, pero ahora tiene una amiga nueva también.",
    ],
    questions: [
      {
        question: "What does Carla write on her boxes?",
        options: ["\"BOOKS\"", "Her name, \"CARLA\"", "\"FRAGILE\"", "\"TOYS\""],
        correctIndex: 1,
        explanation:
          "\"En cada caja escribe: 'CARLA'\" (On each box she writes: 'CARLA').",
      },
      {
        question: "What does Carla love about her old bedroom?",
        options: ["It is very big", "It has blue walls", "Its window, with a view of a big tree with birds", "It is next to the kitchen"],
        correctIndex: 2,
        explanation:
          "Her old room \"tiene una ventana bonita\" and from it she sees \"un árbol grande con pájaros.\"",
      },
      {
        question: "Why does Carla like her new bedroom?",
        options: ["It has blue walls, her favorite color", "It has a TV", "It is very small and cozy", "It has two beds"],
        correctIndex: 0,
        explanation:
          "The new room \"tiene paredes azules\" and \"el azul es su color favorito.\"",
      },
      {
        question: "Who is Inés?",
        options: ["Carla's cousin", "The truck driver's daughter", "Carla's new teacher", "The girl who lives next door"],
        correctIndex: 3,
        explanation:
          "Inés \"vive en la casa de al lado\" (lives in the house next door).",
      },
    ],
  },
  {
    slug: "picnic-by-the-river",
    level: "A1",
    title: "El picnic en el río",
    subtitle:
      "A family's picnic by the river gets a surprise visitor: a hungry duck.",
    paragraphs: [
      "Es domingo y hace sol. La familia Torres va de picnic al río. Mamá prepara sándwiches de queso. Papá lleva una manta roja y una cesta grande. Los niños, Leo y Ana, llevan una pelota.",
      "El río está cerca de la casa. La familia camina veinte minutos por un camino con flores. Leo corre adelante. Ana camina con papá y canta una canción.",
      "Cerca del río hay un árbol grande. Papá pone la manta debajo del árbol. Mamá abre la cesta. Hay sándwiches, fruta, agua y un pastel de chocolate.",
      "Todos comen y hablan. De repente, Ana grita: \"¡Mira, un pato!\" Un pato blanco sale del agua y camina hacia la manta. El pato mira los sándwiches.",
      "Leo quiere dar un sándwich al pato, pero papá dice que no. \"El pan no es bueno para los patos\", explica. Mamá tiene una idea. Ella le da al pato unos trozos de lechuga.",
      "El pato come la lechuga muy rápido. Después, hace \"cuac, cuac\" y regresa al río. Los niños se ríen mucho.",
      "Después de comer, la familia juega con la pelota. Por la tarde, regresan a casa cansados y contentos. Ana dice: \"El próximo domingo, ¡más lechuga para el pato!\"",
    ],
    questions: [
      {
        question: "What does Dad bring to the picnic?",
        options: ["A ball", "A red blanket and a big basket", "Cheese sandwiches", "A fishing rod"],
        correctIndex: 1,
        explanation:
          "\"Papá lleva una manta roja y una cesta grande\" (Dad carries a red blanket and a big basket).",
      },
      {
        question: "Why doesn't Dad let Leo give a sandwich to the duck?",
        options: ["Because bread is not good for ducks", "Because they need the sandwiches", "Because the duck is dangerous", "Because the sandwich has cheese"],
        correctIndex: 0,
        explanation:
          "Dad explains, \"El pan no es bueno para los patos\" (Bread is not good for ducks).",
      },
      {
        question: "What does the duck eat?",
        options: ["Chocolate cake", "Fruit", "Pieces of lettuce", "Nothing"],
        correctIndex: 2,
        explanation:
          "Mom gives the duck \"unos trozos de lechuga\" (some pieces of lettuce).",
      },
    ],
  },
  {
    slug: "night-at-the-movies",
    level: "A1",
    title: "Una noche en el cine",
    subtitle:
      "Two brothers go to the movies with their aunt and learn that the best part isn't only the film.",
    paragraphs: [
      "Hugo y Mateo son hermanos. Hugo tiene nueve años y Mateo tiene seis. Hoy es viernes y su tía Lola los lleva al cine. Es la primera vez que Mateo va al cine.",
      "El cine está en el centro de la ciudad. Es un edificio grande con muchas luces. Hay mucha gente en la puerta. Tía Lola compra tres entradas para una película de animales.",
      "Antes de entrar, tía Lola compra palomitas y tres refrescos. Las palomitas están calientes y saladas. Mateo come muchas palomitas antes de entrar en la sala.",
      "La sala está muy oscura y la pantalla es enorme. Mateo tiene un poco de miedo. Hugo da la mano a su hermano y dice: \"Tranquilo, es solo una película.\"",
      "La película es sobre un oso que busca a su familia en el bosque. Es divertida y un poco triste también. En una parte, el oso llora y Mateo llora también. Tía Lola tiene un pañuelo para él.",
      "Al final, el oso encuentra a su familia. Todos en la sala aplauden. Mateo aplaude muy fuerte y grita: \"¡Bravo, oso!\" Unas personas ríen también.",
      "En la calle, tía Lola pregunta: \"¿Qué es lo mejor de la noche?\" \"La película\", dice Hugo. Mateo piensa un momento. \"Lo mejor es estar con ustedes\", dice. Tía Lola lo abraza.",
    ],
    questions: [
      {
        question: "Who takes the brothers to the movies?",
        options: ["Their mom", "Their grandfather", "Their teacher", "Their aunt Lola"],
        correctIndex: 3,
        explanation:
          "\"Su tía Lola los lleva al cine\" (Their aunt Lola takes them to the movies).",
      },
      {
        question: "How does Hugo help Mateo in the dark theater?",
        options: ["He holds his hand and tells him to relax", "He buys him more popcorn", "He takes him outside", "He turns on a flashlight"],
        correctIndex: 0,
        explanation:
          "\"Hugo da la mano a su hermano y dice: 'Tranquilo, es solo una película.'\"",
      },
      {
        question: "What is the movie about?",
        options: ["A dog that learns to swim", "A bear looking for its family in the forest", "Two brothers at the movies", "A cat in the city"],
        correctIndex: 1,
        explanation:
          "\"La película es sobre un oso que busca a su familia en el bosque.\"",
      },
      {
        question: "According to Mateo, what is the best part of the night?",
        options: ["The popcorn", "The big screen", "Being with his brother and aunt", "The bear crying"],
        correctIndex: 2,
        explanation:
          "Mateo says, \"Lo mejor es estar con ustedes\" (The best part is being with you all).",
      },
    ],
  },
  {
    slug: "a-day-on-the-farm",
    level: "A1",
    title: "Un día en la granja",
    subtitle:
      "A city girl spends a day on her uncle's farm and discovers where her breakfast comes from.",
    paragraphs: [
      "Julia vive en un apartamento en la ciudad. Su tío Ramón vive en una granja en el campo. Hoy Julia visita la granja por primera vez. Ella está muy emocionada.",
      "La granja es grande y verde. Hay vacas, cerdos, gallinas y un caballo marrón. El caballo se llama Canela. También hay un perro negro que corre por todas partes.",
      "Tío Ramón se levanta muy temprano, a las seis de la mañana. Julia se levanta con él. Primero, van al gallinero. Julia busca huevos en la paja. ¡Encuentra ocho huevos!",
      "Después, tío Ramón le enseña a dar leche a un ternero pequeño. El ternero bebe de una botella grande. Julia se ríe porque el ternero bebe muy rápido y hace mucho ruido.",
      "Para el desayuno, tía Carmen cocina los huevos de las gallinas. También hay pan, leche fresca y queso de la granja. \"Todo es de aquí\", dice tía Carmen. Julia piensa que es el mejor desayuno de su vida.",
      "Por la tarde, Julia monta a Canela con la ayuda de su tío. El caballo camina despacio por el campo. Julia ve las montañas y los árboles. Todo está muy tranquilo.",
      "Por la noche, Julia está muy cansada. En la ciudad, ella compra los huevos en el supermercado. Ahora sabe que vienen de gallinas de verdad. \"Tío, ¿puedo volver en verano?\", pregunta. \"¡Claro que sí!\", responde él.",
    ],
    questions: [
      {
        question: "What is the name of the horse on the farm?",
        options: ["Canela", "Ramón", "Carmen", "Negro"],
        correctIndex: 0,
        explanation:
          "\"El caballo se llama Canela\" (The horse is called Canela).",
      },
      {
        question: "How many eggs does Julia find?",
        options: ["Two", "Six", "Ten", "Eight"],
        correctIndex: 3,
        explanation:
          "\"¡Encuentra ocho huevos!\" (She finds eight eggs!).",
      },
      {
        question: "Why does Julia laugh while feeding the calf?",
        options: ["The calf is very big", "The calf drinks very fast and makes a lot of noise", "The calf runs away", "The dog chases the calf"],
        correctIndex: 1,
        explanation:
          "\"El ternero bebe muy rápido y hace mucho ruido\" (The calf drinks very fast and makes a lot of noise).",
      },
      {
        question: "What does Julia learn by the end of the day?",
        options: ["That she doesn't like farms", "How to cook eggs", "That eggs come from real hens, not just the supermarket", "How to ride a horse fast"],
        correctIndex: 2,
        explanation:
          "In the city she buys eggs at the supermarket, but \"ahora sabe que vienen de gallinas de verdad.\"",
      },
    ],
  },
  {
    slug: "haircut-at-the-barber",
    level: "A1",
    title: "El corte de pelo",
    subtitle:
      "A boy with very long hair goes to the barber and worries about what his friends will say.",
    paragraphs: [
      "Tomás tiene el pelo muy largo. El pelo le cubre los ojos y no ve bien la pizarra en la escuela. Su papá dice: \"Tomás, necesitas un corte de pelo.\"",
      "Tomás no quiere cortarse el pelo. A él le gusta su pelo largo. También piensa que sus amigos van a reírse de él con el pelo corto.",
      "El sábado, Tomás y su papá van a la peluquería del señor Paco. La peluquería es pequeña y antigua. Hay fotos de futbolistas en las paredes y música en la radio.",
      "El señor Paco es simpático y habla mucho. Él pregunta: \"¿Cómo quieres el pelo?\" Tomás mira una foto de su futbolista favorito en la pared. \"Como él\", dice.",
      "El señor Paco corta el pelo con unas tijeras y una máquina. Mucho pelo cae al suelo. Tomás cierra los ojos. Tiene un poco de miedo.",
      "Cuando abre los ojos, Tomás se mira en el espejo. ¡Parece un futbolista! Ve bien y su cara está diferente. Él sonríe mucho.",
      "El lunes, en la escuela, sus amigos no se ríen. \"¡Qué pelo tan bonito!\", dice su amiga Rosa. Ahora Tomás ve bien la pizarra y está muy contento con su pelo nuevo.",
    ],
    questions: [
      {
        question: "What problem does Tomás's long hair cause?",
        options: ["It is too hot", "He can't see the board well at school", "It gets dirty", "His friends laugh at it"],
        correctIndex: 1,
        explanation:
          "His hair covers his eyes and \"no ve bien la pizarra en la escuela.\"",
      },
      {
        question: "What is on the walls of the barbershop?",
        options: ["Photos of soccer players", "Mirrors only", "Paintings of animals", "Old maps"],
        correctIndex: 0,
        explanation:
          "\"Hay fotos de futbolistas en las paredes\" (There are photos of soccer players on the walls).",
      },
      {
        question: "What do Tomás's friends think of his new haircut?",
        options: ["They laugh at him", "They don't notice", "They like it", "They want long hair"],
        correctIndex: 2,
        explanation:
          "His friends don't laugh, and Rosa says, \"¡Qué pelo tan bonito!\" (What nice hair!).",
      },
    ],
  },
  {
    slug: "letter-from-grandma",
    level: "A1",
    title: "La carta de la abuela",
    subtitle:
      "A girl receives a real letter in the mail from her grandmother and decides to write back.",
    paragraphs: [
      "Lucía tiene diez años. Todos los días, ella mira el buzón de su casa. Normalmente solo hay facturas y publicidad para sus padres. Pero hoy hay un sobre azul con su nombre.",
      "La carta es de su abuela Elena. La abuela vive en un pueblo pequeño en el norte, muy lejos de la ciudad. No usa el teléfono móvil. Le gusta escribir cartas.",
      "Lucía abre el sobre con cuidado. Dentro hay una carta larga y una foto. En la foto está la abuela con su gato gris, Bigotes, en el jardín de su casa.",
      "En la carta, la abuela escribe sobre su vida. Escribe sobre sus flores, sobre el tiempo frío y sobre Bigotes, que duerme todo el día. Al final escribe: \"Te quiero mucho. ¿Cómo estás tú?\"",
      "Lucía quiere responder. Busca papel bonito y un bolígrafo morado. Escribe sobre la escuela, sobre sus amigas y sobre su clase de natación. También hace un dibujo de Bigotes.",
      "Su mamá le da un sello y las dos van a la oficina de correos. Lucía pone la carta en el buzón amarillo. \"¿Cuándo llega?\", pregunta. \"En tres o cuatro días\", responde su mamá.",
      "Una semana después, hay otro sobre azul en el buzón. La abuela escribe: \"Tu dibujo está en mi cocina. ¡Bigotes también lo mira!\" Lucía se ríe. Ahora tiene una amiga por correspondencia muy especial.",
    ],
    questions: [
      {
        question: "Why does Grandma Elena write letters?",
        options: ["She lives in the city", "Her phone is broken", "She doesn't use a cell phone and likes writing letters", "Lucía asks her to"],
        correctIndex: 2,
        explanation:
          "\"No usa el teléfono móvil. Le gusta escribir cartas.\"",
      },
      {
        question: "What is in the envelope besides the letter?",
        options: ["Money", "A photo of Grandma with her cat", "A drawing", "A stamp"],
        correctIndex: 1,
        explanation:
          "\"Dentro hay una carta larga y una foto\" of Grandma with her cat Bigotes.",
      },
      {
        question: "What does Lucía include with her reply?",
        options: ["A photo of her school", "Some flowers", "A drawing of Bigotes", "A purple pen"],
        correctIndex: 2,
        explanation:
          "\"También hace un dibujo de Bigotes\" (She also makes a drawing of Bigotes).",
      },
      {
        question: "Where does Grandma put Lucía's drawing?",
        options: ["In her kitchen", "In a drawer", "In the garden", "Next to her bed"],
        correctIndex: 0,
        explanation:
          "Grandma writes, \"Tu dibujo está en mi cocina\" (Your drawing is in my kitchen).",
      },
    ],
  },
  {
    slug: "dinner-at-the-restaurant",
    level: "A1",
    title: "La cena en el restaurante",
    subtitle:
      "A girl orders her own food at a restaurant for the first time and gets something unexpected.",
    paragraphs: [
      "Hoy es el aniversario de los padres de Nora. Para celebrar, la familia va a cenar a un restaurante mexicano. Nora tiene ocho años y hoy quiere pedir su comida sola.",
      "El restaurante es muy colorido. Hay piñatas en el techo y música alegre. Un camarero amable les da una mesa cerca de la ventana y cuatro menús.",
      "Nora lee el menú con atención. Hay tacos, enchiladas, quesadillas y sopa. Ella no conoce todas las palabras. Hay una palabra nueva: \"mole\". A Nora le gusta el sonido de esa palabra.",
      "El camarero vuelve con una libreta. \"¿Qué quieren comer?\", pregunta. Papá pide tacos. Mamá pide una sopa. El hermano de Nora pide una quesadilla. Nora dice con voz fuerte: \"Yo quiero el pollo con mole, por favor.\"",
      "Veinte minutos después, llega la comida. El plato de Nora tiene pollo con una salsa marrón oscura. Nora mira el plato con sorpresa. \"¿Es chocolate?\", pregunta. \"Hay un poco de chocolate en el mole\", explica el camarero.",
      "Nora prueba el pollo. La salsa es dulce, un poco picante y muy rica. \"¡Me encanta!\", dice. Su papá prueba también y dice que es mejor que sus tacos.",
      "Al final, el camarero trae un postre con una vela para los padres. Todos cantan. Nora está orgullosa: hoy pide su comida sola y descubre su comida favorita.",
    ],
    questions: [
      {
        question: "Why does the family go to the restaurant?",
        options: ["It is Nora's birthday", "To celebrate her parents' anniversary", "Because there is no food at home", "Because it is a holiday"],
        correctIndex: 1,
        explanation:
          "\"Hoy es el aniversario de los padres de Nora. Para celebrar, la familia va a cenar a un restaurante.\"",
      },
      {
        question: "Why does Nora choose the mole?",
        options: ["It is the cheapest dish", "Her dad recommends it", "She likes the sound of the word", "She eats it every week"],
        correctIndex: 2,
        explanation:
          "\"A Nora le gusta el sonido de esa palabra\" (Nora likes the sound of that word).",
      },
      {
        question: "What surprising ingredient does the mole have?",
        options: ["A little chocolate", "Strawberries", "Cheese", "Ice cream"],
        correctIndex: 0,
        explanation:
          "The waiter explains, \"Hay un poco de chocolate en el mole.\"",
      },
      {
        question: "How does the mole taste, according to Nora?",
        options: ["Too spicy and bad", "Very salty", "Cold and boring", "Sweet, a little spicy and very good"],
        correctIndex: 3,
        explanation:
          "\"La salsa es dulce, un poco picante y muy rica\" (The sauce is sweet, a little spicy and very tasty).",
      },
    ],
  },
  {
    slug: "the-red-balloon",
    level: "A1",
    title: "El globo rojo",
    subtitle:
      "A little boy's red balloon flies away at the fair, but it brings him a surprise.",
    paragraphs: [
      "Hay una feria en el pueblo de Samuel. Samuel tiene cinco años. Va a la feria con su abuelo. Hay música, comida y muchos juegos.",
      "Un hombre vende globos de muchos colores. Samuel quiere un globo rojo, el más grande. El abuelo compra el globo y ata la cuerda a la mano de Samuel.",
      "Samuel camina muy contento con su globo. Mira los caballitos, come algodón de azúcar y saluda a los payasos. El globo rojo baila en el aire.",
      "Pero después, Samuel quiere comer un helado y necesita las dos manos. Se quita la cuerda de la mano. ¡Ay! El viento lleva el globo al cielo. Samuel llora.",
      "El globo sube y sube. Pasa sobre la iglesia y los árboles. Al final, se queda en la rama de un árbol alto, en el jardín de una casa.",
      "En el jardín, una niña ve el globo. Ella sube con cuidado por una escalera y toma el globo. Luego, camina a la feria con el globo rojo en la mano.",
      "La niña ve a Samuel llorando y le da el globo. \"¿Es tuyo?\", pregunta. Samuel sonríe. La niña se llama Paula y vive en el pueblo. El resto de la tarde, Samuel, Paula y el globo rojo juegan juntos en la feria.",
    ],
    questions: [
      {
        question: "Who takes Samuel to the fair?",
        options: ["His grandfather", "His mother", "His sister", "His teacher"],
        correctIndex: 0,
        explanation:
          "\"Va a la feria con su abuelo\" (He goes to the fair with his grandfather).",
      },
      {
        question: "Why does Samuel take the string off his hand?",
        options: ["The balloon is too big", "He wants to give it to Paula", "He wants an ice cream and needs both hands", "His grandfather tells him to"],
        correctIndex: 2,
        explanation:
          "\"Samuel quiere comer un helado y necesita las dos manos.\"",
      },
      {
        question: "Where does the balloon stop?",
        options: ["On the church roof", "In a river", "On a branch of a tall tree in a garden", "At the balloon seller's stand"],
        correctIndex: 2,
        explanation:
          "\"Se queda en la rama de un árbol alto, en el jardín de una casa.\"",
      },
      {
        question: "What does Paula do?",
        options: ["She keeps the balloon", "She brings the balloon back to Samuel", "She buys a new balloon", "She pops the balloon"],
        correctIndex: 1,
        explanation:
          "Paula takes the balloon to the fair and gives it to Samuel: \"¿Es tuyo?\"",
      },
    ],
  },
  {
    slug: "strawberry-ice-cream",
    level: "A1",
    title: "El helado de fresa",
    subtitle:
      "On the hottest day of summer, a girl learns that sharing her ice cream is sweeter than eating it alone.",
    paragraphs: [
      "Es julio y hace mucho calor. Hay treinta y cinco grados. Valeria y su hermano pequeño, Nico, están en el parque. Los dos tienen mucha sed.",
      "Cerca del parque hay una heladería. Valeria tiene dos euros en el bolsillo. Un helado cuesta dos euros. \"Solo tengo dinero para un helado\", dice ella.",
      "Valeria entra en la heladería. Hay muchos sabores: chocolate, vainilla, limón, mango y fresa. Ella pide un helado de fresa, su sabor favorito.",
      "Cuando sale, Nico está sentado en un banco. Él mira el helado con ojos grandes, pero no dice nada. Valeria come un poco. El helado está frío y delicioso.",
      "Valeria mira a su hermano otra vez. Nico tiene la cara roja por el calor. Ella piensa un momento. Luego, se sienta al lado de él y le da el helado. \"Para los dos\", dice.",
      "Los hermanos comen el helado juntos, una cucharada cada uno. El helado se derrite rápido y cae en sus manos. Los dos se ríen y tienen las manos rosadas.",
      "En casa, mamá ve sus manos y pregunta: \"¿Helado de fresa?\" \"Sí, un helado para los dos\", responde Nico. Mamá sonríe y dice: \"Un helado compartido es el más dulce.\"",
    ],
    questions: [
      {
        question: "Why can Valeria buy only one ice cream?",
        options: ["The shop has only one left", "She has only two euros, the price of one ice cream", "Nico doesn't want ice cream", "Her mom says only one"],
        correctIndex: 1,
        explanation:
          "\"Valeria tiene dos euros\" and \"un helado cuesta dos euros.\"",
      },
      {
        question: "How does Nico react when he sees the ice cream?",
        options: ["He cries loudly", "He asks for it", "He looks at it with big eyes but says nothing", "He runs away"],
        correctIndex: 2,
        explanation:
          "\"Él mira el helado con ojos grandes, pero no dice nada.\"",
      },
      {
        question: "Why do the siblings have pink hands?",
        options: ["The strawberry ice cream melts onto them", "They paint in the park", "They are cold", "They eat strawberries"],
        correctIndex: 0,
        explanation:
          "\"El helado se derrite rápido y cae en sus manos\" -- and the ice cream is strawberry.",
      },
      {
        question: "What does Mom say at the end?",
        options: ["\"No more ice cream\"", "\"Wash your hands\"", "\"Next time buy chocolate\"", "\"A shared ice cream is the sweetest\""],
        correctIndex: 3,
        explanation:
          "Mom says, \"Un helado compartido es el más dulce.\"",
      },
    ],
  },
  {
    slug: "the-yellow-butterfly",
    level: "A1",
    title: "La mariposa amarilla",
    subtitle:
      "A boy tries to catch a butterfly in a jar, then decides it is happier flying free.",
    paragraphs: [
      "Andrés tiene seis años y le gustan mucho los insectos. Tiene libros de insectos y una lupa grande. Su insecto favorito es la mariposa.",
      "Un día de primavera, Andrés juega en el jardín. De repente, ve una mariposa amarilla muy bonita. La mariposa vuela de flor en flor.",
      "Andrés corre a la cocina y busca un frasco de cristal vacío. \"¡Quiero la mariposa para mi habitación!\", dice. Corre al jardín otra vez.",
      "La mariposa está en una flor roja. Andrés camina muy despacio, sin hacer ruido. Pone el frasco sobre la flor y... ¡la mariposa está dentro! Andrés cierra el frasco con la tapa.",
      "Andrés mira la mariposa con su lupa. Tiene alas amarillas con puntos negros. Pero la mariposa no vuela. Está quieta en el fondo del frasco. Andrés está triste.",
      "Su abuela sale al jardín. \"La mariposa necesita flores, sol y aire\", explica. \"En el frasco no está contenta.\" Andrés piensa un momento. Él no quiere una mariposa triste.",
      "Andrés abre el frasco. La mariposa sale y vuela alto, sobre las flores y los árboles. Andrés sonríe. Ahora él busca la mariposa amarilla en el jardín todos los días. Pero solo para mirar.",
    ],
    questions: [
      {
        question: "What does Andrés use to catch the butterfly?",
        options: ["A net", "His hands", "An empty glass jar", "A box"],
        correctIndex: 2,
        explanation:
          "He finds \"un frasco de cristal vacío\" (an empty glass jar).",
      },
      {
        question: "What does the butterfly do inside the jar?",
        options: ["It flies in circles", "It stays still at the bottom", "It eats a flower", "It escapes"],
        correctIndex: 1,
        explanation:
          "\"La mariposa no vuela. Está quieta en el fondo del frasco.\"",
      },
      {
        question: "What does Grandma say the butterfly needs?",
        options: ["Flowers, sun and air", "Water and bread", "A bigger jar", "Another butterfly"],
        correctIndex: 0,
        explanation:
          "\"La mariposa necesita flores, sol y aire.\"",
      },
    ],
  },
  {
    slug: "treasure-map-in-the-attic",
    level: "A1",
    title: "El mapa del tesoro",
    subtitle:
      "Two cousins find an old treasure map at their grandparents' house and follow it to a surprise.",
    paragraphs: [
      "Olivia y su primo Marco pasan el verano en la casa de los abuelos. Un día llueve y no pueden jugar fuera. Suben al ático para buscar juegos viejos.",
      "El ático está oscuro y tiene mucho polvo. Hay cajas, ropa vieja y un baúl de madera. Dentro del baúl, Marco encuentra un papel viejo y amarillo. ¡Es un mapa del tesoro!",
      "El mapa tiene dibujos: la casa, un árbol grande, un pozo y una X roja. Debajo de la X hay unas palabras: \"El tesoro está aquí\".",
      "Al día siguiente hace sol. Los primos salen al jardín con el mapa. Primero buscan el árbol grande. Es un roble viejo al lado de la casa. Después, cuentan diez pasos hasta el pozo.",
      "Cerca del pozo hay una piedra grande y plana. Los niños mueven la piedra con mucho esfuerzo. Debajo hay una caja de metal. Olivia y Marco se miran. ¡Qué emoción!",
      "Abren la caja. No hay oro ni joyas. Hay canicas de colores, una foto vieja y una nota. La nota dice: \"Tesoro de Pedro y Lola, 1975\". Pedro y Lola son los nombres de los abuelos.",
      "Los primos corren a la cocina con la caja. El abuelo mira la foto y se ríe. \"¡Es nuestro tesoro de niños!\", dice la abuela. Esa tarde, los abuelos juegan a las canicas con sus nietos, como en 1975.",
    ],
    questions: [
      {
        question: "Why do the cousins go up to the attic?",
        options: ["To look for old games because it is raining", "To hide from their grandparents", "To find the treasure map", "To sleep"],
        correctIndex: 0,
        explanation:
          "\"Un día llueve y no pueden jugar fuera. Suben al ático para buscar juegos viejos.\"",
      },
      {
        question: "Where is the metal box?",
        options: ["Inside the old trunk", "In the kitchen", "Under a big flat stone near the well", "At the top of the oak tree"],
        correctIndex: 2,
        explanation:
          "\"Cerca del pozo hay una piedra grande y plana... Debajo hay una caja de metal.\"",
      },
      {
        question: "What is inside the box?",
        options: ["Gold and jewels", "Colored marbles, an old photo and a note", "Money", "Another map"],
        correctIndex: 1,
        explanation:
          "\"Hay canicas de colores, una foto vieja y una nota.\"",
      },
      {
        question: "Whose treasure is it?",
        options: ["A pirate's", "Marco's father's", "A neighbor's", "The grandparents', from when they were children"],
        correctIndex: 3,
        explanation:
          "The note says \"Tesoro de Pedro y Lola, 1975,\" and Grandma says, \"¡Es nuestro tesoro de niños!\"",
      },
    ],
  },
  {
    slug: "dads-new-job",
    level: "A1",
    title: "El trabajo nuevo de papá",
    subtitle:
      "A girl helps her father get ready for the first day of his new job as a bus driver.",
    paragraphs: [
      "El papá de Emma tiene un trabajo nuevo. Es conductor de autobús. Mañana es su primer día. Esta noche, papá está un poco nervioso.",
      "Emma quiere ayudar. Ella prepara la ropa de papá: una camisa azul, un pantalón gris y zapatos negros. También limpia sus zapatos con un trapo.",
      "Mamá prepara una comida para el trabajo: un sándwich, una manzana y un café. Emma escribe una nota pequeña y la pone en la bolsa de la comida. La nota dice: \"¡Tú puedes, papá!\"",
      "Por la mañana, papá sale de casa muy temprano. Emma todavía duerme. Él lleva la bolsa de la comida y una gran sonrisa.",
      "Por la tarde, Emma y su mamá van a la parada del autobús número doce. Esperan cinco minutos. Luego, llega un autobús grande y verde. ¡Papá es el conductor!",
      "Emma sube al autobús y paga su billete. Papá le guiña un ojo. Emma se sienta delante y mira a su papá. Él conduce con cuidado y saluda a todas las personas.",
      "Esa noche, papá cuenta su día. \"En la bolsa de la comida encuentro tu nota\", le dice a Emma. \"La tengo aquí, en mi bolsillo.\" Emma está muy orgullosa de su papá.",
    ],
    questions: [
      {
        question: "What is Dad's new job?",
        options: ["Taxi driver", "Bus driver", "Teacher", "Cook"],
        correctIndex: 1,
        explanation:
          "\"Es conductor de autobús\" (He is a bus driver).",
      },
      {
        question: "What does Emma put in Dad's lunch bag?",
        options: ["A note that says \"You can do it, Dad!\"", "An apple", "A drawing of a bus", "Money for the bus"],
        correctIndex: 0,
        explanation:
          "Emma writes a note: \"¡Tú puedes, papá!\" and puts it in the lunch bag.",
      },
      {
        question: "What does Dad do with Emma's note?",
        options: ["He loses it", "He gives it to a passenger", "He keeps it in his pocket", "He puts it on the bus window"],
        correctIndex: 2,
        explanation:
          "Dad says, \"La tengo aquí, en mi bolsillo\" (I have it here, in my pocket).",
      },
    ],
  },
  {
    slug: "my-little-brother",
    level: "A1",
    title: "Mi hermano pequeño",
    subtitle:
      "An older sister is annoyed by her little brother, until he protects her drawing from the rain.",
    paragraphs: [
      "Me llamo Isabel y tengo once años. Tengo un hermano pequeño. Se llama Pablo y tiene cuatro años. Pablo es simpático, pero a veces es muy pesado.",
      "Pablo entra en mi habitación sin llamar. Toma mis lápices de colores y juega con mis libros. Siempre quiere estar conmigo. Cuando hago la tarea, él canta canciones muy fuerte.",
      "Esta semana, hago un dibujo grande para un concurso de la escuela. Es un dibujo del mar, con barcos, peces y un faro. Trabajo en el dibujo todos los días.",
      "El viernes, pongo el dibujo en la mesa del jardín para mirarlo con luz natural. Después, entro en casa para beber agua. Mi mamá me llama por teléfono y hablo diez minutos.",
      "De repente, empieza a llover. ¡Mi dibujo está fuera! Corro al jardín, muy preocupada. Pero el dibujo no está en la mesa.",
      "En la puerta, está Pablo. Tiene el pelo mojado y la camiseta mojada. En sus manos tiene mi dibujo, seco y perfecto. \"Está lloviendo\", dice él. \"Tu dibujo, Isabel.\"",
      "Le doy un abrazo muy grande a mi hermano. Mi dibujo gana el segundo premio en el concurso. Ahora, cuando Pablo entra en mi habitación, no me enfado. Le doy papel y lápices y dibujamos juntos.",
    ],
    questions: [
      {
        question: "What does Pablo do that annoys Isabel?",
        options: ["He breaks her toys", "He comes into her room without knocking and sings loudly", "He eats her food", "He hides her shoes"],
        correctIndex: 1,
        explanation:
          "\"Pablo entra en mi habitación sin llamar\" and \"canta canciones muy fuerte.\"",
      },
      {
        question: "What is Isabel's drawing of?",
        options: ["Her family", "A forest", "The sea, with boats, fish and a lighthouse", "Her school"],
        correctIndex: 2,
        explanation:
          "\"Es un dibujo del mar, con barcos, peces y un faro.\"",
      },
      {
        question: "Why is Pablo wet?",
        options: ["He goes out in the rain to save the drawing", "He falls in the pool", "He takes a bath", "He plays with a hose"],
        correctIndex: 0,
        explanation:
          "He comes in with wet hair and shirt, holding the drawing \"seco y perfecto\" -- he rescued it from the rain.",
      },
      {
        question: "What does Isabel do now when Pablo comes into her room?",
        options: ["She tells him to leave", "She closes the door", "She calls her mom", "She gives him paper and pencils and they draw together"],
        correctIndex: 3,
        explanation:
          "\"Le doy papel y lápices y dibujamos juntos.\"",
      },
    ],
  },
  {
    slug: "laundry-day",
    level: "A1",
    title: "El día de la ropa",
    subtitle:
      "A boy helps with the laundry and makes a colorful mistake with a red sock.",
    paragraphs: [
      "Es sábado por la mañana. Mamá dice: \"Hoy es el día de la ropa. Necesito ayuda.\" Gabriel tiene nueve años y quiere ayudar. Es la primera vez que usa la lavadora.",
      "Mamá le explica todo. \"Primero, separa la ropa blanca y la ropa de color\", dice. Luego, mamá sale para comprar pan. Gabriel está solo con la ropa.",
      "Gabriel pone las camisas blancas de papá en la lavadora. También pone las sábanas blancas y sus calcetines blancos del colegio. No ve un calcetín rojo pequeño dentro de una sábana.",
      "Gabriel pone el jabón y aprieta el botón. La lavadora hace ruido y el agua da vueltas. Gabriel está orgulloso. \"¡Qué fácil!\", piensa.",
      "Una hora después, Gabriel abre la lavadora. ¡Sorpresa! Toda la ropa está rosa. Las camisas de papá están rosas. Las sábanas están rosas. En el fondo, está el calcetín rojo.",
      "Mamá regresa con el pan y ve la ropa rosa. Gabriel tiene miedo. Pero mamá se ríe mucho. \"El calcetín rojo, ¿verdad? A mí también me pasa a veces\", dice.",
      "Papá vuelve a casa y ve sus camisas rosas. Se pone una y dice: \"¡Me gusta! Es un color alegre.\" Desde ese día, Gabriel siempre mira dentro de las sábanas antes de lavar la ropa.",
    ],
    questions: [
      {
        question: "What is the first rule Mom explains?",
        options: ["Use a lot of soap", "Separate the white clothes and the colored clothes", "Wash everything together", "Use cold water only"],
        correctIndex: 1,
        explanation:
          "\"Primero, separa la ropa blanca y la ropa de color.\"",
      },
      {
        question: "Why does all the laundry turn pink?",
        options: ["Gabriel uses red soap", "The machine is broken", "A small red sock is hidden in a sheet", "Mom buys pink clothes"],
        correctIndex: 2,
        explanation:
          "\"No ve un calcetín rojo pequeño dentro de una sábana.\"",
      },
      {
        question: "How does Dad react to his pink shirts?",
        options: ["He puts one on and says he likes the cheerful color", "He is very angry", "He throws them away", "He asks Mom to buy new ones"],
        correctIndex: 0,
        explanation:
          "Dad says, \"¡Me gusta! Es un color alegre.\"",
      },
    ],
  },
  {
    slug: "painting-class-in-the-park",
    level: "A1",
    title: "La clase de pintura",
    subtitle:
      "A girl who thinks she can't paint joins an outdoor painting class and finds her own style.",
    paragraphs: [
      "Los sábados hay una clase de pintura en el parque. La profesora se llama Marina. Rocío tiene doce años y va a la clase por primera vez con su amiga Clara.",
      "Rocío no pinta bien, o eso piensa ella. Clara pinta muy bien. Sus dibujos son perfectos. Rocío tiene miedo de pintar mal delante de las otras personas.",
      "Marina da a cada estudiante un papel grande, pinceles y pinturas de colores. \"Hoy pintamos el lago\", dice. En el lago hay patos y un puente pequeño, y alrededor hay árboles.",
      "Clara pinta el lago exactamente como es. Rocío intenta pintar el puente, pero la línea no está recta. Ella está frustrada. Quiere romper el papel.",
      "Entonces, Rocío tiene una idea. Pinta el agua de color morado y el cielo de color naranja. Pinta los patos grandes, con colores fuertes. No es un lago real. Es un lago de fantasía.",
      "Marina camina entre los estudiantes y mira el papel de Rocío. Se queda allí un minuto. \"Este lago es muy especial\", dice. \"Tiene tu personalidad.\" Todos los estudiantes miran la pintura de Rocío.",
      "En casa, Rocío pone su pintura en la pared de su habitación. Ahora va a la clase todos los sábados. No pinta como Clara. Pinta como Rocío, y eso está muy bien.",
    ],
    questions: [
      {
        question: "Why is Rocío afraid at the beginning?",
        options: ["She is afraid of the ducks", "She thinks she paints badly and doesn't want to do it in front of others", "She doesn't know the teacher", "She forgot her paints"],
        correctIndex: 1,
        explanation:
          "\"Rocío no pinta bien, o eso piensa ella... Tiene miedo de pintar mal delante de las otras personas.\"",
      },
      {
        question: "What colors does Rocío use for the water and the sky?",
        options: ["Blue and white", "Green and yellow", "Purple water and an orange sky", "Black and gray"],
        correctIndex: 2,
        explanation:
          "\"Pinta el agua de color morado y el cielo de color naranja.\"",
      },
      {
        question: "What does the teacher say about Rocío's painting?",
        options: ["That it has Rocío's personality", "That it is wrong", "That it looks like Clara's", "That she needs to start again"],
        correctIndex: 0,
        explanation:
          "Marina says, \"Tiene tu personalidad\" (It has your personality).",
      },
      {
        question: "What does Rocío learn?",
        options: ["To copy Clara", "That painting is boring", "To paint only real things", "That it is fine to paint in her own way"],
        correctIndex: 3,
        explanation:
          "\"No pinta como Clara. Pinta como Rocío, y eso está muy bien.\"",
      },
    ],
  },
  {
    slug: "used-book-sale",
    level: "A1",
    title: "La venta de libros usados",
    subtitle:
      "A boy spends his last coins on an old book and finds a message from its previous owner inside.",
    paragraphs: [
      "Cada mes, la biblioteca del barrio tiene una venta de libros usados. Los libros cuestan un euro. Javier tiene diez años y le encantan los libros de aventuras.",
      "Hoy Javier tiene solo un euro. Él camina entre las mesas y mira muchos libros. Hay libros de cocina, libros de historia y libros para niños pequeños.",
      "En una caja, Javier ve un libro viejo con una portada verde. El título es \"La isla de los piratas\". Las páginas son amarillas, pero el libro está en buenas condiciones. Javier paga su euro.",
      "En casa, Javier empieza a leer en su cama. La historia es muy emocionante. En la página cincuenta, encuentra un papel pequeño y doblado.",
      "Es una nota escrita a mano. Dice: \"Hola, lector. Este libro es mi favorito. Espero que te guste también. Si te gusta, escribe tu nombre aquí y pasa el libro a otra persona. Firma: Andrés, 1998.\"",
      "Debajo del nombre de Andrés, hay otros nombres: \"Laura, 2005\", \"Samir, 2012\", \"Beatriz, 2019\". ¡Este libro tiene muchos lectores! Javier está muy sorprendido.",
      "Javier termina el libro en tres días. Le encanta. Escribe con cuidado: \"Javier, 2026\". Luego, regala el libro a su amigo Hugo. \"Lee la nota en la página cincuenta\", le dice con una sonrisa.",
    ],
    questions: [
      {
        question: "How much does each book cost at the sale?",
        options: ["Five euros", "One euro", "Ten euros", "They are free"],
        correctIndex: 1,
        explanation:
          "\"Los libros cuestan un euro.\"",
      },
      {
        question: "What does Javier find on page fifty?",
        options: ["A photo", "Money", "A handwritten note", "A pirate map"],
        correctIndex: 2,
        explanation:
          "\"Encuentra un papel pequeño y doblado. Es una nota escrita a mano.\"",
      },
      {
        question: "What does the note ask the reader to do?",
        options: ["Return the book to the library", "Write their name and pass the book to someone else", "Send a letter to Andrés", "Keep the book forever"],
        correctIndex: 1,
        explanation:
          "\"Si te gusta, escribe tu nombre aquí y pasa el libro a otra persona.\"",
      },
      {
        question: "What does Javier do when he finishes the book?",
        options: ["He sells it again", "He keeps it on his shelf", "He writes his name and gives the book to his friend Hugo", "He throws away the note"],
        correctIndex: 2,
        explanation:
          "He writes \"Javier, 2026\" and \"regala el libro a su amigo Hugo.\"",
      },
    ],
  },
  {
    slug: "spider-in-the-bathroom",
    level: "A1",
    title: "La araña en el baño",
    subtitle:
      "Nobody in the family wants to deal with the spider in the bathroom, until the youngest has a plan.",
    paragraphs: [
      "Es de noche y toda la familia está en casa. De repente, mamá grita desde el baño: \"¡Hay una araña en la bañera!\" Todos corren al baño.",
      "En la bañera hay una araña negra y grande. Tiene ocho patas largas. No se mueve. Mamá está en la puerta y no quiere entrar.",
      "Papá mira la araña. \"Yo no, yo no\", dice. A papá tampoco le gustan las arañas. El hermano mayor, Rubén, dice: \"Yo tengo que estudiar\", y sale rápido.",
      "Entonces, Elisa, de siete años, habla. \"Yo tengo un plan\", dice. Ella va a la cocina y vuelve con un vaso y una hoja de papel.",
      "Elisa entra en el baño despacio. Pone el vaso sobre la araña. Luego, pasa el papel debajo del vaso con mucho cuidado. La araña está dentro del vaso.",
      "Elisa camina a la puerta de la casa con el vaso y el papel. Abre la puerta y deja la araña en el jardín. \"Adiós, señora araña\", dice. La araña camina hacia las plantas.",
      "Mamá, papá y Rubén aplauden. \"¿Cómo sabes eso?\", pregunta papá. \"En la escuela\", responde Elisa. \"Las arañas comen mosquitos. Son buenas para el jardín.\" Ahora Elisa es la experta en arañas de la familia.",
    ],
    questions: [
      {
        question: "Where is the spider?",
        options: ["In the kitchen", "On the bed", "In the bathtub", "In the garden"],
        correctIndex: 2,
        explanation:
          "Mom shouts, \"¡Hay una araña en la bañera!\" (There's a spider in the bathtub!).",
      },
      {
        question: "What excuse does Rubén give?",
        options: ["He has to study", "He is sleeping", "He is hungry", "He is on the phone"],
        correctIndex: 0,
        explanation:
          "Rubén says, \"Yo tengo que estudiar\" (I have to study).",
      },
      {
        question: "What does Elisa use to catch the spider?",
        options: ["A shoe", "A broom", "A glass and a sheet of paper", "Her hands"],
        correctIndex: 2,
        explanation:
          "She comes back \"con un vaso y una hoja de papel.\"",
      },
      {
        question: "Why does Elisa say spiders are good for the garden?",
        options: ["They are pretty", "They eat mosquitoes", "They make flowers grow", "They scare birds"],
        correctIndex: 1,
        explanation:
          "\"Las arañas comen mosquitos. Son buenas para el jardín.\"",
      },
    ],
  },
  {
    slug: "a-night-of-stars",
    level: "A1",
    title: "La noche de estrellas",
    subtitle:
      "A girl and her grandfather stay up late to watch a meteor shower and each make a wish.",
    paragraphs: [
      "Esta noche es especial. En la televisión dicen que hay una lluvia de estrellas. Sara vive en la ciudad, pero hoy duerme en la casa de su abuelo, en el campo.",
      "El abuelo dice: \"En la ciudad hay muchas luces y no ves bien las estrellas. Aquí, en el campo, todo está oscuro. Es perfecto.\"",
      "A las once de la noche, Sara y su abuelo salen al jardín. Llevan dos sillas, una manta y chocolate caliente. Hace un poco de frío.",
      "Sara mira el cielo. ¡Hay miles de estrellas! El abuelo le enseña algunas. \"Esa es la Estrella Polar\", dice. \"Y esas siete estrellas forman la Osa Mayor.\"",
      "Esperan diez minutos. De repente, una luz cruza el cielo muy rápido. \"¡Una estrella fugaz!\", grita Sara. Después ven otra, y otra más. Sara cuenta doce estrellas fugaces.",
      "\"Cuando ves una estrella fugaz, pides un deseo\", explica el abuelo. Sara cierra los ojos y pide un deseo en silencio. El abuelo también pide un deseo.",
      "A medianoche, Sara tiene mucho sueño. En la cama, pregunta: \"Abuelo, ¿cuál es tu deseo?\" El abuelo sonríe. \"Mi deseo es ver más estrellas contigo\", dice. Sara sonríe también. Es el mismo deseo que ella tiene.",
    ],
    questions: [
      {
        question: "Why is the countryside better for seeing stars?",
        options: ["It is higher", "It is dark, without many city lights", "It is warmer", "The sky is bigger"],
        correctIndex: 1,
        explanation:
          "The grandfather says the city has many lights, but \"aquí, en el campo, todo está oscuro.\"",
      },
      {
        question: "How many shooting stars does Sara count?",
        options: ["Seven", "Ten", "Twelve", "One hundred"],
        correctIndex: 2,
        explanation:
          "\"Sara cuenta doce estrellas fugaces.\"",
      },
      {
        question: "What is Grandpa's wish?",
        options: ["To see more stars with Sara", "To live in the city", "To have a telescope", "To sleep early"],
        correctIndex: 0,
        explanation:
          "\"Mi deseo es ver más estrellas contigo\" -- and it is the same wish Sara has.",
      },
    ],
  },
  {
    slug: "bird-nest-in-the-window",
    level: "A1",
    title: "El nido en la ventana",
    subtitle:
      "A family watches a pair of birds build a nest outside their kitchen window and raise their chicks.",
    paragraphs: [
      "Es marzo. La familia de Martín ve dos pájaros pequeños en la ventana de la cocina. Los pájaros llevan palitos y hojas secas en el pico. Están construyendo un nido.",
      "Martín tiene ocho años. Todas las mañanas, él desayuna y mira el nido. Poco a poco, el nido se hace más grande y más bonito. Tiene forma de taza.",
      "Un día, Martín ve cuatro huevos azules en el nido. Son muy pequeños. La mamá pájaro está sentada sobre los huevos día y noche. El papá pájaro trae comida.",
      "Papá dice: \"No abrimos esta ventana ahora. Los pájaros necesitan tranquilidad.\" Toda la familia habla en voz baja en la cocina.",
      "Dos semanas después, Martín escucha un sonido: \"pío, pío, pío\". ¡Hay cuatro pajaritos en el nido! No tienen plumas y tienen la boca muy abierta. Siempre tienen hambre.",
      "Los papás pájaro traen gusanos e insectos todo el día. Los pajaritos crecen rápido. Ahora tienen plumas grises. Martín hace dibujos de los pajaritos en un cuaderno.",
      "Un día de abril, los pajaritos saltan del nido y vuelan. Primero vuelan mal, pero luego vuelan bien. El nido está vacío. Martín está un poco triste. Pero su mamá dice: \"Tal vez vuelven el año que viene.\" Martín guarda su cuaderno y espera la próxima primavera.",
    ],
    questions: [
      {
        question: "What do the birds carry in their beaks in March?",
        options: ["Worms", "Small sticks and dry leaves", "Seeds", "Flowers"],
        correctIndex: 1,
        explanation:
          "\"Los pájaros llevan palitos y hojas secas en el pico.\"",
      },
      {
        question: "What color are the eggs?",
        options: ["White", "Brown", "Blue", "Green"],
        correctIndex: 2,
        explanation:
          "\"Martín ve cuatro huevos azules en el nido.\"",
      },
      {
        question: "Why does the family not open the kitchen window?",
        options: ["It is cold outside", "The window is broken", "It is raining", "The birds need peace and quiet"],
        correctIndex: 3,
        explanation:
          "Dad says, \"Los pájaros necesitan tranquilidad.\"",
      },
      {
        question: "What does Martín do while the chicks grow?",
        options: ["He draws them in a notebook", "He feeds them bread", "He takes them inside", "He builds another nest"],
        correctIndex: 0,
        explanation:
          "\"Martín hace dibujos de los pajaritos en un cuaderno.\"",
      },
    ],
  },
  {
    slug: "the-costume-party",
    level: "A1",
    title: "La fiesta de disfraces",
    subtitle:
      "A boy has no money for a store-bought costume, so he and his mom make one from cardboard boxes.",
    paragraphs: [
      "El viernes hay una fiesta de disfraces en la escuela de Álex. Todos sus amigos tienen disfraces nuevos de la tienda: un superhéroe, un pirata, una princesa y un dinosaurio.",
      "Álex quiere un disfraz de astronauta, pero los disfraces de la tienda son muy caros. Su mamá dice: \"No tenemos mucho dinero este mes. Pero tengo una idea.\"",
      "Mamá busca cajas de cartón en el garaje. Hay una caja grande y una caja pequeña. También hay papel de aluminio, pintura blanca y dos botellas de plástico vacías.",
      "Álex y su mamá trabajan toda la tarde. La caja grande es el cuerpo del traje. La caja pequeña es el casco. Pintan todo de blanco y ponen papel de aluminio. Las botellas son los tanques de oxígeno.",
      "El traje no es perfecto. Es un poco grande y hace ruido cuando Álex camina. Pero Álex se mira en el espejo y dice: \"¡Soy un astronauta de verdad!\"",
      "El viernes, en la fiesta, todos los niños miran a Álex. \"¿De dónde es ese disfraz?\", pregunta su amigo Iván. \"No es de la tienda. Mi mamá y yo lo hacemos en casa\", responde Álex.",
      "Al final de la fiesta, la profesora da un premio al disfraz más original. El premio es para Álex. Él está muy feliz. En casa, pone el casco en su estantería, al lado de la foto de su mamá.",
    ],
    questions: [
      {
        question: "Why doesn't Álex buy a costume at the store?",
        options: ["The store is closed", "The costumes are very expensive and money is tight this month", "He doesn't like store costumes", "His friends make theirs"],
        correctIndex: 1,
        explanation:
          "\"Los disfraces de la tienda son muy caros\" and Mom says, \"No tenemos mucho dinero este mes.\"",
      },
      {
        question: "What are the two empty plastic bottles used for?",
        options: ["The helmet", "The boots", "The oxygen tanks", "The gloves"],
        correctIndex: 2,
        explanation:
          "\"Las botellas son los tanques de oxígeno.\"",
      },
      {
        question: "What problem does the costume have?",
        options: ["It is a little big and makes noise when he walks", "It is the wrong color", "It breaks at the party", "It is too small"],
        correctIndex: 0,
        explanation:
          "\"Es un poco grande y hace ruido cuando Álex camina.\"",
      },
      {
        question: "What prize does Álex win?",
        options: ["The scariest costume", "The funniest costume", "The biggest costume", "The most original costume"],
        correctIndex: 3,
        explanation:
          "\"La profesora da un premio al disfraz más original. El premio es para Álex.\"",
      },
    ],
  },
  {
    slug: "the-forgotten-umbrella",
    level: "A1",
    title: "El paraguas olvidado",
    subtitle:
      "A girl forgets her umbrella on the bus, and an old man she has never met returns it the next day.",
    paragraphs: [
      "Marina va a la escuela en autobús todos los días. Hoy llueve mucho y ella lleva su paraguas favorito. Es amarillo con puntos blancos. Es un regalo de su tía.",
      "En el autobús, Marina lee un libro. La historia es muy interesante. Cuando llega a su parada, baja muy rápido del autobús. ¡Su paraguas está en el asiento!",
      "Marina corre a la escuela bajo la lluvia. Llega mojada y triste. \"Mi paraguas favorito\", dice a su amiga Lucía. \"No voy a verlo nunca más.\"",
      "Al día siguiente, Marina sube al mismo autobús a la misma hora. Un señor mayor con sombrero está sentado delante. Tiene un paraguas amarillo con puntos blancos en la mano.",
      "El señor mira a Marina y sonríe. \"¿Es tuyo este paraguas?\", pregunta. \"Lo tengo desde ayer. Sé que tomas este autobús todos los días.\"",
      "Marina no puede creerlo. \"¡Sí, es mío! ¡Muchas gracias!\", dice. El señor se llama don Felipe. Él también toma el autobús todas las mañanas para ir al mercado.",
      "Ahora, Marina y don Felipe hablan todos los días en el autobús. Él cuenta historias de su juventud y ella habla de sus libros. Marina no vuelve a olvidar su paraguas nunca más.",
    ],
    questions: [
      {
        question: "Who gave Marina her favorite umbrella?",
        options: ["Her mother", "Her friend Lucía", "Her aunt", "Don Felipe"],
        correctIndex: 2,
        explanation:
          "\"Es un regalo de su tía\" (It's a gift from her aunt).",
      },
      {
        question: "Why does Marina forget her umbrella?",
        options: ["She is reading an interesting book and gets off the bus quickly", "She is sleeping", "She is talking on the phone", "It stops raining"],
        correctIndex: 0,
        explanation:
          "She is reading an interesting book, and \"baja muy rápido del autobús.\"",
      },
      {
        question: "Why does don Felipe think he will see Marina again?",
        options: ["She tells him", "He knows she takes this bus every day", "He knows her mother", "He sees her school"],
        correctIndex: 1,
        explanation:
          "He says, \"Sé que tomas este autobús todos los días\" (I know you take this bus every day).",
      },
    ],
  },
  {
    slug: "checkup-at-the-doctor",
    level: "A1",
    title: "La revisión médica",
    subtitle:
      "A boy goes to the doctor for his yearly checkup and learns how much he has grown.",
    paragraphs: [
      "Todos los años, en septiembre, Lucas va al médico para una revisión. Lucas tiene diez años. No está enfermo, pero su mamá dice que las revisiones son importantes.",
      "El médico se llama doctor Gómez. Es un hombre alto con gafas y una bata blanca. Lucas lo conoce desde bebé. \"¡Hola, Lucas! ¡Qué grande estás!\", dice el doctor.",
      "Primero, el doctor mide a Lucas. Lucas se pone de pie contra la pared, sin zapatos. \"Un metro y cuarenta centímetros\", dice el doctor. ¡Lucas crece seis centímetros en un año!",
      "Después, el doctor pesa a Lucas en una báscula. Luego, escucha su corazón con el estetoscopio. \"Respira profundo\", dice. Lucas respira. El estetoscopio está frío.",
      "El doctor también mira sus ojos, sus oídos y su garganta. \"Di 'aaa'\", dice. Lucas abre la boca y dice \"aaa\" muy fuerte. El doctor se ríe.",
      "Al final, el doctor habla con la mamá de Lucas. \"Lucas está muy sano\", dice. \"Pero necesita dormir más y comer más verduras.\" Lucas hace una cara triste. No le gustan las verduras.",
      "En casa, Lucas marca su altura en la puerta de la cocina con un lápiz. Hay muchas marcas: tres años, cinco años, ocho años, y ahora diez años. Lucas mira las marcas y está orgulloso. Esa noche, come todas sus verduras.",
    ],
    questions: [
      {
        question: "Why does Lucas go to the doctor?",
        options: ["He has a fever", "He hurts his arm", "For his yearly checkup", "He needs glasses"],
        correctIndex: 2,
        explanation:
          "\"Todos los años, en septiembre, Lucas va al médico para una revisión. No está enfermo.\"",
      },
      {
        question: "How much does Lucas grow in one year?",
        options: ["Six centimeters", "One meter", "Forty centimeters", "Two centimeters"],
        correctIndex: 0,
        explanation:
          "\"¡Lucas crece seis centímetros en un año!\"",
      },
      {
        question: "What does the doctor say Lucas needs?",
        options: ["More exercise and less TV", "Glasses and medicine", "More sleep and more vegetables", "More milk and fruit"],
        correctIndex: 2,
        explanation:
          "\"Necesita dormir más y comer más verduras.\"",
      },
      {
        question: "Where does Lucas mark his height at home?",
        options: ["On his bedroom wall", "On the kitchen door", "In a notebook", "On the fridge"],
        correctIndex: 1,
        explanation:
          "\"Lucas marca su altura en la puerta de la cocina con un lápiz.\"",
      },
    ],
  },
  {
    slug: "the-neighbors-dog",
    level: "A1",
    title: "El perro de la vecina",
    subtitle:
      "A girl who is afraid of dogs agrees to walk her neighbor's old dog and changes her mind about dogs.",
    paragraphs: [
      "Laura tiene once años y tiene miedo de los perros. Cuando ve un perro en la calle, ella cruza al otro lado. Los perros grandes le dan mucho miedo.",
      "La vecina de Laura se llama doña Rosa. Ella tiene ochenta años y un perro grande y marrón. El perro se llama Chocolate. Es viejo y camina despacio.",
      "Un día, doña Rosa llama a la puerta. Tiene la pierna vendada. \"Laura, tengo un problema\", dice. \"No puedo caminar bien. ¿Puedes pasear a Chocolate esta semana?\"",
      "Laura no quiere decir que no. Doña Rosa es muy simpática. \"Sí, está bien\", dice, pero tiene miedo. Su corazón late muy rápido.",
      "El primer día, Laura toma la correa con la mano temblorosa. Chocolate la mira con ojos tranquilos. Luego, camina a su lado muy despacio. No salta, no ladra, no corre.",
      "En el parque, Chocolate se sienta en la hierba y pone la cabeza en la pierna de Laura. Laura toca su cabeza con cuidado. El pelo es suave. Chocolate cierra los ojos, contento.",
      "Después de una semana, la pierna de doña Rosa está mejor. Pero Laura pregunta: \"¿Puedo pasear a Chocolate los sábados?\" Doña Rosa sonríe. Laura todavía tiene un poco de miedo de otros perros, pero no de Chocolate. Chocolate es su amigo.",
    ],
    questions: [
      {
        question: "What does Laura do when she sees a dog in the street?",
        options: ["She pets it", "She crosses to the other side", "She runs home", "She calls her mom"],
        correctIndex: 1,
        explanation:
          "\"Cuando ve un perro en la calle, ella cruza al otro lado.\"",
      },
      {
        question: "Why does doña Rosa need help?",
        options: ["She is traveling", "She is very busy", "Her leg is hurt and she can't walk well", "Her dog is sick"],
        correctIndex: 2,
        explanation:
          "She has \"la pierna vendada\" and says, \"No puedo caminar bien.\"",
      },
      {
        question: "How does Chocolate behave on the first walk?",
        options: ["He walks slowly and calmly next to her", "He runs and pulls the leash", "He barks at other dogs", "He jumps on Laura"],
        correctIndex: 0,
        explanation:
          "\"Camina a su lado muy despacio. No salta, no ladra, no corre.\"",
      },
      {
        question: "What does Laura ask at the end?",
        options: ["If she can have her own dog", "If Chocolate can live with her", "If doña Rosa can walk him now", "If she can walk Chocolate on Saturdays"],
        correctIndex: 3,
        explanation:
          "Laura asks, \"¿Puedo pasear a Chocolate los sábados?\"",
      },
    ],
  },
  {
    slug: "saturday-house-cleaning",
    level: "A1",
    title: "La limpieza del sábado",
    subtitle:
      "A family turns boring Saturday chores into a game with music and a prize.",
    paragraphs: [
      "En la casa de la familia Ruiz, el sábado por la mañana es para limpiar. A nadie le gusta. Los niños, Carlos y Elena, siempre dicen: \"¡Qué aburrido!\"",
      "Este sábado, papá tiene una idea nueva. Escribe seis tareas en papeles pequeños. Hay que barrer la cocina, limpiar el baño y sacar la basura. También hay que ordenar la sala, regar las plantas y lavar los platos.",
      "Cada niño toma dos papeles de una caja, y cada padre, uno. Carlos tiene el baño y la basura. Elena tiene las plantas y la sala. Mamá tiene la cocina y papá tiene los platos.",
      "Después, papá pone música muy alta en la sala. \"Tenemos una hora\", dice. \"El primero en terminar elige la cena de esta noche.\" ¡Ahora es un juego!",
      "Todos trabajan rápido. Elena baila mientras ordena los cojines del sofá. Carlos canta en el baño con la escoba en la mano. Mamá barre al ritmo de la música.",
      "Elena termina primero, en cuarenta minutos. Pero luego ayuda a Carlos con la basura. Después, todos ayudan a papá con los platos. A las once, la casa está limpia y brillante.",
      "Elena elige la cena: pizza casera. Por la tarde, toda la familia prepara la pizza junta. \"¿El próximo sábado jugamos otra vez?\", pregunta Carlos. Por primera vez, a los niños les gusta el día de limpieza.",
    ],
    questions: [
      {
        question: "How does the family decide who does each chore?",
        options: ["Mom decides", "They pick papers from a box", "They vote", "The oldest chooses first"],
        correctIndex: 1,
        explanation:
          "\"Cada niño toma dos papeles de una caja, y cada padre, uno.\"",
      },
      {
        question: "What is the prize for finishing first?",
        options: ["Money", "No chores next week", "Choosing tonight's dinner", "A new toy"],
        correctIndex: 2,
        explanation:
          "\"El primero en terminar elige la cena de esta noche.\"",
      },
      {
        question: "What does Elena do after she finishes first?",
        options: ["She helps Carlos with the trash", "She watches TV", "She goes to sleep", "She goes out with friends"],
        correctIndex: 0,
        explanation:
          "\"Pero luego ayuda a Carlos con la basura.\"",
      },
    ],
  },
  {
    slug: "the-new-backpack",
    level: "A1",
    title: "La mochila vieja",
    subtitle:
      "On his first day at a new office job, Raúl feels embarrassed by his grandfather's old leather backpack, until it surprises everyone.",
    paragraphs: [
      "Raúl tiene treinta años y hoy empieza un trabajo nuevo. Trabaja en una oficina grande en el centro de Madrid. Sus compañeros tienen mochilas modernas para el ordenador.",
      "La mochila de Raúl es vieja y marrón. Es de cuero y tiene muchos bolsillos. Es la mochila de su abuelo. Raúl piensa que es un poco fea.",
      "En la cafetería, una compañera, Lucía, mira la mochila. \"¡Qué mochila tan antigua!\", dice. Otros compañeros sonríen. Raúl está un poco triste.",
      "Por la tarde, Raúl llama a su abuelo por teléfono. \"Abuelo, necesito una mochila nueva\", dice. El abuelo responde: \"Primero, abre el bolsillo pequeño de atrás.\"",
      "Raúl no conoce ese bolsillo. Dentro hay un papel viejo. Es un mapa dibujado a mano. \"Es el mapa de mi pueblo\", explica el abuelo. \"Esa mochila tiene cuarenta años de trabajo.\"",
      "El abuelo habla mucho de su pueblo: el río, el mercado, la panadería de la plaza. Raúl escucha con mucha atención. Hablan una hora por teléfono y es una conversación muy bonita.",
      "Al día siguiente, Raúl lleva la mochila vieja a la oficina. Enseña el mapa a Lucía. \"¡Qué bonito!\", dice ella. \"Mi mochila no tiene historias.\" Ahora Raúl está orgulloso de su mochila.",
    ],
    questions: [
      {
        question: "Whose backpack was it originally?",
        options: ["Raúl's father's", "His grandfather's", "Lucía's", "His boss's"],
        correctIndex: 1,
        explanation:
          "\"Es la mochila de su abuelo.\"",
      },
      {
        question: "Where is Raúl's new job?",
        options: ["In a school in Seville", "In a big office in the center of Madrid", "In a shop in his grandfather's village", "In a café near the river"],
        correctIndex: 1,
        explanation:
          "\"Trabaja en una oficina grande en el centro de Madrid.\"",
      },
      {
        question: "What is in the small back pocket?",
        options: ["Money", "An old photo", "A hand-drawn map of Grandpa's village", "A letter"],
        correctIndex: 2,
        explanation:
          "\"Dentro hay un papel viejo. Es un mapa dibujado a mano... el mapa de mi pueblo.\"",
      },
      {
        question: "How does Lucía react to the map?",
        options: ["She laughs at it", "She takes it", "She thinks it's lovely and says her backpack has no stories", "She tells the boss"],
        correctIndex: 2,
        explanation:
          "Lucía says, \"¡Qué bonito! Mi mochila no tiene historias.\"",
      },
    ],
  },
  {
    slug: "aunt-rosas-piano",
    level: "A1",
    title: "El piano de la tía Rosa",
    subtitle:
      "A girl visits her aunt every Wednesday to learn piano and prepares a surprise concert for her family.",
    paragraphs: [
      "La tía Rosa vive en un apartamento pequeño en el centro. En su sala hay un piano negro muy viejo. La tía Rosa toca el piano muy bien. Es profesora de música.",
      "Todos los miércoles, después del colegio, Ana visita a su tía. Ana tiene nueve años y quiere aprender a tocar el piano. La tía Rosa le enseña con mucha paciencia.",
      "Al principio es difícil. Ana tiene que usar las dos manos a la vez. Sus dedos no van donde ella quiere. A veces, Ana está frustrada. \"¡No puedo!\", dice.",
      "\"Poco a poco\", dice la tía Rosa. \"Cinco minutos todos los días es mejor que dos horas un día.\" Ana practica en un teclado pequeño en casa todos los días.",
      "Después de tres meses, Ana toca una canción completa. Es una canción de cumpleaños. Ana tiene una idea: el domingo es el cumpleaños de su papá.",
      "El domingo, toda la familia está en casa de la tía Rosa para comer. Después del pastel, Ana se sienta al piano. Todos están en silencio. Ana toca la canción de cumpleaños sin errores.",
      "Papá tiene lágrimas en los ojos. Todos aplauden y cantan. \"¡Es el mejor regalo!\", dice papá. La tía Rosa abraza a Ana y le dice: \"El próximo miércoles, empezamos una canción nueva.\"",
    ],
    questions: [
      {
        question: "What is Aunt Rosa's job?",
        options: ["Music teacher", "Doctor", "Cook", "Painter"],
        correctIndex: 0,
        explanation:
          "\"Es profesora de música\" (She is a music teacher).",
      },
      {
        question: "What is Aunt Rosa's advice about practicing?",
        options: ["Practice two hours every Sunday", "Only practice with her", "Five minutes every day is better than two hours one day", "Don't practice at home"],
        correctIndex: 2,
        explanation:
          "\"Cinco minutos todos los días es mejor que dos horas un día.\"",
      },
      {
        question: "What surprise does Ana prepare?",
        options: ["She bakes a cake", "She plays a birthday song for her dad", "She writes a poem", "She buys a piano"],
        correctIndex: 1,
        explanation:
          "Ana plays \"la canción de cumpleaños\" for her dad's birthday.",
      },
    ],
  },
  {
    slug: "field-trip-to-the-castle",
    level: "A1",
    title: "La excursión al castillo",
    subtitle:
      "A class visits a medieval castle, and a shy student surprises everyone with what he knows.",
    paragraphs: [
      "Hoy la clase de cuarto grado va de excursión a un castillo antiguo. El castillo está en una montaña, a una hora de la ciudad. Los niños van en autobús y cantan canciones.",
      "El castillo es enorme. Tiene torres altas, muros de piedra y un puente sobre un foso. Una guía llamada Teresa espera a los niños en la puerta.",
      "Teresa hace preguntas. \"¿Quién sabe cuántos años tiene este castillo?\" Nadie responde. Entonces, un niño levanta la mano. Es Hugo, el niño más tímido de la clase.",
      "\"Tiene ochocientos años\", dice Hugo en voz baja. \"¡Correcto!\", dice Teresa. Todos miran a Hugo con sorpresa. Hugo nunca habla en clase.",
      "Durante la visita, Hugo responde muchas preguntas. Sabe por qué las ventanas son pequeñas, para qué es el foso y cómo viven los caballeros. \"Leo muchos libros de castillos\", explica.",
      "En la torre más alta, Teresa le da a Hugo una llave antigua y grande. \"Tú abres la última puerta\", dice. Hugo abre la puerta. Detrás hay una sala con armaduras y espadas. ¡Qué impresionante!",
      "En el autobús de vuelta, muchos compañeros se sientan cerca de Hugo. Le hacen preguntas sobre castillos y caballeros. Hugo habla y habla. Ya no es el niño tímido de la clase. Es el experto en castillos.",
    ],
    questions: [
      {
        question: "How old is the castle?",
        options: ["Eighty years", "Eight hundred years", "Eight thousand years", "One hundred years"],
        correctIndex: 1,
        explanation:
          "Hugo says, \"Tiene ochocientos años\" and the guide says it's correct.",
      },
      {
        question: "Why are the students surprised when Hugo answers?",
        options: ["He is new at school", "He is the teacher's son", "He is very shy and never speaks in class", "He is wrong"],
        correctIndex: 2,
        explanation:
          "Hugo is \"el niño más tímido de la clase\" and \"nunca habla en clase.\"",
      },
      {
        question: "How does Hugo know so much about castles?",
        options: ["He reads many books about castles", "He lives in a castle", "His father is a guide", "He watches movies"],
        correctIndex: 0,
        explanation:
          "He explains, \"Leo muchos libros de castillos.\"",
      },
      {
        question: "What is behind the last door?",
        options: ["A library", "The guide's office", "A secret tunnel", "A room with armor and swords"],
        correctIndex: 3,
        explanation:
          "\"Detrás hay una sala con armaduras y espadas.\"",
      },
    ],
  },
  {
    slug: "grandpas-toy-train",
    level: "A1",
    title: "El tren de juguete",
    subtitle:
      "A boy and his grandfather repair an old toy train together over one winter.",
    paragraphs: [
      "En el garaje del abuelo hay una caja vieja. Un día de invierno, Pedro abre la caja. Dentro hay un tren de juguete muy antiguo: una locomotora negra, cuatro vagones rojos y muchas vías.",
      "\"¡Mi tren!\", dice el abuelo con una sonrisa. \"Es un regalo de mi padre. Tengo este tren desde los seis años.\" Pero el tren está roto. La locomotora no funciona.",
      "\"¿Podemos arreglarlo?\", pregunta Pedro. El abuelo piensa un momento. \"Podemos intentarlo\", dice. \"Pero es un trabajo largo.\"",
      "Todos los sábados de invierno, Pedro y su abuelo trabajan en el garaje. Limpian las vías, pintan los vagones y buscan piezas nuevas en una tienda de juguetes antiguos.",
      "La locomotora es lo más difícil. Tiene un motor pequeño y muchos cables. El abuelo usa sus gafas y herramientas pequeñas. Pedro ayuda con una linterna.",
      "Después de dos meses, llega el gran día. Ponen las vías en el suelo de la sala, en forma de círculo. El abuelo conecta el cable. Pedro aprieta el botón. La locomotora hace \"chu, chu\" y ¡el tren se mueve!",
      "Toda la familia viene a mirar. El abuelo está muy emocionado. \"Ahora este tren es de los dos\", le dice a Pedro. Pedro sonríe. Ese tren es su juguete favorito, y el invierno con su abuelo es su mejor recuerdo.",
    ],
    questions: [
      {
        question: "Who gave the train to the grandfather?",
        options: ["His father", "His brother", "Pedro", "A friend"],
        correctIndex: 0,
        explanation:
          "\"Es un regalo de mi padre\" (It's a gift from my father).",
      },
      {
        question: "What part of the train is the hardest to fix?",
        options: ["The wagons", "The tracks", "The locomotive", "The box"],
        correctIndex: 2,
        explanation:
          "\"La locomotora es lo más difícil. Tiene un motor pequeño y muchos cables.\"",
      },
      {
        question: "How does Pedro help with the locomotive?",
        options: ["He buys a new motor", "He holds a flashlight", "He paints it", "He reads the instructions"],
        correctIndex: 1,
        explanation:
          "\"Pedro ayuda con una linterna\" (Pedro helps with a flashlight).",
      },
      {
        question: "What does Grandpa say at the end?",
        options: ["\"Now the train belongs to both of us\"", "\"Put it back in the box\"", "\"Let's sell it\"", "\"Now it's only yours\""],
        correctIndex: 0,
        explanation:
          "He says, \"Ahora este tren es de los dos.\"",
      },
    ],
  },
  {
    slug: "rainbow-after-the-storm",
    level: "A1",
    title: "El arcoíris",
    subtitle:
      "Two sisters are bored inside on a rainy afternoon, until the sun comes out and they learn a secret about rainbows.",
    paragraphs: [
      "Es domingo por la tarde y llueve mucho. Blanca y su hermana Luna están en casa. Están aburridas. No pueden ir al parque y no hay nada en la televisión.",
      "Blanca mira por la ventana. Las gotas de lluvia bajan por el cristal. \"¿Cuándo termina la lluvia?\", pregunta Luna. \"No sé\", responde Blanca con un suspiro.",
      "A las cinco, la lluvia para. Las nubes grises se mueven y el sol sale otra vez. De repente, Luna grita: \"¡Mira! ¡Un arcoíris!\"",
      "En el cielo hay un arcoíris enorme con siete colores: rojo, naranja, amarillo, verde, azul, añil y violeta. Las niñas salen al balcón para mirarlo mejor.",
      "Su papá sale al balcón también. \"¿Saben cómo se forma un arcoíris?\", pregunta. \"La luz del sol pasa por las gotas de agua en el aire. Las gotas separan la luz en colores.\"",
      "Luego, papá busca un vaso de agua y lo pone en la ventana, al sol. En la pared blanca aparece un pequeño arcoíris. Las niñas no lo pueden creer. \"¡Tenemos un arcoíris en casa!\", dice Luna.",
      "Esa tarde, las niñas hacen arcoíris con vasos de agua, un espejo y una linterna. Ya no están aburridas. Luna dice: \"Ahora me gustan los días de lluvia, porque después viene el arcoíris.\"",
    ],
    questions: [
      {
        question: "Why are the sisters bored?",
        options: ["They are sick", "It is raining and they can't go to the park", "They have homework", "Their friends are away"],
        correctIndex: 1,
        explanation:
          "\"Llueve mucho... No pueden ir al parque y no hay nada en la televisión.\"",
      },
      {
        question: "How does Dad explain a rainbow?",
        options: ["The clouds paint the sky", "The moon reflects on the rain", "Sunlight passes through water drops, which separate it into colors", "It comes from the sea"],
        correctIndex: 2,
        explanation:
          "\"La luz del sol pasa por las gotas de agua... Las gotas separan la luz en colores.\"",
      },
      {
        question: "How does Dad make a rainbow inside the house?",
        options: ["With a glass of water in the sunny window", "With paint", "With a lamp and paper", "With the TV"],
        correctIndex: 0,
        explanation:
          "He puts \"un vaso de agua... en la ventana, al sol\" and a small rainbow appears on the wall.",
      },
      {
        question: "Why does Luna like rainy days now?",
        options: ["Because she can stay in bed", "Because she likes the sound of rain", "Because there is no school", "Because a rainbow comes after the rain"],
        correctIndex: 3,
        explanation:
          "Luna says, \"Ahora me gustan los días de lluvia, porque después viene el arcoíris.\"",
      },
    ],
  },
  ...A1_ADDED_STORIES,
];
