// Synced from cheneygross-afk/lengo:src/lib/lessons/en/fixes/a1.ts by scripts/sync-content.mjs -- edit it there, not here.
// English A1: unit audit fixes (Ricardo's rubric), 2026-12-04.
// Per unit: a table in each teaching lesson and a hand-written unit check
// (18 new questions, four heard and three spoken) in place of the generated
// review quiz, with its own goal.
import type { Exercise } from "../../types";
import { fix, set, table, tbl, hear, dict, mc, pairs, wo, woEs, tr, trEs, fb, fbEs, enCheck, enCheckEs, Say, SayEs, type Op } from "../patch";

export const A1_GOALS: Record<string, string> = {
  "en-a1-u1-review": `saludar, presentarte y decir quién eres, de dónde eres, cuántos años tienes y cómo estás con "to be", en afirmativa, negativa y pregunta.`,
  "en-a1-u2-review": `oír y pronunciar los sonidos que más cuestan a un hispanohablante, deletrear tu nombre y tu correo, y decir una frase con el ritmo del inglés.`,
  "en-a1-u3-review": `contar lo que haces cada día con el presente simple: con "-s" para "he" y "she", negativas con "don't" y "doesn't", preguntas con "do" y "does", y con qué frecuencia.`,
  "en-a1-u4-review": `decir lo que está pasando ahora con "am", "is", "are" + "-ing", preguntarlo y negarlo, y elegir entre «ahora» y «siempre».`,
  "en-a1-u5-review": `decir de quién es algo con "my", "his", "her" y "'s", dónde está con "in", "on" y "at", contar hasta 100 y decir la hora.`,
  "en-a1-u6-review": `decir fechas, hablar de tu familia y describirla, y hacer preguntas con "what", "where", "when", "how old" y "how much" en el orden correcto.`,
  "en-a1-u7-review": `decir lo que te gusta, lo que sabes hacer y lo que tienes, decir qué hay con "there is" y "there are", y pedir algo en un café.`,
  "en-a1-u8-review": `señalar cosas con "this" y "that", usar "me", "him", "her" y "them", dar instrucciones, unir ideas con "and", "but", "because" y "so", y hablar de tu casa, tu ciudad, el tiempo y cómo te sientes.`,
  "en-a1-u9-review": `usar juntas las piezas del nivel sin caer en las trampas del español: «tener» con "be", el sujeto que no se omite, "his" o "her", e "in", "on", "at".`,
  "en-a1-u10-review": `presentarte, pasar un día entero en inglés (hotel, café, calle, tienda, teléfono) y armar frases completas en el orden correcto.`,
};

// ---------------------------------------------------------------- Unit 1
const U1_CHECK: Exercise[] = [
  hear("Good evening. I'm Laura.", "Escucha. ¿Cuándo lo dice?", ["Al llegar, por la noche", "Al irse a dormir", "Por la mañana", "Al despedirse a mediodía"], `"Good evening" se dice al llegar. "Good night" es para despedirse.`),
  hear("My uncle isn't a teacher. He's a driver.", "Escucha. ¿Qué es su tío?", ["Chofer", "Profesor", "Médico", "Estudiante"], `"Isn't a teacher": no es profesor. "He's a driver": es chofer.`),
  hear("Are they from Chile? No, they aren't.", "Escucha. ¿Son de Chile?", ["No", "Sí", "No se sabe", "Solo ella"], `"No, they aren't" = «no».`),
  dict("We are not tired.", ["We aren't tired.", "We're not tired."], `"Not" va después de "are".`),
  mc("¿Cuál es correcta?", ["It is a good book.", "Is a good book.", "It a good book.", "Is it a good book."], `El sujeto no se omite: "It is...".`),
  mc("«Mi hermana tiene 30 años».", ["My sister is 30.", "My sister has 30 years.", "My sister is 30 years.", "My sister have 30."], `La edad va con "be": "is 30" o "is 30 years old".`),
  mc(`"Is she your teacher?" Respuesta corta:`, ["Yes, she is.", "Yes, she's.", "Yes, is.", "Yes, she are."], `Al final de la frase no se contrae: "Yes, she is".`),
  mc("¿Cuál lleva el artículo correcto?", ["an umbrella", "a umbrella", "an book", "a apple"], `"An" delante de sonido de vocal.`),
  mc("El plural de «a child» es...", ["children", "childs", "childrens", "childes"], `Plural irregular: "child" → "children".`),
  mc("«Dos casas grandes».", ["two big houses", "two bigs houses", "two houses big", "two houses bigs"], `El adjetivo va delante y no tiene plural.`),
  mc("«Tengo sed».", ["I'm thirsty.", "I have thirst.", "I'm thirst.", "I have thirsty."], `"Be" + adjetivo: "I'm thirsty".`),
  pairs("Une el inglés con el español.", [["Good night.", "Buenas noches (al irse)."], ["She's right.", "Ella tiene razón."], ["It's windy.", "Hace viento."], ["They're Peruvian.", "Son peruanos."]], `Todas van con "be".`),
  woEs(["Is", "your", "brother", "at", "home?"], "¿Tu hermano está en casa?", `En la pregunta, "is" va primero.`),
  trEs("No somos de aquí. Somos de Colombia.", "We aren't from here. We're from Colombia.", ["We are not from here. We are from Colombia.", "We're not from here. We're from Colombia."], `"Be from" + país.`),
  fbEs("My parents ___ teachers.", "are", [], `Plural: "are".`, "Mis padres [son] profesores."),
  SayEs("Hi, I'm Daniel. I'm from Mexico.", "Hola, soy Daniel. Soy de México.", `"I'm" suena como una sola sílaba.`),
  SayEs("How old is your son? He's eight.", "¿Cuántos años tiene tu hijo? Tiene ocho.", `La edad, con "be".`),
  SayEs("It's cold today, and I'm hungry.", "Hoy hace frío, y tengo hambre.", `"It's cold": el tiempo. "I'm hungry": la persona.`),
];

// ---------------------------------------------------------------- Unit 2
const U2_CHECK: Exercise[] = [
  hear("I live near the beach.", "Escucha. ¿Qué dice?", ["Vivo cerca de la playa.", "Me voy cerca de la playa.", "Vivo lejos de la playa.", "Me voy de la playa."], `"Live", con «i» corta, es «vivir». "Leave", con «i» larga, es «irse».`),
  hear("This cup is full.", "Escucha. ¿Qué está llena?", ["La taza", "La gorra", "El carro", "La cama"], `"Cup" es «taza». "Cap" es «gorra».`),
  hear("I can't see the ship.", "Escucha. ¿Puede verlo?", ["No, no puede", "Sí, puede", "Sí, ve una oveja", "No se sabe"], `"Can't" suena fuerte y larga.`),
  dict("My name is Steve.", [], `"Steve" empieza con s + consonante, sin «e» delante.`),
  mc("¿Cuál tiene la «i» larga?", ["seat", "sit", "ship", "fill"], `"Seat" suena como "sheep".`),
  mc("¿En cuál suena la -s final como /ɪz/?", ["watches", "books", "dogs", "cars"], `Después de "ch", "sh", "s" o "x" se añade una sílaba.`),
  mc("¿Qué letra es muda en «knife»?", ["k", "n", "f", "i"], `"Knife" se dice «naif».`),
  mc("¿Dónde va la fuerza en «banana»?", ["ba-NA-na", "BA-na-na", "ba-na-NA", "En todas igual"], `La sílaba fuerte es la segunda.`),
  mc("¿Cómo se dice la letra «E» en inglés?", ["«i»", "«e»", "«ei»", "«ai»"], `"E" se dice «i». "A" se dice «ei». "I" se dice «ai».`),
  mc("En un correo, «@» se dice...", ["at", "dot", "dash", "underscore"], `"At" es la arroba. "Dot" es el punto.`),
  mc("¿Cuál empieza con el sonido de «she»?", ["shoes", "choose", "chair", "juice"], `"Sh" es un sonido suave y largo, como para pedir silencio.`),
  pairs("Une cada palabra con su significado.", [["think", "pensar"], ["very", "muy"], ["young", "joven"], ["thing", "cosa"]], `"Think" y "thing" llevan la "th" de «zapato» en España.`),
  woEs(["How", "do", "you", "spell", "your", "last", "name?"], "¿Cómo se escribe tu apellido?", `"How do you spell...?" pide deletrear.`),
  trEs("No sé cocinar.", "I can't cook.", ["I cannot cook."], `«Saber» hacer algo es "can".`),
  fbEs("I ___ in a bank last year.", "worked", [], `El final "-ed" marca el pasado.`, "[Trabajé] en un banco el año pasado."),
  SayEs("Thanks for everything, Victor.", "Gracias por todo, Víctor.", `"Th" con la lengua entre los dientes, y "v" con el labio.`),
  SayEs("My school is on this street.", "Mi escuela está en esta calle.", `"School" y "street" empiezan con s, sin «e» delante.`),
  SayEs("Where do you work?", "¿Dónde trabajas?", `Pregunta con "where": la voz baja al final.`),
];

