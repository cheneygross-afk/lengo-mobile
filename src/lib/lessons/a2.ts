// Synced from cheneygross-afk/lengo:src/lib/lessons/a2.ts by scripts/sync-content.mjs -- edit it there, not here.
import { withSpeaking } from "./practiceCap";
import type { Lesson } from "./types";
import { A2_PERFECT_PRONOUNS } from "./a2-perfect-pronouns";
import { buildLevel } from "./sequencing";
import { A2_REINFORCEMENT } from "./a2-reinforcement";
import { A2_DRILLS } from "./a2-drills";
import { A2_COMMON_WORDS } from "./a2-common-words";
import { A2_GAPS } from "./a2-gaps";
import { A2_SURVIVAL } from "./survival-a2";
import { A2_WRITING_TASKS } from "./writing-tasks-a2";
import { withUnitWriting } from "./unitWriting";
import { carryWhole, splitLongLessons } from "./questionCap";
import { withA2Unit1Fixes, withA2Unit1SpokenFixes } from "./a2-unit1-fixes";
import { withA2Unit2Fixes, withA2Unit2SpokenFixes } from "./a2-unit2-fixes";
import { withA2Unit3Fixes, withA2Unit3SpokenFixes } from "./a2-unit3-fixes";

const A2_BASE_LESSONS: Lesson[] = [
  {
    "slug": "preterite-regular-verbs-1",
    "level": "A2",
    "number": 1,
    "title": "The Preterite Tense: Regular Verbs, Part 1 of 2",
    "summary": "Talk about completed actions in the past with regular -ar, -er, and -ir verbs.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The idea: the ending tells you who acted, and that it's finished",
        "body": [
          "The preterite is the past tense for completed events: something happened and ended (yesterday, last night, in 2019, three times). It is the tense of \"what happened\".",
          "Spanish builds it the same way as the present: keep the stem (habl-, com-, viv-) and swap the ending. The new ending carries two pieces of information at once: who did it, and that it's over. That's why the subject pronoun is usually dropped: trabajé can only mean \"I worked\".",
          "Spanish also has a second past, the imperfect (Unit 3), for background and habits. Today, just the preterite's forms."
        ],
        "examples": [
          {
            "es": "Ayer trabajé ocho horas.",
            "en": "Yesterday I worked eight hours. (-é = I, finished)"
          },
          {
            "es": "Ella llegó a las tres.",
            "en": "She arrived at three. (-ó = he/she)"
          },
          {
            "es": "Mis primos vivieron en Bogotá dos años.",
            "en": "My cousins lived in Bogotá for two years. (a closed period still counts as finished)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence tells you about something that happened and ended?",
            "options": [
              "Ayer cené con Marta.",
              "Siempre ceno con Marta.",
              "Voy a cenar con Marta.",
              "Ceno con Marta ahora."
            ],
            "correctIndex": 0,
            "explanation": "Cené is the yo preterite: a finished event, fixed by ayer. \"Siempre ceno\" is a present habit, \"voy a cenar\" is the near future, and \"ceno... ahora\" is the present."
          }
        ]
      },
      {
        "heading": "-AR verbs: -é, -aste, -ó, -amos, -asteis, -aron",
        "body": [
          "Drop -ar and add: -é, -aste, -ó, -amos, -asteis, -aron. The yo and él/ella/usted forms carry a written accent on the last syllable, and that accent changes the meaning: hablo = I speak, habló = he spoke.",
          "Nosotros (-amos) is the same in the present and the preterite. A time word or the context tells you which one is meant."
        ],
        "examples": [
          {
            "es": "hablé, hablaste, habló, hablamos, hablasteis, hablaron",
            "en": "I / you / he, she / we / you all / they talked"
          },
          {
            "es": "Hablé con mi jefe esta mañana.",
            "en": "I talked with my boss this morning."
          },
          {
            "es": "El año pasado viajamos a Perú.",
            "en": "Last year we traveled to Peru. (-amos: the time phrase makes it past)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Ayer mis vecinos ___ el jardín.",
            "answer": "limpiaron",
            "en": "Yesterday my neighbors [cleaned] the garden.",
            "explanation": "Limpiar is a regular -ar verb; mis vecinos = ellos, so the ending is -aron: limpiaron."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Change it to the past.",
            "source": "Yo bailo mucho.",
            "answer": "Yo bailé mucho.",
            "altAnswers": [
              "Bailé mucho."
            ],
            "explanation": "Yo in the -ar preterite ends in accented -é: bailo (present) → bailé (past). The yo is optional."
          }
        ]
      },
      {
        "heading": "-ER and -IR verbs share one set: -í, -iste, -ió, -imos, -isteis, -ieron",
        "body": [
          "-er and -ir verbs, which have separate endings in the present, use the very same preterite endings: -í, -iste, -ió, -imos, -isteis, -ieron. Learn one set, use it for both.",
          "Again the yo and él/ella forms carry the accent (comí, comió), and nosotros of -ir verbs (vivimos) looks like the present."
        ],
        "examples": [
          {
            "es": "comí, comiste, comió, comimos, comisteis, comieron",
            "en": "I / you / he, she / we / you all / they ate"
          },
          {
            "es": "viví, viviste, vivió, vivimos, vivisteis, vivieron",
            "en": "I / you / he, she / we / you all / they lived"
          },
          {
            "es": "Mi abuela nos escribió una carta.",
            "en": "My grandmother wrote us a letter. (escribir: -ió)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What is the correct form of \"salir\" for \"él\"?",
            "options": [
              "salió",
              "salio",
              "salí",
              "salíó"
            ],
            "correctIndex": 0,
            "explanation": "-Ir verbs take -ió in the él/ella preterite, with the accent: salió. \"Salio\" is missing the accent, \"salí\" is yo, and \"salíó\" has two accents."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Correct the sentence.",
            "source": "Ayer Luis bebo mucha agua.",
            "answer": "Ayer Luis bebió mucha agua.",
            "explanation": "Luis is él, and beber is -er, so the preterite ending is -ió: bebió. Bebo is the yo present."
          }
        ]
      },
      {
        "heading": "Spelling changes in the yo form: -car, -gar, -zar",
        "body": [
          "The sound of the stem has to survive the new -é ending. C before e would sound like s, and g before e would sound like the Spanish j, so the spelling adjusts: c → qu, g → gu, z → c.",
          "This happens only in the yo form, because it is the only form with -é: buscar → busqué but buscaste, buscó; llegar → llegué but llegó; empezar → empecé but empezó."
        ],
        "examples": [
          {
            "es": "Busqué mis llaves por toda la casa.",
            "en": "I looked for my keys all over the house. (c → qu)"
          },
          {
            "es": "Llegué temprano, pero mi amigo llegó tarde.",
            "en": "I arrived early, but my friend arrived late. (only yo changes)"
          },
          {
            "es": "Empecé el curso en enero.",
            "en": "I started the course in January. (z → c)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Anoche ___ fútbol con mis amigos.",
            "answer": "jugué",
            "en": "Last night I [played] soccer with my friends.",
            "explanation": "Jugar ends in -gar, so the yo form changes g → gu to keep the hard g sound: jugué. Without the u, \"jugé\" would sound like \"huh-JEH\"."
          },
          {
            "type": "multiple-choice",
            "question": "Which yo form of tocar (to play an instrument) is spelled correctly?",
            "options": [
              "toqué",
              "tocé",
              "toque",
              "tocó"
            ],
            "correctIndex": 0,
            "explanation": "Tocar ends in -car: before -é the c becomes qu to keep the k sound, so toqué. \"Tocé\" would be said with an s sound, \"toque\" has no accent, and \"tocó\" is él/ella."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Yo ___ toda la noche.",
        "answer": "estudié",
        "en": "I [studied] all night.",
        "explanation": "Regular -ar preterite, yo form: -é with an accent, estudié. \"Estudio\" would be the present."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Ellos ___ en casa de mi abuela.",
        "answer": "comieron",
        "en": "They [ate] at my grandmother's house.",
        "explanation": "Comer is -er; ellos takes -ieron in the preterite: comieron."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence uses the preterite correctly?",
        "options": [
          "Ella escribo una carta.",
          "Ella escribió una carta.",
          "Ella escribe una carta ayer.",
          "Ella escribiendo una carta."
        ],
        "correctIndex": 1,
        "explanation": "Escribió is the él/ella preterite of escribir (-ir verbs take -ió). \"Escribo\" is the yo present, \"escribe... ayer\" mixes the present with a past time word, and \"escribiendo\" is a gerund with no conjugated verb."
      },
      {
        "type": "multiple-choice",
        "question": "How do you say \"I arrived\" (from llegar)?",
        "options": [
          "llegué",
          "llegue",
          "llegó",
          "llego"
        ],
        "correctIndex": 0,
        "explanation": "In the yo preterite, llegar adds u to keep the hard g sound, plus an accented -é: llegué. \"Llegue\" (no accent) is subjunctive, \"llegó\" is él/ella, and \"llego\" is the yo present."
      },
      {
        "type": "multiple-choice",
        "question": "Which form means 'she paid'?",
        "options": [
          "pagó",
          "pago",
          "pagué",
          "pague"
        ],
        "correctIndex": 0,
        "explanation": "Pagó, with the accent on the last syllable, is ella in the preterite. Pago is \"I pay\", pagué is \"I paid\" (yo, with the gu spelling), and pague has no accent and is not a preterite."
      },
      {
        "type": "multi-select",
        "question": "Which of these can only be preterite forms?",
        "options": [
          "cantaste",
          "vivimos",
          "abrió",
          "trabajamos",
          "decidieron"
        ],
        "correctIndexes": [
          0,
          2,
          4
        ],
        "explanation": "-aste, -ió and -ieron exist only in the preterite. Vivimos and trabajamos (nosotros) are identical in the present and the preterite, so only context can decide."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past.",
        "source": "Hablo con Ana.",
        "answer": "Hablé con Ana.",
        "altAnswers": [
          "Yo hablé con Ana."
        ],
        "explanation": "Yo of an -ar verb in the preterite ends in accented -é: hablo → hablé."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past.",
        "source": "Mi hermana bebe un café.",
        "answer": "Mi hermana bebió un café.",
        "explanation": "Mi hermana = ella, and beber is -er: -ió with an accent, bebió."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past.",
        "source": "Ellos abren las ventanas.",
        "answer": "Ellos abrieron las ventanas.",
        "altAnswers": [
          "Abrieron las ventanas."
        ],
        "explanation": "Ellos of -er/-ir verbs ends in -ieron in the preterite: abren → abrieron."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to tú.",
        "source": "Yo compré un coche.",
        "answer": "Tú compraste un coche.",
        "altAnswers": [
          "Compraste un coche.",
          "Compraste un carro.",
          "Tú compraste un carro.",
          "Compraste un auto.",
          "Tú compraste un auto."
        ],
        "explanation": "Tú in the -ar preterite ends in -aste, with no final -s (not \"comprastes\")."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Ayer mi padre llego a las seis.",
        "answer": "Ayer mi padre llegó a las seis.",
        "explanation": "Él form of an -ar verb: -ó with an accent. Without it, llego means \"I arrive\"."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Esta mañana buscé un libro en la biblioteca.",
        "answer": "Esta mañana busqué un libro en la biblioteca.",
        "explanation": "Buscar changes c to qu before -é in the yo form only: busqué, not \"buscé\" (which would sound like \"bus-SAY\")."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "¿Hablastes con el profesor ayer?",
        "answer": "¿Hablaste con el profesor ayer?",
        "altAnswers": [
          "¿Hablaste tú con el profesor ayer?"
        ],
        "explanation": "The tú preterite ends in -aste with no -s at the end: hablaste. \"Hablastes\" is a common slip, but not standard."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Anoche ___ una carta a mi abuela.",
        "answer": "escribí",
        "en": "Last night I [wrote] a letter to my grandmother.",
        "explanation": "Yo form of -er/-ir verbs ends in -í with an accent: escribí."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We lived in Chile.",
        "answer": "Vivimos en Chile.",
        "altAnswers": [
          "Nosotros vivimos en Chile."
        ],
        "explanation": "Nosotros of -ir verbs is -imos in both present and preterite; the English past tells you it is preterite."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I started a new job yesterday.",
        "answer": "Empecé un trabajo nuevo ayer.",
        "altAnswers": [
          "Ayer empecé un trabajo nuevo.",
          "Empecé un nuevo trabajo ayer.",
          "Ayer empecé un nuevo trabajo."
        ],
        "explanation": "Empezar changes z to c before -é in the yo form: empecé (empezó for él/ella keeps the z)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "You all (Latin America) worked a lot yesterday.",
        "answer": "Ustedes trabajaron mucho ayer.",
        "altAnswers": [
          "Ayer ustedes trabajaron mucho."
        ],
        "explanation": "Ustedes takes the same ending as ellos: -aron."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I practiced the piano and then I had lunch (almorzar).",
        "answer": "Practiqué el piano y luego almorcé.",
        "altAnswers": [
          "Practiqué el piano y después almorcé."
        ],
        "explanation": "Two yo spelling changes: practicar c → qu (practiqué) and almorzar z → c (almorcé). Both keep the stem's sound before -é."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "My friends left the party and ran to the bus.",
        "answer": "Mis amigos salieron de la fiesta y corrieron al autobús.",
        "altAnswers": [
          "Mis amigos salieron de la fiesta y corrieron al bus."
        ],
        "explanation": "Salir (-ir) and correr (-er) share the same ellos ending, -ieron."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Ayer",
          "mis",
          "amigos",
          "salieron",
          "muy",
          "tarde"
        ],
        "translation": "Yesterday my friends left very late",
        "explanation": "Time word first, then subject and the preterite verb salieron (-ieron for ellos)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I arrived early and paid for the coffee.",
        "answer": "Llegué temprano y pagué el café.",
        "explanation": "Both -gar verbs add a u in the yo form to keep the hard g sound: llegué, pagué."
      },
      {
        "type": "speak",
        "prompt": "Say it in Spanish: Yesterday I cooked, my brother washed the dishes and we watched a movie.",
        "text": "Ayer cociné, mi hermano lavó los platos y miramos una película.",
        "explanation": "Three people, three endings: cociné (yo, -é), lavó (él, -ó), miramos (nosotros, -amos: the same form as the present, but ayer makes it past)."
      }
    ]
  },
  {
    "slug": "preterite-regular-verbs-2",
    "level": "A2",
    "number": 2,
    "title": "The Preterite Tense: Regular Verbs, Part 2 of 2",
    "summary": "Use regular preterites in a real weekend conversation and learn 30 words for travel and trips.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The idea: questions and answers mirror each other",
        "body": [
          "When people talk about what they did, the verb ending flips between question and answer, because the person flips. A tú question (-aste / -iste) gets a yo answer (-é / -í). An ustedes question (-aron / -ieron) gets a nosotros answer (-amos / -imos).",
          "Listen to two friends talk about their weekend and watch the endings swap."
        ],
        "examples": [
          {
            "es": "¿Qué hiciste el fin de semana?",
            "en": "What did you do this weekend?"
          },
          {
            "es": "Viajé a la playa con mi familia.",
            "en": "I went to the beach with my family. (tú question → yo answer: -é)"
          },
          {
            "es": "¿Cómo llegaron?",
            "en": "How did you (all) get there?"
          },
          {
            "es": "Manejamos cuatro horas y llegamos por la tarde.",
            "en": "We drove for four hours and arrived in the afternoon. (ustedes → nosotros: -amos)"
          },
          {
            "es": "¡Qué bien! ¿Nadaron en el mar?",
            "en": "How nice! Did you swim in the sea?"
          },
          {
            "es": "Sí, y también caminamos por la playa y sacamos muchas fotos.",
            "en": "Yes, and we also walked on the beach and took lots of photos."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "What did the family do on the trip? (Choose all that apply)",
            "options": [
              "Manejaron cuatro horas",
              "Nadaron en el mar",
              "Caminaron por la playa",
              "Alquilaron un barco"
            ],
            "correctIndexes": [
              0,
              1,
              2
            ],
            "explanation": "The dialogue says they drove (manejaron), swam (nadaron) and walked on the beach (caminaron). It never mentions renting a boat (alquilaron un barco)."
          },
          {
            "type": "multiple-choice",
            "question": "Your friend asks: «¿Visitaste el museo?» You answer:",
            "options": [
              "Sí, lo visité ayer.",
              "Sí, lo visitaste ayer.",
              "Sí, lo visitó ayer.",
              "Sí, lo visitamos ayer, yo."
            ],
            "correctIndex": 0,
            "explanation": "A tú question (visitaste) gets a yo answer: visité. \"Visitaste\" just repeats the tú form, \"visitó\" is él/ella, and \"visitamos... yo\" mixes nosotros with yo."
          }
        ]
      },
      {
        "heading": "Vocabulary: travel and trips, and the family pattern behind them",
        "body": [
          "Thirty words for planning and describing a trip. Many come in families: a verb and the noun made from it. -Ar verbs often give a noun in -ada and -er/-ir verbs one in -ida: llegar → la llegada (arrival), salir → la salida (departure). Others drop the ending: reservar → la reserva, viajar → el viaje.",
          "Two pairs differ by region: el boleto (Latin America) / el billete (Spain), and el coche (Spain) / el carro or el auto (Latin America)."
        ],
        "examples": [
          {
            "es": "hacer escala",
            "en": "to have a layover / stop over"
          },
          {
            "es": "el viaje",
            "en": "the trip (from viajar)"
          },
          {
            "es": "la maleta",
            "en": "the suitcase"
          },
          {
            "es": "el boleto",
            "en": "the ticket (Latin America; in Spain: el billete)"
          },
          {
            "es": "el aeropuerto",
            "en": "the airport"
          },
          {
            "es": "el vuelo",
            "en": "the flight (from volar, to fly)"
          },
          {
            "es": "despegar",
            "en": "to take off (a plane)"
          },
          {
            "es": "salir",
            "en": "to leave / depart"
          },
          {
            "es": "el hotel",
            "en": "the hotel"
          },
          {
            "es": "la reserva",
            "en": "the reservation (from reservar)"
          },
          {
            "es": "el pasaporte",
            "en": "the passport"
          },
          {
            "es": "la aduana",
            "en": "customs"
          },
          {
            "es": "el equipaje",
            "en": "the luggage"
          },
          {
            "es": "la excursión",
            "en": "the excursion / tour"
          },
          {
            "es": "el mapa",
            "en": "the map"
          },
          {
            "es": "la guía",
            "en": "the guidebook / guide"
          },
          {
            "es": "alquilar",
            "en": "to rent"
          },
          {
            "es": "el coche",
            "en": "the car (Spain; in Latin America: el carro or el auto)"
          },
          {
            "es": "la playa",
            "en": "the beach"
          },
          {
            "es": "las montañas",
            "en": "the mountains"
          },
          {
            "es": "el crucero",
            "en": "the cruise"
          },
          {
            "es": "la aventura",
            "en": "the adventure"
          },
          {
            "es": "explorar",
            "en": "to explore"
          },
          {
            "es": "el/la turista",
            "en": "the tourist"
          },
          {
            "es": "el recuerdo",
            "en": "the souvenir / memory (from recordar)"
          },
          {
            "es": "la salida",
            "en": "the departure (from salir: -ida)"
          },
          {
            "es": "el destino",
            "en": "the destination"
          },
          {
            "es": "hacer las maletas",
            "en": "to pack"
          },
          {
            "es": "el itinerario",
            "en": "the itinerary"
          },
          {
            "es": "quedarse",
            "en": "to stay"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "el equipaje",
                "right": "the luggage"
              },
              {
                "left": "la aduana",
                "right": "customs"
              },
              {
                "left": "el crucero",
                "right": "the cruise"
              },
              {
                "left": "alquilar",
                "right": "to rent"
              },
              {
                "left": "explorar",
                "right": "to explore"
              },
              {
                "left": "la excursión",
                "right": "the excursion"
              },
              {
                "left": "el pasaporte",
                "right": "the passport"
              },
              {
                "left": "las montañas",
                "right": "the mountains"
              },
              {
                "left": "la reserva",
                "right": "the reservation"
              },
              {
                "left": "el recuerdo",
                "right": "the souvenir"
              }
            ],
            "explanation": "These are ten of the trip-planning words from this section."
          },
          {
            "type": "multiple-choice",
            "question": "Llegar gives la llegada (arrival). Following the same pattern, what is \"the entrance\" from entrar?",
            "options": [
              "la entrada",
              "la entrida",
              "el entro",
              "la entranza"
            ],
            "correctIndex": 0,
            "explanation": "-Ar verbs make nouns in -ada: llegar → llegada, entrar → entrada. -Ida is for -er/-ir verbs (salir → salida), and the other two are not Spanish words."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Nosotros",
          "viajamos",
          "a",
          "México",
          "el",
          "verano",
          "pasado"
        ],
        "translation": "We traveled to Mexico last summer.",
        "explanation": "Subject, verb, destination, time: nosotros, viajamos, a México, el verano pasado."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "They arrived at the hotel very late.",
        "answer": "Llegaron al hotel muy tarde.",
        "altAnswers": [
          "Ellos llegaron al hotel muy tarde.",
          "Ellas llegaron al hotel muy tarde."
        ],
        "explanation": "\"They\" is ellos/ellas, so the preterite form is llegaron."
      },
      {
        "type": "matching",
        "instructions": "Match the infinitive to its yo preterite form.",
        "pairs": [
          {
            "left": "empezar",
            "right": "empecé"
          },
          {
            "left": "buscar",
            "right": "busqué"
          },
          {
            "left": "jugar",
            "right": "jugué"
          },
          {
            "left": "vivir",
            "right": "viví"
          },
          {
            "left": "hablar",
            "right": "hablé"
          }
        ],
        "explanation": "These verbs all follow regular preterite patterns, with spelling changes for -car/-gar/-zar verbs in the yo form."
      },
      {
        "type": "multi-select",
        "question": "Which words do you need to talk about a trip? (Choose all that apply)",
        "options": [
          "el equipaje",
          "el aeropuerto",
          "la aduana",
          "el jefe"
        ],
        "correctIndexes": [
          0,
          1,
          2
        ],
        "explanation": "\"El jefe\" (the boss) is a work word, not a travel word."
      },
      {
        "type": "multiple-choice",
        "question": "Salir gives la salida (departure). What is \"the drink\" from beber?",
        "options": [
          "la bebida",
          "la bebada",
          "el bebo",
          "la bebición"
        ],
        "correctIndex": 0,
        "explanation": "-Er and -ir verbs make nouns in -ida: salir → salida, beber → bebida, comer → comida. -Ada belongs to -ar verbs."
      },
      {
        "type": "multiple-choice",
        "question": "Your friends ask: «¿Alquilaron un coche?» You answer for your group:",
        "options": [
          "Sí, alquilamos uno.",
          "Sí, alquilaron uno.",
          "Sí, alquilé uno, nosotros.",
          "Sí, alquilasteis uno."
        ],
        "correctIndex": 0,
        "explanation": "An ustedes question (alquilaron) gets a nosotros answer (alquilamos). Repeating alquilaron would mean \"they rented\"; alquilasteis is vosotros (you all, Spain), not your own group."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Answer yes, in full.",
        "source": "¿Reservaste el hotel?",
        "answer": "Sí, reservé el hotel.",
        "altAnswers": [
          "Sí, yo reservé el hotel.",
          "Sí, lo reservé."
        ],
        "explanation": "Mirror rule: a tú question (reservaste) gets a yo answer (reservé)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Answer yes, for your group.",
        "source": "¿Salieron temprano?",
        "answer": "Sí, salimos temprano.",
        "altAnswers": [
          "Sí, nosotros salimos temprano."
        ],
        "explanation": "An ustedes question (salieron) gets a nosotros answer: salimos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change to nosotros.",
        "source": "Yo dejé la maleta en el hotel.",
        "answer": "Nosotros dejamos la maleta en el hotel.",
        "altAnswers": [
          "Dejamos la maleta en el hotel."
        ],
        "explanation": "Nosotros -ar preterite: -amos, dejamos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past.",
        "source": "El vuelo sale a las ocho.",
        "answer": "El vuelo salió a las ocho.",
        "explanation": "Salir is regular in the preterite: él/ella takes -ió, salió."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Los turistas quedaron en un hotel cerca de la playa.",
        "answer": "Los turistas se quedaron en un hotel cerca de la playa.",
        "explanation": "Quedarse (to stay) is reflexive, so it keeps its pronoun: se quedaron. Without se, quedar means \"to arrange to meet\" or \"to be left\"."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "¿Reservastes las entradas para la excursión?",
        "answer": "¿Reservaste las entradas para la excursión?",
        "altAnswers": [
          "¿Reservaste los boletos para la excursión?",
          "¿Reservaste los billetes para la excursión?"
        ],
        "explanation": "The tú preterite ends in -aste, with no final -s: reservaste."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "En el aeropuerto buscé mi pasaporte por todas partes.",
        "answer": "En el aeropuerto busqué mi pasaporte por todas partes.",
        "explanation": "Buscar changes c → qu before -é in the yo form: busqué."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We rented a car in Spain.",
        "answer": "Alquilamos un coche en España.",
        "altAnswers": [
          "Alquilamos un carro en España.",
          "Alquilamos un auto en España."
        ],
        "explanation": "Alquilar, -ar verb: alquilamos. In Latin America carro or auto."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "En el viaje ___ las montañas.",
        "answer": "exploramos",
        "en": "On the trip we [explored] the mountains.",
        "explanation": "Explorar, nosotros preterite: exploramos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I bought a souvenir at the airport.",
        "answer": "Compré un recuerdo en el aeropuerto.",
        "explanation": "Compré: yo preterite, -é. Recuerdo = souvenir (from recordar, to remember)."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "El",
          "avión",
          "despegó",
          "tarde",
          "y",
          "llegamos",
          "a",
          "medianoche"
        ],
        "translation": "The plane took off late and we arrived at midnight",
        "explanation": "Despegó (él) then llegamos (nosotros)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We stayed three days in the mountains.",
        "answer": "Nos quedamos tres días en las montañas.",
        "altAnswers": [
          "Nos quedamos en las montañas tres días."
        ],
        "explanation": "Quedarse keeps its pronoun: nos quedamos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "At customs they looked at our passports and our luggage.",
        "answer": "En la aduana miraron nuestros pasaportes y nuestro equipaje.",
        "altAnswers": [
          "En la aduana revisaron nuestros pasaportes y nuestro equipaje."
        ],
        "explanation": "Ellos preterite of mirar: miraron. Equipaje is singular in Spanish."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Our flight had a layover in Panama and we arrived at the destination at night.",
        "answer": "Nuestro vuelo hizo escala en Panamá y llegamos al destino por la noche.",
        "altAnswers": [
          "Nuestro vuelo hizo escala en Panamá y llegamos a nuestro destino por la noche."
        ],
        "explanation": "Hacer escala = to have a layover (hizo: the él preterite of hacer). Llegamos: nosotros, -amos."
      },
      {
        "type": "speak",
        "prompt": "Answer aloud in Spanish: ¿Qué visitaste en tu último viaje? (Say you visited the old town and took lots of photos.)",
        "text": "Visité el centro histórico y saqué muchas fotos.",
        "explanation": "Mirror rule: visitaste → visité. Sacar changes c → qu in the yo form: saqué."
      }
    ]
  },
  {
    "slug": "preterite-irregular-verbs-1",
    "level": "A2",
    "number": 3,
    "title": "Common Irregular Preterites, Part 1 of 2",
    "summary": "Master the high-frequency irregular verbs you'll need to tell almost any story.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: a new stem, one shared set of endings, no accents",
        "body": [
          "The most common verbs have irregular preterites, but they are irregular in an organized way. Each one swaps its stem for a short new one (tener → tuv-, hacer → hic-, decir → dij-), and then they take the same endings: -e, -iste, -o, -imos, -isteis, -ieron (-eron after j, as in dijeron).",
          "Those endings carry no written accent, because the stress falls on the stem: tuve (TU-ve), not tuvé. So the rule is: learn the stem, then reuse the one ending set. Ser and ir are the only real oddballs."
        ],
        "examples": [
          {
            "es": "Tuve un día largo.",
            "en": "I had a long day. (tuv- + -e, no accent)"
          },
          {
            "es": "¿Qué hiciste anoche?",
            "en": "What did you do last night? (hic- + -iste)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which form follows the irregular-preterite pattern?",
            "options": [
              "estuve",
              "estuvé",
              "estí",
              "esté"
            ],
            "correctIndex": 0,
            "explanation": "Estar → estuv- + -e: estuve, with no accent (the stress is on TU). \"Estuvé\" adds a regular-style accent, and the other two are not preterite forms."
          }
        ]
      },
      {
        "heading": "Ser and ir: identical in the preterite",
        "body": [
          "Ser (to be) and ir (to go) share the exact same preterite forms: fui, fuiste, fue, fuimos, fuisteis, fueron. Context always makes clear which verb is meant: a place with a after it means ir; a description means ser."
        ],
        "examples": [
          {
            "es": "Fui estudiante en esa universidad.",
            "en": "I was a student at that university. (ser: what I was)"
          },
          {
            "es": "Fui a la universidad en autobús.",
            "en": "I went to the university by bus. (ir: a + place)"
          },
          {
            "es": "La fiesta fue increíble.",
            "en": "The party was incredible. (ser: a description)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "In \"Fuimos al cine anoche\", which verb is \"fuimos\"?",
            "options": [
              "ser",
              "ir",
              "hacer",
              "estar"
            ],
            "correctIndex": 1,
            "explanation": "Fuimos al cine (we went to the movies): a + place means movement, so it's ir, not ser."
          }
        ]
      },
      {
        "heading": "Tener, estar, poder, poner: the \"u\" stem group",
        "body": [
          "These verbs swap their stem for one with a u, then take the shared endings: tener → tuv-, estar → estuv-, poder → pud-, poner → pus-."
        ],
        "examples": [
          {
            "es": "tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron",
            "en": "I / you / he, she / we / you all / they had"
          },
          {
            "es": "Estuvimos en la fiesta hasta la medianoche.",
            "en": "We were at the party until midnight. (estuv- + -imos)"
          },
          {
            "es": "No pude terminar la tarea.",
            "en": "I couldn't finish the homework. (pud- + -e)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Ayer ___ una cita con el médico.",
            "answer": "tuve",
            "en": "Yesterday I [had] a doctor's appointment.",
            "explanation": "Tener's preterite stem is tuv-, with the yo ending -e: tuve. No accent."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Change it to the past.",
            "source": "Pongo la mesa.",
            "answer": "Puse la mesa.",
            "altAnswers": [
              "Yo puse la mesa."
            ],
            "explanation": "Poner → pus- + -e: puse. Not \"poní\": the u-stem replaces the whole regular form."
          }
        ]
      },
      {
        "heading": "Hacer, querer, venir: the \"i\" stem group",
        "body": [
          "hacer → hic-, querer → quis-, venir → vin-, with the same endings. One spelling detail: hacer's él/ella form is hizo, because c before o would sound like k, so it is written z."
        ],
        "examples": [
          {
            "es": "hice, hiciste, hizo, hicimos, hicisteis, hicieron",
            "en": "I / you / he, she / we / you all / they did, made"
          },
          {
            "es": "Ella vino a mi fiesta de cumpleaños.",
            "en": "She came to my birthday party. (vin- + -o)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What is the correct form of \"hacer\" for \"él\"?",
            "options": [
              "hacía",
              "hizo",
              "hace",
              "haciendo"
            ],
            "correctIndex": 1,
            "explanation": "The él/ella preterite of hacer is hizo, spelled with z to keep the soft sound. Hacía is the imperfect, hace the present and haciendo a gerund."
          },
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Mis primos no ___ ir al museo.",
            "answer": "quisieron",
            "en": "My cousins didn't [want] to go to the museum.",
            "explanation": "Querer → quis- + -ieron: quisieron. Same endings as tuvieron and vinieron."
          }
        ]
      },
      {
        "heading": "Decir and traer: the \"j\" stem group",
        "body": [
          "decir → dij-, traer → traj-. They take the same endings, but after j the ellos/ellas ending loses its i: dijeron, trajeron, not \"dijieron\"."
        ],
        "examples": [
          {
            "es": "dije, dijiste, dijo, dijimos, dijisteis, dijeron",
            "en": "I / you / he, she / we / you all / they said"
          },
          {
            "es": "Trajeron comida a la reunión.",
            "en": "They brought food to the meeting. (j: -eron)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Mis padres ___ que sí.",
            "answer": "dijeron",
            "en": "My parents [said] yes.",
            "explanation": "The ellos form of decir drops the i after j: dijeron, not dijieron."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Nosotros ___ en la playa todo el día.",
        "answer": "estuvimos",
        "en": "We [were] at the beach all day.",
        "explanation": "Estar → estuv- + -imos: estuvimos."
      },
      {
        "type": "multiple-choice",
        "question": "How do you say \"they said\"?",
        "options": [
          "dijieron",
          "dijeron",
          "decieron",
          "dijaron"
        ],
        "correctIndex": 1,
        "explanation": "Decir has the irregular stem dij-, and after j the ellos ending is -eron, not -ieron: dijeron. \"Dijieron\" keeps the i, \"decieron\" uses the regular stem, and \"dijaron\" uses the -ar ending."
      },
      {
        "type": "multi-select",
        "question": "Which verbs use the irregular stem with \"u\"? (Choose all that apply)",
        "options": [
          "tener",
          "poner",
          "hacer",
          "estar"
        ],
        "correctIndexes": [
          0,
          1,
          3
        ],
        "explanation": "Tener (tuv-), poner (pus-) and estar (estuv-) are u-stems. Hacer belongs to the \"i\" stem group (hic-)."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "¿___ tú terminar el examen?",
        "answer": "Pudiste",
        "en": "[Were you able to] finish the exam? (tú)",
        "explanation": "Poder → pud- + -iste: pudiste."
      },
      {
        "type": "multiple-choice",
        "question": "Which is correct for 'they had'?",
        "options": [
          "tuvieron",
          "tenieron",
          "tuveron",
          "tenían"
        ],
        "correctIndex": 0,
        "explanation": "U-group: tuv- + -ieron. \"Tenieron\" uses the regular stem, \"tuveron\" drops the i (only j-stems do that), and tenían is the imperfect."
      },
      {
        "type": "multiple-choice",
        "question": "Andar (to walk) is also a u-stem: anduv-. \"Yesterday we walked a lot\" is:",
        "options": [
          "Ayer anduvimos mucho.",
          "Ayer andamos mucho.",
          "Ayer anduvemos mucho.",
          "Ayer andimos mucho."
        ],
        "correctIndex": 0,
        "explanation": "New stem, same endings: anduv- + -imos = anduvimos. You can apply the pattern to a verb you haven't drilled. (Ayer caminamos mucho is the everyday alternative.)"
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past.",
        "source": "Ella viene en autobús.",
        "answer": "Ella vino en autobús.",
        "altAnswers": [
          "Vino en autobús."
        ],
        "explanation": "Venir → vin- + -o: vino, with no accent."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past.",
        "source": "Tienen un problema.",
        "answer": "Tuvieron un problema.",
        "altAnswers": [
          "Ellos tuvieron un problema."
        ],
        "explanation": "Tener → tuv- + -ieron: tuvieron."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change to yo.",
        "source": "Él hizo la tarea.",
        "answer": "Yo hice la tarea.",
        "altAnswers": [
          "Hice la tarea.",
          "Hice los deberes.",
          "Yo hice los deberes."
        ],
        "explanation": "Hacer → hic- + -e: hice. The z only appears in hizo (él/ella)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change to ellos.",
        "source": "Yo dije la verdad.",
        "answer": "Ellos dijeron la verdad.",
        "altAnswers": [
          "Dijeron la verdad."
        ],
        "explanation": "Dij- + -eron: after j the ellos ending drops its i."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Ayer estuvé en casa todo el día.",
        "answer": "Ayer estuve en casa todo el día.",
        "explanation": "Irregular preterites have no accent on the ending: estuve (es-TU-ve)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Mis amigos trajieron pizza a la fiesta.",
        "answer": "Mis amigos trajeron pizza a la fiesta.",
        "explanation": "J-stems drop the i in the ellos form: trajeron, not trajieron."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Ayer poní las llaves en la mesa.",
        "answer": "Ayer puse las llaves en la mesa.",
        "explanation": "Poner is a u-stem: pus- + -e, puse. \"Poní\" applies the regular endings to an irregular verb."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "¿___ tú la cena anoche?",
        "answer": "Hiciste",
        "en": "Did you [make] dinner last night?",
        "explanation": "Hacer → hic- + -iste: hiciste."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Mi hermano no ___ venir a la cena.",
        "answer": "quiso",
        "en": "My brother didn't [want] to come to dinner.",
        "explanation": "Querer → quis- + -o: quiso (no accent)."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "La clase ___ muy aburrida.",
        "answer": "fue",
        "en": "The class [was] very boring.",
        "explanation": "A description of the class: ser, whose preterite is fue (the same form as ir)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We went to the market.",
        "answer": "Fuimos al mercado.",
        "explanation": "Ir in the preterite: fuimos (the same form as ser; al mercado shows it's ir)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I told my mother the news.",
        "answer": "Le dije la noticia a mi madre.",
        "altAnswers": [
          "Le dije la noticia a mi mamá.",
          "Le dije las noticias a mi madre.",
          "Le dije las noticias a mi mamá.",
          "Dije la noticia a mi madre.",
          "Le conté la noticia a mi madre.",
          "Le conté la noticia a mi mamá."
        ],
        "explanation": "Decir → dij- + -e: dije, no accent."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Nosotros",
          "no",
          "pudimos",
          "terminar",
          "el",
          "trabajo"
        ],
        "translation": "We couldn't finish the work",
        "explanation": "Poder → pudimos; no goes before the verb."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "You (tú) came late and you didn't say anything.",
        "answer": "Viniste tarde y no dijiste nada.",
        "altAnswers": [
          "Tú viniste tarde y no dijiste nada."
        ],
        "explanation": "Venir → viniste, decir → dijiste: irregular stems with the shared -iste ending."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Last week we were in Madrid and we had a lot of work.",
        "answer": "La semana pasada estuvimos en Madrid y tuvimos mucho trabajo.",
        "altAnswers": [
          "Estuvimos en Madrid la semana pasada y tuvimos mucho trabajo."
        ],
        "explanation": "Estar → estuvimos for location; tener → tuvimos. Both u-group, no accents."
      },
      {
        "type": "speak",
        "prompt": "Say it in Spanish: Last night I went to a concert. It was fantastic, but I couldn't buy a T-shirt.",
        "text": "Anoche fui a un concierto. Fue fantástico, pero no pude comprar una camiseta.",
        "explanation": "Fui (ir: a + place), fue (ser: a description) and pude (pud- + -e). No accents on irregular preterite endings."
      }
    ]
  },
  {
    "slug": "preterite-irregular-verbs-2",
    "level": "A2",
    "number": 4,
    "title": "Common Irregular Preterites, Part 2 of 2",
    "summary": "Hear irregular preterites (vino, pudo, dijo, hice) in a workplace dialogue and learn 30 time expressions for sequencing past events.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "The idea: a story is a chain of finished events",
        "body": [
          "When you tell what happened, each finished step goes in the preterite, and the irregular verbs (vino, pudo, dijo, hice, estuve) are the ones you'll use most. Remember: new stem, shared endings -e, -iste, -o, -imos, -ieron, no accents.",
          "Two coworkers talk about a meeting. Notice how each event moves the story forward."
        ],
        "examples": [
          {
            "es": "¿Qué pasó en la reunión?",
            "en": "What happened at the meeting?"
          },
          {
            "es": "El jefe vino tarde y no pudo empezar a tiempo.",
            "en": "The boss came late and couldn't start on time. (vin- + -o, pud- + -o)"
          },
          {
            "es": "¿Y qué dijo sobre el proyecto?",
            "en": "And what did he say about the project? (dij- + -o)"
          },
          {
            "es": "Dijo que tenemos que terminar todo antes del viernes.",
            "en": "He said we have to finish everything before Friday."
          },
          {
            "es": "¡Qué estrés! ¿Hiciste el reporte ya?",
            "en": "How stressful! Did you do the report yet? (hic- + -iste)"
          },
          {
            "es": "Sí, lo hice anoche. Estuve trabajando hasta las once.",
            "en": "Yes, I did it last night. I was working until eleven. (hiciste → hice)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Why couldn't the boss start on time?",
            "options": [
              "Porque llegó tarde",
              "Porque no trajo la computadora",
              "Porque estuvo enfermo",
              "Porque olvidó la reunión"
            ],
            "correctIndex": 0,
            "explanation": "The dialogue says \"El jefe vino tarde y no pudo empezar a tiempo\": he couldn't start because he arrived late. It doesn't mention a computer, illness or forgetting the meeting."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Answer yes: you did it last night.",
            "source": "¿Hiciste el reporte?",
            "answer": "Sí, lo hice anoche.",
            "altAnswers": [
              "Sí, hice el reporte anoche.",
              "Sí, anoche lo hice."
            ],
            "explanation": "A tú question (hiciste) gets a yo answer: hice. Lo replaces el reporte."
          }
        ]
      },
      {
        "heading": "Vocabulary: time expressions, and the -mente pattern",
        "body": [
          "Thirty words that say when, in what order and how often. Many adverbs are built the same way: feminine adjective + -mente, like English -ly: final → finalmente, reciente → recientemente, último → últimamente.",
          "One trap: actualmente means \"currently\", not \"actually\" (that's en realidad). Sequence words (primero, luego, después, entonces, finalmente) and finished-time words (anoche, el año pasado, de repente) usually come with the preterite."
        ],
        "examples": [
          {
            "es": "actualmente",
            "en": "currently / nowadays (not \"actually\")"
          },
          {
            "es": "anoche",
            "en": "last night"
          },
          {
            "es": "anteayer",
            "en": "the day before yesterday"
          },
          {
            "es": "la semana pasada",
            "en": "last week"
          },
          {
            "es": "el mes pasado",
            "en": "last month"
          },
          {
            "es": "el año pasado",
            "en": "last year"
          },
          {
            "es": "de repente",
            "en": "suddenly"
          },
          {
            "es": "de pronto",
            "en": "suddenly / all at once"
          },
          {
            "es": "entonces",
            "en": "then"
          },
          {
            "es": "luego",
            "en": "then / later"
          },
          {
            "es": "después",
            "en": "afterward"
          },
          {
            "es": "primero",
            "en": "first"
          },
          {
            "es": "finalmente",
            "en": "finally (final + -mente)"
          },
          {
            "es": "mientras tanto",
            "en": "meanwhile"
          },
          {
            "es": "durante",
            "en": "during"
          },
          {
            "es": "puntual",
            "en": "punctual"
          },
          {
            "es": "a tiempo",
            "en": "on time"
          },
          {
            "es": "la próxima vez",
            "en": "next time"
          },
          {
            "es": "recientemente",
            "en": "recently (reciente + -mente)"
          },
          {
            "es": "todavía",
            "en": "still"
          },
          {
            "es": "ya",
            "en": "already"
          },
          {
            "es": "ya no",
            "en": "no longer"
          },
          {
            "es": "una vez",
            "en": "once"
          },
          {
            "es": "a veces",
            "en": "sometimes"
          },
          {
            "es": "de nuevo",
            "en": "again"
          },
          {
            "es": "la vez",
            "en": "the time / occurrence"
          },
          {
            "es": "pasado",
            "en": "past"
          },
          {
            "es": "próximo",
            "en": "next"
          },
          {
            "es": "cada",
            "en": "each"
          },
          {
            "es": "últimamente",
            "en": "lately (última + -mente)"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each time expression to its meaning.",
            "pairs": [
              {
                "left": "de repente",
                "right": "suddenly"
              },
              {
                "left": "mientras tanto",
                "right": "meanwhile"
              },
              {
                "left": "la próxima vez",
                "right": "next time"
              },
              {
                "left": "ya no",
                "right": "no longer"
              },
              {
                "left": "recientemente",
                "right": "recently"
              },
              {
                "left": "a tiempo",
                "right": "on time"
              },
              {
                "left": "anteayer",
                "right": "the day before yesterday"
              },
              {
                "left": "finalmente",
                "right": "finally"
              },
              {
                "left": "todavía",
                "right": "still"
              },
              {
                "left": "una vez",
                "right": "once"
              }
            ],
            "explanation": "These ten time expressions help you sequence a story."
          },
          {
            "type": "multiple-choice",
            "question": "Rápido means \"quick\". Using the -mente pattern, how do you say \"quickly\"?",
            "options": [
              "rápidamente",
              "rápidomente",
              "rapidmente",
              "rápidosmente"
            ],
            "correctIndex": 0,
            "explanation": "-Mente is added to the FEMININE form of the adjective: rápida + -mente = rápidamente. The adjective keeps its written accent."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Ella",
          "vino",
          "a",
          "la",
          "fiesta",
          "muy",
          "tarde"
        ],
        "translation": "She came to the party very late.",
        "explanation": "Subject–verb–place–time. Vino: vin- + -o, no accent."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "No pudimos ir porque tuvimos que trabajar.",
        "answer": "We couldn't go because we had to work.",
        "explanation": "Pudimos (poder) and tuvimos (tener) are both irregular preterites: two finished facts."
      },
      {
        "type": "matching",
        "instructions": "Match the infinitive to its irregular preterite stem.",
        "pairs": [
          {
            "left": "tener",
            "right": "tuv-"
          },
          {
            "left": "hacer",
            "right": "hic-"
          },
          {
            "left": "decir",
            "right": "dij-"
          },
          {
            "left": "venir",
            "right": "vin-"
          },
          {
            "left": "poner",
            "right": "pus-"
          }
        ],
        "explanation": "Recognizing these five stems unlocks most irregular preterite verbs."
      },
      {
        "type": "multiple-choice",
        "question": "What does \"de repente\" mean?",
        "options": [
          "always",
          "suddenly",
          "sometimes",
          "still"
        ],
        "correctIndex": 1,
        "explanation": "De repente means suddenly and usually introduces a preterite event. Always is siempre, sometimes is a veces, and still is todavía."
      },
      {
        "type": "multiple-choice",
        "question": "\"Actualmente trabajo en un banco.\" What does it mean?",
        "options": [
          "Currently I work at a bank.",
          "Actually I work at a bank.",
          "I used to work at a bank.",
          "Finally I work at a bank."
        ],
        "correctIndex": 0,
        "explanation": "Actualmente is a false friend: it means currently / nowadays. \"Actually\" is en realidad."
      },
      {
        "type": "multiple-choice",
        "question": "Which word fits? «Primero fuimos al museo, ___ comimos en un bar y finalmente volvimos al hotel.»",
        "options": [
          "luego",
          "todavía",
          "ya no",
          "a veces"
        ],
        "correctIndex": 0,
        "explanation": "In a sequence of finished events, luego (or después) marks the next step. Todavía (still), ya no (no longer) and a veces (sometimes) don't order events."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Primero hice la cena y ___ puse la mesa.",
        "answer": "luego",
        "en": "First I made dinner and [then] I set the table.",
        "altAnswers": [
          "después",
          "entonces"
        ],
        "explanation": "Luego / después / entonces mark the next step in a sequence."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "El mes pasado ella ___ que no.",
        "answer": "dijo",
        "en": "Last month she [said] no.",
        "explanation": "Decir → dij- + -o: dijo (no accent)."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "La semana pasada ___ al médico dos veces.",
        "answer": "fui",
        "en": "Last week I [went] to the doctor twice.",
        "explanation": "Ir in the preterite: fui (no accent). Al médico is a destination."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past, adding \"the day before yesterday\".",
        "source": "Tengo un examen.",
        "answer": "Anteayer tuve un examen.",
        "altAnswers": [
          "Tuve un examen anteayer."
        ],
        "explanation": "A finished time word (anteayer) calls for the preterite: tengo → tuve (tuv- + -e)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past, starting with \"suddenly\".",
        "source": "Mi jefe viene a la oficina.",
        "answer": "De repente mi jefe vino a la oficina.",
        "altAnswers": [
          "De pronto mi jefe vino a la oficina.",
          "De repente vino mi jefe a la oficina."
        ],
        "explanation": "De repente introduces a sudden finished event: viene → vino."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change to yo.",
        "source": "Nosotros hicimos el informe.",
        "answer": "Yo hice el informe.",
        "altAnswers": [
          "Hice el informe.",
          "Yo hice el reporte.",
          "Hice el reporte."
        ],
        "explanation": "Hacer, yo: hic- + -e, hice."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Finalmente mis padres trajieron el pastel.",
        "answer": "Finalmente mis padres trajeron el pastel.",
        "explanation": "J-stems drop the i in the ellos form: trajeron."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Recientemente ponieron una mesa nueva en la cocina.",
        "answer": "Recientemente pusieron una mesa nueva en la cocina.",
        "explanation": "Poner is a u-stem: pus- + -ieron, pusieron."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Ayer no pudé llegar a tiempo.",
        "answer": "Ayer no pude llegar a tiempo.",
        "explanation": "Irregular preterites take no written accent: pude (PU-de)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Last year we were in Peru twice.",
        "answer": "El año pasado estuvimos en Perú dos veces.",
        "altAnswers": [
          "Estuvimos en Perú dos veces el año pasado."
        ],
        "explanation": "Estar → estuvimos; vez → veces in the plural (z → c before e)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Lately my brother works a lot.",
        "answer": "Últimamente mi hermano trabaja mucho.",
        "altAnswers": [
          "Mi hermano trabaja mucho últimamente."
        ],
        "explanation": "Últimamente (lately) describes a current trend, so the present is fine here: not every time word takes the preterite."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Last week my sister did the report and then she said nothing.",
        "answer": "La semana pasada mi hermana hizo el informe y después no dijo nada.",
        "altAnswers": [
          "La semana pasada mi hermana hizo el reporte y después no dijo nada.",
          "La semana pasada mi hermana hizo el informe y luego no dijo nada.",
          "La semana pasada mi hermana hizo el reporte y luego no dijo nada."
        ],
        "explanation": "Hizo and dijo: irregular stems, no accents."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Meanwhile my colleagues came and brought coffee.",
        "answer": "Mientras tanto mis compañeros vinieron y trajeron café.",
        "altAnswers": [
          "Mientras tanto, mis compañeros vinieron y trajeron café."
        ],
        "explanation": "Vinieron (vin- + -ieron) and trajeron (traj- + -eron, no i)."
      },
      {
        "type": "speak",
        "prompt": "Tell it aloud in Spanish, in order: first I went to the office, then I had a meeting, and finally I came home.",
        "text": "Primero fui a la oficina, luego tuve una reunión y finalmente vine a casa.",
        "explanation": "Sequence words order the finished events; fui, tuve and vine are irregular preterites with no accents. (Volví a casa also works.)"
      }
    ]
  },
  {
    "slug": "imperfect-tense-1",
    "level": "A2",
    "number": 5,
    "title": "The Imperfect Tense, Part 1 of 2",
    "summary": "Describe ongoing situations, habits, and background scenes from the past.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The idea: the imperfect is the past seen from the inside",
        "body": [
          "The preterite reports an event as a finished whole (comí = I ate, done). The imperfect shows the past as it was going on, with no start or end in view: habits (I used to eat), descriptions (it was cold, she was tall), age and time, and what was happening in the background.",
          "English often translates it with \"used to\" or \"was ...ing\", but also with a plain past: Vivía en Madrid can be \"I lived / used to live / was living in Madrid\". The question to ask is: am I describing how things were, or reporting what happened?"
        ],
        "examples": [
          {
            "es": "De niño, jugaba en el parque todos los días.",
            "en": "As a kid, I used to play in the park every day. (a habit: imperfect)"
          },
          {
            "es": "Ayer jugué en el parque.",
            "en": "Yesterday I played in the park. (one finished event: preterite)"
          },
          {
            "es": "Hacía mucho frío ese invierno.",
            "en": "It was very cold that winter. (a description: imperfect)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence describes how things used to be?",
            "options": [
              "Mi abuela cocinaba los domingos.",
              "Mi abuela cocinó el domingo.",
              "Mi abuela cocina los domingos.",
              "Mi abuela va a cocinar el domingo."
            ],
            "correctIndex": 0,
            "explanation": "Cocinaba (imperfect) presents a repeated past habit. Cocinó reports one finished event, cocina is a present habit, and va a cocinar is a plan."
          }
        ]
      },
      {
        "heading": "Forming it: -AR verbs take -aba",
        "body": [
          "Drop -ar and add: -aba, -abas, -aba, -ábamos, -abais, -aban. Only nosotros carries a written accent (-ábamos).",
          "Yo and él/ella/usted are identical (hablaba), so context or a subject pronoun tells you which one is meant."
        ],
        "examples": [
          {
            "es": "hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban",
            "en": "I / you / he, she / we / you all / they used to talk"
          },
          {
            "es": "Mi madre trabajaba en un banco.",
            "en": "My mother worked in a bank. (ongoing situation)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Nosotros ___ juntos los domingos.",
            "answer": "cocinábamos",
            "en": "We [used to cook] together on Sundays.",
            "explanation": "The nosotros imperfect ending for -ar verbs is -ábamos, with an accent."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Change it to the past habit (used to).",
            "source": "Yo canto en un coro.",
            "answer": "Yo cantaba en un coro.",
            "altAnswers": [
              "Cantaba en un coro."
            ],
            "explanation": "-Ar imperfect, yo: -aba. Cantaba = I used to sing / I sang (regularly)."
          }
        ]
      },
      {
        "heading": "Forming it: -ER/-IR verbs take -ía",
        "body": [
          "Drop -er or -ir and add: -ía, -ías, -ía, -íamos, -íais, -ían. Every form carries an accent on the í, which splits it from the a: vi-VÍ-a.",
          "There are no stem changes in the imperfect: tener → tenía, poder → podía, querer → quería, all regular."
        ],
        "examples": [
          {
            "es": "comía, comías, comía, comíamos, comíais, comían",
            "en": "I / you / he, she / we / you all / they used to eat"
          },
          {
            "es": "vivía, vivías, vivía, vivíamos, vivíais, vivían",
            "en": "I / you / he, she / we / you all / they used to live"
          },
          {
            "es": "Vivíamos en una casa pequeña.",
            "en": "We used to live in a small house."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What is the correct imperfect form of \"tener\" for \"ellos\"?",
            "options": [
              "tenieron",
              "tenían",
              "tuvieron",
              "tenía"
            ],
            "correctIndex": 1,
            "explanation": "Tener is regular in the imperfect: tenían. \"Tuvieron\" is the preterite, \"tenía\" is singular, and \"tenieron\" doesn't exist."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Change it to the past habit (used to).",
            "source": "Mis tíos venden fruta en el mercado.",
            "answer": "Mis tíos vendían fruta en el mercado.",
            "explanation": "-Er imperfect, ellos: -ían with an accent on the í."
          }
        ]
      },
      {
        "heading": "Only three irregulars: ser, ir, ver",
        "body": [
          "ser → era, eras, era, éramos, erais, eran. ir → iba, ibas, iba, íbamos, ibais, iban. ver → veía, veías, veía, veíamos, veíais, veían. That's the whole list."
        ],
        "examples": [
          {
            "es": "Cuando era niño, iba a la escuela a pie.",
            "en": "When I was a kid, I used to walk to school. (era, iba)"
          },
          {
            "es": "Veíamos dibujos animados los sábados.",
            "en": "We used to watch cartoons on Saturdays. (ver keeps its e)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Mis abuelos ___ muy trabajadores.",
            "answer": "eran",
            "en": "My grandparents [were] very hard-working.",
            "explanation": "A description of people in the past: ser in the imperfect, ellos eran."
          }
        ]
      },
      {
        "heading": "When to use the imperfect",
        "body": [
          "Use it for background description, ongoing or repeated past actions, age, time, weather and feelings in the past: things without a clear beginning or end.",
          "Signal phrases like todos los días, siempre, de niño, antes and mientras often point to the imperfect."
        ],
        "examples": [
          {
            "es": "Eran las ocho de la noche.",
            "en": "It was eight at night. (time)"
          },
          {
            "es": "Yo tenía diez años.",
            "en": "I was ten years old. (age)"
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "Which situations usually take the imperfect? (Choose all that apply)",
            "options": [
              "Describing age in the past",
              "An event that happened only once",
              "A childhood habit",
              "Describing the weather"
            ],
            "correctIndexes": [
              0,
              2,
              3
            ],
            "explanation": "Age, weather and childhood habits are background or repeated, so they take the imperfect. An event that happened only once calls for the preterite."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Cuando yo ___ joven, vivía en el campo.",
        "answer": "era",
        "en": "When I [was] young, I lived in the countryside.",
        "explanation": "A stage of life is background: ser in the imperfect, yo era."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence describes a habitual action?",
        "options": [
          "Ayer comí pizza.",
          "Todos los días comía pizza.",
          "De repente comí pizza.",
          "Comí pizza una vez."
        ],
        "correctIndex": 1,
        "explanation": "Todos los días marks a repeated, habitual action, which takes the imperfect: comía. \"Ayer\", \"de repente\" and \"una vez\" mark single, finished events with the preterite comí."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Nosotros ___ a la playa cada verano.",
        "answer": "íbamos",
        "en": "We [used to go] to the beach every summer.",
        "explanation": "Ir is irregular in the imperfect: nosotros íbamos."
      },
      {
        "type": "multi-select",
        "question": "Which verbs are fully irregular in the imperfect? (Choose all that apply)",
        "options": [
          "ser",
          "hablar",
          "ir",
          "ver"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Only ser (era), ir (iba) and ver (veía) are irregular in the imperfect. \"Hablar\" is regular: hablaba."
      },
      {
        "type": "multiple-choice",
        "question": "Which describes an ongoing past situation?",
        "options": [
          "Mi padre trabajaba en un hospital.",
          "Mi padre trabajó ayer.",
          "Mi padre trabaja en un hospital.",
          "Mi padre va a trabajar."
        ],
        "correctIndex": 0,
        "explanation": "Trabajaba = used to work / was working: no clear start or end. Trabajó ayer is one finished day; the others are present and future."
      },
      {
        "type": "multiple-choice",
        "question": "Escribir is a verb you know. \"We used to write letters\" is:",
        "options": [
          "Escribíamos cartas.",
          "Escribábamos cartas.",
          "Escribimos cartas.",
          "Escribiéramos cartas."
        ],
        "correctIndex": 0,
        "explanation": "-Ir verbs take -ía endings: escrib- + -íamos. -Ábamos is only for -ar verbs, escribimos is present/preterite, and escribiéramos is a subjunctive."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "De niño, mi hermano ___ al fútbol todos los días.",
        "answer": "jugaba",
        "en": "As a kid, my brother [used to play] soccer every day.",
        "explanation": "A habit in the past: -aba. Jugó would be one single time."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Siempre ___ mucho calor en agosto.",
        "answer": "hacía",
        "en": "It [was] always very [hot] in August.",
        "explanation": "Weather in the past is background: hacía (imperfect of hacer)."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Mis primos ___ a nuestra casa todos los veranos.",
        "answer": "venían",
        "en": "My cousins [used to come] to our house every summer.",
        "explanation": "Venir is regular in the imperfect (no stem change): venían."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Antes nosotros ___ la televisión por la noche.",
        "answer": "veíamos",
        "altAnswers": [
          "mirábamos"
        ],
        "en": "We [used to watch] TV at night before.",
        "explanation": "Ver is irregular in the imperfect because it keeps its e: veíamos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past habit (used to).",
        "source": "Estudio mucho.",
        "answer": "Estudiaba mucho.",
        "altAnswers": [
          "Yo estudiaba mucho."
        ],
        "explanation": "-Ar imperfect yo: -aba."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past description.",
        "source": "Somos muy amigos.",
        "answer": "Éramos muy amigos.",
        "explanation": "Ser is irregular in the imperfect: nosotros éramos (with an accent)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change to nosotros.",
        "source": "Ella vivía en Bogotá.",
        "answer": "Nosotros vivíamos en Bogotá.",
        "altAnswers": [
          "Vivíamos en Bogotá."
        ],
        "explanation": "-Ir imperfect, nosotros: -íamos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Cuando era pequeño, iva al colegio en bici.",
        "answer": "Cuando era pequeño, iba al colegio en bici.",
        "altAnswers": [
          "Cuando era pequeño, iba a la escuela en bici."
        ],
        "explanation": "The imperfect of ir is spelled with b: iba, ibas, iba... (never v)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "De niños, comiamos mucha fruta.",
        "answer": "De niños, comíamos mucha fruta.",
        "explanation": "Every -er/-ir imperfect form has an accent on the í: comíamos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Cuando tuve diez años, vivía en Lima.",
        "answer": "Cuando tenía diez años, vivía en Lima.",
        "altAnswers": [
          "Cuando yo tenía diez años, vivía en Lima."
        ],
        "explanation": "Age in the past is background, so it takes the imperfect: tenía. Tuve diez años would report a one-off event."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "It was nine at night.",
        "answer": "Eran las nueve de la noche.",
        "explanation": "Time in the past: imperfect of ser, eran (plural for hours above one)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "My grandfather was very tall.",
        "answer": "Mi abuelo era muy alto.",
        "explanation": "Physical description in the past: era."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I was eight years old.",
        "answer": "Tenía ocho años.",
        "explanation": "Age in the past: imperfect of tener."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "You (tú) used to go to school by bus.",
        "answer": "Ibas a la escuela en autobús.",
        "altAnswers": [
          "Ibas al colegio en autobús.",
          "Tú ibas a la escuela en autobús."
        ],
        "explanation": "Ir in the imperfect: ibas."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Cuando",
          "éramos",
          "niños,",
          "vivíamos",
          "cerca",
          "del",
          "mar"
        ],
        "translation": "When we were kids we lived near the sea",
        "explanation": "Éramos (ser) and vivíamos: both imperfect for background."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "My parents were always very happy.",
        "answer": "Mis padres siempre estaban muy contentos.",
        "altAnswers": [
          "Mis padres estaban siempre muy contentos.",
          "Mis padres siempre estaban muy felices.",
          "Mis padres siempre eran muy felices."
        ],
        "explanation": "Emotional state in the past: estaban."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "When I was young, I used to read every night.",
        "answer": "Cuando era joven, leía todas las noches.",
        "altAnswers": [
          "Cuando yo era joven, leía todas las noches.",
          "De joven, leía todas las noches."
        ],
        "explanation": "Era for a stage of life, leía for a repeated habit."
      },
      {
        "type": "speak",
        "prompt": "Answer aloud in Spanish: ¿Cómo era tu vida cuando tenías diez años? (Say where you lived and what you did after school.)",
        "text": "Cuando tenía diez años, vivía en un pueblo y después de clase jugaba con mis amigos.",
        "explanation": "Tenía (age), vivía (situation) and jugaba (habit) are all imperfect: you're describing how life was, not reporting single events."
      }
    ]
  },
  {
    "slug": "imperfect-tense-2",
    "level": "A2",
    "number": 6,
    "title": "The Imperfect Tense, Part 2 of 2",
    "summary": "Read a childhood memory told in the imperfect and learn 30 words for childhood and memories.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The idea: memories are told in the imperfect",
        "body": [
          "When you look back on how life used to be, almost every verb is imperfect: the scene (vivíamos cerca de la playa), the people (ella cocinaba) and the habits (todos los días caminábamos). Nothing is reported as a single finished event, so there's no preterite.",
          "Spanish also has a handy verb for habits: soler + infinitive = to usually do / used to do. Solía ir = I used to go. A woman remembers summers with her grandmother:"
        ],
        "examples": [
          {
            "es": "Cuando era pequeña, pasaba los veranos con mi abuela.",
            "en": "When I was little, I used to spend summers with my grandmother. (era: stage of life; pasaba: habit)"
          },
          {
            "es": "Vivíamos cerca de la playa y todos los días caminábamos por la arena.",
            "en": "We lived near the beach and every day we walked on the sand."
          },
          {
            "es": "Ella cocinaba platos deliciosos y siempre cantaba en la cocina.",
            "en": "She cooked delicious dishes and always sang in the kitchen."
          },
          {
            "es": "Yo la extrañaba mucho cuando volvía a casa en septiembre.",
            "en": "I missed her a lot when I went back home in September. (every year: imperfect)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What was the grandmother doing in the kitchen?",
            "options": [
              "Leía el periódico",
              "Cantaba",
              "Dormía",
              "Trabajaba"
            ],
            "correctIndex": 1,
            "explanation": "The text says \"siempre cantaba en la cocina\": she sang in the kitchen. Reading the paper, sleeping and working aren't mentioned there."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Change it to a childhood memory (used to).",
            "source": "Paso los veranos en la playa.",
            "answer": "Pasaba los veranos en la playa.",
            "altAnswers": [
              "Yo pasaba los veranos en la playa."
            ],
            "explanation": "A memory of a past habit goes in the imperfect: paso → pasaba."
          }
        ]
      },
      {
        "heading": "Vocabulary: childhood and memories, and the families behind them",
        "body": [
          "Thirty words for looking back. Several come in verb-noun families, which lets you guess new words: recordar → el recuerdo (memory), jugar → el juguete (toy), contar → el cuento (story), soñar → el sueño (dream).",
          "Watch the reflexive verbs: mudarse, aburrirse and divertirse keep their pronoun (me mudé, nos divertíamos). Without it, the meaning changes or the sentence is wrong."
        ],
        "examples": [
          {
            "es": "de niño / de niña",
            "en": "as a child"
          },
          {
            "es": "la infancia",
            "en": "childhood"
          },
          {
            "es": "recordar",
            "en": "to remember"
          },
          {
            "es": "el recuerdo",
            "en": "the memory (from recordar)"
          },
          {
            "es": "soñar",
            "en": "to dream"
          },
          {
            "es": "jugar",
            "en": "to play"
          },
          {
            "es": "la muñeca",
            "en": "the doll"
          },
          {
            "es": "el juguete",
            "en": "the toy (from jugar)"
          },
          {
            "es": "el patio",
            "en": "the yard / playground"
          },
          {
            "es": "el barrio",
            "en": "the neighborhood"
          },
          {
            "es": "la escuela primaria",
            "en": "elementary school"
          },
          {
            "es": "el maestro / la maestra",
            "en": "the teacher"
          },
          {
            "es": "el recreo",
            "en": "recess"
          },
          {
            "es": "crecer",
            "en": "to grow up"
          },
          {
            "es": "cambiar",
            "en": "to change"
          },
          {
            "es": "mudarse",
            "en": "to move (house)"
          },
          {
            "es": "extrañar",
            "en": "to miss (someone/something)"
          },
          {
            "es": "la costumbre",
            "en": "the habit / custom"
          },
          {
            "es": "soler",
            "en": "to usually do"
          },
          {
            "es": "aburrirse",
            "en": "to get bored"
          },
          {
            "es": "divertirse",
            "en": "to have fun"
          },
          {
            "es": "imaginar",
            "en": "to imagine"
          },
          {
            "es": "contar cuentos",
            "en": "to tell stories"
          },
          {
            "es": "la abuela",
            "en": "the grandmother"
          },
          {
            "es": "celebrar",
            "en": "to celebrate"
          },
          {
            "es": "el vecino / la vecina",
            "en": "the neighbor"
          },
          {
            "es": "el columpio",
            "en": "the swing"
          },
          {
            "es": "la bicicleta",
            "en": "the bicycle"
          },
          {
            "es": "el helado",
            "en": "the ice cream"
          },
          {
            "es": "travieso",
            "en": "mischievous"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "la infancia",
                "right": "childhood"
              },
              {
                "left": "el recreo",
                "right": "recess"
              },
              {
                "left": "mudarse",
                "right": "to move (house)"
              },
              {
                "left": "extrañar",
                "right": "to miss"
              },
              {
                "left": "soler",
                "right": "to usually do"
              },
              {
                "left": "divertirse",
                "right": "to have fun"
              },
              {
                "left": "el barrio",
                "right": "the neighborhood"
              },
              {
                "left": "crecer",
                "right": "to grow up"
              },
              {
                "left": "el juguete",
                "right": "the toy"
              },
              {
                "left": "contar cuentos",
                "right": "to tell stories"
              }
            ],
            "explanation": "These ten words describe growing up and looking back."
          },
          {
            "type": "multiple-choice",
            "question": "Soñar gives el sueño (dream). Following the family pattern, what does \"el juego\" come from?",
            "options": [
              "jugar (to play): a game",
              "juntar (to join): a group",
              "jugo (juice): a drink",
              "joven (young): youth"
            ],
            "correctIndex": 0,
            "explanation": "Jugar → el juego (game), and also el juguete (toy). Verbs and their nouns share the stem: jug-."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "De",
          "niña,",
          "yo",
          "jugaba",
          "con",
          "mis",
          "primos"
        ],
        "translation": "As a little girl, I used to play with my cousins.",
        "explanation": "Time phrase, subject, verb, company. Jugaba: a childhood habit."
      },
      {
        "type": "multiple-choice",
        "question": "What does \"soler\" mean?",
        "options": [
          "to sell",
          "to usually do",
          "to solve",
          "to be alone"
        ],
        "correctIndex": 1,
        "explanation": "Soler + infinitive means to usually do something: suelo caminar = I usually walk; solía caminar = I used to walk. To sell is vender, to solve is resolver, and to be alone is estar solo."
      },
      {
        "type": "matching",
        "instructions": "Match the infinitive to its yo imperfect form.",
        "pairs": [
          {
            "left": "tener",
            "right": "tenía"
          },
          {
            "left": "ser",
            "right": "era"
          },
          {
            "left": "ir",
            "right": "iba"
          },
          {
            "left": "vivir",
            "right": "vivía"
          },
          {
            "left": "ver",
            "right": "veía"
          }
        ],
        "explanation": "The imperfect is one of the most regular tenses in Spanish: only ser, ir and ver break the pattern."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is a childhood memory, not a single event?",
        "options": [
          "Mi abuela nos contaba cuentos.",
          "Mi abuela nos contó un cuento.",
          "Mi abuela nos cuenta cuentos.",
          "Mi abuela nos va a contar un cuento."
        ],
        "correctIndex": 0,
        "explanation": "Contaba (imperfect) is something she used to do. Contó un cuento reports one time; the others are present and future."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "En el recreo los niños ___ en los columpios.",
        "answer": "jugaban",
        "en": "At recess the children [used to play] on the swings.",
        "explanation": "A habit at school: imperfect, jugaban."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Mi abuela nos ___ cuentos antes de dormir.",
        "answer": "contaba",
        "en": "My grandmother [used to tell] us stories before bed.",
        "explanation": "Contar cuentos, as a habit: contaba."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Yo ___ mucho a mis amigos del barrio.",
        "answer": "extrañaba",
        "en": "I [used to miss] my friends from the neighborhood a lot.",
        "altAnswers": [
          "añoraba"
        ],
        "explanation": "Extrañar for missing someone, as an ongoing feeling: extrañaba."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "De niños, nos ___ mucho en la playa.",
        "answer": "divertíamos",
        "en": "As kids, we [used to have fun] a lot at the beach.",
        "explanation": "Divertirse is reflexive: nos divertíamos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to a past habit with soler.",
        "source": "Mis padres celebran mi cumpleaños en el jardín.",
        "answer": "Mis padres solían celebrar mi cumpleaños en el jardín.",
        "explanation": "Soler in the imperfect (solían) + infinitive = used to. The main verb stays in the infinitive."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to a childhood memory (used to).",
        "source": "Juego con muñecas.",
        "answer": "Jugaba con muñecas.",
        "altAnswers": [
          "Yo jugaba con muñecas.",
          "Solía jugar con muñecas."
        ],
        "explanation": "Jugar, imperfect yo: jugaba."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to a childhood memory.",
        "source": "Mi vecino es muy travieso.",
        "answer": "Mi vecino era muy travieso.",
        "explanation": "A description in a memory: imperfect of ser, era."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Nunca aburría en el recreo.",
        "answer": "Nunca me aburría en el recreo.",
        "explanation": "Aburrirse is reflexive: me aburría. Without me, aburría means \"I bored (someone)\"."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "De niños, solíamos a jugar en el patio.",
        "answer": "De niños, solíamos jugar en el patio.",
        "explanation": "Soler is followed directly by the infinitive, with no a."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Cuando fui pequeño, comía helado todos los días.",
        "answer": "Cuando era pequeño, comía helado todos los días.",
        "altAnswers": [
          "Cuando era pequeña, comía helado todos los días."
        ],
        "explanation": "A stage of life (when I was little) is background: era, not fue."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We used to eat ice cream in the yard.",
        "answer": "Comíamos helado en el patio.",
        "altAnswers": [
          "Solíamos comer helado en el patio."
        ],
        "explanation": "Comer: comíamos; el patio = the yard."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "In elementary school I had a very kind teacher.",
        "answer": "En la escuela primaria tenía una maestra muy amable.",
        "altAnswers": [
          "En la escuela primaria tenía un maestro muy amable."
        ],
        "explanation": "Tenía for an ongoing situation in the past."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "As a child, I used to dream of being a pilot.",
        "answer": "De niño, soñaba con ser piloto.",
        "altAnswers": [
          "De niña, soñaba con ser piloto.",
          "De niño soñaba con ser piloto."
        ],
        "explanation": "Soñar con + infinitive; imperfect soñaba."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "On Sundays we used to ride our bikes around the neighborhood.",
        "answer": "Los domingos andábamos en bicicleta por el barrio.",
        "altAnswers": [
          "Los domingos montábamos en bicicleta por el barrio.",
          "Los domingos andábamos en bici por el barrio.",
          "Los domingos paseábamos en bicicleta por el barrio."
        ],
        "explanation": "A habit: andábamos. Montábamos en bicicleta is also common."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Nunca me aburría en casa de mi abuela.",
        "answer": "I never got bored at my grandmother's house.",
        "altAnswers": [
          "I was never bored at my grandmother's house.",
          "I never used to get bored at my grandmother's house."
        ],
        "explanation": "Aburrirse = to get bored; aburría is the imperfect for a repeated situation."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "When I was little, I remembered all my friends' birthdays.",
        "answer": "Cuando era pequeño, recordaba los cumpleaños de todos mis amigos.",
        "altAnswers": [
          "Cuando era pequeña, recordaba los cumpleaños de todos mis amigos.",
          "Cuando era niño, recordaba los cumpleaños de todos mis amigos.",
          "Cuando era niña, recordaba los cumpleaños de todos mis amigos."
        ],
        "explanation": "Era for the stage of life, recordaba for an ongoing ability."
      },
      {
        "type": "speak",
        "prompt": "Answer aloud in Spanish: ¿Qué solías hacer en verano cuando eras niño o niña?",
        "text": "En verano solía ir a la playa con mi familia y comíamos helado todos los días.",
        "explanation": "Solía + infinitive and the imperfect (comíamos) both describe childhood habits. Any true answer in the imperfect works."
      }
    ]
  },
  {
    "slug": "preterite-vs-imperfect-1",
    "level": "A2",
    "number": 7,
    "title": "Preterite vs. Imperfect, Part 1 of 2",
    "summary": "Learn to choose the right past tense — and combine both in a single story.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: the storyline and the stage set",
        "body": [
          "Spanish makes you decide how you're looking at each past fact. The preterite reports it as a completed whole, a step in the storyline: what happened. The imperfect shows it from the inside, in progress or as a habit, as part of the stage set: how things were.",
          "The same verb can go either way depending on what you mean: Llovía (it was raining: the scene) vs. Llovió toda la noche (it rained all night: a completed fact). English often hides this choice; Spanish shows it in the ending."
        ],
        "examples": [
          {
            "es": "Llovía cuando salí de casa.",
            "en": "It was raining when I left the house. (llovía: scene; salí: event)"
          },
          {
            "es": "Ayer llovió tres horas.",
            "en": "Yesterday it rained for three hours. (a closed, measured event: preterite)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which tense describes the \"background\" of a story?",
            "options": [
              "The preterite",
              "The imperfect",
              "The future",
              "The present"
            ],
            "correctIndex": 1,
            "explanation": "The imperfect describes the setting or background, while the preterite moves the action forward."
          },
          {
            "type": "multiple-choice",
            "question": "\"Mi abuelo trabajó en esa fábrica cuarenta años.\" Why the preterite?",
            "options": [
              "The whole period is presented as finished and measured.",
              "It was a habit.",
              "It describes his personality.",
              "Trabajar has no imperfect."
            ],
            "correctIndex": 0,
            "explanation": "A period with a stated length, seen as a closed whole, takes the preterite. Without the time frame, trabajaba en esa fábrica would describe his situation back then."
          }
        ]
      },
      {
        "heading": "Interrupted actions",
        "body": [
          "A very common pattern: the imperfect describes an action in progress, and the preterite is the action that cuts into it. Ask: which one was already going on? That one is imperfect."
        ],
        "examples": [
          {
            "es": "Yo dormía cuando sonó el teléfono.",
            "en": "I was sleeping when the phone rang. (dormía in progress; sonó interrupts)"
          },
          {
            "es": "Comíamos cuando empezó a llover.",
            "en": "We were eating when it started to rain."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Ella ___ por el parque cuando vio a su amigo.",
            "answer": "caminaba",
            "en": "She [was walking] through the park when she saw her friend.",
            "altAnswers": [
              "estaba caminando"
            ],
            "explanation": "The action in progress (caminar) goes in the imperfect; the interruption (vio) goes in the preterite."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Turn them into one sentence: I was showering when the doorbell rang.",
            "source": "Yo me duché. Sonó el timbre.",
            "answer": "Yo me duchaba cuando sonó el timbre.",
            "altAnswers": [
              "Me duchaba cuando sonó el timbre.",
              "Me estaba duchando cuando sonó el timbre."
            ],
            "explanation": "The shower was already in progress, so it becomes imperfect (me duchaba); the doorbell cuts in (sonó)."
          }
        ]
      },
      {
        "heading": "Signal words",
        "body": [
          "Certain words usually go with one tense, because of what they mean. Preterite (a single, bounded moment): ayer, anoche, una vez, de repente, el año pasado. Imperfect (repetition or ongoing time): siempre, todos los días, de niño, normalmente, mientras."
        ],
        "examples": [
          {
            "es": "Una vez fui a Perú.",
            "en": "I went to Peru once. (one time: preterite)"
          },
          {
            "es": "De niño, iba a Perú cada verano.",
            "en": "As a child, I went to Peru every summer. (repeated: imperfect)"
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "Which words suggest the imperfect? (Choose all that apply)",
            "options": [
              "siempre",
              "de repente",
              "todos los días",
              "mientras"
            ],
            "correctIndexes": [
              0,
              2,
              3
            ],
            "explanation": "Siempre and todos los días mark habits, and mientras marks an action in progress, all imperfect. \"De repente\" (suddenly) marks a single event, which takes the preterite."
          }
        ]
      },
      {
        "heading": "Both together in a story",
        "body": [
          "Most real stories mix both tenses: the imperfect paints the scene, and the preterite moves the plot forward."
        ],
        "examples": [
          {
            "es": "Era una noche fría. Los niños dormían cuando alguien llamó a la puerta.",
            "en": "It was a cold night. The children were sleeping when someone knocked at the door."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "___ las diez de la noche cuando llegó mi hermano.",
            "answer": "Eran",
            "en": "It [was] ten o'clock at night when my brother arrived.",
            "explanation": "Clock time in the past is background, so it is normally in the imperfect: eran."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "___ mucho cuando decidimos salir.",
        "answer": "Llovía",
        "en": "It [was raining] hard when we decided to go out.",
        "altAnswers": [
          "Estaba lloviendo"
        ],
        "explanation": "Ongoing rain in the background takes the imperfect: llovía."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Nosotros ___ rápido porque teníamos prisa.",
        "answer": "comimos",
        "en": "We [ate] quickly because we were in a hurry.",
        "explanation": "Eating quickly is one completed action here, so the preterite: comimos. Teníamos prisa is the background reason."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Yo ___ en la cocina cuando se fue la luz.",
        "answer": "estaba",
        "en": "I [was] in the kitchen when the power went out.",
        "explanation": "Background location: imperfect estaba, not estuve."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Los niños jugaban cuando de repente ___ a llover.",
        "answer": "empezó",
        "en": "The children were playing when suddenly it [started] to rain.",
        "explanation": "The interrupting event is preterite: empezó."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Anoche ___ un libro entero.",
        "answer": "leí",
        "en": "Last night I [read] a whole book.",
        "explanation": "Anoche + a completed action: preterite leí."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Siempre ___ antes de dormir.",
        "answer": "leía",
        "en": "I always [used to read] before going to sleep.",
        "explanation": "Siempre = habit: imperfect leía."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is correct?",
        "options": [
          "Yo tenía veinte años cuando me gradué.",
          "Yo tuve veinte años cuando me gradué.",
          "Yo tenía veinte años cuando me graduaba.",
          "Yo tuve veinte años cuando me graduaba."
        ],
        "correctIndex": 0,
        "explanation": "Age is background description, so the imperfect (tenía), and graduating is a single event, so the preterite (me gradué). \"Tuve veinte años\" makes age an event, and \"me graduaba\" makes the graduation ongoing."
      },
      {
        "type": "multi-select",
        "question": "Which phrases usually go with the preterite? (Choose all that apply)",
        "options": [
          "ayer",
          "siempre",
          "una vez",
          "de repente"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Ayer, una vez and de repente mark single, completed events, so they go with the preterite. \"Siempre\" signals a habit, which usually takes the imperfect."
      },
      {
        "type": "multiple-choice",
        "question": "'Yo ___ en el parque cuando empezó a llover.' (correr)",
        "options": [
          "corría",
          "corrí",
          "corro",
          "corrió"
        ],
        "correctIndex": 0,
        "explanation": "An action in progress when something happened: imperfect corría. Corrí would make the running a finished step, and corrió is él/ella."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Fui a México todos los veranos.",
        "answer": "Iba a México todos los veranos.",
        "altAnswers": [
          "Yo iba a México todos los veranos."
        ],
        "explanation": "Todos los veranos is a repeated habit: imperfect iba, not the one-time fui."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Yo leí cuando llamaste.",
        "answer": "Yo leía cuando llamaste.",
        "altAnswers": [
          "Leía cuando llamaste.",
          "Estaba leyendo cuando llamaste."
        ],
        "explanation": "The reading was in progress when the call cut in: imperfect leía."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Ayer hacía mis deberes en dos horas.",
        "answer": "Ayer hice mis deberes en dos horas.",
        "altAnswers": [
          "Ayer hice los deberes en dos horas."
        ],
        "explanation": "A completed task with a measured time (en dos horas) is a whole event: preterite hice."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past.",
        "source": "Mi tía nos visita cada Navidad.",
        "answer": "Mi tía nos visitaba cada Navidad.",
        "explanation": "A repeated past habit (cada Navidad) → imperfect: visitaba."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Anoche veo una serie entera.",
        "answer": "Anoche vi una serie entera.",
        "explanation": "Anoche + a completed action → preterite: vi (one syllable, no accent)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Turn them into one sentence: we were walking when we saw a dog.",
        "source": "Caminamos por el parque. Vimos un perro.",
        "answer": "Caminábamos por el parque cuando vimos un perro.",
        "altAnswers": [
          "Estábamos caminando por el parque cuando vimos un perro.",
          "Caminábamos por el parque cuando vimos a un perro."
        ],
        "explanation": "The walk was in progress (caminábamos); seeing the dog interrupts it (vimos)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I went to Mexico once.",
        "answer": "Fui a México una vez.",
        "altAnswers": [
          "Una vez fui a México."
        ],
        "explanation": "Una vez = one completed event: preterite fui."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "She was twenty when she moved to Mexico.",
        "answer": "Tenía veinte años cuando se mudó a México.",
        "altAnswers": [
          "Ella tenía veinte años cuando se mudó a México."
        ],
        "explanation": "Age = background (tenía); moving = event (se mudó)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Last year we lived in Chile for six months.",
        "answer": "El año pasado vivimos seis meses en Chile.",
        "altAnswers": [
          "El año pasado vivimos en Chile seis meses.",
          "El año pasado vivimos en Chile durante seis meses."
        ],
        "explanation": "A closed period with a clear end: preterite vivimos."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "___ mucho frío cuando salimos del cine.",
        "answer": "Hacía",
        "en": "[It was] very [cold] when we left the movie theater.",
        "explanation": "Weather as background: hacía."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Era",
          "tarde",
          "y",
          "todos",
          "dormían",
          "cuando",
          "sonó",
          "el",
          "teléfono"
        ],
        "translation": "It was late and everyone was sleeping when the phone rang",
        "explanation": "Era and dormían set the scene; sonó is the event."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "It was a sunny day, so we went to the beach.",
        "answer": "Era un día de sol, así que fuimos a la playa.",
        "altAnswers": [
          "Hacía sol, así que fuimos a la playa.",
          "Era un día soleado, así que fuimos a la playa."
        ],
        "explanation": "Era (description) + fuimos (completed action)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "My father was tired, but he cooked dinner for everyone.",
        "answer": "Mi padre estaba cansado, pero preparó la cena para todos.",
        "altAnswers": [
          "Mi padre estaba cansado, pero cocinó la cena para todos.",
          "Mi padre estaba cansado, pero hizo la cena para todos."
        ],
        "explanation": "Estaba cansado = state; preparó = completed action."
      },
      {
        "type": "speak",
        "prompt": "Tell it aloud in Spanish: It was midnight, I was watching a movie, and suddenly the lights went out.",
        "text": "Era medianoche, yo veía una película y de repente se fue la luz.",
        "explanation": "Era and veía set the scene (imperfect); de repente se fue la luz is the event that breaks in (preterite)."
      }
    ]
  },
  {
    "slug": "preterite-vs-imperfect-2",
    "level": "A2",
    "number": 8,
    "title": "Preterite vs. Imperfect, Part 2 of 2",
    "summary": "Follow a short story that mixes the preterite and imperfect, and learn 30 weather and season words for setting the scene.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The idea: the scene in the imperfect, the plot in the preterite",
        "body": [
          "A good story alternates the two tenses on purpose. The imperfect sets the stage (it was a normal day, I was walking, the dog was scared); the preterite moves the plot (I saw, I went up, I found). If you deleted every preterite, nothing would happen; if you deleted every imperfect, you'd have a list with no scenery.",
          "A man tells a story about an unforgettable day. Notice which verbs paint and which ones push."
        ],
        "examples": [
          {
            "es": "Era un día normal. Yo caminaba al trabajo cuando vi algo extraño en la calle.",
            "en": "It was a normal day. I was walking to work when I saw something strange in the street. (era, caminaba: scene; vi: plot)"
          },
          {
            "es": "Un perro pequeño corría solo, sin dueño a la vista.",
            "en": "A small dog was running alone, with no owner in sight. (in progress)"
          },
          {
            "es": "Me acerqué despacio y el perro me miró. Tenía mucho miedo.",
            "en": "I went up to it slowly and the dog looked at me. It was very scared. (two events, then a feeling)"
          },
          {
            "es": "Al final, encontré a su dueña dos calles más adelante. ¡Qué alivio sentí!",
            "en": "In the end, I found its owner two streets further on. What a relief I felt! (al final: plot)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Why did the man approach the dog slowly?",
            "options": [
              "Porque tenía prisa",
              "Porque el perro tenía miedo",
              "Porque llovía",
              "Porque era de noche"
            ],
            "correctIndex": 1,
            "explanation": "The text says the dog \"tenía mucho miedo\", so the man approached slowly. He wasn't in a hurry, and rain and night aren't the reason given."
          },
          {
            "type": "multiple-choice",
            "question": "In the dog story, which tense is used in \"el perro corría solo\"?",
            "options": [
              "Preterite",
              "Imperfect",
              "Future",
              "Present"
            ],
            "correctIndex": 1,
            "explanation": "Corría describes an action in progress with no end point, so it's the imperfect. The preterite would be corrió, the future correrá and the present corre."
          }
        ]
      },
      {
        "heading": "Vocabulary: weather and seasons, and how Spanish builds weather phrases",
        "body": [
          "Thirty words for setting a scene. Weather follows three patterns: hacer + a noun (hace sol, hace calor, hace viento), estar + an adjective (está nublado, está despejado), or a verb of its own (llueve, nieva). Each verb has its noun: llover → la lluvia, nevar → la nieve.",
          "In a story, weather is almost always background, so it goes in the imperfect: hacía frío, estaba nublado, llovía."
        ],
        "examples": [
          {
            "es": "el clima",
            "en": "the climate"
          },
          {
            "es": "hacer sol",
            "en": "to be sunny (hacer + noun)"
          },
          {
            "es": "hacer calor",
            "en": "to be hot"
          },
          {
            "es": "hacer frío",
            "en": "to be cold"
          },
          {
            "es": "hacer viento",
            "en": "to be windy"
          },
          {
            "es": "llover",
            "en": "to rain"
          },
          {
            "es": "la lluvia",
            "en": "the rain (from llover)"
          },
          {
            "es": "nevar",
            "en": "to snow"
          },
          {
            "es": "la nieve",
            "en": "the snow (from nevar)"
          },
          {
            "es": "la tormenta",
            "en": "the storm"
          },
          {
            "es": "el trueno",
            "en": "the thunder"
          },
          {
            "es": "el relámpago",
            "en": "the lightning"
          },
          {
            "es": "la nube",
            "en": "the cloud"
          },
          {
            "es": "nublado",
            "en": "cloudy (estar + adjective; from nube)"
          },
          {
            "es": "despejado",
            "en": "clear (sky)"
          },
          {
            "es": "húmedo",
            "en": "humid"
          },
          {
            "es": "seco",
            "en": "dry"
          },
          {
            "es": "la primavera",
            "en": "spring"
          },
          {
            "es": "el verano",
            "en": "summer"
          },
          {
            "es": "el otoño",
            "en": "autumn"
          },
          {
            "es": "el invierno",
            "en": "winter"
          },
          {
            "es": "el pronóstico",
            "en": "the forecast"
          },
          {
            "es": "los grados",
            "en": "the degrees"
          },
          {
            "es": "la temperatura",
            "en": "the temperature"
          },
          {
            "es": "el paraguas",
            "en": "the umbrella"
          },
          {
            "es": "el arcoíris",
            "en": "the rainbow"
          },
          {
            "es": "la sombra",
            "en": "the shade"
          },
          {
            "es": "el hielo",
            "en": "the ice"
          },
          {
            "es": "la ola de calor",
            "en": "the heat wave"
          },
          {
            "es": "empapado",
            "en": "soaked"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "el pronóstico",
                "right": "the forecast"
              },
              {
                "left": "nublado",
                "right": "cloudy"
              },
              {
                "left": "despejado",
                "right": "clear (sky)"
              },
              {
                "left": "húmedo",
                "right": "humid"
              },
              {
                "left": "el trueno",
                "right": "the thunder"
              },
              {
                "left": "el relámpago",
                "right": "the lightning"
              },
              {
                "left": "la tormenta",
                "right": "the storm"
              },
              {
                "left": "los grados",
                "right": "the degrees"
              },
              {
                "left": "el paraguas",
                "right": "the umbrella"
              },
              {
                "left": "hacer viento",
                "right": "to be windy"
              }
            ],
            "explanation": "These ten weather words often appear in imperfect-tense scene-setting."
          },
          {
            "type": "multiple-choice",
            "question": "Fresco means \"cool\" (a noun-like weather word, like frío). How do you say \"It was cool\" in a story?",
            "options": [
              "Hacía fresco.",
              "Estaba fresco.",
              "Era fresco.",
              "Hizo fresco ayer a las tres."
            ],
            "correctIndex": 0,
            "explanation": "Fresco works like frío and calor: hacer + the word. In a story it's background, so the imperfect: hacía fresco."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Hacía",
          "mucho",
          "frío",
          "cuando",
          "llegamos",
          "al",
          "pueblo"
        ],
        "translation": "It was very cold when we arrived at the town.",
        "explanation": "Imperfect (hacía) for the background, preterite (llegamos) for the single event."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Yo leía un libro cuando se fue la luz.",
        "answer": "I was reading a book when the power went out.",
        "explanation": "Leía (imperfect, ongoing) is interrupted by se fue (preterite, sudden event)."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "___ mucho viento cuando salimos.",
        "answer": "Hacía",
        "en": "[It was] very windy when we went out.",
        "explanation": "Wind is hacer + noun, and it's the background (imperfect); salimos is the event. Don't say hizo."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Llovía cuando ___ la tormenta.",
        "answer": "empezó",
        "en": "It was raining when the storm [started].",
        "explanation": "The start of the storm is a single event, so preterite empezó; empezaba would make it background."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Cuando llegamos a la playa, el cielo ___ despejado.",
        "answer": "estaba",
        "en": "When we arrived at the beach, the sky [was] clear.",
        "explanation": "Despejado is an adjective, so estar; it's the scene around llegamos, so imperfect estaba."
      },
      {
        "type": "multiple-choice",
        "question": "«Cuando salí del cine, ___ mucho.» (It was raining a lot.)",
        "options": [
          "llovía",
          "llovió",
          "lluvia",
          "llueve"
        ],
        "correctIndex": 0,
        "explanation": "The rain is what was going on when you came out: background, so imperfect llovía. Lluvia is the noun (the rain), not a verb."
      },
      {
        "type": "multiple-choice",
        "question": "Which is the natural way to say \"It was cloudy\"?",
        "options": [
          "Estaba nublado.",
          "Hacía nublado.",
          "Era nublado.",
          "Hacía nubes."
        ],
        "correctIndex": 0,
        "explanation": "Nublado is an adjective, so it goes with estar: estaba nublado. Hacer goes with nouns (hacía sol, hacía viento)."
      },
      {
        "type": "multi-select",
        "question": "Which phrases describe the weather correctly?",
        "options": [
          "Hacía sol.",
          "Estaba despejado.",
          "Hacía nubes.",
          "Nevaba."
        ],
        "correctIndexes": [
          0,
          1,
          3
        ],
        "explanation": "Sol is a noun (hacer + noun), despejado is an adjective (estar + adjective), and nevar is a weather verb on its own. Nubes is a noun, but Spanish does not say \"hacer nubes\": use estaba nublado or había nubes."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past (set the scene).",
        "source": "Hace sol y mucho calor.",
        "answer": "Hacía sol y mucho calor.",
        "altAnswers": [
          "Hacía sol y hacía mucho calor."
        ],
        "explanation": "Weather in a story is background: hace → hacía."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past (set the scene).",
        "source": "Nieva en las montañas.",
        "answer": "Nevaba en las montañas.",
        "altAnswers": [
          "Estaba nevando en las montañas."
        ],
        "explanation": "Weather that sets the scene goes in the imperfect: nevaba, not nevó."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Turn them into one sentence with \"así que\" (so).",
        "source": "Estaba nublado. Tomé mi paraguas.",
        "answer": "Estaba nublado, así que tomé mi paraguas.",
        "altAnswers": [
          "Estaba nublado y tomé mi paraguas.",
          "Como estaba nublado, tomé mi paraguas.",
          "Estaba nublado, así que cogí mi paraguas.",
          "Estaba nublado, así que llevé mi paraguas."
        ],
        "explanation": "The scene (estaba nublado, imperfect) is the reason for the action (tomé, preterite)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "El cielo estuvo nublado cuando salimos.",
        "answer": "El cielo estaba nublado cuando salimos.",
        "explanation": "A description of the sky is the background to salimos: estaba, not estuvo."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "De repente oíamos un trueno.",
        "answer": "De repente oímos un trueno.",
        "altAnswers": [
          "De pronto oímos un trueno.",
          "De repente escuchamos un trueno."
        ],
        "explanation": "De repente marks one sudden event, so the preterite: oímos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Hizo nublado todo el día.",
        "answer": "Estuvo nublado todo el día.",
        "altAnswers": [
          "Estaba nublado todo el día."
        ],
        "explanation": "Nublado is an adjective, so it takes estar. Here todo el día presents the day as a closed whole, so the preterite estuvo is right."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We were in the shade because it was very hot.",
        "answer": "Estábamos a la sombra porque hacía mucho calor.",
        "altAnswers": [
          "Estábamos en la sombra porque hacía mucho calor."
        ],
        "explanation": "Both verbs describe the situation, not events, so both are imperfect."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "After the storm, we saw a rainbow.",
        "answer": "Después de la tormenta, vimos un arcoíris.",
        "explanation": "Seeing the rainbow is a single completed event, so preterite vimos, not veíamos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Every winter there was ice on the streets.",
        "answer": "Cada invierno había hielo en las calles.",
        "altAnswers": [
          "Todos los inviernos había hielo en las calles."
        ],
        "explanation": "Cada invierno signals a repeated situation, so imperfect había."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "It was raining when I left work, and I got home soaked.",
        "answer": "Llovía cuando salí del trabajo y llegué a casa empapado.",
        "altAnswers": [
          "Llovía cuando salí del trabajo y llegué a casa empapada.",
          "Estaba lloviendo cuando salí del trabajo y llegué a casa empapado.",
          "Estaba lloviendo cuando salí del trabajo y llegué a casa empapada."
        ],
        "explanation": "Llovía is the background; salí and llegué are the events. Empapado agrees with the speaker."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Hacía",
          "calor",
          "y",
          "no",
          "había",
          "nubes",
          "en",
          "el",
          "cielo"
        ],
        "translation": "It was hot and there were no clouds in the sky",
        "explanation": "Hacía and había both describe the scene, so both are imperfect."
      },
      {
        "type": "speak",
        "prompt": "Start a story aloud in Spanish: It was a cold autumn night, it was raining, and suddenly someone knocked on the door.",
        "text": "Era una noche fría de otoño, llovía y de repente alguien llamó a la puerta.",
        "explanation": "Era and llovía set the scene (imperfect); de repente alguien llamó moves the plot (preterite)."
      }
    ]
  },
  {
    "slug": "preterite-vs-imperfect-mastery-check",
    "level": "A2",
    "number": 9,
    "title": "Mastery Check: Preterite vs. Imperfect",
    "summary": "A focused test that pushes you to choose correctly between the preterite and imperfect — including irregular imperfects, key time markers, and meaning-changing verbs — across fresh narrative contexts.",
    "duration": "10 min",
    "sections": [],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Which sentence correctly uses the \"interrupted action in progress\" pattern?",
        "options": [
          "Yo estudiaba cuando mis padres llegaron a casa.",
          "Yo estudié cuando mis padres llegaban a casa.",
          "Yo estudiaba cuando mis padres llegaban a casa.",
          "Yo estudié cuando mis padres llegaron a casa."
        ],
        "correctIndex": 0,
        "explanation": "The action in progress takes the imperfect (estudiaba), and the event that interrupts it takes the preterite (llegaron). The other options put the arrival in the imperfect or make studying a completed event."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "___ un sábado de verano y hacía mucho calor.",
        "answer": "Era",
        "en": "It [was] a summer Saturday and it was very hot.",
        "explanation": "ser → era: imperfect, 3rd singular (setting). Ser describing the day sets the background of the story, so it takes the imperfect: era."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "El cielo ___ despejado cuando salimos de casa.",
        "answer": "estaba",
        "en": "The sky [was] clear when we left the house.",
        "explanation": "estar → estaba: imperfect, él (el cielo). Describing the sky is part of the background scene, so the imperfect: estaba."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Mis amigos y yo ___ por la playa cuando el cielo se puso gris.",
        "answer": "caminábamos",
        "en": "My friends and I [were walking] along the beach when the sky turned gray.",
        "explanation": "caminar → caminábamos: imperfect, nosotros. The walk was in progress when another event (the sky turning gray) interrupted it, so the imperfect."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "De repente ___ a llover fuerte.",
        "answer": "empezó",
        "en": "Suddenly it [started] to rain hard.",
        "explanation": "empezar → empezó: preterite, 3rd singular. De repente signals a sudden, one-off action, so the preterite."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Todos nosotros ___ a buscar refugio.",
        "answer": "corrimos",
        "en": "All of us [ran] to find shelter.",
        "explanation": "correr → corrimos: preterite, nosotros. Running for shelter is one quick, completed reaction, so the preterite."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Nos reímos mucho después, porque nadie tenía paraguas.",
        "answer": "We laughed a lot afterward, because nobody had an umbrella.",
        "explanation": "Nos reímos (preterite) is the one-off reaction; tenía (imperfect) describes the background situation (nobody had an umbrella)."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is correct?",
        "options": [
          "Mi abuelo tenía ochenta años cuando aprendió a nadar.",
          "Mi abuelo tuvo ochenta años cuando aprendió a nadar.",
          "Mi abuelo tenía ochenta años cuando aprendía a nadar.",
          "Mi abuelo tuvo ochenta años cuando aprendía a nadar."
        ],
        "correctIndex": 0,
        "explanation": "Age is always background in the past, so the imperfect (tenía), and learning to swim is a one-time achievement, so the preterite (aprendió). \"Tuvo ochenta años\" and \"aprendía\" swap those roles."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence means that two people met for the first time at a party?",
        "options": [
          "Ana y Luis se conocían en una fiesta.",
          "Ana y Luis se conocieron en una fiesta.",
          "Ana y Luis se conocen en una fiesta.",
          "Ana y Luis se van a conocer en una fiesta."
        ],
        "correctIndex": 1,
        "explanation": "Conocer in the preterite (se conocieron) means they met for the first time. \"Se conocían\" means they already knew each other, \"se conocen\" is present, and \"se van a conocer\" is future."
      },
      {
        "type": "multi-select",
        "question": "Which expressions usually signal the preterite? (Choose all that apply)",
        "options": [
          "el mes pasado",
          "constantemente",
          "de repente",
          "cada verano"
        ],
        "correctIndexes": [
          0,
          2
        ],
        "explanation": "El mes pasado and de repente mark single, completed events, so the preterite. Constantemente and cada verano describe habits and go with the imperfect."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Nosotros",
          "esperábamos",
          "el",
          "autobús",
          "cuando",
          "empezó",
          "a",
          "nevar"
        ],
        "translation": "We were waiting for the bus when it started to snow.",
        "explanation": "Imperfect (esperábamos) for the action in progress; preterite (empezó) for the interruption."
      },
      {
        "type": "matching",
        "instructions": "Match each time expression to the tense it usually signals.",
        "pairs": [
          {
            "left": "todos los veranos",
            "right": "imperfect (habit)"
          },
          {
            "left": "anoche",
            "right": "preterite (single event)"
          },
          {
            "left": "mientras",
            "right": "imperfect (action in progress)"
          },
          {
            "left": "de pronto",
            "right": "preterite (sudden event)"
          },
          {
            "left": "normalmente",
            "right": "imperfect (routine)"
          }
        ],
        "explanation": "Recognizing these signal words helps you choose the right tense quickly."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "De niña, yo ___ dibujos animados todos los sábados.",
        "answer": "veía",
        "en": "As a girl, I [used to watch] cartoons every Saturday.",
        "altAnswers": [
          "miraba"
        ],
        "explanation": "ver → veía: imperfect, yo. Ver is one of only three irregular imperfects (with ser and ir): veía, veías, veía, veíamos..."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Antes, nosotros ___ a la playa cada verano, pero el año pasado no fuimos.",
        "answer": "íbamos",
        "en": "Before, we [used to go] to the beach every summer, but last year we didn't go.",
        "explanation": "ir → íbamos: imperfect, nosotros. Ir is irregular in the imperfect (iba, ibas, iba, íbamos...); here it describes a past habit, in contrast with the one-time fuimos (preterite)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "It was midnight when the phone rang.",
        "answer": "Era medianoche cuando sonó el teléfono.",
        "altAnswers": [
          "Eran las doce de la noche cuando sonó el teléfono."
        ],
        "explanation": "Clock time in the past is background, so the imperfect (era); the phone ringing is a one-off event, so the preterite (sonó)."
      },
      {
        "type": "multiple-choice",
        "question": "Cuando leí la carta, ___ (saber) la verdad por primera vez. (When I read the letter, I found out the truth for the first time.)",
        "options": [
          "sabía",
          "supe",
          "sabré",
          "sé"
        ],
        "correctIndex": 1,
        "explanation": "Saber in the preterite (supe) means found out; the imperfect (sabía) would mean you already knew."
      },
      {
        "type": "multi-select",
        "question": "Which sentences use the preterite and imperfect correctly? (Choose all that apply)",
        "options": [
          "Mientras cocinaba, sonó el timbre.",
          "Mientras cociné, sonó el timbre.",
          "Eran las tres cuando llegamos.",
          "Fueron las tres cuando llegábamos."
        ],
        "correctIndexes": [
          0,
          2
        ],
        "explanation": "An action in progress (cocinaba) and clock time (eran) are background, so imperfect; the doorbell and the arrival are events (sonó, llegamos). \"Mientras cociné\" and \"Fueron las tres\" put background in the preterite."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "De niño, mi hermano ___ al fútbol todos los días.",
        "answer": "jugaba",
        "en": "As a child, my brother [played] football every day.",
        "explanation": "A childhood habit: imperfect, not jugó."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Anoche ___ un ruido extraño y no dormí.",
        "answer": "oí",
        "en": "Last night I [heard] a strange noise and didn't sleep.",
        "altAnswers": [
          "escuché"
        ],
        "explanation": "Anoche = one completed event: preterite oí, not oía."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change \"cada día\" to \"el domingo pasado\".",
        "source": "Cada día mi abuela preparaba el almuerzo.",
        "answer": "El domingo pasado mi abuela preparó el almuerzo.",
        "altAnswers": [
          "Mi abuela preparó el almuerzo el domingo pasado."
        ],
        "explanation": "El domingo pasado is one occasion, so the habit becomes a single event: preparaba → preparó."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the past: the reading was interrupted.",
        "source": "Leo el periódico cuando llega mi hijo.",
        "answer": "Leía el periódico cuando llegó mi hijo.",
        "altAnswers": [
          "Estaba leyendo el periódico cuando llegó mi hijo.",
          "Leía el periódico cuando mi hijo llegó."
        ],
        "explanation": "In the past, the reading is the action in progress (imperfect leía) and the son's arrival interrupts it (preterite llegó)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it so they met for the first time last year.",
        "source": "Mis padres ya se conocían.",
        "answer": "Mis padres se conocieron el año pasado.",
        "altAnswers": [
          "El año pasado mis padres se conocieron."
        ],
        "explanation": "Conocer in the preterite means met for the first time: se conocían (already knew each other) → se conocieron."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Cuando tenía diez años, me rompía el brazo.",
        "answer": "Cuando tenía diez años, me rompí el brazo.",
        "explanation": "Age is background (tenía), but breaking an arm is one event: preterite me rompí."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Fue de noche y las calles estuvieron vacías.",
        "answer": "Era de noche y las calles estaban vacías.",
        "explanation": "Time of day and what the streets looked like are the scene: imperfect era and estaban."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Los niños jugaban en el parque cuando de repente empezaba a llover.",
        "answer": "Los niños jugaban en el parque cuando de repente empezó a llover.",
        "explanation": "De repente marks a sudden single event: preterite empezó. Jugaban is right: it was in progress."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "While she was studying, her phone rang three times.",
        "answer": "Mientras estudiaba, su teléfono sonó tres veces.",
        "altAnswers": [
          "Mientras estudiaba, sonó su teléfono tres veces.",
          "Mientras estaba estudiando, su teléfono sonó tres veces."
        ],
        "explanation": "Mientras + ongoing action (imperfect); the counted rings are completed events (preterite)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "When I was young, I lived in a small town.",
        "answer": "Cuando era joven, vivía en un pueblo pequeño.",
        "altAnswers": [
          "Cuando era joven, vivía en un pueblo.",
          "De joven, vivía en un pueblo pequeño.",
          "Cuando era joven, vivía en una ciudad pequeña."
        ],
        "explanation": "A stage of life and where you lived then are background: era and vivía, both imperfect."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "La casa de mis abuelos ___ vieja pero muy bonita.",
        "answer": "era",
        "en": "My grandparents' house [was] old but very pretty.",
        "explanation": "Description of a place: imperfect era, not fue."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "When I found out the news, I was at work.",
        "answer": "Cuando supe la noticia, estaba en el trabajo.",
        "altAnswers": [
          "Cuando supe la noticia, estaba trabajando."
        ],
        "explanation": "Supe = found out (one moment); estaba describes where you were."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "The children were sleeping when the storm began.",
        "answer": "Los niños dormían cuando empezó la tormenta.",
        "altAnswers": [
          "Los niños estaban durmiendo cuando empezó la tormenta.",
          "Los niños dormían cuando la tormenta empezó."
        ],
        "explanation": "Ongoing action (dormían) interrupted by an event (empezó)."
      },
      {
        "type": "multiple-choice",
        "question": "«Mi hermana no ___ venir a la fiesta.» (She refused to come.)",
        "options": [
          "quiso",
          "quería",
          "supo",
          "conoció"
        ],
        "correctIndex": 0,
        "explanation": "No quiso (preterite) = refused on that occasion; no quería would only describe not wanting to."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Hacía",
          "sol,",
          "así",
          "que",
          "fuimos",
          "a",
          "la",
          "playa"
        ],
        "translation": "It was sunny, so we went to the beach",
        "explanation": "Background weather (hacía) leads to a completed action (fuimos)."
      },
      {
        "type": "speak",
        "prompt": "Tell it aloud in Spanish: It was late and I was tired, but suddenly my best friend called me.",
        "text": "Era tarde y estaba cansado, pero de repente me llamó mi mejor amigo.",
        "explanation": "Era tarde and estaba cansado set the scene (imperfect); de repente me llamó is the event (preterite). Cansada and mi mejor amiga also work."
      }
    ]
  },
  {
    "slug": "direct-object-pronouns-1",
    "level": "A2",
    "number": 10,
    "title": "Direct Object Pronouns, Part 1 of 2",
    "summary": "Stop repeating nouns: replace them with lo, la, los, las (and me, te, nos for people talking to each other) and put the pronoun in the right place.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: the pronoun copies the noun",
        "body": [
          "The direct object receives the action: it answers \"what?\" or \"whom?\" (Compro el libro: what do I buy? el libro). Once it's been mentioned, Spanish replaces it with a short pronoun instead of repeating it.",
          "Why there are four forms for English \"it / them\": the pronoun copies the gender and number of the noun it replaces, so the listener knows which noun you mean. El libro → lo, la película → la, los zapatos → los, las llaves → las. Follow the noun's article, not its meaning: a film is la película, so \"it\" is la."
        ],
        "examples": [
          {
            "es": "¿El libro? Lo compro mañana.",
            "en": "The book? I'll buy it tomorrow. (el libro → lo)"
          },
          {
            "es": "¿La película? La vemos esta noche.",
            "en": "The film? We're watching it tonight. (película is feminine → la, even for \"it\")"
          },
          {
            "es": "¿Los zapatos? No los tengo.",
            "en": "The shoes? I don't have them. (masculine plural → los)"
          },
          {
            "es": "¿Ves a María? Sí, la veo.",
            "en": "Do you see María? Yes, I see her. (people too: María → la)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Replace the direct object with the correct pronoun.",
            "sentence": "¿Compraste las entradas? Sí, ___ compré.",
            "answer": "las",
            "explanation": "Las entradas is feminine plural, so the pronoun is las. Los would point to a masculine noun."
          },
          {
            "type": "fill-blank",
            "prompt": "Replace the direct object with the correct pronoun.",
            "sentence": "¿Tienes el mapa? Sí, ___ tengo.",
            "answer": "lo",
            "explanation": "Follow the article: el mapa is masculine even though it ends in -a, so lo, not la."
          }
        ]
      },
      {
        "heading": "People: me, te, nos, os",
        "body": [
          "For people in the conversation there's one form each, the same for men and women: me (me), te (you), nos (us), os (you all, Spain). For him, her and them use lo, la, los, las, just like for things.",
          "In Latin America os isn't used: you all is los / las (Los veo mañana = I'll see you all tomorrow)."
        ],
        "examples": [
          {
            "es": "Mi madre me llama todos los días.",
            "en": "My mother calls me every day."
          },
          {
            "es": "¿Nos ves desde ahí?",
            "en": "Can you see us from there?"
          },
          {
            "es": "Te quiero mucho.",
            "en": "I love you very much."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"My friends visit us on Sundays.\"",
            "options": [
              "Mis amigos nos visitan los domingos.",
              "Mis amigos visitan nos los domingos.",
              "Mis amigos los visitan los domingos.",
              "Mis amigos nosotros visitan los domingos."
            ],
            "correctIndex": 0,
            "explanation": "Us as a direct object is nos, placed before the verb. \"Visitan nos\" puts it after, \"los\" would mean them, and nosotros is a subject pronoun, never an object."
          }
        ]
      },
      {
        "heading": "Placement: before conjugated verbs",
        "body": [
          "Object pronouns are unstressed little words that lean on the verb, so they go right before a conjugated verb, the opposite of English (\"I see it\" → Lo veo). No goes in front of the whole block: no + pronoun + verb."
        ],
        "examples": [
          {
            "es": "Lo necesito ahora.",
            "en": "I need it now."
          },
          {
            "es": "No la conozco.",
            "en": "I don't know her. (no + la + verb)"
          },
          {
            "es": "¿Las llaves? Las dejé en la mesa.",
            "en": "The keys? I left them on the table. (same place in the past)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"I don't see them.\" (los niños)",
            "options": [
              "No los veo.",
              "No veo los.",
              "Los no veo.",
              "No veo ellos."
            ],
            "correctIndex": 0,
            "explanation": "No + pronoun + conjugated verb: no los veo. \"No veo los\" puts the pronoun after the verb, \"Los no veo\" splits no from the verb, and ellos is a subject pronoun, not an object."
          }
        ]
      },
      {
        "heading": "Placement: infinitives and gerunds",
        "body": [
          "With an infinitive (-ar/-er/-ir) or a gerund (-ando/-iendo), the pronoun has two homes: attached to the end, or in front of the conjugated verb. Both are correct. Attaching to a gerund adds a syllable, so it needs a written accent to keep the stress: leyendo → leyéndolo."
        ],
        "examples": [
          {
            "es": "Voy a comprarlo. / Lo voy a comprar.",
            "en": "I'm going to buy it."
          },
          {
            "es": "Estoy leyéndolo. / Lo estoy leyendo.",
            "en": "I'm reading it. (attached: written accent on -yén-)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Rewrite the sentence using the pronoun.",
            "sentence": "Voy a llamar a mis padres. → Voy a ___.",
            "answer": "llamarlos",
            "explanation": "With an infinitive, the pronoun can attach to the end: llamarlos (mis padres is masculine plural → los)."
          },
          {
            "type": "fill-blank",
            "prompt": "Put the pronoun in front instead.",
            "sentence": "Estamos esperando el autobús. → ___ estamos esperando.",
            "answer": "Lo",
            "explanation": "El autobús → lo. In front of estar it's a separate word and the gerund keeps its plain spelling: lo estamos esperando (= estamos esperándolo)."
          }
        ]
      },
      {
        "heading": "Put it into practice",
        "body": [
          "Una clienta y un vendedor hablan en una tienda de ropa. Watch how each pronoun matches the item."
        ],
        "examples": [
          {
            "es": "¿Tiene esta camisa en talla mediana?",
            "en": "Do you have this shirt in medium?"
          },
          {
            "es": "Sí, la tenemos. ¿La quiere probar?",
            "en": "Yes, we have it. Would you like to try it on?"
          },
          {
            "es": "Sí, por favor. También busco unos zapatos negros.",
            "en": "Yes, please. I'm also looking for some black shoes."
          },
          {
            "es": "Los tenemos en la sección de allá. ¿Quiere verlos?",
            "en": "We have them in the section over there. Would you like to see them?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which pronoun replaces \"esta camisa\"?",
            "options": [
              "lo",
              "la",
              "los",
              "las"
            ],
            "correctIndex": 1,
            "explanation": "Camisa is feminine singular, so it's replaced by la. \"Lo\" is masculine, and \"los\" and \"las\" are plural."
          },
          {
            "type": "multiple-choice",
            "question": "The shirt fits. The customer decides to buy it. What does she say?",
            "options": [
              "La compro.",
              "Lo compro.",
              "Compro la.",
              "Las compro."
            ],
            "correctIndex": 0,
            "explanation": "La camisa → la, before the verb: la compro. Lo is masculine, \"compro la\" puts the pronoun after a conjugated verb, and las is plural."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Replace the direct object.",
        "sentence": "¿Ves la tienda? Sí, ___ veo.",
        "answer": "la",
        "explanation": "La tienda is feminine singular: la, before veo."
      },
      {
        "type": "multiple-choice",
        "question": "Which one is correct?",
        "options": [
          "Voy a comprarlos.",
          "Voy comprarlos a.",
          "Los voy a comprarlos.",
          "A comprarlos voy."
        ],
        "correctIndex": 0,
        "explanation": "The pronoun can attach to the infinitive: voy a comprarlos (or go before voy: los voy a comprar). \"Voy comprarlos a\" misplaces a, \"Los voy a comprarlos\" doubles the pronoun, and \"A comprarlos voy\" scrambles the order."
      },
      {
        "type": "fill-blank",
        "prompt": "Replace the direct object.",
        "sentence": "¿Tienes los boletos? No, no ___ tengo.",
        "answer": "los",
        "explanation": "Los boletos is masculine plural: los, between no and the verb."
      },
      {
        "type": "multi-select",
        "question": "Which pronouns are feminine? (Choose all that apply)",
        "options": [
          "lo",
          "la",
          "los",
          "las"
        ],
        "correctIndexes": [
          1,
          3
        ],
        "explanation": "La (singular) and las (plural) are the feminine direct object pronouns. \"Lo\" and \"los\" are masculine."
      }
    ]
  },
  {
    "slug": "direct-object-pronouns-2",
    "level": "A2",
    "number": 11,
    "title": "Direct Object Pronouns, Part 2 of 2",
    "summary": "Learn 30 shopping words and practice replacing them with lo, la, los and las.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: learn the article, get the pronoun free",
        "body": [
          "Remember the rule: lo, la, los, las copy the gender and number of the noun they replace, and go before a conjugated verb (or attach to an infinitive). So learn every shopping noun with its article: el recibo → lo tengo, la tarjeta → la tengo, los descuentos → los busco.",
          "A pattern that unlocks new words: -dor / -dora added to a verb stem names who or what does the action. Vender → el vendedor (the one who sells), probar → el probador (where you try on), mostrar → el mostrador (where things are shown). The noun follows the article for the pronoun: ¿El probador? Lo busco."
        ],
        "examples": [
          {
            "es": "¿El recibo? Lo tengo en la bolsa.",
            "en": "The receipt? I have it in the bag. (el recibo → lo)"
          },
          {
            "es": "Esta talla no me queda bien. ¿La puedo cambiar?",
            "en": "This size doesn't fit me. Can I exchange it? (la talla → la, before puedo)"
          },
          {
            "es": "Los descuentos son buenos, pero no voy a usarlos hoy.",
            "en": "The discounts are good, but I'm not going to use them today. (attached to the infinitive)"
          },
          {
            "es": "El vendedor nos atiende en el mostrador.",
            "en": "The salesperson serves us at the counter. (vender → el vendedor, mostrar → el mostrador)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Comprar = to buy. Using the -dor pattern, what is \"the buyer\"?",
            "options": [
              "el comprador",
              "la compra",
              "el compraro",
              "el comprante"
            ],
            "correctIndex": 0,
            "explanation": "Stem + -ador names the person who does it: compr- + -ador = el comprador (a woman: la compradora), like vendedor. La compra is the purchase (the thing), and \"compraro\" and \"comprante\" aren't words."
          },
          {
            "type": "fill-blank",
            "prompt": "Replace the object.",
            "sentence": "¿Tienes la tarjeta de crédito? Sí, ___ tengo aquí.",
            "answer": "la",
            "explanation": "The head noun is la tarjeta (feminine singular), so la. De crédito just describes it and doesn't change the gender."
          }
        ]
      },
      {
        "heading": "Vocabulary: Shopping & Objects",
        "body": [
          "Thirty shopping words to practice with direct object pronouns. Note each noun's article: it decides lo, la, los or las. Verbs like pagar, elegir and devolver take the pronoun directly: la pagué (I paid for it), los devolví (I returned them)."
        ],
        "examples": [
          {
            "es": "la tienda",
            "en": "the store"
          },
          {
            "es": "el centro comercial",
            "en": "the mall"
          },
          {
            "es": "el precio",
            "en": "the price"
          },
          {
            "es": "la oferta",
            "en": "the deal / offer"
          },
          {
            "es": "la rebaja",
            "en": "the price reduction (las rebajas = the sales)"
          },
          {
            "es": "caro",
            "en": "expensive"
          },
          {
            "es": "barato",
            "en": "cheap"
          },
          {
            "es": "probarse",
            "en": "to try on"
          },
          {
            "es": "la talla",
            "en": "the size"
          },
          {
            "es": "el color",
            "en": "the color"
          },
          {
            "es": "el efectivo",
            "en": "cash"
          },
          {
            "es": "la tarjeta de crédito",
            "en": "the credit card"
          },
          {
            "es": "pagar",
            "en": "to pay"
          },
          {
            "es": "el recibo",
            "en": "the receipt"
          },
          {
            "es": "devolver",
            "en": "to return (an item)"
          },
          {
            "es": "cambiar",
            "en": "to exchange"
          },
          {
            "es": "el mostrador",
            "en": "the counter"
          },
          {
            "es": "el probador",
            "en": "the fitting room"
          },
          {
            "es": "elegir",
            "en": "to choose"
          },
          {
            "es": "comprar",
            "en": "to buy"
          },
          {
            "es": "regatear",
            "en": "to haggle"
          },
          {
            "es": "el vendedor / la vendedora",
            "en": "the salesperson"
          },
          {
            "es": "el cliente",
            "en": "the customer"
          },
          {
            "es": "hacer fila",
            "en": "to wait in line (Latin America; in Spain: hacer cola)"
          },
          {
            "es": "la caja",
            "en": "the checkout"
          },
          {
            "es": "gastar",
            "en": "to spend (money)"
          },
          {
            "es": "ahorrar",
            "en": "to save (money)"
          },
          {
            "es": "el descuento",
            "en": "the discount"
          },
          {
            "es": "la marca",
            "en": "the brand"
          },
          {
            "es": "de segunda mano",
            "en": "secondhand"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "la rebaja",
                "right": "the price reduction"
              },
              {
                "left": "probarse",
                "right": "to try on"
              },
              {
                "left": "el probador",
                "right": "the fitting room"
              },
              {
                "left": "devolver",
                "right": "to return (an item)"
              },
              {
                "left": "el recibo",
                "right": "the receipt"
              },
              {
                "left": "hacer fila",
                "right": "to wait in line"
              },
              {
                "left": "la caja",
                "right": "the checkout"
              },
              {
                "left": "el mostrador",
                "right": "the counter"
              },
              {
                "left": "elegir",
                "right": "to choose"
              },
              {
                "left": "el vendedor",
                "right": "the salesperson"
              }
            ],
            "explanation": "These ten words describe a typical shopping trip."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "No",
          "lo",
          "necesito",
          "ahora",
          "mismo"
        ],
        "translation": "I don't need it right now.",
        "explanation": "The pronoun goes between no and the conjugated verb: no lo necesito."
      },
      {
        "type": "multiple-choice",
        "question": "What does \"probarse\" mean?",
        "options": [
          "to prove",
          "to try on",
          "to taste",
          "to probe"
        ],
        "correctIndex": 1,
        "explanation": "Probarse (reflexive) means to try on clothes. To prove is demostrar (or probar, without se), to taste is probar (not reflexive), and to probe is investigar."
      },
      {
        "type": "matching",
        "instructions": "Match the sentence to its direct object pronoun.",
        "pairs": [
          {
            "left": "¿Tienes el mapa? Sí, ___ tengo.",
            "right": "lo"
          },
          {
            "left": "¿Ves a mis hermanas? Sí, ___ veo.",
            "right": "las"
          },
          {
            "left": "¿Compraste la fruta? Sí, ___ compré.",
            "right": "la"
          },
          {
            "left": "¿Trajiste los libros? Sí, ___ traje.",
            "right": "los"
          }
        ],
        "explanation": "Match gender and number to the noun being replaced, not to the meaning: el mapa is masculine despite the -a."
      },
      {
        "type": "multiple-choice",
        "question": "Secar = to dry. A shop sells \"un secador\". What is it?",
        "options": [
          "a hair dryer",
          "a dry towel",
          "dried fruit",
          "a dry cleaner's"
        ],
        "correctIndex": 0,
        "explanation": "-dor names who or what does the action: secar → el secador, the thing that dries (a hair dryer). Same pattern as el probador and el mostrador."
      }
    ]
  },
  {
    "slug": "indirect-object-pronouns-1",
    "level": "A2",
    "number": 12,
    "title": "Indirect Object Pronouns, Part 1 of 2",
    "summary": "Say to whom or for whom something happens with me, te, le, nos, os, and les.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: who receives it?",
        "body": [
          "Many actions pass something to a person: I give her a gift, I send them a message. The thing passed (a gift) is the direct object; the person who receives it is the indirect object. It answers \"to whom?\" or \"for whom?\".",
          "Why Spanish needs a separate set of pronouns: the receiver is marked with a (a mi madre), and its pronoun (le, les) doesn't care about gender, only about person and number. So \"to him\", \"to her\" and \"to you (usted)\" are all le."
        ],
        "examples": [
          {
            "es": "Le doy un regalo a mi mamá.",
            "en": "I give my mom a gift. (the gift = what; mi mamá = to whom → le)"
          },
          {
            "es": "Le doy un regalo a mi papá.",
            "en": "I give my dad a gift. (still le: no gender change)"
          },
          {
            "es": "Les mando un mensaje a mis amigas.",
            "en": "I send my friends a message. (several people → les)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "In «Mi hermano le compró flores a su novia», who receives something?",
            "options": [
              "su novia",
              "mi hermano",
              "las flores",
              "nobody"
            ],
            "correctIndex": 0,
            "explanation": "The indirect object is the person marked with a: a su novia, doubled by le. Mi hermano is the subject (the buyer), and las flores is what was bought (the direct object)."
          }
        ]
      },
      {
        "heading": "The pronouns: me, te, le, nos, os, les",
        "body": [
          "Me, te, nos and os look exactly like the direct object pronouns; only the third person is different: le (to him / her / you, usted) and les (to them / you all). Like all object pronouns they go before the conjugated verb."
        ],
        "examples": [
          {
            "es": "Me escribe una carta.",
            "en": "He/she writes me a letter."
          },
          {
            "es": "Les mando un mensaje.",
            "en": "I send them a message."
          },
          {
            "es": "¿Nos explicas el juego?",
            "en": "Will you explain the game to us?"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Choose the correct pronoun.",
            "sentence": "___ doy las gracias a mis amigos.",
            "answer": "Les",
            "explanation": "A mis amigos is plural, so the indirect pronoun is les (not los: they aren't what I give, they receive the thanks)."
          },
          {
            "type": "multiple-choice",
            "question": "\"She tells us the news.\"",
            "options": [
              "Nos cuenta las noticias.",
              "Nos cuentan las noticias.",
              "Les cuenta las noticias.",
              "Cuenta nos las noticias."
            ],
            "correctIndex": 0,
            "explanation": "To us = nos, before the verb, and the verb agrees with she (cuenta). \"Cuentan\" is they, les would be to them, and the pronoun can't follow a conjugated verb."
          }
        ]
      },
      {
        "heading": "Verbs that almost always take an indirect object",
        "body": [
          "dar, decir, escribir, mandar, prestar, regalar, contar, explicar, mostrar, enseñar: they all describe something passed on to another person, so they usually come with someone who receives it."
        ],
        "examples": [
          {
            "es": "Te presto mi computadora.",
            "en": "I'll lend you my computer."
          },
          {
            "es": "Nos regalaron flores.",
            "en": "They gave us flowers as a gift."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which pronoun completes the sentence? \"___ explico la tarea a ti.\"",
            "options": [
              "Le",
              "Te",
              "Les",
              "Nos"
            ],
            "correctIndex": 1,
            "explanation": "A ti matches the pronoun te: te explico. \"Le\" is for él/ella/usted, \"les\" for them, and \"nos\" for us."
          }
        ]
      },
      {
        "heading": "Le/les with a clarifying phrase",
        "body": [
          "Since le and les don't show gender, Spanish often adds a + person to make clear who is meant: le escribo a mi hermano. The surprise for English speakers: the pronoun stays even when the person is named. Le escribo a mi hermano is the normal way; leaving out le is possible but less usual."
        ],
        "examples": [
          {
            "es": "Le escribo a mi hermano.",
            "en": "I write to my brother. (le + a mi hermano: both)"
          },
          {
            "es": "Les compro un regalo a mis padres.",
            "en": "I buy my parents a gift."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the clarifying phrase.",
            "sentence": "Le mando un mensaje ___ mi jefa.",
            "answer": "a",
            "explanation": "The clarifying phrase starts with a (a mi jefa) and doubles le; it can't be para here."
          },
          {
            "type": "multiple-choice",
            "question": "\"I'm explaining the plan to my colleagues.\"",
            "options": [
              "Les explico el plan a mis compañeros.",
              "Le explico el plan a mis compañeros.",
              "Explico el plan les a mis compañeros.",
              "Los explico el plan a mis compañeros."
            ],
            "correctIndex": 0,
            "explanation": "Several people receive the explanation → les, before the verb, and a mis compañeros can stay to say who. Le is singular, the pronoun can't follow the verb, and los is a direct object pronoun."
          }
        ]
      },
      {
        "heading": "Put it into practice",
        "body": [
          "Un mensaje de texto entre dos amigos sobre un regalo de cumpleaños. Every le points to Marta."
        ],
        "examples": [
          {
            "es": "¿Le compraste algo a Marta para su cumpleaños?",
            "en": "Did you buy Marta something for her birthday?"
          },
          {
            "es": "Sí, le compré un libro. ¿Y tú?",
            "en": "Yes, I bought her a book. And you?"
          },
          {
            "es": "Yo le voy a regalar unos audífonos. Los pedí por internet.",
            "en": "I'm going to give her some headphones. I ordered them online."
          },
          {
            "es": "Perfecto. ¿Le mandamos un mensaje para avisarle de la fiesta?",
            "en": "Perfect. Shall we send her a message to tell her about the party?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What is the second friend going to give Marta?",
            "options": [
              "Un libro",
              "Unos audífonos",
              "Flores",
              "Una tarjeta"
            ],
            "correctIndex": 1,
            "explanation": "The text says \"le voy a regalar unos audífonos\", so he'll give her headphones, not a book, flowers or a card."
          },
          {
            "type": "multiple-choice",
            "question": "Why does the text say «Los pedí por internet» and not «Les pedí»?",
            "options": [
              "Los replaces the headphones, which are what was ordered.",
              "Les would be more polite.",
              "Los refers to Marta's parents.",
              "Both mean the same."
            ],
            "correctIndex": 0,
            "explanation": "Los audífonos is the thing ordered: a direct object, so los. Les would mean \"to them\", a receiver, which makes no sense here."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Choose the correct pronoun.",
        "sentence": "¿___ prestas tu carro?",
        "answer": "Me",
        "explanation": "To me → me, before the verb. Adding a mí is only for emphasis."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is correct?",
        "options": [
          "Doy le un regalo.",
          "Le doy un regalo.",
          "Le regalo doy.",
          "Doy un regalo le."
        ],
        "correctIndex": 1,
        "explanation": "An indirect object pronoun goes before a conjugated verb: le doy. \"Doy le\" and \"Doy un regalo le\" put it after, and \"Le regalo doy\" scrambles the order."
      },
      {
        "type": "multi-select",
        "question": "Which verbs usually take an indirect object? (Choose all that apply)",
        "options": [
          "dar",
          "correr",
          "prestar",
          "explicar"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Dar, prestar and explicar take an indirect object (to someone): le doy, le presto, le explico. \"Correr\" (to run) doesn't have someone receiving anything."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with the correct pronoun.",
        "sentence": "___ escribimos una carta a nuestros abuelos.",
        "answer": "Les",
        "explanation": "A nuestros abuelos is plural: les."
      }
    ]
  },
  {
    "slug": "indirect-object-pronouns-2",
    "level": "A2",
    "number": 13,
    "title": "Indirect Object Pronouns, Part 2 of 2",
    "summary": "Learn 30 words for phones and messages and use them with indirect object pronouns (te mando, le escribo).",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: prefixes build tech verbs",
        "body": [
          "Tech vocabulary is easy to grow because Spanish builds verbs with prefixes, just like English. Des- undoes the action (conectar → desconectar, to disconnect; cargar → descargar, to download, literally \"un-load\"). Re- means again or on (enviar → reenviar, to forward; iniciar → reiniciar, to restart).",
          "And most of these verbs pass something to a person, so they come with an indirect object pronoun: Te mando el enlace (I send you the link), Le reenvío el correo (I forward him / her the email). The pronoun can also mean \"for\" someone: Mi hijo me instaló la aplicación (installed the app for me)."
        ],
        "examples": [
          {
            "es": "¿Me reenvías el mensaje?",
            "en": "Will you forward me the message? (re- + enviar; me = to me)"
          },
          {
            "es": "Les desbloqueé el teléfono a mis padres.",
            "en": "I unlocked the phone for my parents. (des- undoes bloquear; les = for them)"
          },
          {
            "es": "Si no funciona, desconecta el wifi y reinicia la computadora.",
            "en": "If it doesn't work, disconnect the wifi and restart the computer."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Instalar means to install. What does desinstalar mean?",
            "options": [
              "to uninstall",
              "to install again",
              "to install badly",
              "to install for someone"
            ],
            "correctIndex": 0,
            "explanation": "Des- reverses the action: desinstalar = to uninstall. \"Install again\" would take re- (reinstalar)."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete with the right pronoun.",
            "sentence": "Mi hermana ___ descargó un juego a mis hijos.",
            "answer": "les",
            "explanation": "Mis hijos (plural) benefit from the download, so the indirect pronoun is les. The game is the direct object."
          }
        ]
      },
      {
        "heading": "Vocabulary: Communication & Technology",
        "body": [
          "Thirty words for phones, messages, and screens — natural territory for indirect objects. Look for the families: llamar → la llamada, conectar → la conexión, descargar / cargar, enviar / reenviar."
        ],
        "examples": [
          {
            "es": "el celular",
            "en": "the cell phone (Latin America; in Spain: el móvil)"
          },
          {
            "es": "la pantalla",
            "en": "the screen"
          },
          {
            "es": "la aplicación",
            "en": "the app"
          },
          {
            "es": "mandar un mensaje",
            "en": "to send a message"
          },
          {
            "es": "llamar",
            "en": "to call"
          },
          {
            "es": "la llamada",
            "en": "the call"
          },
          {
            "es": "el correo electrónico",
            "en": "the email"
          },
          {
            "es": "escribir",
            "en": "to write"
          },
          {
            "es": "enviar",
            "en": "to send"
          },
          {
            "es": "bloquear",
            "en": "to block (a contact)"
          },
          {
            "es": "silenciar",
            "en": "to mute (a phone)"
          },
          {
            "es": "la contraseña",
            "en": "the password"
          },
          {
            "es": "descargar",
            "en": "to download"
          },
          {
            "es": "actualizar",
            "en": "to update (an app)"
          },
          {
            "es": "la red social",
            "en": "the social network"
          },
          {
            "es": "publicar",
            "en": "to post"
          },
          {
            "es": "reenviar",
            "en": "to forward"
          },
          {
            "es": "grabar",
            "en": "to record"
          },
          {
            "es": "la batería",
            "en": "the battery"
          },
          {
            "es": "cargar",
            "en": "to charge"
          },
          {
            "es": "conectar",
            "en": "to connect"
          },
          {
            "es": "el wifi",
            "en": "the wifi"
          },
          {
            "es": "la señal",
            "en": "the signal"
          },
          {
            "es": "navegar",
            "en": "to browse"
          },
          {
            "es": "la computadora",
            "en": "the computer (Latin America; in Spain: el ordenador)"
          },
          {
            "es": "el mensaje de voz",
            "en": "the voice message"
          },
          {
            "es": "la videollamada",
            "en": "the video call"
          },
          {
            "es": "el altavoz",
            "en": "the speaker"
          },
          {
            "es": "el correo no deseado",
            "en": "spam email"
          },
          {
            "es": "instalar",
            "en": "to install"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "la contraseña",
                "right": "the password"
              },
              {
                "left": "descargar",
                "right": "to download"
              },
              {
                "left": "bloquear",
                "right": "to block (a contact)"
              },
              {
                "left": "actualizar",
                "right": "to update (an app)"
              },
              {
                "left": "grabar",
                "right": "to record"
              },
              {
                "left": "cargar",
                "right": "to charge"
              },
              {
                "left": "la señal",
                "right": "the signal"
              },
              {
                "left": "navegar",
                "right": "to browse"
              },
              {
                "left": "publicar",
                "right": "to post"
              },
              {
                "left": "la red social",
                "right": "the social network"
              }
            ],
            "explanation": "These ten words cover phones, apps, and social media."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Te",
          "mando",
          "el",
          "documento",
          "por",
          "correo"
        ],
        "translation": "I'll send you the document by email.",
        "explanation": "The indirect object pronoun goes right before the conjugated verb."
      },
      {
        "type": "multiple-choice",
        "question": "«Mi abuela nos contaba historias todas las noches.» What does nos tell you?",
        "options": [
          "The stories were told to us.",
          "We told the stories.",
          "The grandmother told the stories to herself.",
          "The stories were about us."
        ],
        "correctIndex": 0,
        "explanation": "Nos is the indirect object here: to us. The subject is mi abuela (contaba agrees with her), and the stories are the thing told."
      },
      {
        "type": "multiple-choice",
        "question": "Do le and les change for gender?",
        "options": [
          "Yes, always",
          "No, only for person and number",
          "Only in the plural",
          "Only with irregular verbs"
        ],
        "correctIndex": 1,
        "explanation": "Le and les change only for person and number, never for gender: le works for him and her. So it's not \"always\", and plural or irregular verbs don't change that."
      },
      {
        "type": "multiple-choice",
        "question": "Your phone is locked and you want it unlocked. Using the prefix pattern, which verb do you need?",
        "options": [
          "desbloquear",
          "rebloquear",
          "bloquear",
          "cargar"
        ],
        "correctIndex": 0,
        "explanation": "Bloquear = to lock / block, and des- undoes it: desbloquear. Re- would mean to lock again, and cargar is to charge."
      }
    ]
  },
  {
    "slug": "reflexive-verbs-daily-routine-1",
    "level": "A2",
    "number": 14,
    "title": "Reflexive Verbs & Daily Routine, Part 1 of 2",
    "summary": "Describe your morning and night routines with verbs that act back on the subject.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: the subject acts on itself",
        "body": [
          "A reflexive verb is an action the subject does to itself. English often hides the \"myself\" (I get up = I raise myself; I get dressed = I dress myself). Spanish always shows it with a pronoun, and the infinitive carries it as -se: levantarse, vestirse, ducharse.",
          "Why it matters: the same verb without the pronoun acts on someone else. Despierto a mi hijo (I wake my son) vs. Me despierto (I wake up). The pronoun tells you who receives the action: the subject itself."
        ],
        "examples": [
          {
            "es": "Me levanto a las siete.",
            "en": "I get (myself) up at seven."
          },
          {
            "es": "Despierto a mi hijo y luego me despierto yo.",
            "en": "I wake my son, and then I wake up myself. (no pronoun → someone else)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"I dry myself with a towel.\" (secar = to dry)",
            "options": [
              "Me seco con una toalla.",
              "Seco con una toalla.",
              "Me seca con una toalla.",
              "Se seco con una toalla."
            ],
            "correctIndex": 0,
            "explanation": "Drying yourself is reflexive: secarse → me seco. Without me, it would be drying something else; \"me seca\" means he / she dries me, and se is for él / ella / ellos."
          }
        ]
      },
      {
        "heading": "The reflexive pronouns: me, te, se, nos, os, se",
        "body": [
          "The pronoun matches the subject (yo → me, tú → te, él / ella / usted → se, nosotros → nos, vosotros → os, ellos / ustedes → se) and goes before the conjugated verb, just like other object pronouns. The verb itself conjugates normally, stem changes included: despertarse → me despierto, acostarse → me acuesto."
        ],
        "examples": [
          {
            "es": "me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan",
            "en": "I/you/he... get(s) up"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Conjugate the reflexive verb.",
            "sentence": "Ella ___ (despertarse) a las seis todos los días.",
            "answer": "se despierta",
            "explanation": "Despertarse conjugates like a stem-changing e→ie verb, plus the reflexive pronoun se."
          },
          {
            "type": "fill-blank",
            "prompt": "Conjugate the reflexive verb.",
            "sentence": "Nosotros ___ (sentarse) cerca de la ventana.",
            "answer": "nos sentamos",
            "explanation": "Nosotros takes nos. Sentarse is e→ie, but nosotros never changes the stem: nos sentamos, not \"nos sientamos\"."
          }
        ]
      },
      {
        "heading": "Common reflexive verbs for your daily routine",
        "body": [
          "despertarse, levantarse, bañarse, ducharse, vestirse, cepillarse (los dientes), peinarse, acostarse, dormirse: they all describe steps in a typical day. With body parts and clothes Spanish uses el / la, not mi / tu, because the pronoun already says whose: me lavo la cara (I wash my face)."
        ],
        "examples": [
          {
            "es": "Me ducho y luego me visto.",
            "en": "I shower and then I get dressed."
          },
          {
            "es": "Nos acostamos temprano entre semana.",
            "en": "We go to bed early on weekdays."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which verb means to comb your hair?",
            "options": [
              "peinarse",
              "afeitarse",
              "maquillarse",
              "vestirse"
            ],
            "correctIndex": 0,
            "explanation": "Peinarse means to comb or style your hair. \"Afeitarse\" is to shave, \"maquillarse\" to put on makeup, and \"vestirse\" to get dressed."
          },
          {
            "type": "multiple-choice",
            "question": "\"My father shaves every morning.\" (afeitarse)",
            "options": [
              "Mi padre se afeita todas las mañanas.",
              "Mi padre afeita todas las mañanas.",
              "Mi padre se afeito todas las mañanas.",
              "Mi padre le afeita todas las mañanas."
            ],
            "correctIndex": 0,
            "explanation": "He shaves himself: se + afeita. Without se it's incomplete (shaves whom?), \"afeito\" is the yo form, and le would mean he shaves someone else."
          }
        ]
      },
      {
        "heading": "Reflexive vs. non-reflexive: same verb, different meaning",
        "body": [
          "Many verbs exist both ways. Without se the action goes to something or someone else: lavar (to wash something), poner (to put). With se it comes back to the subject: lavarse (to wash oneself), ponerse (to put on, clothes)."
        ],
        "examples": [
          {
            "es": "Lavo los platos. / Me lavo las manos.",
            "en": "I wash the dishes. / I wash my hands."
          },
          {
            "es": "Pongo la mesa. / Me pongo el abrigo.",
            "en": "I set the table. / I put on my coat."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Choose the correct form.",
            "sentence": "Antes de comer, yo ___ (lavarse) las manos.",
            "answer": "me lavo",
            "explanation": "The action falls on the subject's own body (my hands), so use the reflexive form: me lavo."
          },
          {
            "type": "multiple-choice",
            "question": "\"She puts her daughter to bed.\" (acostar / acostarse)",
            "options": [
              "Acuesta a su hija.",
              "Se acuesta a su hija.",
              "Se acuesta su hija.",
              "Acuesta se a su hija."
            ],
            "correctIndex": 0,
            "explanation": "She acts on someone else (her daughter), so no se: acuesta a su hija. Se acuesta would mean she goes to bed herself."
          }
        ]
      },
      {
        "heading": "Put it into practice",
        "body": [
          "A description of Carlos's morning routine. Notice that desayuna has no se: breakfast isn't done to yourself."
        ],
        "examples": [
          {
            "es": "Carlos se despierta a las seis y media.",
            "en": "Carlos wakes up at six thirty."
          },
          {
            "es": "Se ducha, se cepilla los dientes y se viste rápido.",
            "en": "He showers, brushes his teeth and gets dressed quickly."
          },
          {
            "es": "Después se peina, desayuna algo ligero y se va al trabajo.",
            "en": "Then he combs his hair, has a light breakfast and leaves for work."
          },
          {
            "es": "Los fines de semana, se levanta más tarde y se relaja en casa.",
            "en": "On weekends, he gets up later and relaxes at home."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "What does Carlos do in the morning? (Choose all that apply)",
            "options": [
              "Se ducha",
              "Se maquilla",
              "Se cepilla los dientes",
              "Se viste rápido"
            ],
            "correctIndexes": [
              0,
              2,
              3
            ],
            "explanation": "Carlos se ducha, se cepilla los dientes and se viste rápido. The text never says \"se maquilla\" (puts on makeup)."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Conjugate the reflexive verb.",
        "sentence": "Yo ___ (acostarse) a las once de la noche.",
        "answer": "me acuesto",
        "explanation": "Acostarse: stem-changing o→ue, plus reflexive pronoun me."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is reflexive?",
        "options": [
          "Baño al perro.",
          "Me baño antes de dormir.",
          "Baño a mi hijo.",
          "Bañamos a los niños."
        ],
        "correctIndex": 1,
        "explanation": "Me baño is reflexive: the action falls on the subject (I bathe myself). \"Baño al perro\", \"Baño a mi hijo\" and \"Bañamos a los niños\" act on someone else, so they aren't reflexive."
      },
      {
        "type": "multi-select",
        "question": "Which verbs are reflexive when you use them for your daily routine? (Choose all that apply)",
        "options": [
          "despertarse",
          "comer",
          "vestirse",
          "cepillarse"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Despertarse, vestirse and cepillarse are reflexive routine verbs: you do them to yourself. \"Comer\" isn't reflexive in a daily routine."
      }
    ]
  },
  {
    "slug": "reflexive-verbs-daily-routine-2",
    "level": "A2",
    "number": 15,
    "title": "Reflexive Verbs & Daily Routine, Part 2 of 2",
    "summary": "Learn 30 words for the body and daily routine and practice reflexive verbs with them.",
    "duration": "5 min",
    "sections": [
      {
        "heading": "The idea: nouns become routine verbs",
        "body": [
          "Many routine verbs are built from a noun + -arse: la ducha (shower) → ducharse, el baño (bath) → bañarse, el peine (comb) → peinarse, el cepillo (brush) → cepillarse, el maquillaje → maquillarse. If you know the object, you can guess the verb, and the -se tells you it's done to yourself.",
          "And body parts and clothes take el / la, not mi / tu, because the reflexive pronoun already says whose: me lavo la cara (I wash my face), se seca el pelo (she dries her hair)."
        ],
        "examples": [
          {
            "es": "Después de la ducha, me seco con la toalla.",
            "en": "After the shower, I dry off with the towel. (la ducha → ducharse; secar → secarse)"
          },
          {
            "es": "Mi hijo se cepilla los dientes con un cepillo azul.",
            "en": "My son brushes his teeth with a blue brush. (el cepillo → cepillarse; los, not sus, dientes)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "El perfume = perfume. What does perfumarse mean?",
            "options": [
              "to put perfume on yourself",
              "to sell perfume",
              "to smell something",
              "to buy perfume for someone"
            ],
            "correctIndex": 0,
            "explanation": "Noun + -arse = do it to yourself: perfumarse is to put perfume on (yourself). Like maquillarse from el maquillaje."
          },
          {
            "type": "multiple-choice",
            "question": "\"She washes her hands.\"",
            "options": [
              "Se lava las manos.",
              "Se lava sus manos.",
              "Lava se las manos.",
              "Se lava los manos."
            ],
            "correctIndex": 0,
            "explanation": "The reflexive se already says whose hands, so Spanish uses the article: las manos (mano is feminine despite the -o). \"Sus manos\" doubles the owner, the pronoun can't follow the verb, and los is masculine."
          }
        ]
      },
      {
        "heading": "Vocabulary: Body & Daily Routine",
        "body": [
          "Thirty words for the body and the daily routine. Learn the nouns with their article (la mano and la foto are feminine despite the -o); you'll use the article every time you talk about your own body."
        ],
        "examples": [
          {
            "es": "la cara",
            "en": "the face"
          },
          {
            "es": "el pelo",
            "en": "the hair"
          },
          {
            "es": "los dientes",
            "en": "the teeth"
          },
          {
            "es": "la mano",
            "en": "the hand"
          },
          {
            "es": "el cuerpo",
            "en": "the body"
          },
          {
            "es": "despertarse",
            "en": "to wake up"
          },
          {
            "es": "levantarse",
            "en": "to get up"
          },
          {
            "es": "ducharse",
            "en": "to shower"
          },
          {
            "es": "bañarse",
            "en": "to bathe"
          },
          {
            "es": "cepillarse",
            "en": "to brush"
          },
          {
            "es": "peinarse",
            "en": "to comb/style one's hair"
          },
          {
            "es": "vestirse",
            "en": "to get dressed"
          },
          {
            "es": "maquillarse",
            "en": "to put on makeup"
          },
          {
            "es": "afeitarse",
            "en": "to shave"
          },
          {
            "es": "estirarse",
            "en": "to stretch"
          },
          {
            "es": "arreglarse",
            "en": "to get ready"
          },
          {
            "es": "acostarse",
            "en": "to go to bed"
          },
          {
            "es": "dormirse",
            "en": "to fall asleep"
          },
          {
            "es": "la rutina",
            "en": "the routine"
          },
          {
            "es": "la toalla",
            "en": "the towel"
          },
          {
            "es": "el jabón",
            "en": "the soap"
          },
          {
            "es": "el champú",
            "en": "the shampoo"
          },
          {
            "es": "el cepillo de dientes",
            "en": "the toothbrush"
          },
          {
            "es": "secarse",
            "en": "to dry off"
          },
          {
            "es": "relajarse",
            "en": "to relax"
          },
          {
            "es": "el brazo",
            "en": "the arm"
          },
          {
            "es": "la pierna",
            "en": "the leg"
          },
          {
            "es": "el pie",
            "en": "the foot"
          },
          {
            "es": "el ojo",
            "en": "the eye"
          },
          {
            "es": "la oreja",
            "en": "the ear"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "arreglarse",
                "right": "to get ready"
              },
              {
                "left": "secarse",
                "right": "to dry off"
              },
              {
                "left": "relajarse",
                "right": "to relax"
              },
              {
                "left": "el cepillo de dientes",
                "right": "the toothbrush"
              },
              {
                "left": "el champú",
                "right": "the shampoo"
              },
              {
                "left": "dormirse",
                "right": "to fall asleep"
              },
              {
                "left": "acostarse",
                "right": "to go to bed"
              },
              {
                "left": "maquillarse",
                "right": "to put on makeup"
              },
              {
                "left": "afeitarse",
                "right": "to shave"
              },
              {
                "left": "la rutina",
                "right": "the routine"
              }
            ],
            "explanation": "These ten words round out the daily-routine vocabulary."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Conjugate the reflexive verb.",
        "sentence": "Nosotros ___ (vestirse) rápido para no llegar tarde.",
        "answer": "nos vestimos",
        "explanation": "Vestirse: stem-changing e→i, plus reflexive pronoun nos."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Ella",
          "se",
          "cepilla",
          "los",
          "dientes",
          "cada",
          "noche"
        ],
        "explanation": "The reflexive pronoun goes right before the conjugated verb: se cepilla. Body parts take los, not sus.",
        "translation": "She brushes her teeth every night."
      },
      {
        "type": "multiple-choice",
        "question": "What does \"ponerse el abrigo\" mean?",
        "options": [
          "to set the coat",
          "to put on the coat",
          "to remove the coat",
          "to wash the coat"
        ],
        "correctIndex": 1,
        "explanation": "Ponerse + clothing means to put on: ponerse el abrigo. To remove is quitarse, to wash is lavar, and \"to set\" is a literal translation of poner that doesn't fit clothing."
      },
      {
        "type": "multiple-choice",
        "question": "Quitarse is the opposite of ponerse. \"I take off my shoes at home.\"",
        "options": [
          "Me quito los zapatos en casa.",
          "Me pongo los zapatos en casa.",
          "Quito mis zapatos en casa.",
          "Me quito mis zapatos en casa."
        ],
        "correctIndex": 0,
        "explanation": "Quitarse = to take off (yourself), with me for yo and los (not mis) for clothes. Me pongo is the opposite (put on), and without me the shoes would be someone else's."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Me",
          "pongo",
          "el",
          "pijama",
          "y",
          "me",
          "acuesto"
        ],
        "translation": "I put on my pajamas and go to bed",
        "explanation": "Ponerse + clothes = to put on; each reflexive verb has its own pronoun."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with the right article.",
        "sentence": "Me duele ___ mano derecha.",
        "answer": "la",
        "explanation": "Mano is feminine even though it ends in -o: la mano. With body parts, Spanish uses the article, not mi."
      }
    ]
  },
  {
    "slug": "comparisons-superlatives-1",
    "level": "A2",
    "number": 16,
    "title": "Comparisons & Superlatives, Part 1 of 2",
    "summary": "Compare people and things, and single out the best or worst of a group.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: Spanish usually leaves the adjective alone",
        "body": [
          "English compares by changing the word (tall → taller → tallest) or adding more / most. Spanish nearly always does the second: it leaves the adjective alone and puts más (more) or menos (less) in front, then que before the thing compared: más alto que (taller than), menos caro que (cheaper, literally less expensive, than).",
          "The adjective still agrees with its noun as usual: Mi hermana es más alta que yo. And after que, people take the subject form: que yo, que tú (not que mí)."
        ],
        "examples": [
          {
            "es": "Este vestido es más caro que ese.",
            "en": "This dress is more expensive than that one."
          },
          {
            "es": "Tengo menos dinero que tú.",
            "en": "I have less money than you."
          },
          {
            "es": "Mis primas son más altas que mis tías.",
            "en": "My cousins are taller than my aunts. (altas agrees with primas)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the comparison.",
            "sentence": "Mi hermano es ___ alto que yo. (more...than)",
            "answer": "más",
            "explanation": "Más...que means more...than: más goes in the blank before the adjective, and que introduces the second person or thing."
          },
          {
            "type": "multiple-choice",
            "question": "\"This street is quieter than mine.\" (tranquilo)",
            "options": [
              "Esta calle es más tranquila que la mía.",
              "Esta calle es tranquilera que la mía.",
              "Esta calle es más tranquilo que la mía.",
              "Esta calle es más tranquila como la mía."
            ],
            "correctIndex": 0,
            "explanation": "Spanish doesn't add an ending like -er: más + adjective + que. The adjective agrees with calle (tranquila), and unequal comparisons use que, not como."
          }
        ]
      },
      {
        "heading": "Equal comparisons: tan...como / tanto...como",
        "body": [
          "For equality the word changes from que to como (as). With an adjective or adverb use tan, which never changes: tan bonita como. With a noun use tanto, which agrees with the noun because it counts it: tanto tiempo, tanta ropa, tantos libros, tantas horas."
        ],
        "examples": [
          {
            "es": "Esta camisa es tan bonita como esa.",
            "en": "This shirt is as pretty as that one."
          },
          {
            "es": "Tengo tantos zapatos como mi hermana.",
            "en": "I have as many shoes as my sister."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which pattern says that two amounts are equal (with a noun)?",
            "options": [
              "tan...como",
              "tanto/a/os/as...como",
              "más que",
              "menos que"
            ],
            "correctIndex": 1,
            "explanation": "With nouns, use tanto/tanta/tantos/tantas + noun + como, agreeing with the noun. \"Tan...como\" is for adjectives and adverbs, and \"más que\" and \"menos que\" express inequality, not equal amounts."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the comparison.",
            "sentence": "Mi abuela tiene ___ energía como yo.",
            "answer": "tanta",
            "explanation": "Energía is a feminine singular noun, so tanta ... como. Tan only goes with adjectives and adverbs."
          }
        ]
      },
      {
        "heading": "Irregular comparatives",
        "body": [
          "Four everyday adjectives have a one-word comparative instead of más: bueno → mejor (better), malo → peor (worse), viejo → mayor (older, for people), joven → menor (younger). Because mejor already means \"more good\", never say más mejor."
        ],
        "examples": [
          {
            "es": "Esta tienda es mejor que la otra.",
            "en": "This store is better than the other one."
          },
          {
            "es": "Mi hermano mayor vive en Madrid.",
            "en": "My older brother lives in Madrid."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Choose the correct comparative form.",
            "sentence": "Este restaurante es ___ que el otro. (worse)",
            "answer": "peor",
            "explanation": "For worse, malo has the irregular form peor. (Más malo is only used in a few senses, like naughtier.)"
          },
          {
            "type": "multiple-choice",
            "question": "\"Your idea is better than mine.\"",
            "options": [
              "Tu idea es mejor que la mía.",
              "Tu idea es más mejor que la mía.",
              "Tu idea es más buena que la mía.",
              "Tu idea es mejor como la mía."
            ],
            "correctIndex": 0,
            "explanation": "Bueno → mejor, already a comparative, so no más. \"Más buena\" is avoided for quality, and unequal comparisons take que, not como."
          }
        ]
      },
      {
        "heading": "Superlatives: el/la/los/las más/menos...de",
        "body": [
          "A superlative is a comparison with a whole group, so it adds the article: el / la / los / las + (noun) + más / menos + adjective + de + the group. English \"in\" becomes de: la más alta de la clase. Irregulars keep their one word: el mejor, la peor."
        ],
        "examples": [
          {
            "es": "Es la tienda más grande de la ciudad.",
            "en": "It's the biggest store in the city."
          },
          {
            "es": "Son los zapatos más baratos de la tienda.",
            "en": "They're the cheapest shoes in the store."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the superlative.",
            "sentence": "Este es ___ vestido más elegante de la tienda.",
            "answer": "el",
            "explanation": "The superlative uses the definite article that agrees with the noun: el vestido."
          },
          {
            "type": "multiple-choice",
            "question": "\"It's the oldest building in the town.\" (antiguo)",
            "options": [
              "Es el edificio más antiguo del pueblo.",
              "Es el edificio más antiguo en el pueblo.",
              "Es el más edificio antiguo del pueblo.",
              "Es edificio el más antiguo del pueblo."
            ],
            "correctIndex": 0,
            "explanation": "Article + noun + más + adjective + de: el edificio más antiguo del pueblo (de + el → del). Spanish uses de, not en, for the group."
          }
        ]
      },
      {
        "heading": "Put it into practice",
        "body": [
          "Two friends compare clothes in a store. Spot each pattern: más ... que, tan ... como, la mejor, la más."
        ],
        "examples": [
          {
            "es": "Mira, esta chaqueta es más bonita que la otra, ¿no crees?",
            "en": "Look, this jacket is prettier than the other one, don't you think?"
          },
          {
            "es": "Sí, pero es tan cara como el vestido azul.",
            "en": "Yes, but it's as expensive as the blue dress."
          },
          {
            "es": "Es verdad. Creo que la roja es la mejor opción de todas.",
            "en": "That's true. I think the red one is the best option of all."
          },
          {
            "es": "Y también es la más cómoda. ¡Me la llevo!",
            "en": "And it's also the most comfortable. I'll take it!"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "According to the conversation, which jacket is the best option?",
            "options": [
              "La azul",
              "La roja",
              "La verde",
              "La negra"
            ],
            "correctIndex": 1,
            "explanation": "The text says \"la roja es la mejor opción de todas\", so the red one, not the blue, green or black jacket."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the comparison.",
        "sentence": "Este suéter es ___ cómodo como ese abrigo. (as...as)",
        "answer": "tan",
        "explanation": "Tan + adjective + como expresses equality: tan cómodo como ese abrigo."
      },
      {
        "type": "multiple-choice",
        "question": "How do you say \"younger\"?",
        "options": [
          "mayor",
          "menor",
          "peor",
          "menos joven"
        ],
        "correctIndex": 1,
        "explanation": "For age, younger is menor (más joven is also correct). \"Mayor\" means older, \"peor\" means worse, and \"menos joven\" means less young, which is the opposite."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the superlative.",
        "sentence": "Esta es ___ falda más elegante de la tienda.",
        "answer": "la",
        "explanation": "The article agrees with falda, which is feminine: la."
      }
    ]
  },
  {
    "slug": "comparisons-superlatives-2",
    "level": "A2",
    "number": 17,
    "title": "Comparisons & Superlatives, Part 2 of 2",
    "summary": "Learn 30 clothing and size words and use them in comparisons and superlatives.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: \"the red one\" is just la roja",
        "body": [
          "When you compare clothes, you keep pointing at items: the red one, the long ones. Spanish usually has no word for \"one\": it drops the noun and keeps the article and the adjective, still agreeing with the noun you mean. La falda roja → la roja; los pantalones largos → los largos.",
          "Fit works like gustar: the clothes are the subject. Me queda bien la camisa (the shirt fits me well), me quedan grandes los zapatos (the shoes are big on me)."
        ],
        "examples": [
          {
            "es": "Esta chaqueta es más elegante que la negra.",
            "en": "This jacket is more elegant than the black one. (la negra = la chaqueta negra)"
          },
          {
            "es": "Los zapatos marrones me quedan mejor que los blancos.",
            "en": "The brown shoes fit me better than the white ones. (quedan agrees with the shoes)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "You're choosing between two sweaters. \"I prefer the green one.\"",
            "options": [
              "Prefiero el verde.",
              "Prefiero la verde.",
              "Prefiero el verde uno.",
              "Prefiero verde."
            ],
            "correctIndex": 0,
            "explanation": "Drop the noun, keep the article that agrees with it: el suéter verde → el verde. La is feminine, Spanish adds no \"uno\", and without the article it would mean you prefer the color green."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete with the right form of quedar.",
            "sentence": "Estas botas me ___ pequeñas.",
            "answer": "quedan",
            "explanation": "Quedar agrees with the clothes, like gustar: las botas (plural) → quedan. Me shows who wears them."
          }
        ]
      },
      {
        "heading": "Vocabulary: Clothing & Sizes",
        "body": [
          "Thirty words for clothing, sizes, and fit — perfect for practicing comparisons. Many adjectives come in opposite pairs: largo / corto, ancho / estrecho, cómodo / incómodo."
        ],
        "examples": [
          {
            "es": "la ropa",
            "en": "the clothing"
          },
          {
            "es": "la camisa",
            "en": "the shirt"
          },
          {
            "es": "el pantalón",
            "en": "the pants"
          },
          {
            "es": "el vestido",
            "en": "the dress"
          },
          {
            "es": "la falda",
            "en": "the skirt"
          },
          {
            "es": "el suéter",
            "en": "the sweater"
          },
          {
            "es": "la chaqueta",
            "en": "the jacket"
          },
          {
            "es": "los zapatos",
            "en": "the shoes"
          },
          {
            "es": "las botas",
            "en": "the boots"
          },
          {
            "es": "pequeño",
            "en": "small"
          },
          {
            "es": "mediano",
            "en": "medium"
          },
          {
            "es": "apretado",
            "en": "tight / snug"
          },
          {
            "es": "quedar bien / mal",
            "en": "to fit well / poorly"
          },
          {
            "es": "ancho",
            "en": "wide / loose"
          },
          {
            "es": "estrecho",
            "en": "narrow / tight"
          },
          {
            "es": "largo",
            "en": "long"
          },
          {
            "es": "corto",
            "en": "short"
          },
          {
            "es": "de moda",
            "en": "in style"
          },
          {
            "es": "cómodo",
            "en": "comfortable"
          },
          {
            "es": "el algodón",
            "en": "cotton"
          },
          {
            "es": "la tela",
            "en": "the fabric"
          },
          {
            "es": "el estilo",
            "en": "the style"
          },
          {
            "es": "elegante",
            "en": "elegant"
          },
          {
            "es": "combinar",
            "en": "to match / pair"
          },
          {
            "es": "el cinturón",
            "en": "the belt"
          },
          {
            "es": "el abrigo",
            "en": "the coat"
          },
          {
            "es": "la bufanda",
            "en": "the scarf"
          },
          {
            "es": "el sombrero",
            "en": "the hat"
          },
          {
            "es": "los guantes",
            "en": "the gloves"
          },
          {
            "es": "las medias",
            "en": "the socks / stockings"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "quedar bien",
                "right": "to fit well"
              },
              {
                "left": "ancho",
                "right": "wide / loose"
              },
              {
                "left": "estrecho",
                "right": "narrow / tight"
              },
              {
                "left": "de moda",
                "right": "in style"
              },
              {
                "left": "la tela",
                "right": "the fabric"
              },
              {
                "left": "el algodón",
                "right": "cotton"
              },
              {
                "left": "combinar",
                "right": "to match / pair"
              },
              {
                "left": "el cinturón",
                "right": "the belt"
              },
              {
                "left": "cómodo",
                "right": "comfortable"
              },
              {
                "left": "el estilo",
                "right": "the style"
              }
            ],
            "explanation": "These ten words describe fit and style."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multi-select",
        "question": "Which adjectives have irregular comparatives? (Choose all that apply)",
        "options": [
          "bueno",
          "caro",
          "malo",
          "viejo"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Bueno (mejor), malo (peor) and viejo (mayor, for people's age) have irregular comparatives. \"Caro\" is regular: más caro."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Estos",
          "zapatos",
          "son",
          "tan",
          "cómodos",
          "como",
          "las",
          "botas"
        ],
        "translation": "These shoes are as comfortable as the boots.",
        "explanation": "Equal comparison: tan + adjective + como."
      },
      {
        "type": "multiple-choice",
        "question": "A shop assistant says: «Es el vestido más caro de toda la tienda.» What does she mean?",
        "options": [
          "No other dress in the shop costs more.",
          "It's a cheap dress.",
          "It's as expensive as the others.",
          "It's more expensive than one other dress."
        ],
        "correctIndex": 0,
        "explanation": "El + noun + más + adjective + de toda la tienda is a superlative: the most expensive of the whole group. Más ... que would compare it with just one other item."
      }
    ]
  },
  {
    "slug": "future-tense-1",
    "level": "A2",
    "number": 18,
    "title": "The Future Tense, Part 1 of 2",
    "summary": "Talk about what will happen using the simple future — and its handful of irregular stems.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: infinitive + an ending",
        "body": [
          "The simple future is the easiest tense to build: you don't cut anything off. Keep the whole infinitive and add one set of endings for all three groups: -é, -ás, -á, -emos, -éis, -án. Hablar → hablaré, comer → comeré, vivir → viviré.",
          "Why it works this way: the future grew out of \"infinitive + haber\" (hablar + he = \"I have to speak\"), so the endings look like he, has, ha, hemos, habéis, han. That's also why every form but nosotros has a written accent."
        ],
        "examples": [
          {
            "es": "trabajaré, trabajarás, trabajará, trabajaremos, trabajaréis, trabajarán",
            "en": "I/you/he... will work"
          },
          {
            "es": "Mañana viajaré a Bogotá.",
            "en": "Tomorrow I will travel to Bogotá."
          },
          {
            "es": "¿Comerás con nosotros el domingo?",
            "en": "Will you eat with us on Sunday? (comer + -ás)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Conjugate the verb in the future.",
            "sentence": "Nosotros ___ (vivir) en esta ciudad por un año.",
            "answer": "viviremos",
            "explanation": "The regular future keeps the infinitive: vivir + emos = viviremos."
          },
          {
            "type": "multiple-choice",
            "question": "Abrir (to open) is regular in the future. \"The shop will open at ten.\"",
            "options": [
              "La tienda abrirá a las diez.",
              "La tienda abrá a las diez.",
              "La tienda abrirá a las diez mañanas.",
              "La tienda abriera a las diez."
            ],
            "correctIndex": 0,
            "explanation": "Keep the whole infinitive (abrir) and add -á: abrirá. \"Abrá\" cuts the -ir, the third option adds an extra word, and abriera is a different tense (subjunctive)."
          }
        ]
      },
      {
        "heading": "Irregular future stems",
        "body": [
          "About a dozen common verbs shorten or change the infinitive, but the endings never change. They come in three families: drop the vowel and add d (tener → tendr-, poner → pondr-, salir → saldr-, venir → vendr-), drop the vowel (poder → podr-, querer → querr-, saber → sabr-, haber → habr-), and two short ones (decir → dir-, hacer → har-)."
        ],
        "examples": [
          {
            "es": "tendré, tendrás, tendrá, tendremos, tendréis, tendrán",
            "en": "I/you/he... will have"
          },
          {
            "es": "¿Qué harás este fin de semana?",
            "en": "What will you do this weekend?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What is the irregular future stem of decir?",
            "options": [
              "decir-",
              "dic-",
              "dir-",
              "dij-"
            ],
            "correctIndex": 2,
            "explanation": "The future of decir uses the irregular stem dir-: diré, dirás, dirá. \"Decir-\" is the regular pattern it doesn't follow, \"dic-\" is the present stem, and \"dij-\" is the preterite."
          },
          {
            "type": "fill-blank",
            "prompt": "Conjugate the verb in the future.",
            "sentence": "¿___ (venir) ustedes a la boda?",
            "answer": "Vendrán",
            "explanation": "Venir is in the tener family: drop the i, add d → vendr- + -án = vendrán."
          }
        ]
      },
      {
        "heading": "Ir a + infinitive vs. the simple future",
        "body": [
          "Ir a + infinitive sounds more informal, for near or decided plans. The simple future sounds more formal, for predictions or distant plans, and it also expresses probability about the present (a guess)."
        ],
        "examples": [
          {
            "es": "Voy a estudiar esta noche.",
            "en": "I'm going to study tonight. (near plan)"
          },
          {
            "es": "Estudiaré medicina algún día.",
            "en": "I will study medicine someday. (distant plan)"
          },
          {
            "es": "¿Qué hora será?",
            "en": "I wonder what time it is. (probability)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete with the correct future form.",
            "sentence": "Algún día, ella ___ (ser) doctora.",
            "answer": "será",
            "explanation": "The simple future expresses a long-term plan or prediction: ser + -á = será."
          },
          {
            "type": "multiple-choice",
            "question": "Your friend hasn't arrived. You guess: \"He's probably in traffic.\"",
            "options": [
              "Estará en el tráfico.",
              "Va a estar en el tráfico.",
              "Estaba en el tráfico.",
              "Está en el tráfico seguro."
            ],
            "correctIndex": 0,
            "explanation": "The simple future can express a guess about now: estará = he's probably. Ir a + infinitive would be a plan, and estaba is past."
          }
        ]
      },
      {
        "heading": "Talking about plans and predictions",
        "body": [
          "The future is ideal for making predictions, promising something, and talking about career or personal goals. Time words that point forward help: algún día, dentro de + time (in ... time), el año que viene, en el futuro."
        ],
        "examples": [
          {
            "es": "Algún día tendré mi propia empresa.",
            "en": "Someday I will have my own company."
          },
          {
            "es": "Dentro de cinco años, viviremos en otro país.",
            "en": "In five years' time, we will live in another country."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "Which expressions go with the future? (Choose all that apply)",
            "options": [
              "algún día",
              "dentro de cinco años",
              "ayer",
              "en el futuro"
            ],
            "correctIndexes": [
              0,
              1,
              3
            ],
            "explanation": "Algún día, dentro de cinco años and en el futuro point forward in time. \"Ayer\" (yesterday) is a past expression."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb in the future.",
        "sentence": "Yo ___ (tener) una reunión mañana.",
        "answer": "tendré",
        "explanation": "Tener takes the irregular stem tendr- in the future: tendré."
      },
      {
        "type": "multiple-choice",
        "question": "What is the irregular future stem of hacer?",
        "options": [
          "hac-",
          "hic-",
          "har-",
          "hag-"
        ],
        "correctIndex": 2,
        "explanation": "The future of hacer uses the irregular stem har-: haré, harás, hará. \"Hac-\" is the infinitive stem, \"hic-\" is the preterite, and \"hag-\" is the yo present and subjunctive."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb in the future.",
        "sentence": "Ellos ___ (poder) terminar el proyecto a tiempo.",
        "answer": "podrán",
        "explanation": "Poder takes the irregular stem podr- in the future: podrán."
      },
      {
        "type": "multi-select",
        "question": "Which verbs have an irregular future stem? (Choose all that apply)",
        "options": [
          "tener",
          "hablar",
          "salir",
          "saber"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Tener (tendr-), salir (saldr-) and saber (sabr-) have irregular future stems. \"Hablar\" is regular: hablaré, hablarás."
      }
    ]
  },
  {
    "slug": "future-tense-2",
    "level": "A2",
    "number": 19,
    "title": "The Future Tense, Part 2 of 2",
    "summary": "Hear the future in a job interview and learn 30 words for work and future plans.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The idea: work verbs and their nouns",
        "body": [
          "Remember the rule: the simple future is the whole infinitive + -é, -ás, -á, -emos, -éis, -án (contrataré, me jubilaré), with a few short stems (tendré, haré, podré).",
          "Work vocabulary grows in families, so learn the verb and you get the noun: contratar → el contrato, ascender → el ascenso, aumentar → el aumento, jubilarse → la jubilación, capacitar → la capacitación. Nouns in -ción are always feminine."
        ],
        "examples": [
          {
            "es": "Me contratarán con un contrato de un año.",
            "en": "They'll hire me on a one-year contract. (contratar → el contrato)"
          },
          {
            "es": "Si asciendo, el ascenso vendrá con un aumento de sueldo.",
            "en": "If I get promoted, the promotion will come with a pay raise. (ascender → el ascenso)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Despedir means to fire (someone). Using the family pattern, what is \"the dismissal\"?",
            "options": [
              "el despido",
              "la despedición",
              "el despedimiento",
              "la despida"
            ],
            "correctIndex": 0,
            "explanation": "Like ascender → el ascenso, many verbs make a short noun in -o: despedir → el despido. Not every verb takes -ción."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete with the future.",
            "sentence": "Mi madre ___ (jubilarse) el año que viene.",
            "answer": "se jubilará",
            "explanation": "Reflexive verbs keep se before the future form: se jubilará (jubilar + -á)."
          }
        ]
      },
      {
        "heading": "Put it into practice",
        "body": [
          "A job interview about future plans. Every plan is in the simple future: tendré, seré, hará, trabajaré."
        ],
        "examples": [
          {
            "es": "¿Dónde se ve usted dentro de cinco años?",
            "en": "Where do you see yourself in five years?"
          },
          {
            "es": "Creo que tendré más experiencia y seré gerente de mi propio equipo.",
            "en": "I think I'll have more experience and I'll be the manager of my own team."
          },
          {
            "es": "¿Y qué hará para lograr esa meta?",
            "en": "And what will you do to reach that goal?"
          },
          {
            "es": "Trabajaré duro, aprenderé nuevas habilidades y buscaré oportunidades de ascenso.",
            "en": "I'll work hard, learn new skills and look for chances to be promoted."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What goal does the person being interviewed mention?",
            "options": [
              "Renunciar al trabajo",
              "Ser gerente de su propio equipo",
              "Trabajar desde casa",
              "Jubilarse pronto"
            ],
            "correctIndex": 1,
            "explanation": "The speaker says \"seré gerente de mi propio equipo\": the goal is to manage their own team. Quitting, working from home and retiring early aren't mentioned."
          }
        ]
      },
      {
        "heading": "Vocabulary: Work & Future Plans",
        "body": [
          "Thirty words for careers and plans — the natural home of the future tense."
        ],
        "examples": [
          {
            "es": "el trabajo",
            "en": "the work / job"
          },
          {
            "es": "la carrera",
            "en": "the career"
          },
          {
            "es": "el empleo",
            "en": "the job / employment"
          },
          {
            "es": "la entrevista",
            "en": "the interview"
          },
          {
            "es": "el currículum",
            "en": "the résumé"
          },
          {
            "es": "solicitar",
            "en": "to apply for"
          },
          {
            "es": "contratar",
            "en": "to hire"
          },
          {
            "es": "renunciar",
            "en": "to quit / resign"
          },
          {
            "es": "jubilarse",
            "en": "to retire"
          },
          {
            "es": "la meta",
            "en": "the goal"
          },
          {
            "es": "el sueño",
            "en": "the dream"
          },
          {
            "es": "lograr",
            "en": "to achieve"
          },
          {
            "es": "conseguir",
            "en": "to get / obtain"
          },
          {
            "es": "el proyecto",
            "en": "the project"
          },
          {
            "es": "la reunión",
            "en": "the meeting"
          },
          {
            "es": "el jefe / la jefa",
            "en": "the boss"
          },
          {
            "es": "el sueldo",
            "en": "the salary"
          },
          {
            "es": "el horario",
            "en": "the schedule"
          },
          {
            "es": "a tiempo completo",
            "en": "full time"
          },
          {
            "es": "a tiempo parcial",
            "en": "part time"
          },
          {
            "es": "trabajar desde casa",
            "en": "to work from home"
          },
          {
            "es": "la oficina",
            "en": "the office"
          },
          {
            "es": "el equipo",
            "en": "the team"
          },
          {
            "es": "ascender",
            "en": "to get promoted"
          },
          {
            "es": "planear",
            "en": "to plan"
          },
          {
            "es": "el compañero de trabajo",
            "en": "the coworker"
          },
          {
            "es": "la capacitación",
            "en": "the training"
          },
          {
            "es": "el beneficio",
            "en": "the benefit"
          },
          {
            "es": "el aumento",
            "en": "the raise"
          },
          {
            "es": "la oportunidad",
            "en": "the opportunity"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "solicitar",
                "right": "to apply for"
              },
              {
                "left": "contratar",
                "right": "to hire"
              },
              {
                "left": "renunciar",
                "right": "to quit / resign"
              },
              {
                "left": "jubilarse",
                "right": "to retire"
              },
              {
                "left": "lograr",
                "right": "to achieve"
              },
              {
                "left": "ascender",
                "right": "to get promoted"
              },
              {
                "left": "el currículum",
                "right": "the résumé"
              },
              {
                "left": "la meta",
                "right": "the goal"
              },
              {
                "left": "a tiempo parcial",
                "right": "part time"
              },
              {
                "left": "trabajar desde casa",
                "right": "to work from home"
              }
            ],
            "explanation": "These ten words describe a career and its milestones."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Algún",
          "día",
          "viviremos",
          "en",
          "otro",
          "país"
        ],
        "explanation": "The simple future (viviremos), with the time expression algún día at the start.",
        "translation": "Someday we will live in another country."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to the future, adding algún día.",
        "source": "Ella es doctora.",
        "answer": "Ella será doctora algún día.",
        "altAnswers": [
          "Será doctora algún día.",
          "Algún día será doctora.",
          "Algún día ella será doctora.",
          "Ella será médica algún día.",
          "Será médica algún día.",
          "Algún día será médica.",
          "Algún día ella será médica."
        ],
        "explanation": "Ser is regular in the future: ser + -á = será. Algún día points to the future."
      },
      {
        "type": "multiple-choice",
        "question": "What's the difference between \"voy a estudiar\" and \"estudiaré\"?",
        "options": [
          "There's no difference",
          "The first is more informal and closer in time",
          "The second doesn't exist",
          "The first is only used in Spain"
        ],
        "correctIndex": 1,
        "explanation": "Ir a + infinitive sounds closer and more everyday; the simple future sounds more formal or more distant. So there is a difference, both forms exist, and ir a is used everywhere, not only in Spain."
      }
    ]
  },
  {
    "slug": "por-vs-para-1",
    "level": "A2",
    "number": 20,
    "title": "Por vs. Para, Part 1 of 2",
    "summary": "Untangle Spanish's trickiest preposition pair — both mean \"for,\" but they're rarely interchangeable.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The idea: para points ahead, por looks back",
        "body": [
          "English uses \"for\" for both, so you need a test. Para points forward to a goal: where you're heading, when it's due, what it's for, who will get it. Por looks back to a cause or goes through something: why it happened, how long it lasted, what you swapped, where you passed through."
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Apply the idea. In which sentence does \"for\" look back to a cause, so Spanish uses por?",
            "options": [
              "Thanks for the help.",
              "This coffee is for my mother.",
              "I'm leaving for Lima.",
              "The report is for Monday."
            ],
            "correctIndex": 0,
            "explanation": "The help already happened: it is the reason you are thanking someone, so it looks back (gracias por la ayuda). The other three point ahead to a recipient, a destination and a deadline, so they take para."
          }
        ]
      },
      {
        "heading": "The test, and the four jobs of para",
        "body": [
          "Why it works: ask \"for what end?\" or \"because of what?\". If the answer is a goal still ahead (to become a doctor, by Friday, for you), use para. If it's a reason, a duration, an exchange or a route, use por.",
          "Para marks a destination (where to), a deadline, a purpose (what for) or a recipient (who for)."
        ],
        "examples": [
          {
            "es": "Salgo para Madrid mañana.",
            "en": "I'm leaving for Madrid tomorrow."
          },
          {
            "es": "El proyecto es para el viernes.",
            "en": "The project is due Friday."
          },
          {
            "es": "Este regalo es para ti.",
            "en": "This gift is for you."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete with por or para.",
            "sentence": "Estudio ___ ser doctora.",
            "answer": "para",
            "explanation": "Para expresses purpose: I study in order to become a doctor."
          },
          {
            "type": "multiple-choice",
            "question": "Apply the test. \"These flowers are for the teacher.\"",
            "options": [
              "Estas flores son para la profesora.",
              "Estas flores son por la profesora.",
              "Estas flores son a la profesora.",
              "Estas flores son de la profesora."
            ],
            "correctIndex": 0,
            "explanation": "The teacher is the person who will receive them, a goal ahead: para. Por la profesora would mean because of her or on her behalf, and de means they already belong to her."
          }
        ]
      },
      {
        "heading": "Por: duration, cause, exchange, movement",
        "body": [
          "Por marks a length of time, a cause or reason, an exchange, or movement through a place.",
          "A note on duration: with a length of time, native speakers most often use no preposition at all (Estudié tres horas) or durante (Estudié durante tres horas). Estudié por tres horas is correct, and common in Latin America, but it's never wrong to leave por out."
        ],
        "examples": [
          {
            "es": "Estudié por tres horas.",
            "en": "I studied for three hours. (Just as natural: Estudié tres horas / durante tres horas.)"
          },
          {
            "es": "No fuimos por la lluvia.",
            "en": "We didn't go because of the rain."
          },
          {
            "es": "Pagué veinte dólares por el libro.",
            "en": "I paid twenty dollars for the book."
          },
          {
            "es": "Caminamos por el parque.",
            "en": "We walked through the park."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which preposition expresses a cause or reason?",
            "options": [
              "para",
              "por",
              "both",
              "neither"
            ],
            "correctIndex": 1,
            "explanation": "Por expresses a cause or reason: por la lluvia (because of the rain). Para expresses purpose or destination, so it isn't \"both\" or \"neither\"."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete with por or para.",
            "sentence": "Te doy mi libro ___ tu revista.",
            "answer": "por",
            "explanation": "An exchange (one thing swapped for another) takes por. Para tu revista would mean the book is meant for the magazine, which makes no sense."
          }
        ]
      },
      {
        "heading": "Fixed expressions with por",
        "body": [
          "Some phrases with por are fixed and very common: por favor, por eso, por supuesto, por ejemplo, por fin, por lo general."
        ],
        "examples": [
          {
            "es": "Por favor, ayúdame.",
            "en": "Please, help me."
          },
          {
            "es": "Por fin llegamos.",
            "en": "We finally arrived."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the fixed expression.",
            "sentence": "___ ejemplo, me gusta el café con leche.",
            "answer": "Por",
            "explanation": "Por ejemplo (for example) is a fixed expression with por."
          }
        ]
      },
      {
        "heading": "Side by side",
        "body": [
          "The same pair of words can change meaning with the preposition: para mí (in my opinion / for me) vs. por mí (on my behalf / because of me)."
        ],
        "examples": [
          {
            "es": "Para mí, esta película es excelente.",
            "en": "In my opinion, this movie is excellent."
          },
          {
            "es": "Lo hice por mí, no por ti.",
            "en": "I did it for my own sake, not for yours."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "Which uses belong to por? (Choose all that apply)",
            "options": [
              "Duration",
              "Deadline",
              "Cause or reason",
              "Exchange of money"
            ],
            "correctIndexes": [
              0,
              2,
              3
            ],
            "explanation": "Por marks duration, cause and exchange of money. A deadline takes para: para el lunes."
          },
          {
            "type": "multiple-choice",
            "question": "\"Thank you for the flowers.\" Which is right?",
            "options": [
              "Gracias por las flores.",
              "Gracias para las flores.",
              "Gracias de las flores.",
              "Gracias a las flores."
            ],
            "correctIndex": 0,
            "explanation": "You thank someone because of something they gave or did, so it's a cause: gracias por. Para would wrongly point to a goal."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Este café es ___ ti.",
        "answer": "para",
        "explanation": "Para ti marks the recipient: the coffee is for you."
      },
      {
        "type": "multiple-choice",
        "question": "Which expression means \"of course\"?",
        "options": [
          "por eso",
          "por fin",
          "por supuesto",
          "por ejemplo"
        ],
        "correctIndex": 2,
        "explanation": "Por supuesto means of course. \"Por eso\" means that's why, \"por fin\" finally, and \"por ejemplo\" for example."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Caminamos ___ el centro de la ciudad.",
        "answer": "por",
        "explanation": "Por marks movement through a place: through the city center."
      },
      {
        "type": "multi-select",
        "question": "Which uses belong to para? (Choose all that apply)",
        "options": [
          "Destination",
          "Cause",
          "Deadline",
          "Recipient"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Para marks a destination, a deadline and a recipient. Cause or reason takes por, not para."
      }
    ]
  },
  {
    "slug": "por-vs-para-2",
    "level": "A2",
    "number": 21,
    "title": "Por vs. Para, Part 2 of 2",
    "summary": "Hear por and para at the doctor's and learn 30 words for health and medical visits.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The idea: the reason behind, or the goal ahead",
        "body": [
          "Remember the rule from Part 1: para points forward to a goal (a purpose, a recipient, a destination, a deadline), while por points back to what is behind something (a cause or reason) or to the way it happens (by phone, through a place, in exchange for money).",
          "A visit to the doctor is full of both, so ask one question each time: is this the reason behind it, or the target it is aimed at? You go to the doctor por a cough (that's why you're there), and you get a syrup para the cough (that's what it's meant to fix)."
        ],
        "examples": [
          {
            "es": "Estoy en casa por la gripe.",
            "en": "I'm at home because of the flu. (the cause → por)"
          },
          {
            "es": "Este jarabe es para la tos.",
            "en": "This syrup is for the cough. (what it's meant to treat → para)"
          },
          {
            "es": "Las pastillas son para mi abuelo.",
            "en": "The pills are for my grandfather. (who receives them → para)"
          },
          {
            "es": "Pedí la cita por teléfono para el lunes.",
            "en": "I booked the appointment by phone for Monday. (the means → por; the target date → para)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"I can't sleep because of the cough.\"",
            "options": [
              "No puedo dormir por la tos.",
              "No puedo dormir para la tos.",
              "No puedo dormir porque la tos.",
              "No puedo dormir de la tos."
            ],
            "correctIndex": 0,
            "explanation": "The cough is the reason behind the sleepless night, so por + noun. Para la tos would mean 'meant to treat the cough', and porque needs a full clause with a verb (porque tengo tos)."
          },
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Hice la cita ___ internet.",
            "answer": "por",
            "en": "I made the appointment [online].",
            "explanation": "The way something is done (por teléfono, por correo, por internet) takes por. Para internet would mean the appointment is meant for the internet."
          }
        ]
      },
      {
        "heading": "Put it into practice",
        "body": [
          "A short visit to the doctor."
        ],
        "examples": [
          {
            "es": "Vengo por un dolor de cabeza muy fuerte.",
            "en": "I've come in because of a very bad headache."
          },
          {
            "es": "¿Desde cuándo tiene el dolor?",
            "en": "How long have you had the pain?"
          },
          {
            "es": "Desde hace dos días. Tomé una pastilla, pero no funcionó.",
            "en": "For two days. I took a pill, but it didn't work."
          },
          {
            "es": "Le voy a recetar algo para el dolor. Tómelo por la mañana y por la noche.",
            "en": "I'm going to prescribe you something for the pain. Take it in the morning and at night."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Why did the patient come to the doctor's office?",
            "options": [
              "Por fiebre",
              "Por un dolor de cabeza",
              "Por una alergia",
              "Por una herida"
            ],
            "correctIndex": 1,
            "explanation": "The patient says \"Vengo por un dolor de cabeza muy fuerte\": he came because of a bad headache, not a fever, allergy or wound."
          },
          {
            "type": "multiple-choice",
            "question": "The patient comes \"por un dolor\" but the doctor prescribes something \"para el dolor\". Why the change?",
            "options": [
              "The pain is the patient's reason for coming; the medicine is aimed at fixing the pain.",
              "The doctor speaks more formally than the patient.",
              "Por is used with vengo and para with recetar, whatever the meaning.",
              "Both mean the same; the doctor just varies the word."
            ],
            "correctIndex": 0,
            "explanation": "Same noun, two directions: por looks back at the cause (why he came), para looks ahead to the goal (what the medicine is for). The choice depends on meaning, not on the verb or on formality."
          }
        ]
      },
      {
        "heading": "Vocabulary: Health & The Doctor",
        "body": [
          "Thirty words for the doctor's office — full of natural por/para contrasts."
        ],
        "examples": [
          {
            "es": "la salud",
            "en": "the health"
          },
          {
            "es": "el doctor / la doctora",
            "en": "the doctor"
          },
          {
            "es": "el consultorio",
            "en": "the doctor's office"
          },
          {
            "es": "la cita",
            "en": "the appointment"
          },
          {
            "es": "el dolor",
            "en": "the pain"
          },
          {
            "es": "doler",
            "en": "to hurt"
          },
          {
            "es": "la fiebre",
            "en": "the fever"
          },
          {
            "es": "la tos",
            "en": "the cough"
          },
          {
            "es": "el resfriado",
            "en": "the cold"
          },
          {
            "es": "la gripe",
            "en": "the flu"
          },
          {
            "es": "la receta",
            "en": "the prescription"
          },
          {
            "es": "la medicina",
            "en": "the medicine"
          },
          {
            "es": "la pastilla",
            "en": "the pill"
          },
          {
            "es": "el jarabe",
            "en": "the syrup"
          },
          {
            "es": "la farmacia",
            "en": "the pharmacy"
          },
          {
            "es": "sentirse",
            "en": "to feel"
          },
          {
            "es": "enfermarse",
            "en": "to get sick"
          },
          {
            "es": "mejorar",
            "en": "to improve / get better"
          },
          {
            "es": "empeorar",
            "en": "to get worse"
          },
          {
            "es": "el síntoma",
            "en": "the symptom"
          },
          {
            "es": "la alergia",
            "en": "the allergy"
          },
          {
            "es": "respirar",
            "en": "to breathe"
          },
          {
            "es": "la enfermera / el enfermero",
            "en": "the nurse"
          },
          {
            "es": "la herida",
            "en": "the wound"
          },
          {
            "es": "romperse",
            "en": "to break (a bone)"
          },
          {
            "es": "la vacuna",
            "en": "the vaccine"
          },
          {
            "es": "el termómetro",
            "en": "the thermometer"
          },
          {
            "es": "la venda",
            "en": "the bandage"
          },
          {
            "es": "torcerse",
            "en": "to twist / sprain"
          },
          {
            "es": "la sala de emergencias",
            "en": "the emergency room"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning.",
            "pairs": [
              {
                "left": "el resfriado",
                "right": "the cold"
              },
              {
                "left": "la gripe",
                "right": "the flu"
              },
              {
                "left": "el jarabe",
                "right": "the syrup"
              },
              {
                "left": "empeorar",
                "right": "to get worse"
              },
              {
                "left": "mejorar",
                "right": "to improve"
              },
              {
                "left": "el síntoma",
                "right": "the symptom"
              },
              {
                "left": "respirar",
                "right": "to breathe"
              },
              {
                "left": "romperse",
                "right": "to break (a bone)"
              },
              {
                "left": "la herida",
                "right": "the wound"
              },
              {
                "left": "enfermarse",
                "right": "to get sick"
              }
            ],
            "explanation": "These ten words describe a visit to the doctor."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Estudié",
          "por",
          "cinco",
          "horas",
          "para",
          "el",
          "examen"
        ],
        "explanation": "Por marks duration (por cinco horas); para marks purpose (para el examen).",
        "translation": "I studied for five hours for the exam."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate this sentence to English.",
        "source": "Para mí, el español es más fácil que el francés.",
        "answer": "In my opinion, Spanish is easier than French.",
        "explanation": "\"Para mí\" here means \"in my opinion,\" a common fixed use of para."
      },
      {
        "type": "multiple-choice",
        "question": "Which preposition would you use for \"I paid $10 for the ticket\"?",
        "options": [
          "para",
          "por",
          "both are the same",
          "neither"
        ],
        "correctIndex": 1,
        "explanation": "An exchange of money takes por: pagué diez dólares por el boleto. \"Para\" is for purpose, destination or recipient, so the two aren't interchangeable here."
      }
    ]
  },
  {
    "slug": "por-vs-para-mastery-check",
    "level": "A2",
    "number": 22,
    "title": "Mastery Check: Por vs. Para",
    "summary": "A focused test of Spanish's trickiest preposition pair, with ambiguous-looking sentences where only context reveals whether por or para is correct.",
    "duration": "10 min",
    "sections": [
      {
        "heading": "Remember the rule",
        "body": [
          "Para looks ahead to a target: a goal or purpose, a recipient, a destination, a deadline, an employer, or a standard you compare against (para ser niño...). Por looks back or along the way: a cause, an exchange or price, a length of time, a route or means, someone you act for the sake of or in place of, and fixed phrases like por favor.",
          "In this check many sentences look the same with either word. Only the context tells you which one is meant, so decide first: is this the target, or the reason / the way?"
        ],
        "examples": [
          {
            "es": "Trabajo para mi tía.",
            "en": "I work for my aunt. (she's my employer → para)"
          },
          {
            "es": "Hoy trabajo por mi tía.",
            "en": "Today I'm working in my aunt's place. (substitution → por)"
          },
          {
            "es": "Para ser lunes, hay poco tráfico.",
            "en": "For a Monday, there's little traffic. (compared with what you'd expect → para)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "«Cambié mi bicicleta ___ una guitarra.» (I swapped my bike for a guitar)",
            "options": [
              "por",
              "para",
              "porque",
              "a"
            ],
            "correctIndex": 0,
            "explanation": "One thing given in exchange for another takes por: cambiar X por Y. Para una guitarra would mean the bike was meant for a guitar."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Trabajo ___ una empresa internacional.",
        "answer": "para",
        "explanation": "Para marks the employer: trabajo para esta empresa means I'm employed by this company."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "El sábado trabajé ___ mi colega, que estaba enferma.",
        "answer": "por",
        "explanation": "Por marks substitution: I worked in my colleague's place, not as her employee."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Compré estas flores ___ mi madre; es su cumpleaños.",
        "answer": "para",
        "explanation": "Para marks who the gift is for."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Compré estas flores ___ mi madre, porque a ella no le gusta ir a la floristería.",
        "answer": "por",
        "explanation": "Here por means on behalf of: I bought the flowers in my mother's place, because she doesn't like going to the florist. Para mi madre would mean the flowers are a gift for her."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence gives the REASON (cause) why someone acted?",
        "options": [
          "Gritó por miedo.",
          "Gritó para asustar a su hermano.",
          "Estudió para el examen.",
          "Viajó para Madrid."
        ],
        "correctIndex": 0,
        "explanation": "Por miedo gives the cause (he shouted out of fear). The other options use para for a purpose or a destination, not a cause."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Caminamos",
          "por",
          "la",
          "ciudad",
          "toda",
          "la",
          "tarde"
        ],
        "translation": "We walked through the city all afternoon.",
        "explanation": "Por expresses movement through a place: por la ciudad."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Salimos",
          "para",
          "la",
          "costa",
          "al",
          "amanecer"
        ],
        "translation": "We left for the coast at dawn.",
        "explanation": "Para expresses the destination of the trip: para la costa."
      },
      {
        "type": "multi-select",
        "question": "Which uses belong to por? (Choose all that apply)",
        "options": [
          "Duration of an action",
          "A final destination",
          "A cause or motive",
          "An exchange (money, favors)"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Por marks duration, a cause or motive, and an exchange. A final destination takes para: salgo para Madrid."
      },
      {
        "type": "matching",
        "instructions": "Match each fixed expression to its meaning.",
        "pairs": [
          {
            "left": "por favor",
            "right": "please"
          },
          {
            "left": "por eso",
            "right": "that's why / therefore"
          },
          {
            "left": "por supuesto",
            "right": "of course"
          },
          {
            "left": "por ejemplo",
            "right": "for example"
          },
          {
            "left": "por fin",
            "right": "finally"
          },
          {
            "left": "por lo general",
            "right": "generally"
          }
        ],
        "explanation": "These six expressions always use por, never para."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Necesito el informe terminado ___ el lunes por la mañana.",
        "answer": "para",
        "explanation": "Para marks the deadline: by Monday morning."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Estuvimos revisando el informe ___ tres días seguidos.",
        "answer": "por",
        "altAnswers": ["durante"],
        "explanation": "Between por and para, only por can mark how long the action lasted. Durante works just as well, and natives often drop the preposition: Estuvimos tres días seguidos revisando el informe."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate this sentence to Spanish.",
        "source": "This medicine is for the pain. Take it for seven days, please.",
        "answer": "Esta medicina es para el dolor. Tómala por siete días, por favor.",
        "altAnswers": [
          "Esta medicina es para el dolor. Tómela por siete días, por favor.",
          "Esta medicina es para el dolor. Tómala durante siete días, por favor.",
          "Esta medicina es para el dolor. Tómela durante siete días, por favor.",
          "Este medicamento es para el dolor. Tómalo por siete días, por favor.",
          "Este medicamento es para el dolor. Tómelo por siete días, por favor."
        ],
        "explanation": "Para el dolor expresses purpose; por siete días expresses duration; por favor is a fixed expression with por."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate this sentence to English.",
        "source": "Pagué cuarenta dólares por estos zapatos, pero los compré para mi hermano.",
        "answer": "I paid forty dollars for these shoes, but I bought them for my brother.",
        "explanation": "Por marks the price paid (an exchange); para marks who the shoes are for."
      },
      {
        "type": "multiple-choice",
        "question": "Which version of this sentence is correct?",
        "options": [
          "David estudia por las noches para terminar su tarea a tiempo.",
          "David estudia para las noches por terminar su tarea a tiempo.",
          "David estudia por las noches por terminar su tarea a tiempo.",
          "David estudia para las noches para terminar su tarea a tiempo."
        ],
        "correctIndex": 0,
        "explanation": "Por las noches gives a period of time (at night), and para terminar gives the purpose. The wrong options swap them, or use por for a purpose or para for a time period."
      },
      {
        "type": "multiple-choice",
        "question": "\"Ana trabaja para Aceites S.A. desde hace diez años.\" What does this sentence mean?",
        "options": [
          "Ana is a permanent employee of the company.",
          "Ana is standing in for someone for a day.",
          "Ana bought the company.",
          "Ana travels toward the company every morning."
        ],
        "correctIndex": 0,
        "explanation": "Trabajar para + a company names your employer: Ana is a permanent employee. Standing in for someone would be trabajar por alguien, and nothing here says she bought the company or is traveling toward it."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Salimos ___ el aeropuerto a las cinco de la mañana.",
        "answer": "para",
        "explanation": "Para marks the destination we're leaving for."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate this sentence to Spanish.",
        "source": "We walked through the park for two hours.",
        "answer": "Caminamos por el parque por dos horas.",
        "altAnswers": [
          "Caminamos por el parque durante dos horas.",
          "Caminamos dos horas por el parque.",
          "Paseamos por el parque durante dos horas.",
          "Paseamos por el parque por dos horas."
        ],
        "explanation": "The first por marks movement through a place; the second marks a length of time."
      }
    ]
  },
  {
    "slug": "personal-a",
    "level": "A2",
    "number": 23,
    "title": "The Personal \"a\"",
    "summary": "Learn when to put the personal a before a direct object that is a specific person (or a named pet).",
    "duration": "10 min",
    "sections": [
      {
        "heading": "The personal a: a marks a person",
        "body": [
          "In Spanish, when the direct object of a sentence is a specific person (or a pet we treat as an individual with its own name), you put the word a right before that direct object. This personal a isn't translated into English: it simply marks that the direct object is someone, not something.",
          "Compare these two sentences: Veo a María (I see María) and Veo la casa (I see the house). In the first, María is a specific person, so we use a. In the second, la casa is a thing, so we don't."
        ],
        "examples": [
          {
            "es": "Veo a María en el parque.",
            "en": "I see María in the park."
          },
          {
            "es": "Busco a mi hermano.",
            "en": "I'm looking for my brother."
          },
          {
            "es": "Veo la casa desde aquí.",
            "en": "I see the house from here."
          },
          {
            "es": "Compro el libro nuevo.",
            "en": "I buy the new book."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence needs the personal a?",
            "options": [
              "Conozco ___ tu padre.",
              "Conozco ___ tu ciudad.",
              "Leo ___ una revista.",
              "Bebo ___ agua."
            ],
            "correctIndex": 0,
            "explanation": "Tu padre is a specific person who receives the action, so he gets the personal a: Conozco a tu padre. A city, a magazine and water are things, so no a."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the personal a if it's needed: \"I visit my grandmother on Sundays.\"",
            "sentence": "Visito ___ mi abuela los domingos.",
            "answer": "a",
            "explanation": "Mi abuela is a specific person and the direct object of visitar, so it takes the personal a."
          }
        ]
      },
      {
        "heading": "Why it is there, and a + el = al",
        "body": [
          "Why does Spanish need it? Word order is free in Spanish (Juan ve a María, A María la ve Juan), and both nouns could be the one doing the action. The a tags the person who receives the action, so you always know who sees whom. Things can't be confused with the doer, so they don't need the tag.",
          "Remember that a combines with the article el to make al: Veo al profesor (a + el profesor = al profesor)."
        ],
        "examples": [
          {
            "es": "Llamo a mi amiga todos los días.",
            "en": "I call my friend every day."
          },
          {
            "es": "Veo al profesor en la oficina.",
            "en": "I see the professor in the office."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "A Pedro lo busca Ana. Who is looking for whom?",
            "options": [
              "Ana is looking for Pedro.",
              "Pedro is looking for Ana.",
              "Pedro and Ana are looking for someone.",
              "Somebody is looking for Ana."
            ],
            "correctIndex": 0,
            "explanation": "The personal a tags the person who receives the action, even when he comes first: a Pedro is the one being looked for, so Ana is the one looking. Word order alone would not tell you."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete with a or al.",
            "sentence": "Espero ___ médico en la sala.",
            "answer": "al",
            "explanation": "Médico is a person, so he takes the personal a, and a + el always joins to make al. A el is never written, and a on its own would leave out the article."
          }
        ]
      },
      {
        "heading": "When not to use the personal a",
        "body": [
          "The personal a isn't used when the direct object is a thing, a place, or an animal we don't treat as an individual. It's also not normally used after hay, because hay always introduces something indefinite or general.",
          "With animals it depends on the context: your own pet with a name is treated like a person (Quiero a mi perro Rex). Animals in general don't take it (Veo animales en el zoológico).",
          "The personal a is also used with indefinite pronouns that refer to people, like alguien and nadie: No veo a nadie en la calle."
        ],
        "examples": [
          {
            "es": "Hay dos estudiantes en la clase.",
            "en": "There are two students in class."
          },
          {
            "es": "Quiero a mi perro Rex.",
            "en": "I love my dog Rex."
          },
          {
            "es": "Veo animales en el zoológico.",
            "en": "I see animals at the zoo."
          },
          {
            "es": "No veo a nadie en la calle.",
            "en": "I don't see anybody on the street."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence does NOT need the personal a?",
            "options": [
              "Busco ___ mi hermana.",
              "Leo ___ el periódico.",
              "Visito ___ mi tío.",
              "Llamo ___ Carlos."
            ],
            "correctIndex": 1,
            "explanation": "The personal a goes before a specific person as direct object: busco a mi hermana, visito a mi tío, llamo a Carlos. El periódico is a thing, so leo el periódico has no a."
          }
        ]
      },
      {
        "heading": "The personal a with tener",
        "body": [
          "With tener, the personal a is generally NOT used when tener expresses simple possession, like family relationships, features or quantities: Tengo dos hermanos, not Tengo a dos hermanos.",
          "However, it is used when tener means having someone physically with you at that moment, in the sense of where they are: Tengo a mi hija en brazos."
        ],
        "examples": [
          {
            "es": "Tengo dos hermanos.",
            "en": "I have two brothers."
          },
          {
            "es": "Tengo tres hijos.",
            "en": "I have three children."
          },
          {
            "es": "Tengo a mi hija en brazos.",
            "en": "I have my daughter in my arms."
          },
          {
            "es": "Tengo al perro en el coche.",
            "en": "I have the dog in the car."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence uses tener correctly?",
            "options": [
              "Tengo a dos hermanos menores.",
              "Tengo a mi hijo dormido en los brazos.",
              "Tengo a tres gatos en casa.",
              "Tengo a una prima en México."
            ],
            "correctIndex": 1,
            "explanation": "Here tener means holding someone (he's physically in your arms), so the personal a is used. The other sentences are plain possession (tengo dos hermanos, tres gatos, una prima), which takes no a."
          }
        ]
      },
      {
        "heading": "Vocabulary: verbs that often take the personal a",
        "body": [
          "These verbs very often have people as their direct object, so you'll use them with the personal a all the time. Learn them as a group."
        ],
        "examples": [
          {
            "es": "buscar",
            "en": "to look for"
          },
          {
            "es": "ver",
            "en": "to see"
          },
          {
            "es": "conocer",
            "en": "to know / to meet"
          },
          {
            "es": "llamar",
            "en": "to call"
          },
          {
            "es": "visitar",
            "en": "to visit"
          },
          {
            "es": "ayudar",
            "en": "to help"
          },
          {
            "es": "esperar",
            "en": "to wait for"
          },
          {
            "es": "invitar",
            "en": "to invite"
          },
          {
            "es": "saludar",
            "en": "to greet"
          },
          {
            "es": "extrañar",
            "en": "to miss (someone)"
          },
          {
            "es": "encontrar",
            "en": "to find"
          },
          {
            "es": "acompañar",
            "en": "to accompany"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each Spanish verb to its English meaning.",
            "pairs": [
              {
                "left": "buscar",
                "right": "to look for"
              },
              {
                "left": "ver",
                "right": "to see"
              },
              {
                "left": "conocer",
                "right": "to know / to meet"
              },
              {
                "left": "llamar",
                "right": "to call"
              },
              {
                "left": "visitar",
                "right": "to visit"
              },
              {
                "left": "ayudar",
                "right": "to help"
              },
              {
                "left": "esperar",
                "right": "to wait for"
              },
              {
                "left": "invitar",
                "right": "to invite"
              },
              {
                "left": "saludar",
                "right": "to greet"
              },
              {
                "left": "extrañar",
                "right": "to miss (someone)"
              },
              {
                "left": "encontrar",
                "right": "to find"
              },
              {
                "left": "acompañar",
                "right": "to accompany"
              }
            ],
            "explanation": "All these verbs usually have people as their direct object, which is why they so often come with the personal a."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Which sentence is correct?",
        "options": [
          "Conozco a Pedro desde hace años.",
          "Conozco Pedro desde hace años.",
          "Conozco a la ciudad de Roma.",
          "Conozco al libro nuevo."
        ],
        "correctIndex": 0,
        "explanation": "Pedro is a specific person as direct object, so conocer needs the personal a: conozco a Pedro. \"Conozco Pedro\" leaves it out, while a city (Roma) and a thing (el libro) never take it."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with a or al, or leave the blank empty if nothing is needed: \"I look after my grandparents at weekends.\"",
        "sentence": "Cuido ___ mis abuelos los fines de semana.",
        "answer": "a",
        "explanation": "Mis abuelos are specific people and the direct object of cuidar, so you use the personal a: Cuido a mis abuelos."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate this sentence to English.",
        "source": "No conozco a nadie en esta oficina todavía.",
        "answer": "I don't know anybody in this office yet.",
        "explanation": "Nadie is a pronoun that refers to people; indefinite pronouns for people, like alguien and nadie, also take the personal a when they're the direct object."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Busco",
          "a",
          "mi",
          "amigo",
          "en",
          "el",
          "café"
        ],
        "translation": "I'm looking for my friend at the café.",
        "explanation": "Mi amigo is a specific person and the direct object of buscar, so it needs the personal a before mi."
      },
      {
        "type": "multi-select",
        "question": "Which sentences need the personal a? (Choose all that apply)",
        "options": [
          "Veo ___ Juan en la tienda.",
          "Veo ___ la tienda desde mi casa.",
          "Ayudo ___ mi vecina con las compras.",
          "Leo ___ el periódico por la mañana.",
          "Invito ___ mis primos a la boda."
        ],
        "correctIndexes": [
          0,
          2,
          4
        ],
        "explanation": "Juan, mi vecina and mis primos are specific people as direct objects, so they need the personal a. La tienda and el periódico are things, so they don't."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate this sentence to Spanish.",
        "source": "I love my dog Max very much.",
        "answer": "Quiero mucho a mi perro Max.",
        "altAnswers": [
          "Amo mucho a mi perro Max."
        ],
        "explanation": "Max is a pet with a name, treated as an individual, so it takes the personal a."
      }
    ]
  },
  {
    "slug": "negation-words-1",
    "level": "A2",
    "number": 24,
    "title": "Negative Words and the Double Negative, Part 1 of 2",
    "summary": "Master nunca, nadie, nada and ninguno, and the double negative Spanish requires (no + verb + negative word).",
    "duration": "7 min",
    "sections": [
      {
        "heading": "No + verb + negative word",
        "body": [
          "Unlike English, Spanish requires two negatives in the same sentence when the negative word comes after the verb: no + verb + negative word. This double negative is required and correct in Spanish, even though it sounds redundant in English.",
          "Compare: No veo a nadie is literally I don't see nobody, but in natural English we say I don't see anybody. Spanish always needs no before the verb when the negative word comes after it."
        ],
        "examples": [
          {
            "es": "No veo a nadie en la sala.",
            "en": "I don't see anybody in the room."
          },
          {
            "es": "No tengo nada en la mochila.",
            "en": "I don't have anything in my backpack."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which is the correct Spanish for \"I don't buy anything\"?",
            "options": [
              "No compro nada.",
              "Compro nada.",
              "No compro algo.",
              "Nada no compro."
            ],
            "correctIndex": 0,
            "explanation": "When the negative word nada comes after the verb, no must stand before the verb: No compro nada. Compro nada leaves the front empty, no... algo mixes a negative with a positive word, and nada no puts two negatives in front."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete with the correct double negative.",
            "sentence": "___ como nada antes de las ocho de la mañana.",
            "answer": "No",
            "explanation": "Nada comes after the verb (como), so the sentence needs no before the verb: No como nada."
          }
        ]
      },
      {
        "heading": "Negative word first: no disappears",
        "body": [
          "If the negative word goes before the verb, no disappears: Nadie viene a la fiesta (Nobody is coming to the party), with no no.",
          "The one rule behind both patterns: something negative must stand in front of the verb. Either no goes there and the negative word follows (No viene nadie), or the negative word itself goes first (Nadie viene). In Spanish, negatives don't cancel each other out as in English logic; they agree, like an adjective agrees with its noun."
        ],
        "examples": [
          {
            "es": "Nadie viene a la fiesta.",
            "en": "Nobody is coming to the party."
          },
          {
            "es": "Nunca voy al gimnasio los domingos.",
            "en": "I never go to the gym on Sundays."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "\"Nobody calls me.\" Which sentences are correct? (Choose all that apply)",
            "options": [
              "Nadie me llama.",
              "No me llama nadie.",
              "Nadie no me llama.",
              "Me llama nadie."
            ],
            "correctIndexes": [
              0,
              1
            ],
            "explanation": "Something negative must stand before the verb: either nadie itself (Nadie me llama) or no, with nadie after (No me llama nadie). Nadie no doubles it before the verb, and Me llama nadie has nothing negative in front."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Correct the sentence.",
            "source": "Nadie no contesta el teléfono.",
            "answer": "Nadie contesta el teléfono.",
            "altAnswers": [
              "No contesta nadie el teléfono."
            ],
            "explanation": "Something negative must stand in front of the verb, and only one thing goes there. Nadie is already in front, so no has to go: Nadie contesta. The other way round is also right: No contesta nadie."
          }
        ]
      },
      {
        "heading": "The main negative words: nunca, nadie, ninguno/ninguna",
        "body": [
          "Nunca (never) is the opposite of siempre (always). Nadie (nobody, no one) is the opposite of alguien (somebody). Ninguno and ninguna (none, not any) are the opposites of alguno and alguna, and they agree in gender with the noun they go with.",
          "Ninguno shortens to ningún before a masculine singular noun, just as uno shortens to un. Ninguna doesn't change before a feminine noun: Ningún libro me interesa, but Ninguna película me interesa. They're almost always singular, even when the English idea is plural: No tengo ningún problema (I don't have any problems)."
        ],
        "examples": [
          {
            "es": "Nunca como carne los viernes.",
            "en": "I never eat meat on Fridays."
          },
          {
            "es": "No conozco a nadie en esta ciudad.",
            "en": "I don't know anybody in this city."
          },
          {
            "es": "No tengo ningún interés en ese tema.",
            "en": "I have no interest in that topic."
          },
          {
            "es": "Ninguna de mis amigas habla alemán.",
            "en": "None of my friends speak German."
          },
          {
            "es": "No hay ninguna razón para preocuparse.",
            "en": "There's no reason to worry."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which is the correct form?",
            "options": [
              "No tengo ninguno problema.",
              "No tengo ningún problema.",
              "No tengo ninguna problema.",
              "No tengo nadie problema."
            ],
            "correctIndex": 1,
            "explanation": "Ninguno shortens to ningún before a masculine singular noun, and problema is masculine: ningún problema. \"Ninguno problema\" doesn't shorten, \"ninguna\" is feminine, and \"nadie\" means nobody, not any."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Which sentence uses the double negative correctly?",
        "options": [
          "Nadie no viene a la fiesta.",
          "No viene nadie a la fiesta.",
          "No nadie viene a la fiesta.",
          "Viene no nadie a la fiesta."
        ],
        "correctIndex": 1,
        "explanation": "When the negative word comes after the verb, you need no before the verb: No viene nadie. \"Nadie no viene\" doubles the negative before the verb, and \"No nadie\" and \"Viene no nadie\" put no in the wrong place."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct negative word.",
        "sentence": "No hay ___ estudiante en la clase hoy; todos están enfermos.",
        "answer": "ningún",
        "explanation": "Ninguno shortens to ningún before a masculine singular noun: ningún estudiante."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate this sentence to English.",
        "source": "Ella nunca llega tarde a las reuniones.",
        "answer": "She never arrives late to meetings.",
        "altAnswers": [
          "She's never late to meetings."
        ],
        "explanation": "Nunca before the verb makes the sentence negative without needing no."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate this sentence to Spanish.",
        "source": "I don't want anything, and I don't know anybody here.",
        "answer": "No quiero nada y no conozco a nadie aquí.",
        "altAnswers": [
          "No quiero nada, y no conozco a nadie aquí.",
          "No quiero nada y no conozco a nadie."
        ],
        "explanation": "With the negative word after the verb, Spanish keeps no before the verb: no quiero nada, no conozco a nadie (with the personal a)."
      }
    ]
  },
  {
    "slug": "negation-words-2",
    "level": "A2",
    "number": 25,
    "title": "Negative Words and the Double Negative, Part 2 of 2",
    "summary": "Practice tampoco and ni...ni, and learn the affirmative/negative word pairs (siempre/nunca, algo/nada, alguien/nadie).",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Tampoco: the negative partner of también",
        "body": [
          "Tampoco means neither or not...either, and it is the negative answer to también. Use it to add a negative to something already negated: No me gusta el café. A mí tampoco. (I don't like coffee. Me neither.)"
        ],
        "examples": [
          {
            "es": "No hablo francés. Mi hermana tampoco habla francés.",
            "en": "I don't speak French. My sister doesn't speak French either."
          },
          {
            "es": "No quiero salir esta noche. Yo tampoco.",
            "en": "I don't want to go out tonight. Me neither."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"My cousins don't play tennis either.\" Which sentence is correct?",
            "options": [
              "Mis primos tampoco juegan al tenis.",
              "Mis primos no tampoco juegan al tenis.",
              "Mis primos también no juegan al tenis.",
              "Mis primos tampoco no juegan al tenis."
            ],
            "correctIndex": 0,
            "explanation": "Tampoco before the verb is the negative in front, so it stands alone. 'También no' doesn't exist (the negative partner of también is tampoco), and adding no next to tampoco doubles the negative before the verb."
          }
        ]
      },
      {
        "heading": "Ni...ni: neither...nor",
        "body": [
          "Ni...ni means neither...nor and negates two things at once: No como ni carne ni pescado (I eat neither meat nor fish). When ni...ni comes before the verb, you don't need no: Ni Juan ni Pedro vinieron a la reunión."
        ],
        "examples": [
          {
            "es": "No como ni carne ni pescado.",
            "en": "I eat neither meat nor fish."
          },
          {
            "es": "Ni Juan ni Pedro vinieron a la reunión.",
            "en": "Neither Juan nor Pedro came to the meeting."
          },
          {
            "es": "No tengo ni tiempo ni dinero para el viaje.",
            "en": "I have neither time nor money for the trip."
          }
        ],
        "checkpoint": [
          {
            "type": "word-order",
            "prompt": "Put the words in the right order.",
            "words": [
              "Ni",
              "mi",
              "padre",
              "ni",
              "mi",
              "madre",
              "cocinan",
              "hoy"
            ],
            "translation": "Neither my father nor my mother is cooking today.",
            "explanation": "When ni...ni comes before the verb, you don't add no: the two ni words already make the sentence negative."
          }
        ]
      },
      {
        "heading": "The same rule as nunca and nadie",
        "body": [
          "Remember the rule from Part 1: something negative must stand before the verb. Tampoco and ni follow it exactly like nunca and nadie: in front of the verb they stand alone (Yo tampoco voy), after the verb they need no in front (No voy tampoco). Each one is simply the negative partner of an affirmative word: también → tampoco, o...o → ni...ni."
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence is correct?",
            "options": [
              "No voy tampoco.",
              "Voy tampoco.",
              "Tampoco no voy.",
              "No tampoco voy."
            ],
            "correctIndex": 0,
            "explanation": "Something negative must stand before the verb. With tampoco after the verb, no goes in front: No voy tampoco. Voy tampoco has nothing negative in front, Tampoco no voy puts two negatives there, and no tampoco is not a Spanish order."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Correct the sentence.",
            "source": "Ni el bar ni la tienda no abren hoy.",
            "answer": "Ni el bar ni la tienda abren hoy.",
            "altAnswers": [
              "No abren hoy ni el bar ni la tienda."
            ],
            "explanation": "Ni...ni already stands in front of the verb, so it makes the sentence negative by itself and no has to go. With the verb first, you would say No abren hoy ni el bar ni la tienda."
          }
        ]
      },
      {
        "heading": "Vocabulary: affirmative and negative pairs",
        "body": [
          "These words come in opposite pairs. Learning them together helps you remember when to use each one."
        ],
        "examples": [
          {
            "es": "siempre",
            "en": "always"
          },
          {
            "es": "nunca",
            "en": "never"
          },
          {
            "es": "alguien",
            "en": "somebody"
          },
          {
            "es": "nadie",
            "en": "nobody"
          },
          {
            "es": "algo",
            "en": "something"
          },
          {
            "es": "nada",
            "en": "nothing"
          },
          {
            "es": "alguno / alguna",
            "en": "some"
          },
          {
            "es": "ninguno / ninguna",
            "en": "none, not any"
          },
          {
            "es": "también",
            "en": "also"
          },
          {
            "es": "tampoco",
            "en": "neither, not either"
          },
          {
            "es": "o...o",
            "en": "either...or"
          },
          {
            "es": "ni...ni",
            "en": "neither...nor"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each Spanish word to its English meaning.",
            "pairs": [
              {
                "left": "siempre",
                "right": "always"
              },
              {
                "left": "nunca",
                "right": "never"
              },
              {
                "left": "alguien",
                "right": "somebody"
              },
              {
                "left": "nadie",
                "right": "nobody"
              },
              {
                "left": "algo",
                "right": "something"
              },
              {
                "left": "nada",
                "right": "nothing"
              },
              {
                "left": "alguno / alguna",
                "right": "some"
              },
              {
                "left": "ninguno / ninguna",
                "right": "none, not any"
              },
              {
                "left": "también",
                "right": "also"
              },
              {
                "left": "tampoco",
                "right": "neither, not either"
              },
              {
                "left": "o...o",
                "right": "either...or"
              },
              {
                "left": "ni...ni",
                "right": "neither...nor"
              }
            ],
            "explanation": "Each negative word has an affirmative partner: siempre/nunca, alguien/nadie, algo/nada, alguno/ninguno, también/tampoco."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "No",
          "hablo",
          "ni",
          "alemán",
          "ni",
          "italiano"
        ],
        "translation": "I speak neither German nor Italian.",
        "explanation": "No + verb + ni...ni makes the double negative: keep no because ni...ni comes after the verb."
      },
      {
        "type": "multi-select",
        "question": "Which sentences are grammatically correct? (Choose all that apply)",
        "options": [
          "No tengo ningún problema.",
          "Tengo ningún problema.",
          "Nadie llama a la puerta.",
          "No nadie llama a la puerta.",
          "No hablo ni inglés ni francés."
        ],
        "correctIndexes": [
          0,
          2,
          4
        ],
        "explanation": "No tengo ningún problema is correct: ningún comes after the verb, so no goes before it. Tengo ningún problema is wrong because no is missing. Nadie llama a la puerta is correct: nadie comes before the verb, so there's no no. No nadie llama a la puerta is wrong because no and a negative word never combine before the verb. No hablo ni inglés ni francés is correct: ni...ni after no negates both things."
      }
    ]
  },
  {
    "slug": "mente-adverbs-1",
    "level": "A2",
    "number": 26,
    "title": "Adverbs in -mente, Part 1 of 2",
    "summary": "Form adverbs of manner from adjectives with -mente and learn how written accents carry over.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Feminine adjective + -mente",
        "body": [
          "To form an adverb of manner from an adjective, take the feminine singular form of the adjective and add -mente. This ending works like -ly in English.",
          "If the masculine adjective ends in -o, change it to -a before adding -mente: rápido becomes rápida and then rápidamente. If the adjective has one form for masculine and feminine (it ends in -e or a consonant), just add -mente to that form: fácil becomes fácilmente; elegante becomes elegantemente."
        ],
        "examples": [
          {
            "es": "rápido → rápidamente",
            "en": "quickly"
          },
          {
            "es": "lento → lentamente",
            "en": "slowly"
          },
          {
            "es": "fácil → fácilmente",
            "en": "easily"
          },
          {
            "es": "elegante → elegantemente",
            "en": "elegantly"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Turn the adjective into an adverb.",
            "sentence": "Ana camina ___ (lento) porque le duele el pie.",
            "answer": "lentamente",
            "hint": "Feminine form of the adjective + -mente.",
            "explanation": "Lento becomes lenta (feminine), then add -mente: lentamente."
          },
          {
            "type": "multiple-choice",
            "question": "Tranquilo means 'calm'. How do you say 'calmly'?",
            "options": [
              "tranquilamente",
              "tranquilomente",
              "tranquilmente",
              "tranquilomento"
            ],
            "correctIndex": 0,
            "explanation": "Tranquilo ends in -o, so switch to the feminine tranquila and add -mente: tranquilamente. Tranquilomente keeps the masculine -o, the classic mistake."
          }
        ]
      },
      {
        "heading": "Why feminine? It was la mente",
        "body": [
          "Why feminine? -mente was once a separate feminine noun, la mente (the mind). Clara mente meant 'with a clear mind', so the adjective had to agree with mente in the feminine. The two words later fused into one, which is also why the adjective keeps its own accent (see the next section)."
        ],
        "examples": [
          {
            "es": "feliz → felizmente",
            "en": "happily"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Why is \"quietly\" silenciosamente and not silenciosomente?",
            "options": [
              "Because -mente was once the feminine noun la mente, so the adjective agrees with it",
              "Because adverbs are always feminine in Spanish",
              "Because -o words never take endings",
              "Because it is easier to say"
            ],
            "correctIndex": 0,
            "explanation": "La mente (the mind) is feminine, and the adjective once agreed with it as a separate word: silenciosa mente, 'with a quiet mind'. The words fused, but the feminine -a stayed. Adverbs have no gender of their own, so the other reasons don't hold."
          }
        ]
      },
      {
        "heading": "Accents: what happens to the adjective's written accent",
        "body": [
          "If the base adjective has a written accent (tilde), the -mente adverb keeps that same accent in the same place, even though the word is now longer. The rule is simple: never remove or move the original adjective's written accent.",
          "For example, fácil already has an accent on the a, so fácilmente keeps it. The same goes for rápido, with its accent on the first a: rápidamente keeps it. An adjective with no accent, like lento, makes an adverb with no accent: lentamente."
        ],
        "examples": [
          {
            "es": "fácil → fácilmente",
            "en": "easily"
          },
          {
            "es": "difícil → difícilmente",
            "en": "hardly, unlikely"
          },
          {
            "es": "rápido → rápidamente",
            "en": "quickly"
          },
          {
            "es": "común → comúnmente",
            "en": "commonly"
          },
          {
            "es": "cortés → cortésmente",
            "en": "courteously"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which adverb is spelled correctly?",
            "options": [
              "dificilmente",
              "difícilmente",
              "difícilménte",
              "dificílmente"
            ],
            "correctIndex": 1,
            "explanation": "An adverb in -mente keeps the adjective's accent where it was: difícil → difícilmente. \"Dificilmente\" loses it, and \"difícilménte\" and \"dificílmente\" move or add accents."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct adverb.",
        "sentence": "Mi jefe siempre explica las instrucciones ___ (claro).",
        "answer": "claramente",
        "hint": "Feminine form of the adjective + -mente.",
        "explanation": "Claro becomes clara (feminine), then add -mente: claramente."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence forms the adverb correctly?",
        "options": [
          "Ella conduce cuidadosomente.",
          "Ella conduce cuidadosamente.",
          "Ella conduce cuidadomente.",
          "Ella conduce cuidadosoamente."
        ],
        "correctIndex": 1,
        "explanation": "To make an adverb, take the feminine adjective and add -mente: cuidadosa → cuidadosamente. \"Cuidadosomente\" uses the masculine, \"cuidadomente\" drops -osa, and \"cuidadosoamente\" adds an extra o."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate this sentence to Spanish.",
        "source": "He answered the question honestly and directly.",
        "answer": "Respondió a la pregunta honesta y directamente.",
        "altAnswers": [
          "Respondió la pregunta honesta y directamente.",
          "Contestó la pregunta honesta y directamente.",
          "Contestó a la pregunta honesta y directamente.",
          "Respondió a la pregunta honestamente y directamente.",
          "Respondió la pregunta honestamente y directamente.",
          "Contestó la pregunta honestamente y directamente.",
          "Contestó a la pregunta honestamente y directamente."
        ],
        "explanation": "When two -mente adverbs are joined by y, it's most natural for only the last one to take the ending: honesta y directamente. Honestamente y directamente is also correct. You'll see this rule in Part 2."
      }
    ]
  },
  {
    "slug": "mente-adverbs-2",
    "level": "A2",
    "number": 27,
    "title": "Adverbs in -mente, Part 2 of 2",
    "summary": "Learn to join two -mente adverbs (clara y lentamente) and practice the most common -mente adverbs.",
    "duration": "5 min",
    "sections": [
      {
        "heading": "Two adverbs in a row: only the last takes -mente",
        "body": [
          "When two or more -mente adverbs come in a row, joined by y or pero, normally only the last one takes -mente. The ones before it stay in their plain feminine form, without -mente.",
          "For example, instead of Habló claramente y lentamente (correct, but repetitive), it's more natural to say Habló clara y lentamente. The -mente on the last adverb is understood to apply to the earlier ones too."
        ],
        "examples": [
          {
            "es": "Habló clara y lentamente.",
            "en": "She spoke clearly and slowly."
          },
          {
            "es": "Explicó el problema simple y directamente.",
            "en": "He explained the problem simply and directly."
          },
          {
            "es": "Trabaja rápida pero cuidadosamente.",
            "en": "She works quickly but carefully."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"They drove slowly and calmly.\" Which is the most natural?",
            "options": [
              "Condujeron lenta y tranquilamente.",
              "Condujeron lento y tranquilamente.",
              "Condujeron lentamente y tranquila.",
              "Condujeron lentos y tranquilos."
            ],
            "correctIndex": 0,
            "explanation": "Only the last adverb takes -mente, and the first stays in the feminine form (lenta), because both share the one feminine -mente. Lento keeps the masculine, and lentos / tranquilos are adjectives agreeing with 'they'."
          },
          {
            "type": "word-order",
            "prompt": "Put the words in the right order.",
            "words": [
              "Escribió",
              "el",
              "informe",
              "clara",
              "y",
              "cuidadosamente"
            ],
            "translation": "She wrote the report clearly and carefully.",
            "explanation": "When two -mente adverbs are joined by y, normally only the second takes -mente: clara y cuidadosamente (claramente y cuidadosamente is correct but heavier)."
          }
        ]
      },
      {
        "heading": "Why one -mente is enough",
        "body": [
          "Remember where -mente comes from: the feminine noun mente (mind). Clara y lentamente was once 'with a clear and slow mind', one noun shared by two adjectives. That's why the earlier ones stay feminine (clara, not claro) and why one -mente is enough."
        ],
        "examples": [
          {
            "es": "Respondió honesta y abiertamente.",
            "en": "He answered honestly and openly."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"They drove slowly and carefully.\" Which is the most natural?",
            "options": [
              "Condujeron lenta y cuidadosamente.",
              "Condujeron lento y cuidadosamente.",
              "Condujeron lentamente y cuidadosa.",
              "Condujeron lentos y cuidadosos."
            ],
            "correctIndex": 0,
            "explanation": "Only the last adverb takes -mente, and the first stays in the feminine form (lenta), because both share the one feminine -mente. Lento keeps the masculine, and lentos / cuidadosos are adjectives agreeing with 'they'."
          }
        ]
      },
      {
        "heading": "Vocabulary: adjectives and their adverbs",
        "body": [
          "These common adjectives make some of the most frequent adverbs in Spanish. Practice turning each one into its adverb."
        ],
        "examples": [
          {
            "es": "rápidamente",
            "en": "quickly"
          },
          {
            "es": "lentamente",
            "en": "slowly"
          },
          {
            "es": "fácilmente",
            "en": "easily"
          },
          {
            "es": "difícilmente",
            "en": "hardly, unlikely"
          },
          {
            "es": "claramente",
            "en": "clearly"
          },
          {
            "es": "simplemente",
            "en": "simply"
          },
          {
            "es": "felizmente",
            "en": "happily"
          },
          {
            "es": "honestamente",
            "en": "honestly"
          },
          {
            "es": "directamente",
            "en": "directly"
          },
          {
            "es": "cuidadosamente",
            "en": "carefully"
          },
          {
            "es": "generalmente",
            "en": "generally"
          },
          {
            "es": "especialmente",
            "en": "especially"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each adverb to its English meaning.",
            "pairs": [
              {
                "left": "rápidamente",
                "right": "quickly"
              },
              {
                "left": "lentamente",
                "right": "slowly"
              },
              {
                "left": "fácilmente",
                "right": "easily"
              },
              {
                "left": "difícilmente",
                "right": "hardly, unlikely"
              },
              {
                "left": "claramente",
                "right": "clearly"
              },
              {
                "left": "simplemente",
                "right": "simply"
              },
              {
                "left": "felizmente",
                "right": "happily"
              },
              {
                "left": "honestamente",
                "right": "honestly"
              },
              {
                "left": "directamente",
                "right": "directly"
              },
              {
                "left": "cuidadosamente",
                "right": "carefully"
              },
              {
                "left": "generalmente",
                "right": "generally"
              },
              {
                "left": "especialmente",
                "right": "especially"
              }
            ],
            "explanation": "Each of these adverbs is the feminine form of its adjective plus -mente."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate this sentence to English.",
        "source": "Normalmente llego al trabajo a las ocho.",
        "answer": "I normally arrive at work at eight.",
        "altAnswers": [
          "I usually get to work at eight.",
          "I usually arrive at work at eight.",
          "I normally get to work at eight.",
          "Normally I arrive at work at eight.",
          "Normally, I arrive at work at eight.",
          "Normally I get to work at eight.",
          "Normally, I get to work at eight."
        ],
        "explanation": "Normalmente is normal (one form, ends in a consonant) + -mente, with no other changes."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Hablamos",
          "lenta",
          "y",
          "claramente",
          "en",
          "la",
          "reunión"
        ],
        "translation": "We spoke slowly and clearly in the meeting.",
        "explanation": "Normally only the last adverb in the series takes -mente: lenta y claramente (more natural than lentamente y claramente)."
      },
      {
        "type": "multi-select",
        "question": "Which adverbs are spelled correctly? (Choose all that apply)",
        "options": [
          "rápidamente",
          "rapidamente",
          "fácilmente",
          "facilmente",
          "felizmente"
        ],
        "correctIndexes": [
          0,
          2,
          4
        ],
        "explanation": "Adverbs keep the adjective's accent: rápido → rápidamente, fácil → fácilmente, and feliz has none, so felizmente. \"Rapidamente\" and \"facilmente\" are missing the accent."
      }
    ]
  },
  {
    "slug": "asking-giving-directions-1",
    "level": "A2",
    "number": 28,
    "title": "How to Ask for and Give Directions, Part 1 of 2",
    "summary": "Learn to ask for directions politely and give them with formal usted commands (siga, gire, cruce, tome).",
    "duration": "5 min",
    "sections": [
      {
        "heading": "How to ask for directions politely",
        "body": [
          "When you're lost in the street, first get someone's attention politely. Say Perdón or Disculpe before you ask your question.",
          "To ask how to get somewhere, use ¿Cómo llego a...? or ¿Sabe dónde está...?",
          "You can also ask whether a place is near or far with ¿Está cerca/lejos de aquí?"
        ],
        "examples": [
          {
            "es": "Disculpe, ¿me puede ayudar? Estoy perdido.",
            "en": "Excuse me, can you help me? I'm lost."
          },
          {
            "es": "¿Cómo llego a la estación de tren?",
            "en": "How do I get to the train station?"
          },
          {
            "es": "¿Está lejos de aquí la farmacia?",
            "en": "Is the pharmacy far from here?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What is the most polite way to start asking a stranger for directions in the street?",
            "options": [
              "Oye, dime cómo llegar.",
              "Perdón, ¿me puede ayudar?",
              "¿Qué haces?",
              "Ven aquí."
            ],
            "correctIndex": 1,
            "explanation": "With a stranger, open politely with Perdón and use usted: ¿me puede ayudar? \"Oye, dime\" and \"Ven aquí\" are informal tú commands and sound rude to a stranger, and \"¿Qué haces?\" doesn't ask for help."
          }
        ]
      },
      {
        "heading": "Giving directions: usted commands",
        "body": [
          "To give directions to a stranger in the street, Spanish normally uses the formal usted command, not the tú command, because you're talking to someone you don't know.",
          "The most common verbs are seguir (siga), continuar (continúe), girar (gire), doblar (doble), cruzar (cruce) and tomar (tome).",
          "Siga/continúe derecho means go straight. Gire/doble a la derecha or a la izquierda means turn right/left. Cruce la calle means cross the street. Tome la primera/segunda calle means take the first/second street."
        ],
        "examples": [
          {
            "es": "Siga derecho hasta el semáforo.",
            "en": "Go straight until the traffic light."
          },
          {
            "es": "Gire a la izquierda en la esquina.",
            "en": "Turn left at the corner."
          },
          {
            "es": "Tome la segunda calle a la derecha.",
            "en": "Take the second street on the right."
          },
          {
            "es": "Cruce la calle y el museo está enfrente.",
            "en": "Cross the street and the museum is right in front of you."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Tell a stranger: \"Turn right.\"",
            "options": [
              "Gire a la derecha.",
              "Gira a la derecha.",
              "Girar a la derecha.",
              "Giro a la derecha."
            ],
            "correctIndex": 0,
            "explanation": "A stranger in the street gets the usted command: gire. Gira is the tú command (for a friend), girar is just the infinitive, and giro means \"I turn\"."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the formal command to give directions.",
            "sentence": "___ derecho dos cuadras y después gire a la derecha.",
            "answer": "Siga",
            "hint": "The usted command of seguir.",
            "explanation": "Siga is the formal (usted) command of seguir, the right form for giving an instruction to a stranger."
          }
        ]
      },
      {
        "heading": "How to build any usted command",
        "body": [
          "How to build any usted command: start from the yo form of the present, drop the -o, and add the 'opposite' vowel: -ar verbs take -e (tomo → tome, giro → gire), -er and -ir verbs take -a (sigo → siga, vuelvo → vuelva). The vowel swap is the signal that this is an instruction, not a statement (usted toma = you take; tome = take!). Spelling adjusts to keep the sound: cruzar → cruce."
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Subir means 'to go up'. Tell a stranger: \"Go up this street.\"",
            "options": [
              "Suba esta calle.",
              "Sube esta calle.",
              "Sube usted esta calle.",
              "Subir esta calle."
            ],
            "correctIndex": 0,
            "explanation": "Subir is an -ir verb, so the usted command takes the opposite vowel -a: subo → suba. Sube is the tú command (or 'he goes up'), and the infinitive isn't a command."
          },
          {
            "type": "fill-blank",
            "prompt": "Poner (yo pongo): give the usted command.",
            "sentence": "___ el mapa en la mesa, por favor.",
            "answer": "Ponga",
            "altAnswers": [
              "ponga"
            ],
            "explanation": "Start from the yo form pongo, drop the -o and add the opposite vowel: poner is an -er verb, so it takes -a: ponga. Pone would be \"you put\" (a statement), and pongue swaps in the -ar vowel."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Which command would you use to tell a stranger to turn left?",
        "options": [
          "Dobla a la izquierda",
          "Doble a la izquierda",
          "Doblas a la izquierda",
          "Doblar a la izquierda"
        ],
        "correctIndex": 1,
        "explanation": "With a stranger, use the formal usted command: doble. \"Dobla\" is the informal tú command, \"Doblas\" is a statement (you turn), and \"Doblar\" is the infinitive."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the formal command.",
        "sentence": "___ a la izquierda en la esquina.",
        "answer": "Doble",
        "altAnswers": ["Gire", "gire", "doble"],
        "hint": "The usted command of doblar (or girar).",
        "explanation": "Girar → giro → gire: -ar verb, opposite vowel -e. Doblar → doble works too."
      },
      {
        "type": "multi-select",
        "question": "Which of these expressions can you use to ask for directions?",
        "options": [
          "¿Cómo llego a...?",
          "Me gusta mucho este lugar.",
          "¿Dónde está...?",
          "Vivo aquí desde hace años.",
          "¿Está cerca de aquí?"
        ],
        "correctIndexes": [
          0,
          2,
          4
        ],
        "explanation": "¿Cómo llego a...?, ¿Dónde está...? and ¿Está cerca de aquí? all ask for directions. \"Me gusta mucho este lugar\" and \"Vivo aquí desde hace años\" are statements, not questions about the way."
      },
      {
        "type": "matching",
        "instructions": "Match each Spanish command to its English meaning.",
        "pairs": [
          {
            "left": "Siga derecho",
            "right": "Go straight"
          },
          {
            "left": "Gire a la derecha",
            "right": "Turn right"
          },
          {
            "left": "Cruce la calle",
            "right": "Cross the street"
          },
          {
            "left": "Tome la primera calle",
            "right": "Take the first street"
          }
        ],
        "explanation": "These are the most common formal (usted) commands for giving directions to a stranger."
      }
    ]
  },
  {
    "slug": "asking-giving-directions-2",
    "level": "A2",
    "number": 29,
    "title": "How to Ask for and Give Directions, Part 2 of 2",
    "summary": "Say where places are with al lado de, enfrente de, detrás de, entre and a dos cuadras de, and use landmarks like la esquina and el semáforo.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Prepositions and location expressions",
        "body": [
          "To say where a place is, use: al lado de (next to), enfrente de (in front of / across from), detrás de (behind), entre (between), en la esquina de (on the corner of), a dos cuadras/manzanas de (two blocks from), cerca de (close to) and lejos de (far from).",
          "For a city block, Latin America says cuadra and Spain says manzana.",
          "Two rules cover all of them. A place's location takes estar (el banco está al lado de...), not ser. And most of these end in de, so de + el contracts to del: al lado del banco, enfrente del hotel, cerca del parque."
        ],
        "examples": [
          {
            "es": "El banco está al lado del supermercado.",
            "en": "The bank is next to the supermarket."
          },
          {
            "es": "La plaza está entre la iglesia y el parque.",
            "en": "The square is between the church and the park."
          },
          {
            "es": "El hotel está a dos cuadras de aquí.",
            "en": "The hotel is two blocks from here."
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each location expression to its English meaning.",
            "pairs": [
              {
                "left": "al lado de",
                "right": "next to"
              },
              {
                "left": "enfrente de",
                "right": "in front of / across from"
              },
              {
                "left": "detrás de",
                "right": "behind"
              },
              {
                "left": "a dos cuadras de",
                "right": "two blocks from"
              }
            ],
            "explanation": "These location expressions are essential for saying where one place is in relation to another when you give directions."
          },
          {
            "type": "multiple-choice",
            "question": "\"The cinema is behind the hospital.\"",
            "options": [
              "El cine está detrás del hospital.",
              "El cine es detrás del hospital.",
              "El cine está detrás de el hospital.",
              "El cine está detrás el hospital."
            ],
            "correctIndex": 0,
            "explanation": "Location takes estar, detrás needs de, and de + el contracts to del. Es uses ser, which never gives a location of a place."
          }
        ]
      },
      {
        "heading": "Landmarks and street vocabulary",
        "body": [
          "When you give or ask for directions, it helps to mention landmarks: la esquina (corner), la cuadra/la manzana (city block), el semáforo (traffic light), la plaza (square), el cruce (crossing/intersection), la calle (street) and la avenida (avenue).",
          "Mentioning a landmark after the command helps the other person check that they're on the right track."
        ],
        "examples": [
          {
            "es": "Doble en la esquina donde está el semáforo.",
            "en": "Turn at the corner where the traffic light is."
          },
          {
            "es": "Pase el cruce con mucho cuidado.",
            "en": "Cross the intersection very carefully."
          },
          {
            "es": "La plaza principal está cerca del cruce.",
            "en": "The main square is near the intersection."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "Which of these words are useful landmarks when giving directions?",
            "options": [
              "el semáforo",
              "la esquina",
              "el cumpleaños",
              "la plaza",
              "el paraguas",
              "el cruce"
            ],
            "correctIndexes": [
              0,
              1,
              3,
              5
            ],
            "explanation": "El semáforo, la esquina, la plaza and el cruce are common street landmarks; el cumpleaños (birthday) and el paraguas (umbrella) have nothing to do with giving directions."
          }
        ]
      },
      {
        "heading": "Put it into practice: asking for directions in the street",
        "body": [
          "Read this dialogue between a lost tourist and a woman who lives in the neighborhood. Notice how the tourist asks for directions politely and how the woman uses usted commands to explain the way step by step."
        ],
        "examples": [
          {
            "es": "Turista: Disculpe, señora, ¿me puede ayudar? Busco el Museo de Arte.",
            "en": "Tourist: Excuse me, ma'am, can you help me? I'm looking for the Art Museum."
          },
          {
            "es": "Señora: Claro. Siga derecho por esta calle dos cuadras.",
            "en": "Woman: Of course. Go straight down this street two blocks."
          },
          {
            "es": "Señora: Luego gire a la derecha en la esquina, al lado de la farmacia.",
            "en": "Woman: Then turn right at the corner, next to the pharmacy."
          },
          {
            "es": "Señora: Cruce la plaza y el museo está justo detrás del semáforo.",
            "en": "Woman: Cross the square and the museum is just behind the traffic light."
          },
          {
            "es": "Turista: Muchas gracias, ¡es usted muy amable!",
            "en": "Tourist: Thank you very much, you're very kind!"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the woman's answer with the correct preposition.",
            "sentence": "El museo está ___ del semáforo, no delante.",
            "answer": "detrás",
            "hint": "It's the opposite of delante.",
            "explanation": "Detrás de means behind, the opposite of delante de (in front of)."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate this sentence to English.",
        "source": "Continúe derecho hasta la plaza y después gire a la izquierda.",
        "answer": "Continue straight until the square and then turn left.",
        "altAnswers": [
          "Go straight until the square and then turn left.",
          "Keep going straight to the square and then turn left.",
          "Continue straight to the square and then turn left.",
          "Go straight to the square and then turn left.",
          "Keep going straight until the square and then turn left."
        ],
        "explanation": "Continúe is the formal command of continuar; hasta marks the point where that part of the route ends."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate this sentence to Spanish.",
        "source": "Excuse me, is the museum far from here?",
        "answer": "Disculpe, ¿está lejos de aquí el museo?",
        "altAnswers": [
          "Perdón, ¿el museo está lejos de aquí?",
          "Disculpe, ¿el museo está lejos de aquí?",
          "Perdón, ¿está lejos de aquí el museo?",
          "Disculpe, ¿está el museo lejos de aquí?",
          "Perdón, ¿está el museo lejos de aquí?"
        ],
        "explanation": "Disculpe and Perdón are polite ways to address a stranger, and lejos de aquí asks about the distance."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in the right order.",
        "words": [
          "Gire",
          "a",
          "la",
          "derecha",
          "en",
          "la",
          "esquina"
        ],
        "translation": "Turn right at the corner.",
        "explanation": "The formal command Gire comes first, then the direction (a la derecha) and the landmark (en la esquina)."
      },
      {
        "type": "multiple-choice",
        "question": "A tourist in the street asks you the way to the post office. What is the best way to start your answer with a formal command?",
        "options": [
          "Sigue derecho dos cuadras.",
          "Siga derecho dos cuadras.",
          "Sigues derecho dos cuadras.",
          "Seguir derecho dos cuadras."
        ],
        "correctIndex": 1,
        "explanation": "Siga is the formal (usted) command of seguir, right for a stranger. \"Sigue\" is the informal tú command, \"Sigues\" is a statement, and \"Seguir\" is the infinitive."
      }
    ]
  },
  {
    "slug": "at-the-restaurant-1",
    "level": "A2",
    "number": 30,
    "title": "At the Restaurant, Part 1 of 2",
    "summary": "Learn to ask for a table or give your booking name, recognize the key restaurant words (la carta, el plato del día, la propina) and order politely with para mí and quisiera.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "The principle: soften every request",
        "body": [
          "The principle of restaurant Spanish is to soften every request. Instead of a bare quiero or a command like dame, use a softened form: quisiera or quería (I'd like), ¿podría...? or ¿me trae...? (could you...?), or para mí... (for me...).",
          "Why: a bare quiero or dame sounds demanding to a waiter, while the softened forms are what people actually say. The politeness comes from the verb form itself (quisiera, podríamos), not only from adding por favor."
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "Which of these are softened requests you can make to a waiter? Choose all that apply.",
            "options": [
              "¿Me trae un vaso de agua?",
              "¿Podría traerme un vaso de agua?",
              "Dame un vaso de agua.",
              "Quiero un vaso de agua."
            ],
            "correctIndexes": [
              0,
              1
            ],
            "explanation": "¿Me trae...? and ¿Podría...? ask rather than order, so they sound polite. Dame is a bare command and a bare quiero sounds demanding, even though both are grammatically fine."
          }
        ]
      },
      {
        "heading": "Arriving: your booking",
        "body": [
          "Before you sit down, it's normal to say whether you have a reservation. If you don't, you can simply ask whether there's a table free.",
          "The phrase Tengo una reserva a nombre de... (I have a reservation under the name...) is how you give your name to the waiter or waitress when you arrive."
        ],
        "examples": [
          {
            "es": "Tengo una reserva a nombre de Carlos.",
            "en": "I have a reservation under the name Carlos."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Tengo una reserva a ___ de Ana.",
            "en": "I have a reservation under the [name] of Ana.",
            "answer": "nombre",
            "hint": "Literally: 'in the name of'.",
            "explanation": "The fixed phrase is a nombre de + person, the Spanish for 'under the name of'."
          }
        ]
      },
      {
        "heading": "Your table: where and for how many",
        "body": [
          "You can also ask for a particular spot, such as una mesa junto a la ventana (a table by the window), or say how many you are: una mesa para dos (a table for two).",
          "Smoking is now banned inside restaurants in Spain and in many Latin American countries, so you may be asked whether you'd rather sit dentro (inside) or en la terraza (outside)."
        ],
        "examples": [
          {
            "es": "¿Tiene una mesa para dos, por favor?",
            "en": "Do you have a table for two, please?"
          },
          {
            "es": "¿Podríamos sentarnos junto a la ventana?",
            "en": "Could we sit by the window?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "It is a sunny day and you want to eat outside. What do you ask for?",
            "options": [
              "Una mesa en la terraza, por favor.",
              "Una mesa dentro, por favor.",
              "Una mesa junto a la ventana, por favor.",
              "Una mesa para la terraza, por favor."
            ],
            "correctIndex": 0,
            "explanation": "Outside is en la terraza. Dentro means inside, junto a la ventana is by the window (still inside), and para la terraza would mean a table meant for the terrace, not where you want to sit."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the request.",
            "sentence": "Una mesa ___ cuatro, por favor.",
            "answer": "para",
            "explanation": "How many people the table is for is para + number: una mesa para cuatro. De cuatro or por cuatro are not how it is said."
          }
        ]
      },
      {
        "heading": "Who serves you: camarero or mesero",
        "body": [
          "There are a few essential words you'll need to recognize in any Spanish-speaking restaurant.",
          "One important difference is regional: in Spain a waiter or waitress is el camarero / la camarera, while much of Latin America prefers el mesero / la mesera. Both are understood almost everywhere, but it helps to know which is more common in each country."
        ],
        "examples": [
          {
            "es": "El mesero nos recomendó el plato del día.",
            "en": "The waiter recommended the daily special to us. (Mesero is Latin American; in Spain: camarero.)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which word for 'waiter' is most common in much of Latin America?",
            "options": [
              "el camarero",
              "el mesero",
              "el cocinero",
              "el cliente"
            ],
            "correctIndex": 1,
            "explanation": "Mesero is the most common word in much of Latin America; \"camarero\" is typical of Spain. \"El cocinero\" is the cook, and \"el cliente\" is the customer."
          }
        ]
      },
      {
        "heading": "The menu and the parts of a meal",
        "body": [
          "La carta (in many countries also called el menú) lists the dishes; in Spain, el menú usually means the fixed-price menú del día. El plato del día is today's special. A typical meal has la entrada (starter), el plato principal (main course) and el postre (dessert), with una bebida (a drink). At the end, don't forget la propina (tip)."
        ],
        "examples": [
          {
            "es": "¿Nos puede traer la carta, por favor?",
            "en": "Could you bring us the menu, please?"
          },
          {
            "es": "De postre, quiero un flan.",
            "en": "For dessert, I want a flan."
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each part of the meal to its meaning.",
            "pairs": [
              {
                "left": "la entrada",
                "right": "the starter"
              },
              {
                "left": "el plato principal",
                "right": "the main course"
              },
              {
                "left": "el postre",
                "right": "dessert"
              },
              {
                "left": "la propina",
                "right": "the tip"
              }
            ],
            "explanation": "A meal runs la entrada, el plato principal, el postre, and la propina is what you leave at the end."
          },
          {
            "type": "multiple-choice",
            "question": "In a restaurant in Spain you ask for el menú. What will you most likely get?",
            "options": [
              "The fixed-price menu of the day",
              "The list of every dish",
              "The bill",
              "Today's single special dish"
            ],
            "correctIndex": 0,
            "explanation": "In Spain el menú usually means the fixed-price menú del día. The full list of dishes is la carta, the bill is la cuenta, and one special dish is el plato del día."
          }
        ]
      },
      {
        "heading": "Ordering your food",
        "body": [
          "Spanish has several polite, natural ways to order.",
          "Para mí... (for me...) is a simple way to say which dish you want, especially when everyone at the table orders in turn.",
          "Yo quisiera... is even more polite. Quisiera is a form of querer that softens the request, like 'I would like' in English, and it's the most common polite way to order in a restaurant (softer than Yo quiero...).",
          "If you can't decide, ask ¿Qué me recomienda? (What do you recommend?), or ask for more details with ¿Cómo es el plato de pollo? (What's the chicken dish like?)"
        ],
        "examples": [
          {
            "es": "Para mí, la ensalada César, por favor.",
            "en": "For me, the Caesar salad, please."
          },
          {
            "es": "Yo quisiera el pescado a la plancha.",
            "en": "I would like the grilled fish."
          },
          {
            "es": "¿Qué me recomienda usted?",
            "en": "What do you recommend (to me)?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which of these sounds most polite and natural when ordering in a restaurant?",
            "options": [
              "Yo quiero el pollo.",
              "Yo quisiera el pollo.",
              "Dame el pollo.",
              "Yo como el pollo."
            ],
            "correctIndex": 1,
            "explanation": "Quisiera softens a request and sounds most polite. \"Yo quiero\" is more direct, \"Dame\" is a blunt command, and \"Yo como el pollo\" means I eat the chicken, not a request."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Which phrase do you typically use to ask for a table when you arrive without a booking?",
        "options": [
          "¿Me podría traer la cuenta?",
          "¿Tiene una mesa para dos?",
          "Soy vegetariano.",
          "¿Está incluida la propina?"
        ],
        "correctIndex": 1,
        "explanation": "¿Tiene una mesa para dos? asks if there's a free table. \"¿Me podría traer la cuenta?\" asks for the bill, \"Soy vegetariano\" is about food, and \"¿Está incluida la propina?\" asks about the tip."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the polite way to order.",
        "sentence": "Yo ___ el pescado, por favor.",
        "answer": "quisiera",
        "hint": "The polite form of 'I would like', from querer.",
        "explanation": "Quisiera is the soft, polite way to say what you'd like when ordering; it's more courteous than quiero."
      },
      {
        "type": "multi-select",
        "question": "Which of these words mean 'waiter/waitress'? Select all that apply.",
        "options": [
          "el camarero",
          "el mesero",
          "el cocinero",
          "la camarera"
        ],
        "correctIndexes": [
          0,
          1,
          3
        ],
        "explanation": "Camarero/camarera (Spain) and mesero (Latin America) mean waiter or waitress. \"El cocinero\" is the cook."
      },
      {
        "type": "matching",
        "instructions": "Match each Spanish phrase to its English meaning.",
        "pairs": [
          {
            "left": "La cuenta, por favor.",
            "right": "The check, please."
          },
          {
            "left": "Tengo una reserva a nombre de Ana.",
            "right": "I have a reservation under the name of Ana."
          },
          {
            "left": "¿Nos puede traer la carta, por favor?",
            "right": "Could you bring us the menu, please?"
          },
          {
            "left": "Yo quisiera el pescado a la plancha.",
            "right": "I would like the grilled fish."
          }
        ],
        "explanation": "These are the key phrases from this lesson for arriving at a restaurant and ordering."
      }
    ]
  },
  {
    "slug": "at-the-restaurant-2",
    "level": "A2",
    "number": 31,
    "title": "At the Restaurant, Part 2 of 2",
    "summary": "Learn to make polite requests with ¿Me podría traer...?, explain allergies and dietary needs, and ask for, split and pay the bill.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Ask, don't command: ¿Me podría traer...?",
        "body": [
          "The rule from Part 1 carries on: a request to the waiter is softened with the conditional, ¿Me podría traer...? (or ¿Nos podría traer...? for the whole table). Why: a plain command (tráigame) tells the waiter what to do, while the conditional asks, and asking is what sounds polite. The waiter gets usted, so it's podría, not the tú form podrías.",
          "To ask politely for something extra, use ¿Me podría traer...? (Could you bring me...?). It uses the conditional of poder, which sounds softer than a plain command."
        ],
        "examples": [
          {
            "es": "¿Me podría traer un poco más de pan?",
            "en": "Could you bring me a bit more bread?"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the polite request.",
            "sentence": "¿Me ___ traer la sal, por favor?",
            "answer": "podría",
            "hint": "The conditional form of poder.",
            "explanation": "¿Me podría traer...? uses the conditional podría to soften the request, so it sounds more polite than a direct command."
          }
        ]
      },
      {
        "heading": "¿Nos podría...?: asking for the whole table",
        "body": [
          "The same structure works with nos (us): ¿Nos podría traer la cuenta, por favor? (Could you bring us the bill, please?) is one of the most useful phrases for the end of a meal."
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Ask the waiter to bring your table some water.",
            "options": [
              "¿Nos podría traer agua, por favor?",
              "¿Nos podrías traer agua, por favor?",
              "¿Les podría traer agua, por favor?",
              "¿Nos podría traemos agua, por favor?"
            ],
            "correctIndex": 0,
            "explanation": "Nos makes it \"bring us\", and the waiter gets usted, so podría. Podrías is the tú form, les would mean \"bring them\", and podría is followed by the infinitive traer."
          }
        ]
      },
      {
        "heading": "Allergies and special diets",
        "body": [
          "If you have a dietary restriction, it's important to be able to say so clearly. An allergy is a lasting trait, so it takes ser, and alérgico agrees with the person: Soy alérgico/a a los frutos secos (I'm allergic to nuts), Soy vegetariano/a (I'm vegetarian) or Necesito algo sin gluten (I need something gluten-free).",
          "You can also ask directly what's available: ¿Tiene algo sin carne? (Do you have anything without meat?)"
        ],
        "examples": [
          {
            "es": "Soy alérgica a los mariscos.",
            "en": "I'm allergic to shellfish."
          },
          {
            "es": "¿Tienen algo sin gluten?",
            "en": "Do you have anything gluten-free?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Your friend Marta is allergic to eggs. What does she tell the waiter?",
            "options": [
              "Soy alérgica al huevo.",
              "Estoy alérgica al huevo.",
              "Soy alérgico al huevo.",
              "Tengo alérgica al huevo."
            ],
            "correctIndex": 0,
            "explanation": "An allergy is a lasting trait, so it takes ser, and alérgica agrees with Marta. Estoy treats it as a passing state, alérgico is the masculine form, and tener does not go with this adjective."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the request.",
            "sentence": "Necesito un plato ___ lactosa.",
            "answer": "sin",
            "explanation": "Sin means \"without\", the word for a dish free of something: sin gluten, sin carne, sin lactosa. Con would mean the opposite."
          }
        ]
      },
      {
        "heading": "Paying the bill",
        "body": [
          "When you've finished eating, the most common way to ask for the bill is simply La cuenta, por favor.",
          "In some countries the tip is already included in the price, so it's useful to ask ¿Está incluida la propina? (Is the tip included?)",
          "You can also say how you're going to pay: pagar en efectivo (to pay in cash) or pagar con tarjeta (to pay by card).",
          "When several people eat together, you may want to dividir la cuenta (to split the check)."
        ],
        "examples": [
          {
            "es": "La cuenta, por favor.",
            "en": "The check, please."
          },
          {
            "es": "¿Está incluida la propina?",
            "en": "Is the tip included?"
          },
          {
            "es": "¿Podemos dividir la cuenta?",
            "en": "Can we split the check?"
          }
        ],
        "checkpoint": [
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Translate to Spanish.",
            "source": "Can we pay by card?",
            "answer": "¿Podemos pagar con tarjeta?",
            "altAnswers": [
              "¿Podemos pagar con la tarjeta?"
            ],
            "explanation": "Pagar con tarjeta means 'to pay by card'; the alternative is pagar en efectivo, 'to pay in cash'."
          }
        ]
      },
      {
        "heading": "In practice: arriving and choosing",
        "body": [
          "Read this complete dialogue, from arriving to paying, to see how all these phrases come together in a real conversation.",
          "Mesero: Buenas noches, ¿tiene una reserva? / Cliente: Sí, tengo una reserva a nombre de Laura, para dos personas.",
          "Mesero: Perfecto, síganme. ¿Les gustaría una mesa junto a la ventana? / Cliente: Sí, perfecto, gracias.",
          "Mesero: Aquí tienen la carta. ¿Qué les puedo ofrecer para beber? / Cliente: Para mí, agua mineral, por favor."
        ],
        "examples": [
          {
            "es": "¿Qué le puedo ofrecer para beber?",
            "en": "What can I get you to drink?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "In the dialogue, what does Laura order to drink?",
            "options": [
              "Mineral water",
              "A glass of wine",
              "Nothing yet",
              "A coffee"
            ],
            "correctIndex": 0,
            "explanation": "Para mí, agua mineral: \"for me, mineral water\". Para mí is the quick way to say which item you want when the waiter asks."
          }
        ]
      },
      {
        "heading": "In practice: ordering and paying",
        "body": [
          "Mesero: ¿Ya saben qué van a pedir? / Cliente: Yo quisiera el plato del día. Y una pregunta: soy alérgica a los frutos secos, ¿el plato del día los lleva? / Mesero: No, no se preocupe, no lleva frutos secos.",
          "(After the meal) Cliente: ¿Nos podría traer la cuenta, por favor? / Mesero: Claro, enseguida. / Cliente: ¿Está incluida la propina? / Mesero: No, se agrega aparte. / Cliente: Entendido, vamos a pagar con tarjeta y dividir la cuenta, por favor."
        ],
        "examples": [
          {
            "es": "No se preocupe, no lleva frutos secos.",
            "en": "Don't worry, it doesn't have nuts in it."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Why does Laura ask about el plato del día?",
            "options": [
              "She is allergic to nuts and checks it has none.",
              "She wants to know the price.",
              "She wants a bigger portion.",
              "She wants it without meat."
            ],
            "correctIndex": 0,
            "explanation": "Soy alérgica a los frutos secos, ¿el plato del día los lleva?: she says she is allergic to nuts and asks whether the dish has them. Nothing is said about price, size or meat."
          },
          {
            "type": "multi-select",
            "question": "According to the dialogue, which two things does the customer ask for at the end of the meal? Select both.",
            "options": [
              "La carta",
              "La cuenta",
              "Pagar con tarjeta",
              "Una mesa junto a la ventana"
            ],
            "correctIndexes": [
              1,
              2
            ],
            "explanation": "At the end she asks for the bill (¿Nos podría traer la cuenta?) and says they'll pay by card. She asked for \"la carta\" (the menu) and a table earlier, not at the end."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "¿Me podría traer un poco más de agua, por favor?",
        "answer": "Could you bring me a little more water, please?",
        "altAnswers": [
          "Could you bring me a bit more water, please?"
        ],
        "explanation": "¿Me podría traer...? uses the conditional to make a polite request, like 'Could you bring me...?' in English."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I am vegetarian. Do you have anything without meat?",
        "answer": "Soy vegetariano. ¿Tiene algo sin carne?",
        "altAnswers": [
          "Soy vegetariana. ¿Tiene algo sin carne?",
          "Soy vegetariano. ¿Tienen algo sin carne?",
          "Soy vegetariana. ¿Tienen algo sin carne?"
        ],
        "explanation": "Soy vegetariano/a states a dietary restriction, and ¿Tiene algo sin carne? asks what's available."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a polite request.",
        "words": [
          "¿Nos",
          "podría",
          "traer",
          "la",
          "cuenta,",
          "por",
          "favor?"
        ],
        "translation": "Could you bring us the check, please?",
        "explanation": "Nos (to us) goes before the conjugated verb podría, then comes the infinitive traer; the conditional podría makes the request polite."
      },
      {
        "type": "multiple-choice",
        "question": "In the practice dialogue, why does the customer mention that she's allergic to nuts?",
        "options": [
          "To ask for the bill",
          "To make sure the daily special doesn't contain any",
          "To book a table",
          "To pay by card"
        ],
        "correctIndex": 1,
        "explanation": "She mentions her nut allergy to make sure the dish of the day doesn't contain nuts. It has nothing to do with the bill, a reservation or paying by card."
      }
    ]
  },
  {
    "slug": "preterite-drill-1",
    "level": "A2",
    "number": 32,
    "title": "The Preterite: Extra Practice, Part 1 of 3",
    "summary": "Practice the regular -ar, -er and -ir preterite endings and the irregular stems tuv-, estuv-, pud- and pus-.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Regular -ar verbs",
        "body": [
          "Remember the rule: the preterite tells what happened and finished. Regular -ar verbs swap -ar for -é, -aste, -ó, -amos, -asteis, -aron; the stress falls on the ending, so habló (he spoke) differs from hablo (I speak) only by the accent."
        ],
        "examples": [
          {
            "es": "Ayer hablé con mi jefe sobre el proyecto.",
            "en": "Yesterday I talked with my boss about the project."
          },
          {
            "es": "Ellos compraron una casa nueva el mes pasado.",
            "en": "They bought a new house last month."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Nosotros ___ (cocinar) la cena anoche.",
            "answer": "cocinamos",
            "hint": "preterite, nosotros",
            "explanation": "The nosotros ending for -ar verbs is -amos: cocinamos."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct preterite form of 'trabajar' for yo?",
            "options": [
              "trabajo",
              "trabajé",
              "trabajaba",
              "trabajaré"
            ],
            "correctIndex": 1,
            "explanation": "The yo preterite of -ar verbs ends in accented -é: trabajé. \"Trabajo\" is present, \"trabajaba\" is imperfect, and \"trabajaré\" is future."
          }
        ]
      },
      {
        "heading": "Regular -er and -ir verbs",
        "body": [
          "-er and -ir verbs share one set of endings: -í, -iste, -ió, -imos, -isteis, -ieron. The nosotros form of -ar and -ir verbs looks like the present (vivimos, hablamos): a time word like ayer tells you it's past."
        ],
        "examples": [
          {
            "es": "Comí en ese restaurante la semana pasada.",
            "en": "I ate at that restaurant last week."
          },
          {
            "es": "Vivieron en Madrid durante dos años.",
            "en": "They lived in Madrid for two years."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Tú ___ (escribir) una carta muy bonita.",
            "answer": "escribiste",
            "hint": "preterite, tú",
            "explanation": "Escribir is a regular -ir verb: the tú preterite ending is -iste → escribiste."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct preterite form of 'volver' for ella?",
            "options": [
              "volvió",
              "volvía",
              "volverá",
              "vuelve"
            ],
            "correctIndex": 0,
            "explanation": "A single completed return → preterite volvió. Volvía is the imperfect, volverá the future and vuelve the present."
          }
        ]
      },
      {
        "heading": "Irregular verbs: a new stem",
        "body": [
          "Some verbs swap their whole stem in the preterite and then take a special set of endings with no accents: -e, -iste, -o, -imos, -isteis, -ieron. Tener → tuv-, estar → estuv-, poder → pud-, poner → pus-: tuve, estuvo, pudimos, pusieron. Learn the stem and the rest follows."
        ],
        "examples": [
          {
            "es": "Tuve que salir temprano ayer.",
            "en": "I had to leave early yesterday."
          },
          {
            "es": "Estuvimos en la reunión toda la mañana.",
            "en": "We were in the meeting all morning."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Ella ___ (poner) las llaves en la mesa.",
            "answer": "puso",
            "hint": "stem pus-",
            "explanation": "Poner has the irregular preterite stem pus-, with no accent on the ending: puso."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct preterite form of 'poder' for yo?",
            "options": [
              "podí",
              "pude",
              "puedí",
              "podió"
            ],
            "correctIndex": 1,
            "explanation": "Poder uses the irregular stem pud- with unaccented endings: pude. Podí, puedí and podió don't exist."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Ayer ___ (yo, estudiar) toda la tarde.",
        "answer": "estudié",
        "hint": "preterite, yo",
        "explanation": "Estudiar is a regular -ar verb: the yo preterite ends in accented -é → estudié."
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct preterite form of 'tener' for tú?",
        "options": [
          "tuviste",
          "tenías",
          "tendrás",
          "tienes"
        ],
        "correctIndex": 0,
        "explanation": "The preterite of tener uses the stem tuv-: tuviste. Tenías is the imperfect, tendrás the future and tienes the present."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Anoche vimos una película muy interesante.",
        "answer": "Last night we watched a very interesting movie.",
        "explanation": "Vimos is the preterite of ver (we saw / we watched), for one completed action last night."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mis padres ___ (venir) a visitarme el fin de semana pasado.",
        "answer": "vinieron",
        "hint": "stem vin-",
        "explanation": "Venir has the preterite stem vin-; the ellos ending is -ieron → vinieron."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "La",
          "semana",
          "pasada",
          "fuimos",
          "a",
          "la",
          "playa"
        ],
        "explanation": "Fuimos is the preterite of ir (we went) for one finished trip; the time phrase la semana pasada can go first or last.",
        "translation": "Last week we went to the beach.",
        "altOrders": [
          [
            "Fuimos",
            "a",
            "la",
            "playa",
            "la",
            "semana",
            "pasada"
          ]
        ]
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct preterite form of 'hacer' for ella?",
        "options": [
          "hació",
          "hizo",
          "hace",
          "hacía"
        ],
        "correctIndex": 1,
        "explanation": "Hacer's preterite stem is hic-, and before -o the c becomes z to keep the sound: hizo. Hació doesn't exist; hace is present and hacía imperfect."
      }
    ]
  },
  {
    "slug": "preterite-drill-2",
    "level": "A2",
    "number": 33,
    "title": "The Preterite: Extra Practice, Part 2 of 3",
    "summary": "Practice decir, traer and -ducir verbs (-eron, not -ieron) and tell ser and ir apart in the preterite.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Irregulars: decir, traer and -ducir verbs",
        "body": [
          "Remember the rule: irregular stems take the accent-free endings -e, -iste, -o, -imos, -isteis. When the new stem ends in j (decir → dij-, traer → traj-, -ducir → -duj-), the i of -ieron disappears, because after a j the unstressed i of the ending is lost (-ieron becomes -eron): dijeron, trajeron, tradujeron."
        ],
        "examples": [
          {
            "es": "Ellos dijeron la verdad al final.",
            "en": "They told the truth in the end."
          },
          {
            "es": "Trajeron comida para todos.",
            "en": "They brought food for everyone."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which is the correct preterite form of 'decir' for ellos?",
            "options": [
              "dijeron",
              "dijieron",
              "decieron",
              "dijaron"
            ],
            "correctIndex": 0,
            "explanation": "Stems ending in j drop the i of -ieron: dijeron. Dijieron and decieron are common learner errors, and dijaron doesn't exist."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Yo ___ (traducir) el documento al inglés.",
            "answer": "traduje",
            "hint": "stem traduj-",
            "explanation": "Verbs in -ducir take the stem -duj- with unaccented endings: traduje."
          }
        ]
      },
      {
        "heading": "Ser and ir: identical forms",
        "body": [
          "Ser and ir have exactly the same forms in the preterite (fui, fuiste, fue, fuimos, fuisteis, fueron), so the context tells you which verb is meant: a destination with a (fui a la playa) means ir; a description or a profession (fue un día largo, fue profesora) means ser."
        ],
        "examples": [
          {
            "es": "Fui al cine el sábado.",
            "en": "I went to the movies on Saturday."
          },
          {
            "es": "Fue un día muy largo.",
            "en": "It was a very long day."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "In 'Fue profesora durante veinte años', which verb does fue come from?",
            "options": [
              "ser",
              "ir",
              "estar",
              "tener"
            ],
            "correctIndex": 0,
            "explanation": "Being a teacher is a profession, so the verb is ser: fue profesora. Ir shares the form fue but doesn't fit, and estar and tener have other forms (estuvo, tuvo)."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Nosotros ___ (ir) a la playa el domingo.",
            "answer": "fuimos",
            "hint": "preterite of ir",
            "explanation": "Ir and ser share the preterite fui, fuiste, fue, fuimos...; context tells you it means \"we went\" here."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Yo ___ (pagar) la cuenta ayer.",
        "answer": "pagué",
        "hint": "g changes to gu",
        "explanation": "In the yo form, g becomes gu before é to keep the hard g sound: pagué."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "She said she wasn't hungry.",
        "answer": "Ella dijo que no tenía hambre.",
        "explanation": "Dijo (preterite) reports the single act of saying; tenía (imperfect) describes her state at that moment. Tener hambre = to be hungry."
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct preterite form of 'saber' for nosotros?",
        "options": [
          "supimos",
          "sabíamos",
          "sabremos",
          "sepimos"
        ],
        "correctIndex": 0,
        "explanation": "Saber has the irregular preterite stem sup-: supimos. Sabíamos is the imperfect and sabremos the future; sepimos doesn't exist."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Los niños ___ (pedir) helado de postre.",
        "answer": "pidieron",
        "hint": "e→i, ellos",
        "explanation": "-Ir stem-changing verbs change e → i in the third person of the preterite: pidieron."
      },
      {
        "type": "matching",
        "instructions": "Match each Spanish item to its English meaning.",
        "pairs": [
          {
            "left": "fui",
            "right": "I went / I was"
          },
          {
            "left": "tuve",
            "right": "I had"
          },
          {
            "left": "hice",
            "right": "I did / I made"
          },
          {
            "left": "dije",
            "right": "I said"
          },
          {
            "left": "pude",
            "right": "I was able to"
          },
          {
            "left": "puse",
            "right": "I put"
          }
        ],
        "explanation": "These are all irregular yo preterites: fui (ir/ser), tuve (tener), hice (hacer), dije (decir), pude (poder), puse (poner)."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence uses the preterite correctly?",
        "options": [
          "Ella trabaja aquí desde 2015.",
          "Ella trabajó aquí el año pasado.",
          "Ella trabajando aquí ahora.",
          "Ella trabaja aquí ayer."
        ],
        "correctIndex": 1,
        "explanation": "El año pasado marks a finished period → trabajó. Trabaja aquí ayer mixes the present with ayer, trabajando needs a conjugated verb, and trabaja desde 2015 is present."
      }
    ]
  },
  {
    "slug": "preterite-drill-3",
    "level": "A2",
    "number": 34,
    "title": "The Preterite: Extra Practice, Part 3 of 3",
    "summary": "Practice yo spelling changes (busqué, llegué, empecé), the e→i and o→u changes in él and ellos (pidió, durmió), and the preterite vs. the present.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Verbs with a spelling change",
        "body": [
          "Remember the rule: the yo ending -é would change the sound of c, g and z, so the spelling changes to keep it: -car → -qué (busqué), -gar → -gué (llegué), -zar → -cé (empecé). Only yo changes; busco / buscó keep their c because o doesn't soften it."
        ],
        "examples": [
          {
            "es": "Llegué tarde a la clase.",
            "en": "I arrived late to class."
          },
          {
            "es": "Empecé el trabajo nuevo ayer.",
            "en": "I started the new job yesterday."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Yo ___ (buscar) las llaves por todas partes.",
            "answer": "busqué",
            "hint": "c changes to qu in the yo form",
            "explanation": "In the yo form, c becomes qu before é to keep the k sound: busqué."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct preterite form of 'jugar' for yo?",
            "options": [
              "jugué",
              "juegué",
              "jugé",
              "juegé"
            ],
            "correctIndex": 0,
            "explanation": "Jugar changes g to gu before é (jugué) and doesn't take the ue stem change in the preterite, so juegué, jugé and juegé are wrong."
          }
        ]
      },
      {
        "heading": "Verbs with e→i and o→u in the third person",
        "body": [
          "-Ir verbs that change their stem in the present (pedir → pide, dormir → duerme) change again in the preterite, but only in the third person: e → i (pidió, pidieron) and o → u (durmió, durmieron). Yo, tú, nosotros and vosotros keep the infinitive stem: pedí, dormimos."
        ],
        "examples": [
          {
            "es": "Ella pidió un café con leche.",
            "en": "She ordered a coffee with milk."
          },
          {
            "es": "Ellos durmieron ocho horas anoche.",
            "en": "They slept eight hours last night."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "El camarero ___ (servir) la comida rápido.",
            "answer": "sirvió",
            "hint": "e→i",
            "explanation": "-Ir stem-changing verbs change e → i in the third person of the preterite: sirvió."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct preterite form of 'dormir' for ella?",
            "options": [
              "dormió",
              "durmió",
              "durmía",
              "duermió"
            ],
            "correctIndex": 1,
            "explanation": "Dormir changes o → u in the third person of the preterite: durmió. Dormió has no change and duermió uses the present-tense change."
          }
        ]
      },
      {
        "heading": "Contrast with the present",
        "body": [
          "Keep the present and preterite apart: normalmente / siempre + present for a habit now; ayer / anoche / el lunes pasado + preterite for one finished event. The accent on the last syllable (comí, tomé) is often the only clue."
        ],
        "examples": [
          {
            "es": "Normalmente como a las dos, pero ayer comí a la una.",
            "en": "I usually eat at two, but yesterday I ate at one."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence is in the preterite?",
            "options": [
              "Como pan todos los días.",
              "Comí pan ayer.",
              "Estoy comiendo pan.",
              "Voy a comer pan."
            ],
            "correctIndex": 1,
            "explanation": "Ayer marks a finished moment in the past → comí. The others are present habit, present progressive and future."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "¿Dónde ___ (tú, poner) mis llaves?",
        "answer": "pusiste",
        "hint": "stem pus-",
        "explanation": "Poner has the irregular preterite stem pus-: pusiste."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Llegamos al aeropuerto muy tarde.",
        "answer": "We arrived at the airport very late.",
        "explanation": "Llegamos is both present and preterite for -ar verbs; here the context (a trip that happened) makes it the past: we arrived."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "No",
          "me",
          "dijeron",
          "la",
          "verdad"
        ],
        "explanation": "Dijeron is the ellos preterite of decir (-eron after j, not -ieron); me (to me) goes before the verb, right after no.",
        "translation": "They didn't tell me the truth."
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct preterite form of 'leer' for él?",
        "options": [
          "leyó",
          "leió",
          "leó",
          "leiió"
        ],
        "correctIndex": 0,
        "explanation": "Between two vowels, the i of -ió becomes y: leyó. \"Leió\" keeps the i, \"leó\" drops it, and \"leiió\" doubles it."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Nosotros ___ (dormir) muy poco anoche.",
        "answer": "dormimos",
        "hint": "no vowel change in the nosotros form",
        "explanation": "The o → u change of dormir only happens in the third person (durmió, durmieron); nosotros stays dormimos."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "They brought their own food to the party.",
        "answer": "Trajeron su propia comida a la fiesta.",
        "explanation": "Traer has the stem traj-, and like dijeron it drops the i: trajeron."
      }
    ]
  },
  {
    "slug": "imperfect-drill-1",
    "level": "A2",
    "number": 35,
    "title": "The Imperfect: Extra Practice, Part 1 of 3",
    "summary": "Practice the regular imperfect endings (-aba for -ar verbs, -ía for -er and -ir verbs) for past habits and descriptions.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Regular -ar verbs",
        "body": [
          "Remember the rule: the imperfect paints the past as ongoing or repeated (what used to happen, what things were like), not as one finished event. Regular -ar verbs swap -ar for -aba, -abas, -aba, -ábamos, -abais, -aban. Only nosotros carries a written accent (-ábamos), and yo and él share the same form, so add a subject when it's unclear."
        ],
        "examples": [
          {
            "es": "Cuando era niño, jugaba en el parque todos los días.",
            "en": "When I was a kid, I used to play in the park every day."
          },
          {
            "es": "Mis abuelos vivían en el campo.",
            "en": "My grandparents used to live in the countryside."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Nosotros ___ (cocinar) juntos los domingos.",
            "answer": "cocinábamos",
            "hint": "imperfect, nosotros",
            "explanation": "-Ar verbs take -ábamos in the imperfect nosotros form, with an accent: cocinábamos."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct imperfect form of 'hablar' for yo?",
            "options": [
              "hablé",
              "hablaba",
              "hablo",
              "hablaré"
            ],
            "correctIndex": 1,
            "explanation": "The imperfect of -ar verbs ends in -aba: hablaba. Hablé is the preterite, hablo the present and hablaré the future."
          }
        ]
      },
      {
        "heading": "Regular -er and -ir verbs",
        "body": [
          "-Er and -ir verbs share one set of imperfect endings: -ía, -ías, -ía, -íamos, -íais, -ían. Every form has the accent on the í, and there are no stem changes: tener → tenía, querer → quería, even though the present says tiene, quiere."
        ],
        "examples": [
          {
            "es": "Comíamos juntos cada noche.",
            "en": "We used to eat together every night."
          },
          {
            "es": "Vivía en esa ciudad de pequeño.",
            "en": "I lived in that city as a child."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Ellos ___ (escribir) cartas a sus amigos.",
            "answer": "escribían",
            "hint": "imperfect, ellos",
            "explanation": "-Ir verbs take -ía endings in the imperfect: escribían."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct imperfect form of 'tener' for tú?",
            "options": [
              "tuviste",
              "tenías",
              "tendrás",
              "tienes"
            ],
            "correctIndex": 1,
            "explanation": "Tener is regular in the imperfect: tenías. Tuviste is the preterite, tendrás the future and tienes the present."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "De niña, yo ___ (jugar) con muñecas.",
        "answer": "jugaba",
        "hint": "imperfect, yo",
        "explanation": "A childhood habit → imperfect: jugaba (-ar → -aba)."
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct imperfect form of 'ver' for nosotros?",
        "options": [
          "veíamos",
          "vimos",
          "vemos",
          "veremos"
        ],
        "correctIndex": 0,
        "explanation": "Ver is irregular in the imperfect because it keeps the e: veíamos. Vimos is the preterite, vemos the present and veremos the future."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Cuando vivíamos en México, comíamos tacos cada semana.",
        "answer": "When we lived in Mexico, we used to eat tacos every week.",
        "altAnswers": [
          "When we lived in Mexico, we ate tacos every week.",
          "When we lived in Mexico, we would eat tacos every week.",
          "When we were living in Mexico, we used to eat tacos every week.",
          "When we lived in Mexico we used to eat tacos every week.",
          "When we lived in Mexico we ate tacos every week."
        ],
        "explanation": "The imperfect expresses past habits: vivíamos and comíamos = we lived, we used to eat."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mis padres ___ (trabajar) en el mismo edificio.",
        "answer": "trabajaban",
        "hint": "imperfect, ellos",
        "explanation": "-Ar verbs take -aban in the imperfect ellos form: trabajaban."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "De",
          "niño",
          "leía",
          "mucho"
        ],
        "explanation": "Leía is imperfect because reading a lot was a childhood habit (de niño), not a single event.",
        "translation": "As a child, I used to read a lot.",
        "altOrders": [
          [
            "Leía",
            "mucho",
            "de",
            "niño"
          ]
        ]
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct imperfect form of 'ser' for yo?",
        "options": [
          "fui",
          "era",
          "soy",
          "seré"
        ],
        "correctIndex": 1,
        "explanation": "Ser is irregular in the imperfect: era. Fui is the preterite, soy the present and seré the future."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "___ (ser) las ocho cuando empezó la película.",
        "answer": "Eran",
        "hint": "clock time in the past",
        "explanation": "Clock time in the past is background, so it takes the imperfect, and las ocho is plural: eran."
      }
    ]
  },
  {
    "slug": "imperfect-drill-2",
    "level": "A2",
    "number": 36,
    "title": "The Imperfect: Extra Practice, Part 2 of 3",
    "summary": "Practice the three irregular imperfects (era, iba, veía) and use the imperfect for descriptions and repeated actions.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "The three irregular verbs: ser, ir, ver",
        "body": [
          "Remember the rule: only three verbs are irregular in the imperfect, so learn them as a set. Ser → era, eras, era, éramos, erais, eran; ir → iba, ibas, iba, íbamos, ibais, iban (with b, not v); ver → veía, veías, veía... (it keeps the e of ver). Every other verb follows -aba or -ía."
        ],
        "examples": [
          {
            "es": "Cuando era joven, iba a la escuela caminando.",
            "en": "When I was young, I used to walk to school."
          },
          {
            "es": "Veíamos esa serie todos los viernes.",
            "en": "We used to watch that show every Friday."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Mi hermano ___ (ser) muy tímido de niño.",
            "answer": "era",
            "hint": "irregular imperfect of ser",
            "explanation": "Describing what someone was like in the past → imperfect of ser: era."
          },
          {
            "type": "multiple-choice",
            "question": "Which is the correct imperfect form of 'ir' for ellos?",
            "options": [
              "iban",
              "fueron",
              "van",
              "irán"
            ],
            "correctIndex": 0,
            "explanation": "Ir is irregular in the imperfect: iba, ibas, iba, íbamos, ibais, iban. Fueron is the preterite, van the present and irán the future."
          }
        ]
      },
      {
        "heading": "Descriptions in the past",
        "body": [
          "Description works like a camera that films the scene without saying when it ends, which is why it takes the imperfect: what people and places were like (era, tenía), the weather (hacía frío, llovía) and states (estaba cansado). The preterite would turn the description into a finished event."
        ],
        "examples": [
          {
            "es": "La casa era grande y tenía un jardín bonito.",
            "en": "The house was big and had a nice garden."
          },
          {
            "es": "Hacía mucho frío esa noche.",
            "en": "It was very cold that night."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "El cielo ___ (estar) muy nublado esa tarde.",
            "answer": "estaba",
            "hint": "description in the past",
            "explanation": "Weather and scene description in the past → imperfect: estaba."
          }
        ]
      },
      {
        "heading": "Habitual or repeated actions",
        "body": [
          "A habit is an action repeated with no single moment, so it goes in the imperfect too. Habit words point to it: siempre, todos los días, cada verano, los domingos, a menudo, de niño. Compare a single event with ayer, una vez or el lunes, which takes the preterite."
        ],
        "examples": [
          {
            "es": "Todos los veranos íbamos a la playa.",
            "en": "Every summer we used to go to the beach."
          },
          {
            "es": "Siempre desayunaba café con pan.",
            "en": "I always used to have coffee with bread for breakfast."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence describes a past habit?",
            "options": [
              "Ayer comí pizza.",
              "De niña, comía pizza todos los viernes.",
              "Voy a comer pizza mañana.",
              "Comí pizza una vez."
            ],
            "correctIndex": 1,
            "explanation": "Todos los viernes marks a repeated past habit → comía. Ayer comí and comí una vez are single events; voy a comer is future."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Nosotros ___ (visitar) a los abuelos cada mes.",
            "answer": "visitábamos",
            "hint": "repeated habit",
            "explanation": "Cada mes marks a repeated habit → imperfect: visitábamos."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "She was very happy when she was young.",
        "answer": "Ella era muy feliz cuando era joven.",
        "altAnswers": [
          "Era muy feliz cuando era joven.",
          "De joven era muy feliz.",
          "De joven ella era muy feliz.",
          "Cuando era joven, era muy feliz.",
          "Cuando era joven era muy feliz."
        ],
        "explanation": "Describing how she was in general and her age at the time → imperfect: era... era joven."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence describes something in progress in the past?",
        "options": [
          "Comí una manzana.",
          "Estaba comiendo una manzana cuando llamaste.",
          "Como una manzana.",
          "Comeré una manzana."
        ],
        "correctIndex": 1,
        "explanation": "Estaba comiendo (imperfect progressive) is an action in progress interrupted by llamaste. Comí is a finished event, and the other two are present and future."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Cada verano, nosotros ___ (ir) a la casa de la playa.",
        "answer": "íbamos",
        "hint": "repeated habit",
        "explanation": "Cada verano marks a repeated habit → imperfect of ir: íbamos (with an accent)."
      },
      {
        "type": "matching",
        "instructions": "Match each Spanish item to its English meaning.",
        "pairs": [
          {
            "left": "era",
            "right": "I was / he was"
          },
          {
            "left": "iba",
            "right": "I used to go"
          },
          {
            "left": "veía",
            "right": "I used to see"
          },
          {
            "left": "tenía",
            "right": "I used to have"
          },
          {
            "left": "hacía",
            "right": "I used to do / make"
          },
          {
            "left": "quería",
            "right": "I used to want / love"
          }
        ],
        "explanation": "The imperfect forms of ser, ir and ver are irregular (era, iba, veía); tener, hacer and querer are regular in the imperfect."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence uses the imperfect correctly?",
        "options": [
          "Ayer estudié toda la noche.",
          "Cuando era estudiante, estudiaba toda la noche.",
          "Mañana estudiaré toda la noche.",
          "He estudiado toda la noche."
        ],
        "correctIndex": 1,
        "explanation": "Cuando era estudiante sets a past period, and the habit inside it goes in the imperfect: estudiaba. The others are preterite, future and present perfect."
      }
    ]
  },
  {
    "slug": "imperfect-drill-3",
    "level": "A2",
    "number": 37,
    "title": "The Imperfect: Extra Practice, Part 3 of 3",
    "summary": "Practice the imperfect for age and clock time (tenía diez años, eran las nueve) and estaba + gerund for actions in progress.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Age and clock time in the past",
        "body": [
          "Remember the rule: age and clock time are background facts, not events, so in the past they take the imperfect: tenía diez años, eran las tres. Hours are plural (eran las dos), but one o'clock is singular (era la una), and so are mediodía and medianoche."
        ],
        "examples": [
          {
            "es": "Tenía diez años cuando aprendí a nadar.",
            "en": "I was ten years old when I learned to swim."
          },
          {
            "es": "Eran las tres de la tarde cuando llegamos.",
            "en": "It was three in the afternoon when we arrived."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "___ (ser) las nueve de la noche cuando llamó.",
            "answer": "Eran",
            "hint": "clock time in the past",
            "explanation": "Clock time in the past is background → imperfect; las nueve is plural: eran."
          },
          {
            "type": "multiple-choice",
            "question": "Which tense do you use for age in the past?",
            "options": [
              "the preterite",
              "the imperfect",
              "the present",
              "the future"
            ],
            "correctIndex": 1,
            "explanation": "Age in the past is background description → imperfect: tenía diez años."
          }
        ]
      },
      {
        "heading": "Actions in progress: the past progressive",
        "body": [
          "Estaba + gerund shows an action in the middle of happening at a past moment: estaba durmiendo. The gerund is -ando for -ar verbs and -iendo for -er / -ir verbs (leer → leyendo). The event that interrupts it goes in the preterite: cuando sonó el teléfono."
        ],
        "examples": [
          {
            "es": "Estaba durmiendo cuando sonó el teléfono.",
            "en": "I was sleeping when the phone rang."
          },
          {
            "es": "Estábamos cenando cuando llegaron.",
            "en": "We were having dinner when they arrived."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Yo ___ (estar) leyendo cuando se fue la luz.",
            "answer": "estaba",
            "hint": "past progressive",
            "explanation": "Estaba + gerund describes an action in progress that was interrupted (se fue la luz)."
          }
        ]
      },
      {
        "heading": "Contrast with the present and the preterite",
        "body": [
          "Keep the three tenses apart by the time words: ahora / normalmente + present for now; antes / de niño / siempre + imperfect for how things used to be; ayer / una vez + preterite for a finished event. The ending is your clue: como (now), comía (used to), comí (once)."
        ],
        "examples": [
          {
            "es": "Ahora vivo en Lima, pero antes vivía en Cusco.",
            "en": "Now I live in Lima, but before I lived in Cusco."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence is in the imperfect?",
            "options": [
              "Comí a las dos.",
              "Como a las dos.",
              "Comía a las dos todos los días.",
              "Voy a comer a las dos."
            ],
            "correctIndex": 2,
            "explanation": "Todos los días marks a past habit → comía. Comí is the preterite, como the present and voy a comer the future."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Ella ___ (tener) quince años cuando se mudó.",
        "answer": "tenía",
        "hint": "age in the past",
        "explanation": "Age in the past → imperfect: tenía quince años."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Siempre llovía en abril en esa ciudad.",
        "answer": "It always used to rain in April in that city.",
        "altAnswers": [
          "It always rained in April in that city.",
          "In that city it always rained in April.",
          "In that city it always used to rain in April.",
          "It would always rain in April in that city."
        ],
        "explanation": "Llovía with siempre describes what used to happen: it always used to rain."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Nosotros",
          "dormíamos",
          "cuando",
          "llegaron"
        ],
        "explanation": "Dormíamos (imperfect) is the action in progress, interrupted by llegaron (preterite); estábamos durmiendo also works.",
        "translation": "We were sleeping when they arrived.",
        "altOrders": [
          [
            "Cuando",
            "llegaron",
            "nosotros",
            "dormíamos"
          ]
        ]
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct imperfect form of 'querer' for tú?",
        "options": [
          "querías",
          "quisiste",
          "quieres",
          "querrás"
        ],
        "correctIndex": 0,
        "explanation": "Querer is regular in the imperfect: querías. Quisiste is the preterite, quieres the present and querrás the future."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "El restaurante ___ (estar) lleno de gente.",
        "answer": "estaba",
        "hint": "description in the past",
        "explanation": "Describing how a place was in the past → imperfect: estaba lleno."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We used to visit our grandparents every Sunday.",
        "answer": "Visitábamos a nuestros abuelos cada domingo.",
        "altAnswers": [
          "Visitábamos a nuestros abuelos todos los domingos.",
          "Todos los domingos visitábamos a nuestros abuelos.",
          "Cada domingo visitábamos a nuestros abuelos.",
          "Nosotros visitábamos a nuestros abuelos cada domingo.",
          "Nosotros visitábamos a nuestros abuelos todos los domingos."
        ],
        "explanation": "A repeated habit (cada domingo) → imperfect: visitábamos. Grandparents are people, so they take the personal a."
      }
    ]
  },
  {
    "slug": "preterite-vs-imperfect-drill-1",
    "level": "A2",
    "number": 38,
    "title": "Preterite vs. Imperfect: Extra Practice, Part 1 of 3",
    "summary": "Practice the preterite for completed events and the imperfect for background, including an action in progress interrupted by another.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Completed action vs. background",
        "body": [
          "Remember the rule: the preterite tells an event that happened and finished (ayer compré, llegamos a las ocho); the imperfect describes the situation around it: background, states, descriptions and habits (era niño, vivíamos, hacía frío). Ask yourself whether you are telling what happened (preterite) or what things were like (imperfect)."
        ],
        "examples": [
          {
            "es": "Cuando yo era niño, vivíamos en una casa pequeña.",
            "en": "When I was a child, we lived in a small house."
          },
          {
            "es": "Ayer compré un boleto de tren.",
            "en": "Yesterday I bought a train ticket."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which option describes a completed action in the past?",
            "options": [
              "Llovía toda la tarde.",
              "Llegamos a las ocho.",
              "Hacía mucho frío.",
              "Ella tenía veinte años."
            ],
            "correctIndex": 1,
            "explanation": "Llegamos (a las ocho) is preterite: a completed event at a specific time. \"Llovía\", \"hacía\" and \"tenía\" are imperfect, describing background or states."
          }
        ]
      },
      {
        "heading": "The interrupted action",
        "body": [
          "When one action interrupts another, the action already in progress is background, so it takes the imperfect; the action that cuts in is a single event, so it takes the preterite: dormía cuando sonó el teléfono. Cuando usually introduces the interruption."
        ],
        "examples": [
          {
            "es": "Dormía cuando sonó el teléfono.",
            "en": "I was sleeping when the phone rang."
          },
          {
            "es": "Caminaba por el parque cuando empezó a llover.",
            "en": "I was walking through the park when it started to rain."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Yo ___ (leer) el periódico cuando alguien tocó la puerta.",
            "answer": "leía",
            "hint": "action in progress, interrupted",
            "explanation": "The action in progress takes the imperfect (leía); the one that interrupts it takes the preterite (tocó)."
          },
          {
            "type": "multiple-choice",
            "question": "Which sentence correctly uses the preterite to interrupt an action in progress?",
            "options": [
              "Veía la tele cuando llamaste.",
              "Veía la tele cuando llamabas.",
              "Vi la tele cuando llamaste.",
              "Veo la tele cuando llamaste."
            ],
            "correctIndex": 0,
            "explanation": "The background action goes in the imperfect (veía) and the interruption in the preterite (llamaste). \"Llamabas\" isn't an interruption, \"Vi\" makes watching a finished event, and \"Veo\" is present."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Choose the sentence that describes an action completed at a specific moment in the past.",
        "options": [
          "Hacía calor todo el día.",
          "Compré un regalo para mi hermana.",
          "Yo tenía muchos amigos.",
          "Vivíamos cerca del mar."
        ],
        "correctIndex": 1,
        "explanation": "Compré is preterite: a completed action at a specific moment. \"Hacía\", \"tenía\" and \"vivíamos\" are imperfect, which describes background, states or habits."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Nosotros ___ (cenar) cuando se fue la luz.",
        "answer": "cenábamos",
        "hint": "action in progress",
        "explanation": "The interrupted action (cenar) takes the imperfect: cenábamos."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Yo hablaba por teléfono cuando de repente ___ (cortarse) la línea.",
        "answer": "se cortó",
        "hint": "the interrupting action",
        "explanation": "The interrupting action (cortarse) takes the preterite: se cortó."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Cuando era joven, jugaba al fútbol todos los sábados.",
        "answer": "When I was young, I used to play soccer every Saturday.",
        "altAnswers": [
          "When I was young, I played soccer every Saturday.",
          "When I was young, I used to play football every Saturday.",
          "When I was young, I played football every Saturday.",
          "When I was young, I would play soccer every Saturday.",
          "When I was young, I would play football every Saturday."
        ],
        "explanation": "The imperfect jugaba expresses a repeated past habit, which English gives with 'used to' or 'would'."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Last night we watched a movie and then went to sleep.",
        "answer": "Anoche vimos una película y luego nos dormimos.",
        "altAnswers": [
          "Anoche vimos una película y después nos dormimos.",
          "Anoche vimos una película y luego nos fuimos a dormir.",
          "Anoche vimos una película y después nos fuimos a dormir."
        ],
        "explanation": "Both actions happened once and are complete, so both take the preterite: vimos, nos dormimos."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence correctly describes the weather as background?",
        "options": [
          "Hizo sol por cinco minutos.",
          "Hacía sol y mucho calor.",
          "Hizo sol de repente.",
          "Ha hecho sol toda la semana."
        ],
        "correctIndex": 1,
        "explanation": "Weather as background description takes the imperfect: hacía sol. \"Hizo sol por cinco minutos\" and \"Hizo sol de repente\" are bounded events, and \"Ha hecho\" is the present perfect."
      }
    ]
  },
  {
    "slug": "preterite-vs-imperfect-drill-2",
    "level": "A2",
    "number": 39,
    "title": "Preterite vs. Imperfect: Extra Practice, Part 2 of 3",
    "summary": "Practice the imperfect for habits, descriptions, age and clock time, and the preterite for one-off events and sequences.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Habitual actions vs. one-off actions",
        "body": [
          "Remember the rule: the imperfect paints the background (habits, descriptions, age, clock time, weather); the preterite reports a finished event that moves the story on. Ask of each verb: is it the scene or the thing that happened?",
          "The imperfect expresses what used to happen often; the preterite expresses what happened as a finished event (for example on one occasion)."
        ],
        "examples": [
          {
            "es": "Todos los veranos visitábamos a mis abuelos.",
            "en": "Every summer we used to visit my grandparents."
          },
          {
            "es": "El verano pasado visitamos Cancún.",
            "en": "Last summer we visited Cancún."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence expresses a past habit?",
            "options": [
              "Comíamos pizza los viernes.",
              "Comimos pizza el viernes pasado.",
              "Comí pizza ayer.",
              "Comieron pizza una vez."
            ],
            "correctIndex": 0,
            "explanation": "The imperfect comíamos marks a repeated routine (los viernes). \"Comimos... el viernes pasado\", \"Comí ayer\" and \"una vez\" are single events, so they take the preterite."
          }
        ]
      },
      {
        "heading": "Descriptions in the past: people, places and weather",
        "body": [
          "To describe what people, places or the weather were like in the past, use the imperfect."
        ],
        "examples": [
          {
            "es": "La casa era grande y tenía un jardín enorme.",
            "en": "The house was big and had a huge garden."
          },
          {
            "es": "Hacía sol y el cielo estaba despejado.",
            "en": "It was sunny and the sky was clear."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "El pueblo ___ (ser) pequeño y tranquilo.",
            "answer": "era",
            "explanation": "Descriptions of places in the past use the imperfect: era, not fue."
          }
        ]
      },
      {
        "heading": "Age and clock time in the past",
        "body": [
          "Age and clock time in the past are almost always expressed with the imperfect."
        ],
        "examples": [
          {
            "es": "Tenía diez años cuando aprendí a nadar.",
            "en": "I was ten years old when I learned to swim."
          },
          {
            "es": "Eran las nueve de la noche cuando llegamos.",
            "en": "It was nine at night when we arrived."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which is the correct way to give the time in the past?",
            "options": [
              "Fueron las tres.",
              "Eran las tres.",
              "Fue las tres.",
              "Es las tres."
            ],
            "correctIndex": 1,
            "explanation": "Clock time in the past is background, so the imperfect, and it's plural for three: eran las tres. \"Fueron\" and \"Fue\" are preterite, and \"Es las tres\" is present and singular."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mi abuelo ___ (ser) alto y siempre llevaba sombrero.",
        "answer": "era",
        "explanation": "What a person looked like in the past is described with the imperfect: era alto."
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct way to give someone's age in the past?",
        "options": [
          "Tuve quince años.",
          "Tenía quince años.",
          "Tuvo quince años.",
          "Tengo quince años."
        ],
        "correctIndex": 1,
        "explanation": "Age in the past is background description, so the imperfect: tenía quince años. \"Tuve\" and \"tuvo\" are preterite, and \"Tengo\" is present."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "___ (Ser) las siete de la mañana cuando salimos de casa.",
        "answer": "Eran",
        "explanation": "Clock time in the past takes the imperfect: eran las siete."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Entramos",
          "al",
          "cine,",
          "compramos",
          "palomitas",
          "y",
          "nos",
          "sentamos."
        ],
        "explanation": "Each one-off action in the sequence takes the preterite because it moves the story forward: entramos, compramos, nos sentamos.",
        "translation": "We went into the cinema, bought popcorn and sat down."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Después",
          "del",
          "trabajo,",
          "volvió",
          "a",
          "casa,",
          "preparó",
          "la",
          "cena",
          "y",
          "llamó",
          "a",
          "su",
          "madre."
        ],
        "explanation": "Actions that happen one after another in a story take the preterite: volvió, preparó, llamó.",
        "translation": "After work, he went home, made dinner and called his mother."
      },
      {
        "type": "multiple-choice",
        "question": "What does «supe» mean in «Supe la noticia esta mañana»?",
        "options": [
          "I had known it for a while.",
          "I found out the news at that moment.",
          "I knew the news but forgot it.",
          "I was going to find out the news soon."
        ],
        "correctIndex": 1,
        "explanation": "In the preterite, saber means found out: supe = me enteré, the moment you learned it. \"La sabía\" (imperfect) would mean you already knew, and the other options describe forgetting or the future."
      }
    ]
  },
  {
    "slug": "preterite-vs-imperfect-drill-3",
    "level": "A2",
    "number": 40,
    "title": "Preterite vs. Imperfect: Extra Practice, Part 3 of 3",
    "summary": "Practice preterite sequences that move a story forward, and verbs that change meaning: supe/sabía, conocí/conocía, quería, pude.",
    "duration": "9 min",
    "sections": [
      {
        "heading": "Sequences of actions that move the story forward",
        "body": [
          "Remember the rule: the preterite carries the events that move the story forward; the imperfect describes the scene around them. With saber, conocer, querer and poder, the preterite marks the moment something changed (found out, met, refused, managed).",
          "The preterite links the events that push the story forward, one after another."
        ],
        "examples": [
          {
            "es": "Me desperté, me duché y salí de casa.",
            "en": "I woke up, showered, and left the house."
          },
          {
            "es": "Llegó a la estación, compró el boleto y subió al tren.",
            "en": "He arrived at the station, bought the ticket, and got on the train."
          }
        ],
        "checkpoint": [
          {
            "type": "word-order",
            "prompt": "Put the words in order to make a sentence.",
            "words": [
              "Ella",
              "cerró",
              "la",
              "puerta",
              "y",
              "caminó",
              "hacia",
              "la",
              "estación."
            ],
            "explanation": "The one-off actions that make up the sequence take the preterite: cerró, caminó.",
            "translation": "She closed the door and walked toward the station."
          }
        ]
      },
      {
        "heading": "Verbs that change meaning: saber, conocer, querer, poder",
        "body": [
          "These verbs change meaning with the tense: the preterite marks a change or a result (supe = found out, conocí = met, pude = managed to), and the imperfect describes an ongoing state (sabía = knew, conocía = knew, podía = was able to)."
        ],
        "examples": [
          {
            "es": "Supe la verdad ayer.",
            "en": "I found out the truth yesterday."
          },
          {
            "es": "Conocí a mi esposa en la universidad.",
            "en": "I met my wife in college."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What does «conocí» mean in this sentence: «Conocí a Marta en la fiesta»?",
            "options": [
              "I had known her for years.",
              "I met her for the first time.",
              "I knew everything about her.",
              "I wanted to meet her but couldn't."
            ],
            "correctIndex": 1,
            "explanation": "In the preterite, conocer means met for the first time: conocí a Marta. \"La conocía\" (imperfect) means you already knew her, and knowing all about her or wanting to meet her aren't what conocí says."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Ana no ___ (querer) ir a la fiesta, pero al final fue.",
            "answer": "quería",
            "explanation": "No quería (imperfect) describes how Ana felt beforehand; al final fue (preterite) is what actually happened."
          }
        ]
      },
      {
        "heading": "Mixed practice: telling short stories",
        "body": [
          "In a typical story, the imperfect paints the background of the scene and the preterite tells what happened."
        ],
        "examples": [
          {
            "es": "Era una noche fría. Yo caminaba solo por la calle cuando vi una luz extraña.",
            "en": "It was a cold night. I was walking alone down the street when I saw a strange light."
          },
          {
            "es": "De repente, un perro salió corriendo y me asusté.",
            "en": "Suddenly, a dog ran out and I got scared."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "In «Era una noche fría. Yo caminaba solo cuando vi una luz extraña y me asusté», which verbs are in the imperfect? (Choose all that apply)",
            "options": [
              "Era",
              "caminaba",
              "vi",
              "asusté"
            ],
            "correctIndexes": [
              0,
              1
            ],
            "explanation": "Era and caminaba describe the background of the scene; vi is the one-off action, in the preterite. Asusté is a preterite too (a one-off reaction), like vi."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Yo no ___ (conocer) a nadie en la fiesta al principio, pero luego hice amigos.",
        "answer": "conocía",
        "explanation": "Conocía (imperfect) describes a state: at first you didn't know anyone there. Hice amigos (preterite) is what happened next."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Pude terminar el examen a tiempo.",
        "answer": "I managed to finish the exam on time.",
        "altAnswers": [
          "I was able to finish the exam on time.",
          "I managed to finish the exam in time.",
          "I was able to finish the exam in time."
        ],
        "explanation": "Pude, in the preterite, means the action was actually achieved: 'managed to', not just 'was capable of'."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I didn't want to go, but I went anyway.",
        "answer": "No quería ir, pero fui de todos modos.",
        "explanation": "No quería (imperfect) describes the wish; fui (preterite) is the action that actually happened."
      },
      {
        "type": "matching",
        "instructions": "Match each Spanish item to its English meaning.",
        "pairs": [
          {
            "left": "Sabía la respuesta.",
            "right": "I knew the answer (ongoing knowledge)."
          },
          {
            "left": "Supe la respuesta.",
            "right": "I found out the answer (at that moment)."
          },
          {
            "left": "Conocía el restaurante.",
            "right": "I was familiar with the restaurant."
          },
          {
            "left": "Conocí el restaurante.",
            "right": "I visited the restaurant for the first time."
          }
        ],
        "explanation": "These verbs change meaning with the tense: the imperfect describes a state, and the preterite marks the moment something changed."
      },
      {
        "type": "multiple-choice",
        "question": "Complete the story with the correct tenses: «Cuando ___ (llegar) al aeropuerto, ___ (llover) mucho.»",
        "options": [
          "llegué / llovía",
          "llegaba / llovió",
          "llegué / llovió",
          "llegaba / llovía"
        ],
        "correctIndex": 0,
        "explanation": "Arriving is a single event (preterite llegué), and the rain is background (imperfect llovía). \"Llegaba\" makes the arrival ongoing, and \"llovió\" makes the rain a completed event."
      }
    ]
  },
  {
    "slug": "object-pronouns-drill-1",
    "level": "A2",
    "number": 41,
    "title": "Direct and Indirect Object Pronouns: Extra Practice, Part 1 of 3",
    "summary": "Practise choosing lo/la/los/las or le/les and placing the pronoun right before a conjugated verb.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Direct object pronouns: lo, la, los, las",
        "body": [
          "Remember the rule: lo, la, los, las replace the thing or person acted on and match it in gender and number; le, les stand for the person who receives it. Both go right before a conjugated verb, after no.",
          "Direct object pronouns replace the noun that directly receives the action of the verb, and they agree with it in gender and number."
        ],
        "examples": [
          {
            "es": "Compro el regalo. → Lo compro.",
            "en": "I buy the gift. → I buy it."
          },
          {
            "es": "Veo a las chicas. → Las veo.",
            "en": "I see the girls. → I see them."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "¿El pastel? Mi madre ___ preparó para la fiesta.",
            "answer": "lo",
            "explanation": "El pastel is masculine singular, so it is replaced by lo."
          }
        ]
      },
      {
        "heading": "Indirect object pronouns: le, les",
        "body": [
          "Indirect object pronouns say to whom or for whom the action is done, and they are very common with verbs like dar, decir and escribir."
        ],
        "examples": [
          {
            "es": "Le doy un regalo a mi hermana.",
            "en": "I give a gift to my sister."
          },
          {
            "es": "Les escribo un correo a mis colegas.",
            "en": "I write an email to my colleagues."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which pronoun completes the sentence? \"Mi abuela ___ cuenta historias a los niños.\"",
            "options": [
              "lo",
              "la",
              "les",
              "los"
            ],
            "correctIndex": 2,
            "explanation": "A los niños is a plural indirect object, so the pronoun is les. Lo, la and los are direct object pronouns."
          }
        ]
      },
      {
        "heading": "Placement before the conjugated verb",
        "body": [
          "With a conjugated verb, the object pronoun normally goes right before the verb."
        ],
        "examples": [
          {
            "es": "Te llamo esta tarde.",
            "en": "I'll call you this afternoon."
          },
          {
            "es": "No lo entiendo.",
            "en": "I don't understand it."
          }
        ],
        "checkpoint": [
          {
            "type": "word-order",
            "prompt": "Put the words in order to make a sentence.",
            "words": [
              "No",
              "la",
              "conozco",
              "todavía"
            ],
            "explanation": "The direct object pronoun la goes right before the conjugated verb conozco.",
            "translation": "I don't know her yet."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Which pronoun replaces \"las cartas\" in \"Escribo las cartas\"?",
        "options": [
          "lo",
          "la",
          "los",
          "las"
        ],
        "correctIndex": 3,
        "explanation": "Las cartas is feminine plural, so it's replaced by las. \"Lo\" and \"la\" are singular, and \"los\" is masculine."
      },
      {
        "type": "multiple-choice",
        "question": "Complete: \"¿El pastel? Mi tía ___ hizo.\"",
        "options": [
          "lo",
          "la",
          "le",
          "les"
        ],
        "correctIndex": 0,
        "explanation": "El pastel is masculine singular, so the pronoun is lo. La is feminine, and le and les are indirect object pronouns."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Compro flores para mi novia. → ___ compro para mi novia.",
        "answer": "Las",
        "explanation": "Flores is feminine plural, so it is replaced by las."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mi jefe ___ manda un correo a los clientes todos los lunes.",
        "answer": "les",
        "explanation": "A los clientes is a plural indirect object, so the pronoun is les."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Se lo doy a mi hermano.",
        "answer": "I give it to my brother.",
        "altAnswers": ["I'm giving it to my brother.", "I am giving it to my brother.", "I'll give it to my brother."],
        "explanation": "Le changes to se before lo: se lo doy."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I write to her every week.",
        "answer": "Le escribo a ella cada semana.",
        "altAnswers": ["Le escribo cada semana.", "Le escribo todas las semanas.", "Le escribo a ella todas las semanas."],
        "explanation": "The indirect object pronoun le can be clarified with a ella."
      }
    ]
  },
  {
    "slug": "object-pronouns-drill-2",
    "level": "A2",
    "number": 42,
    "title": "Direct and Indirect Object Pronouns: Extra Practice, Part 2 of 3",
    "summary": "Practise attaching object pronouns to infinitives, gerunds and affirmative commands (llamarte, estoy leyéndolo, ¡cómpralo!).",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Placement with infinitives and gerunds",
        "body": [
          "Remember the rule: a pronoun goes before a conjugated verb, or is attached to an infinitive, a gerund or an affirmative command. It never sits between two verbs.",
          "With an infinitive or a gerund, the pronoun can go before the conjugated verb or be attached to the end of the infinitive or gerund."
        ],
        "examples": [
          {
            "es": "Voy a llamarte. / Te voy a llamar.",
            "en": "I'm going to call you."
          },
          {
            "es": "Estoy escribiéndolo. / Lo estoy escribiendo.",
            "en": "I am writing it."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which option gives correct ways to say \"Quiero comprar el regalo\" with a pronoun?",
            "options": [
              "Quiero comprarlo. / Lo quiero comprar.",
              "Quiero lo comprar.",
              "Comprarlo quiero.",
              "Quiero comprar lo."
            ],
            "correctIndex": 0,
            "explanation": "With an infinitive, the pronoun can go before the conjugated verb or attach to the end: Lo quiero comprar or Quiero comprarlo. It can never stand between the two verbs or after the infinitive as a separate word."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Ana está terminando la tarea. → Ana está terminándo___.",
            "answer": "la",
            "explanation": "When the pronoun attaches to the gerund, the verb needs a written accent: terminándola. La tarea is feminine singular, so the pronoun is la."
          }
        ]
      },
      {
        "heading": "Placement with affirmative commands",
        "body": [
          "In affirmative commands, the pronoun always attaches to the end of the verb, which usually then needs a written accent."
        ],
        "examples": [
          {
            "es": "¡Cómpralo!",
            "en": "Buy it!"
          },
          {
            "es": "¡Escríbeles pronto!",
            "en": "Write to them soon!"
          }
        ],
        "checkpoint": [
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Translate to Spanish.",
            "source": "Call her! (tú; your sister)",
            "answer": "¡Llámala!",
            "explanation": "In affirmative commands, the pronoun attaches to the end and the verb takes a written accent: llámala."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Call me tonight! (tú)",
        "answer": "¡Llámame esta noche!",
        "explanation": "In affirmative commands, the pronoun attaches to the end of the verb: llámame."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Se",
          "la",
          "explico",
          "a",
          "mi",
          "abuela"
        ],
        "explanation": "Le changes to se before la, and the indirect pronoun comes before the direct one: se la explico.",
        "translation": "I explain it to my grandmother. (the lesson)"
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Voy",
          "a",
          "dártelo",
          "mañana"
        ],
        "explanation": "With an infinitive, both pronouns can attach to the end: dártelo.",
        "translation": "I'm going to give it to you tomorrow."
      },
      {
        "type": "multiple-choice",
        "question": "Which is the correct translation of \"I'm sending it to them\" (el paquete)?",
        "options": [
          "Se lo mando.",
          "Le lo mando.",
          "Los mando.",
          "Se los mando."
        ],
        "correctIndex": 0,
        "explanation": "El paquete is lo, and les becomes se before lo: se lo mando. \"Le lo\" is never used, \"Los mando\" drops the indirect object and is plural, and \"Se los\" would mean several packages."
      },
      {
        "type": "multi-select",
        "question": "Which sentences use the object pronouns correctly?",
        "options": [
          "Se lo doy.",
          "Le lo doy.",
          "Te la explico.",
          "La te explico."
        ],
        "correctIndexes": [
          0,
          2
        ],
        "explanation": "The indirect pronoun goes before the direct one, and le becomes se before lo/la: se lo doy, te la explico. \"Le lo\" skips the se change, and \"La te\" puts them in the wrong order."
      },
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "Lo veo todos los días.",
            "right": "I see him/it every day."
          },
          {
            "left": "Le hablo por teléfono.",
            "right": "I talk to him/her on the phone."
          },
          {
            "left": "Se los doy mañana.",
            "right": "I give them to them tomorrow."
          }
        ],
        "explanation": "Lo is a direct object (him/it), le an indirect object (to him/her), and se los combines both: se (to them) + los (them)."
      }
    ]
  },
  {
    "slug": "object-pronouns-drill-3",
    "level": "A2",
    "number": 43,
    "title": "Direct and Indirect Object Pronouns: Extra Practice, Part 3 of 3",
    "summary": "Practise combining indirect + direct pronouns (me lo, te la) and changing le/les to se (se lo, se las), clarified with a + person.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Two pronouns together: indirect + direct",
        "body": [
          "Remember the rule: with two pronouns, the indirect one (the person) comes first and the direct one (the thing) second, and le or les turns into se before lo, la, los, las.",
          "When a verb has both an indirect and a direct object pronoun, the indirect one comes first and the direct one second."
        ],
        "examples": [
          {
            "es": "Me lo da.",
            "en": "He gives it to me."
          },
          {
            "es": "Te la explico.",
            "en": "I explain it to you."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "¿Mis llaves? ___ presto ahora mismo. (to you)",
            "answer": "Te las",
            "explanation": "The indirect pronoun goes before the direct one: te (to you) + las (the keys) → te las presto."
          }
        ]
      },
      {
        "heading": "Le/les change to se",
        "body": [
          "When le or les combines with lo, la, los or las, the indirect pronoun changes to se, so two l-pronouns never stand together."
        ],
        "examples": [
          {
            "es": "Le doy el libro. → Se lo doy.",
            "en": "I give him/her the book. → I give it to him/her."
          },
          {
            "es": "Les mando la carta. → Se la mando.",
            "en": "I send them the letter. → I send it to them."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Rewrite \"Le doy el consejo a mi amigo\" with two pronouns. Which is correct?",
            "options": [
              "Le lo doy.",
              "Se lo doy.",
              "Lo le doy.",
              "Se la doy."
            ],
            "correctIndex": 1,
            "explanation": "Le becomes se before lo, and el consejo is masculine: se lo doy. \"Le lo\" skips the change, \"Lo le\" has the wrong order, and \"la\" is feminine."
          }
        ]
      },
      {
        "heading": "Clarifying the indirect object with \"a + person\"",
        "body": [
          "Because le and les can refer to different people, the indirect object is often clarified with a él, a ella, a usted or by naming the person."
        ],
        "examples": [
          {
            "es": "Le doy el regalo a ella, no a él.",
            "en": "I give the gift to her, not to him."
          },
          {
            "es": "Les escribo a ustedes cada semana.",
            "en": "I write to you all every week."
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each item with its pair.",
            "pairs": [
              {
                "left": "Le escribo a él, no a ella.",
                "right": "I write to him, not to her."
              },
              {
                "left": "Les doy las gracias a ustedes.",
                "right": "I thank you all."
              },
              {
                "left": "Le regalo flores a mi mamá.",
                "right": "I give flowers to my mom."
              }
            ],
            "explanation": "The phrase a + person clarifies or emphasizes who le or les refers to."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "¡Ábre___ ahora! (la puerta)",
        "answer": "la",
        "explanation": "In affirmative commands, the pronoun attaches to the end of the verb: ábrela. La puerta is feminine singular, so the pronoun is la."
      },
      {
        "type": "multiple-choice",
        "question": "Without more context, who can \"le\" refer to in \"Le doy el libro\"?",
        "options": [
          "Only him",
          "Only her",
          "Him, her or you (usted)",
          "Only them"
        ],
        "correctIndex": 2,
        "explanation": "Le can mean to him, to her or to you (usted), so it's often clarified with a él, a ella or a usted. It isn't only él or ella, and \"ellos\" would need les."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "¿Le compraste el regalo a tu papá?",
        "answer": "Did you buy the gift for your dad?",
        "altAnswers": [
          "Did you buy your dad the gift?",
          "Did you buy the present for your dad?",
          "Did you buy your dad the present?",
          "Did you buy the gift for your father?",
          "Did you buy your father the gift?"
        ],
        "explanation": "A tu papá clarifies who the indirect pronoun le refers to."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Necesito hablar con Marta. Voy a llamar___ hoy.",
        "answer": "la",
        "explanation": "With an infinitive, the pronoun can attach to the end: llamarla. Marta is a feminine singular direct object, so the pronoun is la."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Se",
          "los",
          "regalé",
          "a",
          "mis",
          "primos"
        ],
        "explanation": "Les changes to se before los, and the indirect pronoun comes before the direct one: se los regalé.",
        "translation": "I gave them to my cousins. (the gifts)"
      }
    ]
  },
  {
    "slug": "reflexive-verbs-drill-1",
    "level": "A2",
    "number": 44,
    "title": "Reflexive Verbs and Daily Routine: Extra Practice, Part 1 of 3",
    "summary": "Practise choosing the right reflexive pronoun (me, te, se, nos, os) and placing it before a conjugated verb or on an infinitive or gerund.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Reflexive pronouns with -arse verbs",
        "body": [
          "Remember the rule: the reflexive pronoun always matches the subject (yo me, tú te, él se, nosotros nos, vosotros os, ellos se). It goes before a conjugated verb, or on the end of an infinitive or gerund.",
          "Remember that each person has its own reflexive pronoun: me, te, se, nos, os, se."
        ],
        "examples": [
          {
            "es": "Yo me levanto a las siete.",
            "en": "I get up at seven."
          },
          {
            "es": "Tú te duchas por la mañana.",
            "en": "You shower in the morning."
          },
          {
            "es": "Nosotros nos levantamos temprano.",
            "en": "We get up early."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete with the reflexive pronoun.",
            "sentence": "Ella ___ ducha antes de desayunar.",
            "answer": "se",
            "explanation": "The third person singular (él, ella, usted) takes the reflexive pronoun se."
          },
          {
            "type": "multiple-choice",
            "question": "Which reflexive pronoun goes with nosotros?",
            "options": [
              "me",
              "te",
              "nos",
              "se"
            ],
            "correctIndex": 2,
            "explanation": "Nos is the pronoun for nosotros. \"Me\" is yo, \"te\" is tú, and \"se\" is él/ellos/usted."
          }
        ]
      },
      {
        "heading": "Pronoun position with conjugated verbs",
        "body": [
          "Remember that the reflexive pronoun goes right before the conjugated verb."
        ],
        "examples": [
          {
            "es": "Me lavo las manos.",
            "en": "I wash my hands."
          },
          {
            "es": "¿Te acuestas tarde?",
            "en": "Do you go to bed late?"
          }
        ],
        "checkpoint": [
          {
            "type": "word-order",
            "prompt": "Put the words in order to make a sentence.",
            "words": [
              "Nosotros",
              "nos",
              "despertamos",
              "a",
              "las",
              "seis"
            ],
            "explanation": "The pronoun nos comes right before the conjugated verb despertamos.",
            "translation": "We wake up at six."
          }
        ]
      },
      {
        "heading": "The pronoun with infinitives and gerunds",
        "body": [
          "Remember that with infinitives and gerunds, the pronoun can go before the conjugated verb or be attached to the end."
        ],
        "examples": [
          {
            "es": "Voy a levantarme temprano.",
            "en": "I'm going to get up early."
          },
          {
            "es": "Me voy a levantar temprano.",
            "en": "I'm going to get up early."
          },
          {
            "es": "Estoy duchándome ahora.",
            "en": "I am showering right now."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which is correct?",
            "options": [
              "Voy a me levantar temprano.",
              "Voy a levantarme temprano.",
              "Me voy levantar temprano.",
              "Voy levantarme a me temprano."
            ],
            "correctIndex": 1,
            "explanation": "A reflexive pronoun attaches to the end of the infinitive: levantarme (or goes before voy: me voy a levantar). \"Voy a me levantar\" puts it between a and the infinitive, \"Me voy levantar\" drops a, and the last option is scrambled."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete with the reflexive pronoun.",
            "sentence": "Estoy vistiéndo___ para la fiesta.",
            "answer": "me",
            "explanation": "With a gerund, the pronoun can attach to the end: vistiéndome (the accent keeps the stress on -tién-)."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete with the reflexive pronoun.",
        "sentence": "Yo ___ levanto a las siete todos los días.",
        "answer": "me",
        "explanation": "Yo takes the reflexive pronoun me."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with the reflexive pronoun.",
        "sentence": "¿A qué hora ___ acuestas normalmente?",
        "answer": "te",
        "explanation": "Tú takes the reflexive pronoun te."
      },
      {
        "type": "multiple-choice",
        "question": "Which reflexive pronoun goes with vosotros?",
        "options": [
          "se",
          "os",
          "nos",
          "les"
        ],
        "correctIndex": 1,
        "explanation": "Os is the pronoun for vosotros (you all, Spain). \"Se\" is for él/ellos/usted, \"nos\" for nosotros, and \"les\" is an indirect pronoun for ellos."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Ella",
          "se",
          "viste",
          "muy",
          "rápido"
        ],
        "explanation": "The pronoun se goes right before the conjugated verb viste.",
        "translation": "She gets dressed very quickly."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Quiero",
          "ducharme",
          "antes",
          "de",
          "cenar"
        ],
        "explanation": "The pronoun attaches to the end of the infinitive: ducharme.",
        "translation": "I want to shower before dinner."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We brush our teeth every morning.",
        "answer": "Nos cepillamos los dientes todas las mañanas.",
        "altAnswers": [
          "Nos cepillamos los dientes cada mañana.",
          "Nos lavamos los dientes todas las mañanas.",
          "Nos lavamos los dientes cada mañana.",
          "Todas las mañanas nos cepillamos los dientes.",
          "Todas las mañanas nos lavamos los dientes."
        ],
        "explanation": "Cepillarse in the present: nosotros nos cepillamos. Spanish uses los dientes, not our teeth, because nos already shows whose."
      }
    ]
  },
  {
    "slug": "reflexive-verbs-drill-2",
    "level": "A2",
    "number": 45,
    "title": "Reflexive Verbs and Daily Routine: Extra Practice, Part 2 of 3",
    "summary": "Practise daily-routine reflexive verbs (despertarse, vestirse, acostarse) in the present and the preterite.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Common routine verbs in the present",
        "body": [
          "Remember the rule: reflexive pronoun + verb, in every tense. Watch the stem changes (despierto, visto, acuesto) and keep the pronoun on the infinitive matching the subject (antes de acostarnos).",
          "Remember the daily routine verbs: despertarse, vestirse, acostarse and cepillarse los dientes."
        ],
        "examples": [
          {
            "es": "Me despierto a las seis y media.",
            "en": "I wake up at six thirty."
          },
          {
            "es": "Los niños se visten solos.",
            "en": "The children get dressed by themselves."
          },
          {
            "es": "Nos cepillamos los dientes después de comer.",
            "en": "We brush our teeth after eating."
          }
        ],
        "checkpoint": [
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Translate to Spanish.",
            "source": "He goes to bed at eleven at night.",
            "answer": "Él se acuesta a las once de la noche.",
            "altAnswers": [
              "Se acuesta a las once de la noche.",
              "Él se acuesta a las once.",
              "Se acuesta a las once."
            ],
            "explanation": "Acostarse (o → ue) means to go to bed: él se acuesta."
          },
          {
            "type": "multi-select",
            "question": "Which are reflexive daily routine verbs?",
            "options": [
              "despertarse",
              "comer",
              "vestirse",
              "cepillarse los dientes"
            ],
            "correctIndexes": [
              0,
              2,
              3
            ],
            "explanation": "Despertarse, vestirse and cepillarse los dientes are reflexive routine verbs. \"Comer\" isn't reflexive here."
          }
        ]
      },
      {
        "heading": "Reflexive verbs in the preterite",
        "body": [
          "Remember that in the preterite the reflexive pronoun still goes before the conjugated verb."
        ],
        "examples": [
          {
            "es": "Ayer me levanté a las ocho.",
            "en": "Yesterday I got up at eight."
          },
          {
            "es": "Ella se duchó antes de salir.",
            "en": "She showered before leaving."
          },
          {
            "es": "Nos acostamos muy tarde anoche.",
            "en": "We went to bed very late last night."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete with the reflexive pronoun.",
            "sentence": "Anoche ellos ___ acostaron a medianoche.",
            "answer": "se",
            "explanation": "The third person plural (ellos, ellas, ustedes) takes se."
          },
          {
            "type": "translate",
            "direction": "es-en",
            "prompt": "Translate to English.",
            "source": "Me desperté tarde esta mañana.",
            "answer": "I woke up late this morning.",
            "explanation": "Despertarse in the preterite: yo me desperté."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Los niños se acuestan a las nueve.",
        "answer": "The children go to bed at nine.",
        "explanation": "Acostarse (o → ue) means to go to bed: los niños se acuestan."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "She got up very early yesterday.",
        "answer": "Ella se levantó muy temprano ayer.",
        "altAnswers": [
          "Se levantó muy temprano ayer.",
          "Ayer se levantó muy temprano.",
          "Ayer ella se levantó muy temprano.",
          "Ella ayer se levantó muy temprano."
        ],
        "explanation": "Levantarse in the preterite: ella se levantó."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with the reflexive pronoun.",
        "sentence": "Nosotros ___ despertamos con el ruido del despertador.",
        "answer": "nos",
        "explanation": "Nosotros takes the reflexive pronoun nos."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence correctly says \"She is taking a shower\" (ella, ducharse)?",
        "options": [
          "Está me duchando.",
          "Está duchándome.",
          "Está duchándose.",
          "Se está duchándo."
        ],
        "correctIndex": 2,
        "explanation": "For ella the reflexive pronoun is se, and it attaches to the gerund, which then needs an accent: duchándose. \"Está me duchando\" puts the pronoun between the verbs, \"Está duchándome\" would mean she is showering me, and \"Se está duchándo\" adds an accent that's only needed when the pronoun is attached."
      },
      {
        "type": "multi-select",
        "question": "Which sentences are in the preterite?",
        "options": [
          "Me levanto temprano.",
          "Me levanté temprano.",
          "Ella se duchó rápido.",
          "Ella se ducha rápido."
        ],
        "correctIndexes": [
          1,
          2
        ],
        "explanation": "Me levanté and se duchó are preterite. \"Me levanto\" and \"se ducha\" are present."
      },
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "despertarse",
            "right": "to wake up"
          },
          {
            "left": "vestirse",
            "right": "to get dressed"
          },
          {
            "left": "acostarse",
            "right": "to go to bed"
          },
          {
            "left": "cepillarse los dientes",
            "right": "to brush one's teeth"
          }
        ],
        "explanation": "These are the most common reflexive verbs for a daily routine."
      }
    ]
  },
  {
    "slug": "reflexive-verbs-drill-3",
    "level": "A2",
    "number": 46,
    "title": "Reflexive Verbs and Daily Routine: Extra Practice, Part 3 of 3",
    "summary": "Practise verbs that change meaning with se (ir/irse, dormir/dormirse, poner/ponerse) and reciprocal nos/se for \"each other\".",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Verbs that change meaning with the reflexive pronoun",
        "body": [
          "Remember the rule: with se the action falls on the subject (or on each other); without it, it falls on someone or something else. Some verbs shift meaning: ir/irse, dormir/dormirse, poner/ponerse.",
          "Remember that some verbs change meaning depending on whether they take the reflexive pronoun."
        ],
        "examples": [
          {
            "es": "Voy al mercado.",
            "en": "I'm going to the market."
          },
          {
            "es": "Me voy ahora mismo.",
            "en": "I'm leaving right now."
          },
          {
            "es": "Duermo ocho horas.",
            "en": "I sleep eight hours."
          },
          {
            "es": "Me duermo viendo la televisión.",
            "en": "I fall asleep watching television."
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each item with its pair.",
            "pairs": [
              {
                "left": "ir",
                "right": "to go"
              },
              {
                "left": "irse",
                "right": "to leave"
              },
              {
                "left": "dormir",
                "right": "to sleep"
              },
              {
                "left": "dormirse",
                "right": "to fall asleep"
              }
            ],
            "explanation": "The reflexive pronoun changes the meaning of the base verb: ir = to go, irse = to leave; dormir = to sleep, dormirse = to fall asleep."
          },
          {
            "type": "multiple-choice",
            "question": "What does ponerse mean in 'Me pongo el abrigo'?",
            "options": [
              "to put something somewhere",
              "to put on (clothing)",
              "to place an object",
              "to bet"
            ],
            "correctIndex": 1,
            "explanation": "Ponerse with clothing means to put on: me pongo el abrigo. Without se, poner means to put or place something, and to bet is apostar."
          }
        ]
      },
      {
        "heading": "Reciprocal use of reflexive pronouns",
        "body": [
          "Remember that nos and se can also express a mutual action between two or more people (each other)."
        ],
        "examples": [
          {
            "es": "Nos vemos todos los sábados.",
            "en": "We see each other every Saturday."
          },
          {
            "es": "Mis abuelos se escriben cartas.",
            "en": "My grandparents write letters to each other."
          },
          {
            "es": "Nos llamamos por teléfono cada semana.",
            "en": "We call each other on the phone every week."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Los amigos ___ abrazan cuando se encuentran.",
            "answer": "se",
            "explanation": "Se shows a reciprocal action: the friends hug each other."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "ir",
            "right": "to go"
          },
          {
            "left": "irse",
            "right": "to leave"
          },
          {
            "left": "poner",
            "right": "to put"
          },
          {
            "left": "ponerse",
            "right": "to put on"
          }
        ],
        "explanation": "The reflexive pronoun changes the meaning of these verbs: ir = to go, irse = to leave; poner = to put, ponerse = to put on."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mis padres ___ escriben mensajes todos los días.",
        "answer": "se",
        "explanation": "Se shows that the action is mutual: my parents write messages to each other."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We see each other every weekend.",
        "answer": "Nos vemos todos los fines de semana.",
        "altAnswers": [
          "Nos vemos cada fin de semana.",
          "Nosotros nos vemos todos los fines de semana.",
          "Todos los fines de semana nos vemos."
        ],
        "explanation": "Reciprocal nos expresses a mutual action: we see each other."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Voy",
          "a",
          "vestirme",
          "antes",
          "de",
          "salir"
        ],
        "explanation": "The pronoun me attaches to the infinitive: vestirme.",
        "translation": "I'm going to get dressed before going out."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence means the same as 'Voy a levantarme temprano'?",
        "options": [
          "Me voy a levantar temprano.",
          "Voy me a levantar temprano.",
          "Voy a me levantar temprano.",
          "Levantar me voy a temprano."
        ],
        "correctIndex": 0,
        "explanation": "The pronoun can also go before the conjugated verb: me voy a levantar. It can't sit between voy and a, between a and the infinitive, or in scrambled order."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Anoche nosotros ___ dormimos muy tarde viendo una película.",
        "answer": "nos",
        "explanation": "Dormirse in the preterite: nosotros nos dormimos (we fell asleep)."
      }
    ]
  },
  {
    "slug": "comparisons-superlatives-drill-1",
    "level": "A2",
    "number": 47,
    "title": "Comparisons and Superlatives: Extra Practice, Part 1 of 3",
    "summary": "Practise comparing with más/menos… que, tan… como and tanto… como, and the irregular mejor, peor, mayor and menor.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Comparisons of superiority: más...que",
        "body": [
          "Remember the rule: unequal comparisons are más/menos + adjective or noun + que; equal ones are tan + adjective + como. Bueno, malo, joven and viejo have their own forms: mejor, peor, menor, mayor.",
          "To say that one thing has more of a quality than another, use más + adjective/noun + que."
        ],
        "examples": [
          {
            "es": "Bogotá es más grande que Cartagena.",
            "en": "Bogotá is bigger than Cartagena."
          },
          {
            "es": "Mi hermano es más alto que yo.",
            "en": "My brother is taller than me."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Esta pizza es ___ deliciosa que la otra. (more)",
            "answer": "más",
            "hint": "more...than",
            "explanation": "Más...que says that one thing has more of the quality than the other: más deliciosa que."
          }
        ]
      },
      {
        "heading": "Comparisons of inferiority: menos...que",
        "body": [
          "To say that one thing has less of a quality than another, use menos + adjective/noun + que."
        ],
        "examples": [
          {
            "es": "Esta ciudad es menos ruidosa que la capital.",
            "en": "This city is less noisy than the capital."
          },
          {
            "es": "Tengo menos primos que tú.",
            "en": "I have fewer cousins than you."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence expresses a comparison of inferiority (less... than)?",
            "options": [
              "Ana es menos tímida que su hermana.",
              "Ana es tan tímida como su hermana.",
              "Ana es la más tímida de la familia.",
              "Ana es timidísima."
            ],
            "correctIndex": 0,
            "explanation": "Menos...que shows less of a quality: Ana es menos tímida que su hermana. \"Tan...como\" shows equality, \"la más tímida\" is a superlative, and \"timidísima\" means extremely shy."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Este restaurante es ___ caro que aquel. (more expensive)",
        "answer": "más",
        "hint": "more...than",
        "explanation": "Más...que is the comparison of superiority: más caro que = more expensive than."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mi primo es ___ alto que su hermano. (less tall)",
        "answer": "menos",
        "hint": "less...than",
        "explanation": "Menos...que is the comparison of inferiority: menos alto que = less tall than."
      },
      {
        "type": "multiple-choice",
        "question": "Which is correct? \"Este flan es ___ dulce como aquel.\"",
        "options": [
          "tan",
          "tanto",
          "más",
          "mejor"
        ],
        "correctIndex": 0,
        "explanation": "Before an adjective, use tan...como: tan dulce como. \"Tanto\" goes with nouns, and \"más\" and \"mejor\" would need que, not como."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Tengo ___ hermanas como primos.",
        "answer": "tantas",
        "hint": "as many sisters as",
        "explanation": "Tantas agrees in gender and number with hermanas (feminine plural)."
      },
      {
        "type": "multiple-choice",
        "question": "What is the irregular comparative of \"malo\"?",
        "options": [
          "peor",
          "más malo",
          "menor",
          "mayor"
        ],
        "correctIndex": 0,
        "explanation": "Malo has the irregular comparative peor. \"Más malo\" is used mainly for bad character, \"menor\" is younger or smaller, and \"mayor\" is older."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mi abuelo es ___ que mi padre.",
        "answer": "mayor",
        "altAnswers": ["más viejo"],
        "hint": "older, referring to age",
        "explanation": "For people's age the normal word is mayor; más viejo exists but sounds blunter."
      }
    ]
  },
  {
    "slug": "comparisons-superlatives-drill-2",
    "level": "A2",
    "number": 48,
    "title": "Comparisons and Superlatives: Extra Practice, Part 2 of 3",
    "summary": "Practise tan/tanto… como, the irregular mejor/peor/mayor/menor and the superlative el/la más… de.",
    "duration": "9 min",
    "sections": [
      {
        "heading": "Comparisons of equality: tan...como and tanto/a/os/as...como",
        "body": [
          "Remember the rule: tan goes with adjectives and adverbs (tan alto como); tanto agrees with the noun that follows (tantas primas como). For the most of a group: el/la/los/las + más + adjective + de.",
          "To say two things are equal, use tan + adjective/adverb + como, or tanto/a/os/as + noun + como."
        ],
        "examples": [
          {
            "es": "Mi abuela cocina tan bien como mi madre.",
            "en": "My grandmother cooks as well as my mother."
          },
          {
            "es": "Tengo tantas primas como primos.",
            "en": "I have as many female cousins as male cousins."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Este mercado es ___ barato como el otro.",
            "answer": "tan",
            "hint": "as...as",
            "explanation": "Tan goes with adjectives and adverbs, and it is always followed by como."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Ella tiene ___ dinero como su hermano.",
            "answer": "tanto",
            "hint": "as much money as",
            "explanation": "With nouns use tanto/a/os/as, which agrees in gender and number; here it agrees with dinero (masculine singular): tanto."
          }
        ]
      },
      {
        "heading": "Irregular comparatives: mejor, peor, mayor, menor",
        "body": [
          "The adjectives bueno, malo, viejo and joven have irregular comparative forms: mejor, peor, mayor and menor."
        ],
        "examples": [
          {
            "es": "Este mercado es mejor que el otro para las verduras.",
            "en": "This market is better than the other one for vegetables."
          },
          {
            "es": "Mi hermano mayor vive en Sevilla.",
            "en": "My older brother lives in Seville."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Mi hermana ___ tiene diez años. (younger)",
            "answer": "menor",
            "hint": "younger",
            "explanation": "Menor (younger) is the irregular comparative of joven when it refers to a person's age: mi hermana menor."
          }
        ]
      },
      {
        "heading": "Regular superlatives: el/la/los/las más...de",
        "body": [
          "The regular superlative uses el/la/los/las + más/menos + adjective + de to single out the extreme of a group."
        ],
        "examples": [
          {
            "es": "Es la ciudad más turística de España.",
            "en": "It's the most touristy city in Spain."
          },
          {
            "es": "Son los tacos más picantes del menú.",
            "en": "They are the spiciest tacos on the menu."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Este es ___ plato más sabroso del restaurante.",
            "answer": "el",
            "explanation": "The article agrees with plato (masculine singular): el plato."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Estas son ___ tiendas más baratas de la ciudad.",
        "answer": "las",
        "explanation": "The article agrees with tiendas (feminine plural): las tiendas."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is a correct superlative?",
        "options": [
          "Es el pastel más rico de la panadería.",
          "Es el pastel muy rico de la panadería.",
          "Es el pastel tan rico de la panadería.",
          "Es el pastel más rico que la panadería."
        ],
        "correctIndex": 0,
        "explanation": "The superlative is el/la + noun + más + adjective + de: el pastel más rico de la panadería. \"Muy rico\" and \"tan rico\" don't single out the best, and \"que\" is for comparing two things, not a group."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is correct?",
        "options": [
          "Ella tiene tantas amigas como yo.",
          "Ella tiene tan amigas como yo.",
          "Ella tiene tanto amigas como yo.",
          "Ella tiene tantas amigas que yo."
        ],
        "correctIndex": 0,
        "explanation": "With a noun use tanto/a/os/as + noun + como, and tanto agrees with amigas: tantas. \"Tan\" is only for adjectives and adverbs, \"tanto\" must agree, and \"que\" is for unequal comparisons."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Ana es la chica más alta ___ la clase.",
        "answer": "de",
        "hint": "in the class (after a superlative)",
        "explanation": "After a superlative English says \"in\", but Spanish uses de: la más alta de la clase. Que is only for comparing two things."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Madrid",
          "es",
          "más",
          "grande",
          "que",
          "Toledo"
        ],
        "explanation": "Comparison of superiority: más + adjective + que.",
        "translation": "Madrid is bigger than Toledo."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Esta",
          "sopa",
          "está",
          "tan",
          "rica",
          "como",
          "esa"
        ],
        "explanation": "Comparison of equality: tan + adjective + como.",
        "translation": "This soup is as tasty as that one."
      }
    ]
  },
  {
    "slug": "comparisons-superlatives-drill-3",
    "level": "A2",
    "number": 49,
    "title": "Comparisons and Superlatives: Extra Practice, Part 3 of 3",
    "summary": "Practise the absolute superlative in -ísimo and choosing the right comparison or superlative for each sentence.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Absolute superlatives: -ísimo/a",
        "body": [
          "Remember the rule: -ísimo means very, without comparing (carísimo); el/la más ... de picks the top of a group (la más cara de la tienda). Mind the spelling: c → qu, g → gu, z → c.",
          "The absolute superlative drops the adjective's final vowel and adds -ísimo/a/os/as. It means very + adjective, without comparing with anything."
        ],
        "examples": [
          {
            "es": "Esta sopa está riquísima.",
            "en": "This soup is extremely tasty."
          },
          {
            "es": "El examen fue facilísimo.",
            "en": "The exam was extremely easy."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "How do you say \"extremely good\" with the absolute superlative?",
            "options": [
              "buenísimo",
              "más bueno",
              "mejorísimo",
              "tan bueno"
            ],
            "correctIndex": 0,
            "explanation": "The absolute superlative of bueno is buenísimo. \"Más bueno\" and \"tan bueno\" are comparisons, and \"mejorísimo\" doesn't exist: -ísimo never attaches to mejor."
          }
        ]
      },
      {
        "heading": "Mixed practice: choose the right structure",
        "body": [
          "Now choose the right structure for the context: more, less, equal, the irregular forms, and the two kinds of superlative."
        ],
        "examples": [
          {
            "es": "En mi familia, mi tío es el más gracioso de todos.",
            "en": "In my family, my uncle is the funniest of all."
          },
          {
            "es": "Esta tienda tiene precios tan buenos como la otra.",
            "en": "This store has prices as good as the other one."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which structure do you need to say \"my sister is the youngest in the family\"?",
            "options": [
              "a superlative with the irregular form menor",
              "a comparison of equality",
              "a comparison of inferiority",
              "the absolute superlative (-ísimo)"
            ],
            "correctIndex": 0,
            "explanation": "\"The youngest\" is a superlative (la ... de), and for age Spanish uses the irregular form menor: mi hermana es la menor de la familia. It isn't a comparison of equality or inferiority, and the absolute superlative (-ísimo) doesn't compare with a group."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Esta hamburguesa es ___ grande de todo el menú. (the biggest)",
            "answer": "la más",
            "hint": "the biggest",
            "explanation": "The regular superlative uses el/la más + adjective + de to single out the extreme of a group: la más grande de todo el menú."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "This jacket is cheaper than that one.",
        "answer": "Esta chaqueta es más barata que esa.",
        "altAnswers": ["Esta chaqueta es más barata que aquella."],
        "explanation": "Cheaper than is más barata que, feminine to agree with chaqueta."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Mi hermana menor es más alta que yo.",
        "answer": "My younger sister is taller than me.",
        "altAnswers": [
          "My younger sister is taller than I am.",
          "My little sister is taller than me.",
          "My little sister is taller than I am.",
          "My younger sister is taller than I."
        ],
        "explanation": "Menor is the irregular comparative of joven (younger), and más alta que is a regular comparison: taller than."
      },
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "más...que",
            "right": "more...than"
          },
          {
            "left": "menos...que",
            "right": "less...than"
          },
          {
            "left": "tan...como",
            "right": "as...as (with an adjective)"
          },
          {
            "left": "tanto/a/os/as...como",
            "right": "as much/many...as"
          },
          {
            "left": "el/la más...de",
            "right": "the most...in/of"
          },
          {
            "left": "-ísimo/a",
            "right": "extremely..."
          }
        ],
        "explanation": "These six structures cover every kind of comparison and superlative at the Elementary level."
      },
      {
        "type": "multi-select",
        "question": "Which words are irregular comparatives? (Choose all that apply)",
        "options": [
          "mejor",
          "más caro",
          "peor",
          "mayor",
          "tan alto"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Mejor, peor and mayor are irregular comparatives (of bueno, malo and viejo/grande). \"Más caro\" and \"tan alto\" are built the regular way."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "De todos mis primos, Carlos es ___ inteligente. (the most)",
        "answer": "el más",
        "hint": "the most intelligent",
        "explanation": "To single out the extreme within a group, use the regular superlative: el/la más + adjective: el más inteligente."
      }
    ]
  },
  {
    "slug": "future-tense-drill-1",
    "level": "A2",
    "number": 50,
    "title": "The Future: Extra Practice, Part 1 of 3",
    "summary": "Practise ir a + infinitive and the regular simple future (-ar, -er and -ir verbs).",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Ir a + infinitive: near-future plans",
        "body": [
          "Remember the rule: ir a + infinitive for plans already made; the simple future (infinitive + -é, -ás, -á, -emos, -éis, -án) for what will happen, promises and predictions. The endings are the same for -ar, -er and -ir verbs.",
          "For plans and decisions already made for the near future, use the present of ir + a + infinitive."
        ],
        "examples": [
          {
            "es": "Voy a estudiar para el examen esta noche.",
            "en": "I'm going to study for the exam tonight."
          },
          {
            "es": "¿Vas a salir con tus amigos el sábado?",
            "en": "Are you going to go out with your friends on Saturday?"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Nosotros ___ a viajar a México en diciembre.",
            "answer": "vamos",
            "hint": "present of ir, nosotros form",
            "explanation": "In ir a + infinitive, ir is conjugated in the present: nosotros vamos."
          },
          {
            "type": "multiple-choice",
            "question": "Which sentence expresses a near-future plan with ir a + infinitive?",
            "options": [
              "Ella va a cocinar la cena.",
              "Ella cocinará la cena.",
              "Ella cocinó la cena.",
              "Ella cocina la cena todos los días."
            ],
            "correctIndex": 0,
            "explanation": "Va a cocinar is ir a + infinitive, a decided plan. \"Cocinará\" is the simple future, \"cocinó\" is preterite, and \"cocina todos los días\" is a present habit."
          }
        ]
      },
      {
        "heading": "Forming the regular simple future",
        "body": [
          "The simple future adds the endings -é, -ás, -á, -emos, -éis, -án straight onto the infinitive, whether the verb ends in -ar, -er or -ir."
        ],
        "examples": [
          {
            "es": "Viajaré a Colombia el próximo año.",
            "en": "I will travel to Colombia next year."
          },
          {
            "es": "Ellos hablarán con el profesor mañana.",
            "en": "They will talk with the professor tomorrow."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Yo ___ (comprar) un regalo para mi hermana.",
            "answer": "compraré",
            "explanation": "Regular future: infinitive + -é → compraré."
          },
          {
            "type": "translate",
            "direction": "en-es",
            "prompt": "Translate to Spanish.",
            "source": "We will travel next summer.",
            "answer": "Viajaremos el próximo verano.",
            "altAnswers": [
              "El próximo verano viajaremos.",
              "Viajaremos el verano que viene.",
              "El verano que viene viajaremos.",
              "Nosotros viajaremos el próximo verano."
            ],
            "explanation": "Regular future, nosotros form: viajar + -emos = viajaremos."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What is the correct future form of viajar for yo?",
        "options": [
          "viajaré",
          "viajaría",
          "viajo",
          "viajaba"
        ],
        "correctIndex": 0,
        "explanation": "The regular future is the whole infinitive + -é: viajaré. \"Viajaría\" is conditional, \"viajo\" is present, and \"viajaba\" is imperfect."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Esta noche, mis padres ___ a cenar en un restaurante italiano.",
        "answer": "van",
        "hint": "present of ir, ellos form",
        "explanation": "Ir a + infinitive needs the present of ir; with mis padres (ellos) it is van."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Con más práctica, ___ (hablar) español con fluidez.",
        "answer": "hablaré",
        "explanation": "Regular future: the whole infinitive + -é = hablaré."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "El próximo mes, nosotros ___ (vivir) en Lima.",
        "answer": "viviremos",
        "explanation": "Regular future with an -ir verb: the whole infinitive + -emos = viviremos."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "¿___ (comer) tú en casa esta tarde?",
        "answer": "Comerás",
        "explanation": "Regular future with an -er verb: the whole infinitive + -ás = comerás."
      },
      {
        "type": "multiple-choice",
        "question": "What is the correct future form of beber for ellos?",
        "options": [
          "beberán",
          "bebirán",
          "beberían",
          "beben"
        ],
        "correctIndex": 0,
        "explanation": "The regular future is the whole infinitive + the ending: beber + -án = beberán. \"Bebirán\" changes the verb, \"beberían\" is conditional, and \"beben\" is present."
      }
    ]
  },
  {
    "slug": "future-tense-drill-2",
    "level": "A2",
    "number": 51,
    "title": "The Future: Extra Practice, Part 2 of 3",
    "summary": "Practise the irregular future stems (podr-, sabr-, querr-, habr-, tendr-, pondr-, saldr-, vendr-, dir-, har-).",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Irregular stems that drop a vowel",
        "body": [
          "Remember the rule: irregular verbs change only the stem (podr-, tendr-, har-, dir-...); the endings -é, -ás, -á, -emos, -éis, -án never change.",
          "Some verbs drop the infinitive's vowel before the future endings: poder → podr-, saber → sabr-, querer → querr-, haber → habr-."
        ],
        "examples": [
          {
            "es": "No podré ir a la fiesta.",
            "en": "I won't be able to go to the party."
          },
          {
            "es": "¿Sabrás la respuesta mañana?",
            "en": "Will you know the answer tomorrow?"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What is the correct future stem of querer?",
            "options": [
              "querr-",
              "querer-",
              "quer-",
              "queir-"
            ],
            "correctIndex": 0,
            "explanation": "Querer drops the e of the infinitive and keeps rr: querr- (querré). \"Querer-\" is the regular pattern it doesn't follow, and \"quer-\" and \"queir-\" don't exist."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Ella no ___ (saber) la noticia hasta mañana.",
            "answer": "sabrá",
            "explanation": "Saber → sabr- + á = sabrá."
          }
        ]
      },
      {
        "heading": "Irregular stems that add a d",
        "body": [
          "Other verbs add a d between the stem and the future endings: poner → pondr-, tener → tendr-, salir → saldr-, venir → vendr-."
        ],
        "examples": [
          {
            "es": "Pondré la mesa antes de la cena.",
            "en": "I will set the table before dinner."
          },
          {
            "es": "Tendremos una reunión el lunes.",
            "en": "We will have a meeting on Monday."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Yo ___ (tener) que trabajar el sábado.",
            "answer": "tendré",
            "explanation": "Tener → tendr- + é = tendré."
          },
          {
            "type": "multiple-choice",
            "question": "What is the correct future form of salir for nosotros?",
            "options": [
              "saldremos",
              "saliremos",
              "saldiremos",
              "salremos"
            ],
            "correctIndex": 0,
            "explanation": "Salir has the irregular future stem saldr-: saldremos. \"Saliremos\" treats it as regular, and \"saldiremos\" and \"salremos\" add or drop sounds."
          }
        ]
      },
      {
        "heading": "Shortened irregular stems",
        "body": [
          "Decir and hacer have very short irregular future stems: decir → dir-, hacer → har-."
        ],
        "examples": [
          {
            "es": "Te diré la verdad.",
            "en": "I will tell you the truth."
          },
          {
            "es": "¿Qué harás este verano?",
            "en": "What will you do this summer?"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "¿Qué ___ (hacer) tú este fin de semana?",
            "answer": "harás",
            "explanation": "Hacer has a short future stem: har- + ás = harás."
          },
          {
            "type": "translate",
            "direction": "es-en",
            "prompt": "Translate to English.",
            "source": "Te lo diré mañana.",
            "answer": "I will tell it to you tomorrow.",
            "altAnswers": ["I'll tell you tomorrow.", "I will tell you tomorrow.", "I'll tell it to you tomorrow.", "I'll tell you it tomorrow."],
            "explanation": "Decir → dir- + é = diré."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "It will probably rain tomorrow.",
        "answer": "Probablemente lloverá mañana.",
        "altAnswers": ["Mañana probablemente lloverá.", "Probablemente mañana lloverá.", "Seguramente lloverá mañana.", "Mañana seguramente lloverá."],
        "explanation": "The simple future lloverá expresses a prediction."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Vamos a visitar a mis abuelos el domingo.",
        "answer": "We are going to visit my grandparents on Sunday.",
        "explanation": "Vamos a visitar is ir a + infinitive in the first person plural: we are going to visit."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I will call you (tú) tomorrow at six.",
        "answer": "Te llamaré mañana a las seis.",
        "altAnswers": ["Te llamaré mañana a las 6.", "Mañana a las seis te llamaré."],
        "explanation": "Llamaré is the simple future of llamar: the -é ending is added to the whole infinitive, and te goes before the verb."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Nosotros",
          "estudiaremos",
          "para",
          "el",
          "examen"
        ],
        "explanation": "The subject comes first, then the future verb and the rest of the sentence.",
        "translation": "We will study for the exam."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Ella",
          "va",
          "a",
          "comprar",
          "un",
          "coche"
        ],
        "explanation": "The pattern is subject + ir (present) + a + infinitive + object.",
        "translation": "She is going to buy a car."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mañana nosotros ___ (venir) a tu casa.",
        "answer": "vendremos",
        "explanation": "Venir adds a d: vendr- + emos = vendremos."
      }
    ]
  },
  {
    "slug": "future-tense-drill-3",
    "level": "A2",
    "number": 52,
    "title": "The Future: Extra Practice, Part 3 of 3",
    "summary": "Practise the future of probability and predictions, and choosing between ir a + infinitive and the simple future.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "The future for predictions and probability",
        "body": [
          "Remember the rule: ir a + infinitive for plans; the simple future for predictions and promises, and also for guesses about right now (estará en casa = he's probably at home).",
          "The simple future is also used for predictions and for guesses about the present or the future."
        ],
        "examples": [
          {
            "es": "Mañana lloverá en la costa.",
            "en": "Tomorrow it will rain on the coast."
          },
          {
            "es": "Serán las diez de la noche.",
            "en": "It must be about ten at night."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "What does '¿Dónde estará mi teléfono?' express?",
            "options": [
              "A guess about the present",
              "A direct order",
              "A confirmed plan for tomorrow",
              "A finished action in the past"
            ],
            "correctIndex": 0,
            "explanation": "The future of probability is a guess about now: ¿dónde estará? = where do you think it is? It's not an order, a plan for tomorrow or a finished action."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Según el pronóstico, ___ (nevar) este fin de semana.",
            "answer": "nevará",
            "explanation": "A prediction with the simple future: nevar + -á = nevará."
          }
        ]
      },
      {
        "heading": "Mixed practice: ir a + infinitive or the simple future",
        "body": [
          "In real conversation, people switch between ir a + infinitive for immediate plans and the simple future for promises, predictions or more distant events."
        ],
        "examples": [
          {
            "es": "Voy a llamar al médico hoy.",
            "en": "I'm going to call the doctor today."
          },
          {
            "es": "Con esta dieta, te sentirás mejor pronto.",
            "en": "With this diet, you'll feel better soon."
          }
        ],
        "checkpoint": [
          {
            "type": "multi-select",
            "question": "Which sentences use the simple future (not ir a)? (Choose all that apply)",
            "options": [
              "Iré al gimnasio mañana.",
              "Voy a limpiar la casa.",
              "Ellos llegarán tarde.",
              "Vamos a comer pizza."
            ],
            "correctIndexes": [
              0,
              2
            ],
            "explanation": "Iré and llegarán are simple future forms. \"Voy a limpiar\" and \"Vamos a comer\" use ir a + infinitive."
          },
          {
            "type": "word-order",
            "prompt": "Put the words in order to make a sentence.",
            "words": [
              "Mañana",
              "estudiaré",
              "toda",
              "la",
              "tarde"
            ],
            "explanation": "The time expression can go at the start of the sentence: Mañana estudiaré toda la tarde.",
            "translation": "Tomorrow I'll study all afternoon.",
            "altOrders": [["Estudiaré", "toda", "la", "tarde", "mañana"]]
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multi-select",
        "question": "Which verbs have an irregular future stem? (Choose all that apply)",
        "options": [
          "tener",
          "hablar",
          "hacer",
          "comer",
          "salir"
        ],
        "correctIndexes": [
          0,
          2,
          4
        ],
        "explanation": "Tener, hacer and salir have irregular stems (tendr-, har-, saldr-); hablar and comer are regular."
      },
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "Iré al cine el viernes.",
            "right": "I will go to the movies on Friday."
          },
          {
            "left": "Vamos a cenar tarde.",
            "right": "We are going to have dinner late."
          },
          {
            "left": "Ellos tendrán mucho trabajo.",
            "right": "They will have a lot of work."
          },
          {
            "left": "¿Qué harás mañana?",
            "right": "What will you do tomorrow?"
          }
        ],
        "explanation": "Iré and tendrán are the simple future (will), vamos a cenar is ir a + infinitive (going to), and harás is hacer's future (stem har-)."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mira esas nubes negras — ___ a llover pronto.",
        "answer": "va",
        "hint": "present of ir, impersonal form",
        "explanation": "In the impersonal va a llover, ir is in the third person singular: va."
      },
      {
        "type": "multiple-choice",
        "question": "What is the correct future form of decir for tú?",
        "options": [
          "dirás",
          "decirás",
          "dijiste",
          "dirías"
        ],
        "correctIndex": 0,
        "explanation": "Decir has the irregular future stem dir-: dirás. \"Decirás\" treats it as regular, \"dijiste\" is preterite, and \"dirías\" is conditional."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Voy a llamar al médico, pero no sé si tendré tiempo mañana.",
        "answer": "I'm going to call the doctor, but I don't know if I'll have time tomorrow.",
        "explanation": "The sentence combines ir a + infinitive for an immediate plan with the simple future tendré for something uncertain later."
      }
    ]
  },
  {
    "slug": "por-vs-para-drill-1",
    "level": "A2",
    "number": 53,
    "title": "Por vs. Para: Extra Practice, Part 1 of 3",
    "summary": "Practise por for duration, cause and price/exchange (por tres años, por la lluvia, por diez euros).",
    "duration": "9 min",
    "sections": [
      {
        "heading": "Por: duration",
        "body": [
          "Remember the rule: por covers how long, why (because of), the route and the exchange; para points ahead to a goal, a destination, a recipient or a deadline.",
          "Por can express how long an action lasts.",
          "Between por and para, por is the one for how long something lasted (para only gives a planned span: me voy para tres días). But in everyday Spanish the most common options are no preposition at all (Estudié español dos años) or durante (Estudié español durante dos años), so those are never wrong."
        ],
        "examples": [
          {
            "es": "Estudié español por dos años.",
            "en": "I studied Spanish for two years."
          },
          {
            "es": "Vamos a estar en la playa por una semana.",
            "en": "We're going to be at the beach for a week."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Trabajé en esa oficina ___ cinco años.",
            "answer": "por",
            "altAnswers": ["durante"],
            "explanation": "Por can mark how long the action lasted. Durante works too, and many speakers would simply say Trabajé en esa oficina cinco años."
          },
          {
            "type": "multiple-choice",
            "question": "Which sentence correctly expresses how long an action lasted?",
            "options": [
              "Viajamos por tres semanas.",
              "Viajamos para tres semanas.",
              "Viajamos por a tres semanas.",
              "Viajamos para de tres semanas."
            ],
            "correctIndex": 0,
            "explanation": "Para doesn't say how long something lasted, so of these options only por works: por tres semanas. Native speakers also say Viajamos tres semanas or Viajamos durante tres semanas."
          }
        ]
      },
      {
        "heading": "Por: cause or reason",
        "body": [
          "Por gives the cause or reason for an action: because of."
        ],
        "examples": [
          {
            "es": "No salimos por la lluvia.",
            "en": "We didn't go out because of the rain."
          },
          {
            "es": "Llegó tarde por el tráfico.",
            "en": "He arrived late because of the traffic."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Cancelaron el partido ___ la tormenta.",
            "answer": "por",
            "explanation": "Por introduces the cause: por la tormenta = because of the storm."
          }
        ]
      },
      {
        "heading": "Por: exchange and price",
        "body": [
          "Por marks an exchange, especially money paid for something or one thing swapped for another."
        ],
        "examples": [
          {
            "es": "Compré esta chaqueta por treinta dólares.",
            "en": "I bought this jacket for thirty dollars."
          },
          {
            "es": "Cambié mi entrada por una mejor.",
            "en": "I exchanged my ticket for a better one."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence expresses paying money for something?",
            "options": [
              "Pagué diez euros por el libro.",
              "Pagué diez euros para el libro.",
              "Compré el libro para diez euros.",
              "El libro cuesta para diez euros."
            ],
            "correctIndex": 0,
            "explanation": "When you pay an amount in exchange for something, use por: pagué diez euros por el libro. \"Para el libro\" and \"para diez euros\" use para, which marks purpose or recipient, not exchange."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Te doy quince dólares ___ esa camisa.",
            "answer": "por",
            "explanation": "Money paid in exchange for something is introduced by por."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Viví en Chile ___ tres años.",
        "answer": "por",
        "altAnswers": ["durante"],
        "explanation": "Por can mark how long the action lasted. Durante is just as good, and Viví en Chile tres años, with no preposition, is the most common of all."
      },
      {
        "type": "multiple-choice",
        "question": "No fuimos al partido ___ la lluvia. (We didn't go to the game because of the rain.)",
        "options": [
          "por",
          "para"
        ],
        "correctIndex": 0,
        "explanation": "Por introduces the cause: por la lluvia = because of the rain. Para would mark a purpose or destination."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Compré el coche por ocho mil dólares.",
        "answer": "I bought the car for eight thousand dollars.",
        "explanation": "Por is used here because it gives the price paid in exchange for the car."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Cambié mi camisa ___ una más grande.",
        "answer": "por",
        "explanation": "Por marks an exchange, one thing swapped for another: cambié mi camisa por una más grande."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Cancelaron",
          "el",
          "vuelo",
          "por",
          "la",
          "niebla"
        ],
        "explanation": "Por introduces the cause: por la niebla = because of the fog.",
        "translation": "They cancelled the flight because of the fog."
      },
      {
        "type": "multiple-choice",
        "question": "Pagué cuarenta euros ___ estas botas. (I paid forty euros for these boots.)",
        "options": [
          "por",
          "para"
        ],
        "correctIndex": 0,
        "explanation": "Money paid in exchange for something takes por: cuarenta euros por estas botas. Para would mark who the boots are meant for."
      }
    ]
  },
  {
    "slug": "por-vs-para-drill-2",
    "level": "A2",
    "number": 54,
    "title": "Por vs. Para: Extra Practice, Part 2 of 3",
    "summary": "Practise por for routes and means (por el parque, por teléfono) and para for deadlines.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Por: movement through a place",
        "body": [
          "Remember the rule: por for the route (through, along, around) and the means (por teléfono, por internet); para for the deadline (para el viernes) and the destination.",
          "Por describes movement through, along or around a place, without a specific destination."
        ],
        "examples": [
          {
            "es": "Caminamos por el parque toda la tarde.",
            "en": "We walked through the park all afternoon."
          },
          {
            "es": "El autobús pasa por mi calle.",
            "en": "The bus goes down my street."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Pasamos ___ el centro antes de llegar al hotel.",
            "answer": "por",
            "explanation": "Por describes movement through a place, not a destination: pasamos por el centro."
          }
        ]
      },
      {
        "heading": "Por: means",
        "body": [
          "Por gives the means by which something is done: por teléfono, por correo, por internet."
        ],
        "examples": [
          {
            "es": "Te aviso por teléfono esta noche.",
            "en": "I'll let you know by phone tonight."
          },
          {
            "es": "Enviaron el paquete por correo.",
            "en": "They sent the package by mail."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence gives the means by which something is done?",
            "options": [
              "Hablamos por teléfono todos los días.",
              "Hablamos para teléfono todos los días.",
              "Hablamos por a teléfono todos los días.",
              "Hablamos para de teléfono todos los días."
            ],
            "correctIndex": 0,
            "explanation": "Means of communication take por: por teléfono, por correo, por internet. \"Para teléfono\" uses para, which marks purpose, and \"por a\" and \"para de\" add extra prepositions."
          }
        ]
      },
      {
        "heading": "Para: deadline",
        "body": [
          "Para gives a deadline: the time by which something must be ready."
        ],
        "examples": [
          {
            "es": "Necesito el informe para el viernes.",
            "en": "I need the report by Friday."
          },
          {
            "es": "Todo tiene que estar listo para las ocho.",
            "en": "Everything has to be ready by eight."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "La tarea es ___ el lunes.",
            "answer": "para",
            "explanation": "Para introduces the deadline: para el lunes = by Monday."
          },
          {
            "type": "multiple-choice",
            "question": "Which sentence gives a deadline?",
            "options": [
              "Necesito los documentos para mañana.",
              "Necesito los documentos por mañana.",
              "Necesito los documentos por de mañana.",
              "Necesito los documentos para de mañana."
            ],
            "correctIndex": 0,
            "explanation": "A deadline takes para: para mañana (by tomorrow). \"Por mañana\" doesn't mean by tomorrow, and \"por de\" and \"para de\" add an extra preposition."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mandé el mensaje ___ correo electrónico.",
        "answer": "por",
        "explanation": "The means of communication takes por: por correo electrónico."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We need the money by Friday.",
        "answer": "Necesitamos el dinero para el viernes.",
        "altAnswers": ["Para el viernes necesitamos el dinero."],
        "explanation": "Para marks the deadline by which something must be ready: para el viernes."
      },
      {
        "type": "multiple-choice",
        "question": "Cambié mi teléfono viejo ___ uno nuevo. (I swapped my old phone for a new one.)",
        "options": [
          "por",
          "para"
        ],
        "correctIndex": 0,
        "explanation": "Por expresses an exchange, one thing for another: cambié mi teléfono por uno nuevo. Para would mean the old phone is meant for the new one."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "El tren pasa ___ mi pueblo a las ocho.",
        "en": "The train goes [through] my town at eight.",
        "answer": "por",
        "explanation": "Por describes movement through a place, without it being the destination: pasa por mi pueblo."
      },
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "por teléfono",
            "right": "by phone"
          },
          {
            "left": "por correo",
            "right": "by mail"
          },
          {
            "left": "por internet",
            "right": "online"
          },
          {
            "left": "por el parque",
            "right": "through the park"
          },
          {
            "left": "para el lunes",
            "right": "by Monday"
          },
          {
            "left": "para mañana",
            "right": "by tomorrow"
          }
        ],
        "explanation": "Por gives the means (por teléfono) and the route (por el parque); para gives the deadline (para el lunes)."
      },
      {
        "type": "multiple-choice",
        "question": "Necesito el pasaporte ___ el sábado. (I need the passport by Saturday.)",
        "options": [
          "por",
          "para"
        ],
        "correctIndex": 1,
        "explanation": "A deadline takes para: para el sábado = by Saturday. Por el sábado would not give a deadline."
      }
    ]
  },
  {
    "slug": "por-vs-para-drill-3",
    "level": "A2",
    "number": 55,
    "title": "Por vs. Para: Extra Practice, Part 3 of 3",
    "summary": "Practise para for destination, purpose and recipient, plus fixed expressions such as por fin, por favor and para nada.",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Para: destination and purpose",
        "body": [
          "Remember the rule: para points forward to an end point (where you're heading, what you're aiming at, who receives something, a deadline); por looks at what's behind or around the action (cause, route, exchange, means).",
          "This part drills the forward-looking para. A destination after a verb of leaving takes para: salir para Madrid. A purpose takes para + infinitive, the Spanish for \"in order to\". English uses a bare \"to\" (I study to learn); Spanish needs para: estudio para aprender, never por aprender (\"because I learn\")."
        ],
        "examples": [
          {
            "es": "Salimos para Madrid mañana.",
            "en": "We're leaving for Madrid tomorrow. (Madrid is the end point)"
          },
          {
            "es": "Estudio para aprender un idioma nuevo.",
            "en": "I study in order to learn a new language. (para + infinitive = purpose)"
          },
          {
            "es": "Ahorramos para las vacaciones.",
            "en": "We're saving for the holidays. (a goal can also be a noun)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence expresses the purpose of an action?",
            "options": [
              "Ahorro dinero para viajar.",
              "Ahorro dinero por viajar.",
              "Ahorro dinero por a viajar.",
              "Ahorro dinero para de viajar."
            ],
            "correctIndex": 0,
            "explanation": "Para + infinitive gives the purpose: ahorro dinero para viajar. \"Por viajar\" gives a cause, not a goal, and \"por a\" and \"para de\" add extra prepositions."
          }
        ]
      },
      {
        "heading": "Para: recipient, and fixed expressions",
        "body": [
          "Para + person marks the recipient, the person who ends up with the thing: el regalo es para ti. Por + person means for their sake (lo hice por ti = I did it for your sake).",
          "Some expressions are fixed chunks: learn them whole instead of working out the preposition. Por fin (finally), por favor (please), por supuesto (of course), por eso (that's why), gracias por (thanks for), para siempre (forever) and para nada (not at all, used with no: no me gustó para nada)."
        ],
        "examples": [
          {
            "es": "Este regalo es para ti.",
            "en": "This gift is for you. (you receive it)"
          },
          {
            "es": "Por fin llegamos a casa.",
            "en": "We finally arrived home."
          },
          {
            "es": "Gracias por todo, y por favor escríbeme pronto.",
            "en": "Thanks for everything, and please write to me soon."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which expression means “not at all”?",
            "options": [
              "para nada",
              "por fin",
              "para siempre",
              "por supuesto"
            ],
            "correctIndex": 0,
            "explanation": "Para nada means not at all. \"Por fin\" means finally, \"para siempre\" forever, and \"por supuesto\" of course."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Este correo electrónico es ___ mi jefe.",
            "answer": "para",
            "explanation": "Para marks the recipient: who something is for."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Este café es ___ ti.",
        "answer": "para",
        "explanation": "Para says who something is for: para ti."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Fuimos al mercado por pan.",
        "answer": "We went to the market for bread.",
        "altAnswers": ["We went to the market to get bread.", "We went to the market to buy bread."],
        "explanation": "Ir por algo means to go and get something; por gives the reason for the trip."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Cierra",
          "la",
          "puerta,",
          "por",
          "favor"
        ],
        "explanation": "Por favor is a fixed expression meaning please.",
        "translation": "Close the door, please."
      },
      {
        "type": "multiple-choice",
        "question": "Pasamos ___ el puente para llegar al centro. (We went across the bridge to get downtown.)",
        "options": [
          "por",
          "para"
        ],
        "correctIndex": 0,
        "explanation": "Por describes movement through or across a place: pasamos por el puente. Para would mark the destination."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Te doy veinte dólares ___ ese libro.",
        "answer": "por",
        "explanation": "Money paid in exchange for something takes por: veinte dólares por ese libro."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I need this by Monday.",
        "answer": "Necesito esto para el lunes.",
        "explanation": "Para marks the deadline by which something must be ready: para el lunes."
      }
    ]
  },
  {
    "slug": "personal-a-negation-mente-drill-1",
    "level": "A2",
    "number": 56,
    "title": "Personal A, Negation and -mente Adverbs: Extra Practice, Part 1 of 3",
    "summary": "Practise when to use the personal a (specific people) and when to leave it out (tener, non-specific people).",
    "duration": "8 min",
    "sections": [
      {
        "heading": "The personal a with specific people",
        "body": [
          "Remember the rule: when the direct object (the one who receives the action) is a specific, known person, Spanish puts a in front of it: veo a mi hermana. Things never take it: veo la película.",
          "Why? Spanish word order is flexible, so the a flags the person on the receiving end of the verb and keeps them from being read as the subject. English has no equivalent, so this a is never translated. Watch the contraction: a + el = al (busco al camarero)."
        ],
        "examples": [
          {
            "es": "Veo a mi hermana en el parque los domingos.",
            "en": "I see my sister in the park on Sundays. (a specific person)"
          },
          {
            "es": "Busco a Carlos, pero no lo encuentro.",
            "en": "I'm looking for Carlos, but I can't find him. (a named person)"
          },
          {
            "es": "Busco mi móvil, pero no lo encuentro.",
            "en": "I'm looking for my phone, but I can't find it. (a thing: no a)"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Visito ___ mi abuela todos los domingos.",
            "answer": "a",
            "explanation": "A specific, known person as the direct object takes the personal a: visito a mi abuela."
          },
          {
            "type": "multiple-choice",
            "question": "Which sentence uses the personal a correctly?",
            "options": [
              "Veo a el gato en la calle.",
              "Llamo a mi médico cada mes.",
              "Compro a un libro nuevo.",
              "Necesito a dinero para el viaje."
            ],
            "correctIndex": 1,
            "explanation": "Mi médico is a specific person, so llamo a mi médico. \"Veo a el gato\" fails because a + el must contract to al (the personal a is used with a pet or named animal), while \"un libro\" and \"dinero\" are not people."
          }
        ]
      },
      {
        "heading": "Exceptions to the personal a: tener and non-specific people",
        "body": [
          "The a marks a particular person. When the person is just \"any one\" of a type (busco un compañero de cuarto: whoever fits), there's no particular person yet, so the a is left out. Tener also drops it, because the people you have are treated like possessions: tengo tres hermanos.",
          "Quick test: can you point at the person? Busco al camarero (that one) takes a; necesito un fontanero (any plumber) doesn't. Nadie and alguien always take a as objects, because they stand for people: no veo a nadie."
        ],
        "examples": [
          {
            "es": "Tengo tres hermanos y una hermana.",
            "en": "I have three brothers and one sister."
          },
          {
            "es": "Busco un compañero de cuarto para el próximo semestre.",
            "en": "I'm looking for a roommate for next semester (any roommate)."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence does NOT need the personal a?",
            "options": [
              "Tengo dos primos en México.",
              "Veo a mi profesora en la cafetería.",
              "Conozco a tu hermano.",
              "Llamo a la doctora Pérez."
            ],
            "correctIndex": 0,
            "explanation": "Tener usually drops the personal a, even with people: tengo dos primos. Ver, conocer and llamar with a specific person all need a."
          },
          {
            "type": "multiple-choice",
            "question": "With the verb tener, when is the personal a generally used?",
            "options": [
              "Always, without exception.",
              "Almost never; it is usually left out.",
              "Only with people.",
              "Only with proper names."
            ],
            "correctIndex": 1,
            "explanation": "At this level, the rule is that tener usually doesn't take the personal a, even with people or names: tengo dos hermanos. So it's not \"always\", \"only with people\" or \"only with proper names\"."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Which sentence uses the personal a correctly?",
        "options": [
          "Conozco a tu vecino desde hace años.",
          "Conozco a tu casa desde hace años.",
          "Conozco a un problema grave.",
          "Conozco a la verdad."
        ],
        "correctIndex": 0,
        "explanation": "Tu vecino is a specific person, so he takes the personal a. \"Tu casa\", \"un problema\" and \"la verdad\" are things, so they don't."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "No conozco ___ nadie en esta ciudad todavía.",
        "answer": "a",
        "explanation": "Nadie refers to a person, so it also takes the personal a: a nadie."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I am calling my teacher (f.) now.",
        "answer": "Llamo a mi profesora ahora.",
        "altAnswers": ["Ahora llamo a mi profesora.", "Estoy llamando a mi profesora.", "Estoy llamando a mi profesora ahora."],
        "explanation": "Mi profesora is a specific person, so she takes the personal a: llamo a mi profesora."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Veo",
          "a",
          "mi",
          "hermano",
          "en",
          "la",
          "fiesta"
        ],
        "explanation": "The order is verb + personal a + direct object + the rest.",
        "translation": "I see my brother at the party.",
        "altOrders": [["En", "la", "fiesta", "veo", "a", "mi", "hermano"]]
      },
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "veo a mi hermana",
            "right": "I see my sister"
          },
          {
            "left": "busco a Carlos",
            "right": "I'm looking for Carlos"
          },
          {
            "left": "busco mi móvil",
            "right": "I'm looking for my phone"
          },
          {
            "left": "tengo dos hermanos",
            "right": "I have two brothers"
          },
          {
            "left": "llamo a mi médico",
            "right": "I call my doctor"
          },
          {
            "left": "conozco a tu vecino",
            "right": "I know your neighbor"
          }
        ],
        "explanation": "People take the personal a (veo a mi hermana); things do not (busco mi móvil); and tener usually drops it (tengo dos hermanos)."
      },
      {
        "type": "multiple-choice",
        "question": "Complete: '¿Buscas a alguien?' — 'No, no busco ___.'",
        "options": [
          "nadie",
          "a nadie",
          "alguien",
          "a alguien"
        ],
        "correctIndex": 1,
        "explanation": "Nadie refers to a person, so it takes the personal a: a nadie."
      }
    ]
  },
  {
    "slug": "personal-a-negation-mente-drill-2",
    "level": "A2",
    "number": 57,
    "title": "Personal A, Negation and -mente Adverbs: Extra Practice, Part 2 of 3",
    "summary": "Practise negative words and double negation (no… nada/nadie/nunca/ningún).",
    "duration": "7 min",
    "sections": [
      {
        "heading": "Basic negative and positive words",
        "body": [
          "Remember the rule: Spanish negatives agree. Once a sentence is negative, every \"any\" word turns negative too, so English \"anything\" becomes nada, \"anyone\" nadie, \"ever\" nunca and \"any\" ningún / ninguna.",
          "Learn them in pairs, positive and negative: alguien / nadie (someone / no one), algo / nada (something / nothing), siempre / nunca (always / never), alguno / ninguno (some / none). Positive words go in questions and affirmative sentences; negative words in negative ones. Ninguno agrees like an adjective and shortens to ningún before a masculine noun."
        ],
        "examples": [
          {
            "es": "¿Hay alguien en casa? No, no hay nadie.",
            "en": "Is anyone home? No, there's no one."
          },
          {
            "es": "Siempre desayuno, pero mi hermano nunca desayuna.",
            "en": "I always eat breakfast, but my brother never eats breakfast."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "No tengo ___ que decir en la reunión.",
            "answer": "nada",
            "hint": "the opposite of algo",
            "explanation": "Nada (nothing) is the negative of algo (something)."
          },
          {
            "type": "multiple-choice",
            "question": "What is the opposite of siempre?",
            "options": [
              "nunca",
              "nadie",
              "ninguno",
              "nada"
            ],
            "correctIndex": 0,
            "explanation": "Nunca (never) is the opposite of siempre. Nadie means no one, ninguno none, and nada nothing."
          }
        ]
      },
      {
        "heading": "Double negation: no + verb + negative word",
        "body": [
          "Where the negative word goes decides whether you need no. Before the verb, it does the job alone: nadie viene, nunca como carne. After the verb, no must go before the verb as well: no viene nadie, no como nunca carne.",
          "English bans \"double negatives\", but in Spanish they're required: no hablo con nadie is correct, hablo con nadie is wrong. What Spanish never does is put no after a negative word that's already before the verb: nunca no como is wrong."
        ],
        "examples": [
          {
            "es": "No hablo con nadie los lunes por la mañana.",
            "en": "I don't talk to anyone on Monday mornings."
          },
          {
            "es": "No hay ningún problema con tu solicitud.",
            "en": "There's no problem with your application."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "___ voy nunca a ese restaurante.",
            "answer": "No",
            "explanation": "When nunca comes after the verb, no is needed before it: No voy nunca."
          },
          {
            "type": "multiple-choice",
            "question": "Which sentence has correct double negation?",
            "options": [
              "No como nada antes de dormir.",
              "Como no nada antes de dormir.",
              "No como algo antes de dormir.",
              "Como nada no antes de dormir."
            ],
            "correctIndex": 0,
            "explanation": "When the negative word comes after the verb, Spanish needs no before the verb: No como nada. Algo can't replace nada in a negative sentence."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "Mi hermano ___ llega tarde a clase.",
        "answer": "nunca",
        "hint": "never",
        "explanation": "Before the verb, nunca works alone, with no no: nunca llega = he never arrives."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I don't have any questions today.",
        "answer": "No tengo ninguna pregunta hoy.",
        "altAnswers": ["Hoy no tengo ninguna pregunta.", "No tengo ninguna duda hoy.", "Hoy no tengo ninguna duda."],
        "explanation": "No + verb + ninguno: ninguna agrees with the noun (pregunta is feminine), and Spanish uses the singular where English says \"any questions\"."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "Nadie",
          "viene",
          "a",
          "la",
          "reunión"
        ],
        "explanation": "When the negative word comes before the verb, no is not used.",
        "translation": "Nobody is coming to the meeting."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is incorrect?",
        "options": [
          "No veo a nadie en la calle.",
          "No tengo a ningún problema.",
          "Tengo dos hijos.",
          "Busco un trabajo nuevo."
        ],
        "correctIndex": 1,
        "explanation": "Tener doesn't take the personal a, and problema isn't a person, so \"No tengo a ningún problema\" is wrong. The other three are correct."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the sentence with the correct form.",
        "sentence": "No hay ___ problema con el pedido.",
        "answer": "ningún",
        "hint": "no / not any (before a masculine noun)",
        "explanation": "Ninguno shortens to ningún before a masculine singular noun: ningún problema."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Busco a mi amiga; no la veo por ningún lado.",
        "answer": "I'm looking for my friend; I don't see her anywhere.",
        "explanation": "No... por ningún lado = not anywhere. Buscar takes the personal a before a person: busco a mi amiga."
      }
    ]
  },
  {
    "slug": "personal-a-negation-mente-drill-3",
    "level": "A2",
    "number": 58,
    "title": "Personal A, Negation and -mente Adverbs: Extra Practice, Part 3 of 3",
    "summary": "Practise negative words before the verb (nadie, nunca), forming -mente adverbs, and dropping -mente on the first of two adverbs joined by y.",
    "duration": "9 min",
    "sections": [
      {
        "heading": "Negative words before the verb, without no",
        "body": [
          "Remember the rule: a negative word before the verb makes the sentence negative on its own, so no is not used: nadie llama, nunca llego tarde. After the verb, no has to come first: no llama nadie.",
          "Think of it as one negative slot in front of the verb: it holds either no or the negative word, never both. Nadie no viene and no nadie viene are both wrong."
        ],
        "examples": [
          {
            "es": "Nadie llama a esta hora de la noche.",
            "en": "Nobody calls at this hour of the night."
          },
          {
            "es": "Nunca llego tarde al trabajo.",
            "en": "I never arrive late to work."
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Which sentence is correct?",
            "options": [
              "No nadie viene a la fiesta.",
              "Nadie viene a la fiesta.",
              "No viene nadie no.",
              "Nadie no viene a la fiesta."
            ],
            "correctIndex": 1,
            "explanation": "A negative word before the verb replaces no: Nadie viene. No nadie and Nadie no are wrong, and no viene nadie no has an extra no."
          },
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "___ estudia los sábados en mi familia. (nobody)",
            "answer": "Nadie",
            "explanation": "Nadie at the start of the sentence doesn't need no."
          }
        ]
      },
      {
        "heading": "Forming -mente adverbs",
        "body": [
          "To form a -mente adverb, add -mente to the feminine singular form of the adjective: lento → lenta → lentamente.",
          "Why feminine? -mente comes from the Latin word for \"mind\", which was feminine: lentamente first meant \"with a slow mind\", so the adjective agreed with it. Adjectives with one form (fácil, feliz, triste) just add -mente, and any written accent stays where it was: fácil → fácilmente."
        ],
        "examples": [
          {
            "es": "rápido → rápida → rápidamente",
            "en": "fast → quickly"
          },
          {
            "es": "fácil → fácilmente",
            "en": "easy → easily"
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "Complete the sentence with the correct form.",
            "sentence": "Ella habla muy ___ en las reuniones.",
            "answer": "claramente",
            "hint": "adjective clara + mente",
            "explanation": "Adverbs in -mente are built on the feminine form: clara → claramente."
          },
          {
            "type": "multiple-choice",
            "question": "What is the correct adverb from feliz?",
            "options": [
              "felizmente",
              "felizamente",
              "felisamente",
              "felizomente"
            ],
            "correctIndex": 0,
            "explanation": "Feliz ends in a consonant, so -mente is added directly: felizmente. \"Felizamente\", \"felisamente\" and \"felizomente\" add a vowel or change the z."
          }
        ]
      },
      {
        "heading": "Two -mente adverbs joined by y",
        "body": [
          "When two -mente adverbs are joined by y, usually only the second one keeps the -mente ending (repeating it on both is heavy but not wrong). The first one still stays in the feminine form, because the -mente is shared: clara y sinceramente = claramente y sinceramente."
        ],
        "examples": [
          {
            "es": "Habló clara y sinceramente sobre el problema.",
            "en": "He spoke clearly and sincerely about the problem."
          },
          {
            "es": "Actuó rápida y eficazmente durante la emergencia.",
            "en": "She acted quickly and effectively during the emergency."
          }
        ],
        "checkpoint": [
          {
            "type": "fill-blank",
            "prompt": "How do you say the bold words in Spanish?",
            "sentence": "Me explicó el problema lenta y ___.",
            "en": "She explained the problem to me slowly and [carefully].",
            "answer": "cuidadosamente",
            "hint": "only the second adverb takes -mente",
            "explanation": "When two -mente adverbs are joined by y, only the last keeps -mente: lenta y cuidadosamente."
          },
          {
            "type": "multiple-choice",
            "question": "Which sentence is correct?",
            "options": [
              "Trabaja rápidamente y eficaz.",
              "Trabaja rápida y eficazmente.",
              "Trabaja rápida y eficaz.",
              "Trabaja rápido y eficazmente."
            ],
            "correctIndex": 1,
            "explanation": "With two -mente adverbs joined by y, only the last keeps -mente and the first stays in the feminine form: rápida y eficazmente."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "instructions": "Match each item with its pair.",
        "pairs": [
          {
            "left": "rápido",
            "right": "fast"
          },
          {
            "left": "rápidamente",
            "right": "quickly"
          },
          {
            "left": "fácil",
            "right": "easy"
          },
          {
            "left": "fácilmente",
            "right": "easily"
          },
          {
            "left": "feliz",
            "right": "happy"
          },
          {
            "left": "felizmente",
            "right": "happily"
          }
        ],
        "explanation": "Adjectives describe nouns; -mente adverbs describe how an action is done: rápido → rápidamente, fácil → fácilmente, feliz → felizmente."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence combines the personal a and negation correctly?",
        "options": [
          "No veo nadie en el parque.",
          "No veo a nadie en el parque.",
          "No veo a alguien en el parque.",
          "Veo no a nadie en el parque."
        ],
        "correctIndex": 1,
        "explanation": "Nadie is a person, so as a direct object it takes the personal a, and after the verb it needs no: No veo a nadie. Alguien doesn't work in a negative sentence."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "___ tengo tiempo para descansar entre semana.",
        "en": "I [never] have time to rest during the week.",
        "answer": "Nunca",
        "explanation": "Nunca before the verb replaces no. (No tengo tiempo nunca would say the same thing.)"
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order to make a sentence.",
        "words": [
          "El",
          "profesor",
          "habló",
          "clara",
          "y",
          "sinceramente"
        ],
        "explanation": "The first adverb drops -mente when it is joined to the second by y.",
        "translation": "The teacher spoke clearly and sincerely."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I always visit my grandmother, but my brother never visits her.",
        "answer": "Siempre visito a mi abuela, pero mi hermano nunca la visita.",
        "explanation": "Nunca goes before the verb with no extra no; la replaces a mi abuela, and visitar takes the personal a before a person."
      },
      {
        "type": "multiple-choice",
        "question": "What is the correct way to say 'sincerely and calmly' in Spanish?",
        "options": [
          "sincera y tranquilamente",
          "sinceramente y tranquila",
          "sincera y tranquila",
          "sincero y tranquilamente"
        ],
        "correctIndex": 0,
        "explanation": "With two -mente adverbs joined by y, only the last keeps -mente, and the first uses the feminine adjective: sincera y tranquilamente. \"Tranquila\" and \"sincero\" are adjectives, not adverbs, and \"sincera y tranquila\" has no -mente at all."
      }
    ]
  },
  {
    "slug": "a2-vocabulary-practice-1",
    "level": "A2",
    "number": 59,
    "title": "Elementary Vocabulary Practice, Part 1 of 5",
    "summary": "Review the 60 words from the Travel & Trips and Time Expressions lists, then use them in practice.",
    "duration": "9 min",
    "sections": [
      {
        "heading": "Travel & Trips: nouns hiding inside verbs",
        "body": [
          "Thirty travel words, but you don't have to learn them as thirty separate items. Many travel nouns are built from a verb you already know, and the pattern repeats.",
          "Pattern 1: verb stem + -ada / -ida gives the event, always feminine. Llegar → la llegada (the arrival), salir → la salida (the departure; also the exit)."
        ],
        "examples": [
          {
            "es": "salir → la salida",
            "en": "to leave → the departure / the exit (-ida noun, feminine)"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Travel & Trips, part 1).",
            "pairs": [
              {
                "left": "viajar",
                "right": "to travel"
              },
              {
                "left": "el viaje",
                "right": "the trip"
              },
              {
                "left": "la maleta",
                "right": "the suitcase"
              },
              {
                "left": "el boleto",
                "right": "the ticket"
              },
              {
                "left": "el aeropuerto",
                "right": "the airport"
              },
              {
                "left": "el vuelo",
                "right": "the flight"
              },
              {
                "left": "llegar",
                "right": "to arrive"
              },
              {
                "left": "salir",
                "right": "to leave / depart"
              },
              {
                "left": "el hotel",
                "right": "the hotel"
              },
              {
                "left": "la reserva",
                "right": "the reservation"
              }
            ],
            "explanation": "Notice the pairs: viajar / el viaje, reservar / la reserva, volar / el vuelo."
          },
          {
            "type": "multiple-choice",
            "question": "Llegar gives la llegada. Using the same pattern, what is \"the entrance\", from entrar?",
            "options": [
              "la entrada",
              "el entro",
              "la entranza",
              "el entrado"
            ],
            "correctIndex": 0,
            "explanation": "-ar verb → stem + -ada, feminine: entrar → la entrada, just like llegar → la llegada. The other forms don't exist."
          }
        ]
      },
      {
        "heading": "Pattern 2: the bare stem, and el mapa",
        "body": [
          "Pattern 2: the bare stem + -a / -e / -o. Reservar → la reserva, viajar → el viaje, recordar → el recuerdo (the memory, and the thing that keeps it: a souvenir). Once you see the verb, you can guess the noun, and the other way round.",
          "Watch out for el mapa: it ends in -a but is masculine, like el día."
        ],
        "examples": [
          {
            "es": "reservar → la reserva",
            "en": "to book → the reservation (bare stem + -a)"
          },
          {
            "es": "Hice las maletas anoche.",
            "en": "I packed last night. (hacer las maletas = to pack: a fixed phrase)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Viajar gives el viaje. Using the bare-stem pattern, what is \"the change\", from cambiar?",
            "options": [
              "el cambio",
              "la cambiada",
              "el cambiado",
              "la cambianza"
            ],
            "correctIndex": 0,
            "explanation": "Pattern 2 takes the bare stem and adds -a, -e or -o: cambiar → el cambio, like recordar → el recuerdo. The -ada ending is pattern 1 (events like la llegada), and the other forms are not Spanish words."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Travel & Trips, part 2).",
            "pairs": [
              {
                "left": "el pasaporte",
                "right": "the passport"
              },
              {
                "left": "la aduana",
                "right": "customs"
              },
              {
                "left": "el equipaje",
                "right": "the luggage"
              },
              {
                "left": "la excursión",
                "right": "the excursion / tour"
              },
              {
                "left": "el mapa",
                "right": "the map"
              },
              {
                "left": "la guía",
                "right": "the guidebook / guide"
              },
              {
                "left": "alquilar",
                "right": "to rent"
              },
              {
                "left": "el coche",
                "right": "the car"
              },
              {
                "left": "la playa",
                "right": "the beach"
              },
              {
                "left": "las montañas",
                "right": "the mountains"
              }
            ],
            "explanation": "El mapa is masculine despite the -a; la guía can be the book or the person (el guía for a man)."
          }
        ]
      },
      {
        "heading": "Time Expressions & Frequency: one moment or a pattern?",
        "body": [
          "Thirty time words. Sort them by what they do to the verb, and you'll use them correctly in your past-tense stories.",
          "Words that point to one finished moment push the verb into the preterite: ayer, anoche, anteayer, la semana pasada, el año pasado, una vez, de repente. Words that describe repetition or a continuing state (siempre, a veces, cada, todavía, ya no) go with the present for now, or the imperfect for the past. Sequence words (primero, luego, después, entonces, finalmente) line up events, so in a story they usually come with the preterite."
        ],
        "examples": [
          {
            "es": "De repente se fue la luz.",
            "en": "Suddenly the power went out. (de repente = one sudden event → preterite)"
          },
          {
            "es": "A veces viajo por trabajo.",
            "en": "Sometimes I travel for work. (a veces = a pattern → present)"
          }
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Time Expressions & Frequency, part 1).",
            "pairs": [
              {
                "left": "ayer",
                "right": "yesterday"
              },
              {
                "left": "anoche",
                "right": "last night"
              },
              {
                "left": "anteayer",
                "right": "the day before yesterday"
              },
              {
                "left": "la semana pasada",
                "right": "last week"
              },
              {
                "left": "el mes pasado",
                "right": "last month"
              },
              {
                "left": "el año pasado",
                "right": "last year"
              },
              {
                "left": "de repente",
                "right": "suddenly"
              },
              {
                "left": "de pronto",
                "right": "suddenly / all at once"
              },
              {
                "left": "entonces",
                "right": "then"
              },
              {
                "left": "luego",
                "right": "then / later"
              }
            ],
            "explanation": "Every word in this group points to one finished moment or the next step in a story."
          },
          {
            "type": "multiple-choice",
            "question": "Antes de ayer is a longer way to say which word?",
            "options": [
              "anteayer",
              "anoche",
              "luego",
              "recientemente"
            ],
            "correctIndex": 0,
            "explanation": "Anteayer is literally ante (before) + ayer: the day before yesterday. Anoche is last night."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "instructions": "Match each word to its meaning (Time Expressions & Frequency, part 3).",
        "pairs": [
          {
            "left": "ya",
            "right": "already"
          },
          {
            "left": "ya no",
            "right": "no longer"
          },
          {
            "left": "una vez",
            "right": "once"
          },
          {
            "left": "a veces",
            "right": "sometimes"
          },
          {
            "left": "siempre",
            "right": "always"
          },
          {
            "left": "la vez",
            "right": "the time / occurrence"
          },
          {
            "left": "pasado",
            "right": "past"
          },
          {
            "left": "próximo",
            "right": "next"
          },
          {
            "left": "cada",
            "right": "each"
          },
          {
            "left": "últimamente",
            "right": "lately"
          }
        ],
        "explanation": "Una vez (once) is a single occasion; a veces (sometimes) and siempre are patterns."
      },
      {
        "type": "matching",
        "instructions": "Match each word to its meaning (Time Expressions & Frequency, part 2).",
        "pairs": [
          {
            "left": "después",
            "right": "afterward"
          },
          {
            "left": "primero",
            "right": "first"
          },
          {
            "left": "finalmente",
            "right": "finally"
          },
          {
            "left": "mientras tanto",
            "right": "meanwhile"
          },
          {
            "left": "durante",
            "right": "during"
          },
          {
            "left": "temprano",
            "right": "early"
          },
          {
            "left": "a tiempo",
            "right": "on time"
          },
          {
            "left": "la próxima vez",
            "right": "next time"
          },
          {
            "left": "recientemente",
            "right": "recently"
          },
          {
            "left": "todavía",
            "right": "still"
          }
        ],
        "explanation": "A tiempo means on time; temprano means early (before the time)."
      },
      {
        "type": "matching",
        "instructions": "Match each word to its meaning (Travel & Trips, part 3).",
        "pairs": [
          {
            "left": "el crucero",
            "right": "the cruise"
          },
          {
            "left": "la aventura",
            "right": "the adventure"
          },
          {
            "left": "explorar",
            "right": "to explore"
          },
          {
            "left": "el/la turista",
            "right": "the tourist"
          },
          {
            "left": "el recuerdo",
            "right": "the souvenir / memory"
          },
          {
            "left": "la salida",
            "right": "the departure"
          },
          {
            "left": "el destino",
            "right": "the destination"
          },
          {
            "left": "hacer las maletas",
            "right": "to pack"
          },
          {
            "left": "el itinerario",
            "right": "the itinerary"
          },
          {
            "left": "quedarse",
            "right": "to stay"
          }
        ],
        "explanation": "La salida comes from salir, el recuerdo from recordar: the verb-to-noun pattern again."
      },
      {
        "type": "multi-select",
        "question": "Which of these words are related to travel? (Choose all that apply)",
        "options": [
          "la maleta",
          "la farmacia",
          "el vuelo",
          "la aduana"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "La maleta, el vuelo and la aduana belong to a trip; la farmacia is a shop for medicine."
      },
      {
        "type": "multiple-choice",
        "question": "Partir means to depart. Using the -ida pattern, what is \"the departure\" in formal signs?",
        "options": [
          "la partida",
          "el parto",
          "la partencia",
          "el partido"
        ],
        "correctIndex": 0,
        "explanation": "-ir verb → stem + -ida, feminine: partir → la partida, like salir → la salida. (El partido is a match or a political party.)"
      },
      {
        "type": "multiple-choice",
        "question": "Volar means to fly. Which noun comes from it?",
        "options": [
          "el vuelo",
          "la volada",
          "el volo",
          "la vuela"
        ],
        "correctIndex": 0,
        "explanation": "Volar has the stem change o → ue (vuelo, vuelas…), and the noun keeps it: el vuelo. The other forms are not used for a flight."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "La ___ del tren es a las nueve.",
        "answer": "salida",
        "en": "The train's [departure] is at nine.",
        "explanation": "From salir: la salida. La llegada would be the arrival, the opposite end of the trip."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "El viernes mi hermano y yo ___ las maletas juntos.",
        "answer": "hicimos",
        "en": "On Friday my brother and I [packed] our suitcases together.",
        "altAnswers": [
          "empacamos"
        ],
        "explanation": "To pack is hacer las maletas; el viernes is one finished day → preterite hicimos. Empacamos (Latin America) also works."
      },
      {
        "type": "fill-blank",
        "prompt": "How do you say the bold words in Spanish?",
        "sentence": "Mira el panel de ___: el avión de mi madre llega a las seis.",
        "answer": "llegadas",
        "en": "Look at the [arrivals] board: my mother's plane arrives at six.",
        "explanation": "From llegar: la llegada, plural las llegadas for the board at the airport."
      },
      {
        "type": "multiple-choice",
        "question": "«___ el avión empezó a moverse mucho.» (one sudden event)",
        "options": [
          "De repente",
          "A veces",
          "Siempre",
          "Cada día"
        ],
        "correctIndex": 0,
        "explanation": "Empezó is a single sudden event, so it fits de repente. A veces, siempre and cada día describe patterns and would need the present or the imperfect."
      },
      {
        "type": "multiple-choice",
        "question": "«Primero fuimos al museo y ___ comimos en la plaza.»",
        "options": [
          "luego",
          "todavía",
          "ya no",
          "a veces"
        ],
        "correctIndex": 0,
        "explanation": "Luego is a sequence word: it lines up the next event (comimos). Todavía, ya no and a veces don't order events."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to last year (el año pasado).",
        "source": "Viajo a Perú.",
        "answer": "El año pasado viajé a Perú.",
        "altAnswers": [
          "Viajé a Perú el año pasado."
        ],
        "explanation": "El año pasado points to one finished time → preterite: viajo → viajé."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change \"still\" to \"no longer\".",
        "source": "Todavía me quedo en hoteles caros.",
        "answer": "Ya no me quedo en hoteles caros.",
        "explanation": "Ya no = no longer, the opposite of todavía (still). The verb stays in the present."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Change it to \"once we arrived late\".",
        "source": "Siempre llegamos a tiempo.",
        "answer": "Una vez llegamos tarde.",
        "explanation": "Una vez is one occasion → preterite. Llegamos looks the same in present and preterite; the time word decides the meaning."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "El vuelo salió en tiempo.",
        "answer": "El vuelo salió a tiempo.",
        "explanation": "On time is a tiempo in Spanish, never en tiempo."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "La mapa está en mi maleta.",
        "answer": "El mapa está en mi maleta.",
        "explanation": "Mapa is masculine despite the -a: el mapa."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Correct the sentence.",
        "source": "Ayer hacía las maletas y salí para el aeropuerto.",
        "answer": "Ayer hice las maletas y salí para el aeropuerto.",
        "altAnswers": [
          "Ayer hice las maletas y salí hacia el aeropuerto.",
          "Ayer hice las maletas y fui al aeropuerto."
        ],
        "explanation": "Ayer + a sequence of finished actions → preterite: hice, then salí."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "I lost my passport at the airport.",
        "answer": "Perdí mi pasaporte en el aeropuerto.",
        "altAnswers": [
          "Perdí el pasaporte en el aeropuerto."
        ],
        "explanation": "El pasaporte and el aeropuerto are both masculine; one event, so preterite perdí."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "We rented a car to explore the mountains.",
        "answer": "Alquilamos un coche para explorar las montañas.",
        "altAnswers": [
          "Alquilamos un carro para explorar las montañas.",
          "Alquilamos un auto para explorar las montañas."
        ],
        "explanation": "Alquilar = to rent; para + infinitive gives the purpose."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "Compré un recuerdo para mi abuela.",
        "answer": "I bought a souvenir for my grandmother.",
        "altAnswers": [
          "I bought my grandmother a souvenir.",
          "I bought a souvenir for my grandma."
        ],
        "explanation": "Un recuerdo here is a souvenir (from recordar, to remember: it can also mean a memory)."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Lately I travel a lot for work.",
        "answer": "Últimamente viajo mucho por trabajo.",
        "altAnswers": [
          "Últimamente viajo mucho por el trabajo."
        ],
        "explanation": "Últimamente = lately, a pattern word, so the present viajo."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "The day before yesterday we went through customs.",
        "answer": "Anteayer pasamos por la aduana.",
        "altAnswers": [
          "Anteayer pasamos la aduana."
        ],
        "explanation": "Anteayer = the day before yesterday (one moment → preterite); la aduana = customs."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "Meanwhile, my sister was making the hotel reservation.",
        "answer": "Mientras tanto, mi hermana hacía la reserva del hotel.",
        "altAnswers": [
          "Mientras tanto, mi hermana estaba haciendo la reserva del hotel."
        ],
        "explanation": "Mientras tanto = meanwhile; an action in progress in the background → imperfect hacía."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate to English.",
        "source": "El crucero fue una gran aventura.",
        "answer": "The cruise was a great adventure.",
        "altAnswers": [
          "The cruise was a big adventure."
        ],
        "explanation": "El crucero = the cruise; la aventura = the adventure."
      },
      {
        "type": "multiple-choice",
        "question": "Which word means \"the destination\"?",
        "options": [
          "el destino",
          "la salida",
          "el itinerario",
          "el recuerdo"
        ],
        "correctIndex": 0,
        "explanation": "El destino is where you are going; el itinerario is the plan of the route, and la salida is where you start."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Primero",
          "fuimos",
          "a",
          "la",
          "playa",
          "y",
          "luego",
          "a",
          "las",
          "montañas"
        ],
        "translation": "First we went to the beach and then to the mountains",
        "explanation": "Primero ... luego orders the events; both trips are completed, so fuimos."
      },
      {
        "type": "speak",
        "prompt": "Tell a friend in Spanish: Last week I went to the airport early, but the flight didn't leave on time.",
        "text": "La semana pasada fui al aeropuerto temprano, pero el vuelo no salió a tiempo.",
        "explanation": "La semana pasada → preterite (fui, salió). Temprano = early; a tiempo = on time."
      }
    ]
  },
  {
    "slug": "a2-vocabulary-practice-2",
    "level": "A2",
    "number": 60,
    "title": "Elementary Vocabulary Practice, Part 2 of 5",
    "summary": "Review the 60 words from the Childhood & Memories and Weather & Seasons vocabulary lists.",
    "duration": "10 min",
    "sections": [
      {
        "heading": "The patterns behind the words",
        "body": [
          "Weather words come in three shapes, and each shape takes its own verb. Hace + a noun (hace sol, hace frío, hace viento: literally \"it makes cold\"). Está + an adjective (está nublado, está despejado, está húmedo). And some weather is a verb on its own: llueve, nieva, never \"hace lluvia\".",
          "Many words also come in families, so one word gives you the next: llover → la lluvia, nevar → la nieve, recordar → el recuerdo, jugar → el juguete, la nube → nublado."
        ],
        "examples": [
          {
            "es": "En verano hace calor, pero hoy está nublado.",
            "en": "In summer it's hot, but today it's cloudy. (hace + noun; está + adjective)"
          },
          {
            "es": "Llueve mucho en otoño y la lluvia me pone triste.",
            "en": "It rains a lot in autumn and the rain makes me sad. (verb llover → noun la lluvia)"
          },
          {
            "es": "De niño guardaba mis juguetes y ahora son un buen recuerdo.",
            "en": "As a child I kept my toys and now they're a nice memory. (jugar → juguete; recordar → recuerdo)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Fresco means cool (a noun here, like frío). \"It's cool this morning.\"",
            "options": [
              "Hace fresco esta mañana.",
              "Está fresco esta mañana.",
              "Fresca esta mañana.",
              "Hay fresca esta mañana."
            ],
            "correctIndex": 0,
            "explanation": "Fresco, like frío and calor, is used as a noun for the weather, so it takes hace: hace fresco. Está goes with weather adjectives like nublado, and the other two aren't weather expressions."
          },
          {
            "type": "multiple-choice",
            "question": "Soleado means sunny (an adjective, like nublado). Which sentence is right?",
            "options": [
              "El día está soleado.",
              "El día hace soleado.",
              "El día soleado hace.",
              "Hace soleado el día."
            ],
            "correctIndex": 0,
            "explanation": "An adjective describes the day's state, so estar: está soleado. Hace only goes with nouns (hace sol)."
          }
        ]
      },
      {
        "heading": "Childhood & Memories",
        "body": [
          "All 30 words from Unit 3's vocabulary section, grouped for review."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Childhood & Memories, part 1).",
            "pairs": [
              {
                "left": "de niño / de niña",
                "right": "as a child"
              },
              {
                "left": "la infancia",
                "right": "childhood"
              },
              {
                "left": "recordar",
                "right": "to remember"
              },
              {
                "left": "el recuerdo",
                "right": "the memory"
              },
              {
                "left": "soñar",
                "right": "to dream"
              },
              {
                "left": "jugar",
                "right": "to play"
              },
              {
                "left": "la muñeca",
                "right": "the doll"
              },
              {
                "left": "el juguete",
                "right": "the toy"
              },
              {
                "left": "el patio",
                "right": "the yard / playground"
              },
              {
                "left": "el barrio",
                "right": "the neighborhood"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Childhood & Memories, part 2).",
            "pairs": [
              {
                "left": "la escuela primaria",
                "right": "elementary school"
              },
              {
                "left": "el maestro / la maestra",
                "right": "the teacher"
              },
              {
                "left": "el recreo",
                "right": "recess"
              },
              {
                "left": "crecer",
                "right": "to grow up"
              },
              {
                "left": "cambiar",
                "right": "to change"
              },
              {
                "left": "mudarse",
                "right": "to move (house)"
              },
              {
                "left": "extrañar",
                "right": "to miss (someone/something)"
              },
              {
                "left": "la costumbre",
                "right": "the habit / custom"
              },
              {
                "left": "soler",
                "right": "to usually do"
              },
              {
                "left": "aburrirse",
                "right": "to get bored"
              }
            ],
            "explanation": "The next ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Childhood & Memories, part 3).",
            "pairs": [
              {
                "left": "divertirse",
                "right": "to have fun"
              },
              {
                "left": "imaginar",
                "right": "to imagine"
              },
              {
                "left": "contar cuentos",
                "right": "to tell stories"
              },
              {
                "left": "la abuela",
                "right": "the grandmother"
              },
              {
                "left": "celebrar",
                "right": "to celebrate"
              },
              {
                "left": "el vecino / la vecina",
                "right": "the neighbor"
              },
              {
                "left": "el columpio",
                "right": "the swing"
              },
              {
                "left": "la bicicleta",
                "right": "the bicycle"
              },
              {
                "left": "el helado",
                "right": "the ice cream"
              },
              {
                "left": "travieso",
                "right": "mischievous"
              }
            ],
            "explanation": "The final ten words from this theme."
          }
        ]
      },
      {
        "heading": "Weather & Seasons",
        "body": [
          "All 30 words from Unit 4's vocabulary section, grouped for review."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Weather & Seasons, part 1).",
            "pairs": [
              {
                "left": "el clima",
                "right": "the climate"
              },
              {
                "left": "hacer sol",
                "right": "to be sunny"
              },
              {
                "left": "hacer calor",
                "right": "to be hot"
              },
              {
                "left": "hacer frío",
                "right": "to be cold"
              },
              {
                "left": "hacer viento",
                "right": "to be windy"
              },
              {
                "left": "llover",
                "right": "to rain"
              },
              {
                "left": "la lluvia",
                "right": "the rain"
              },
              {
                "left": "nevar",
                "right": "to snow"
              },
              {
                "left": "la nieve",
                "right": "the snow"
              },
              {
                "left": "la tormenta",
                "right": "the storm"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Weather & Seasons, part 2).",
            "pairs": [
              {
                "left": "el trueno",
                "right": "the thunder"
              },
              {
                "left": "el relámpago",
                "right": "the lightning"
              },
              {
                "left": "la nube",
                "right": "the cloud"
              },
              {
                "left": "nublado",
                "right": "cloudy"
              },
              {
                "left": "despejado",
                "right": "clear (sky)"
              },
              {
                "left": "húmedo",
                "right": "humid"
              },
              {
                "left": "seco",
                "right": "dry"
              },
              {
                "left": "la primavera",
                "right": "spring"
              },
              {
                "left": "el verano",
                "right": "summer"
              },
              {
                "left": "el otoño",
                "right": "autumn"
              }
            ],
            "explanation": "The next ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Weather & Seasons, part 3).",
            "pairs": [
              {
                "left": "el invierno",
                "right": "winter"
              },
              {
                "left": "el pronóstico",
                "right": "the forecast"
              },
              {
                "left": "los grados",
                "right": "the degrees"
              },
              {
                "left": "la temperatura",
                "right": "the temperature"
              },
              {
                "left": "el paraguas",
                "right": "the umbrella"
              },
              {
                "left": "el arcoíris",
                "right": "the rainbow"
              },
              {
                "left": "la sombra",
                "right": "the shade"
              },
              {
                "left": "el hielo",
                "right": "the ice"
              },
              {
                "left": "la ola de calor",
                "right": "the heat wave"
              },
              {
                "left": "empapado",
                "right": "soaked"
              }
            ],
            "explanation": "The final ten words from this theme."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "instructions": "Match each childhood word to its meaning.",
        "pairs": [
          {
            "left": "el columpio",
            "right": "the swing"
          },
          {
            "left": "travieso",
            "right": "mischievous"
          },
          {
            "left": "el recreo",
            "right": "recess"
          },
          {
            "left": "mudarse",
            "right": "to move (house)"
          },
          {
            "left": "crecer",
            "right": "to grow up"
          }
        ],
        "explanation": "These words describe growing up."
      },
      {
        "type": "multiple-choice",
        "question": "Which word means \"the umbrella\"?",
        "options": [
          "la sombra",
          "el paraguas",
          "el hielo",
          "la nube"
        ],
        "correctIndex": 1,
        "explanation": "El paraguas means the umbrella; la sombra is the shade, el hielo the ice, la nube the cloud."
      }
    ]
  },
  {
    "slug": "a2-vocabulary-practice-3",
    "level": "A2",
    "number": 61,
    "title": "Elementary Vocabulary Practice, Part 3 of 5",
    "summary": "Review the 60 words from the Shopping & Objects and Communication & Technology vocabulary lists.",
    "duration": "10 min",
    "sections": [
      {
        "heading": "The idea: words built from verbs you know",
        "body": [
          "Many shopping and tech words are built from a verb, so you can work out words you've never seen. The ending -dor / -dora names the thing or place that does the action: probar (to try on) → el probador (the fitting room), cargar (to charge) → el cargador (the charger).",
          "Two more patterns: -ción is English -tion (aplicación, conexión, instalación, and these nouns are always feminine), and des- reverses a verb like English un- or dis- (cargar → descargar, to download; conectar → desconectar)."
        ],
        "examples": [
          {
            "es": "¿Dónde está el probador?",
            "en": "Where is the fitting room? (probar + -dor: the place where you try clothes on)"
          },
          {
            "es": "Olvidé el cargador en casa.",
            "en": "I forgot the charger at home. (cargar + -dor: the thing that charges)"
          },
          {
            "es": "La conexión es muy lenta.",
            "en": "The connection is very slow. (-ción = -tion, feminine)"
          },
          {
            "es": "Desconecta el ordenador, por favor.",
            "en": "Unplug the computer, please. (des- reverses conectar; el ordenador is 'computer' in Spain)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Lavar means 'to wash'. So what is una lavadora?",
            "options": [
              "a washing machine",
              "a laundry bag",
              "a bar of soap",
              "a wash day"
            ],
            "correctIndex": 0,
            "explanation": "Lavar + -dora names the thing that does the washing: a washing machine. The -dor / -dora ending makes a tool, machine or place out of a verb."
          },
          {
            "type": "multiple-choice",
            "question": "Which word means 'to unlock' (bloquear = to lock)?",
            "options": [
              "desbloquear",
              "rebloquear",
              "bloqueador",
              "bloqueación"
            ],
            "correctIndex": 0,
            "explanation": "Des- reverses the verb: bloquear (lock) → desbloquear (unlock), just like cargar → descargar. -dor would name a tool and re- means 'again'; bloqueación isn't a word (the noun is el bloqueo)."
          }
        ]
      },
      {
        "heading": "Shopping & Objects",
        "body": [
          "All 30 words from Unit 7's vocabulary section, grouped for review."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Shopping & Objects, part 1).",
            "pairs": [
              {
                "left": "la tienda",
                "right": "the store"
              },
              {
                "left": "el centro comercial",
                "right": "the mall"
              },
              {
                "left": "el precio",
                "right": "the price"
              },
              {
                "left": "la oferta",
                "right": "the deal / offer"
              },
              {
                "left": "la rebaja",
                "right": "the price reduction"
              },
              {
                "left": "caro",
                "right": "expensive"
              },
              {
                "left": "barato",
                "right": "cheap"
              },
              {
                "left": "probarse",
                "right": "to try on"
              },
              {
                "left": "la talla",
                "right": "the size"
              },
              {
                "left": "el color",
                "right": "the color"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Shopping & Objects, part 2).",
            "pairs": [
              {
                "left": "el efectivo",
                "right": "cash"
              },
              {
                "left": "la tarjeta de crédito",
                "right": "the credit card"
              },
              {
                "left": "pagar",
                "right": "to pay"
              },
              {
                "left": "el recibo",
                "right": "the receipt"
              },
              {
                "left": "devolver",
                "right": "to return (an item)"
              },
              {
                "left": "cambiar",
                "right": "to exchange"
              },
              {
                "left": "el mostrador",
                "right": "the counter"
              },
              {
                "left": "el probador",
                "right": "the fitting room"
              },
              {
                "left": "elegir",
                "right": "to choose"
              },
              {
                "left": "comprar",
                "right": "to buy"
              }
            ],
            "explanation": "The next ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Shopping & Objects, part 3).",
            "pairs": [
              {
                "left": "regatear",
                "right": "to haggle"
              },
              {
                "left": "el vendedor / la vendedora",
                "right": "the salesperson"
              },
              {
                "left": "el cliente",
                "right": "the customer"
              },
              {
                "left": "hacer fila",
                "right": "to wait in line"
              },
              {
                "left": "la caja",
                "right": "the checkout"
              },
              {
                "left": "gastar",
                "right": "to spend (money)"
              },
              {
                "left": "ahorrar",
                "right": "to save (money)"
              },
              {
                "left": "el descuento",
                "right": "the discount"
              },
              {
                "left": "la marca",
                "right": "the brand"
              },
              {
                "left": "de segunda mano",
                "right": "secondhand"
              }
            ],
            "explanation": "The final ten words from this theme."
          }
        ]
      },
      {
        "heading": "Communication & Technology",
        "body": [
          "All 30 words from Unit 8's vocabulary section, grouped for review."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Communication & Technology, part 1).",
            "pairs": [
              {
                "left": "el celular",
                "right": "the cell phone"
              },
              {
                "left": "la pantalla",
                "right": "the screen"
              },
              {
                "left": "la aplicación",
                "right": "the app"
              },
              {
                "left": "mandar un mensaje",
                "right": "to send a message"
              },
              {
                "left": "llamar",
                "right": "to call"
              },
              {
                "left": "la llamada",
                "right": "the call"
              },
              {
                "left": "el correo electrónico",
                "right": "the email"
              },
              {
                "left": "escribir",
                "right": "to write"
              },
              {
                "left": "enviar",
                "right": "to send"
              },
              {
                "left": "bloquear",
                "right": "to block (a contact)"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Communication & Technology, part 2).",
            "pairs": [
              {
                "left": "silenciar",
                "right": "to mute (a phone)"
              },
              {
                "left": "la contraseña",
                "right": "the password"
              },
              {
                "left": "descargar",
                "right": "to download"
              },
              {
                "left": "actualizar",
                "right": "to update (an app)"
              },
              {
                "left": "la red social",
                "right": "the social network"
              },
              {
                "left": "publicar",
                "right": "to post"
              },
              {
                "left": "reenviar",
                "right": "to forward"
              },
              {
                "left": "grabar",
                "right": "to record"
              },
              {
                "left": "la batería",
                "right": "the battery"
              },
              {
                "left": "cargar",
                "right": "to charge"
              }
            ],
            "explanation": "The next ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Communication & Technology, part 3).",
            "pairs": [
              {
                "left": "conectar",
                "right": "to connect"
              },
              {
                "left": "el wifi",
                "right": "the wifi"
              },
              {
                "left": "la señal",
                "right": "the signal"
              },
              {
                "left": "navegar",
                "right": "to browse"
              },
              {
                "left": "la computadora",
                "right": "the computer"
              },
              {
                "left": "el mensaje de voz",
                "right": "the voice message"
              },
              {
                "left": "la videollamada",
                "right": "the video call"
              },
              {
                "left": "el altavoz",
                "right": "the speaker"
              },
              {
                "left": "el correo no deseado",
                "right": "spam email"
              },
              {
                "left": "instalar",
                "right": "to install"
              }
            ],
            "explanation": "The final ten words from this theme."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "multi-select",
        "question": "Which words are related to shopping? (Choose all that apply)",
        "options": [
          "el recibo",
          "el vuelo",
          "el probador",
          "la rebaja"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "El recibo (the receipt), el probador (the fitting room) and la rebaja (the sale) are shopping words. \"El vuelo\" (the flight) belongs to the travel theme."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "cash",
        "answer": "el efectivo",
        "altAnswers": [
          "efectivo"
        ],
        "explanation": "El efectivo = cash: pagar en efectivo = to pay in cash."
      }
    ]
  },
  {
    "slug": "a2-vocabulary-practice-4",
    "level": "A2",
    "number": 62,
    "title": "Elementary Vocabulary Practice, Part 4 of 5",
    "summary": "Review the 60 words from the Body & Daily Routine and Clothing & Sizes vocabulary lists, plus a few words from earlier themes.",
    "duration": "10 min",
    "sections": [
      {
        "heading": "The idea: actions you do to yourself",
        "body": [
          "Most daily-routine verbs are reflexive because you do the action to yourself: lavarse (to wash yourself), peinarse (to comb your hair), vestirse (to get dressed). Do the same action to something else and the pronoun goes: me lavo (I wash myself) vs lavo el coche (I wash the car).",
          "Two more patterns: with body parts and clothes on your own body, Spanish uses el / la, not mi, because the reflexive already says whose they are (me lavo las manos, me pongo el abrigo). And doler works like gustar: the body part is the subject, so me duele la cabeza, me duelen los pies."
        ],
        "examples": [
          {
            "es": "Me lavo los dientes después de comer.",
            "en": "I brush my teeth after eating. (los dientes, not mis dientes)"
          },
          {
            "es": "Lavo los platos y luego me lavo las manos.",
            "en": "I wash the dishes and then I wash my hands. (no pronoun for the dishes, me for yourself)"
          },
          {
            "es": "Me pongo la bufanda porque hace frío.",
            "en": "I put on my scarf because it's cold. (ponerse + la)"
          },
          {
            "es": "Me duele la espalda.",
            "en": "My back hurts. (la espalda is the subject, like gustar)"
          }
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "\"She combs her hair every morning.\"",
            "options": [
              "Se peina todas las mañanas.",
              "Peina su pelo todas las mañanas.",
              "Se peina su pelo todas las mañanas.",
              "Peina todas las mañanas."
            ],
            "correctIndex": 0,
            "explanation": "Peinarse is reflexive (she combs herself), so se peina. 'Su pelo' isn't needed: the reflexive already says whose hair it is. Peina alone would mean she combs someone else."
          },
          {
            "type": "multiple-choice",
            "question": "\"My ears hurt.\"",
            "options": [
              "Me duelen los oídos.",
              "Me duele los oídos.",
              "Mis oídos me duele.",
              "Duelo los oídos."
            ],
            "correctIndex": 0,
            "explanation": "Doler works like gustar: the body part is the subject, and los oídos is plural, so duelen. Duelo would mean 'I hurt'."
          }
        ]
      },
      {
        "heading": "Body & Daily Routine",
        "body": [
          "All 30 words from Unit 9's vocabulary section, grouped for review."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Body & Daily Routine, part 1).",
            "pairs": [
              {
                "left": "la cara",
                "right": "the face"
              },
              {
                "left": "el pelo",
                "right": "the hair"
              },
              {
                "left": "los dientes",
                "right": "the teeth"
              },
              {
                "left": "la mano",
                "right": "the hand"
              },
              {
                "left": "el cuerpo",
                "right": "the body"
              },
              {
                "left": "despertarse",
                "right": "to wake up"
              },
              {
                "left": "levantarse",
                "right": "to get up"
              },
              {
                "left": "ducharse",
                "right": "to shower"
              },
              {
                "left": "bañarse",
                "right": "to bathe"
              },
              {
                "left": "cepillarse",
                "right": "to brush"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Body & Daily Routine, part 2).",
            "pairs": [
              {
                "left": "peinarse",
                "right": "to comb/style one's hair"
              },
              {
                "left": "vestirse",
                "right": "to get dressed"
              },
              {
                "left": "maquillarse",
                "right": "to put on makeup"
              },
              {
                "left": "afeitarse",
                "right": "to shave"
              },
              {
                "left": "desayunar",
                "right": "to have breakfast"
              },
              {
                "left": "arreglarse",
                "right": "to get ready"
              },
              {
                "left": "acostarse",
                "right": "to go to bed"
              },
              {
                "left": "dormirse",
                "right": "to fall asleep"
              },
              {
                "left": "la rutina",
                "right": "the routine"
              },
              {
                "left": "la toalla",
                "right": "the towel"
              }
            ],
            "explanation": "The next ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Body & Daily Routine, part 3).",
            "pairs": [
              {
                "left": "el jabón",
                "right": "the soap"
              },
              {
                "left": "el champú",
                "right": "the shampoo"
              },
              {
                "left": "el cepillo de dientes",
                "right": "the toothbrush"
              },
              {
                "left": "secarse",
                "right": "to dry off"
              },
              {
                "left": "relajarse",
                "right": "to relax"
              },
              {
                "left": "el brazo",
                "right": "the arm"
              },
              {
                "left": "la pierna",
                "right": "the leg"
              },
              {
                "left": "el pie",
                "right": "the foot"
              },
              {
                "left": "el ojo",
                "right": "the eye"
              },
              {
                "left": "la oreja",
                "right": "the ear"
              }
            ],
            "explanation": "The final ten words from this theme."
          }
        ]
      },
      {
        "heading": "Clothing & Sizes",
        "body": [
          "All 30 words from Unit 10's vocabulary section, grouped for review."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Clothing & Sizes, part 1).",
            "pairs": [
              {
                "left": "la ropa",
                "right": "the clothing"
              },
              {
                "left": "la camisa",
                "right": "the shirt"
              },
              {
                "left": "el pantalón",
                "right": "the pants"
              },
              {
                "left": "el vestido",
                "right": "the dress"
              },
              {
                "left": "la falda",
                "right": "the skirt"
              },
              {
                "left": "el suéter",
                "right": "the sweater"
              },
              {
                "left": "la chaqueta",
                "right": "the jacket"
              },
              {
                "left": "los zapatos",
                "right": "the shoes"
              },
              {
                "left": "las botas",
                "right": "the boots"
              },
              {
                "left": "pequeño",
                "right": "small"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Clothing & Sizes, part 2).",
            "pairs": [
              {
                "left": "mediano",
                "right": "medium"
              },
              {
                "left": "grande",
                "right": "large"
              },
              {
                "left": "quedar bien / mal",
                "right": "to fit well / poorly"
              },
              {
                "left": "ancho",
                "right": "wide / loose"
              },
              {
                "left": "estrecho",
                "right": "narrow / tight"
              },
              {
                "left": "largo",
                "right": "long"
              },
              {
                "left": "corto",
                "right": "short"
              },
              {
                "left": "de moda",
                "right": "in style"
              },
              {
                "left": "cómodo",
                "right": "comfortable"
              },
              {
                "left": "el algodón",
                "right": "cotton"
              }
            ],
            "explanation": "The next ten words from this theme."
          },
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Clothing & Sizes, part 3).",
            "pairs": [
              {
                "left": "la tela",
                "right": "the fabric"
              },
              {
                "left": "el estilo",
                "right": "the style"
              },
              {
                "left": "elegante",
                "right": "elegant"
              },
              {
                "left": "combinar",
                "right": "to match / pair"
              },
              {
                "left": "el cinturón",
                "right": "the belt"
              },
              {
                "left": "el abrigo",
                "right": "the coat"
              },
              {
                "left": "la bufanda",
                "right": "the scarf"
              },
              {
                "left": "el sombrero",
                "right": "the hat"
              },
              {
                "left": "los guantes",
                "right": "the gloves"
              },
              {
                "left": "las medias",
                "right": "the socks / stockings"
              }
            ],
            "explanation": "The final ten words from this theme."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "instructions": "Match each weather word to its meaning.",
        "pairs": [
          {
            "left": "nublado",
            "right": "cloudy"
          },
          {
            "left": "despejado",
            "right": "clear"
          },
          {
            "left": "húmedo",
            "right": "humid"
          },
          {
            "left": "la tormenta",
            "right": "the storm"
          },
          {
            "left": "el pronóstico",
            "right": "the forecast"
          }
        ],
        "explanation": "These five words describe conditions and forecasts."
      },
      {
        "type": "multiple-choice",
        "question": "Which word means \"the neighbor\"?",
        "options": [
          "el vecino",
          "el barrio",
          "el patio",
          "la infancia"
        ],
        "correctIndex": 0,
        "explanation": "El vecino means the neighbor. \"El barrio\" is the neighborhood, \"el patio\" the courtyard, and \"la infancia\" childhood."
      },
      {
        "type": "multi-select",
        "question": "Which words are related to technology? (Choose all that apply)",
        "options": [
          "descargar",
          "la pantalla",
          "el jarabe",
          "la contraseña"
        ],
        "correctIndexes": [
          0,
          1,
          3
        ],
        "explanation": "Descargar (to download), la pantalla (the screen) and la contraseña (the password) are tech words. \"El jarabe\" is cough syrup, a health word."
      }
    ]
  },
  {
    "slug": "a2-vocabulary-practice-5",
    "level": "A2",
    "number": 63,
    "title": "Elementary Vocabulary Practice, Part 5 of 5",
    "summary": "Review the 60 words from the Work & Future Plans and Health & The Doctor vocabulary lists.",
    "duration": "10 min",
    "sections": [
      {
        "heading": "Work words: verb to noun with -o or -ción",
        "body": [
          "The pattern: work words come in families, so one word you know opens up three more. A verb usually gives a noun: some drop the -ar ending and add -o (trabajar → el trabajo, contratar → el contrato, aumentar → el aumento), and many add -ción, which is always feminine and matches English -tion (jubilarse → la jubilación, preparar → la preparación); a few are irregular (solicitar → la solicitud)."
        ],
        "checkpoint": [
          {
            "type": "multiple-choice",
            "question": "Organizar means to organise. What is 'the organisation'?",
            "options": [
              "la organización",
              "el organizo",
              "la organizada",
              "el organización"
            ],
            "correctIndex": 0,
            "explanation": "-ar verbs often make a noun in -ción, the Spanish twin of English -tion, and every -ción noun is feminine: la organización."
          },
          {
            "type": "multiple-choice",
            "question": "Pagar means to pay. Which noun means 'the payment'?",
            "options": [
              "el pago",
              "la pagación",
              "el pagamiento",
              "la pagadora"
            ],
            "correctIndex": 0,
            "explanation": "Like trabajar → el trabajo and contratar → el contrato, pagar drops -ar and adds -o: el pago. La pagadora would be a woman who pays."
          }
        ]
      },
      {
        "heading": "Who does the job: -dor / -dora",
        "body": [
          "The person who does the verb takes -dor / -dora: trabajar → el trabajador, la trabajadora.",
          "All 30 words from Unit 11's vocabulary section, grouped for review. As you match them, look for the pairs: entrevista / entrevistar, contratar / contrato, jubilarse / jubilación."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Work & Future Plans, part 1).",
            "pairs": [
              {
                "left": "el trabajo",
                "right": "the work / job"
              },
              {
                "left": "la carrera",
                "right": "the career"
              },
              {
                "left": "el empleo",
                "right": "the job / employment"
              },
              {
                "left": "la entrevista",
                "right": "the interview"
              },
              {
                "left": "el currículum",
                "right": "the résumé"
              },
              {
                "left": "solicitar",
                "right": "to apply for"
              },
              {
                "left": "contratar",
                "right": "to hire"
              },
              {
                "left": "renunciar",
                "right": "to quit / resign"
              },
              {
                "left": "jubilarse",
                "right": "to retire"
              },
              {
                "left": "la meta",
                "right": "the goal"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "multiple-choice",
            "question": "Vender means to sell. What do you call a woman who sells?",
            "options": [
              "la vendedora",
              "la vendición",
              "la venta",
              "el vendedor"
            ],
            "correctIndex": 0,
            "explanation": "The person who does the verb takes -dor / -dora: vender → el vendedor, la vendedora, like trabajar → la trabajadora. La venta is the sale itself (the thing, not the person), el vendedor is the man, and la vendición is not a word."
          }
        ]
      },
      {
        "heading": "Health & The Doctor",
        "body": [
          "The pattern: health words follow the same family logic. An adjective gives a noun in -dad, always feminine (enfermo → la enfermedad, like English -ity). Changing state is a reflexive verb: enfermo → enfermarse (to get sick), cansado → cansarse (to get tired). And mejor / peor turn into verbs that mean \"to become better / worse\": mejorar, empeorar.",
          "All 30 words from Unit 12's vocabulary section, grouped for review."
        ],
        "checkpoint": [
          {
            "type": "matching",
            "instructions": "Match each word to its meaning (Health & The Doctor, part 1).",
            "pairs": [
              {
                "left": "la salud",
                "right": "the health"
              },
              {
                "left": "el doctor / la doctora",
                "right": "the doctor"
              },
              {
                "left": "el consultorio",
                "right": "the doctor's office"
              },
              {
                "left": "la cita",
                "right": "the appointment"
              },
              {
                "left": "el dolor",
                "right": "the pain"
              },
              {
                "left": "doler",
                "right": "to hurt"
              },
              {
                "left": "la fiebre",
                "right": "the fever"
              },
              {
                "left": "la tos",
                "right": "the cough"
              },
              {
                "left": "el resfriado",
                "right": "the cold"
              },
              {
                "left": "la gripe",
                "right": "the flu"
              }
            ],
            "explanation": "The first ten words from this theme."
          },
          {
            "type": "multiple-choice",
            "question": "Feliz means happy. Which noun means 'happiness'?",
            "options": [
              "la felicidad",
              "la felizdad",
              "el feliz",
              "la felicción"
            ],
            "correctIndex": 0,
            "explanation": "Adjectives make nouns in -dad (enfermo → la enfermedad); feliz changes its z to c before the ending: la felicidad. Every -dad noun is feminine."
          }
        ]
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "instructions": "Match each word to its meaning (Work & Future Plans, part 3).",
        "pairs": [
          {
            "left": "el sueño",
            "right": "the dream"
          },
          {
            "left": "lograr",
            "right": "to achieve"
          },
          {
            "left": "conseguir",
            "right": "to get / obtain"
          },
          {
            "left": "el proyecto",
            "right": "the project"
          },
          {
            "left": "la reunión",
            "right": "the meeting"
          },
          {
            "left": "el jefe / la jefa",
            "right": "the boss"
          },
          {
            "left": "el sueldo",
            "right": "the salary"
          },
          {
            "left": "el horario",
            "right": "the schedule"
          },
          {
            "left": "a tiempo completo",
            "right": "full time"
          },
          {
            "left": "a tiempo parcial",
            "right": "part time"
          }
        ],
        "explanation": "The final ten words from this theme."
      },
      {
        "type": "matching",
        "instructions": "Match each word to its meaning (Work & Future Plans, part 2).",
        "pairs": [
          {
            "left": "trabajar desde casa",
            "right": "to work from home"
          },
          {
            "left": "la oficina",
            "right": "the office"
          },
          {
            "left": "el equipo",
            "right": "the team"
          },
          {
            "left": "ascender",
            "right": "to get promoted"
          },
          {
            "left": "planear",
            "right": "to plan"
          },
          {
            "left": "el compañero de trabajo",
            "right": "the coworker"
          },
          {
            "left": "la capacitación",
            "right": "the training"
          },
          {
            "left": "el beneficio",
            "right": "the benefit"
          },
          {
            "left": "el aumento",
            "right": "the raise"
          },
          {
            "left": "la oportunidad",
            "right": "the opportunity"
          }
        ],
        "explanation": "The next ten words from this theme."
      },
      {
        "type": "matching",
        "instructions": "Match each word to its meaning (Health & The Doctor, part 2).",
        "pairs": [
          {
            "left": "la receta",
            "right": "the prescription"
          },
          {
            "left": "la medicina",
            "right": "the medicine"
          },
          {
            "left": "la pastilla",
            "right": "the pill"
          },
          {
            "left": "el jarabe",
            "right": "the syrup"
          },
          {
            "left": "la farmacia",
            "right": "the pharmacy"
          },
          {
            "left": "sentirse",
            "right": "to feel"
          },
          {
            "left": "enfermarse",
            "right": "to get sick"
          },
          {
            "left": "mejorar",
            "right": "to improve / get better"
          },
          {
            "left": "empeorar",
            "right": "to get worse"
          },
          {
            "left": "el síntoma",
            "right": "the symptom"
          }
        ],
        "explanation": "The next ten words from this theme."
      },
      {
        "type": "matching",
        "instructions": "Match each word to its meaning (Health & The Doctor, part 3).",
        "pairs": [
          {
            "left": "la alergia",
            "right": "the allergy"
          },
          {
            "left": "respirar",
            "right": "to breathe"
          },
          {
            "left": "la enfermera / el enfermero",
            "right": "the nurse"
          },
          {
            "left": "la herida",
            "right": "the wound"
          },
          {
            "left": "romperse",
            "right": "to break (a bone)"
          },
          {
            "left": "la vacuna",
            "right": "the vaccine"
          },
          {
            "left": "el termómetro",
            "right": "the thermometer"
          },
          {
            "left": "la venda",
            "right": "the bandage"
          },
          {
            "left": "torcerse",
            "right": "to twist / sprain"
          },
          {
            "left": "la sala de emergencias",
            "right": "the emergency room"
          }
        ],
        "explanation": "The final ten words from this theme."
      },
      {
        "type": "multiple-choice",
        "question": "Enfermo → enfermarse (to get sick). Which verb means 'to get tired', from cansado?",
        "options": [
          "cansarse",
          "cansadarse",
          "encansarse",
          "estar cansar"
        ],
        "correctIndex": 0,
        "explanation": "A change of state is a reflexive verb built on the stem: cans-ado → cans-arse. Me canso = I get tired."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate to Spanish.",
        "source": "the appointment (at the doctor)",
        "answer": "la cita",
        "explanation": "La cita means the appointment (also a date); it's feminine."
      },
      {
        "type": "matching",
        "instructions": "Match each word to its meaning.",
        "pairs": [
          {
            "left": "la entrevista",
            "right": "the interview"
          },
          {
            "left": "el sueldo",
            "right": "the salary"
          },
          {
            "left": "la receta",
            "right": "the prescription"
          },
          {
            "left": "la tos",
            "right": "the cough"
          },
          {
            "left": "jubilarse",
            "right": "to retire"
          }
        ],
        "explanation": "Three words from the Work list (la entrevista, el sueldo, jubilarse) and two from the Health list (la receta, la tos)."
      },
      {
        "type": "multiple-choice",
        "question": "What does \"empeorar\" mean?",
        "options": [
          "to get worse",
          "to improve",
          "to get sick",
          "to breathe"
        ],
        "correctIndex": 0,
        "explanation": "Empeorar means to get worse; mejorar is to improve, enfermarse to get sick and respirar to breathe."
      }
    ]
  },
  {
    "slug": "a2-comprehensive-review-1",
    "level": "A2",
    "number": 64,
    "title": "Elementary Comprehensive Review, Part 1 of 3",
    "summary": "Recap the regular and irregular preterite and the imperfect (plus object pronouns with infinitives), then check them with a short mixed set of exercises.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Preterite: Regular Verbs",
        "body": [
          "Completed past actions. -ar → -é, -aste, -ó, -amos, -asteis, -aron. -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron. Watch spelling changes in -car, -gar, -zar verbs (busqué, llegué, empecé)."
        ]
      },
      {
        "heading": "Preterite: Common Irregulars",
        "body": [
          "Ser/ir share fui, fuiste, fue... The u-stem group (tuve, estuve, pude, puse), i-stem group (hice, quise, vine), and j-stem group (dije, trajeron) all take shared irregular endings."
        ]
      },
      {
        "heading": "The Imperfect Tense",
        "body": [
          "Ongoing, habitual, or background past actions. -ar → -aba endings; -er/-ir → -ía endings. Only ser (era), ir (iba), and ver (veía) are irregular."
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb.",
        "sentence": "Yo ___ (llegar) tarde a la reunión.",
        "answer": "llegué",
        "explanation": "Llegar has a spelling change in the yo preterite: llegué."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb.",
        "sentence": "Nosotros ___ (vivir) en Chile por dos años.",
        "answer": "vivimos",
        "explanation": "Regular -ir preterite, nosotros form: vivimos."
      },
      {
        "type": "multiple-choice",
        "question": "What is the correct preterite form of hacer for ellos?",
        "options": [
          "hicieron",
          "hacieron",
          "hizieron",
          "hicieran"
        ],
        "correctIndex": 0,
        "explanation": "Hacer has the irregular preterite stem hic-: hicieron. \"Hacieron\" uses the regular stem, \"hizieron\" misspells it (z only in hizo), and \"hicieran\" is the subjunctive."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb.",
        "sentence": "¿___ (tener) tú tiempo para llamarme ayer?",
        "answer": "Tuviste",
        "explanation": "Tener takes the irregular stem tuv- in the preterite."
      },
      {
        "type": "multiple-choice",
        "question": "How do you say \"they said\"?",
        "options": [
          "dijieron",
          "dijeron",
          "decieron",
          "dijaron"
        ],
        "correctIndex": 1,
        "explanation": "Decir has the stem dij-, and after j the ellos ending is -eron: dijeron. \"Dijieron\" keeps the i, \"decieron\" uses the regular stem, and \"dijaron\" uses the -ar ending."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb.",
        "sentence": "De niña, yo ___ (jugar, imperfecto) en el parque todos los días.",
        "answer": "jugaba",
        "explanation": "A habitual past action takes the imperfect."
      },
      {
        "type": "multiple-choice",
        "question": "What is the irregular imperfect form of ser for nosotros?",
        "options": [
          "fuimos",
          "éramos",
          "seríamos",
          "somos"
        ],
        "correctIndex": 1,
        "explanation": "Ser is irregular in the imperfect: nosotros éramos. \"Fuimos\" is preterite, \"seríamos\" conditional, and \"somos\" present."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb.",
        "sentence": "Nosotros ___ (ir, imperfecto) a la playa cada verano.",
        "answer": "íbamos",
        "explanation": "Ir is one of the three irregular verbs in the imperfect: íbamos."
      },
      {
        "type": "multiple-choice",
        "question": "Which tense describes an action in progress that gets interrupted?",
        "options": [
          "The preterite",
          "The imperfect",
          "The future",
          "The present"
        ],
        "correctIndex": 1,
        "explanation": "The imperfect describes an action in progress that gets interrupted (veía la tele cuando...). The preterite is the interruption itself, and the future and present don't describe the past."
      },
      {
        "type": "fill-blank",
        "prompt": "Choose the correct tense.",
        "sentence": "___ (llover, imperfecto) cuando salimos de casa.",
        "answer": "Llovía",
        "explanation": "Ongoing rain in the background takes the imperfect."
      },
      {
        "type": "multi-select",
        "question": "Which words signal the preterite? (Choose all that apply)",
        "options": [
          "ayer",
          "siempre",
          "de repente",
          "anoche"
        ],
        "correctIndexes": [
          0,
          2,
          3
        ],
        "explanation": "Ayer, de repente and anoche mark completed events, so they go with the preterite. \"Siempre\" marks a habit, which usually takes the imperfect."
      },
      {
        "type": "fill-blank",
        "prompt": "Replace the direct object with a pronoun.",
        "sentence": "¿Compraste el pan? Sí, ___ compré.",
        "answer": "lo",
        "explanation": "El pan is masculine singular: lo."
      },
      {
        "type": "multiple-choice",
        "question": "Which is correct?",
        "options": [
          "Voy a leerlo.",
          "Voy a lo leer.",
          "Lo voy leer a.",
          "Voy leerlo a."
        ],
        "correctIndex": 0,
        "explanation": "The pronoun can attach to the infinitive: voy a leerlo (or go before voy: lo voy a leer). \"Voy a lo leer\" puts it between a and the verb, and the other two drop or misplace a."
      }
    ]
  },
  {
    "slug": "a2-comprehensive-review-2",
    "level": "A2",
    "number": 65,
    "title": "Elementary Comprehensive Review, Part 2 of 3",
    "summary": "Recap preterite vs. imperfect and direct and indirect object pronouns, then check them, together with reflexives, comparisons and the future, in a short mixed set.",
    "duration": "8 min",
    "sections": [
      {
        "heading": "Preterite vs. Imperfect",
        "body": [
          "Imperfect sets the scene; preterite moves the story forward. Signal words like ayer and de repente point to preterite; siempre and mientras point to imperfect."
        ]
      },
      {
        "heading": "Direct Object Pronouns",
        "body": [
          "Me, te, lo/la, nos, os, los/las replace a direct object, matching its gender and number. They go before a conjugated verb, or attach to an infinitive/gerund."
        ]
      },
      {
        "heading": "Indirect Object Pronouns",
        "body": [
          "Me, te, le, nos, os, les say to/for whom something happens. Le and les don't change for gender — a clarifying \"a + person\" phrase is often added."
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Replace the direct object with a pronoun.",
        "sentence": "¿Ves a mis primas? Sí, ___ veo.",
        "answer": "las",
        "explanation": "Mis primas is feminine plural: las."
      },
      {
        "type": "fill-blank",
        "prompt": "Choose the correct indirect object pronoun.",
        "sentence": "___ escribo un correo a mi jefe. (a él)",
        "answer": "Le",
        "explanation": "A él (to him) corresponds to the pronoun le."
      },
      {
        "type": "multiple-choice",
        "question": "Which verb almost always takes an indirect object?",
        "options": [
          "correr",
          "dormir",
          "prestar",
          "nadar"
        ],
        "correctIndex": 2,
        "explanation": "Prestar (to lend) nearly always involves someone you lend to: le presto el libro. \"Correr\", \"dormir\" and \"nadar\" don't normally take an indirect object."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the reflexive verb.",
        "sentence": "Yo ___ (despertarse) muy temprano los lunes.",
        "answer": "me despierto",
        "explanation": "Despertarse: e→ie, plus the reflexive pronoun me."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence is reflexive?",
        "options": [
          "Lavo el carro.",
          "Me lavo las manos.",
          "Lavamos la ropa.",
          "Lavan los platos."
        ],
        "correctIndex": 1,
        "explanation": "Me lavo las manos is reflexive: you wash your own hands. \"Lavo el carro\", \"Lavamos la ropa\" and \"Lavan los platos\" act on something else."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the reflexive verb.",
        "sentence": "Ellos ___ (acostarse) muy tarde los viernes.",
        "answer": "se acuestan",
        "explanation": "Acostarse: o→ue, plus the reflexive pronoun se."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the comparison.",
        "sentence": "Mi casa es ___ grande como la tuya. (as...as)",
        "answer": "tan",
        "explanation": "Tan + adjective + como expresses equality: tan grande como la tuya."
      },
      {
        "type": "multiple-choice",
        "question": "How do you say \"older\" in \"my older sister\"?",
        "options": [
          "más viejo",
          "mayor",
          "más grande",
          "menos joven"
        ],
        "correctIndex": 1,
        "explanation": "Mayor is an irregular comparative. For people's age, older is mayor. \"Más viejo\" exists but sounds blunt, \"más grande\" usually means bigger (in much of Latin America it is also heard for older), and \"menos joven\" means less young."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete the superlative.",
        "sentence": "Este es ___ restaurante más caro de la ciudad.",
        "answer": "el",
        "explanation": "The article agrees with restaurante, which is masculine: el."
      },
      {
        "type": "multi-select",
        "question": "Which adjectives have irregular comparatives? (Choose all that apply)",
        "options": [
          "bueno",
          "malo",
          "barato",
          "joven"
        ],
        "correctIndexes": [
          0,
          1,
          3
        ],
        "explanation": "Bueno (mejor), malo (peor) and joven (menor) have irregular comparatives. \"Barato\" is regular: más barato."
      },
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb in the future.",
        "sentence": "Mañana yo ___ (llamar) al médico.",
        "answer": "llamaré",
        "explanation": "The regular future adds -é to the infinitive: llamaré."
      },
      {
        "type": "multiple-choice",
        "question": "What is the irregular future stem of poner?",
        "options": [
          "pon-",
          "pond-",
          "pondr-",
          "pun-"
        ],
        "correctIndex": 2,
        "explanation": "Poner has the irregular future stem pondr-: pondré, pondrás. \"Pon-\" and \"pond-\" are incomplete, and \"pun-\" is closer to the preterite (puse)."
      }
    ]
  },
  {
    "slug": "a2-comprehensive-review-3",
    "level": "A2",
    "number": 66,
    "title": "Elementary Comprehensive Review, Part 3 of 3",
    "summary": "Recap reflexive verbs, comparisons, the future and por vs. para, then check them with a short mixed set of exercises.",
    "duration": "9 min",
    "sections": [
      {
        "heading": "Reflexive Verbs & Daily Routine",
        "body": [
          "Reflexive verbs (levantarse, ducharse, vestirse...) use me/te/se/nos/os/se because the subject acts on itself. Many verbs shift meaning with se: lavar vs. lavarse."
        ]
      },
      {
        "heading": "Comparisons & Superlatives",
        "body": [
          "Más/menos...que compares inequality; tan/tanto...como compares equality. Bueno/malo/viejo/joven have irregular comparatives: mejor, peor, mayor, menor. Superlatives use el/la/los/las + más/menos + adjective + de."
        ]
      },
      {
        "heading": "The Future Tense",
        "body": [
          "Regular futures add -é, -ás, -á, -emos, -éis, -án straight to the infinitive. A handful of verbs use irregular stems: tendr-, pondr-, saldr-, vendr-, dir-, har-, podr-, querr-, sabr-, habr-."
        ]
      },
      {
        "heading": "Por vs. Para",
        "body": [
          "Para: destination, deadline, purpose, recipient. Por: duration, cause, exchange, movement through. Fixed expressions like por favor and por supuesto always use por. (For duration, natives often skip the preposition or use durante: estudié tres horas, estudié durante tres horas.)"
        ]
      }
    ],
    "exercises": [
      {
        "type": "fill-blank",
        "prompt": "Conjugate the verb in the future.",
        "sentence": "¿Qué ___ (hacer) tú este fin de semana?",
        "answer": "harás",
        "explanation": "Hacer's irregular future uses the stem har-: harás."
      },
      {
        "type": "multiple-choice",
        "question": "Which expression typically goes with the future?",
        "options": [
          "ayer",
          "anoche",
          "algún día",
          "de niño"
        ],
        "correctIndex": 2,
        "explanation": "Algún día (someday) points to the future. \"Ayer\", \"anoche\" and \"de niño\" all refer to the past."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Este regalo es ___ mi mamá.",
        "answer": "para",
        "explanation": "Para marks who the gift is for (the recipient)."
      },
      {
        "type": "multiple-choice",
        "question": "Which preposition expresses how long an action lasted?",
        "options": [
          "para",
          "por",
          "both",
          "neither"
        ],
        "correctIndex": 1,
        "explanation": "Por is the usual preposition for duration: estudié por tres horas. Para only gives a planned span (me voy para tres días), not time already spent. In everyday speech natives more often say estudié tres horas or estudié durante tres horas."
      },
      {
        "type": "fill-blank",
        "prompt": "Complete with por or para.",
        "sentence": "Salimos ___ Barcelona el lunes.",
        "answer": "para",
        "explanation": "Para marks a destination: salimos para Barcelona. Salir de would mean leaving from Barcelona."
      },
      {
        "type": "multi-select",
        "question": "Which fixed expressions use por? (Choose all that apply)",
        "options": [
          "por favor",
          "por eso",
          "para siempre",
          "por fin"
        ],
        "correctIndexes": [
          0,
          1,
          3
        ],
        "explanation": "Por favor, por eso and por fin are fixed expressions with por. \"Para siempre\" (forever) uses para."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Cuando",
          "era",
          "niño,",
          "vivía",
          "en",
          "una",
          "granja"
        ],
        "explanation": "The imperfect describes the background of childhood: era, vivía.",
        "translation": "When I was a boy, I lived on a farm."
      },
      {
        "type": "word-order",
        "prompt": "Put the words in order.",
        "words": [
          "Ayer",
          "compré",
          "un",
          "regalo",
          "para",
          "mi",
          "hermano"
        ],
        "explanation": "The preterite is for a single completed action: compré.",
        "translation": "Yesterday I bought a gift for my brother."
      },
      {
        "type": "translate",
        "direction": "es-en",
        "prompt": "Translate this sentence to English.",
        "source": "Cuando tenía diez años, mis padres me llevaban a la playa todos los veranos.",
        "answer": "When I was ten years old, my parents used to take me to the beach every summer.",
        "explanation": "Tenía and llevaban are both imperfect — describing an ongoing childhood habit."
      },
      {
        "type": "translate",
        "direction": "en-es",
        "prompt": "Translate this sentence to Spanish.",
        "source": "I will call you tomorrow because I need to ask you something.",
        "answer": "Te llamaré mañana porque necesito preguntarte algo.",
        "explanation": "Llamaré is the regular future of llamar; te is the direct object pronoun.",
        "altAnswers": [
          "Te voy a llamar mañana porque necesito preguntarte algo."
        ]
      },
      {
        "type": "matching",
        "instructions": "Match each irregular preterite verb to its yo form.",
        "pairs": [
          {
            "left": "tener",
            "right": "tuve"
          },
          {
            "left": "hacer",
            "right": "hice"
          },
          {
            "left": "decir",
            "right": "dije"
          },
          {
            "left": "estar",
            "right": "estuve"
          },
          {
            "left": "venir",
            "right": "vine"
          }
        ],
        "explanation": "These yo forms have irregular stems (tuv-, hic-, dij-, estuv-, vin-) and no accent: tuve, hice, dije, estuve, vine."
      }
    ]
  },
  {
    "slug": "first-day-new-school",
    "level": "A2",
    "number": 67,
    "title": "El primer día en la escuela nueva",
    "summary": "A girl who just moved to a new city feels nervous on her first day, until a classmate who loves drawing sits with her at recess.",
    "duration": "5 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Marta se despierta muy temprano. Hoy es su primer día en la escuela nueva. Su familia se mudó a una ciudad diferente el mes pasado, y Marta todavía no conoce a nadie. Ella está nerviosa y no quiere desayunar.",
          "Su mamá la lleva a la escuela en carro. Durante el viaje, Marta mira por la ventana y piensa en su escuela antigua. Allí tenía muchos amigos y conocía todos los pasillos. Ahora todo es nuevo y diferente.",
          "Cuando Marta entra en la clase, todos los estudiantes la miran. La profesora, la señora López, le sonríe y dice: \"Clase, esta es Marta. Es nueva en la escuela.\" Marta se sienta en una silla vacía cerca de la ventana.",
          "En el recreo, Marta come sola en el patio. De repente, un chico se acerca. Se llama Diego y tiene una carpeta llena de dibujos. \"¿Puedo sentarme aquí?\", pregunta. Marta dice que sí y le muestra su propio cuaderno de dibujos.",
          "Diego mira los dibujos de Marta y dice: \"¡Son fantásticos! ¿Te gusta dibujar animales?\" Marta sonríe por primera vez ese día. Los dos hablan sobre sus dibujos favoritos y descubren que a ambos les gusta el arte.",
          "Después del recreo, Diego invita a Marta a sentarse con su grupo de amigos en el almuerzo. Marta conoce a otros tres estudiantes: Ana, Pablo y Sofía. Todos son simpáticos y hacen muchas preguntas sobre su ciudad antigua.",
          "Al final del día, Marta camina hacia el carro de su mamá con una sonrisa grande. \"¿Cómo estuvo tu primer día?\", pregunta su mamá. \"Fue difícil por la mañana, pero ahora tengo nuevos amigos\", responde Marta. \"Se llaman Diego, Ana, Pablo y Sofía.\"",
          "Esa noche, Marta escribe en su diario sobre su nuevo amigo Diego y sus dibujos. Piensa que quizás la escuela nueva no es tan mala. Mañana va a llevar más dibujos para mostrarle a Diego y a sus nuevos amigos."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What does Marta not want to do because she is nervous?",
        "options": [
          "Talk to her mom",
          "Eat breakfast",
          "Wear her uniform",
          "Take the bus"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Ella está nerviosa y no quiere desayunar\" — she is nervous and doesn't want to eat breakfast."
      },
      {
        "type": "multiple-choice",
        "question": "Who approaches Marta at recess?",
        "options": [
          "Her teacher",
          "A boy named Diego",
          "Her mom",
          "A girl named Ana"
        ],
        "correctIndex": 1,
        "explanation": "\"un chico se acerca. Se llama Diego\" — a boy named Diego approaches her."
      },
      {
        "type": "multiple-choice",
        "question": "What do Marta and Diego discover they have in common?",
        "options": [
          "They both play soccer",
          "They both like drawing",
          "They both are new students",
          "They both live nearby"
        ],
        "correctIndex": 1,
        "explanation": "They talk about their drawings and \"descubren que a ambos les gusta el arte\" — they discover they both like art."
      }
    ]
  },
  {
    "slug": "lost-dog-kind-stranger",
    "level": "A2",
    "number": 68,
    "title": "El perro perdido",
    "summary": "A boy's dog runs off in the park chasing a cat, and a kind stranger who finds him helps reunite the family.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Tomás tiene un perro pequeño y marrón que se llama Toby. Todos los días, Tomás pasea a Toby por el parque cerca de su casa. Toby es muy juguetón y le gusta correr detrás de las pelotas.",
          "Un sábado por la tarde, Tomás lleva a Toby al parque como siempre. De repente, un gato cruza el camino y Toby corre muy rápido detrás de él. Tomás grita \"¡Toby, vuelve!\", pero el perro no lo escucha y desaparece entre los árboles.",
          "Tomás busca a Toby por todo el parque, pero no lo encuentra. Está muy triste y empieza a llorar. Su hermana lo ayuda a hacer carteles con una foto de Toby para poner en las calles del barrio.",
          "Mientras tanto, una mujer llamada Rosa camina por su jardín y ve un perro pequeño y marrón cerca de su casa. El perro tiene hambre y está asustado. Rosa le da un poco de agua y comida, y el perro se calma poco a poco.",
          "Rosa mira el collar del perro y ve un número de teléfono. Ella llama inmediatamente a la familia de Tomás. \"Encontré a un perro marrón con un collar azul\", dice Rosa. \"Creo que es de ustedes.\"",
          "La mamá de Tomás recibe la llamada y le dice a Tomás la buena noticia. Toda la familia va rápidamente a la casa de Rosa. Cuando Tomás ve a Toby, corre hacia él y lo abraza fuerte. Toby mueve la cola con mucha alegría.",
          "Tomás le da las gracias a Rosa muchas veces. \"Usted es muy amable\", dice Tomás. Rosa sonríe y responde: \"Me gustan mucho los animales. Estoy feliz de ayudar.\" La familia de Tomás decide invitar a Rosa a tomar un café la próxima semana.",
          "Desde ese día, Tomás siempre le pone a Toby un collar más seguro y nunca lo deja correr sin correa en el parque. También visita a Rosa de vez en cuando con Toby, y los dos se hacen buenos amigos del barrio."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why does Toby run away from Tomás?",
        "options": [
          "He hears a loud noise",
          "He chases a cat",
          "He sees another dog",
          "He runs after a ball"
        ],
        "correctIndex": 1,
        "explanation": "\"un gato cruza el camino y Toby corre muy rápido detrás de él\" — a cat crosses the path and Toby runs fast after it."
      },
      {
        "type": "multiple-choice",
        "question": "How does Rosa figure out how to contact Tomás's family?",
        "options": [
          "A neighbor recognizes the dog",
          "She sees a poster",
          "She reads the phone number on his collar",
          "She asks people in the park"
        ],
        "correctIndex": 2,
        "explanation": "\"Rosa mira el collar del perro y ve un número de teléfono\" — Rosa looks at the dog's collar and sees a phone number."
      },
      {
        "type": "multiple-choice",
        "question": "What does Tomás do differently after this experience?",
        "options": [
          "He never walks Toby again",
          "He gets a new dog",
          "He puts a more secure collar on Toby and never lets him run off-leash",
          "He moves to a new house"
        ],
        "correctIndex": 2,
        "explanation": "\"Tomás siempre le pone a Toby un collar más seguro y nunca lo deja correr sin correa\" — he always puts a safer collar on Toby and never lets him run without a leash."
      }
    ]
  },
  {
    "slug": "class-camping-trip",
    "level": "A2",
    "number": 69,
    "title": "El campamento de la clase",
    "summary": "A class trip to the mountains includes tricky tents, campfire stories, and an unexpected rainy morning.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La clase de la señora Vidal va de campamento por dos días a las montañas. Todos los estudiantes están muy emocionados porque es su primer viaje sin sus padres. Cada estudiante lleva una mochila con ropa, una linterna y un saco de dormir.",
          "El autobús llega al bosque después de dos horas de viaje. Los estudiantes bajan del autobús y ven árboles altos y un lago azul. \"¡Es hermoso!\", dice Carla, mirando el paisaje. La profesora organiza a los estudiantes en grupos pequeños.",
          "Cada grupo tiene que armar su propia tienda de campaña. Al principio, es difícil para todos. Marco y su grupo no entienden las instrucciones, y la tienda se cae dos veces. Al final, con la ayuda de un guía, todas las tiendas están listas antes de la noche.",
          "Por la tarde, los estudiantes caminan por un sendero cerca del lago. Ven pájaros de colores y aprenden los nombres de varias plantas. El guía les explica cómo identificar las huellas de los animales en la tierra.",
          "Cuando llega la noche, todos se sientan alrededor de una fogata grande. La profesora tuesta malvaviscos y los estudiantes cuentan historias divertidas. Carla canta una canción y todos la acompañan. El cielo está lleno de estrellas y nadie quiere dormir todavía.",
          "A la mañana siguiente, empieza a llover mucho. Los estudiantes tienen que quedarse dentro de las tiendas. Al principio están tristes porque no pueden caminar por el bosque, pero después juegan a las cartas y cuentan chistes dentro de la tienda.",
          "Por la tarde, la lluvia para y sale el sol. Todos salen de las tiendas y juegan un partido de fútbol en un campo cerca del lago. Marco anota el gol de la victoria y todo el grupo celebra con mucha alegría.",
          "Cuando el autobús regresa a la escuela, los estudiantes están cansados pero muy contentos. \"Fue el mejor viaje de mi vida\", dice Marco. La señora Vidal sonríe y dice que el próximo año van a organizar otro campamento todavía más grande."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What problem does Marco's group have while setting up camp?",
        "options": [
          "They lose their flashlight",
          "Their tent falls down twice",
          "They get lost on the trail",
          "They forget their sleeping bags"
        ],
        "correctIndex": 1,
        "explanation": "\"la tienda se cae dos veces\" — the tent falls down twice."
      },
      {
        "type": "multiple-choice",
        "question": "What do the students do when it starts raining the next morning?",
        "options": [
          "They go home early",
          "They play cards and tell jokes inside the tent",
          "They keep hiking anyway",
          "They build a fire inside the tent"
        ],
        "correctIndex": 1,
        "explanation": "\"juegan a las cartas y cuentan chistes dentro de la tienda\" — they play cards and tell jokes inside the tent."
      },
      {
        "type": "multiple-choice",
        "question": "Who scores the winning goal in the soccer match?",
        "options": [
          "Carla",
          "The teacher",
          "Marco",
          "The guide"
        ],
        "correctIndex": 2,
        "explanation": "\"Marco anota el gol de la victoria\" — Marco scores the winning goal."
      }
    ]
  },
  {
    "slug": "sibling-rivalry-resolved",
    "level": "A2",
    "number": 70,
    "title": "Los hermanos competitivos",
    "summary": "Two siblings who compete over everything are forced to team up on a science project — and discover they work well together.",
    "duration": "5 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Lucía y Mateo son hermanos, pero siempre compiten por todo. Compiten por quién come más rápido, quién corre más rápido y quién saca mejores notas en la escuela. Sus padres están cansados de las peleas constantes entre ellos.",
          "Un día, la profesora anuncia un proyecto especial de ciencias. Los estudiantes tienen que trabajar en parejas y construir un modelo del sistema solar. La profesora decide las parejas, y Lucía y Mateo tienen que trabajar juntos.",
          "Al principio, los dos hermanos no están contentos. \"Yo quiero hacer el sol\", dice Lucía. \"No, yo quiero hacer el sol\", responde Mateo. Discuten durante media hora sin decidir nada, y no empiezan el proyecto.",
          "Esa noche, su papá habla con ellos. \"Ustedes son un buen equipo cuando no compiten\", dice. \"¿Por qué no prueban a trabajar juntos por una vez?\" Lucía y Mateo se miran y deciden intentarlo.",
          "Al día siguiente, dividen las tareas de una manera diferente. Lucía pinta los planetas porque le gusta el arte. Mateo escribe la información sobre cada planeta porque le gusta leer y escribir. Los dos trabajan en la mesa de la cocina toda la tarde.",
          "Poco a poco, los hermanos empiezan a hablar sin pelear. Mateo ayuda a Lucía a pintar los anillos de Saturno, y Lucía le da ideas a Mateo para su presentación. Los dos se ríen cuando el planeta Marte se cae de la mesa.",
          "El día de la presentación, Lucía y Mateo muestran su modelo del sistema solar a toda la clase. Es el proyecto más colorido y organizado del salón. La profesora les da la nota más alta de la clase.",
          "Después de la escuela, Lucía y Mateo caminan juntos a casa con el modelo. \"Trabajamos bien juntos\", dice Mateo. \"Sí, deberíamos hacerlo más\", responde Lucía. Desde ese día, los hermanos todavía compiten un poco, pero también se ayudan mucho más."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why are Lucía and Mateo unhappy when the project starts?",
        "options": [
          "They don't like science",
          "They both want to make the sun",
          "The teacher separates them",
          "They don't have enough supplies"
        ],
        "correctIndex": 1,
        "explanation": "\"Yo quiero hacer el sol\" dice Lucía, and Mateo says the same thing — they both want to make the sun."
      },
      {
        "type": "multiple-choice",
        "question": "Who convinces them to try working together?",
        "options": [
          "Their teacher",
          "Their father",
          "Their friend",
          "Nobody, they figure it out alone"
        ],
        "correctIndex": 1,
        "explanation": "\"su papá habla con ellos\" and suggests they try working together — their dad talks to them."
      },
      {
        "type": "multiple-choice",
        "question": "What grade do they get on the project?",
        "options": [
          "A failing grade",
          "An average grade",
          "The highest grade in the class",
          "They don't finish in time"
        ],
        "correctIndex": 2,
        "explanation": "\"La profesora les da la nota más alta de la clase\" — the teacher gives them the highest grade in the class."
      }
    ]
  },
  {
    "slug": "road-trip-car-trouble",
    "level": "A2",
    "number": 71,
    "title": "El viaje en carro",
    "summary": "A family's car breaks down on the way to the beach, and the kind strangers who help them turn a bad day into a memorable one.",
    "duration": "5 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La familia Ramírez sale de vacaciones a la playa. El viaje dura seis horas en carro, y todos están emocionados. Los dos hijos, Elena y Javier, juegan videojuegos en el asiento trasero y cantan canciones con sus padres.",
          "Después de tres horas de viaje, el carro empieza a hacer un ruido extraño. El papá, Roberto, mira el motor con cara de preocupación. \"Creo que tenemos un problema\", dice. El carro para completamente en una carretera pequeña, lejos de la ciudad.",
          "La familia no tiene señal de teléfono y no sabe qué hacer. Javier está nervioso porque no hay nadie cerca. Después de veinte minutos, un camión pasa por la carretera y el conductor para para ayudar.",
          "El conductor se llama Carlos y vive en un pueblo pequeño cerca de allí. \"Puedo llevarlos al taller de mi primo\", dice Carlos. La familia sube al camión con las maletas, y Carlos los lleva al pueblo.",
          "El taller está cerrado los domingos, pero el mecánico, que se llama Pedro, vive al lado y decide ayudar de todas formas. Pedro revisa el motor y encuentra el problema rápidamente. \"Necesito una pieza nueva, pero la tengo en mi taller\", dice.",
          "Mientras Pedro repara el carro, la familia camina por el pueblo. Descubren una plaza pequeña con una heladería y compran helados de chocolate. Elena habla con unos niños del pueblo y juegan a la pelota en la plaza.",
          "Después de dos horas, Pedro termina de reparar el carro. \"Ya está listo\", dice con una sonrisa. Roberto le paga y le da las gracias muchas veces. La familia también le da las gracias a Carlos por su ayuda.",
          "Finalmente, la familia llega a la playa por la noche, más tarde de lo planeado. Pero todos están de buen humor. \"El problema del carro fue malo, pero conocimos a personas muy buenas\", dice la mamá. Elena está de acuerdo: fue un día diferente, pero divertido."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What does Carlos do when he sees the family stranded?",
        "options": [
          "He calls the police",
          "He stops his truck to help",
          "He drives away",
          "He takes their picture"
        ],
        "correctIndex": 1,
        "explanation": "\"un camión pasa por la carretera y el conductor para para ayudar\" — a truck passes and the driver stops to help."
      },
      {
        "type": "multiple-choice",
        "question": "Why is Pedro's help generous?",
        "options": [
          "He is not actually a mechanic",
          "The shop is closed but he helps anyway",
          "He charges too much money",
          "He refuses at first"
        ],
        "correctIndex": 1,
        "explanation": "\"El taller está cerrado los domingos... y decide ayudar de todas formas\" — the shop is closed on Sundays but he decides to help anyway."
      },
      {
        "type": "multiple-choice",
        "question": "What does the family do while waiting for the repair?",
        "options": [
          "They sleep in the truck",
          "They walk around town and buy ice cream",
          "They call another mechanic",
          "They go back to the car"
        ],
        "correctIndex": 1,
        "explanation": "\"Descubren una plaza pequeña con una heladería y compran helados de chocolate\" — they discover a small plaza with an ice cream shop and buy chocolate ice cream."
      }
    ]
  },
  {
    "slug": "talent-show-performance",
    "level": "A2",
    "number": 72,
    "title": "El show de talentos",
    "summary": "A girl who only sings alone in her room musters the courage to perform in front of the whole school.",
    "duration": "5 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Valentina quiere participar en el show de talentos de su escuela. A ella le encanta cantar, pero solo canta en su habitación, nunca delante de otras personas. Su mejor amiga, Camila, la anima a inscribirse en el show.",
          "\"Tienes una voz hermosa\", dice Camila. \"A todos les va a encantar tu canción.\" Valentina está nerviosa, pero finalmente decide participar. Escribe su nombre en la lista y elige una canción sobre la amistad.",
          "Durante las siguientes dos semanas, Valentina practica todos los días después de la escuela. Camila la escucha y le da consejos. A veces Valentina quiere abandonar porque tiene miedo de olvidar la letra delante de todos.",
          "La noche del show de talentos, el auditorio está lleno de estudiantes, profesores y padres. Valentina espera detrás del escenario con las manos frías y el corazón acelerado. Ve a otros estudiantes bailar, tocar el piano y hacer magia.",
          "Cuando el presentador dice su nombre, Valentina camina hacia el escenario muy despacio. Mira al público y ve a Camila en la primera fila, sonriendo y levantando el pulgar. Eso le da un poco de confianza.",
          "La música empieza, y Valentina abre la boca para cantar. Al principio, su voz tiembla un poco, pero luego se relaja y canta con todo su corazón. El público escucha en silencio y algunos empiezan a sonreír.",
          "Cuando termina la canción, todo el auditorio aplaude fuerte. Algunas personas se levantan de sus sillas. Valentina no puede creer lo que está pasando. Baja del escenario con una sonrisa enorme en la cara.",
          "Después del show, Camila corre a abrazarla. \"¡Estuviste increíble!\", dice. Valentina responde: \"Gracias a ti pude hacerlo.\" Esa noche, Valentina decide que quiere cantar en más shows en el futuro, y ya no tiene tanto miedo del escenario."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Where does Valentina normally sing before the show?",
        "options": [
          "At school assemblies",
          "Only in her room",
          "At family parties",
          "In the school choir"
        ],
        "correctIndex": 1,
        "explanation": "\"solo canta en su habitación, nunca delante de otras personas\" — she only sings in her room, never in front of other people."
      },
      {
        "type": "multiple-choice",
        "question": "Who encourages Valentina to sign up for the talent show?",
        "options": [
          "Her mom",
          "Her teacher",
          "Camila, her best friend",
          "The presenter"
        ],
        "correctIndex": 2,
        "explanation": "\"Su mejor amiga, Camila, la anima a inscribirse en el show\" — her best friend Camila encourages her to sign up."
      },
      {
        "type": "multiple-choice",
        "question": "What does Camila do during Valentina's performance that helps her?",
        "options": [
          "She sings along loudly",
          "She sits in the front row smiling and giving a thumbs up",
          "She records a video",
          "She waits backstage"
        ],
        "correctIndex": 1,
        "explanation": "Valentina sees Camila \"en la primera fila, sonriendo y levantando el pulgar\" — in the front row, smiling and giving a thumbs up."
      }
    ]
  },
  {
    "slug": "science-fair-project",
    "level": "A2",
    "number": 73,
    "title": "La feria de ciencias",
    "summary": "Two classmates test how light affects plant growth and learn that a clear presentation matters as much as winning first place.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Andrés y su compañera de clase, Julia, tienen que hacer un proyecto para la feria de ciencias. Deciden estudiar cómo crecen las plantas con diferentes tipos de luz. Compran tres plantas pequeñas y las ponen en lugares diferentes de la casa de Andrés.",
          "La primera planta está cerca de la ventana con mucha luz del sol. La segunda planta está en una habitación con poca luz. La tercera planta está en un armario oscuro, sin luz. Andrés y Julia riegan las tres plantas todos los días.",
          "Durante dos semanas, los dos amigos escriben notas sobre el crecimiento de cada planta. La planta con mucha luz crece rápido y tiene hojas verdes y grandes. La planta con poca luz crece más despacio. La planta sin luz empieza a ponerse amarilla.",
          "Una semana antes de la feria, Julia se pone nerviosa. \"Nuestras fotos no son muy claras\", dice. \"Necesitamos un cartel mejor.\" Los dos deciden hacer un cartel nuevo con fotos más grandes y gráficos de colores para mostrar los resultados.",
          "El día antes de la feria, Andrés practica su presentación frente al espejo. Explica por qué las plantas necesitan luz para crecer bien. Julia practica también, y los dos se ayudan a recordar todos los detalles importantes.",
          "El día de la feria, muchos estudiantes muestran sus proyectos en el gimnasio de la escuela. Hay proyectos sobre volcanes, robots y el clima. Andrés y Julia ponen sus tres plantas en la mesa junto con su cartel colorido.",
          "Los jueces caminan por el gimnasio y hacen preguntas a cada estudiante. Cuando llegan a la mesa de Andrés y Julia, los dos explican su experimento con mucha confianza. Los jueces sonríen y anotan algo en su lista.",
          "Al final del día, el director anuncia los ganadores. Andrés y Julia no ganan el primer premio, pero reciben una mención especial por su presentación clara. Los dos están felices porque aprendieron mucho sobre las plantas y trabajaron muy bien en equipo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What do Andrés and Julia test in their experiment?",
        "options": [
          "How much water plants need",
          "How light affects plant growth",
          "How music affects plants",
          "How soil type affects plants"
        ],
        "correctIndex": 1,
        "explanation": "\"Deciden estudiar cómo crecen las plantas con diferentes tipos de luz\" — they decide to study how plants grow with different types of light."
      },
      {
        "type": "multiple-choice",
        "question": "What happens to the plant kept without any light?",
        "options": [
          "It grows the fastest",
          "It turns yellow",
          "It grows flowers",
          "Nothing changes"
        ],
        "correctIndex": 1,
        "explanation": "\"La planta sin luz empieza a ponerse amarilla\" — the plant without light starts turning yellow."
      },
      {
        "type": "multiple-choice",
        "question": "What do they receive at the end of the fair?",
        "options": [
          "First prize",
          "Nothing at all",
          "A special mention for their clear presentation",
          "A trip to a science museum"
        ],
        "correctIndex": 2,
        "explanation": "\"reciben una mención especial por su presentación clara\" — they receive a special mention for their clear presentation."
      }
    ]
  },
  {
    "slug": "museum-trip",
    "level": "A2",
    "number": 74,
    "title": "La visita al museo",
    "summary": "A boy gets so absorbed by a dinosaur skeleton that he loses track of his class, but a kind museum guide helps him.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La clase de historia del señor Fernández visita el museo de la ciudad. El museo tiene salas de dinosaurios, arte antiguo y objetos de diferentes países. Los estudiantes caminan en fila detrás del profesor, pero Bruno está muy emocionado por ver los dinosaurios.",
          "Cuando el grupo entra en la sala de dinosaurios, Bruno se queda mirando un esqueleto enorme. Es el más grande que ha visto en su vida. Lee cada palabra del cartel y no se da cuenta de que su clase ya sale de la sala.",
          "Unos minutos después, Bruno mira a su alrededor y no ve a nadie de su clase. Empieza a sentirse un poco asustado. Camina por varios pasillos, pero no encuentra a sus compañeros ni a su profesor.",
          "Una guía del museo, llamada Marisol, ve a Bruno solo cerca de la sala de arte. \"¿Estás perdido?\", le pregunta con voz amable. Bruno le explica que perdió a su clase mientras miraba los dinosaurios.",
          "Marisol saca su radio y habla con otros trabajadores del museo. \"Tenemos un estudiante perdido de la escuela San Martín\", dice. Mientras esperan noticias, Marisol le muestra a Bruno una sala con objetos del antiguo Egipto para calmarlo.",
          "Después de diez minutos, otro trabajador encuentra al señor Fernández, que está buscando a Bruno con mucha preocupación. El profesor corre hacia la sala de Egipto y abraza a Bruno con alivio. \"¡No puedes separarte del grupo así!\", le dice, pero también está feliz de encontrarlo.",
          "Bruno le da las gracias a Marisol por su ayuda y le pregunta sobre los dinosaurios. Marisol le cuenta datos interesantes sobre el esqueleto que él estaba mirando. Bruno escucha con mucha atención y hace muchas preguntas más.",
          "Durante el resto de la visita, Bruno camina siempre cerca de su profesor. En el autobús de regreso a la escuela, les cuenta a sus amigos toda la aventura. \"Me perdí, pero conocí a una guía muy simpática que sabe todo sobre dinosaurios\", dice con una sonrisa."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why does Bruno get separated from his class?",
        "options": [
          "He goes to the bathroom",
          "He is absorbed reading about a dinosaur skeleton and doesn't notice the class leave",
          "He falls asleep on a bench",
          "He decides to leave early"
        ],
        "correctIndex": 1,
        "explanation": "\"Lee cada palabra del cartel y no se da cuenta de que su clase ya sale de la sala\" — he reads every word of the sign and doesn't notice his class already leaving."
      },
      {
        "type": "multiple-choice",
        "question": "Who helps Bruno while he is lost?",
        "options": [
          "A security guard",
          "A museum guide named Marisol",
          "Another student",
          "His teacher immediately"
        ],
        "correctIndex": 1,
        "explanation": "\"Una guía del museo, llamada Marisol, ve a Bruno solo\" — a museum guide named Marisol sees Bruno alone."
      },
      {
        "type": "multiple-choice",
        "question": "How does Mr. Fernández react when he finds Bruno?",
        "options": [
          "He is angry and ignores him",
          "He hugs him with relief but tells him not to separate from the group",
          "He doesn't notice anything wrong",
          "He sends Bruno home"
        ],
        "correctIndex": 1,
        "explanation": "\"abraza a Bruno con alivio\" and tells him \"¡No puedes separarte del grupo así!\" — he hugs Bruno with relief but also warns him not to wander off from the group."
      }
    ]
  },
  {
    "slug": "lake-house-weekend",
    "level": "A2",
    "number": 75,
    "title": "El fin de semana en la casa del lago",
    "summary": "A girl who is afraid of deep water slowly overcomes her fear with her grandfather's help during a weekend at the lake.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La familia Torres pasa un fin de semana en la casa del lago de sus abuelos. Los dos primos, Sara y Nico, están muy contentos porque pueden nadar y pasear en kayak. Pero Sara tiene un poco de miedo al agua profunda.",
          "El sábado por la mañana, el abuelo saca dos kayaks pequeños del garaje. \"¿Quién quiere ir al lago conmigo?\", pregunta. Nico corre inmediatamente hacia el agua, pero Sara se queda cerca de la casa, mirando el lago desde lejos.",
          "\"¿Qué pasa, Sara?\", pregunta su abuela. Sara explica que tiene miedo del agua profunda porque no sabe nadar muy bien. Su abuela la abraza y le dice: \"No tienes que hacerlo hoy. Podemos caminar por la orilla del lago.\"",
          "Sara y su abuela caminan por la orilla mientras Nico y el abuelo reman en los kayaks. Sara observa cómo su primo se divierte en el agua, y poco a poco empieza a sentir curiosidad en lugar de miedo.",
          "Por la tarde, el abuelo le ofrece a Sara un chaleco salvavidas especial. \"Este chaleco te ayuda a flotar. Podemos empezar en la parte del lago donde el agua no es profunda\", dice. Sara piensa un momento y decide intentarlo.",
          "Con el chaleco puesto, Sara entra al agua poco a poco, primero hasta las rodillas y después hasta la cintura. El abuelo está a su lado todo el tiempo. Al principio, Sara está muy tensa, pero después de unos minutos empieza a relajarse.",
          "Nico rema hasta donde está Sara y le ofrece subir a su kayak por un momento. Sara se sube con cuidado y los dos primos reman juntos cerca de la orilla. Sara sonríe y dice: \"¡Esto no es tan malo!\"",
          "El domingo, antes de regresar a casa, Sara nada un poco más lejos con su chaleco salvavidas, sin ayuda de nadie. Su abuela la aplaude desde la orilla. \"Estoy muy orgullosa de ti\", dice. Sara se siente valiente y ya no tiene tanto miedo del lago."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why is Sara afraid at the beginning?",
        "options": [
          "She doesn't like her cousin",
          "She is scared of deep water because she doesn't swim well",
          "She is afraid of the kayaks",
          "She dislikes the lake house"
        ],
        "correctIndex": 1,
        "explanation": "\"tiene miedo del agua profunda porque no sabe nadar muy bien\" — she is afraid of deep water because she doesn't swim very well."
      },
      {
        "type": "multiple-choice",
        "question": "What does grandpa give Sara to help her feel safer?",
        "options": [
          "A kayak of her own",
          "A life jacket",
          "Swimming goggles",
          "A pool float"
        ],
        "correctIndex": 1,
        "explanation": "\"el abuelo le ofrece a Sara un chaleco salvavidas especial\" — grandpa offers Sara a special life jacket."
      },
      {
        "type": "multiple-choice",
        "question": "What does Sara do on Sunday before leaving?",
        "options": [
          "She refuses to go near the water again",
          "She swims a bit farther on her own with the life jacket",
          "She only walks along the shore again",
          "She goes home without trying the water"
        ],
        "correctIndex": 1,
        "explanation": "\"Sara nada un poco más lejos con su chaleco salvavidas, sin ayuda de nadie\" — Sara swims a bit farther with her life jacket, without anyone's help."
      }
    ]
  },
  {
    "slug": "cooking-competition-friends",
    "level": "A2",
    "number": 76,
    "title": "La competencia de cocina",
    "summary": "Two friends compete to make the best dessert for a school fundraiser, but a broken oven turns rivals into teammates.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Cada año, la escuela organiza una competencia de cocina para recaudar dinero para la biblioteca. Los estudiantes preparan postres y los venden en el patio. Este año, Emma y su amigo Leo deciden participar, pero en equipos diferentes.",
          "Emma decide hacer un pastel de chocolate con fresas. Practica la receta tres veces en su casa con la ayuda de su papá. Leo, por su parte, decide hacer galletas de limón, una receta secreta de su abuela.",
          "Los dos amigos hablan sobre la competencia todos los días en la escuela. \"Mi pastel va a ser mejor\", dice Emma, riendo. \"No, mis galletas van a ganar\", responde Leo. Es una competencia amistosa, sin problemas entre ellos.",
          "El día antes de la competencia, Emma tiene un problema grande. El horno de su casa se rompe y no puede terminar su pastel. Está muy preocupada porque no tiene tiempo para comprar otro horno o ir a otra casa.",
          "Leo se entera del problema de Emma por mensaje de texto. Sin pensarlo mucho, decide invitar a Emma a cocinar en su casa. \"Vamos a mi casa a cocinar los dos\", dice Leo.",
          "Emma y Leo pasan la tarde en la cocina de Leo. Preparan el pastel de chocolate y las galletas de limón juntos, ayudándose el uno al otro. Se ríen mucho y también prueban un poco de la masa antes de hornear todo.",
          "El día de la competencia, Emma y Leo llegan con sus dos postres. Muchos estudiantes compran el pastel y las galletas, y todos dicen que están deliciosos. Al final del día, el director anuncia que las galletas de Leo ganan el primer premio.",
          "Emma se alegra de verdad por su amigo. \"Gracias por ayudarme. Con tu ayuda pude terminar mi pastel\", dice Emma. Leo responde: \"Y tú me ayudaste mucho con la masa de las galletas.\" Los dos deciden que el próximo año van a competir juntos, como un solo equipo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why can't Emma finish her cake at home?",
        "options": [
          "She runs out of chocolate",
          "Her oven breaks",
          "She forgets the recipe",
          "Her dad won't help her"
        ],
        "correctIndex": 1,
        "explanation": "\"El horno de su casa se rompe y no puede terminar su pastel\" — her home oven breaks and she can't finish her cake."
      },
      {
        "type": "multiple-choice",
        "question": "What does Leo do when he learns about Emma's problem?",
        "options": [
          "He tells her to give up",
          "He invites her to cook at his house",
          "He buys her a new oven",
          "He enters the contest for her"
        ],
        "correctIndex": 1,
        "explanation": "\"Vamos a mi casa a cocinar los dos\", dice Leo — Leo says let's go to my house to cook together."
      },
      {
        "type": "multiple-choice",
        "question": "Who wins first prize in the competition?",
        "options": [
          "Emma's chocolate cake",
          "Leo's lemon cookies",
          "Neither of them",
          "Both tie for first"
        ],
        "correctIndex": 1,
        "explanation": "\"el director anuncia que las galletas de Leo ganan el primer premio\" — the director announces that Leo's cookies win first prize."
      }
    ]
  },
  {
    "slug": "chess-club-hobby",
    "level": "A2",
    "number": 77,
    "title": "El nuevo pasatiempo: el ajedrez",
    "summary": "A boy learns chess from a neighbor, joins the school club, and handles his first tournament loss with grace.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Iker ve a su vecino, el señor Ortiz, jugar ajedrez en el parque todos los domingos. Un día, Iker se acerca y pregunta: \"¿Qué es ese juego?\" El señor Ortiz sonríe y le explica que es ajedrez, un juego muy antiguo.",
          "\"¿Me puede enseñar?\", pregunta Iker con curiosidad. El señor Ortiz acepta felizmente. Empiezan con las reglas básicas: cómo se mueve cada pieza y cuál es el objetivo del juego. Iker aprende rápido porque le encantan los juegos de estrategia.",
          "Durante las siguientes semanas, Iker practica ajedrez con el señor Ortiz cada domingo en el parque. También compra un libro sobre estrategias de ajedrez y lo lee todas las noches antes de dormir. Poco a poco, empieza a ganar algunas partidas contra su maestro.",
          "En la escuela, Iker descubre que hay un club de ajedrez los martes por la tarde. Decide unirse porque quiere jugar contra más personas. Al principio está nervioso porque los otros miembros del club llevan más tiempo jugando que él.",
          "El club organiza un pequeño torneo entre los estudiantes. Iker juega su primera partida contra una chica llamada Valeria, que es una de las mejores jugadoras del club. Iker juega con cuidado, pero después de cuarenta minutos, pierde la partida.",
          "Al principio, Iker se siente un poco triste por perder. Pero Valeria le dice: \"Jugaste muy bien para ser nuevo. Mira, aquí cometiste un pequeño error.\" Valeria le muestra el error con paciencia, y esto ayuda a Iker a entender mejor el juego.",
          "Iker sigue practicando cada semana, tanto en el parque con el señor Ortiz como en el club de la escuela. Poco a poco, gana más partidas y aprende nuevas estrategias. Sus compañeros del club notan que mejora rápidamente cada mes.",
          "Tres meses después, Iker participa en otro torneo del club y gana su primera partida contra un estudiante mayor. Corre a contarle la noticia al señor Ortiz ese domingo. \"Sabía que ibas a mejorar mucho\", dice el señor Ortiz con orgullo. Iker sonríe: el ajedrez ya es su pasatiempo favorito."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Who first teaches Iker how to play chess?",
        "options": [
          "His teacher",
          "His neighbor, Mr. Ortiz",
          "Valeria",
          "His father"
        ],
        "correctIndex": 1,
        "explanation": "Iker asks his neighbor to teach him: \"¿Me puede enseñar?\" and \"El señor Ortiz acepta felizmente.\""
      },
      {
        "type": "multiple-choice",
        "question": "What happens in Iker's first tournament game?",
        "options": [
          "He wins easily",
          "He loses to Valeria",
          "The game is canceled",
          "He ties with his opponent"
        ],
        "correctIndex": 1,
        "explanation": "\"después de cuarenta minutos, pierde la partida\" — after forty minutes, he loses the game."
      },
      {
        "type": "multiple-choice",
        "question": "How does Valeria react after beating Iker?",
        "options": [
          "She brags about winning",
          "She kindly shows him his mistake",
          "She refuses to talk to him",
          "She tells him to quit chess"
        ],
        "correctIndex": 1,
        "explanation": "\"Valeria le muestra el error con paciencia\" — Valeria patiently shows him the mistake, telling him he played well for being new."
      }
    ]
  },
  {
    "slug": "misunderstanding-friends-resolved",
    "level": "A2",
    "number": 78,
    "title": "El malentendido",
    "summary": "Two best friends stop speaking after one thinks she was ignored, until they discover a phone glitch was to blame.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Nora y Bea son mejores amigas desde hace cinco años. Todos los viernes, se juntan para ver películas en la casa de una de las dos. Pero un viernes, algo extraño pasa entre ellas.",
          "Nora le envía un mensaje a Bea para invitarla a su casa a las cinco de la tarde. Espera toda la tarde, pero Bea nunca llega ni responde el mensaje. Nora se siente triste y un poco enojada.",
          "El lunes en la escuela, Nora ve a Bea en el pasillo, pero no le habla. Bea nota que Nora está distante y le pregunta: \"¿Está todo bien?\" Nora responde con voz seria: \"No fuiste a mi casa el viernes y ni siquiera respondiste mi mensaje.\"",
          "Bea se sorprende mucho. \"¿Qué mensaje? Yo no recibí nada de ti\", dice. Nora no le cree al principio porque piensa que Bea solo busca una excusa. Las dos amigas no se hablan durante toda la semana, y ambas están tristes por la situación.",
          "El sábado, la mamá de Bea encuentra el teléfono viejo de Bea en un cajón. \"Creo que tu teléfono nuevo tiene un problema con los mensajes\", dice. Bea revisa la configuración de su teléfono y descubre que los mensajes de Nora nunca llegaron por un error técnico.",
          "Bea llama a Nora inmediatamente y le explica todo. \"Mi teléfono tenía un problema. Nunca vi tus mensajes, lo prometo\", dice Bea. Nora escucha con atención y se da cuenta de que juzgó a su amiga sin tener toda la información.",
          "\"Siento mucho no haberte creído\", dice Nora. \"Debí preguntarte primero antes de enojarme.\" Bea responde: \"Está bien, yo también entiendo por qué pensaste eso.\" Las dos amigas se ríen un poco, aliviadas de resolver el problema.",
          "El viernes siguiente, Nora y Bea se juntan de nuevo para ver una película, como siempre. Esta vez, las dos deciden llamarse por teléfono en lugar de solo enviar mensajes, para evitar otro malentendido. Su amistad es más fuerte después de este pequeño problema."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why does Nora think Bea ignored her?",
        "options": [
          "Bea said something mean at school",
          "Bea didn't come over or reply to her invitation message",
          "Bea told her she was busy",
          "Bea moved to a new house"
        ],
        "correctIndex": 1,
        "explanation": "\"Bea nunca llega ni responde el mensaje\" — Bea never arrives or responds to the message."
      },
      {
        "type": "multiple-choice",
        "question": "What was the real reason Bea didn't respond?",
        "options": [
          "She was busy with family",
          "Her phone had a technical problem, so the messages never arrived",
          "She was angry at Nora",
          "She forgot about the invitation"
        ],
        "correctIndex": 1,
        "explanation": "\"descubre que los mensajes de Nora nunca llegaron por un error técnico\" — she discovers Nora's messages never arrived due to a technical error."
      },
      {
        "type": "multiple-choice",
        "question": "What do the two friends decide to do differently going forward?",
        "options": [
          "Never text again",
          "Call each other by phone instead of only texting",
          "Stop hanging out on Fridays",
          "Get new phones together"
        ],
        "correctIndex": 1,
        "explanation": "\"las dos deciden llamarse por teléfono en lugar de solo enviar mensajes\" — the two decide to call each other by phone instead of only sending messages."
      }
    ]
  },
  {
    "slug": "parents-birthday-surprise",
    "level": "A2",
    "number": 79,
    "title": "La sorpresa de cumpleaños",
    "summary": "Two siblings secretly plan a surprise birthday party for their overworked mom, despite a small cake disaster.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Los hermanos Dani y Paula quieren organizar una fiesta sorpresa para el cumpleaños de su mamá. Su mamá trabaja mucho y nunca tiene tiempo para celebrar su propio cumpleaños. Los dos hermanos deciden cambiar eso este año.",
          "Primero, hablan en secreto con su papá, quien está muy contento con la idea. \"Podemos invitar a los tíos y a los abuelos\", sugiere Dani. Paula escribe una lista de invitados mientras su papá piensa en cómo mantener a mamá ocupada ese día.",
          "Durante dos semanas, los hermanos planean todo con mucho cuidado. Compran globos y decoraciones cuando su mamá no está en casa. Esconden todo en el garaje para que ella no encuentre nada por accidente.",
          "El día del cumpleaños, el papá lleva a su esposa a comer a un restaurante especial, mientras Dani y Paula preparan la casa con la ayuda de sus abuelos. Cuelgan globos de colores, ponen una mesa larga y hacen un cartel grande que dice \"¡Feliz cumpleaños, mamá!\"",
          "Paula intenta hacer un pastel de vainilla, pero se le olvida poner un ingrediente importante y el pastel no sube bien en el horno. Dani la ayuda a arreglarlo con un poco de crema y frutas encima, y el pastel se ve bonito de todas formas.",
          "A las siete de la tarde, todos los invitados llegan a la casa y se esconden detrás del sofá. Cuando el papá y la mamá entran por la puerta, todos gritan \"¡Sorpresa!\" al mismo tiempo. La mamá se lleva las manos a la cara, sorprendida y emocionada.",
          "\"No puedo creer todo lo que hicieron\", dice la mamá con lágrimas de felicidad. Abraza a Dani y a Paula muy fuerte. Todos cantan la canción de cumpleaños y comen el pastel, que sabe mejor de lo que parece.",
          "Después de la fiesta, la mamá les da las gracias a sus hijos por el esfuerzo y el cariño. \"Este es el mejor cumpleaños que he tenido en años\", dice. Dani y Paula deciden que van a organizar una fiesta sorpresa cada año a partir de ahora."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why do Dani and Paula want to plan the surprise party?",
        "options": [
          "Their mom asked for one",
          "Their mom works a lot and never celebrates her own birthday",
          "It's a family tradition",
          "Their dad forgot her birthday last year"
        ],
        "correctIndex": 1,
        "explanation": "\"Su mamá trabaja mucho y nunca tiene tiempo para celebrar su propio cumpleaños\" — their mom works a lot and never has time to celebrate her own birthday."
      },
      {
        "type": "multiple-choice",
        "question": "What goes wrong with the cake?",
        "options": [
          "It burns completely",
          "Paula forgets an ingredient and it doesn't rise well",
          "It falls on the floor",
          "They run out of time to make it"
        ],
        "correctIndex": 1,
        "explanation": "\"se le olvida poner un ingrediente importante y el pastel no sube bien\" — she forgets to add an important ingredient and the cake doesn't rise well."
      },
      {
        "type": "multiple-choice",
        "question": "How does the family keep mom away while preparing?",
        "options": [
          "They send her shopping",
          "Dad takes her to a restaurant",
          "She goes to work",
          "She takes a nap"
        ],
        "correctIndex": 1,
        "explanation": "\"el papá lleva a su esposa a comer a un restaurante especial\" — dad takes his wife to eat at a special restaurant."
      }
    ]
  },
  {
    "slug": "rainy-vacation-day",
    "level": "A2",
    "number": 80,
    "title": "El día de lluvia en la playa",
    "summary": "A family's first beach vacation day is ruined by rain, so they invent an indoor day of games, pizza, and a movie instead.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La familia Vega está de vacaciones en un pequeño pueblo junto a la playa. Los niños, Rafael e Isabel, esperan todo el año para nadar en el mar y construir castillos de arena. Pero el primer día de las vacaciones, empieza a llover mucho.",
          "Rafael mira por la ventana con cara triste. \"No podemos ir a la playa\", dice. Isabel también está desanimada porque planeaba jugar al vóleibol con otros niños del hotel. Sus padres ven a los dos niños tristes y deciden hacer algo diferente.",
          "\"Si no podemos ir afuera, vamos a tener un día de juegos aquí dentro\", dice su papá con una sonrisa grande. Saca una baraja de cartas y un juego de mesa que trajo por si acaso. Los niños se animan un poco al escuchar la idea.",
          "Primero, la familia juega varias partidas de un juego de mesa sobre piratas. Isabel gana dos veces y celebra con un baile chistoso. Rafael se enoja un poco al principio, pero después se ríe también porque el baile de su hermana es muy gracioso.",
          "Después de los juegos, la mamá propone cocinar algo especial en la pequeña cocina del hotel. Los cuatro preparan pizza casera con ingredientes que compraron en el mercado el día anterior. Isabel pone demasiado queso, y todos se ríen de su pizza gigante.",
          "Por la tarde, la lluvia sigue muy fuerte, así que la familia decide ver una película en la habitación del hotel usando la computadora del papá. Todos se sientan juntos en la cama grande, comen la pizza y ven una película de aventuras.",
          "Cuando termina la película, Rafael dice: \"Este día no fue tan malo como pensaba.\" Isabel está de acuerdo. \"Me divertí mucho, aunque no fuimos a la playa\", dice. Los padres se miran felices porque el plan improvisado funcionó muy bien.",
          "Al día siguiente, el sol sale y la familia finalmente va a la playa. Nadan en el mar y construyen un castillo de arena enorme. Pero esa noche, en la cena, todos hablan sobre el día de lluvia como uno de los mejores recuerdos del viaje."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What ruins the family's original beach plans?",
        "options": [
          "The car breaks down",
          "It rains all day",
          "The hotel closes",
          "They lose their swimsuits"
        ],
        "correctIndex": 1,
        "explanation": "\"empieza a llover mucho\" — it starts to rain a lot on the first day."
      },
      {
        "type": "multiple-choice",
        "question": "What do they cook together in the hotel kitchen?",
        "options": [
          "Tacos",
          "Homemade pizza",
          "A birthday cake",
          "Soup"
        ],
        "correctIndex": 1,
        "explanation": "\"Los cuatro preparan pizza casera\" — the four of them prepare homemade pizza."
      },
      {
        "type": "multiple-choice",
        "question": "How do the kids feel about the rainy day by the end?",
        "options": [
          "They are still upset about it",
          "They think it was one of the best memories of the trip",
          "They want to leave the vacation early",
          "They forget about it quickly"
        ],
        "correctIndex": 1,
        "explanation": "\"todos hablan sobre el día de lluvia como uno de los mejores recuerdos del viaje\" — everyone talks about the rainy day as one of the best memories of the trip."
      }
    ]
  },
  {
    "slug": "pets-first-vet-visit",
    "level": "A2",
    "number": 81,
    "title": "La primera visita al veterinario",
    "summary": "A girl feels nervous taking her new kitten for its first checkup, but learns the visit helps keep her pet healthy.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Martina recibe una gatita nueva de regalo de sus papás. La gatita es gris con ojos verdes, y Martina decide llamarla Luna. Desde el primer día, Luna duerme en la cama de Martina y juega con una pelota de lana por toda la casa.",
          "Una semana después, la mamá de Martina dice que Luna necesita ir al veterinario para un chequeo. Martina se pone nerviosa porque nunca ha llevado a un animal al doctor. \"¿Le va a doler algo a Luna?\", pregunta con preocupación.",
          "Su mamá le explica que el veterinario solo va a revisar que Luna esté sana y le va a poner unas vacunas importantes. \"Las vacunas protegen a Luna de enfermedades\", dice su mamá. \"Es normal sentir un poco de miedo, pero es algo bueno para ella.\"",
          "El día de la cita, Martina pone a Luna en una caja de transporte especial. Luna maúlla mucho durante el viaje en carro porque no le gusta estar encerrada. Martina habla con ella suavemente todo el camino para calmarla.",
          "En la clínica veterinaria, hay otros animales esperando: un perro grande, dos gatos y un conejo. Luna se esconde en el fondo de la caja, asustada por los ruidos. Martina la acaricia a través de la puerta de la caja y le dice que todo va a estar bien.",
          "Cuando llega su turno, la veterinaria, la doctora Ríos, examina a Luna con mucho cuidado. Revisa sus ojos, sus oídos y su corazón con un instrumento especial. \"Luna está muy sana\", dice la doctora Ríos con una sonrisa.",
          "Después, la doctora le pone dos vacunas pequeñas a Luna. La gatita maúlla un poco, pero no parece sentir mucho dolor. Martina la sostiene con cuidado durante todo el proceso y le habla con voz dulce.",
          "Al final de la visita, la doctora le da a Martina algunos consejos sobre cómo cuidar a Luna. Martina se siente orgullosa porque ayudó a su gatita durante una experiencia difícil. En el camino de regreso a casa, Luna ya está más tranquila, y Martina promete llevarla al veterinario cada año sin miedo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why is Martina nervous before the vet visit?",
        "options": [
          "Luna is very sick",
          "She has never taken an animal to the doctor before",
          "The vet clinic is far away",
          "Luna doesn't like her mom"
        ],
        "correctIndex": 1,
        "explanation": "\"se pone nerviosa porque nunca ha llevado a un animal al doctor\" — she gets nervous because she has never taken an animal to the doctor."
      },
      {
        "type": "multiple-choice",
        "question": "What does the vet do besides examine Luna?",
        "options": [
          "Gives her a haircut",
          "Gives her two vaccines",
          "Takes her home for a night",
          "Puts her on a diet"
        ],
        "correctIndex": 1,
        "explanation": "\"la doctora le pone dos vacunas pequeñas a Luna\" — the doctor gives Luna two small vaccines."
      },
      {
        "type": "multiple-choice",
        "question": "How does Martina help Luna during the visit?",
        "options": [
          "She leaves the room",
          "She talks to her softly and holds her carefully",
          "She gives her treats constantly",
          "She lets another kid hold her"
        ],
        "correctIndex": 1,
        "explanation": "\"Martina la sostiene con cuidado... y le habla con voz dulce\" — Martina holds her carefully and speaks to her in a sweet voice."
      }
    ]
  },
  {
    "slug": "neighborhood-clean-up-day",
    "level": "A2",
    "number": 82,
    "title": "El día de limpieza del barrio",
    "summary": "Three friends organize a neighborhood clean-up and uncover a hidden corner of the park nobody knew was there.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "El parque del barrio de Teo está lleno de basura desde hace meses. Botellas de plástico, papeles y bolsas cubren el césped donde antes los niños jugaban fútbol. Teo y sus amigos, Yolanda y Simón, están tristes por el estado del parque.",
          "\"Deberíamos hacer algo\", dice Yolanda un día después de la escuela. Los tres amigos deciden organizar un día de limpieza para todo el barrio. Hacen carteles con marcadores de colores e invitan a los vecinos a participar el sábado siguiente.",
          "Al principio, Teo tiene miedo de que nadie llegue al evento. Pasa toda la semana poniendo carteles en las puertas de las casas cercanas. También le pide ayuda a la señora del supermercado, quien acepta donar bolsas de basura y guantes para los voluntarios.",
          "El sábado por la mañana, Teo, Yolanda y Simón llegan al parque temprano con nervios. Poco a poco, empiezan a llegar vecinos: familias con niños, una pareja de ancianos y hasta el dueño de la panadería con café gratis para todos.",
          "Todos trabajan juntos durante tres horas. Recogen botellas, papeles y bolsas plásticas del césped y de debajo de los árboles. Los niños más pequeños ayudan a poner la basura en bolsas grandes, mientras los adultos cargan las bolsas hasta los camiones de basura.",
          "Durante la limpieza, encuentran una parte del parque que nadie usaba porque estaba cubierta de plantas y basura. Después de limpiarla, descubren un pequeño espacio con bancos de madera, perfecto para sentarse y descansar. \"¡No sabía que esto estaba aquí!\", dice Simón sorprendido.",
          "Al final del día, el parque se ve completamente diferente. El césped está limpio, los bancos están listos para usarse, y todos los vecinos están orgullosos de su trabajo. El dueño de la panadería trae más café y pan para celebrar.",
          "Esa tarde, Teo mira el parque limpio con una sonrisa enorme. \"Hicimos esto entre todos\", dice a sus amigos. Yolanda propone organizar una limpieza cada tres meses para mantener el parque bonito, y todos los vecinos presentes están de acuerdo con la idea."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why do the friends organize the clean-up day?",
        "options": [
          "The park is getting a new playground",
          "The neighborhood park is full of trash",
          "The school asked them to",
          "They want to earn money"
        ],
        "correctIndex": 1,
        "explanation": "\"El parque del barrio de Teo está lleno de basura desde hace meses\" — the neighborhood park has been full of trash for months."
      },
      {
        "type": "multiple-choice",
        "question": "Who donates bags and gloves for the volunteers?",
        "options": [
          "The school",
          "The supermarket lady",
          "The city government",
          "The bakery owner"
        ],
        "correctIndex": 1,
        "explanation": "\"la señora del supermercado... acepta donar bolsas de basura y guantes\" — the supermarket lady agrees to donate trash bags and gloves."
      },
      {
        "type": "multiple-choice",
        "question": "What do they discover while cleaning the park?",
        "options": [
          "An old bicycle",
          "A hidden area with wooden benches",
          "A lost dog",
          "A small pond"
        ],
        "correctIndex": 1,
        "explanation": "\"descubren un pequeño espacio con bancos de madera\" — they discover a small space with wooden benches, previously covered by plants and trash."
      }
    ]
  },
  {
    "slug": "school-play-rehearsal",
    "level": "A2",
    "number": 83,
    "title": "El ensayo de la obra de teatro",
    "summary": "A girl with the lead role in her school play forgets her lines at a rehearsal, but practice and a friend's help save opening night.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La escuela de Alicia prepara una obra de teatro sobre un reino mágico. Alicia consigue el papel principal: una princesa valiente que salva su reino. Al principio, está muy emocionada, pero después empieza a sentir miedo de olvidar su texto.",
          "Los ensayos empiezan tres semanas antes de la función. Cada tarde, los estudiantes practican en el auditorio de la escuela. Alicia lee su guion muchas veces en casa, pero cuando está en el escenario, se pone nerviosa y olvida las palabras.",
          "Durante un ensayo importante, Alicia olvida completamente una parte larga de su diálogo. Se queda parada en silencio frente a sus compañeros, sin saber qué decir. Algunos estudiantes se ríen un poco, y Alicia siente ganas de llorar.",
          "El profesor de teatro, el señor Cabrera, para el ensayo y habla con Alicia en privado. \"A todos nos pasa esto al principio\", le dice con calma. \"Vamos a practicar tu parte más despacio, paso a paso.\" Alicia respira profundo y decide seguir intentándolo.",
          "Su amigo Diego, que también actúa en la obra, le ofrece ayuda. Todas las tardes después de los ensayos, los dos practican el texto de Alicia en el patio de la escuela. Diego actúa como los otros personajes para ayudarla a recordar cuándo debe hablar.",
          "Poco a poco, Alicia mejora mucho. Empieza a recordar su texto sin mirar el guion y se mueve por el escenario con más confianza. El señor Cabrera nota el cambio y le dice: \"Estás lista para la función.\"",
          "La noche de la función, el auditorio está lleno de padres y estudiantes. Alicia espera detrás del telón con el corazón acelerado, pero también recuerda las palabras de Diego: \"Tú puedes hacerlo, solo respira.\" Cuando sale al escenario, se siente más tranquila de lo que esperaba.",
          "Alicia actúa toda la obra sin olvidar ni una sola frase. Al final, el público aplaude fuerte y ella hace una reverencia con una sonrisa enorme. Después de la función, abraza a Diego. \"Gracias por ayudarme tanto\", dice Alicia, feliz y orgullosa de sí misma."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What role does Alicia get in the play?",
        "options": [
          "A talking tree",
          "The lead role of a princess",
          "The narrator",
          "A background dancer"
        ],
        "correctIndex": 1,
        "explanation": "\"Alicia consigue el papel principal: una princesa valiente\" — Alicia gets the main role: a brave princess."
      },
      {
        "type": "multiple-choice",
        "question": "What happens during an important rehearsal?",
        "options": [
          "She trips on the stage",
          "She forgets a long part of her dialogue",
          "She arrives late",
          "She loses her costume"
        ],
        "correctIndex": 1,
        "explanation": "\"Alicia olvida completamente una parte larga de su diálogo\" — Alicia completely forgets a long part of her dialogue."
      },
      {
        "type": "multiple-choice",
        "question": "Who helps Alicia practice her lines after rehearsals?",
        "options": [
          "The teacher, Mr. Cabrera",
          "Her friend Diego",
          "Her parents",
          "Nobody, she practices alone"
        ],
        "correctIndex": 1,
        "explanation": "\"los dos practican el texto de Alicia en el patio de la escuela\" — Diego and Alicia practice her lines together in the school yard."
      }
    ]
  },
  {
    "slug": "grandmother-teaches-knitting",
    "level": "A2",
    "number": 84,
    "title": "Mi abuela me enseña a tejer",
    "summary": "A girl spending the summer with her grandmother learns to knit, overcoming frustration to finish a scarf for her mom.",
    "duration": "5 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Valeria pasa el verano en la casa de su abuela en el campo. Cada tarde, ve a su abuela sentada en el porche, tejiendo con dos agujas largas y lana de colores. Valeria siempre tiene curiosidad, pero nunca pregunta cómo se hace.",
          "Un día, Valeria finalmente pregunta: \"Abuela, ¿me puedes enseñar a tejer?\" Su abuela sonríe con alegría porque nadie en la familia le ha pedido esto antes. \"Por supuesto, mi amor. Vamos a empezar mañana\", responde.",
          "A la mañana siguiente, la abuela le da a Valeria dos agujas pequeñas y un poco de lana azul. \"Primero, tienes que aprender el punto básico\", explica la abuela. Le muestra cómo mover las agujas despacio, paso a paso.",
          "Al principio, es muy difícil para Valeria. Sus manos no se mueven de la manera correcta, y la lana se enreda varias veces. Se frustra y quiere dejar de intentarlo. \"No puedo hacerlo\", dice, tirando las agujas al sofá.",
          "Su abuela la mira con paciencia y dice: \"Cuando yo aprendí, también cometí muchos errores. Necesitas práctica, no perfección.\" Valeria recoge las agujas de nuevo y sigue practicando, aunque las primeras filas de su tejido no son perfectas.",
          "Durante las siguientes semanas, Valeria practica todos los días con su abuela. Poco a poco, sus manos se mueven más rápido y con más seguridad. Un día, se da cuenta de que puede tejer sin mirar constantemente sus manos.",
          "Al final del verano, Valeria termina su primer proyecto: una bufanda pequeña de color azul con algunos errores, pero hecha con mucho amor. Decide dársela a su mamá como regalo cuando regrese a casa.",
          "Cuando Valeria le muestra la bufanda a su mamá, ella se emociona mucho. \"¡La hiciste tú misma!\", dice, abrazándola fuerte. Valeria explica que su abuela le enseñó pacientemente durante todo el verano. Desde ese día, Valeria sigue tejiendo cada vez que visita a su abuela, y ya sabe hacer bufandas mucho mejores."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What does Valeria ask her grandmother to teach her?",
        "options": [
          "Cooking",
          "Knitting",
          "Gardening",
          "Painting"
        ],
        "correctIndex": 1,
        "explanation": "\"Abuela, ¿me puedes enseñar a tejer?\" — Valeria asks her grandmother to teach her to knit."
      },
      {
        "type": "multiple-choice",
        "question": "What problem does Valeria have when she first tries?",
        "options": [
          "She has no yarn",
          "Her hands don't move correctly and the yarn gets tangled",
          "She loses the needles",
          "Her grandmother refuses to help"
        ],
        "correctIndex": 1,
        "explanation": "\"Sus manos no se mueven de la manera correcta, y la lana se enreda varias veces\" — her hands don't move the right way and the yarn tangles several times."
      },
      {
        "type": "multiple-choice",
        "question": "What does Valeria make by the end of the summer?",
        "options": [
          "A sweater for herself",
          "A small blue scarf she gives to her mom",
          "A blanket for her grandmother",
          "A hat for her cousin"
        ],
        "correctIndex": 1,
        "explanation": "\"una bufanda pequeña de color azul... Decide dársela a su mamá como regalo\" — a small blue scarf, which she decides to give to her mom as a gift."
      }
    ]
  },
  {
    "slug": "lemonade-stand-business",
    "level": "A2",
    "number": 85,
    "title": "El puesto de limonada",
    "summary": "A boy and his sister set up a lemonade stand to save for a new bicycle, learning the basics of running a small business.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Óscar quiere comprar una bicicleta nueva, pero no tiene suficiente dinero ahorrado. Su hermana Renata tiene una idea: \"¿Por qué no ponemos un puesto de limonada delante de la casa?\" Óscar piensa que es una buena idea y acepta ayudar.",
          "Los dos hermanos hacen una lista de lo que necesitan: limones, azúcar, agua, vasos de papel y una mesa pequeña. Le piden dinero prestado a su mamá para comprar los ingredientes, y prometen devolverlo con las ganancias del negocio.",
          "El sábado por la mañana, Óscar y Renata preparan la limonada en la cocina. Exprimen muchos limones y mezclan el jugo con azúcar y agua fría. Renata prueba la mezcla varias veces hasta que sabe perfecta, ni muy ácida ni muy dulce.",
          "Ponen la mesa delante de su casa con un cartel que dice \"Limonada fría: un dólar el vaso.\" Al principio, no pasa casi nadie por la calle, y los hermanos se preocupan un poco. \"Quizás nadie va a comprar\", dice Óscar con tristeza.",
          "Después de una hora, un vecino que camina con su perro se detiene y compra dos vasos de limonada. \"Está deliciosa\", dice, y les da una moneda extra de propina. Los hermanos se emocionan mucho y deciden gritar \"¡Limonada fría!\" para atraer a más clientes.",
          "Poco a poco, más personas se detienen: unos niños en bicicleta, una señora que va al mercado y hasta el cartero. Renata anota cuánto dinero ganan en un cuaderno pequeño. Al final del día, tienen quince dólares en la caja de dinero.",
          "Al día siguiente, deciden poner el puesto otra vez porque el primer día fue un éxito. Esta vez, agregan galletas caseras para vender junto con la limonada. Ganan todavía más dinero que el día anterior, y Óscar está cada vez más cerca de comprar su bicicleta.",
          "Después de tres fines de semana, Óscar finalmente tiene suficiente dinero para su bicicleta nueva. Le da las gracias a Renata por su idea y por toda su ayuda. \"Fuimos un buen equipo de negocios\", dice Renata, riendo. Los hermanos deciden seguir vendiendo limonada los fines de semana, solo por diversión."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why does Óscar want to earn money?",
        "options": [
          "To buy a video game",
          "To buy a new bicycle",
          "To pay for school supplies",
          "To go on a trip"
        ],
        "correctIndex": 1,
        "explanation": "\"Óscar quiere comprar una bicicleta nueva, pero no tiene suficiente dinero ahorrado\" — Óscar wants to buy a new bicycle but hasn't saved enough money."
      },
      {
        "type": "multiple-choice",
        "question": "What do they add on the second day to sell more?",
        "options": [
          "Ice cream",
          "Homemade cookies",
          "Fruit juice",
          "Sandwiches"
        ],
        "correctIndex": 1,
        "explanation": "\"agregan galletas caseras para vender junto con la limonada\" — they add homemade cookies to sell along with the lemonade."
      },
      {
        "type": "multiple-choice",
        "question": "How long does it take Óscar to save enough money for the bike?",
        "options": [
          "One weekend",
          "Three weekends",
          "A whole summer",
          "One year"
        ],
        "correctIndex": 1,
        "explanation": "\"Después de tres fines de semana, Óscar finalmente tiene suficiente dinero\" — after three weekends, Óscar finally has enough money."
      }
    ]
  },
  {
    "slug": "market-in-new-country",
    "level": "A2",
    "number": 86,
    "title": "El mercado en un país nuevo",
    "summary": "A girl visiting Mexico for the first time discovers a colorful market, tries new foods, and makes an unexpected friend.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La familia Solís viaja a México para visitar a unos parientes. Es el primer viaje de Camila fuera de su país, y todo le parece nuevo y emocionante. Un día, su tía los lleva a un mercado grande y colorido en el centro de la ciudad.",
          "Cuando Camila entra al mercado, ve puestos llenos de frutas de colores que nunca ha probado: mango, guayaba y tamarindo. También hay puestos con telas bordadas, sombreros y artesanías de madera. El mercado tiene mucha gente y muchos ruidos diferentes.",
          "Su tía le explica que en el mercado, a veces se puede negociar el precio de las cosas. \"Si el vendedor dice un precio alto, puedes ofrecer un poco menos\", dice su tía. Camila piensa que es una idea interesante, muy diferente de las tiendas de su país.",
          "En un puesto de artesanías, Camila ve una pequeña muñeca de tela hecha a mano. Le pregunta el precio al vendedor, un señor mayor con una sonrisa amable. El señor le dice un precio, y con la ayuda de su tía, Camila ofrece un poco menos.",
          "El vendedor se ríe y acepta el precio nuevo. \"Tienes buen ojo para el arte\", le dice a Camila. Ella paga con el dinero que trajo de su casa y guarda la muñeca con mucho cuidado en su mochila.",
          "Después, la familia se detiene en un puesto de comida donde una señora prepara tacos frescos. Camila prueba un taco de queso por primera vez y le encanta el sabor. También prueba un jugo de tamarindo, que al principio le parece raro, pero después le gusta mucho.",
          "Mientras comen, Camila conoce a una niña llamada Ximena, la hija de la vendedora de comida. Las dos niñas hablan sobre sus juegos favoritos y descubren que a ambas les gusta dibujar. Ximena le muestra a Camila algunos dibujos que hizo esa mañana.",
          "Antes de irse, Camila le promete a Ximena que va a escribirle cartas cuando regrese a su país. Guarda la dirección en un papel dentro de su mochila, junto a la muñeca de tela. En el camino de regreso a la casa de sus parientes, Camila piensa que este mercado fue la mejor parte de todo el viaje."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What does the aunt teach Camila about shopping at the market?",
        "options": [
          "You must always pay the full listed price",
          "You can negotiate the price of things",
          "Only adults can buy items",
          "The market only accepts exact change"
        ],
        "correctIndex": 1,
        "explanation": "\"en el mercado, a veces se puede negociar el precio de las cosas\" — at the market, you can sometimes negotiate the price of things."
      },
      {
        "type": "multiple-choice",
        "question": "What food does Camila try for the first time?",
        "options": [
          "A cheese taco",
          "A hamburger",
          "Fried chicken",
          "Ice cream"
        ],
        "correctIndex": 0,
        "explanation": "\"Camila prueba un taco de queso por primera vez y le encanta el sabor\" — Camila tries a cheese taco for the first time and loves the taste."
      },
      {
        "type": "multiple-choice",
        "question": "Who does Camila meet at the market, and what do they have in common?",
        "options": [
          "Ximena, who also likes drawing",
          "A boy who also likes soccer",
          "A tourist from her own country",
          "Her cousin, who she hadn't seen in years"
        ],
        "correctIndex": 0,
        "explanation": "Camila meets Ximena and they \"descubren que a ambas les gusta dibujar\" — they discover they both like drawing."
      }
    ]
  },
  {
    "slug": "la-fiesta-de-aniversario-de-los-abuelos",
    "level": "A2",
    "number": 87,
    "title": "La fiesta de aniversario de los abuelos",
    "summary": "A family throws a surprise fiftieth wedding anniversary party for their grandparents.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Los abuelos de Elena, Rosa y Antonio, celebraban cincuenta años de casados. Toda la familia decidió organizar una fiesta sorpresa en el jardín de la casa. Elena y su hermano Pablo ayudaron a preparar todo.",
          "El sábado por la mañana, Elena colgó globos azules y blancos en el jardín. Su mamá cocinó un pastel grande con flores de azúcar. Pablo llamó a todos los primos para invitarlos.",
          "A las cuatro de la tarde, los abuelos llegaron a la casa. Pensaban que iban a comer un almuerzo tranquilo con su hija. Cuando abrieron la puerta del jardín, treinta personas gritaron: \"¡Felicidades!\"",
          "La abuela Rosa se puso muy emocionada y empezó a llorar de alegría. El abuelo Antonio la abrazó y le dio un beso. \"No sabíamos nada de esto\", dijo él con una sonrisa grande.",
          "Durante la fiesta, la familia miró fotos viejas de la boda de los abuelos. En las fotos, Rosa llevaba un vestido blanco muy simple y Antonio tenía el pelo negro. Todos se rieron mucho al ver la ropa antigua.",
          "Elena le dio a su abuela un álbum nuevo con fotos de toda la familia. La abuela lo abrió despacio y miró cada foto con cuidado. \"Este es el mejor regalo\", le dijo a Elena.",
          "Después de comer el pastel, los abuelos bailaron una canción lenta en el centro del jardín. Todos los invitados los miraron y aplaudieron. Fue un momento muy especial para la familia.",
          "Al final de la noche, el abuelo Antonio dio las gracias a todos por venir. Dijo que cincuenta años con Rosa habían pasado muy rápido. La familia prometió celebrar juntos otra fiesta en el futuro."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What were Elena's grandparents celebrating?",
        "options": [
          "Their 50th wedding anniversary",
          "Rosa's birthday",
          "Antonio's retirement",
          "Elena's birthday"
        ],
        "correctIndex": 0,
        "explanation": "The story says they \"celebraban cincuenta años de casados\" (they were celebrating fifty years of marriage), meaning their anniversary."
      },
      {
        "type": "multiple-choice",
        "question": "What did the grandparents think would happen when they arrived at the house?",
        "options": [
          "A surprise party",
          "A quiet lunch with their daughter",
          "A trip to the market",
          "A doctor's appointment"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Pensaban que iban a comer un almuerzo tranquilo con su hija\" (They thought they were going to have a quiet lunch with their daughter)."
      },
      {
        "type": "multiple-choice",
        "question": "What gift did Elena give her grandmother?",
        "options": [
          "A photo album",
          "A new dress",
          "Flowers",
          "A cake"
        ],
        "correctIndex": 0,
        "explanation": "\"Elena le dio a su abuela un álbum nuevo con fotos de toda la familia\" means Elena gave her grandmother a new photo album."
      },
      {
        "type": "multiple-choice",
        "question": "What did the grandparents do after eating the cake?",
        "options": [
          "They opened more presents",
          "They danced a slow song",
          "They went home early",
          "They played games with the kids"
        ],
        "correctIndex": 1,
        "explanation": "\"los abuelos bailaron una canción lenta en el centro del jardín\" states the grandparents danced a slow song in the middle of the garden."
      }
    ]
  },
  {
    "slug": "el-bebe-nuevo-de-la-familia",
    "level": "A2",
    "number": 88,
    "title": "El bebé nuevo de la familia",
    "summary": "A boy meets his newborn cousin and finds a way to help his tired aunt.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Diego tenía ocho años y esperaba con mucha emoción la llegada de su primo nuevo. Su tía Carmen estaba embarazada de nueve meses. Toda la familia hablaba del bebé todos los días.",
          "Un domingo por la mañana, el teléfono sonó muy temprano. Era el tío Luis, y dijo que el bebé había nacido esa noche en el hospital. Toda la familia se puso muy contenta con la noticia.",
          "La familia fue al hospital para conocer al nuevo bebé. Se llamaba Mateo y era muy pequeño. Diego lo miró con los ojos muy abiertos.",
          "\"¿Puedo cargarlo?\" preguntó Diego con cuidado. La tía Carmen le dijo que sí, pero le explicó que debía sentarse primero. Diego se sentó despacio y su tía le puso el bebé en los brazos.",
          "Mateo abrió los ojos y miró a Diego por un momento. Diego sonrió y le habló muy bajito. \"Voy a ser tu primo favorito\", le dijo con una voz suave.",
          "Los primeros días, el bebé lloraba mucho por la noche. La tía Carmen estaba cansada, y Diego decidió ayudarla. Fue a la tienda para comprarle flores y una tarjeta.",
          "Cuando Diego le dio las flores, la tía Carmen se puso muy contenta. \"Eres un primo muy bueno\", le dijo, y lo abrazó fuerte. Diego se sintió muy orgulloso de sí mismo.",
          "Con el tiempo, Mateo creció rápido y empezó a sonreír más. Diego lo visitaba cada fin de semana y jugaba con él. En el futuro, Diego le enseñará a andar en bicicleta."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "How old was Diego?",
        "options": [
          "Six",
          "Eight",
          "Ten",
          "Twelve"
        ],
        "correctIndex": 1,
        "explanation": "The story states \"Diego tenía ocho años\" (Diego was eight years old)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Diego do to help his tired aunt?",
        "options": [
          "He cooked dinner for her",
          "He bought her flowers and a card",
          "He cleaned her house",
          "He babysat all night"
        ],
        "correctIndex": 1,
        "explanation": "\"Fue a la tienda para comprarle flores y una tarjeta\" means he went to the store to buy her flowers and a card."
      },
      {
        "type": "multiple-choice",
        "question": "What did Diego say while holding baby Mateo?",
        "options": [
          "\"You are so small\"",
          "\"I will be your favorite cousin\"",
          "\"Please stop crying\"",
          "\"You look like your mom\""
        ],
        "correctIndex": 1,
        "explanation": "Diego whispered \"Voy a ser tu primo favorito\" (I am going to be your favorite cousin)."
      },
      {
        "type": "multiple-choice",
        "question": "According to the story, what will Diego do in the future?",
        "options": [
          "Move away",
          "Teach Mateo to ride a bike",
          "Become a teacher",
          "Travel to Argentina"
        ],
        "correctIndex": 1,
        "explanation": "The final line says \"En el futuro, Diego le enseñará a andar en bicicleta\" (In the future, Diego will teach him to ride a bike)."
      }
    ]
  },
  {
    "slug": "el-desayuno-sorpresa-para-mama",
    "level": "A2",
    "number": 89,
    "title": "El desayuno sorpresa para mamá",
    "summary": "Two siblings secretly cook their mother a Mother's Day breakfast, with a small kitchen mishap.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Era el Día de las Madres, y Camila y su hermano Tomás querían hacer algo especial para su mamá. Decidieron levantarse muy temprano y preparar el desayuno. Su papá les ayudó a comprar los ingredientes el día anterior.",
          "A las seis de la mañana, Camila se despertó primero y despertó a Tomás en silencio. Se vistieron rápido y bajaron a la cocina sin hacer ruido. Su mamá todavía dormía.",
          "Tomás quería hacer huevos y pan tostado. Camila quería preparar jugo de naranja y fruta. Los dos trabajaron juntos, pero Tomás rompió un plato sin querer.",
          "El ruido del plato despertó a su mamá. Ella bajó las escaleras rápidamente porque pensaba que algo malo pasaba en la cocina.",
          "Cuando su mamá entró en la cocina, vio a sus hijos con jugo de naranja en la ropa y el piso un poco sucio. Camila le dijo: \"¡Sorpresa! Feliz Día de las Madres, mamá.\" Su mamá se rio y los abrazó a los dos.",
          "\"No importa el plato roto\", dijo su mamá. \"Este es el mejor regalo del mundo.\" Se sentaron los tres juntos a la mesa para comer.",
          "El desayuno no era perfecto, pero a su mamá le encantó cada parte. Los huevos estaban un poco quemados, y el jugo era muy dulce. Aun así, su mamá comió todo con una sonrisa grande.",
          "Después de comer, su mamá les dio las gracias por el esfuerzo. Camila y Tomás prometieron hacer el desayuno otra vez el próximo año. Fue una mañana perfecta para toda la familia."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What holiday were Camila and Tomás celebrating?",
        "options": [
          "Father's Day",
          "Mother's Day",
          "Christmas",
          "A birthday"
        ],
        "correctIndex": 1,
        "explanation": "The story begins \"Era el Día de las Madres\" (It was Mother's Day)."
      },
      {
        "type": "multiple-choice",
        "question": "Why did their mom come downstairs quickly?",
        "options": [
          "She smelled smoke",
          "She heard a plate break",
          "The doorbell rang",
          "She heard the kids arguing"
        ],
        "correctIndex": 1,
        "explanation": "\"El ruido del plato despertó a su mamá\" means the noise of the plate woke up their mom."
      },
      {
        "type": "multiple-choice",
        "question": "What happened to the eggs?",
        "options": [
          "They were perfect",
          "They were a little burnt",
          "They were too salty",
          "They were cold"
        ],
        "correctIndex": 1,
        "explanation": "\"Los huevos estaban un poco quemados\" states the eggs were a little burnt."
      },
      {
        "type": "multiple-choice",
        "question": "What did the kids promise to do?",
        "options": [
          "Never cook again",
          "Make breakfast again next year",
          "Buy their mom a gift",
          "Clean the kitchen every day"
        ],
        "correctIndex": 1,
        "explanation": "\"Camila y Tomás prometieron hacer el desayuno otra vez el próximo año\" means they promised to make breakfast again next year."
      }
    ]
  },
  {
    "slug": "la-reunion-familiar-en-el-parque",
    "level": "A2",
    "number": 90,
    "title": "La reunión familiar en el parque",
    "summary": "A big family picnic is nearly ruined by ants until a helpful stranger saves the day.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Cada verano, la familia Ramírez organizaba una gran reunión en el parque central. Este año, invitaron a todos los tíos, primos y abuelos. Prepararon mucha comida: sándwiches, ensaladas y un pastel de chocolate.",
          "El día de la reunión, hacía mucho sol y el parque estaba lleno de gente. La familia puso las mantas debajo de un árbol grande. Pusieron toda la comida sobre una mesa de madera.",
          "Después de jugar fútbol por una hora, todos tenían mucha hambre. Cuando fueron a comer, vieron que cientos de hormigas caminaban por toda la comida. Los niños gritaron y se alejaron de la mesa.",
          "La abuela dijo que ya no había nada que comer. Todos estaban tristes porque perdieron casi toda la comida. Los primos más pequeños empezaron a llorar un poco.",
          "En ese momento, un señor que estaba cerca los escuchó hablar del problema. Se acercó y les dijo: \"Yo vendo comida allí, cerca del lago. Puedo ayudarlos.\" Señaló un pequeño puesto de comida.",
          "El señor les vendió pan, queso y frutas frescas a un precio muy bueno. La familia le dio las gracias muchas veces por su ayuda. Compraron suficiente comida para todos.",
          "Los niños comieron sándwiches nuevos debajo del árbol, lejos de las hormigas. Esta vez, pusieron la comida sobre una manta limpia, no en la mesa. Todos se rieron del problema de las hormigas.",
          "Al final del día, la familia decidió que el próximo año iba a llevar la comida en cajas cerradas. Fue una tarde divertida a pesar del problema. Todos volvieron a casa cansados pero felices."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What ruined most of the family's food?",
        "options": [
          "Rain",
          "Ants",
          "A dog",
          "The heat"
        ],
        "correctIndex": 1,
        "explanation": "\"cientos de hormigas caminaban por toda la comida\" tells us hundreds of ants were walking all over the food."
      },
      {
        "type": "multiple-choice",
        "question": "Who helped the family after the food problem?",
        "options": [
          "A park ranger",
          "A man selling food nearby",
          "Another relative",
          "A police officer"
        ],
        "correctIndex": 1,
        "explanation": "A stranger said \"Yo vendo comida allí, cerca del lago. Puedo ayudarlos\" (I sell food there, near the lake. I can help you)."
      },
      {
        "type": "multiple-choice",
        "question": "Where did the family eat the second time?",
        "options": [
          "At a restaurant",
          "In their car",
          "Under the tree, away from the ants",
          "At the man's food stand"
        ],
        "correctIndex": 2,
        "explanation": "\"Los niños comieron sándwiches nuevos debajo del árbol, lejos de las hormigas\" means the kids ate new sandwiches under the tree, away from the ants."
      },
      {
        "type": "multiple-choice",
        "question": "What did the family decide to do differently next year?",
        "options": [
          "Not have the reunion",
          "Bring the food in closed boxes",
          "Eat at a restaurant instead",
          "Invite fewer people"
        ],
        "correctIndex": 1,
        "explanation": "The story ends: \"el próximo año iba a llevar la comida en cajas cerradas\" (next year they were going to bring the food in closed boxes)."
      }
    ]
  },
  {
    "slug": "la-visita-del-tio-jose",
    "level": "A2",
    "number": 91,
    "title": "La visita del tío José",
    "summary": "A family prepares an emotional welcome for an uncle visiting from Argentina after many years away.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "El tío José vivía en Argentina desde hacía quince años. Trabajaba allí como ingeniero y casi nunca podía visitar a la familia. Por fin, un mes de julio, José compró un boleto de avión para ver a sus hermanos y sobrinos.",
          "Cuando la familia recibió la noticia, todos se pusieron muy contentos. Los niños, Valentina y Bruno, no conocían a su tío en persona; solo lo veían por videollamada.",
          "La familia limpió la casa y preparó el cuarto de invitados para José. Valentina hizo un cartel grande que decía \"Bienvenido, tío José\" con letras de colores. Bruno la ayudó a enrollarlo para llevarlo al aeropuerto.",
          "El día de la llegada, toda la familia fue al aeropuerto por la tarde. Esperaron cerca de una hora porque el avión llegó tarde. Cuando José finalmente salió, todos corrieron hacia él.",
          "José abrazó a sus hermanos primero y después se arrodilló para saludar a los niños. \"Ustedes son más altos que en las fotos\", dijo con una sonrisa. Valentina le dio el cartel que ella misma pintó.",
          "En casa, la abuela preparó la comida favorita de José: empanadas y arroz con pollo. Todos se sentaron juntos a la mesa y hablaron por horas. José contó historias divertidas de su vida en Argentina.",
          "Durante las dos semanas de visita, José llevó a los niños al zoológico y al cine. Les enseñó palabras nuevas con un acento diferente al de ellos. Bruno decidió que quería visitar Argentina algún día.",
          "El día en que José regresó a su país, todos lloraron un poco en el aeropuerto. José prometió que la próxima visita iba a ser más pronto. La familia esperará su regreso con mucha alegría."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Where did tío José live?",
        "options": [
          "Argentina",
          "Spain",
          "Mexico",
          "Chile"
        ],
        "correctIndex": 0,
        "explanation": "The story opens with \"El tío José vivía en Argentina desde hacía quince años\" (Uncle José had lived in Argentina for fifteen years)."
      },
      {
        "type": "multiple-choice",
        "question": "How did the children know their uncle before his visit?",
        "options": [
          "They had met him many times",
          "Only through video calls",
          "From photos their dad showed them",
          "They had never heard of him"
        ],
        "correctIndex": 1,
        "explanation": "\"no conocían a su tío en persona; solo lo veían por videollamada\" means they didn't know their uncle in person, only through video calls."
      },
      {
        "type": "multiple-choice",
        "question": "What did José say when he saw the kids at the airport?",
        "options": [
          "\"You are taller than in the photos\"",
          "\"You look just like your mother\"",
          "\"I almost didn't recognize you\"",
          "\"You are much older than I thought\""
        ],
        "correctIndex": 0,
        "explanation": "He said \"Ustedes son más altos que en las fotos\" (You are taller than in the photos)."
      },
      {
        "type": "multiple-choice",
        "question": "What did the grandmother cook for José?",
        "options": [
          "Pizza",
          "His favorite food: empanadas and rice with chicken",
          "A birthday cake",
          "Fish and vegetables"
        ],
        "correctIndex": 1,
        "explanation": "\"la abuela preparó la comida favorita de José: empanadas y arroz con pollo\" describes grandma making José's favorite food: empanadas and chicken with rice."
      }
    ]
  },
  {
    "slug": "la-boda-de-mi-prima",
    "level": "A2",
    "number": 92,
    "title": "La boda de mi prima",
    "summary": "A girl serves as flower girl at her cousin's wedding and worries about tripping in front of everyone.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Mi prima Valeria se casaba con su novio Andrés en junio, y yo estaba muy emocionada. Valeria me pidió ser la niña de las flores en la boda. Nunca antes había hecho algo tan importante en una fiesta.",
          "Dos semanas antes de la boda, fui con mi mamá a comprar mi vestido. Elegimos un vestido rosado con una cinta blanca en la cintura. Me quedaba un poco largo, así que una costurera lo arregló.",
          "La noche antes de la boda, no pude dormir bien porque estaba nerviosa. Pensaba en caminar por el pasillo delante de cien personas. Tenía miedo de tropezar con el vestido.",
          "El día de la boda, mi tía me ayudó a peinarme y me puso flores pequeñas en el pelo. Me dio una canasta llena de pétalos de rosa. \"Camina despacio y sonríe\", me dijo con cariño.",
          "Cuando la música empezó, caminé por el pasillo muy despacio. Tiré los pétalos con las dos manos, como practicamos en casa. Todos los invitados me miraron y sonrieron.",
          "Llegué al frente sin ningún problema, y me senté al lado de mi mamá. Valeria entró después, más bonita que nunca, con un vestido blanco largo. Andrés la miraba con los ojos llenos de lágrimas.",
          "Durante la fiesta, bailé mucho con mis primos y comí un pedazo enorme de pastel. Valeria me buscó y me dio las gracias por hacer todo tan bien. \"Fuiste la mejor niña de las flores\", me dijo.",
          "Esa noche, volví a casa muy cansada pero feliz. Guardé unos pétalos de rosa en una caja como recuerdo. Fue uno de los días más especiales de mi vida."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What role did the narrator have in the wedding?",
        "options": [
          "Bridesmaid",
          "Flower girl",
          "Singer",
          "Photographer"
        ],
        "correctIndex": 1,
        "explanation": "\"Valeria me pidió ser la niña de las flores en la boda\" means Valeria asked her to be the flower girl at the wedding."
      },
      {
        "type": "multiple-choice",
        "question": "What worried the narrator the night before the wedding?",
        "options": [
          "Forgetting the vows",
          "Tripping in her dress in front of everyone",
          "Losing the flowers",
          "Being late"
        ],
        "correctIndex": 1,
        "explanation": "\"Tenía miedo de tropezar con el vestido\" means she was afraid of tripping in her dress."
      },
      {
        "type": "multiple-choice",
        "question": "What did the aunt tell the narrator to do while walking?",
        "options": [
          "Run fast",
          "Walk slowly and smile",
          "Sing a song",
          "Hold her mom's hand"
        ],
        "correctIndex": 1,
        "explanation": "Her aunt said \"Camina despacio y sonríe\" (Walk slowly and smile)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Valeria tell the narrator after the ceremony?",
        "options": [
          "\"You were the best flower girl\"",
          "\"You should be a bridesmaid next time\"",
          "\"You dropped too many petals\"",
          "\"I didn't see you walk in\""
        ],
        "correctIndex": 0,
        "explanation": "Valeria said \"Fuiste la mejor niña de las flores\" (You were the best flower girl)."
      }
    ]
  },
  {
    "slug": "el-dolor-de-estomago",
    "level": "A2",
    "number": 93,
    "title": "El dolor de estómago",
    "summary": "A boy eats too much cake at a party and learns a lesson about moderation after a trip to the doctor.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "En la fiesta de cumpleaños de su amigo Iván, Samuel comió tres pedazos de pastel de chocolate. También comió muchos dulces y tomó dos vasos de refresco. Nadie le dijo que parara.",
          "Esa noche, Samuel empezó a sentir un dolor fuerte en el estómago. Se acostó en la cama, pero el dolor no desaparecía. Fue a la habitación de sus papás y les dijo que se sentía muy mal.",
          "Su mamá le tocó la frente y vio que no tenía fiebre. \"Creo que comiste demasiado dulce\", le dijo con calma. Aun así, decidieron llevarlo al médico por la mañana, porque el dolor era muy fuerte.",
          "En el consultorio, la doctora le preguntó a Samuel qué comió en la fiesta. Él le contó todo, un poco avergonzado. La doctora sonrió y le explicó que su estómago necesitaba descansar.",
          "\"No es nada serio\", dijo la doctora. \"Solo debes comer menos azúcar por unos días.\" Le recomendó tomar mucha agua y comer cosas suaves, como arroz y plátano.",
          "Samuel siguió los consejos de la doctora durante toda la semana. Comió sopa, arroz y frutas, y evitó los dulces por completo. Poco a poco, el dolor de estómago desapareció.",
          "La próxima vez que fue a una fiesta, Samuel recordó lo que pasó. Comió solo un pedazo de pastel y tomó agua en vez de refresco. Se sintió mucho mejor al día siguiente.",
          "Ahora, Samuel siempre piensa antes de comer demasiado dulce. Les explica a sus amigos por qué es importante comer con moderación. Aprendió una lección importante sobre cuidar su cuerpo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What did Samuel eat too much of at the party?",
        "options": [
          "Pizza",
          "Cake and candy",
          "Ice cream",
          "Fruit"
        ],
        "correctIndex": 1,
        "explanation": "\"Samuel comió tres pedazos de pastel de chocolate. También comió muchos dulces\" shows he ate three pieces of cake and lots of candy."
      },
      {
        "type": "multiple-choice",
        "question": "What did the doctor say was the problem?",
        "options": [
          "A serious infection",
          "Too much sugar",
          "A broken bone",
          "An allergy"
        ],
        "correctIndex": 1,
        "explanation": "The doctor said \"Solo debes comer menos azúcar por unos días\" (You just need to eat less sugar for a few days), so the problem was too much sugar."
      },
      {
        "type": "multiple-choice",
        "question": "What foods did the doctor recommend?",
        "options": [
          "Only water",
          "Rice and banana",
          "More cake",
          "Spicy food"
        ],
        "correctIndex": 1,
        "explanation": "The doctor recommended \"comer cosas suaves, como arroz y plátano\" (eating soft things, like rice and banana)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Samuel do differently at the next party?",
        "options": [
          "He didn't eat anything",
          "He ate only one piece of cake and drank water",
          "He left early",
          "He brought his own food"
        ],
        "correctIndex": 1,
        "explanation": "\"Comió solo un pedazo de pastel y tomó agua en vez de refresco\" means he ate only one piece of cake and drank water instead of soda."
      }
    ]
  },
  {
    "slug": "el-tobillo-torcido",
    "level": "A2",
    "number": 94,
    "title": "El tobillo torcido",
    "summary": "A girl sprains her ankle skateboarding at the park and has to adjust to using crutches for weeks.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "A Lucía le encantaba andar en patineta en el parque cerca de su casa. Practicaba todos los días después de la escuela con sus amigos. Un sábado, intentó un truco nuevo que vio en un video.",
          "Cuando saltó con la patineta, perdió el equilibrio y cayó al suelo. Sintió un dolor muy fuerte en el tobillo derecho. No podía pararse sin ayuda.",
          "Sus amigos corrieron a buscar a la mamá de Lucía, que estaba sentada en un banco cerca. Ella vio el tobillo hinchado de su hija y decidió llevarla al hospital inmediatamente. Lucía lloraba un poco por el dolor.",
          "En el hospital, un doctor le tomó una radiografía del pie. Le explicó que el tobillo no estaba roto, pero sí estaba torcido. \"Vas a necesitar muletas por dos semanas\", le dijo el doctor.",
          "Al principio, caminar con muletas era muy difícil para Lucía. Se caía a veces y sus brazos se cansaban rápido. Su hermano mayor le enseñó a moverse mejor por la casa.",
          "Durante esas dos semanas, Lucía no pudo ir al parque ni andar en patineta. Sus amigos la visitaban después de la escuela y le contaban las noticias. Le trajeron su tarea todos los días.",
          "Poco a poco, el tobillo mejoró y el dolor desapareció. Cuando volvió al doctor, él le dijo que ya podía caminar sin muletas. Lucía se sintió muy feliz de recuperar su libertad.",
          "Ahora, Lucía todavía anda en patineta, pero es más cuidadosa que antes. Siempre usa protectores para las rodillas y los codos. Aprendió que la seguridad es más importante que la velocidad."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What was Lucía doing when she got hurt?",
        "options": [
          "Riding a bike",
          "Skateboarding",
          "Playing soccer",
          "Running"
        ],
        "correctIndex": 1,
        "explanation": "The story says \"A Lucía le encantaba andar en patineta\" (Lucía loved skateboarding), and she got hurt trying a new trick."
      },
      {
        "type": "multiple-choice",
        "question": "What did the doctor say about her ankle?",
        "options": [
          "It was broken",
          "It was sprained, not broken",
          "Nothing was wrong with it",
          "It needed surgery"
        ],
        "correctIndex": 1,
        "explanation": "The doctor explained that \"el tobillo no estaba roto, pero sí estaba torcido\" (the ankle wasn't broken, but it was sprained)."
      },
      {
        "type": "multiple-choice",
        "question": "How long did Lucía need crutches?",
        "options": [
          "One week",
          "Two weeks",
          "One month",
          "Three days"
        ],
        "correctIndex": 1,
        "explanation": "The doctor told her \"Vas a necesitar muletas por dos semanas\" (You are going to need crutches for two weeks)."
      },
      {
        "type": "multiple-choice",
        "question": "What lesson did Lucía learn by the end of the story?",
        "options": [
          "Skateboarding is too dangerous to continue",
          "Safety is more important than speed",
          "She should quit skateboarding forever",
          "She only needs a helmet"
        ],
        "correctIndex": 1,
        "explanation": "The final line says she learned that \"la seguridad es más importante que la velocidad\" (safety is more important than speed)."
      }
    ]
  },
  {
    "slug": "la-gripe-de-marco",
    "level": "A2",
    "number": 95,
    "title": "La gripe de Marco",
    "summary": "A boy comes down with the flu and has to miss his cousin's birthday party, but his grandmother's care makes him feel better.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Marco se despertó un lunes con dolor de cabeza y mucho frío. Se levantó de la cama, pero las piernas le temblaban un poco. Fue a la cocina y le dijo a su mamá que no se sentía bien.",
          "Su mamá le puso una mano en la frente y sintió que tenía mucha fiebre. Le tomó la temperatura con un termómetro: treinta y nueve grados. \"Tienes gripe\", le dijo. \"Hoy no vas a la escuela.\"",
          "El problema era que esa tarde, la fiesta de cumpleaños de su primo Bruno era en el club del barrio. Marco esperaba esa fiesta desde hacía semanas.",
          "Marco le pidió a su mamá ir a la fiesta, pero ella le explicó que necesitaba descansar. \"Si vas así, puedes contagiar a tus primos\", le dijo con cariño. Marco se puso triste, pero entendió la razón.",
          "Su abuela llegó por la tarde para cuidarlo mientras sus papás trabajaban. Le preparó una sopa caliente de pollo y le trajo té con miel y limón. También le puso una manta suave sobre las piernas.",
          "Bruno lo llamó por teléfono desde la fiesta para contarle todo. Le dijo que había guardado un pedazo de pastel para él. Marco se rio un poco, aunque todavía se sentía mal.",
          "Al día siguiente, Marco se sintió mucho mejor gracias al descanso y la sopa de su abuela. La fiebre bajó y pudo comer normalmente otra vez. Su abuela le dijo que el cuerpo necesita tiempo para curarse.",
          "El fin de semana, Bruno visitó a Marco y le trajo el pedazo de pastel prometido. Los dos primos comieron juntos y hablaron de la fiesta. Marco dijo que esperaba no perderse la próxima fiesta."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why couldn't Marco go to school?",
        "options": [
          "He was on vacation",
          "He had the flu",
          "He was grounded",
          "The school was closed"
        ],
        "correctIndex": 1,
        "explanation": "His mom said \"Tienes gripe... Hoy no vas a la escuela\" (You have the flu... today you're not going to school)."
      },
      {
        "type": "multiple-choice",
        "question": "What event did Marco miss?",
        "options": [
          "A soccer game",
          "His cousin Bruno's birthday party",
          "A school trip",
          "A family dinner"
        ],
        "correctIndex": 1,
        "explanation": "The story mentions \"la fiesta de cumpleaños de su primo Bruno\" (his cousin Bruno's birthday party) that Marco missed."
      },
      {
        "type": "multiple-choice",
        "question": "What did his grandmother make for him?",
        "options": [
          "A sandwich",
          "Hot chicken soup",
          "A cake",
          "Ice cream"
        ],
        "correctIndex": 1,
        "explanation": "\"Le preparó una sopa caliente de pollo\" means she made him hot chicken soup."
      },
      {
        "type": "multiple-choice",
        "question": "What did Bruno save for Marco?",
        "options": [
          "A gift",
          "A piece of cake",
          "Photos from the party",
          "A video game"
        ],
        "correctIndex": 1,
        "explanation": "Bruno told Marco \"había guardado un pedazo de pastel para él\" (he had saved a piece of cake for him)."
      }
    ]
  },
  {
    "slug": "la-alergia-nueva",
    "level": "A2",
    "number": 96,
    "title": "La alergia nueva",
    "summary": "A girl discovers she has a food allergy after trying shrimp for the first time at a family dinner.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "En la cena de Navidad, la abuela de Paula preparó un plato nuevo con camarones. Paula nunca había comido camarones, así que quería probarlos.",
          "Después de comer unos camarones, Paula sintió que la boca le picaba un poco. Unos minutos después, le salieron manchas rojas en el cuello y los brazos. Le costaba respirar bien.",
          "Su papá vio las manchas y se asustó mucho. \"Vamos al hospital ahora mismo\", dijo, y todos salieron rápido de la casa. En el carro, Paula tenía miedo porque nunca se había sentido así.",
          "En el hospital, un doctor le dio una medicina rápidamente para controlar la reacción. Poco a poco, la picazón desapareció y Paula pudo respirar mejor. El doctor le explicó que era alérgica a los mariscos.",
          "\"Debes evitar los camarones y otros mariscos para siempre\", le dijo el doctor. También le dio una tarjeta con información sobre su alergia, para llevarla siempre. Sus papás escucharon todo con mucha atención.",
          "De vuelta en casa, la abuela se sintió muy mal por lo que pasó. \"No lo sabíamos\", le dijo a Paula, y la abrazó fuerte. Paula le dijo que no era culpa de nadie.",
          "Desde ese día, la familia siempre le pregunta al mesero en los restaurantes si la comida tiene mariscos. Paula aprendió a leer las etiquetas de los alimentos con cuidado. Su mamá guarda la tarjeta del doctor en su bolso siempre.",
          "Ahora, Paula sabe cuidarse mejor y no le tiene miedo a comer cosas nuevas. Solo pregunta primero qué ingredientes tienen. En el futuro, ella misma revisará cada plato antes de probarlo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What food gave Paula an allergic reaction?",
        "options": [
          "Peanuts",
          "Shrimp",
          "Strawberries",
          "Eggs"
        ],
        "correctIndex": 1,
        "explanation": "The story describes \"un plato nuevo con camarones\" (a new dish with shrimp) that caused her reaction."
      },
      {
        "type": "multiple-choice",
        "question": "What symptoms did Paula have?",
        "options": [
          "A stomachache only",
          "Red spots and trouble breathing",
          "A headache",
          "Just a fever"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"le salieron manchas rojas en el cuello y los brazos. Le costaba respirar bien\" (red spots appeared on her neck and arms; she had trouble breathing)."
      },
      {
        "type": "multiple-choice",
        "question": "What did the doctor tell Paula to avoid forever?",
        "options": [
          "Sugar",
          "Shellfish, like shrimp",
          "Dairy",
          "Spicy food"
        ],
        "correctIndex": 1,
        "explanation": "The doctor said \"Debes evitar los camarones y otros mariscos para siempre\" (You must avoid shrimp and other shellfish forever)."
      },
      {
        "type": "multiple-choice",
        "question": "What does the family do now at restaurants?",
        "options": [
          "Order the same dish every time",
          "Ask the waiter if the food has shellfish",
          "Avoid restaurants entirely",
          "Bring their own food"
        ],
        "correctIndex": 1,
        "explanation": "\"la familia siempre le pregunta al mesero en los restaurantes si la comida tiene mariscos\" means the family always asks the waiter if the food has shellfish."
      }
    ]
  },
  {
    "slug": "el-diente-flojo",
    "level": "A2",
    "number": 97,
    "title": "El diente flojo",
    "summary": "A boy is nervous about his first loose tooth and eventually visits the dentist to have it removed.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Un día en la escuela, Andrés sintió algo raro cuando comió una manzana. Uno de sus dientes de abajo se movía un poco. Se tocó el diente con la lengua durante toda la clase.",
          "Cuando llegó a casa, le contó a su mamá sobre el diente flojo. Ella se lo miró con cuidado y le dijo que era normal a su edad. \"Vas a perder varios dientes este año\", le explicó con una sonrisa.",
          "Andrés tenía un poco de miedo de que le doliera mucho al caerse el diente. Su hermana mayor le dijo que a ella no le dolió nada cuando perdió los suyos. Aun así, Andrés estaba nervioso.",
          "Durante una semana, el diente se movió cada vez más. Andrés comía con mucho cuidado para no tocarlo. Por las noches, jugaba con el diente con la lengua sin querer.",
          "Como el diente no se caía solo, sus papás decidieron llevarlo al dentista. En el consultorio, la dentista lo examinó y le dijo que el diente ya estaba muy flojo. \"Esto no va a doler\", le prometió.",
          "La dentista puso un poco de algodón y sacó el diente rápidamente. Andrés sintió solo una pequeña molestia, nada del otro mundo. Se sorprendió de lo fácil que fue todo.",
          "Esa noche, Andrés puso el diente debajo de la almohada, como le contó su abuela. Por la mañana, encontró una moneda en su lugar. Se puso muy contento con la sorpresa.",
          "Ahora, Andrés ya no tiene miedo de perder dientes. Cada vez que siente uno flojo, se lo muestra a su mamá con orgullo. Sabe que pronto tendrá una sonrisa completamente nueva."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What did Andrés first notice while eating an apple?",
        "options": [
          "A stomachache",
          "A loose tooth",
          "A sore throat",
          "A cut on his lip"
        ],
        "correctIndex": 1,
        "explanation": "\"Uno de sus dientes de abajo se movía un poco\" means one of his bottom teeth was a little loose."
      },
      {
        "type": "multiple-choice",
        "question": "Who told Andrés that losing teeth didn't hurt?",
        "options": [
          "His mom",
          "His older sister",
          "The dentist",
          "His teacher"
        ],
        "correctIndex": 1,
        "explanation": "\"Su hermana mayor le dijo que a ella no le dolió nada cuando perdió los suyos\" means his older sister told him it didn't hurt her at all when she lost her own teeth."
      },
      {
        "type": "multiple-choice",
        "question": "What did the dentist do?",
        "options": [
          "Filled a cavity",
          "Removed the loose tooth quickly",
          "Gave him braces",
          "Just cleaned his teeth"
        ],
        "correctIndex": 1,
        "explanation": "\"La dentista puso un poco de algodón y sacó el diente rápidamente\" means the dentist put some cotton and pulled the tooth quickly."
      },
      {
        "type": "multiple-choice",
        "question": "What did Andrés find under his pillow the next morning?",
        "options": [
          "A note",
          "A coin",
          "A toy",
          "Candy"
        ],
        "correctIndex": 1,
        "explanation": "\"Por la mañana, encontró una moneda en su lugar\" means in the morning he found a coin in its place."
      }
    ]
  },
  {
    "slug": "la-alcancia-de-sofia",
    "level": "A2",
    "number": 98,
    "title": "La alcancía de Sofía",
    "summary": "A girl saves her allowance for months to buy a special gift for her father's birthday.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Sofía recibía dos dólares cada semana por ayudar en casa. En vez de gastar el dinero en dulces, decidió guardarlo en una alcancía en forma de cerdo. Quería comprarle un regalo especial a su papá.",
          "El cumpleaños de su papá era dentro de tres meses, y Sofía calculó cuánto dinero necesitaba. Vio en una tienda una gorra de su equipo de fútbol favorito por veinte dólares. Empezó a ahorrar con mucha disciplina.",
          "Cada semana, Sofía ponía su dinero en la alcancía y la agitaba para escuchar las monedas. A veces quería comprar chicles o revistas, pero se controlaba. \"Es para mi papá\", se decía a sí misma.",
          "Un mes antes del cumpleaños, Sofía contó todo el dinero de la alcancía. Tenía dieciséis dólares, pero todavía no era suficiente. Le pidió a su mamá trabajo extra para ganar más dinero.",
          "Su mamá le pagó por ayudar a organizar el garaje durante dos sábados. Con ese dinero extra, Sofía por fin llegó a los veinte dólares. Se sintió muy orgullosa de su esfuerzo.",
          "El día antes del cumpleaños, Sofía fue a la tienda con su mamá. Compró la gorra y pidió que la envolvieran en papel de regalo azul. Caminó a casa con una sonrisa enorme.",
          "El día del cumpleaños, Sofía le dio el regalo a su papá después de la cena. Él abrió la caja despacio y vio la gorra de su equipo favorito. \"¿Cómo pagaste esto?\" preguntó, muy sorprendido.",
          "Sofía le explicó que ahorró el dinero durante tres meses, poquito a poco. Su papá la abrazó fuerte y le dijo que era el mejor regalo que había recibido en años. Desde ese día, Sofía sigue ahorrando para su próxima meta."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why was Sofía saving money?",
        "options": [
          "To buy herself candy",
          "To buy her dad a birthday gift",
          "To go on a trip",
          "To buy a toy"
        ],
        "correctIndex": 1,
        "explanation": "\"Quería comprarle un regalo especial a su papá\" means she wanted to buy her dad a special gift."
      },
      {
        "type": "multiple-choice",
        "question": "What did Sofía do to earn extra money?",
        "options": [
          "Sold her toys",
          "Helped organize the garage",
          "Asked her grandmother for money",
          "Found money on the street"
        ],
        "correctIndex": 1,
        "explanation": "\"Su mamá le pagó por ayudar a organizar el garaje durante dos sábados\" means her mom paid her for helping organize the garage."
      },
      {
        "type": "multiple-choice",
        "question": "What gift did Sofía buy?",
        "options": [
          "A soccer ball",
          "A cap from his favorite team",
          "A book",
          "A watch"
        ],
        "correctIndex": 1,
        "explanation": "She bought \"una gorra de su equipo de fútbol favorito\" (a cap from his favorite soccer team)."
      },
      {
        "type": "multiple-choice",
        "question": "About how long did it take Sofía to save the money?",
        "options": [
          "One week",
          "One month",
          "Three months",
          "A year"
        ],
        "correctIndex": 2,
        "explanation": "The story states \"ahorró el dinero durante tres meses\" (she saved the money for three months)."
      }
    ]
  },
  {
    "slug": "la-lista-del-supermercado",
    "level": "A2",
    "number": 99,
    "title": "La lista del supermercado",
    "summary": "A boy helps his mother shop on a tight budget and learns to compare prices at the supermarket.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Este mes, la familia de Bruno necesitaba gastar menos dinero en comida. Su mamá le explicó que iban a hacer una lista antes de ir al supermercado. Bruno quería ayudar a ahorrar dinero.",
          "El sábado, Bruno y su mamá fueron al supermercado con la lista y cien dólares en efectivo. \"Solo podemos comprar lo que está en la lista\", le dijo su mamá. Bruno llevó el carrito con cuidado.",
          "En el pasillo de las frutas, Bruno vio dos tipos de manzanas: unas más caras y otras más baratas. Le preguntó a su mamá por qué había tanta diferencia de precio. Ella le explicó que las manzanas caras venían de otro país.",
          "Decidieron comprar las manzanas más baratas porque sabían casi igual de ricas. Bruno empezó a comparar precios en cada pasillo, como un juego. Encontró arroz más barato en una marca diferente.",
          "En la caja, la cajera sumó el precio de todas las compras. El total fue noventa y dos dólares, menos de lo que esperaban gastar. Su mamá le sonrió a Bruno y le dijo que había ayudado mucho.",
          "De regreso a casa, su mamá le dio a Bruno los ocho dólares que sobraron. \"Puedes guardarlos o gastarlos en algo pequeño\", le dijo. Bruno decidió guardarlos para el futuro.",
          "Esa noche, cocinaron juntos con todo lo que compraron. Bruno se sintió orgulloso porque ayudó a su familia a ahorrar dinero. Su mamá le dijo: \"Voy a ir contigo al supermercado cada semana.\"",
          "Desde ese día, Bruno siempre revisa los precios antes de poner algo en el carrito. Aprendió que comparar precios es una manera fácil de ahorrar. Ahora, ayuda a su mamá con la lista cada semana."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why did Bruno's family need to shop carefully this month?",
        "options": [
          "They lost their jobs",
          "They wanted to spend less money on food",
          "They were moving",
          "The store raised prices"
        ],
        "correctIndex": 1,
        "explanation": "The story opens with \"la familia de Bruno necesitaba gastar menos dinero en comida\" (Bruno's family needed to spend less money on food)."
      },
      {
        "type": "multiple-choice",
        "question": "What rule did mom set at the store?",
        "options": [
          "Only buy what's on the list",
          "Buy only fruit",
          "Spend as much as needed",
          "Let Bruno choose everything"
        ],
        "correctIndex": 0,
        "explanation": "His mom said \"Solo podemos comprar lo que está en la lista\" (We can only buy what's on the list)."
      },
      {
        "type": "multiple-choice",
        "question": "Why did they choose the cheaper apples?",
        "options": [
          "They looked better",
          "They tasted almost the same and cost less",
          "They were on sale",
          "The expensive ones were sold out"
        ],
        "correctIndex": 1,
        "explanation": "The text says they bought the cheaper apples because \"sabían casi igual de ricas\" (they tasted almost as good) as the pricier ones."
      },
      {
        "type": "multiple-choice",
        "question": "How much money was left over after shopping?",
        "options": [
          "$8",
          "$92",
          "$100",
          "$20"
        ],
        "correctIndex": 0,
        "explanation": "\"su mamá le dio a Bruno los ocho dólares que sobraron\" means his mom gave him the eight dollars that were left over."
      }
    ]
  },
  {
    "slug": "los-zapatos-nuevos",
    "level": "A2",
    "number": 100,
    "title": "Los zapatos nuevos",
    "summary": "A girl outgrows her sneakers and must adjust her expectations when the store doesn't have her favorite color in stock.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "A Camila le quedaban pequeños los zapatos deportivos, y le dolían los pies cuando caminaba. Su mamá se dio cuenta y decidió llevarla a comprar zapatos nuevos. Fueron a la zapatería del centro comercial el sábado.",
          "Camila quería unos zapatos rosados con brillos, iguales a los de su amiga Valentina. Buscaron por toda la tienda, pero no encontraron su talla en ese color. El vendedor les dijo que solo quedaban en azul o en morado.",
          "Camila se puso un poco triste porque quería exactamente el color rosado. Su mamá le dijo: \"A veces no podemos tener todo lo que queremos. ¿Cuál de estos dos te gusta más?\" Camila pensó un momento.",
          "Se probó los zapatos morados primero y caminó por la tienda. Después se probó los azules, que le quedaban un poco más cómodos. Decidió que los azules eran mejores para correr.",
          "El vendedor le explicó a la mamá de Camila el precio de cada par. Los zapatos azules costaban treinta y cinco dólares, un poco menos que los otros. Su mamá pagó con tarjeta y le dio las gracias al vendedor.",
          "De camino a casa, Camila miraba sus zapatos nuevos con curiosidad. Ya no estaba triste por el color; le gustaban mucho la comodidad y la forma. \"Son más ligeros que mis zapatos viejos\", le dijo a su mamá.",
          "El lunes, Camila llevó los zapatos nuevos a la escuela por primera vez. Corrió en el recreo y sintió que sus pies estaban muy cómodos. Valentina le dijo que los zapatos azules se veían geniales también.",
          "Camila aprendió que no siempre podemos elegir exactamente lo que queremos, pero podemos encontrar algo igual de bueno. Ahora cuida mucho sus zapatos nuevos para que le duren más tiempo. Los usa casi todos los días para jugar y correr."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why did Camila need new shoes?",
        "options": [
          "She lost them",
          "Her old ones were too small",
          "They were the wrong color",
          "They got wet"
        ],
        "correctIndex": 1,
        "explanation": "\"A Camila le quedaban pequeños los zapatos deportivos\" means her sneakers had become too small for her."
      },
      {
        "type": "multiple-choice",
        "question": "What color did Camila originally want?",
        "options": [
          "Blue",
          "Purple",
          "Pink with glitter",
          "Green"
        ],
        "correctIndex": 2,
        "explanation": "\"Camila quería unos zapatos rosados con brillos\" means Camila wanted pink shoes with glitter."
      },
      {
        "type": "multiple-choice",
        "question": "Why did Camila end up choosing the blue shoes?",
        "options": [
          "They were the only color left",
          "They were more comfortable",
          "Her mom picked them",
          "They were free"
        ],
        "correctIndex": 1,
        "explanation": "She tried the blue ones, \"que le quedaban un poco más cómodos\" (which fit a little more comfortably)."
      },
      {
        "type": "multiple-choice",
        "question": "What lesson did Camila learn?",
        "options": [
          "Always buy the most expensive item",
          "We can't always choose exactly what we want, but can find something just as good",
          "Never go shopping on Saturdays",
          "Pink shoes are the best"
        ],
        "correctIndex": 1,
        "explanation": "The final paragraph says she learned \"no siempre podemos elegir exactamente lo que queremos, pero podemos encontrar algo igual de bueno\" (we can't always choose exactly what we want, but we can find something just as good)."
      }
    ]
  },
  {
    "slug": "la-venta-de-garaje",
    "level": "A2",
    "number": 101,
    "title": "La venta de garaje",
    "summary": "Siblings organize a garage sale to earn money for a new bicycle, learning to negotiate prices with neighbors.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Iván quería una bicicleta nueva, pero costaba mucho dinero. Su hermana Daniela tuvo una idea: organizar una venta de garaje con juguetes y ropa vieja. Los dos empezaron a buscar cosas por toda la casa.",
          "Encontraron libros que ya no leían, juguetes viejos y ropa que ya no les quedaba. Pusieron un precio a cada cosa, desde cincuenta centavos hasta cinco dólares. Su papá les ayudó a hacer un cartel grande.",
          "El sábado por la mañana, pusieron todo sobre unas mesas frente a la casa. Colgaron el cartel que decía \"Venta de garaje, todo barato\" cerca de la calle. Esperaron con emoción a los primeros clientes.",
          "Una vecina llegó primero y compró unos libros y un rompecabezas. Después, otras personas del barrio se acercaron a mirar las cosas. Un hombre quiso comprar una bicicleta vieja de Iván por menos dinero del que pedía.",
          "\"¿Puedes bajar el precio a tres dólares?\" preguntó el hombre. Iván pensó un momento y decidió aceptar, porque igual ya no usaba esa bicicleta. Le dio las gracias y guardó el dinero con cuidado.",
          "Durante todo el día, muchos vecinos pasaron por la venta. Daniela era muy buena hablando con los clientes y explicando los precios. Al final de la tarde, vendieron casi todo lo que tenían.",
          "Contaron el dinero juntos en la cocina: sesenta y cinco dólares en total. No era suficiente para la bicicleta completa, pero era un buen comienzo. Su papá prometió pagar la otra mitad si ellos ahorraban el resto.",
          "Iván guardó el dinero en un sobre especial y siguió ahorrando cada semana. Dos meses después, por fin compró la bicicleta que quería. Recordó que trabajar y vender cosas junto con su hermana fue divertido."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why did Iván and Daniela organize a garage sale?",
        "options": [
          "To clean the house for a party",
          "To earn money for a new bicycle",
          "Their parents told them to",
          "To help a neighbor"
        ],
        "correctIndex": 1,
        "explanation": "\"Iván quería una bicicleta nueva, pero costaba mucho dinero\" leads Daniela to suggest \"organizar una venta de garaje\" to raise money."
      },
      {
        "type": "multiple-choice",
        "question": "What happened when a man wanted to buy Iván's old bike?",
        "options": [
          "Iván refused to sell it",
          "Iván lowered the price to $3",
          "Iván gave it away for free",
          "The man didn't buy it"
        ],
        "correctIndex": 1,
        "explanation": "The man asked \"¿Puedes bajar el precio a tres dólares?\" and Iván \"decidió aceptar\" (decided to accept)."
      },
      {
        "type": "multiple-choice",
        "question": "How much did they earn in total?",
        "options": [
          "$35",
          "$50",
          "$65",
          "$100"
        ],
        "correctIndex": 2,
        "explanation": "\"Contaron el dinero juntos... sesenta y cinco dólares en total\" means they counted the money together: sixty-five dollars total."
      },
      {
        "type": "multiple-choice",
        "question": "What did their dad promise?",
        "options": [
          "To buy the whole bike himself",
          "To pay the other half if they saved the rest",
          "To return all the sold items",
          "To take them shopping"
        ],
        "correctIndex": 1,
        "explanation": "\"Su papá prometió pagar la otra mitad si ellos ahorraban el resto\" means their dad promised to pay the other half if they saved the rest."
      }
    ]
  },
  {
    "slug": "el-regalo-perfecto",
    "level": "A2",
    "number": 102,
    "title": "El regalo perfecto",
    "summary": "A boy visits several stores to compare prices before choosing the right birthday gift for his best friend.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "El cumpleaños de Tomás, el mejor amigo de Nico, era la próxima semana. Nico quería comprarle un regalo perfecto, pero no sabía qué elegir. Su mamá le dio quince dólares para gastar.",
          "Primero, Nico fue a una tienda de juguetes cerca de su casa. Vio un carro de control remoto, pero costaba veinticinco dólares, demasiado caro para él. Decidió seguir buscando en otra tienda.",
          "En la segunda tienda, encontró una pelota de fútbol firmada por un jugador famoso. Costaba dieciocho dólares, todavía más de lo que tenía. Nico empezó a preocuparse un poco.",
          "Su mamá le sugirió ir a una librería, porque a Tomás le gustaba mucho leer cómics. Allí, Nico encontró un cómic nuevo de su superhéroe favorito por doce dólares. Era menos caro que las otras opciones.",
          "Nico recordó que Tomás hablaba siempre de ese superhéroe en la escuela. Decidió comprar el cómic y, con el dinero que sobraba, también compró un lápiz especial. Pagó todo en la caja y guardó el cambio.",
          "El día del cumpleaños, Nico le dio el regalo envuelto en papel verde, el color favorito de Tomás. Tomás lo abrió con emoción y vio el cómic que tanto quería. \"¡Es exactamente el que buscaba!\" gritó feliz.",
          "Tomás le dio un abrazo fuerte a Nico y le dijo que era el mejor regalo de todos los que había recibido. Los dos amigos leyeron el cómic juntos esa misma tarde. Nico se sintió muy contento de haber elegido bien.",
          "Después de ese día, Nico aprendió que un buen regalo no necesita ser el más caro. Lo importante es pensar en lo que la otra persona realmente quiere. La próxima vez, buscará con la misma atención."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "How much money did Nico's mom give him to spend?",
        "options": [
          "$10",
          "$12",
          "$15",
          "$25"
        ],
        "correctIndex": 2,
        "explanation": "\"Su mamá le dio quince dólares para gastar\" means his mom gave him fifteen dollars to spend."
      },
      {
        "type": "multiple-choice",
        "question": "Why didn't Nico buy the remote control car?",
        "options": [
          "Tomás didn't like cars",
          "It was too expensive",
          "The store didn't have it",
          "It was broken"
        ],
        "correctIndex": 1,
        "explanation": "The car \"costaba veinticinco dólares, demasiado caro para él\" (cost twenty-five dollars, too expensive for him)."
      },
      {
        "type": "multiple-choice",
        "question": "What gift did Nico finally choose?",
        "options": [
          "A soccer ball",
          "A comic book",
          "A video game",
          "A toy car"
        ],
        "correctIndex": 1,
        "explanation": "He found \"un cómic nuevo de su superhéroe favorito por doce dólares\" (a new comic of his favorite superhero for twelve dollars)."
      },
      {
        "type": "multiple-choice",
        "question": "What lesson did Nico learn?",
        "options": [
          "Always buy the most expensive gift",
          "A good gift doesn't need to be the most expensive one",
          "Never shop at bookstores",
          "Comics make bad gifts"
        ],
        "correctIndex": 1,
        "explanation": "The story ends with Nico learning \"un buen regalo no necesita ser el más caro\" (a good gift doesn't need to be the most expensive one)."
      }
    ]
  },
  {
    "slug": "los-vecinos-nuevos",
    "level": "A2",
    "number": 103,
    "title": "Los vecinos nuevos",
    "summary": "A shy girl becomes friends with the new family that moves in next door after a hesitant first meeting.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Una familia nueva se mudó a la casa de al lado el mes pasado. Emilia los veía desde su ventana, pero era demasiado tímida para saludarlos. Tenían una hija más o menos de su edad.",
          "Un día, mientras Emilia jugaba sola en el jardín, escuchó una voz al otro lado de la cerca. \"Hola, me llamo Zoe. ¿Quieres jugar?\" Emilia se puso nerviosa, pero le respondió que sí.",
          "Zoe le contó que su familia se mudó desde otra ciudad por el trabajo de su papá. Extrañaba a sus amigos de antes y no conocía a nadie en el barrio todavía. Emilia le dijo que ella podía ser su nueva amiga.",
          "Las dos niñas empezaron a jugar juntas casi todos los días después de la escuela. Emilia le enseñó a Zoe los mejores lugares del parque cercano. Zoe le enseñó a Emilia un juego nuevo con cartas.",
          "Un fin de semana, la mamá de Zoe invitó a Emilia y a su familia a cenar. Comieron comida diferente a la que Emilia conocía, con especias que Emilia nunca había probado.",
          "Durante la cena, las dos familias hablaron y se rieron mucho. Los papás de Emilia y de Zoe descubrieron que trabajaban cerca uno del otro. Todos se sintieron muy cómodos, como si se conocieran desde hacía tiempo.",
          "Con el paso de las semanas, Emilia y Zoe se hicieron mejores amigas. Se sentaban juntas en el autobús y compartían el almuerzo en la escuela. Zoe ya no se sentía tan sola en el barrio nuevo.",
          "Ahora, las dos familias organizan cenas juntas cada mes. Emilia aprendió que ser un poco valiente al principio puede traer una gran amistad. Está muy contenta de tener a Zoe como su vecina y mejor amiga."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "How did Emilia first feel about the new neighbors?",
        "options": [
          "Excited to meet them right away",
          "Too shy to say hello",
          "Angry that they moved in",
          "Indifferent"
        ],
        "correctIndex": 1,
        "explanation": "The story says \"era demasiado tímida para saludarlos\" (she was too shy to say hello to them)."
      },
      {
        "type": "multiple-choice",
        "question": "Why did Zoe's family move to the neighborhood?",
        "options": [
          "For her dad's job",
          "To be closer to family",
          "For the weather",
          "For a bigger house"
        ],
        "correctIndex": 0,
        "explanation": "\"su familia se mudó desde otra ciudad por el trabajo de su papá\" means her family moved because of her dad's job."
      },
      {
        "type": "multiple-choice",
        "question": "What did Zoe teach Emilia?",
        "options": [
          "A new sport",
          "A new card game",
          "How to cook",
          "A new language"
        ],
        "correctIndex": 1,
        "explanation": "\"Zoe le enseñó a Emilia un juego nuevo con cartas\" means Zoe taught Emilia a new card game."
      },
      {
        "type": "multiple-choice",
        "question": "What did Emilia learn from this experience?",
        "options": [
          "New neighbors are usually unfriendly",
          "Being a little brave can lead to a great friendship",
          "It's better to stay alone",
          "Moving is always hard"
        ],
        "correctIndex": 1,
        "explanation": "The final paragraph says Emilia learned that \"ser un poco valiente al principio puede traer una gran amistad\" (being a little brave at first can bring a great friendship)."
      }
    ]
  },
  {
    "slug": "la-senora-rosa-esta-sola",
    "level": "A2",
    "number": 104,
    "title": "La señora Rosa está sola",
    "summary": "Two children notice their elderly neighbor seems lonely and start visiting her, discovering she was once a teacher.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La señora Rosa vivía sola en la casa azul al final de la calle. Su esposo había muerto hacía dos años, y sus hijos vivían muy lejos. Los niños del barrio casi nunca hablaban con ella.",
          "Un día, Mateo y su hermana Luna la vieron sentada sola en su porche, mirando la calle. Decidieron acercarse y saludarla. \"Buenas tardes, señora Rosa. ¿Cómo está?\" preguntó Luna con timidez.",
          "La señora Rosa sonrió, sorprendida de que alguien le hablara. Les contó que antes era maestra de escuela primaria, hacía muchos años. Los niños se sentaron en las escaleras del porche y escucharon sus historias.",
          "Desde ese día, Mateo y Luna empezaron a visitarla dos veces por semana. A veces le llevaban galletas que hacían con su mamá. Otras veces, solo se sentaban a hablar de la escuela y de sus amigos.",
          "La señora Rosa les enseñó a jugar dominó, un juego que ella jugaba de niña. Al principio los niños perdían casi siempre, pero poco a poco aprendieron los trucos del juego.",
          "Con el tiempo, Mateo y Luna la ayudaron también con pequeñas tareas, como regar las plantas y sacar la basura. La señora Rosa les daba las gracias con una gran sonrisa cada vez. Ya no se sentía tan sola como antes.",
          "Un sábado, los niños le organizaron una pequeña fiesta sorpresa para su cumpleaños. Invitaron a otros vecinos del barrio y compraron un pastel pequeño. La señora Rosa se emocionó mucho al ver a tantas personas.",
          "Ahora, la señora Rosa espera con alegría las visitas de Mateo y Luna cada semana. Ella dice que los niños le devolvieron las ganas de sonreír. El barrio entero aprendió que un poco de atención puede cambiar la vida de alguien."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why did Mateo and Luna first approach Mrs. Rosa?",
        "options": [
          "Their mom told them to",
          "They saw her sitting alone on her porch",
          "She called them over",
          "They needed help with homework"
        ],
        "correctIndex": 1,
        "explanation": "\"la vieron sentada sola en su porche, mirando la calle\" means they saw her sitting alone on her porch, watching the street."
      },
      {
        "type": "multiple-choice",
        "question": "What was Mrs. Rosa's former job?",
        "options": [
          "Doctor",
          "Elementary school teacher",
          "Chef",
          "Nurse"
        ],
        "correctIndex": 1,
        "explanation": "\"antes era maestra de escuela primaria\" means she used to be an elementary school teacher."
      },
      {
        "type": "multiple-choice",
        "question": "What game did Mrs. Rosa teach the kids?",
        "options": [
          "Chess",
          "Dominoes",
          "Cards",
          "Checkers"
        ],
        "correctIndex": 1,
        "explanation": "\"La señora Rosa les enseñó a jugar dominó\" means Mrs. Rosa taught them to play dominoes."
      },
      {
        "type": "multiple-choice",
        "question": "What did the kids organize for her?",
        "options": [
          "A garage sale",
          "A small surprise birthday party",
          "A trip",
          "A cooking class"
        ],
        "correctIndex": 1,
        "explanation": "\"los niños le organizaron una pequeña fiesta sorpresa para su cumpleaños\" means the kids organized a small surprise party for her birthday."
      }
    ]
  },
  {
    "slug": "el-gato-perdido-del-vecino",
    "level": "A2",
    "number": 105,
    "title": "El gato perdido del vecino",
    "summary": "Kids in the neighborhood work together to find a neighbor's missing cat, following clues around the block.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "El señor Díaz, un vecino del barrio, tenía un gato gris llamado Simón. Una tarde, dejó la puerta del jardín abierta, y Simón salió sin que nadie lo viera. Cuando el señor Díaz lo buscó por la casa, no lo encontró en ningún lado.",
          "Preocupado, el señor Díaz salió a la calle y les preguntó a los vecinos si habían visto a su gato. Nadie sabía nada. Los niños del barrio, Elena y Marcos, decidieron ayudarlo a buscar.",
          "Hicieron carteles con una foto de Simón y el número de teléfono del señor Díaz. Pusieron los carteles en los postes de la calle y en la tienda de la esquina. Después, caminaron por el barrio llamando al gato por su nombre.",
          "Una vecina les dijo que escuchó un maullido cerca del árbol grande del parque. Elena y Marcos corrieron hacia allí y miraron entre las ramas. No vieron nada al principio, pero escucharon el mismo sonido.",
          "Marcos miró hacia arriba y vio a Simón atrapado en una rama alta del árbol. El gato estaba asustado y no quería bajar solo. Elena corrió a buscar al señor Díaz inmediatamente.",
          "El señor Díaz llegó con una escalera que le prestó otro vecino. Subió despacio y con cuidado agarró a Simón entre sus brazos. Todos los que estaban mirando aplaudieron cuando bajó del árbol sano y salvo.",
          "El señor Díaz les dio las gracias a Elena y a Marcos por su ayuda. Les regaló galletas caseras que su esposa preparó esa misma tarde. \"Ustedes son los mejores vecinos que puede tener alguien\", les dijo.",
          "Desde ese día, el señor Díaz siempre cierra bien la puerta del jardín. Simón se quedó dentro de la casa, más seguro que antes. Todo el barrio recuerda ese día como el momento en que trabajaron juntos para ayudar a un vecino."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "How did Simón the cat get out?",
        "options": [
          "He jumped through a window",
          "The garden door was left open",
          "Someone let him out on purpose",
          "He escaped during a walk"
        ],
        "correctIndex": 1,
        "explanation": "\"dejó la puerta del jardín abierta, y Simón salió sin que nadie lo viera\" means he left the garden door open and Simón got out unnoticed."
      },
      {
        "type": "multiple-choice",
        "question": "What did the kids make to help find the cat?",
        "options": [
          "A trap",
          "Posters with his photo and phone number",
          "A video",
          "A map"
        ],
        "correctIndex": 1,
        "explanation": "\"Hicieron carteles con una foto de Simón y el número de teléfono del señor Díaz\" means they made posters with Simón's photo and Mr. Díaz's phone number."
      },
      {
        "type": "multiple-choice",
        "question": "Where did they find Simón?",
        "options": [
          "In a neighbor's yard",
          "Stuck in a tree at the park",
          "Under a car",
          "At the store"
        ],
        "correctIndex": 1,
        "explanation": "\"Marcos miró hacia arriba y vio a Simón atrapado en una rama alta del árbol\" means Marcos looked up and saw Simón stuck on a high branch of the tree."
      },
      {
        "type": "multiple-choice",
        "question": "What did Mr. Díaz give the kids to thank them?",
        "options": [
          "Money",
          "Homemade cookies",
          "A new toy",
          "A photo of Simón"
        ],
        "correctIndex": 1,
        "explanation": "\"Les regaló galletas caseras que su esposa preparó\" means he gave them homemade cookies that his wife made."
      }
    ]
  },
  {
    "slug": "la-fiesta-del-edificio",
    "level": "A2",
    "number": 106,
    "title": "La fiesta del edificio",
    "summary": "Neighbors in an apartment building organize a rooftop party to celebrate a longtime doorman's retirement.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "El señor Fernández vivía y trabajaba en el edificio de apartamentos desde hacía treinta años. Trabajaba como portero y conocía a todos los vecinos por su nombre. Después de tantos años, decidió jubilarse ese verano.",
          "Cuando los vecinos escucharon la noticia, quisieron organizarle una despedida especial. La señora del segundo piso propuso hacer una fiesta en la azotea del edificio. Todos estuvieron de acuerdo con la idea.",
          "Cada familia decidió traer algo diferente para la fiesta. Los García trajeron música y luces de colores. La familia de Valentina preparó un pastel enorme con el nombre del señor Fernández escrito con crema.",
          "Valentina y otros niños del edificio hicieron un cartel gigante que decía \"Gracias, señor Fernández, por treinta años.\" Lo colgaron en la pared de la azotea junto con globos amarillos. Todo se veía muy bonito para la ocasión.",
          "El día de la fiesta, le pidieron al señor Fernández que subiera a la azotea para \"revisar algo\". Cuando abrió la puerta, todos los vecinos gritaron: \"¡Sorpresa!\" El señor Fernández se quedó con la boca abierta.",
          "\"No puedo creer que hicieran esto por mí\", dijo, muy emocionado. Caminó por la azotea y saludó a cada familia con un abrazo. Varios vecinos le contaron historias de los años que vivieron allí.",
          "Durante la fiesta, comieron el pastel y bailaron música de todos los tiempos. Los niños jugaron juntos mientras los adultos conversaban en grupos pequeños. Fue la primera vez que todo el edificio se reunió así.",
          "Al final de la noche, el señor Fernández les agradeció a todos por hacer del edificio un verdadero hogar. Prometió que iba a visitar el edificio de vez en cuando, aunque ya no era el portero. Todos los vecinos lo despidieron con un aplauso enorme."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why were the neighbors organizing a party for Mr. Fernández?",
        "options": [
          "His birthday",
          "His retirement after 30 years as doorman",
          "His wedding",
          "He was moving away"
        ],
        "correctIndex": 1,
        "explanation": "The story explains he \"trabajaba como portero\" for thirty years and \"decidió jubilarse ese verano\" (decided to retire that summer)."
      },
      {
        "type": "multiple-choice",
        "question": "Where was the party held?",
        "options": [
          "In the lobby",
          "In a restaurant",
          "On the rooftop",
          "In the park"
        ],
        "correctIndex": 2,
        "explanation": "\"hacer una fiesta en la azotea del edificio\" means to have a party on the building's rooftop."
      },
      {
        "type": "multiple-choice",
        "question": "What did the kids make for Mr. Fernández?",
        "options": [
          "A cake",
          "A giant thank-you sign",
          "A photo album",
          "A video"
        ],
        "correctIndex": 1,
        "explanation": "\"hicieron un cartel gigante que decía 'Gracias, señor Fernández, por treinta años'\" means they made a giant sign that said \"Thank you, Mr. Fernández, for thirty years.\""
      },
      {
        "type": "multiple-choice",
        "question": "What did Mr. Fernández promise at the end of the party?",
        "options": [
          "To come back to work",
          "To visit the building sometimes",
          "To move to another building",
          "To retire early next year"
        ],
        "correctIndex": 1,
        "explanation": "\"Prometió que iba a visitar el edificio de vez en cuando\" means he promised he was going to visit the building from time to time."
      }
    ]
  },
  {
    "slug": "el-concurso-de-ortografia",
    "level": "A2",
    "number": 107,
    "title": "El concurso de ortografía",
    "summary": "A girl practices hard for the school spelling bee and wins second place.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Valeria estaba en cuarto grado. Le gustaba mucho leer libros y aprender palabras nuevas. Un día, la maestra anunció un concurso de ortografía en la escuela. Todos los estudiantes de su clase podían participar.",
          "Valeria decidió participar porque quería ganar el primer premio. Su hermano mayor, Tomás, la ayudó a practicar todas las noches. Él le decía palabras difíciles y ella las escribía en un cuaderno.",
          "Durante dos semanas, Valeria practicó mucho. Aprendió palabras como «murciélago», «psicología» y «excelente». A veces se equivocaba, pero Tomás la animaba y le decía: —¡Vas a hacerlo muy bien!",
          "El día del concurso, Valeria estaba muy nerviosa. Había quince estudiantes en el escenario. La maestra decía una palabra y cada estudiante tenía que escribirla correctamente.",
          "Valeria escribió bien las primeras ocho palabras. Pero en la novena ronda, la maestra dijo «murciélago» y Valeria escribió «murcielago» sin el acento. Por eso, perdió un punto importante.",
          "Al final, Valeria ganó el segundo lugar. Una niña de otra clase, Camila, ganó el primer lugar porque escribió todas las palabras sin errores. Valeria estaba un poco triste, pero también estaba orgullosa de sí misma.",
          "Cuando volvió a casa, Tomás le dio un abrazo. —El segundo lugar es fantástico —le dijo—. El año próximo, practicaremos más y ganarás el primer premio. Valeria sonrió y guardó su medalla en su cuarto."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Who helped Valeria practice for the contest?",
        "options": [
          "Her mother",
          "Her teacher",
          "Her brother Tomás",
          "Her friend Camila"
        ],
        "correctIndex": 2,
        "explanation": "The text says \"Su hermano mayor, Tomás, la ayudó a practicar todas las noches\" (Her older brother, Tomás, helped her practice every night)."
      },
      {
        "type": "multiple-choice",
        "question": "What mistake did Valeria make during the contest?",
        "options": [
          "She misspelled \"murciélago\" by forgetting the accent mark",
          "She arrived late to the contest",
          "She forgot the word completely",
          "She spelled a different word by mistake"
        ],
        "correctIndex": 0,
        "explanation": "The story says \"Valeria escribió 'murcielago' sin el acento\" (Valeria wrote it without the accent mark), which cost her a point."
      },
      {
        "type": "multiple-choice",
        "question": "What place did Valeria win in the contest?",
        "options": [
          "First place",
          "Second place",
          "Third place",
          "She did not place at all"
        ],
        "correctIndex": 1,
        "explanation": "The text states \"Valeria ganó el segundo lugar\" (Valeria won second place)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Valeria feel about her result at the end?",
        "options": [
          "Angry and jealous of Camila",
          "Indifferent about the outcome",
          "Embarrassed in front of her class",
          "Sad but also proud of herself"
        ],
        "correctIndex": 3,
        "explanation": "The story says \"Valeria estaba un poco triste, pero también estaba orgullosa de sí misma\" (Valeria was a little sad, but also proud of herself)."
      }
    ]
  },
  {
    "slug": "la-tarea-olvidada",
    "level": "A2",
    "number": 108,
    "title": "La tarea olvidada",
    "summary": "A boy forgets his math homework and learns to manage his time better.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Diego era un niño muy divertido, pero no era muy organizado. Todos los lunes, su clase de matemáticas tenía tarea. Diego siempre hacía la tarea el domingo por la noche, muy rápido.",
          "Un domingo, Diego jugó videojuegos toda la tarde con sus amigos. Cuando por fin recordó la tarea, ya eran las diez de la noche y estaba muy cansado. Decidió hacerla por la mañana, antes de ir a la escuela.",
          "Pero el lunes, Diego se despertó tarde. Se vistió rápido, comió el desayuno en dos minutos y corrió para tomar el autobús. No tuvo tiempo para hacer la tarea.",
          "En la escuela, el maestro, el señor Paredes, pidió la tarea a todos los estudiantes. Diego buscó en su mochila, pero no encontró nada. Su cara se puso roja de vergüenza.",
          "—Lo siento, señor Paredes —dijo Diego—. Anoche jugué videojuegos y no hice la tarea. El maestro lo miró seriamente, pero no se enojó mucho.",
          "—Puedes traerla mañana —le dijo el maestro—, pero vas a recibir menos puntos. Diego asintió y entendió que necesitaba organizar mejor su tiempo.",
          "Esa noche, Diego hizo la tarea inmediatamente después de la escuela, antes de jugar videojuegos. También escribió un horario nuevo para la semana. Desde ese día, siempre terminó su tarea a tiempo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why didn't Diego do his homework on Sunday night?",
        "options": [
          "He was sick",
          "He played video games all afternoon and evening",
          "He forgot his notebook at school",
          "He was helping his brother"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Diego jugó videojuegos toda la tarde con sus amigos\" (Diego played video games all afternoon with his friends)."
      },
      {
        "type": "multiple-choice",
        "question": "What happened Monday morning?",
        "options": [
          "He woke up early and finished the homework",
          "He got a ride to school early",
          "He woke up late and had no time to do it",
          "He stayed home from school"
        ],
        "correctIndex": 2,
        "explanation": "The story says \"Diego se despertó tarde... No tuvo tiempo para hacer la tarea\" (Diego woke up late... He had no time to do the homework)."
      },
      {
        "type": "multiple-choice",
        "question": "What did the teacher decide to do?",
        "options": [
          "Let Diego bring the homework tomorrow, but with fewer points",
          "Send Diego to the principal's office",
          "Call Diego's parents immediately",
          "Fail Diego for the whole class"
        ],
        "correctIndex": 0,
        "explanation": "The teacher tells him, \"Puedes traerla mañana... pero vas a recibir menos puntos\" (You can bring it tomorrow, but you'll get fewer points)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Diego do differently after this experience?",
        "options": [
          "He stopped playing video games forever",
          "He did homework right after school and made a new schedule",
          "He asked his brother to do his homework for him",
          "He stopped going to school on Mondays"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Diego hizo la tarea inmediatamente después de la escuela... También escribió un horario nuevo\" (Diego did the homework right after school... He also wrote a new schedule)."
      }
    ]
  },
  {
    "slug": "la-final-de-futbol",
    "level": "A2",
    "number": 109,
    "title": "La final de fútbol",
    "summary": "A school soccer team loses the championship final on penalty kicks but stays united.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Mateo jugaba fútbol en el equipo de su escuela. El equipo se llamaba Los Tigres y practicaban tres veces por semana. Ese año, llegaron a la final del campeonato contra Las Águilas.",
          "Antes del partido, el entrenador, el señor Vega, habló con el equipo. —Ustedes son un equipo fuerte —les dijo—. No importa el resultado, jugaremos con corazón.",
          "El partido fue muy difícil. Los dos equipos jugaron bien y, al final del tiempo normal, el marcador estaba empatado dos a dos. Por eso, el partido terminó con tiros de penalti.",
          "El entrenador eligió a Mateo para tirar el último penalti. Mateo estaba muy nervioso, pero caminó hacia la pelota con confianza. Pateó la pelota, pero el portero de Las Águilas la atajó.",
          "Los Tigres perdieron el campeonato en los penaltis. Mateo se sintió muy triste y pensó que era culpa suya. Se sentó solo en el campo y no quería hablar con nadie.",
          "Sus compañeros de equipo caminaron hacia él. —No es tu culpa —le dijo su amigo Lucas—. Jugamos juntos como equipo, y ganamos y perdemos juntos también.",
          "El entrenador Vega también lo animó. —Ustedes jugaron mejor que el año pasado —dijo con una sonrisa—. El próximo año, entrenaremos más y volveremos a la final. —Mateo se sintió mejor y sonrió con sus amigos."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What was the score at the end of regular playing time?",
        "options": [
          "Los Tigres won 3-2",
          "The game was tied 2-2",
          "Los Águilas won 3-1",
          "The game was cancelled"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"el marcador estaba empatado dos a dos\" (the score was tied two to two), which sent the game to penalty kicks."
      },
      {
        "type": "multiple-choice",
        "question": "What happened when Mateo took the final penalty kick?",
        "options": [
          "He scored the winning goal",
          "He refused to kick",
          "He missed the goal completely",
          "The goalkeeper stopped it"
        ],
        "correctIndex": 3,
        "explanation": "The story says \"el portero de Las Águilas la atajó\" (Las Águilas' goalkeeper stopped it)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Mateo feel right after missing the kick?",
        "options": [
          "Proud of his effort",
          "Relieved it was over",
          "Sad, thinking it was his fault",
          "Angry at his teammates"
        ],
        "correctIndex": 2,
        "explanation": "The text says \"Mateo se sintió muy triste y pensó que era culpa suya\" (Mateo felt very sad and thought it was his fault)."
      },
      {
        "type": "multiple-choice",
        "question": "What did his friend Lucas tell him?",
        "options": [
          "That winning and losing are things the team shares together",
          "That he should quit the team",
          "That the coach was very angry",
          "That he played badly the whole game"
        ],
        "correctIndex": 0,
        "explanation": "Lucas tells him, \"Ganamos y perdemos juntos también\" (We win and we lose together too)."
      }
    ]
  },
  {
    "slug": "miedo-al-agua",
    "level": "A2",
    "number": 110,
    "title": "Miedo al agua",
    "summary": "A girl afraid of deep water takes swimming lessons and overcomes her fear.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Sofía tenía ocho años y nunca había aprendido a nadar. Cada verano, sus amigas iban a la piscina, pero ella se quedaba en casa porque tenía miedo del agua profunda.",
          "Ese verano, la mamá de Sofía decidió inscribirla en clases de natación. Sofía no quería ir. —No me gusta el agua —le dijo a su mamá—. Tengo miedo.",
          "El primer día de clase, Sofía conoció a su instructora, la señorita Laura. La instructora era muy paciente y le explicó que iban a empezar despacio, en la parte poco profunda de la piscina.",
          "Durante las primeras clases, Sofía solo practicaba cómo poner la cara en el agua y cómo mover los brazos. No entraba en la parte profunda. Poco a poco, se sentía más segura.",
          "Después de dos semanas, la señorita Laura le dijo: —Hoy vas a nadar sola hasta el otro lado de la piscina. Yo voy a estar a tu lado. —Sofía tenía miedo, pero confiaba en su instructora.",
          "Sofía respiró profundamente y empezó a nadar. Movió los brazos y las piernas como en sus clases. Cuando llegó al otro lado, no lo podía creer. Nadó sola por primera vez.",
          "Al final del verano, Sofía ya nadaba mejor que muchas de sus amigas. Ahora le encantaba ir a la piscina todos los días. Su miedo al agua desapareció completamente."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why didn't Sofía go to the pool in past summers?",
        "options": [
          "She didn't have a swimsuit",
          "She was afraid of deep water",
          "She was always sick during summer",
          "The pool near her house was closed"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"tenía miedo del agua profunda\" (she was afraid of deep water)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Sofía practice first in her lessons?",
        "options": [
          "Putting her face in the water and moving her arms",
          "Diving from a high board",
          "Swimming across the deep end",
          "Holding her breath for five minutes"
        ],
        "correctIndex": 0,
        "explanation": "The story says \"Sofía solo practicaba cómo poner la cara en el agua y cómo mover los brazos\" (Sofía only practiced putting her face in the water and moving her arms)."
      },
      {
        "type": "multiple-choice",
        "question": "What happened after two weeks of lessons?",
        "options": [
          "Sofía quit swimming lessons",
          "Sofía won a swimming competition",
          "Sofía swam across the pool alone for the first time",
          "The instructor changed to someone new"
        ],
        "correctIndex": 2,
        "explanation": "The text says \"Nadó sola por primera vez\" (She swam alone for the first time)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Sofía feel about swimming by the end of summer?",
        "options": [
          "She still hated the water",
          "She felt indifferent about it",
          "She loved going to the pool every day",
          "She was still too scared to try again"
        ],
        "correctIndex": 2,
        "explanation": "The story says \"le encantaba ir a la piscina todos los días\" (she loved going to the pool every day)."
      }
    ]
  },
  {
    "slug": "la-carrera-de-relevos",
    "level": "A2",
    "number": 111,
    "title": "La carrera de relevos",
    "summary": "A relay team recovers after a dropped baton to finish the race together.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "En la escuela de Ana, había un día especial cada año: el día de atletismo. Los estudiantes participaban en carreras, saltos y otros deportes. Este año, Ana iba a correr en la carrera de relevos con tres compañeros: Pablo, Rosa e Iván.",
          "El equipo se llamaba Los Rápidos y practicó todas las tardes durante un mes. Cada persona corría una parte de la carrera y después le pasaba el bastón al siguiente corredor. Iván siempre corría el último y era el más rápido del grupo.",
          "El día de la carrera, muchos padres y maestros miraban desde las gradas. Ana corrió primero y le pasó el bastón a Pablo sin problemas. Pero cuando Pablo corría muy rápido, se puso nervioso y dejó caer el bastón al suelo.",
          "Pablo se detuvo por un segundo, muy avergonzado. Rosa, que esperaba el bastón, le gritó: —¡No pasa nada, Pablo! ¡Recógelo y sigue corriendo! —Pablo tomó el bastón otra vez y corrió más rápido que antes.",
          "Rosa recibió el bastón y corrió su parte con mucha energía. Después, le pasó el bastón a Iván, el corredor más rápido del equipo. Iván corrió con todas sus fuerzas hasta la línea de meta.",
          "Los Rápidos terminaron en tercer lugar, no en primer lugar. Pablo estaba triste por el error con el bastón y pensaba que la culpa era suya.",
          "Pero sus compañeros no estaban enojados. —Corriste muy bien después de dejar caer el bastón —le dijo Ana—. El tercer lugar es un premio también. —Pablo sonrió, y todos celebraron juntos con un abrazo grupal."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What happened when Pablo was running with the baton?",
        "options": [
          "He won the race easily",
          "He dropped it because he got nervous",
          "He ran in the wrong direction",
          "He passed it to Rosa too early"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"se puso nervioso y dejó caer el bastón al suelo\" (he got nervous and dropped the baton on the ground)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Rosa shout to Pablo after he dropped the baton?",
        "options": [
          "To give up and stop running",
          "To wait for a brand new baton",
          "To pick it up and keep running",
          "To walk instead of running"
        ],
        "correctIndex": 2,
        "explanation": "Rosa shouts \"¡Recógelo y sigue corriendo!\" (Pick it up and keep running!)."
      },
      {
        "type": "multiple-choice",
        "question": "What place did Los Rápidos finish in?",
        "options": [
          "First place",
          "Second place",
          "Third place",
          "Last place"
        ],
        "correctIndex": 2,
        "explanation": "The text says \"Los Rápidos terminaron en tercer lugar\" (Los Rápidos finished in third place)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Pablo's teammates react to his mistake?",
        "options": [
          "They were angry and blamed him",
          "They stopped talking to him",
          "They asked the coach to remove him",
          "They supported him and said third place was a prize too"
        ],
        "correctIndex": 3,
        "explanation": "Ana tells him, \"El tercer lugar es un premio también\" (Third place is a prize too)."
      }
    ]
  },
  {
    "slug": "las-pruebas-de-baloncesto",
    "level": "A2",
    "number": 112,
    "title": "Las pruebas de baloncesto",
    "summary": "A boy who doesn't make the varsity basketball team practices hard for next year.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Bruno quería jugar en el equipo de baloncesto de la escuela desde hacía mucho tiempo. Cada tarde, practicaba tiros en la cancha de su barrio. Por fin, llegó el día de las pruebas para el equipo.",
          "En el gimnasio, había treinta estudiantes que querían un lugar en el equipo. El entrenador, el señor Fernández, solo podía escoger a doce jugadores. Bruno estaba muy nervioso porque quería mostrar su mejor juego.",
          "Durante las pruebas, los estudiantes corrieron, driblaron la pelota y practicaron tiros. Bruno driblaba bien, pero cuando tiraba a la canasta, fallaba muchos tiros. Su amigo Nico, en cambio, jugaba muy bien ese día.",
          "Al final de la semana, el entrenador puso una lista en la puerta del gimnasio con los nombres de los jugadores seleccionados. Bruno buscó su nombre, pero no lo encontró. El nombre de Nico sí estaba en la lista.",
          "Bruno se sintió muy decepcionado y casi lloró. Fue a hablar con el entrenador Fernández para entender qué pasó. —Tus tiros necesitan más práctica —le explicó el entrenador—, pero tienes mucho potencial.",
          "El entrenador le ofreció un lugar en el equipo júnior, para estudiantes más jóvenes o con menos experiencia. Bruno aceptó la oferta, aunque quería estar en el equipo principal. Decidió practicar tiros todos los días después de la escuela.",
          "Con el tiempo, Bruno mejoró mucho sus tiros. El año próximo, va a presentarse otra vez a las pruebas del equipo principal, y esta vez está seguro de que lo va a lograr. Nico lo apoya y practican juntos cada semana."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why was Bruno so nervous during tryouts?",
        "options": [
          "He wanted to show his best game for one of only twelve spots",
          "He didn't really like basketball",
          "He was sick that day",
          "He forgot his basketball shoes"
        ],
        "correctIndex": 0,
        "explanation": "The text says the coach \"solo podía escoger a doce jugadores\" and \"Bruno estaba muy nervioso porque quería mostrar su mejor juego\" (could only choose twelve players, and Bruno wanted to show his best game)."
      },
      {
        "type": "multiple-choice",
        "question": "What was Bruno's weakness during tryouts?",
        "options": [
          "Dribbling the ball",
          "Shooting - he missed many shots",
          "Running fast",
          "Passing the ball"
        ],
        "correctIndex": 1,
        "explanation": "The story says \"cuando tiraba a la canasta, fallaba muchos tiros\" (when he shot at the basket, he missed many shots)."
      },
      {
        "type": "multiple-choice",
        "question": "What did the coach offer Bruno instead of the main team?",
        "options": [
          "A spot on the main team",
          "A coaching position",
          "A spot on the junior team",
          "Nothing at all"
        ],
        "correctIndex": 2,
        "explanation": "The text says \"El entrenador le ofreció un lugar en el equipo júnior\" (The coach offered him a spot on the junior team)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Bruno decide to do after not making the main team?",
        "options": [
          "Quit basketball forever",
          "Ask the coach to change the list",
          "Join a completely different sport",
          "Practice shots every day to try again next year"
        ],
        "correctIndex": 3,
        "explanation": "The story says \"Decidió practicar tiros todos los días después de la escuela\" (He decided to practice shots every day after school)."
      }
    ]
  },
  {
    "slug": "el-primer-vuelo",
    "level": "A2",
    "number": 113,
    "title": "El primer vuelo",
    "summary": "A girl takes her first airplane flight and discovers she loves flying.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Camila tenía diez años y nunca había viajado en avión. Ese verano, su familia planeó un viaje a la casa de sus abuelos, que vivían en otra ciudad, muy lejos. Iban a viajar en avión por primera vez.",
          "Camila estaba emocionada, pero también un poco nerviosa. —¿Y si el avión se cae? —le preguntó a su papá la noche antes del viaje. Su papá se rio un poco y le explicó que viajar en avión era muy seguro.",
          "El día del viaje, la familia llegó al aeropuerto tres horas antes del vuelo. Caminaron por muchos pasillos y pasaron por el control de seguridad. Camila miraba todo con curiosidad: las tiendas, los aviones grandes por las ventanas, la gente de todas partes del mundo.",
          "Cuando subieron al avión, Camila se sentó junto a la ventana. Su corazón latía rápido. Cuando el avión empezó a moverse por la pista, ella cerró los ojos y tomó la mano de su mamá con fuerza.",
          "El avión despegó y subió muy alto en el cielo. Camila abrió los ojos poco a poco y miró por la ventana. Las casas y los carros parecían muy pequeños, como juguetes.",
          "Durante el vuelo, Camila comió un sándwich, vio una película y habló con su hermano sobre las nubes. Ya no tenía miedo. Por el contrario, ella pensaba que volar era la experiencia más increíble de su vida.",
          "Después de tres horas, el avión aterrizó sin problemas. Los abuelos de Camila esperaban en el aeropuerto con una sonrisa grande. Camila corrió hacia ellos y dijo: —¡Volar es fantástico! Quiero viajar en avión otra vez muy pronto."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why was the family traveling by plane?",
        "options": [
          "To visit grandparents who lived far away",
          "To move to a new house",
          "For a school trip",
          "To go to a soccer game"
        ],
        "correctIndex": 0,
        "explanation": "The text says they planned \"un viaje a la casa de sus abuelos, que vivían en otra ciudad, muy lejos\" (a trip to their grandparents' house, who lived in another city, very far away)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Camila feel when the plane started moving on the runway?",
        "options": [
          "Excited and completely calm",
          "Scared - she closed her eyes and held her mom's hand",
          "Bored and sleepy",
          "Angry that the flight was delayed"
        ],
        "correctIndex": 1,
        "explanation": "The story says \"ella cerró los ojos y tomó la mano de su mamá con fuerza\" (she closed her eyes and held her mom's hand tightly)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Camila do during the flight?",
        "options": [
          "She slept the whole time",
          "She cried the whole time",
          "She refused to eat anything",
          "She ate a sandwich, watched a movie, and talked about the clouds"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Camila comió un sándwich, vio una película y habló con su hermano sobre las nubes\" (Camila ate a sandwich, watched a movie, and talked with her brother about the clouds)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Camila feel about flying by the end of the trip?",
        "options": [
          "She never wanted to fly again",
          "She was still very scared of flying",
          "She felt indifferent about flying",
          "She loved it and wanted to fly again soon"
        ],
        "correctIndex": 3,
        "explanation": "Camila says, \"Quiero viajar en avión otra vez muy pronto\" (I want to travel by plane again very soon)."
      }
    ]
  },
  {
    "slug": "el-tren-a-la-ciudad",
    "level": "A2",
    "number": 114,
    "title": "El tren a la ciudad",
    "summary": "A boy travels alone by train to visit his cousin and briefly gets off at the wrong stop.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Emilio tenía once años y vivía en un pueblo pequeño. Su prima Valentina vivía en la ciudad, a dos horas en tren. Ese fin de semana, Emilio iba a viajar solo en tren por primera vez para visitarla.",
          "Su mamá lo llevó a la estación de tren muy temprano. —Tienes que bajar en la tercera parada, la estación central —le explicó—. Valentina te va a esperar allí con un cartel con tu nombre.",
          "Emilio subió al tren con su mochila y se sentó junto a la ventana. Durante el viaje, miraba el paisaje: montañas, ríos y pueblos pequeños. Estaba emocionado, pero también contaba las paradas con cuidado.",
          "Después de una hora y media, el tren llegó a una estación grande con mucha gente. Emilio pensó que era la estación central, así que bajó del tren rápidamente. Pero cuando miró el letrero, vio que no era la parada correcta.",
          "Emilio sintió pánico por un momento. No sabía qué hacer. Entonces recordó las palabras de su mamá: —Si tienes un problema, busca a un empleado del tren con uniforme.",
          "Emilio encontró a una empleada y le explicó su problema. La mujer fue muy amable y lo ayudó a subir al próximo tren hacia la estación central. Ella le dijo: —No te preocupes, esto les pasa a muchas personas.",
          "Veinte minutos después, Emilio por fin llegó a la estación central. Vio a Valentina con un cartel grande que decía su nombre. Se abrazaron y Emilio le contó toda la aventura, riéndose de su error."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why was Emilio traveling by train?",
        "options": [
          "To go to a new school",
          "To visit his cousin Valentina in the city",
          "To move to a new town",
          "To go on a school field trip"
        ],
        "correctIndex": 1,
        "explanation": "The story says \"Emilio iba a viajar solo en tren por primera vez para visitarla\" (Emilio was going to travel alone by train for the first time to visit her, his cousin Valentina)."
      },
      {
        "type": "multiple-choice",
        "question": "What mistake did Emilio make on the trip?",
        "options": [
          "He missed the train completely",
          "He got off at the wrong station",
          "He forgot his backpack",
          "He fell asleep and missed his stop"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"vio que no era la parada correcta\" (he saw that it was not the correct stop)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Emilio remember to do when he had a problem?",
        "options": [
          "Call his mom on the phone",
          "Cry until someone noticed him",
          "Look for a train employee in uniform",
          "Walk to find the station alone"
        ],
        "correctIndex": 2,
        "explanation": "He remembered his mom's words: \"busca a un empleado del tren con uniforme\" (look for a train employee in uniform)."
      },
      {
        "type": "multiple-choice",
        "question": "How did the story end?",
        "options": [
          "Emilio never found his cousin",
          "Emilio's mom had to come get him",
          "Emilio missed the visit entirely",
          "Emilio arrived and found Valentina, then told her about the adventure"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Emilio por fin llegó a la estación central. Vio a Valentina... Se abrazaron y Emilio le contó toda la aventura\" (Emilio finally arrived at the central station. He saw Valentina... They hugged and Emilio told her the whole adventure)."
      }
    ]
  },
  {
    "slug": "la-caminata-en-la-montana",
    "level": "A2",
    "number": 115,
    "title": "La caminata en la montaña",
    "summary": "A girl hikes a long mountain trail with her father and reaches the summit.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Renata y su papá decidieron hacer una caminata a la montaña un sábado por la mañana. El sendero era largo, casi ocho kilómetros hasta la cima. Renata nunca había hecho una caminata tan larga.",
          "Se levantaron temprano y prepararon una mochila con agua, frutas y sándwiches. El papá de Renata le dijo: —Vamos a caminar despacio, paso a paso. No es una carrera.",
          "Durante la primera hora, Renata caminaba con mucha energía y hablaba sin parar. Pero después de dos horas, le empezaron a doler las piernas y quería regresar a casa. —Estoy muy cansada, papá. No puedo más —dijo.",
          "Su papá se sentó con ella en una roca grande. Le dio agua y una fruta. —Cada persona necesita descansar a veces —le explicó—. Después de descansar, vas a sentirte mejor.",
          "Después de quince minutos de descanso, Renata se sintió con más energía. Decidió continuar, aunque caminaba más lento que antes. Su papá caminaba a su lado y la animaba con cada paso.",
          "Por fin, después de cuatro horas, llegaron a la cima de la montaña. Desde allí, podían ver todo el valle, los ríos y los pueblos pequeños abajo. La vista era increíble.",
          "Renata se sentó en una roca y miró el paisaje con una sonrisa grande. —Valió la pena caminar tanto —dijo—. Ahora entiendo por qué te gusta tanto la montaña, papá. —Los dos comieron sus sándwiches y disfrutaron del momento juntos."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "How long was the trail to the top of the mountain?",
        "options": [
          "Two kilometers",
          "Almost eight kilometers",
          "Twenty kilometers",
          "One kilometer"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"El sendero era largo, casi ocho kilómetros hasta la cima\" (The trail was long, almost eight kilometers to the summit)."
      },
      {
        "type": "multiple-choice",
        "question": "What happened after two hours of hiking?",
        "options": [
          "Renata's legs started to hurt and she wanted to go back",
          "Renata ran ahead of her dad",
          "They got lost on the trail",
          "It started to rain heavily"
        ],
        "correctIndex": 0,
        "explanation": "The text says \"le empezaron a doler las piernas y quería regresar a casa\" (her legs started to hurt and she wanted to go back home)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Renata's dad do when she got tired?",
        "options": [
          "He let her rest on a rock and gave her water and fruit",
          "He carried her the rest of the way",
          "He told her to give up and go home",
          "He called someone to pick them up"
        ],
        "correctIndex": 0,
        "explanation": "The story says \"Su papá se sentó con ella en una roca grande. Le dio agua y una fruta\" (Her dad sat with her on a big rock. He gave her water and fruit)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Renata feel when they reached the top?",
        "options": [
          "She regretted going on the hike",
          "She was too tired to notice the view",
          "She wanted to leave immediately",
          "She felt it was worth it and understood why her dad loved the mountain"
        ],
        "correctIndex": 3,
        "explanation": "Renata says, \"Valió la pena caminar tanto... Ahora entiendo por qué te gusta tanto la montaña, papá\" (It was worth walking so much... Now I understand why you like the mountain so much, dad)."
      }
    ]
  },
  {
    "slug": "el-videojuego-nuevo",
    "level": "A2",
    "number": 116,
    "title": "El videojuego nuevo",
    "summary": "Two friends learn to share a new video game controller fairly.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Leo recibió una consola de videojuegos nueva como regalo. Estaba muy emocionado porque el juego más popular de la escuela era «Aventura Espacial», un juego de dos jugadores. Invitó a su mejor amigo, Sam, a jugar en su casa.",
          "Cuando Sam llegó, los dos niños empezaron a jugar juntos. Al principio, Leo quería quedarse con el mejor control, el nuevo. Le dio a Sam el control viejo, que no funcionaba muy bien.",
          "Sam se sintió un poco mal, pero no dijo nada al principio. Después de media hora, Sam perdió el juego varias veces porque su control no respondía bien. —Este control es difícil de usar —le dijo a Leo, un poco frustrado.",
          "Leo se dio cuenta de que estaba siendo egoísta con su mejor amigo. Pensó un momento y comprendió que la situación no era justa. Decidió cambiar los controles.",
          "—Toma, usa el control nuevo —le dijo Leo a Sam—. Es más justo si compartimos. —Sam sonrió y aceptó el control nuevo con gusto.",
          "Con el control nuevo, Sam jugó mucho mejor y superó varios niveles del juego. Los dos amigos se rieron mucho y trabajaron juntos como equipo para pasar la parte más difícil del juego.",
          "Al final de la tarde, Leo entendió algo importante: los videojuegos son más divertidos cuando los amigos comparten y juegan de manera justa. Desde ese día, Leo y Sam siempre alternaban quién usaba el control nuevo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What did Leo do at first with the new controller?",
        "options": [
          "He shared it right away",
          "He gave it to Sam immediately",
          "He broke it by accident",
          "He kept it for himself and gave Sam the old one"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Le dio a Sam el control viejo, que no funcionaba muy bien\" (He gave Sam the old controller, which didn't work very well)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Sam feel about the old controller?",
        "options": [
          "He loved using it",
          "He found it difficult to use and felt frustrated",
          "He didn't notice any problem with it",
          "He broke it on purpose"
        ],
        "correctIndex": 1,
        "explanation": "Sam says, \"Este control es difícil de usar\" (This controller is hard to use)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Leo decide to do after realizing the situation?",
        "options": [
          "Stop playing altogether",
          "Ask Sam to leave his house",
          "Give Sam the new controller because it was fairer to share",
          "Buy another game console"
        ],
        "correctIndex": 2,
        "explanation": "Leo says, \"Es más justo si compartimos\" (It's fairer if we share), and gives Sam the new controller."
      },
      {
        "type": "multiple-choice",
        "question": "What did Leo learn from this experience?",
        "options": [
          "Video games are only fun when played alone",
          "New controllers are always better than old ones",
          "Sam should always get the old controller",
          "Games are more fun when friends share and play fairly"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"los videojuegos son más divertidos cuando los amigos comparten y juegan de manera justa\" (video games are more fun when friends share and play fairly)."
      }
    ]
  },
  {
    "slug": "el-club-de-robotica",
    "level": "A2",
    "number": 117,
    "title": "El club de robótica",
    "summary": "A robotics club fixes a last-minute problem with their robot before a competition.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "En la escuela de Julia, había un club de robótica después de las clases. Julia y sus tres compañeros de equipo, Kevin, Ana y Simón, construyeron un robot pequeño durante tres meses. El robot podía mover objetos y seguir una línea en el suelo.",
          "Su maestra, la señora Ortiz, los ayudó a preparar el robot para una competencia regional. Iban a competir contra otras diez escuelas. El equipo practicaba todos los días después de las clases.",
          "El día de la competencia, el equipo llegó temprano con el robot en una caja especial. Estaban muy nerviosos, pero también emocionados. Cuando llegó su turno, pusieron el robot en la pista de competencia.",
          "Pero cuando encendieron el robot, algo no funcionó bien. El robot se movía en círculos y no seguía la línea correctamente. Kevin sintió pánico porque no entendía el problema.",
          "Julia revisó rápidamente los cables del robot. Encontró un cable suelto cerca del sensor. Con mucho cuidado, conectó el cable de nuevo mientras los jueces esperaban.",
          "El equipo pidió unos minutos más para probar el robot otra vez. Los jueces lo permitieron. Esta vez, el robot funcionó perfectamente y siguió la línea sin errores.",
          "Al final del día, el equipo de Julia ganó el tercer lugar de la competencia, un resultado excelente para su primer año. Estaban muy orgullosos, y la señora Ortiz les dijo: —El próximo año, ustedes van a ganar el primer lugar, estoy segura."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What could the robot do?",
        "options": [
          "Fly and take photos",
          "Move objects and follow a line on the ground",
          "Talk and answer questions",
          "Cook simple food"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"El robot podía mover objetos y seguir una línea en el suelo\" (The robot could move objects and follow a line on the ground)."
      },
      {
        "type": "multiple-choice",
        "question": "What went wrong at the competition?",
        "options": [
          "The robot didn't turn on at all",
          "The robot moved in circles and didn't follow the line correctly",
          "They forgot the robot at home",
          "Another team's robot broke theirs"
        ],
        "correctIndex": 1,
        "explanation": "The story says \"El robot se movía en círculos y no seguía la línea correctamente\" (The robot moved in circles and didn't follow the line correctly)."
      },
      {
        "type": "multiple-choice",
        "question": "What was the problem, and who fixed it?",
        "options": [
          "A dead battery, fixed by Kevin",
          "A loose cable near the sensor, fixed by Julia",
          "A broken wheel, fixed by Ana",
          "A software error, fixed by the teacher"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Encontró un cable suelto cerca del sensor. Con mucho cuidado, conectó el cable de nuevo\" (She found a loose cable near the sensor. Carefully, she reconnected the cable) - Julia found and fixed it."
      },
      {
        "type": "multiple-choice",
        "question": "What place did the team finish in the competition?",
        "options": [
          "Third place",
          "First place",
          "Last place",
          "They were disqualified"
        ],
        "correctIndex": 0,
        "explanation": "The text says \"el equipo de Julia ganó el tercer lugar de la competencia\" (Julia's team won third place in the competition)."
      }
    ]
  },
  {
    "slug": "la-clase-de-mecanografia",
    "level": "A2",
    "number": 118,
    "title": "La clase de mecanografía",
    "summary": "A slow typist practices with a computer game to get ready for a typing test.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "En la clase de computación, el maestro anunció una prueba de mecanografía para el final del mes. Los estudiantes tenían que escribir en el teclado lo más rápido posible, sin mirar las teclas.",
          "Óscar escribía muy lento porque siempre miraba el teclado para encontrar cada letra. Sus compañeros ya escribían mucho más rápido que él. Óscar estaba preocupado por la prueba.",
          "Su hermana mayor, Carla, le mostró un juego de computadora para practicar mecanografía. En el juego, las palabras caían desde arriba de la pantalla. Si Óscar no escribía la palabra a tiempo, la palabra caía al suelo y él perdía un punto.",
          "Óscar practicó con el juego todos los días durante veinte minutos. Al principio, perdía el juego rápidamente porque las palabras caían muy rápido para él. Pero con la práctica, empezó a mejorar poco a poco.",
          "Después de dos semanas, Óscar ya no necesitaba mirar el teclado tanto. Sus dedos recordaban dónde estaban las letras. También escribía más palabras por minuto que antes.",
          "El día de la prueba, el maestro les dio un texto para escribir en cinco minutos. Óscar escribió con confianza, casi sin mirar el teclado. Terminó el texto completo con dos minutos de sobra.",
          "Cuando el maestro anunció los resultados, Óscar se sorprendió: escribía casi tan rápido como los mejores estudiantes de la clase. Estaba muy orgulloso de su progreso y decidió seguir practicando con el juego de su hermana."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why was Óscar worried about the typing test?",
        "options": [
          "He didn't like computers",
          "He typed very slowly because he always looked at the keyboard",
          "He was going to be absent that day",
          "He didn't understand the assignment"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Óscar escribía muy lento porque siempre miraba el teclado\" (Óscar typed very slowly because he always looked at the keyboard)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Óscar practice typing?",
        "options": [
          "He copied words from a book by hand",
          "He took private typing lessons",
          "He asked his teacher for extra homework",
          "He used a computer game where words fell down the screen"
        ],
        "correctIndex": 3,
        "explanation": "The text describes \"un juego de computadora para practicar mecanografía... las palabras caían desde arriba de la pantalla\" (a computer game to practice typing... words fell from the top of the screen)."
      },
      {
        "type": "multiple-choice",
        "question": "What changed after two weeks of practice?",
        "options": [
          "Nothing really changed",
          "He no longer needed to look at the keyboard as much",
          "He gave up on typing practice",
          "He got a brand new computer"
        ],
        "correctIndex": 1,
        "explanation": "The story says \"Óscar ya no necesitaba mirar el teclado tanto\" (Óscar no longer needed to look at the keyboard as much)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Óscar do on the typing test?",
        "options": [
          "He failed the test completely",
          "He refused to take the test",
          "He was the slowest in the class",
          "He finished early and typed almost as fast as the best students"
        ],
        "correctIndex": 3,
        "explanation": "The text says he \"escribía casi tan rápido como los mejores estudiantes de la clase\" (typed almost as fast as the best students in the class)."
      }
    ]
  },
  {
    "slug": "la-eleccion-de-la-clase",
    "level": "A2",
    "number": 119,
    "title": "La elección de la clase",
    "summary": "Two friends run against each other for class president and stay close friends.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Todos los años, la clase de quinto grado elegía a un presidente de la clase. Este año, dos estudiantes decidieron participar: Sara y su amigo Rodrigo. Los dos eran buenos amigos desde primer grado.",
          "Sara quería ser presidenta porque tenía muchas ideas: más tiempo de recreo y una fiesta al final del año. Rodrigo también tenía buenas ideas, como un club de lectura y más actividades deportivas.",
          "Durante una semana, los dos candidatos hicieron carteles y hablaron con sus compañeros sobre sus ideas. A veces, era un poco incómodo porque competían el uno contra el otro, pero seguían siendo amigos.",
          "El día de las elecciones, cada candidato dio un discurso corto frente a la clase. Sara habló con confianza sobre sus planes. Después, Rodrigo también habló bien y explicó sus ideas para ser un buen líder.",
          "Los estudiantes votaron en secreto con papelitos. La maestra contó los votos frente a la clase. Al final, Rodrigo ganó la elección por solo tres votos más que Sara.",
          "Sara se sintió un poco decepcionada, pero no estaba enojada con Rodrigo. Después de la clase, ella caminó hacia él y le dio la mano. —Felicidades, Rodrigo. Vas a ser un gran presidente —le dijo con una sonrisa sincera.",
          "Rodrigo apreció mucho las palabras de Sara. —Gracias, Sara. Necesito tu ayuda para organizar el club de lectura —le dijo. Trabajaron juntos durante el año, y la amistad entre ellos se hizo aún más fuerte."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Who ran for class president?",
        "options": [
          "Sara and her teacher",
          "Sara and her friend Rodrigo",
          "Rodrigo and his brother",
          "Three different students"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"dos estudiantes decidieron participar: Sara y su amigo Rodrigo\" (two students decided to run: Sara and her friend Rodrigo)."
      },
      {
        "type": "multiple-choice",
        "question": "Who won the election, and by how much?",
        "options": [
          "Rodrigo won by three votes",
          "Sara won by ten votes",
          "The vote was a tie",
          "Neither of them won"
        ],
        "correctIndex": 0,
        "explanation": "The text says \"Rodrigo ganó la elección por solo tres votos más que Sara\" (Rodrigo won the election by only three more votes than Sara)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Sara react to losing the election?",
        "options": [
          "She was angry and stopped talking to Rodrigo",
          "She demanded a recount of the votes",
          "She cried in front of the whole class",
          "She was disappointed but congratulated him sincerely"
        ],
        "correctIndex": 3,
        "explanation": "Sara tells him, \"Felicidades, Rodrigo. Vas a ser un gran presidente\" (Congratulations, Rodrigo. You're going to be a great president)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Rodrigo ask Sara to help with?",
        "options": [
          "His math homework",
          "Writing his speech",
          "Counting the election votes",
          "Organizing the reading club"
        ],
        "correctIndex": 3,
        "explanation": "Rodrigo says, \"Necesito tu ayuda para organizar el club de lectura\" (I need your help to organize the reading club)."
      }
    ]
  },
  {
    "slug": "el-mural-de-la-escuela",
    "level": "A2",
    "number": 120,
    "title": "El mural de la escuela",
    "summary": "A shy girl's hidden talent for drawing is chosen for the school mural.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La directora de la escuela quería pintar un mural grande en la pared del patio. Pidió ideas y dibujos a todos los estudiantes de arte. El tema del mural era «Nuestra comunidad».",
          "Paola era una niña muy tímida que casi nunca hablaba en clase. Pero le encantaba dibujar, y en su cuaderno tenía dibujos hermosos de árboles, animales y personas. Nadie en la escuela sabía sobre su talento.",
          "Su maestra de arte, la señora Campos, vio uno de los cuadernos de Paola por accidente. —Paola, tus dibujos son increíbles —le dijo—. ¿Por qué no compartes uno para el mural?",
          "Paola se puso nerviosa, pero decidió mostrar su dibujo de un árbol grande con pájaros de colores. A la señora Campos y a los otros estudiantes les encantó inmediatamente. Eligieron el dibujo de Paola como la idea principal del mural.",
          "Durante dos semanas, un grupo de diez estudiantes trabajó en el mural después de las clases. Paola, aunque tímida, dirigía el proyecto porque sabía exactamente cómo debía verse cada parte.",
          "Al principio, a Paola le costaba dar instrucciones a sus compañeros porque no le gustaba hablar en público. Pero poco a poco, ganó más confianza y empezó a explicar sus ideas con claridad.",
          "Cuando terminaron el mural, toda la escuela lo celebró con una pequeña fiesta. El árbol grande de Paola, con sus pájaros de colores, estaba en el centro de la pared. Desde ese día, Paola habló mucho más en clase y se sintió orgullosa de su talento."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What was special about Paola before this story happened?",
        "options": [
          "She was the best athlete in school",
          "She was shy but had a hidden talent for drawing",
          "She was the class president",
          "She didn't like school at all"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"le encantaba dibujar, y en su cuaderno tenía dibujos hermosos... Nadie en la escuela sabía sobre su talento\" (she loved drawing, and her notebook had beautiful drawings... Nobody at school knew about her talent)."
      },
      {
        "type": "multiple-choice",
        "question": "How was Paola's drawing talent discovered?",
        "options": [
          "She showed it to the whole class herself",
          "Her mother sent it to the school",
          "She entered it in a contest",
          "Her art teacher saw her notebook by accident"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Su maestra de arte, la señora Campos, vio uno de los cuadernos de Paola por accidente\" (Her art teacher, Mrs. Campos, saw one of Paola's notebooks by accident)."
      },
      {
        "type": "multiple-choice",
        "question": "What was chosen as the main idea for the mural?",
        "options": [
          "A soccer field",
          "A photo of the school building",
          "A map of the city",
          "Paola's drawing of a big tree with colorful birds"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Eligieron el dibujo de Paola como la idea principal del mural\" (They chose Paola's drawing as the main idea for the mural)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Paola change by the end of the story?",
        "options": [
          "She gained confidence and spoke much more in class",
          "She became less interested in art",
          "She left the mural project unfinished",
          "She remained just as shy as before"
        ],
        "correctIndex": 0,
        "explanation": "The text says \"Paola habló mucho más en clase y se sintió orgullosa de su talento\" (Paola spoke much more in class and felt proud of her talent)."
      }
    ]
  },
  {
    "slug": "el-concurso-de-matematicas",
    "level": "A2",
    "number": 121,
    "title": "El concurso de matemáticas",
    "summary": "A boy who dislikes math gets help from a classmate and does well in a math contest.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "A Iker no le gustaban mucho las matemáticas. Pensaba que los números eran aburridos y difíciles. Pero su maestro, el señor Domínguez, vio algo especial en él: Iker era muy bueno resolviendo problemas de lógica.",
          "El señor Domínguez lo invitó a participar en el concurso de matemáticas de la escuela. Al principio, Iker dijo que no, porque tenía miedo de perder frente a toda la escuela. Pero su maestro insistió.",
          "—No tienes que ganar —le dijo el señor Domínguez—. Solo tienes que intentarlo y aprender algo nuevo. Iker finalmente aceptó participar.",
          "Su compañera de clase, Noa, era muy buena en matemáticas y decidió ayudarlo a practicar. Todos los días, después de la escuela, estudiaban juntos problemas de multiplicación, división y fracciones.",
          "Al principio, Iker cometía muchos errores y se frustraba fácilmente. Pero Noa era paciente y le explicaba cada problema de una manera diferente hasta que él lo entendía. Poco a poco, Iker mejoró mucho.",
          "El día del concurso, Iker estaba nervioso, pero también preparado. Resolvió los problemas uno por uno, con calma y concentración. Usó las técnicas que Noa le enseñó durante las semanas de práctica.",
          "Al final, Iker no ganó el primer lugar, pero terminó en un sorprendente segundo lugar entre cincuenta estudiantes. Estaba muy feliz con su resultado. Desde ese día, empezó a pensar que las matemáticas no eran tan aburridas después de todo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What did the teacher notice about Iker?",
        "options": [
          "He was the best at spelling",
          "He was very good at solving logic problems",
          "He never did his homework",
          "He wanted to become a teacher"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Iker era muy bueno resolviendo problemas de lógica\" (Iker was very good at solving logic problems)."
      },
      {
        "type": "multiple-choice",
        "question": "Who helped Iker practice for the competition?",
        "options": [
          "His teacher, the señor Domínguez",
          "His older sister",
          "An online tutor",
          "His classmate Noa"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Su compañera de clase, Noa... decidió ayudarlo a practicar\" (His classmate Noa decided to help him practice)."
      },
      {
        "type": "multiple-choice",
        "question": "What place did Iker finish in the competition?",
        "options": [
          "First place",
          "A surprising second place out of fifty students",
          "Last place",
          "He did not finish the competition"
        ],
        "correctIndex": 1,
        "explanation": "The text says he \"terminó en un sorprendente segundo lugar entre cincuenta estudiantes\" (finished in a surprising second place among fifty students)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Iker's attitude toward math change by the end?",
        "options": [
          "He still hated math",
          "He decided to quit school",
          "He became arrogant about his math skills",
          "He began to think math wasn't so boring after all"
        ],
        "correctIndex": 3,
        "explanation": "The text says he \"empezó a pensar que las matemáticas no eran tan aburridas después de todo\" (began to think that math wasn't so boring after all)."
      }
    ]
  },
  {
    "slug": "el-partido-de-voleibol",
    "level": "A2",
    "number": 122,
    "title": "El partido de vóleibol",
    "summary": "A volleyball player overcomes her fear of serving to help her team win.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Ximena jugaba vóleibol en el equipo de su escuela desde hacía un año. Le gustaba mucho el deporte, pero tenía un problema: le costaba mucho sacar bien la pelota. Sus saques casi siempre salían fuera de la cancha.",
          "Antes del partido más importante del año, contra la escuela rival, la entrenadora practicó saques con Ximena todos los días. —Necesitas doblar más las rodillas y mirar la pelota —le explicó la entrenadora.",
          "El día del partido, el gimnasio estaba lleno de estudiantes y padres. Ximena estaba muy nerviosa porque sabía que iba a sacar en algún momento del partido. Su equipo, Las Panteras, jugaba contra Las Estrellas.",
          "En el segundo set, el marcador estaba muy igualado: veinticuatro a veintitrés para Las Panteras. La entrenadora eligió a Ximena para el próximo saque, un momento muy importante del partido.",
          "Ximena caminó hacia la línea de saque con las manos temblorosas. Recordó las palabras de su entrenadora: doblar las rodillas y mirar la pelota. Respiró profundamente y sacó la pelota con fuerza.",
          "La pelota voló por encima de la red y cayó dentro de la cancha del equipo rival, que no pudo devolverla a tiempo. ¡Las Panteras ganaron el punto y el set! Todo el equipo gritó de alegría y corrió a abrazar a Ximena.",
          "Al final, Las Panteras ganaron el partido completo. Ximena se sintió muy orgullosa porque su saque difícil fue el punto decisivo. Después del partido, siguió practicando cada semana para mejorar aún más."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What was Ximena's weakness in volleyball?",
        "options": [
          "Serving - her serves usually went out of bounds",
          "Blocking the ball",
          "Passing to teammates",
          "Running fast"
        ],
        "correctIndex": 0,
        "explanation": "The text says \"le costaba mucho sacar bien la pelota. Sus saques casi siempre salían fuera de la cancha\" (it was very hard for her to serve well; her serves almost always went outside the court)."
      },
      {
        "type": "multiple-choice",
        "question": "What advice did the coach give Ximena?",
        "options": [
          "To bend her knees more and watch the ball",
          "To always hit the ball as hard as possible",
          "To serve underhand only",
          "To let a teammate serve instead of her"
        ],
        "correctIndex": 0,
        "explanation": "The coach explains, \"Necesitas doblar más las rodillas y mirar la pelota\" (You need to bend your knees more and watch the ball)."
      },
      {
        "type": "multiple-choice",
        "question": "What happened when Ximena served at the important moment?",
        "options": [
          "The ball went out of bounds again",
          "She missed the ball completely",
          "The other team called a foul",
          "The ball landed in the opposing court and they couldn't return it"
        ],
        "correctIndex": 3,
        "explanation": "The text says the ball \"cayó dentro de la cancha del equipo rival, que no pudo devolverla a tiempo\" (landed inside the rival team's court, which couldn't return it in time)."
      },
      {
        "type": "multiple-choice",
        "question": "How did the match end?",
        "options": [
          "Las Panteras lost the match",
          "The match ended in a tie",
          "The match was cancelled",
          "Las Panteras won the whole match"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Las Panteras ganaron el partido completo\" (Las Panteras won the entire match)."
      }
    ]
  },
  {
    "slug": "las-clases-de-tenis",
    "level": "A2",
    "number": 123,
    "title": "Las clases de tenis",
    "summary": "A boy learns to stop comparing himself to a friend and focus on his own tennis progress.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Adrián empezó a tomar clases de tenis en el verano. Su amigo Beto también tomaba las mismas clases, pero Beto aprendía mucho más rápido. Adrián se sentía frustrado porque siempre comparaba su juego con el de Beto.",
          "Cada clase, el instructor, el señor Ibáñez, les enseñaba un golpe nuevo: el saque, el revés, la volea. Beto entendía todo rápidamente y golpeaba la pelota con mucha fuerza y precisión.",
          "Adrián, en cambio, necesitaba más tiempo para entender cada movimiento. Sus golpes eran más débiles que los de Beto, y muchas veces la pelota no pasaba por encima de la red. —Nunca voy a ser tan bueno como Beto —pensaba Adrián, triste.",
          "Un día, después de una clase difícil, el señor Ibáñez habló con Adrián en privado. —Cada estudiante aprende a su propio ritmo —le dijo—. No compares tu progreso con el de otra persona. Compáralo con tu propio progreso de la semana pasada.",
          "Adrián pensó mucho en esas palabras. Decidió dejar de mirar a Beto y, en cambio, empezó a fijarse en sus propios errores y mejoras. Practicaba solo contra la pared de su casa todos los días.",
          "Después de un mes, Adrián notó grandes cambios. Sus golpes eran más fuertes y más precisos que antes. Ya no fallaba tantos golpes, y empezó a disfrutar el tenis mucho más que al principio.",
          "Al final del verano, Adrián y Beto jugaron un partido amistoso. Adrián perdió el partido, pero jugó mucho mejor que en la primera clase. Se sintió orgulloso de su propio progreso, sin comparar más su juego con el de su amigo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why did Adrián feel frustrated at first?",
        "options": [
          "He didn't like his instructor",
          "He kept comparing his tennis to his friend Beto, who learned faster",
          "He didn't want to play tennis at all",
          "He lost his racket"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Adrián se sentía frustrado porque siempre comparaba su juego con el de Beto\" (Adrián felt frustrated because he always compared his game to Beto's)."
      },
      {
        "type": "multiple-choice",
        "question": "What advice did the instructor give Adrián?",
        "options": [
          "To quit tennis and try another sport",
          "To compare his progress with his own past progress, not with Beto's",
          "To only ever practice with Beto",
          "To switch to a different sport entirely"
        ],
        "correctIndex": 1,
        "explanation": "The instructor tells him, \"No compares tu progreso con el de otra persona. Compáralo con tu propio progreso de la semana pasada\" (Don't compare your progress with someone else's. Compare it with your own progress from last week)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Adrián practice after receiving this advice?",
        "options": [
          "He stopped practicing entirely",
          "He hired a private coach",
          "He switched to a different instructor",
          "He practiced alone against the wall at home every day"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Practicaba solo contra la pared de su casa todos los días\" (He practiced alone against the wall of his house every day)."
      },
      {
        "type": "multiple-choice",
        "question": "What happened at the friendly match at the end of summer?",
        "options": [
          "Adrián lost but played much better than in his first class, and felt proud",
          "Adrián won easily",
          "The match was cancelled",
          "Beto refused to play him"
        ],
        "correctIndex": 0,
        "explanation": "The text says \"Adrián perdió el partido, pero jugó mucho mejor que en la primera clase. Se sintió orgulloso de su propio progreso\" (Adrián lost the match, but played much better than in the first class. He felt proud of his own progress)."
      }
    ]
  },
  {
    "slug": "perdidos-en-el-aeropuerto",
    "level": "A2",
    "number": 124,
    "title": "Perdidos en el aeropuerto",
    "summary": "A little brother wanders off in a busy airport and his sister finds help to locate him.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La familia de Mía viajaba a otro país para visitar a unos parientes. Durante el viaje, tuvieron que esperar en un aeropuerto muy grande para cambiar de avión. Mía tenía doce años y su hermano menor, Toby, tenía siete.",
          "Mientras esperaban su próximo vuelo, la mamá de Mía fue a comprar comida en una tienda cerca de la puerta. Les dijo a los niños: —Quédense aquí, sentados, no se muevan.",
          "Pero Toby vio una tienda de juguetes al otro lado del pasillo y, sin pensarlo, caminó hacia allí para mirar los aviones de juguete. Cuando Mía se dio cuenta, su hermano ya no estaba en su asiento.",
          "Mía sintió mucho miedo. Buscó a Toby por todos lados, pero no lo encontraba entre la multitud de gente. Recordó un consejo de su papá: —Si tienes un problema, busca a un empleado del aeropuerto. —Decidió hacer exactamente eso.",
          "Una empleada con un uniforme azul escuchó la historia de Mía. Inmediatamente, usó su radio para hablar con otros empleados sobre un niño perdido de siete años. En pocos minutos, encontraron a Toby mirando los aviones por una ventana grande.",
          "Toby no sabía que había un problema. Estaba muy feliz mirando los aviones despegar y aterrizar. No entendía por qué su hermana y la empleada parecían tan preocupadas.",
          "Cuando la mamá regresó con la comida, Mía le contó todo lo que pasó. La mamá abrazó fuerte a los dos niños y le explicó a Toby por qué era importante quedarse cerca de la familia en lugares grandes como el aeropuerto. Desde ese día, Toby siempre caminaba de la mano de su hermana en los aeropuertos."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "What did Toby do while his mom went to buy food?",
        "options": [
          "He stayed seated the whole time",
          "He walked to a toy store to look at toy airplanes",
          "He fell asleep in his seat",
          "He went to find his mom"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"Toby vio una tienda de juguetes al otro lado del pasillo... caminó hacia allí para mirar los aviones de juguete\" (Toby saw a toy store across the aisle... he walked over to look at the toy airplanes)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Mía do when she realized Toby was missing?",
        "options": [
          "She panicked and did nothing",
          "She left the airport to search outside",
          "She called the police herself",
          "She looked for an airport employee to ask for help"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Si tienes un problema, busca a un empleado del aeropuerto. —Decidió hacer exactamente eso\" (If you have a problem, look for an airport employee. She decided to do exactly that)."
      },
      {
        "type": "multiple-choice",
        "question": "Where did they find Toby?",
        "options": [
          "At the food store",
          "Asleep on a bench",
          "In the bathroom",
          "Looking at airplanes through a big window"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"encontraron a Toby mirando los aviones por una ventana grande\" (they found Toby watching the planes through a big window)."
      },
      {
        "type": "multiple-choice",
        "question": "How did Toby feel during the whole situation?",
        "options": [
          "Terrified and crying",
          "Angry at his sister",
          "Hungry and tired",
          "Happy watching the planes, not realizing there was a problem"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Toby no sabía que había un problema. Estaba muy feliz mirando los aviones despegar y aterrizar\" (Toby didn't know there was a problem. He was very happy watching the planes take off and land)."
      }
    ]
  },
  {
    "slug": "el-dron-nuevo",
    "level": "A2",
    "number": 125,
    "title": "El dron nuevo",
    "summary": "A boy crashes his new drone but learns to fly it and finishes a school video project.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "Simón recibió un dron pequeño como regalo de su tío. Estaba muy emocionado porque quería usarlo para un proyecto de la escuela: un video sobre su barrio desde el aire.",
          "El primer día, Simón llevó el dron al parque cerca de su casa. Sin leer las instrucciones, encendió el dron y lo hizo volar muy alto y muy rápido. No sabía controlarlo bien todavía.",
          "De repente, el dron chocó contra un árbol grande y cayó al suelo. Una de las hélices se rompió. Simón se sintió muy triste porque pensaba que había arruinado su regalo nuevo.",
          "Su tío lo llamó por teléfono esa noche. —Todos los pilotos de drones chocan al principio —le dijo, riéndose—. Necesitas leer el manual y practicar en un espacio abierto y sin árboles.",
          "Simón pidió una hélice nueva y su tío se la envió por correo. Mientras esperaba, leyó todo el manual del dron con mucho cuidado. Aprendió sobre los controles, la velocidad y cómo aterrizar con seguridad.",
          "Con la hélice nueva, Simón practicó en un campo grande y vacío, lejos de árboles y edificios. Al principio, volaba despacio y con cuidado. Poco a poco, ganó más confianza y control.",
          "Después de dos semanas de práctica, Simón grabó un video hermoso de su barrio desde el aire para su proyecto escolar. Sus compañeros de clase quedaron impresionados con las imágenes. Su maestra le dio la nota más alta de la clase por su trabajo creativo."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "Why did Simón want to use the drone?",
        "options": [
          "To race his friends",
          "To make a video of his neighborhood for a school project",
          "To sell it to a classmate",
          "To take it apart and study it"
        ],
        "correctIndex": 1,
        "explanation": "The text says he wanted to use it \"para un proyecto de la escuela: un video sobre su barrio desde el aire\" (for a school project: a video of his neighborhood from the air)."
      },
      {
        "type": "multiple-choice",
        "question": "What happened the first time Simón flew the drone?",
        "options": [
          "It crashed into a tree and broke a propeller",
          "It worked perfectly",
          "It flew away and got lost forever",
          "It never turned on at all"
        ],
        "correctIndex": 0,
        "explanation": "The text says \"el dron chocó contra un árbol grande y cayó al suelo. Una de las hélices se rompió\" (the drone crashed into a big tree and fell to the ground. One of the propellers broke)."
      },
      {
        "type": "multiple-choice",
        "question": "What advice did his uncle give him?",
        "options": [
          "To give up on the drone completely",
          "To only fly the drone indoors",
          "To buy a completely new drone",
          "To read the manual and practice in an open space without trees"
        ],
        "correctIndex": 3,
        "explanation": "His uncle tells him, \"Necesitas leer el manual y practicar en un espacio abierto y sin árboles\" (You need to read the manual and practice in an open space without trees)."
      },
      {
        "type": "multiple-choice",
        "question": "How did the school project turn out in the end?",
        "options": [
          "Simón never finished the video",
          "The drone broke again and he couldn't finish",
          "His teacher didn't like the video at all",
          "Simón made a great video and got the highest grade in the class"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Su maestra le dio la nota más alta de la clase por su trabajo creativo\" (His teacher gave him the highest grade in the class for his creative work)."
      }
    ]
  },
  {
    "slug": "el-viaje-de-esqui",
    "level": "A2",
    "number": 126,
    "title": "El viaje de esquí",
    "summary": "A girl who has never skied falls many times but skis down the whole mountain by the trip's end.",
    "duration": "6 min",
    "sections": [
      {
        "heading": "Lectura",
        "body": [
          "La escuela de Lucía organizó un viaje de tres días a las montañas para esquiar. Era la primera vez que Lucía iba a esquiar, y estaba muy nerviosa porque nunca había practicado este deporte.",
          "El primer día, un instructor les enseñó a todos los estudiantes cómo ponerse los esquís y cómo pararse sin caerse. Lucía escuchaba con atención, pero cuando intentó pararse por primera vez, se cayó inmediatamente.",
          "Durante toda la mañana, Lucía se cayó muchas veces: en la nieve, cerca del telesilla, y hasta en la pista más fácil de la montaña. Algunos estudiantes se reían un poco, y Lucía se sentía avergonzada.",
          "Su amiga Valeria, que ya sabía esquiar un poco, se quedó con ella para ayudarla. —No te preocupes por las caídas —le dijo—. Todos se caen cuando aprenden. Lo importante es levantarse otra vez.",
          "Con la ayuda de Valeria, Lucía practicó los movimientos básicos: cómo doblar las rodillas, cómo frenar y cómo girar. Poco a poco, se caía menos y esquiaba con más control.",
          "El segundo día, Lucía ya podía bajar la pista fácil sin caerse ni una vez. Se sentía mucho más segura que el primer día. Decidió intentar una pista un poco más difícil con Valeria.",
          "El último día del viaje, Lucía bajó toda la montaña, desde arriba hasta abajo, sin caerse. Cuando llegó al final, gritó de alegría y abrazó a Valeria. —¡Esquiar es mi deporte favorito ahora! —dijo, muy orgullosa de su progreso en solo tres días."
        ]
      }
    ],
    "exercises": [
      {
        "type": "multiple-choice",
        "question": "How did Lucía feel before skiing for the first time?",
        "options": [
          "Confident and excited only",
          "Nervous because she had never done this sport",
          "Bored by the whole idea",
          "Angry that she had to go"
        ],
        "correctIndex": 1,
        "explanation": "The text says \"estaba muy nerviosa porque nunca había practicado este deporte\" (she was very nervous because she had never done this sport before)."
      },
      {
        "type": "multiple-choice",
        "question": "What happened during Lucía's first morning of skiing?",
        "options": [
          "She skied perfectly right away",
          "She refused to try at all",
          "She fell many times and felt embarrassed",
          "She hurt her leg badly"
        ],
        "correctIndex": 2,
        "explanation": "The text says \"Lucía se cayó muchas veces... Lucía se sentía avergonzada\" (Lucía fell many times... Lucía felt embarrassed)."
      },
      {
        "type": "multiple-choice",
        "question": "What did Valeria tell Lucía to encourage her?",
        "options": [
          "To quit skiing and go back to the hotel",
          "That everyone falls when learning, and the important thing is to get back up",
          "That she was skiing very badly",
          "That the instructor was angry with her"
        ],
        "correctIndex": 1,
        "explanation": "Valeria tells her, \"Todos se caen cuando aprenden. Lo importante es levantarse otra vez\" (Everyone falls when they're learning. The important thing is to get back up)."
      },
      {
        "type": "multiple-choice",
        "question": "How did the ski trip end for Lucía?",
        "options": [
          "She never improved at all",
          "She got hurt and went home early",
          "She decided never to ski again",
          "She skied down the whole mountain without falling and loved the sport"
        ],
        "correctIndex": 3,
        "explanation": "The text says \"Lucía bajó toda la montaña, desde arriba hasta abajo, sin caerse\" and she says \"¡Esquiar es mi deporte favorito ahora!\" (Lucía skied down the whole mountain, from top to bottom, without falling, and says skiing is now her favorite sport)."
      }
    ]
  }
];

// The reinforcement lessons (a2-reinforcement.ts) are woven in right after
// the lesson each one reinforces, and the whole level is renumbered -- see
// weave.ts. Everything above this line is the original lesson data.
// The drill lessons (a2-drills.ts) are a second, drill-heavy layer woven in
// the same way; at a shared anchor they follow the reinforcement lessons.
// sequencing.ts applies the course order (moved topics, spread-out
// vocabulary, optional Extra Practice) after weaving.
// Every lesson then gets its spoken questions (speaking.ts).
export const A2_LESSONS: Lesson[] = withA2Unit3SpokenFixes(withA2Unit2SpokenFixes(withA2Unit1SpokenFixes(withSpeaking(splitLongLessons(withUnitWriting(withA2Unit3Fixes(withA2Unit2Fixes(withA2Unit1Fixes(buildLevel("A2", A2_BASE_LESSONS, [...A2_REINFORCEMENT, ...A2_DRILLS, ...A2_COMMON_WORDS, ...A2_GAPS, ...A2_SURVIVAL, ...A2_PERFECT_PRONOUNS])))), A2_WRITING_TASKS))), carryWhole), carryWhole), carryWhole);