// ---------------------------------------------------------------- Unit 3
const U3_CHECK: Exercise[] = [
  hear("My father doesn't drive to work.", "Escucha. ¿Va en carro al trabajo?", ["No", "Sí", "A veces", "Solo los lunes"], `"Doesn't drive" = no maneja.`),
  hear("Does your sister play tennis? Yes, she does.", "Escucha. ¿Juega tenis?", ["Sí", "No", "Nunca", "No se sabe"], `"Yes, she does" = «sí».`),
  hear("We usually have dinner at eight.", "Escucha. ¿Con qué frecuencia?", ["Normalmente", "Siempre", "Nunca", "A veces"], `"Usually" = normalmente.`),
  dict("She watches TV every night.", [], `"Watch" + "-es" con "she".`),
  mc("She ___ in a hospital.", ["works", "work", "working", "is work"], `Con "she", el verbo lleva "-s".`),
  mc("My brother ___ coffee.", ["doesn't drink", "don't drink", "doesn't drinks", "not drink"], `"Doesn't" + verbo sin "-s".`),
  mc("___ your parents live here?", ["Do", "Does", "Are", "Is"], `"Your parents" = "they": "do".`),
  mc(`"Do you like pizza?" Respuesta corta:`, ["Yes, I do.", "Yes, I like.", "Yes, I am.", "Yes, I does."], `Se repite "do", no el verbo.`),
  mc("¿Cuál es correcta?", ["He is always late.", "He always is late.", "He is late always.", "Always he is late."], `El adverbio va después de "be".`),
  mc("«Ella nunca come carne».", ["She never eats meat.", "She doesn't never eat meat.", "She never eat meat.", "She eats never meat."], `"Never" ya niega: una sola negación.`),
  mc("Con «he», «study» se escribe...", ["studies", "studys", "studyes", "study"], `Consonante + "y": "-ies".`),
  pairs("Une cada palabra con su significado.", [["always", "siempre"], ["often", "a menudo"], ["sometimes", "a veces"], ["never", "nunca"]], `De más a menos frecuente.`),
  woEs(["Where", "does", "your", "mother", "work?"], "¿Dónde trabaja tu mamá?", `Palabra de pregunta + "does" + sujeto + verbo.`),
  trEs("Mi amigo no habla inglés.", "My friend doesn't speak English.", ["My friend does not speak English."], `"Doesn't" + "speak", sin "-s".`),
  fbEs("We ___ to the gym twice a week.", "go", [], `Con "we", el verbo no cambia.`, "[Vamos] al gimnasio dos veces por semana."),
  SayEs("I get up at seven and I have breakfast.", "Me levanto a las siete y desayuno.", `Dos verbos de rutina en presente simple.`),
  SayEs("She doesn't work on Saturdays.", "Ella no trabaja los sábados.", `"Doesn't" suena «dásent».`),
  SayEs("What do you do after work?", "¿Qué haces después del trabajo?", `El primer "do" casi no suena.`),
];


// ---------------------------------------------------------------- Unit 4
const U4_CHECK: Exercise[] = [
  hear("Be quiet, please. The baby is sleeping.", "Escucha. ¿Qué hace el bebé?", ["Está durmiendo", "Está comiendo", "Está llorando", "Está jugando"], `"Is sleeping" = está durmiendo.`),
  hear("I usually walk to work, but today I'm taking the bus.", "Escucha. ¿Cómo va hoy al trabajo?", ["En autobús", "A pie", "En carro", "En bicicleta"], `"Usually" es el hábito. "Today I'm taking" es hoy.`),
  hear("Are the kids doing their homework? No, they aren't.", "Escucha. ¿Están haciendo la tarea?", ["No", "Sí", "Solo uno", "No se sabe"], `"No, they aren't" = «no».`),
  dict("What are they watching?", [], `Palabra de pregunta + "are" + sujeto + "-ing".`),
  mc("Look! It ___.", ["is raining", "rains", "raining", "is rain"], `Ahora mismo: "be" + "-ing".`),
  mc("¿Cómo se escribe?", ["swimming", "swiming", "swimeing", "swimmeing"], `Consonante, vocal, consonante: se dobla la última.`),
  mc("¿Cómo se escribe?", ["dancing", "danceing", "dancceing", "dancng"], `La "-e" final se quita.`),
  mc("¿Cuál es correcta?", ["I want a coffee.", "I'm wanting a coffee.", "I wanting a coffee.", "I am want a coffee."], `"Want" no va en continuo.`),
  mc("My mother ___ dinner every evening.", ["makes", "is making", "making", "make"], `"Every evening" es un hábito: presente simple.`),
  mc("«¿A qué te dedicas?»", ["What do you do?", "What are you doing?", "What you do?", "What do you doing?"], `"What are you doing?" pregunta por ahora mismo.`),
  mc("«Ella lleva una falda verde».", ["She's wearing a green skirt.", "She's carrying a green skirt.", "She wears a skirt green.", "She's taking a green skirt."], `La ropa puesta va con "wear".`),
  pairs("Une cada palabra con su significado.", [["right now", "ahora mismo"], ["pants", "pantalones"], ["glasses", "lentes"], ["coat", "abrigo"]], `"Pants" y "glasses" siempre van en plural.`),
  woEs(["My", "brother", "isn't", "working", "this", "week."], "Mi hermano no está trabajando esta semana.", `"Isn't" + "-ing".`),
  trEs("Estamos cenando.", "We're having dinner.", ["We are having dinner.", "We're eating dinner.", "We are eating dinner."], `"Have dinner" es una acción: sí va en continuo.`),
  fbEs("Where are my jeans? They ___ on the bed.", "are", ["'re"], `"Jeans" es plural.`, "¿Dónde están mis jeans? [Están] en la cama."),
  SayEs("I'm cooking. Can you call me later?", "Estoy cocinando. ¿Me llamas más tarde?", `"Cooking": la «ng» final no suena «g».`),
  SayEs("What is she doing? She's talking to her boss.", "¿Qué está haciendo? Está hablando con su jefe.", `Pregunta y respuesta en continuo.`),
  SayEs("He's wearing a black jacket.", "Él lleva una chaqueta negra.", `"Wearing" suena «uérin».`),
];

// ---------------------------------------------------------------- Unit 5
const U5_CHECK: Exercise[] = [
  hear("It's quarter to nine.", "Escucha. ¿Qué hora es?", ["8:45", "9:15", "9:45", "8:15"], `"Quarter to nine" = las nueve menos cuarto.`),
  hear("My phone number is three one four, seven oh nine two.", "Escucha. ¿Cuál es el número?", ["314-7092", "314-7902", "341-7092", "314-7029"], `El cero se dice "oh".`),
  hear("The pharmacy is between the bank and the school.", "Escucha. ¿Dónde está la farmacia?", ["Entre el banco y la escuela", "Al lado del banco", "Detrás de la escuela", "Frente al banco"], `"Between" = entre.`),
  dict("Her brother is fifteen.", [], `"Fifteen" = 15. "Fifty" = 50.`),
  mc("Marta vive con ___ esposo.", ["her husband", "his husband", "its husband", "your husband"], `El dueño es Marta: "her".`),
  mc("«El carro de mi papá».", ["my dad's car", "the car of my dad", "my dad car", "my dads' car"], `Con personas se usa "'s".`),
  mc("The dog is in ___ bed.", ["its", "it's", "it", "its'"], `"Its" es el posesivo. "It's" es "it is".`),
  mc("«Este libro es mío».", ["This book is mine.", "This book is my.", "This book is me.", "This is mine book."], `Sin sustantivo detrás: "mine".`),
  mc("My sister is ___ work.", ["at", "in", "on", "to"], `"At work", "at home", "at school".`),
  mc("The picture is ___ the wall.", ["on", "in", "at", "under"], `Una superficie: "on".`),
  mc("¿Cómo se dice 40?", ["forty", "fourty", "fourteen", "four ten"], `"Forty" se escribe sin "u".`),
  pairs("Une la hora con cómo se dice.", [["3:30", "half past three"], ["3:15", "quarter past three"], ["3:00", "three o'clock"], ["2:50", "ten to three"]], `"Past" es «y». "To" es «menos».`),
  woEs(["Whose", "keys", "are", "on", "the", "table?"], "¿De quién son las llaves que están en la mesa?", `"Whose" + sustantivo.`),
  trEs("Sus hijos están en la escuela. (de ellos)", "Their children are at school.", ["Their kids are at school.", "Their children are in school.", "Their kids are in school."], `De ellos: "their".`),
  fbEs("The movie starts ___ eight fifteen.", "at", [], `La hora va con "at".`, "La película empieza [a las] ocho y cuarto."),
  SayEs("Excuse me, what time is it?", "Disculpe, ¿qué hora es?", `Pregunta con "what": la voz baja al final.`),
  SayEs("The bank is next to the supermarket.", "El banco está al lado del supermercado.", `"Next to" se une: «nexto».`),
  SayEs("This is my friend's house.", "Esta es la casa de mi amigo.", `La "'s" de "friend's" suena /z/.`),
];

// ---------------------------------------------------------------- Unit 6
const U6_CHECK: Exercise[] = [
  hear("The wedding is on March second.", "Escucha. ¿Cuándo es la boda?", ["El 2 de marzo", "El 2 de mayo", "El 12 de marzo", "El 20 de marzo"], `"March second" = 2 de marzo.`),
  hear("My aunt is tall, and she has short dark hair.", "Escucha. ¿Cómo es su tía?", ["Alta, de pelo corto y oscuro", "Baja, de pelo largo", "Alta, de pelo rubio", "Baja, de pelo oscuro"], `"Tall" = alta. "Short dark hair" = pelo corto y oscuro.`),
  hear("How often do you call your grandmother?", "Escucha. ¿Qué pregunta?", ["Con qué frecuencia", "Cuántos años tienen", "Dónde viven", "Cuántos abuelos tiene"], `"How often" = con qué frecuencia.`),
  dict("Where does your cousin live?", [], `Palabra + "does" + sujeto + verbo.`),
  mc("«¿Cómo te llamas?»", ["What's your name?", "How is your name?", "How do you call?", "Which is your name?"], `El nombre se pregunta con "what".`),
  mc("The class is ___ Friday.", ["on", "in", "at", "to"], `Los días van con "on".`),
  mc("We go to the beach ___ August.", ["in", "on", "at", "to"], `Los meses van con "in".`),
  mc("«Mis padres».", ["my parents", "my fathers", "my relatives", "my parent"], `"Parents" = el padre y la madre. "Relatives" = los parientes.`),
  mc("«¿Cuántos años tiene tu abuela?»", ["How old is your grandmother?", "How many years has your grandmother?", "How old has your grandmother?", "How years is your grandmother?"], `La edad va con "be".`),
  mc("___ bus goes downtown, the 5 or the 8?", ["Which", "What", "Who", "How"], `Entre pocas opciones: "which".`),
  mc("«¿Cómo es tu jefe?» (su carácter)", ["What's your boss like?", "How is your boss?", "What does your boss like?", "How does your boss like?"], `"What's ... like?" pide una descripción.`),
  pairs("Une cada palabra con su significado.", [["nephew", "sobrino"], ["niece", "sobrina"], ["wife", "esposa"], ["shy", "tímido"]], `La familia y el carácter.`),
  woEs(["Who", "do", "you", "live", "with?"], "¿Con quién vives?", `La preposición va al final.`),
  trEs("¿Cuánto cuesta esta chaqueta?", "How much is this jacket?", ["How much does this jacket cost?"], `El precio: "how much".`),
  fbEs("___ many aunts and uncles do you have?", "How", [], `"How many" + plural.`, "¿[Cuántos] tíos tienes?"),
  SayEs("My sister's birthday is in October.", "El cumpleaños de mi hermana es en octubre.", `"October": la fuerza va en "to".`),
  SayEs("What does your father do?", "¿A qué se dedica tu papá?", `"Does" casi no suena.`),
  SayEs("He's a very funny guy.", "Es un tipo muy gracioso.", `El adjetivo va delante.`),
];

// ---------------------------------------------------------------- Unit 7
const U7_CHECK: Exercise[] = [
  hear("There aren't any eggs in the fridge.", "Escucha. ¿Hay huevos?", ["No, no hay", "Sí, hay muchos", "Sí, hay dos", "No se sabe"], `"There aren't any" = no hay.`),
  hear("My brother can play the piano, but he can't sing.", "Escucha. ¿Qué no sabe hacer?", ["Cantar", "Tocar el piano", "Bailar", "Nada"], `"Can't sing" = no sabe cantar.`),
  hear("I'd like a chicken sandwich and a coffee, please.", "Escucha. ¿Dónde está?", ["En un café", "En el banco", "En la escuela", "En el aeropuerto"], `"I'd like" se usa para pedir.`),
  dict("She doesn't like fish.", [], `"Doesn't" + "like", sin "-s".`),
  mc("«A mi hermano le gustan los carros».", ["My brother likes cars.", "My brother like cars.", "Cars like my brother.", "To my brother likes cars."], `El que siente es el sujeto: "my brother likes".`),
  mc("«Hay dos baños».", ["There are two bathrooms.", "There is two bathrooms.", "Have two bathrooms.", "It has two bathrooms there."], `Plural: "there are".`),
  mc("She can ___ very well.", ["dance", "dances", "to dance", "dancing"], `Después de "can", el verbo va sin "to" y sin "-s".`),
  mc("I need ___ information.", ["some", "an", "a", "many"], `"Information" es incontable: no lleva "a" ni plural.`),
  mc("How ___ sugar do you want?", ["much", "many", "a lot", "any"], `Incontable: "how much".`),
  mc("Are there ___ tomatoes?", ["any", "some", "a", "much"], `En preguntas y negativas: "any".`),
  mc("En un café, para pedir con cortesía:", ["I'd like a tea, please.", "I like a tea, please.", "I want that you give me a tea.", "Give me a tea."], `"I'd like" = quisiera.`),
  pairs("Une cada frase con su significado.", [["I love it.", "Me encanta."], ["I hate it.", "Lo odio."], ["I'd like it.", "Lo quisiera."], ["I have it.", "Lo tengo."]], `"Like" es un gusto. "I'd like" es un pedido.`),
  woEs(["Is", "there", "a", "supermarket", "near", "here?"], "¿Hay un supermercado cerca de aquí?", `En la pregunta, "is" va primero.`),
  trEs("No tenemos arroz.", "We don't have any rice.", ["We don't have rice.", "We do not have any rice.", "We haven't got any rice."], `"Don't have" + "any".`),
  fbEs("How ___ apples do we need?", "many", [], `Contable en plural: "how many".`, "¿[Cuántas] manzanas necesitamos?"),
  SayEs("Can you speak French? No, I can't.", "¿Sabes hablar francés? No.", `"Can" es débil en la pregunta y "can't" es fuerte.`),
  SayEs("There's a good restaurant on this street.", "Hay un buen restaurante en esta calle.", `"There's" es una sola sílaba.`),
  SayEs("Could I have some water, please?", "¿Me trae agua, por favor?", `"Could I" se une: «cudái».`),
];

// ---------------------------------------------------------------- Unit 8
const U8_CHECK: Exercise[] = [
  hear("Go straight and turn right at the church.", "Escucha. ¿Dónde hay que girar?", ["A la derecha, en la iglesia", "A la izquierda, en la iglesia", "A la derecha, en el parque", "No hay que girar"], `"Turn right" = gira a la derecha.`),
  hear("I can't find my keys. Can you see them?", "Escucha. ¿Qué busca?", ["Las llaves", "El teléfono", "La bolsa", "A su hermano"], `"Keys" es plural: "them".`),
  hear("It's cloudy and cold, so take a coat.", "Escucha. ¿Qué debes llevar?", ["Un abrigo", "Un paraguas", "Lentes de sol", "Nada"], `"So" da la consecuencia.`),
  dict("Those shoes are too small.", [], `Plural y lejos: "those".`),
  mc("(lejos) «¿Quién es esa mujer?»", ["Who is that woman?", "Who is this woman?", "Who is those woman?", "Who are that woman?"], `Singular y lejos: "that".`),
  mc("«Estos zapatos son nuevos».", ["These shoes are new.", "This shoes are new.", "Those shoes is new.", "These shoes is new."], `Plural y cerca: "these".`),
  mc("I know Marta. I work with ___.", ["her", "she", "hers", "him"], `Después de una preposición: "her".`),
  mc("«No lo toques».", ["Don't touch it.", "Not touch it.", "Don't it touch.", "No touch it."], `El imperativo negativo: "don't" + verbo. El pronombre va detrás.`),
  mc("I'm staying home ___ I'm sick.", ["because", "so", "but", "or"], `"Because" da la causa.`),
  mc("«Estoy aburrido».", ["I'm bored.", "I'm boring.", "I have bored.", "I bore."], `"-ed" es cómo te sientes. "-ing" es cómo es la cosa.`),
  mc("«Me duele la cabeza».", ["I have a headache.", "I have the head hurt.", "It hurts me the head.", "My head is hurt me."], `"Head" + "-ache".`),
  pairs("Une cada palabra con su significado.", [["library", "biblioteca"], ["bookstore", "librería"], ["bedroom", "dormitorio"], ["embarrassed", "avergonzado"]], `"Library" no es «librería».`),
  woEs(["Let's", "not", "take", "the", "bus", "today."], "No tomemos el autobús hoy.", `"Let's not" + verbo.`),
  trEs("Hablo español y también hablo un poco de inglés.", "I speak Spanish and I also speak a little English.", ["I speak Spanish and I speak a little English too.", "I speak Spanish and I also speak some English."], `"Also" va delante del verbo. "Too" va al final.`),
  fbEs("The hospital is ___ the left.", "on", [], `"On the left", "on the right".`, "El hospital está [a] la izquierda."),
  SayEs("Excuse me, is there a pharmacy near here?", "Disculpe, ¿hay una farmacia cerca de aquí?", `"Excuse me" primero.`),
  SayEs("This is my sister. Do you know her?", "Esta es mi hermana. ¿La conoces?", `"Know her" se une.`),
  SayEs("What's the weather like in your city?", "¿Qué tiempo hace en tu ciudad?", `"Weather" lleva la "th" con voz.`),
];

// ---------------------------------------------------------------- Unit 9
const U9_CHECK: Exercise[] = [
  hear("My daughter is twelve, and she loves animals.", "Escucha. ¿Cuántos años tiene?", ["12", "20", "2", "10"], `"Twelve" = 12. "Twenty" = 20.`),
  hear("He usually drives, but this week he's taking the train.", "Escucha. ¿Cómo va esta semana?", ["En tren", "En carro", "En autobús", "A pie"], `"This week" + continuo: algo temporal.`),
  hear("There's some juice in the fridge, but there isn't any milk.", "Escucha. ¿Qué no hay?", ["Leche", "Jugo", "Agua", "Nada"], `"There isn't any milk" = no hay leche.`),
  dict("Is it far from here?", [], `El sujeto "it" no se quita.`),
  mc("«Es tarde».", ["It's late.", "Is late.", "It late.", "Has late."], `El sujeto siempre va: "it".`),
  mc("«Tenemos calor».", ["We're hot.", "We have hot.", "We have heat.", "We're heat."], `«Tener» calor es "be hot".`),
  mc("Diego quiere a ___ hija.", ["his daughter", "her daughter", "its daughter", "their daughter"], `El dueño es Diego: "his".`),
  mc("The meeting is ___ Tuesday ___ ten.", ["on / at", "in / at", "at / on", "on / in"], `Día con "on". Hora con "at".`),
  mc("¿Cuál es correcta?", ["She plays tennis every Saturday.", "She is playing tennis every Saturday.", "She play tennis every Saturday.", "She playing tennis every Saturday."], `"Every Saturday" es un hábito.`),
  mc("«¿De dónde es tu profesora?»", ["Where is your teacher from?", "From where is your teacher?", "Where your teacher is from?", "Where does your teacher from?"], `"From" va al final.`),
  mc("¿Cuál es correcta?", ["I like it a lot.", "I like a lot it.", "I like too much it.", "I a lot like it."], `El objeto va pegado al verbo.`),
  pairs("Une el español con el inglés.", [["Tengo sueño.", "I'm sleepy."], ["Tengo un carro.", "I have a car."], ["Hay un carro.", "There's a car."], ["Tengo razón.", "I'm right."]], `Tres verbos para «tener» y «haber».`),
  woEs(["My", "sister", "doesn't", "live", "with", "our", "parents."], "Mi hermana no vive con nuestros padres.", `"Doesn't" + verbo sin "-s".`),
  trEs("A mi mamá le gusta el té, pero a mí no me gusta.", "My mom likes tea, but I don't like it.", ["My mother likes tea, but I don't like it.", "My mom likes tea, but I don't.", "My mother likes tea, but I don't.", "My mum likes tea, but I don't like it.", "My mum likes tea, but I don't."], `"Likes" con "-s", y "it" no se quita.`),
  fbEs("Listen! Someone ___ singing.", "is", ["'s"], `Ahora mismo: "is" + "-ing".`, "¡Escucha! Alguien [está] cantando."),
  SayEs("I'm from Peru, but I live in Texas.", "Soy de Perú, pero vivo en Texas.", `"But" es débil.`),
  SayEs("My brother and his wife have two kids.", "Mi hermano y su esposa tienen dos hijos.", `"His wife": el dueño es él.`),
  SayEs("What time does the store open?", "¿A qué hora abre la tienda?", `"Does" casi no suena.`),
];

// ---------------------------------------------------------------- Unit 10
const U10_CHECK: Exercise[] = [
  hear("Good afternoon. I have a reservation for two nights.", "Escucha. ¿Dónde está?", ["En un hotel", "En un café", "En una tienda", "En el tren"], `"A reservation for two nights" = una reserva de dos noches.`),
  hear("That's twelve pounds fifty, please.", "Escucha. ¿Cuánto es?", ["12.50", "20.50", "12.15", "20.15"], `"Twelve fifty" = 12.50.`),
  hear("She's not here right now. Can I take a message?", "Escucha. ¿Qué ofrece?", ["Tomar un recado", "Llamar más tarde", "Esperar un momento", "Dar su número"], `"Take a message" = tomar un recado.`),
  dict("A table for four, please.", [], `Para pedir mesa.`),
  mc("Al conocer a alguien dices:", ["Nice to meet you.", "Nice to know you.", "Much pleasure.", "Enchanted."], `"Nice to meet you" = mucho gusto.`),
  mc("En el café: «For here or to go?» pregunta...", ["si es para tomar aquí o para llevar", "si vas o vienes", "dónde está la salida", "si quieres ir"], `"To go" = para llevar.`),
  mc("¿Cuál tiene el orden correcto?", ["I study English at home in the evening.", "I study in the evening English at home.", "I at home study English in the evening.", "In the evening at home I English study."], `Verbo + objeto, luego el lugar y al final el tiempo.`),
  mc("Al teléfono: «Soy Laura».", ["This is Laura.", "I'm being Laura.", "Here Laura.", "I am the Laura."], `Al teléfono: "This is..." o "It's...".`),
  mc("En una tienda, cerca de ti: «¿Cuánto cuestan estos?»", ["How much are these?", "How much is these?", "How many are these?", "How much are this?"], `Plural y cerca: "these", con "are".`),
  mc("«Trabajo para una empresa pequeña».", ["I work for a small company.", "I work for a company small.", "I work to a small company.", "I'm work for a small company."], `"Work for" + empresa.`),
  mc("I'm staying home ___ it's raining.", ["because", "so", "but", "and"], `La lluvia es la causa.`),
  pairs("Une cada frase con el lugar.", [["Can I see the menu?", "restaurante"], ["A ticket to Oxford, please.", "estación"], ["I have a reservation.", "hotel"], ["Can I try this on?", "tienda de ropa"]], `Frases para un día de viaje.`),
  woEs(["She", "always", "has", "lunch", "at", "work."], "Ella siempre almuerza en el trabajo.", `"Always" va delante del verbo.`),
  trEs("Vivo en un apartamento pequeño con mi hermano.", "I live in a small apartment with my brother.", ["I live in a small flat with my brother.", "I live in a little apartment with my brother."], `El adjetivo va delante.`),
  fbEs("Can you tell ___ to call me? (a él)", "him", [], `Objeto, para un hombre: "him".`, "¿Puedes decir[le] que me llame?"),
  SayEs("Hi, my name is Elena, and I'm a nurse.", "Hola, me llamo Elena y soy enfermera.", `El trabajo lleva "a".`),
  SayEs("I'd like a room for three nights, please.", "Quisiera una habitación para tres noches, por favor.", `"Three" con la lengua entre los dientes.`),
  SayEs("I don't understand. Can you repeat that, please?", "No entiendo. ¿Puede repetir, por favor?", `Una frase para salir de apuros.`),
];

export const A1_FIXES: Record<string, Op> = {
  // Unit 1
  "greetings-subject-pronouns-1": fix(
    table("Saludar y despedirse", tbl("Saludos y despedidas", ["Cuándo", "Inglés", "Español"], [["a cualquier hora", "Hello. / Hi.", "Hola."], ["por la mañana", "Good morning.", "Buenos días."], ["por la tarde", "Good afternoon.", "Buenas tardes."], ["al llegar, de noche", "Good evening.", "Buenas noches."], ["al irse a dormir", "Good night.", "Buenas noches."]])),
    table("Los pronombres personales", tbl("Los pronombres personales", ["Inglés", "Español"], [["I", "yo"], ["you", "tú, usted, ustedes"], ["he", "él"], ["she", "ella"], ["it", "una cosa o un animal"], ["we", "nosotros, nosotras"], ["they", "ellos, ellas"]])),
  ),
  "verb-to-be-am-is-are": table("Un solo verbo", tbl("To be en presente", ["Sujeto", "Forma completa", "Contracción"], [["I", "am", "I'm"], ["you", "are", "you're"], ["he, she, it", "is", "he's, she's, it's"], ["we", "are", "we're"], ["they", "are", "they're"]])),
  "to-be-negatives-questions": table("La negación", tbl("Afirmativa, negativa y pregunta", ["Afirmativa", "Negativa", "Pregunta"], [["I'm tired.", "I'm not tired.", "Am I tired?"], ["You're tired.", "You aren't tired.", "Are you tired?"], ["She's tired.", "She isn't tired.", "Is she tired?"], ["They're tired.", "They aren't tired.", "Are they tired?"]])),
  "articles-and-plurals": fix(
    table(`"A" y "an"`, tbl("A o an", ["Empieza con sonido de", "Artículo", "Ejemplo"], [["consonante", "a", "a book, a university"], ["vocal", "an", "an apple, an hour"]], "Cuenta el sonido, no la letra.")),
    table("Plurales:", tbl("Cómo se forma el plural", ["Termina en", "Plural", "Ejemplo"], [["casi todos", "-s", "book → books"], ["-s, -sh, -ch, -x, -z", "-es", "box → boxes"], ["consonante + y", "-ies", "city → cities"], ["irregulares", "cambia la palabra", "man → men, child → children"]])),
  ),
  "adjectives-before-noun-no-plural": table("El adjetivo va delante", tbl("El adjetivo en inglés", ["Español", "Inglés", "No se dice"], [["un carro rojo", "a red car", "*a car red"], ["dos carros rojos", "two red cars", "*two reds cars"], ["una mujer alta", "a tall woman", "*a woman tall"]])),
  "a1-to-be-short-answers": table("No basta con", tbl("Respuestas cortas", ["Pregunta", "Sí", "No"], [["Are you...?", "Yes, I am.", "No, I'm not."], ["Is he...?", "Yes, he is.", "No, he isn't."], ["Is it...?", "Yes, it is.", "No, it isn't."], ["Are they...?", "Yes, they are.", "No, they aren't."]], "En la respuesta con «yes» no se contrae.")),
  "a1-to-be-age-hungry-cold": table("Hambre, sed", tbl("En español «tener», en inglés be", ["Español", "Inglés"], [["tengo 20 años", "I'm 20."], ["tengo hambre", "I'm hungry."], ["tengo sed", "I'm thirsty."], ["tengo sueño", "I'm sleepy."], ["tengo frío", "I'm cold."], ["tengo razón", "I'm right."], ["tengo miedo", "I'm afraid."]])),
  "a1-subject-it-always": table("Por qué el inglés", tbl("El sujeto siempre va", ["Hablas de", "Sujeto", "Ejemplo"], [["el tiempo, la hora", "it", "It's sunny. It's late."], ["una cosa", "it", "It's a present."], ["un hombre, una mujer", "he, she", "He's my brother."], ["varias personas o cosas", "they", "They're new."]])),
  "a1-word-web-countries-nationalities": table("País, nacionalidad", tbl("País y nacionalidad", ["País", "Nacionalidad"], [["Spain", "Spanish"], ["Mexico", "Mexican"], ["Colombia", "Colombian"], ["the United States", "American"], ["the UK", "British"], ["France", "French"]], "Siempre con mayúscula.")),
  "en-a1-u1-review": enCheckEs(U1_CHECK, tbl("La unidad 1 de un vistazo", ["Para", "Di"], [["saludar", "Good morning. / Hi."], ["presentarte", "I'm Ana. I'm from Peru."], ["negar", "She isn't at home."], ["preguntar", "Are you tired?"], ["responder", "Yes, I am. / No, I'm not."], ["la edad y el hambre", "I'm 20. I'm hungry."]])),
  // Unit 2
  "short-and-long-vowels": table("Cinco letras", tbl("Pares de vocales", ["Corta", "Larga"], [["ship (barco)", "sheep (oveja)"], ["live (vivir)", "leave (irse)"], ["full (lleno)", "fool (tonto)"], ["sit (sentarse)", "seat (asiento)"]], "La vocal larga dura más y es más tensa.")),
  "th-h-and-v-sounds": table(`La "th" de "think"`, tbl("Cuatro sonidos", ["Sonido", "Cómo se hace", "Palabras"], [["th de think", "lengua entre los dientes, sin voz", "think, three, thanks"], ["th de this", "igual, con voz", "this, that, mother"], ["h", "aire suave, no la «j»", "hello, house, happy"], ["v", "dientes sobre el labio de abajo", "very, van, vote"]])),
  "initial-s-and-s-endings": table(`La "-s" final`, tbl("Cómo suena la -s final", ["Después de", "Suena", "Ejemplos"], [["p, t, k, f", "/s/", "cats, books, cups"], ["vocal y otras consonantes", "/z/", "dogs, cars, days"], ["s, sh, ch, x", "/ɪz/", "buses, boxes, watches"]])),
  "word-stress-and-schwa": table("Cada palabra tiene", tbl("La sílaba fuerte", ["Palabra", "Se dice"], [["hotel", "ho-TEL"], ["banana", "ba-NA-na"], ["chocolate", "CHOC-lit"], ["vegetable", "VEJ-ta-ble"], ["doctor", "DOC-tor"]])),
  "a1-alphabet-spelling": fix(
    table("Las vocales tienen", tbl("El nombre de las vocales", ["Letra", "Se dice"], [["A", "«ei»"], ["E", "«i»"], ["I", "«ai»"], ["O", "«ou»"], ["U", "«iu»"]])),
    table("Correos y", tbl("Signos de un correo", ["Signo", "Inglés"], [["@", "at"], [".", "dot"], ["_", "underscore"], ["-", "dash"]])),
  ),
  "a1-sounds-j-y-sh-ch": table(`"sh" frente a "ch"`, tbl("Sh y ch", ["sh", "ch"], [["share (compartir)", "chair (silla)"], ["shoes (zapatos)", "choose (elegir)"], ["wash (lavar)", "watch (reloj)"], ["cash (efectivo)", "catch (atrapar)"]])),
  "a1-final-consonants": table("El final es gramática", tbl("El final cambia el tiempo", ["Presente", "Pasado"], [["I work.", "I worked."], ["I play.", "I played."], ["I live here.", "I lived here."]])),
  "a1-contractions-weak-forms": table("Contracciones:", tbl("Contracciones", ["Completa", "Contracción"], [["I am", "I'm"], ["it is", "it's"], ["we are", "we're"], ["do not", "don't"], ["cannot", "can't"], ["is not", "isn't"]])),
  "a1-sentence-stress-rhythm": table("La entonación", tbl("La voz al final de la pregunta", ["Pregunta", "La voz", "Ejemplo"], [["de sí o no", "sube", "Are you ready?"], ["con where, what, how", "baja", "Where are you from?"]])),
  "en-a1-u2-review": enCheckEs(U2_CHECK, tbl("La unidad 2 de un vistazo", ["Cuidado con", "Ejemplo"], [["vocal corta y larga", "ship, sheep"], ["th", "think, this"], ["v, no b", "very"], ["s inicial sin «e»", "school, Spain"], ["consonantes finales", "worked, six"], ["la sílaba fuerte", "ho-TEL"]])),
  // Unit 3
  "present-simple-third-person-s": table("He, she, it", tbl("El presente simple", ["Sujeto", "Verbo", "Ejemplo"], [["I, you, we, they", "work", "I work in an office."], ["he, she, it", "works", "She works in an office."]], "Solo «he», «she» e «it» llevan -s.")),
  "present-simple-negatives": table("En inglés no basta", tbl("La negativa", ["Sujeto", "Negativa", "Ejemplo"], [["I, you, we, they", "don't + verbo", "We don't live here."], ["he, she, it", "doesn't + verbo", "He doesn't live here."]], "Después de «doesn't», el verbo va sin -s.")),
  "present-simple-questions": fix(
    table("Do al principio", tbl("La pregunta", ["Auxiliar", "Sujeto", "Verbo"], [["Do", "you", "speak English?"], ["Do", "they", "work together?"], ["Does", "she", "speak French?"], ["Where does", "he", "live?"]])),
    table("Respuestas cortas", tbl("Respuestas cortas", ["Pregunta", "Sí", "No"], [["Do you...?", "Yes, I do.", "No, I don't."], ["Does she...?", "Yes, she does.", "No, she doesn't."]])),
  ),
  "adverbs-of-frequency": fix(
    table("De siempre a nunca", tbl("De siempre a nunca", ["Inglés", "Español"], [["always", "siempre"], ["usually", "normalmente"], ["often", "a menudo"], ["sometimes", "a veces"], ["never", "nunca"]])),
    table("Delante del verbo", tbl("Dónde va el adverbio", ["Con", "Posición", "Ejemplo"], [["un verbo normal", "delante", "She often works late."], ["be", "detrás", "He is always late."]])),
  ),
  "a1-core-verbs-everyday": table("Make y do", tbl("Make o do", ["Verbo", "Se usa para", "Ejemplos"], [["make", "crear o preparar algo", "make dinner, make a coffee"], ["do", "tareas y actividades", "do my homework, do the dishes"]])),
  "a1-daily-routine": table("First, then", tbl("Ordenar el día", ["Inglés", "Español"], [["first", "primero"], ["then", "luego"], ["after that", "después"], ["finally", "por último"]])),
  "a1-prepositions-of-time": table("At: la hora", tbl("At, on, in", ["Preposición", "Con", "Ejemplo"], [["at", "la hora", "at nine, at noon"], ["on", "días y fechas", "on Monday, on Sundays"], ["in", "meses, años, estaciones, partes del día", "in July, in summer, in the morning"], ["ninguna", "every, next, last, this", "every Monday, next week"]])),
  "a1-contrast-do-vs-be": table("Dos sistemas", tbl("Be o do", ["", "Con be", "Con otro verbo"], [["Afirmativa", "She is a nurse.", "She works here."], ["Negativa", "She isn't a nurse.", "She doesn't work here."], ["Pregunta", "Is she a nurse?", "Does she work here?"], ["Respuesta", "Yes, she is.", "Yes, she does."]])),
  "a1-word-web-jobs": table("I'm a nurse", tbl("El trabajo, con artículo", ["Español", "Inglés"], [["Soy estudiante.", "I'm a student."], ["Es arquitecta.", "She's an architect."], ["Son médicos.", "They're doctors."]], "En singular siempre va «a» o «an».")),
  "en-a1-u3-review": enCheckEs(U3_CHECK, tbl("La unidad 3 de un vistazo", ["Para", "Di"], [["hablar de ti", "I work in an office."], ["hablar de él o ella", "She works in an office."], ["negar", "He doesn't eat fish."], ["preguntar", "Do you live here? Where does she work?"], ["responder", "Yes, I do. / No, she doesn't."], ["la frecuencia", "I never drink coffee."]])),
  // Unit 4
  "present-continuous": fix(
    table("Am, is, are", tbl("El presente continuo", ["Sujeto", "Be", "Verbo + -ing"], [["I", "am", "working"], ["he, she, it", "is", "working"], ["you, we, they", "are", "working"]])),
    table("Cómo se escribe", tbl("Cómo se escribe el -ing", ["El verbo", "Qué pasa", "Ejemplo"], [["casi todos", "+ -ing", "work → working"], ["termina en -e", "se quita la -e", "make → making"], ["consonante, vocal, consonante", "se dobla la última", "run → running"]])),
  ),
  "present-simple-vs-continuous": table("Hábitos o ahora", tbl("Simple o continuo", ["", "Presente simple", "Presente continuo"], [["Para", "hábitos, lo de siempre", "ahora mismo, algo temporal"], ["Palabras", "always, usually, every day", "now, today, this week"], ["Ejemplo", "I work in a bank.", "I'm working at home today."]])),
  "a1-present-continuous-2": table("Preguntas y respuestas", tbl("Pregunta y respuesta corta", ["Pregunta", "Sí", "No"], [["Are you reading?", "Yes, I am.", "No, I'm not."], ["Is he working?", "Yes, he is.", "No, he isn't."], ["Are they sleeping?", "Yes, they are.", "No, they aren't."]])),
  "a1-verbs-not-continuous": table("Acciones y estados", tbl("Verbos que no van en continuo", ["Tipo", "Verbos", "Se dice"], [["gustos", "like, love, hate", "I love this pizza."], ["deseo y necesidad", "want, need", "I need a break."], ["la mente", "know, think, believe, understand", "I know the answer."], ["posesión", "have", "I have two sisters."]])),
  "a1-words-clothes": table("Wear, carry", tbl("Los tres «llevar»", ["Inglés", "Es llevar", "Ejemplo"], [["wear", "puesto", "She's wearing a red dress."], ["carry", "en las manos", "He's carrying a heavy bag."], ["take", "a otro lugar", "I'm taking an umbrella."]])),
  "en-a1-u4-review": enCheckEs(U4_CHECK, tbl("La unidad 4 de un vistazo", ["Para", "Di"], [["lo que pasa ahora", "I'm working."], ["negar", "She isn't listening."], ["preguntar", "What are you doing?"], ["un hábito", "I work in a bank."], ["un gusto o un deseo", "I want a coffee."], ["la ropa", "He's wearing a coat."]])),
  // Unit 5
  "possessive-adjectives-and-genitive": fix(
    table("Los adjetivos posesivos", tbl("Los posesivos", ["Persona", "Posesivo", "Ejemplo"], [["I", "my", "my book"], ["you", "your", "your house"], ["he", "his", "his car"], ["she", "her", "her car"], ["it", "its", "its box"], ["we", "our", "our family"], ["they", "their", "their dog"]])),
    table("El genitivo", tbl("De + persona", ["Español", "Inglés"], [["el libro de Ana", "Ana's book"], ["el carro de mi hermano", "my brother's car"], ["el nombre del profesor", "the teacher's name"]])),
  ),
  "prepositions-of-place": table("«En» se dice", tbl("In, on, at", ["Preposición", "Idea", "Ejemplo"], [["in", "dentro", "in the kitchen"], ["on", "sobre una superficie", "on the table"], ["at", "en un punto o lugar de actividad", "at home, at work"]])),
  "numbers-0-to-100": table("Las decenas", tbl("-teen o -ty", ["-teen (fuerza al final)", "-ty (fuerza al principio)"], [["thirteen, 13", "thirty, 30"], ["fourteen, 14", "forty, 40"], ["fifteen, 15", "fifty, 50"], ["eighteen, 18", "eighty, 80"]])),
  "telling-the-time": table("La forma tradicional", tbl("La hora", ["Hora", "Digital", "Tradicional"], [["3:00", "three o'clock", "three o'clock"], ["3:10", "three ten", "ten past three"], ["3:15", "three fifteen", "quarter past three"], ["3:30", "three thirty", "half past three"], ["3:45", "three forty-five", "quarter to four"]])),
  "a1-possessives-2": table(`"Their", "there"`, tbl("Suenan igual", ["Palabra", "Qué es", "Ejemplo"], [["their", "posesivo: de ellos", "Their house is big."], ["there", "lugar: ahí", "My keys are there."], ["they're", "they are", "They're my cousins."], ["its", "posesivo: de una cosa", "The dog wants its food."], ["it's", "it is", "It's a big city."]])),
  "a1-whose-possessive-pronouns": table("Mine, yours", tbl("Con sustantivo y sin sustantivo", ["Con sustantivo", "Sin sustantivo"], [["my bag", "mine"], ["your bag", "yours"], ["his bag", "his"], ["her bag", "hers"], ["our bag", "ours"], ["their bag", "theirs"]])),
  "a1-prepositions-of-place-2": table("Near, next to", tbl("Dónde está", ["Inglés", "Español"], [["near", "cerca de"], ["next to", "al lado de"], ["between", "entre"], ["behind", "detrás de"], ["opposite", "enfrente de"], ["under", "debajo de"]])),
  "en-a1-u5-review": enCheckEs(U5_CHECK, tbl("La unidad 5 de un vistazo", ["Para", "Di"], [["decir de quién es", "It's Ana's book. It's hers."], ["preguntar de quién es", "Whose phone is this?"], ["decir dónde está", "It's on the table, next to the lamp."], ["dar tu número", "five five five, two oh four eight"], ["decir la hora", "It's half past three."], ["decir a qué hora", "at seven in the morning"]])),
  // Unit 6
  "days-months-dates": table("Las fechas", tbl("Días, meses y fechas", ["Con", "Preposición", "Ejemplo"], [["un día", "on", "on Saturday"], ["una fecha", "on", "on May third"], ["un mes", "in", "in May"], ["una estación o un año", "in", "in summer, in 1998"]], "Los días y los meses van con mayúscula.")),
  "family-members": table("Padres, hijos", tbl("La familia", ["Él", "Ella", "Los dos"], [["father", "mother", "parents"], ["son", "daughter", "children"], ["brother", "sister", "brothers and sisters"], ["grandfather", "grandmother", "grandparents"], ["uncle", "aunt", "aunt and uncle"]])),
  "question-words": table("Las palabras para", tbl("Palabras para preguntar", ["Inglés", "Español"], [["what", "qué, cuál"], ["where", "dónde"], ["when", "cuándo"], ["who", "quién"], ["why", "por qué"], ["how", "cómo"], ["which", "cuál, entre pocas opciones"]])),
  "a1-describing-people": table(`"What's she like?"`, tbl("Dos preguntas para describir", ["Pregunta", "Pide", "Respuesta"], [["What's she like?", "el carácter", "She's very funny."], ["What does she look like?", "el aspecto", "She's tall, with dark hair."]])),
  "a1-question-words-2": table(`"How many"`, tbl("Preguntas con how", ["Pregunta", "Español", "Ejemplo"], [["how old", "cuántos años", "How old are your kids?"], ["how much", "cuánto cuesta, cuánto", "How much is this shirt?"], ["how many", "cuántos, cuántas", "How many cousins do you have?"], ["how often", "con qué frecuencia", "How often do you cook?"]])),
  "a1-question-word-order": table("La fórmula", tbl("El orden de la pregunta", ["Palabra", "Auxiliar", "Sujeto", "Verbo"], [["Where", "does", "your brother", "live?"], ["What", "do", "you", "do?"], ["Where", "is", "your brother", "now?"], ["", "Do", "you", "have a car?"]])),
  "a1-contrast-what-which-how": table("«¿Cómo te llamas?»", tbl("«Cómo» y «cuál» que son what", ["Español", "Inglés"], [["¿Cómo te llamas?", "What's your name?"], ["¿Cómo se llama esto?", "What's this called?"], ["¿Cuál es tu correo?", "What's your email address?"], ["¿Cuál es la capital?", "What's the capital?"]])),
  "en-a1-u6-review": enCheckEs(U6_CHECK, tbl("La unidad 6 de un vistazo", ["Para", "Di"], [["una fecha", "on May third, in May"], ["la familia", "my parents, my aunt and uncle"], ["describir", "She's tall and very friendly."], ["la edad", "How old is he?"], ["el precio", "How much is it?"], ["el trabajo", "What does your mother do?"]])),
  // Unit 7
  "like-love-hate-1": table("«Me gusta» al revés", tbl("«Me gusta» en inglés", ["Español", "Inglés"], [["Me gusta la pizza.", "I like pizza."], ["Le gustan los perros.", "She likes dogs."], ["Me encanta la música.", "I love music."], ["No me gusta el café.", "I don't like coffee."]], "El que siente es el sujeto, y la cosa va sin «the».")),
  "can-cant": table("Can: poder", tbl("Can y can't", ["", "Forma", "Ejemplo"], [["Afirmativa", "can + verbo", "She can swim."], ["Negativa", "can't + verbo", "She can't swim."], ["Pregunta", "Can + sujeto + verbo?", "Can she swim?"], ["Respuesta", "Yes, she can. / No, she can't.", ""]], "Igual para todas las personas, sin -s y sin «to».")),
  "have-there-is-there-are": table("Hay:", tbl("Hay", ["", "Singular", "Plural"], [["Afirmativa", "There is a bank.", "There are two parks."], ["Negativa", "There isn't a bank.", "There aren't any parks."], ["Pregunta", "Is there a bank?", "Are there any parks?"]])),
  "a1-have-questions-negatives": table("No tener", tbl("Have", ["", "I, you, we, they", "he, she, it"], [["Afirmativa", "I have a car.", "She has a car."], ["Negativa", "I don't have a car.", "She doesn't have a car."], ["Pregunta", "Do you have a car?", "Does she have a car?"]])),
  "a1-contrast-have-there-is": table("«Hay» nunca", tbl("Tener o haber", ["Español", "Inglés"], [["En mi pueblo hay un parque.", "There's a park in my town."], ["Mi pueblo tiene un parque.", "My town has a park."]], "«Hay» nunca es «have».")),
  "a1-countable-uncountable-some-any": table("Some y any", tbl("A, some, any", ["", "Contable", "Incontable"], [["Afirmativa", "an apple, some apples", "some bread"], ["Negativa", "any apples", "any bread"], ["Pregunta", "any apples?", "any bread?"]], "Para ofrecer o pedir: Would you like some water?")),
  "a1-how-much-how-many": table("How many + plural", tbl("Much o many", ["Con", "Pregunta", "Ejemplo"], [["contables en plural", "how many", "How many languages do you speak?"], ["incontables", "how much", "How much time do we have?"], ["el precio", "how much", "How much is this?"]])),
  "a1-would-like-cafe": table("I'd like, I want", tbl("Like o would like", ["Inglés", "Español", "Para"], [["I like tea.", "Me gusta el té.", "un gusto"], ["I'd like a tea.", "Quisiera un té.", "pedir"], ["Would you like a tea?", "¿Quiere un té?", "ofrecer"]])),
  "en-a1-u7-review": enCheckEs(U7_CHECK, tbl("La unidad 7 de un vistazo", ["Para", "Di"], [["un gusto", "I like dogs. She doesn't like fish."], ["lo que sabes hacer", "I can swim. I can't cook."], ["lo que tienes", "I have a car. He doesn't have a job."], ["lo que hay", "There's a bank. There are two parks."], ["la cantidad", "How much? How many?"], ["pedir", "I'd like a coffee, please."]])),
  // Unit 8
  "this-that-these-those": table("This y that", tbl("This, that, these, those", ["", "Cerca", "Lejos"], [["Singular", "this book", "that book"], ["Plural", "these books", "those books"]])),
  "object-pronouns-imperative": fix(
    table("Me, you, him", tbl("Sujeto y objeto", ["Sujeto", "Objeto"], [["I", "me"], ["you", "you"], ["he", "him"], ["she", "her"], ["it", "it"], ["we", "us"], ["they", "them"]])),
    table("El imperativo", tbl("El imperativo", ["Para", "Forma", "Ejemplo"], [["mandar o pedir", "verbo", "Open the door."], ["prohibir", "don't + verbo", "Don't run."], ["proponer", "let's + verbo", "Let's go."]])),
  ),
  "a1-object-pronouns-2": table("Detrás del verbo", tbl("El pronombre va detrás", ["Español", "Inglés"], [["Lo quiero.", "I want it."], ["Los necesitamos.", "We need them."], ["Lo quiero comprar.", "I want to buy it."], ["¿Me ayudas?", "Can you help me?"]])),
  "a1-core-words-linking": table("And, but, or", tbl("Palabras para unir ideas", ["Inglés", "Español", "Ejemplo"], [["and", "y", "She works and studies."], ["but", "pero", "I'm tired, but I'm happy."], ["or", "o", "Tea or coffee?"], ["because", "porque", "I'm tired because I work a lot."], ["so", "así que", "It's late, so I'm going home."]])),
  "a1-word-web-city-places": table("Library y bookstore", tbl("Library no es «librería»", ["Inglés", "Español"], [["library", "biblioteca"], ["bookstore", "librería"]])),
  "a1-directions": table("Dar direcciones", tbl("Dar direcciones", ["Inglés", "Español"], [["Go straight.", "Sigue derecho."], ["Turn left.", "Gira a la izquierda."], ["Turn right.", "Gira a la derecha."], ["It's on the left.", "Está a la izquierda."], ["It's across from the bank.", "Está frente al banco."]])),
  "a1-word-web-feelings": table("Bored o boring", tbl("-ed o -ing", ["-ed: cómo te sientes", "-ing: cómo es"], [["I'm bored.", "The movie is boring."], ["I'm tired.", "My job is tiring."], ["I'm interested.", "The book is interesting."]])),
  "a1-words-weather": table("It's cold", tbl("El tiempo", ["Español", "Inglés"], [["Hace calor.", "It's hot."], ["Hace frío.", "It's cold."], ["Hace sol.", "It's sunny."], ["Hace viento.", "It's windy."], ["Está nublado.", "It's cloudy."], ["Está lloviendo.", "It's raining."]])),
  "a1-words-body-health": table("¿Qué te duele?", tbl("Me duele", ["Español", "Inglés"], [["Me duele la espalda.", "My back hurts."], ["Me duelen los pies.", "My feet hurt."], ["Tengo dolor de cabeza.", "I have a headache."], ["Estoy resfriado.", "I have a cold."]], "El cuerpo va con «my», no con «the».")),
  "en-a1-u8-review": enCheckEs(U8_CHECK, tbl("La unidad 8 de un vistazo", ["Para", "Di"], [["señalar", "this one, those shoes"], ["no repetir el nombre", "I know her. I need them."], ["dar una instrucción", "Sit down. Don't run. Let's go."], ["dar la causa", "because it's late"], ["dar direcciones", "Turn left at the bank."], ["cómo te sientes", "I'm tired. I have a headache."]])),
  // Unit 9
  "a1-final-review-1": table("Las cinco trampas", tbl("Las trampas del español", ["Español", "No se dice", "Se dice"], [["Tengo 20 años.", "*I have 20 years.", "I'm 20."], ["Es tarde.", "*Is late.", "It's late."], ["Me gusta el té.", "*Me likes tea.", "I like tea."], ["Hay un banco.", "*Have a bank.", "There's a bank."], ["un carro rojo", "*a car red", "a red car"]])),
  "a1-final-review-2": table("Presentarte", tbl("Presentarte", ["Para decir", "Inglés"], [["tu nombre", "My name is Ana. / I'm Ana."], ["tu origen", "I'm from Peru."], ["tu edad", "I'm thirty."], ["tu trabajo", "I'm a nurse."], ["tu familia", "I have two brothers."]])),
  "a1-final-review-part-3": fix(
    table("Hábito o ahora", tbl("Hábito o ahora mismo", ["Hábito", "Ahora mismo"], [["I work in a bank.", "I'm working at home today."], ["She usually drives.", "She's taking the bus this week."]])),
    table("In, on, at", tbl("In, on, at", ["", "Tiempo", "Lugar"], [["in", "in May, in the morning", "in the kitchen"], ["on", "on Monday", "on the table"], ["at", "at nine", "at home, at work"]])),
  ),
  "en-a1-u9-review": enCheckEs(U9_CHECK, tbl("El nivel de un vistazo", ["Tema", "Ejemplo"], [["to be", "I'm tired. Is she at home?"], ["presente simple", "She works. He doesn't work."], ["presente continuo", "I'm working now."], ["posesivos", "his car, her car, Ana's car"], ["there is, there are", "There's a bank near here."], ["can", "I can swim. I can't cook."]])),
  // Unit 10
  "a1-challenge-your-introduction": table("Nombre, edad", tbl("Tu presentación en cuatro pasos", ["Paso", "Inglés"], [["quién eres", "My name is Ana. I'm thirty."], ["qué haces", "I'm an engineer."], ["dónde vives", "I live in Lima with my parents."], ["qué te gusta", "I like music, and I can play the guitar."]])),
  "a1-challenge-day-in-london-morning": table("El desayuno", tbl("Pedir con cortesía", ["Para", "Di"], [["pedir", "I'd like a coffee, please."], ["pedir", "Can I have some toast, please?"], ["preguntar el camino", "Excuse me, where is the museum?"], ["comprar un boleto", "A ticket to Oxford, please."]])),
  "a1-challenge-day-in-london-evening": table("La cena", tbl("En el restaurante", ["Momento", "Di"], [["al llegar", "A table for one, please."], ["para ver la carta", "Can I see the menu, please?"], ["para pagar", "Can I have the check, please?"]])),
  "a1-challenge-build-a-sentence": table("El esqueleto", tbl("El orden de la frase", ["Sujeto", "Verbo", "Objeto", "Lugar", "Tiempo"], [["I", "study", "English", "at home", "in the evening."], ["She", "has", "lunch", "at work", "every day."]])),
  "a1-challenge-translation-relay": table("Trampa 1", tbl("«Tener» que es be", ["Español", "Inglés"], [["Tienes razón.", "You're right."], ["Tiene sed.", "She's thirsty."], ["Tenemos calor.", "We're hot."], ["Tiene 40 años.", "He's forty."]])),
  "a1-challenge-dialogue-marathon": table("Al teléfono", tbl("Al teléfono", ["Para", "Di"], [["decir quién eres", "Hi, this is Sofia."], ["preguntar por alguien", "Is Carlos there?"], ["decir que no está", "He's not here right now."], ["dejar un recado", "Can you tell him to call me?"]])),
  "en-a1-u10-review": enCheckEs(U10_CHECK, tbl("La unidad 10 de un vistazo", ["Lugar", "Di"], [["hotel", "I have a reservation."], ["café", "I'd like a coffee, please."], ["calle", "Excuse me, where is the station?"], ["tienda", "How much is this?"], ["teléfono", "Hi, this is Ana."], ["si no entiendes", "Can you repeat that, please?"]])),
};
