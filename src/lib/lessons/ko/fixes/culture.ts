// Synced from cheneygross-afk/lengo:src/lib/lessons/ko/fixes/culture.ts by scripts/sync-content.mjs -- edit it there, not here.
// Korean Culture: unit audit fixes (Ricardo's rubric), 2026-12-03.
// Per unit: a table in each teaching lesson and a hand-written unit check
// (18 new questions, four heard and three spoken) in place of the generated
// review quiz, with its own goal.
import type { Exercise } from "../../types";
import { fix, set, table, tbl, hear, dict, mc, pairs, wo, tr, fb, koCheck, Say, type Op } from "../patch";

export const CULTURE_GOALS: Record<string, string> = {
  "culture-age-question-unit-review": "show you can ask someone's age politely, pick the right word for an older friend, use titles for staff and colleagues, and show respect at the table, by ear, aloud and in writing.",
  "culture-reading-the-room-unit-review": "show you can read the room: hear a soft no, tell a polite formula from a real invitation, refuse once before accepting, and soften what you ask, by ear, aloud and in writing.",
  "culture-table-manners-unit-review": "show you can eat out the Korean way: the words before and after a meal, sharing and ordering by the portion, pouring and declining a drink, and paying, by ear, aloud and in writing.",
  "culture-seollal-unit-review": "show you can talk about the big days of a Korean year and a Korean life: the two great holidays, birthdays from the hundredth day to seventy, weddings, funerals and days off, by ear, aloud and in writing.",
  "culture-school-system-unit-review": "show you can talk about school and work in Korea: school years, the big exam, campus life, office ranks, team dinners and leaving on time, by ear, aloud and in writing.",
  "culture-messaging-etiquette-unit-review": "show you can read and write Korean online: chat manners, short forms, reviews and ratings, tone in a text, comments and subscriptions, by ear, aloud and in writing.",
  "culture-konglish-false-friends-unit-review": "show you can handle English-looking words in Korean: false friends, how English sounds change, clipped words and English made in Korea, by ear, aloud and in writing.",
  "culture-kpop-fandom-unit-review": "show you can talk about what you watch and love: idols and fans, dramas, webtoons, variety shows, movies, and beauty and clothes, by ear, aloud and in writing.",
  "culture-seoul-neighbourhoods-unit-review": "show you can find your way around Korea: Seoul north and south of the river, 부산 and 경주, 전주, 제주, the middle and the east, with a taste of how each region talks, by ear, aloud and in writing.",
  "culture-history-founding-unit-review": "show you can tell the short story of Korea: the founding myth and three kingdoms, 조선 and 한글, colonial rule and liberation, war and division, growth and democracy, by ear, aloud and in writing.",
};

// ---------------------------------------------------------------- Unit 1
const U01_CHECK: Exercise[] = [
  hear("실례지만 나이가 어떻게 되세요?", "Listen. What is the speaker asking?", ["Your age, politely", "Your name", "Your job", "Where you live"], "나이가 어떻게 되세요? is the polite way to ask an adult."),
  hear("이모, 여기 김치 좀 더 주세요.", "Listen. Who is the speaker talking to?", ["An older woman working at a restaurant", "Their real aunt at home", "A taxi driver", "A teacher"], "이모 is a warm word for the woman who serves you."),
  hear("기사님, 여기에서 세워 주세요.", "Listen. Where is the speaker?", ["In a taxi", "In a classroom", "At a restaurant", "At the office"], "기사님 = driver."),
  dict("우리 동갑이에요!", [], "동갑 = the same age."),
  mc("A woman talks to an older male friend. What does she call him?", ["오빠", "형", "누나", "언니"], "A woman says 오빠 and 언니. A man says 형 and 누나."),
  mc("A man talks to an older female friend. What does he call her?", ["누나", "언니", "오빠", "형"], "A man says 누나."),
  mc("How do you call staff over in a restaurant?", ["여기요!", "야!", "너!", "당신!"], "여기요 or 저기요."),
  mc("How do you address Minsu, a colleague at your level?", ["민수 씨", "민수", "민수야", "민수 님아"], "Name + 씨."),
  mc("How do you address Lee, a manager at work?", ["이 과장님", "이 씨", "과장", "이 과장 씨"], "Family name + title + 님."),
  mc("You ask an elderly woman her age. Which is right?", ["연세가 어떻게 되세요?", "몇 살이에요?", "몇 살이야?", "나이가 뭐예요?"], "연세 is the honorific word for age."),
  mc("How do you hand something to a teacher?", ["With two hands", "With one hand", "By sliding it across the table", "By throwing it gently"], "Two hands show respect."),
  pairs("Match the word to the person.", [["언니", "a woman's older female friend"], ["형", "a man's older male friend"], ["사장님", "the owner of a shop"], ["기사님", "a driver"]], "Family words and titles."),
  wo(["이", "과장님,", "회의", "몇", "시에", "시작해요?"], "Mr. Lee, what time does the meeting start?", "Title first, then the question."),
  tr("Nice to meet you. (the first time, formally)", "처음 뵙겠습니다.", [], "Said with a bow.", "Translate. You are meeting someone for the first time."),
  fb("저는 ___으로 스물일곱 살이에요.", "만", [], "만 나이 = international age.", "Complete the sentence: \"I'm twenty-seven in international age.\""),
  Say("몇 년생이세요?", "What year were you born?", "년생이세요 [년생이세요]."),
  Say("선생님, 이거 받으세요.", "Here, this is for you. (to a teacher)", "받으세요 [바드세요]."),
  Say("안녕하세요. 처음 뵙겠습니다.", "Hello. Nice to meet you.", "뵙겠습니다 [뵙껟씀니다]."),
];

// ---------------------------------------------------------------- Unit 2
const U02_CHECK: Exercise[] = [
  hear("토요일은 좀 어려울 것 같아요.", "Listen. What does the speaker mean?", ["No, said politely", "Yes, gladly", "Saturday is a hard word", "Ask me again on Saturday"], "좀 어려울 것 같아요 is a soft no."),
  hear("아, 벌써 시간이 이렇게 됐네요.", "Listen. What is the speaker hinting?", ["It is time to leave", "They want to stay longer", "The clock is broken", "They are hungry"], "A hint you are expected to catch."),
  hear("언제 밥 한번 먹어요!", "Listen. What is this, most of the time?", ["A warm goodbye, not a fixed plan", "An invitation for tonight", "A complaint about food", "A question about your diet"], "A real invitation names a day."),
  dict("다음에 꼭 같이 가요.", [], "다음에 = next time."),
  mc("What does 눈치가 빨라요 say about someone?", ["They read the room quickly", "They run fast", "They get angry fast", "They eat quickly"], "눈치 = the sense for what is not said."),
  mc("A senior greets you with 식사하셨어요? What is it?", ["A greeting", "An invitation to lunch", "A question about your health", "A complaint"], "Answer 네, 먹었어요 and ask back."),
  mc("A host offers you more food. What is the polite first answer?", ["아니에요, 괜찮아요.", "네, 많이 주세요.", "싫어요.", "안 먹어요."], "Refuse once."),
  mc("The host offers again. How do you accept?", ["그럼 조금만 주세요.", "싫다고 했잖아요.", "아니요.", "배고파요."], "Then accept a little."),
  mc("A senior offers you a drink and you can't drink. Which is just right?", ["죄송해요. 제가 술을 잘 못 마셔요.", "싫어요.", "술 안 마셔요.", "술은 나빠요."], "Apologize and give a reason."),
  mc("You think the teacher made a mistake. Which is just right?", ["제 생각에는 이게 맞는 것 같아요.", "선생님, 틀렸어요.", "그거 아니에요.", "선생님이 몰라요."], "-는 것 같아요 softens it."),
  mc("Which request is the softest?", ["혹시 창문 좀 열어 주실 수 있어요?", "창문 열어요.", "창문 여세요.", "창문 열어."], "혹시, 좀 and 주실 수 있어요 all soften."),
  pairs("Match the line to what it does.", [["그날은 좀...", "a soft no"], ["사양하지 마세요.", "a host offers again"], ["다음에 제가 살게요.", "paying back a treat"], ["이제 가 볼게요.", "leaving"]], "Four everyday moves."),
  wo(["혹시", "창문", "좀", "열어", "주실", "수", "있어요?"], "Could you possibly open the window?", "혹시 comes first."),
  tr("I'll think about it.", "생각해 볼게요.", ["음, 생각해 볼게요."], "Often a soft no.", "Translate."),
  fb("다들 부장님 ___를 봐요.", "눈치", [], "눈치를 보다 = to watch how someone reacts.", "Complete the sentence: \"Everyone is watching how the department head reacts.\""),
  Say("나중에 연락할게요.", "I'll be in touch later.", "연락할게요 [열라칼께요]."),
  Say("정말 배불러요. 너무 맛있었어요.", "I'm really full. It was so delicious.", "맛있었어요 [마시써써요]."),
  Say("아래층에 사는 사람인데요.", "I live downstairs.", "사람인데요, trailing off gently."),
];

// ---------------------------------------------------------------- Unit 3
const U03_CHECK: Exercise[] = [
  hear("삼겹살 삼 인분 주세요.", "Listen. What is being ordered?", ["Three portions of pork belly", "Three bottles of beer", "One portion of pork belly", "Three bowls of rice"], "인분 = a portion for one person."),
  hear("따로 계산해 주세요.", "Listen. How do they want to pay?", ["Separately", "All together", "By card only", "Later"], "따로 = separately. 같이 = together."),
  hear("설날에는 떡국을 먹어요.", "Listen. When do people eat 떡국?", ["At the New Year", "On a birthday", "On moving day", "Before an exam"], "설날 = the New Year."),
  dict("잘 먹었습니다.", [], "Said after the meal."),
  mc("What do you say just before you start eating?", ["잘 먹겠습니다.", "잘 먹었습니다.", "맛있게 드세요.", "계산해 주세요."], "-겠- looks ahead."),
  mc("Who picks up their spoon first at the table?", ["The eldest person", "The youngest person", "The guest", "Whoever is hungriest"], "할아버지, 먼저 드세요."),
  mc("What do you eat rice with?", ["숟가락", "젓가락", "국자", "앞접시"], "Rice and soup with the spoon, side dishes with chopsticks."),
  mc("A senior pours you a drink. How do you take it?", ["With two hands", "With one hand", "Without looking", "You pour your own instead"], "Receive with two hands."),
  mc("How can you turn down a drink politely?", ["오늘은 운전해야 돼요.", "싫어요.", "술은 맛없어요.", "안 마셔요."], "Give a reason."),
  mc("What does 오늘은 제가 살게요 mean?", ["Today is my treat", "Today I'm going home", "Today we split the bill", "Today I'm not eating"], "사다 = to buy, to treat."),
  mc("What soup do Koreans eat on their birthday?", ["미역국", "떡국", "된장찌개", "김치찌개"], "Seaweed soup."),
  pairs("Match the word to its meaning.", [["앞접시", "small plate"], ["국자", "ladle"], ["건배", "cheers"], ["공깃밥", "bowl of rice"]], "Words at the table."),
  wo(["제가", "한", "잔", "따라", "드릴게요."], "Let me pour you a glass.", "Pour for others, not for yourself."),
  tr("More kimchi, please.", "김치 좀 더 주세요.", ["김치 더 주세요."], "좀 더 = a bit more.", "Translate. You are at a restaurant."),
  fb("덜 ___ 해 주세요.", "맵게", [], "덜 맵게 = less spicy.", "Complete the sentence: \"Make it less spicy, please.\""),
  Say("할아버지, 먼저 드세요.", "Grandpa, please start.", "드세요, gently."),
  Say("오늘은 제가 살게요.", "Today it's my treat.", "살게요 [살께요]."),
  Say("오이는 빼 주세요.", "No cucumber, please.", "빼 주세요, with a tense ㅃ."),
];

// ---------------------------------------------------------------- Unit 4
const U04_CHECK: Exercise[] = [
  hear("새해 복 많이 받으세요!", "Listen. When do you say this?", ["At the New Year", "At a wedding", "At a funeral", "On a birthday"], "Receive lots of luck in the new year."),
  hear("할머니, 생신 축하드려요!", "Listen. What is happening?", ["Grandma's birthday", "Grandma's wedding", "A New Year visit", "A farewell"], "생신 is the honorific word for birthday."),
  hear("오늘 저녁에 장례식장에 가야 돼요.", "Listen. Where is the speaker going tonight?", ["To a funeral hall", "To a wedding hall", "To a first-birthday party", "To the airport"], "장례식장 = funeral hall."),
  dict("추석 잘 보내세요!", [], "Have a good Chuseok."),
  mc("What is 세배?", ["The deep New Year's bow to your elders", "A rice-cake soup", "A board game", "A wedding gift"], "After the bow, elders give 세뱃돈."),
  mc("What do you eat on the morning of 설날?", ["떡국", "송편", "미역국", "짜장면"], "And you get a year older."),
  mc("What do families make and eat at 추석?", ["송편", "떡국", "찹쌀떡", "미역국"], "Half-moon rice cakes."),
  mc("What is a 돌잔치?", ["A baby's first-birthday party", "A sixtieth-birthday party", "A wedding", "A graduation"], "돌 = the first birthday."),
  mc("Whose birthday is a 생신?", ["An elder's", "A child's", "A friend's", "Your own"], "생일 for most people, 생신 for elders."),
  mc("What is 축의금?", ["Money you give at a wedding", "Money you give at a funeral", "New Year's money for children", "A restaurant tip"], "At a funeral it is 조의금."),
  mc("What is a 빨간 날?", ["A public holiday", "A hot day", "A bad day", "Payday"], "It is printed in red on the calendar."),
  pairs("Match the word to its meaning.", [["백일", "a baby's hundredth day"], ["환갑", "the sixtieth birthday"], ["칠순", "the seventieth birthday"], ["청첩장", "a wedding invitation"]], "A life in celebrations."),
  wo(["할머니,", "할아버지께", "세배를", "드렸어요."], "I did the New Year's bow to my grandparents.", "세배를 드리다."),
  tr("Tomorrow is my father's birthday.", "내일이 아버지 생신이에요.", ["내일은 아버지 생신이에요."], "생신 for a parent.", "Translate. Use the honorific word for birthday."),
  fb("보름달을 보면서 ___을 빌었어요.", "소원", [], "소원을 빌다 = to make a wish.", "Complete the sentence: \"I made a wish while looking at the full moon.\""),
  Say("설날 아침에는 떡국을 먹어요.", "On the morning of the New Year we eat rice-cake soup.", "떡국을 [떡꾸글]."),
  Say("즐거운 추석 보내세요.", "Have a happy Chuseok.", "추석 [추석], clearly."),
  Say("올해 아버지께서 환갑이세요.", "My father turns sixty this year.", "환갑이세요 [환가비세요]."),
];

// ---------------------------------------------------------------- Unit 5
const U05_CHECK: Exercise[] = [
  hear("저는 고등학교 이 학년이에요.", "Listen. Where is the speaker in school?", ["Second year of high school", "Second year of middle school", "Second year of university", "Second grade of elementary school"], "고등학교 = high school."),
  hear("수능 대박 나세요!", "Listen. What is the speaker wishing?", ["Good luck on the university entrance exam", "A happy birthday", "A safe trip", "A good team dinner"], "수능 = the national university entrance exam."),
  hear("이번 주 금요일에 팀 회식이 있어요.", "Listen. What is on Friday?", ["A team dinner", "A team meeting", "An exam", "A day off"], "회식 = a dinner out with the team."),
  dict("학교가 끝나고 학원에 가요.", [], "학원 = a private academy after school."),
  mc("When does the Korean school year start?", ["In March", "In September", "In January", "In June"], "March to February."),
  mc("What does 재수 mean?", ["Studying another year to take the exam again", "Skipping a grade", "Studying abroad", "Graduating early"], "재수하다."),
  mc("Minsu started university the same year as you. What is he?", ["동기", "선배", "후배", "교수님"], "선배 came before you, 후배 after you."),
  mc("Which rank is the lowest in a traditional company?", ["사원", "대리", "과장", "부장"], "사원, 대리, 과장, 차장, 부장."),
  mc("What is 칼퇴?", ["Leaving work exactly on time", "Working all night", "Quitting your job", "Arriving late"], "The opposite evening is 야근."),
  mc("How do you leave a team dinner early, politely?", ["죄송하지만 집이 멀어서 먼저 들어가 보겠습니다.", "저 갈게요. 재미없어요.", "집에 가.", "이제 그만해요."], "Apologize, give a reason, 먼저 들어가 보겠습니다."),
  mc("Why might a male student 휴학하다?", ["To do military service", "To take an exam", "To join a club", "To graduate"], "휴학 = time off. 복학 = coming back."),
  pairs("Match the word to its meaning.", [["출근", "going to work"], ["퇴근", "leaving work"], ["야근", "working late"], ["동아리", "a student club"]], "Words of school and work."),
  wo(["팀장님,", "잠깐", "시간", "괜찮으세요?"], "Do you have a moment? (to your team leader)", "Title first."),
  tr("What year are you in? (at school)", "몇 학년이에요?", ["몇 학년이세요?"], "학년 = school year.", "Translate."),
  fb("부장님께 ___했습니다.", "보고", [], "보고하다 = to report.", "Complete the sentence: \"I reported it to the general manager.\""),
  Say("시험 잘 봐!", "Good luck on your exam! (to a friend)", "잘 봐, short and bright."),
  Say("무슨 동아리에 들어갔어요?", "Which club did you join?", "들어갔어요 [드러가써요]."),
  Say("어제도 야근했어요.", "I worked late again yesterday.", "야근했어요 [야그내써요]."),
];

// ---------------------------------------------------------------- Unit 6
const U06_CHECK: Exercise[] = [
  hear("이따가 카톡 할게요.", "Listen. What will the speaker do later?", ["Send you a message", "Call your office", "Write you a letter", "Visit your house"], "카톡 = the chat app everyone uses."),
  hear("이 근처에 맛집 있어요?", "Listen. What is the speaker looking for?", ["A good place to eat", "A pharmacy", "A subway station", "A cheap hotel"], "맛집 = a restaurant worth going to."),
  hear("구독과 좋아요 부탁드려요!", "Listen. Who is speaking?", ["Someone who makes videos", "A bank clerk", "A taxi driver", "A doctor"], "구독 = subscribe. 좋아요 = like."),
  dict("리뷰 남겨 주세요!", [], "남기다 = to leave."),
  mc("What does ㅋㅋㅋ mean in a chat?", ["Laughing", "Crying", "Yes", "Goodbye"], "ㅠㅠ is crying. ㅇㅇ is a casual yes."),
  mc("Your boss messages you a task. Which reply fits best?", ["넵, 알겠습니다!", "ㅇㅇ", "넹 ㅎㅎ", "응"], "넵 sounds quick and willing."),
  mc("What is 생파?", ["A birthday party", "A fish dish", "A study group", "A day off"], "생일 파티, cut short."),
  mc("To your grandmother, which do you say?", ["생신 축하드려요.", "생파 축하해요.", "생축!", "생선 뭐 받았어요?"], "Say the full, polite word to elders."),
  mc("What is a 내돈내산 후기?", ["A review of something you paid for yourself", "A paid advertisement", "A complaint to the shop", "A refund request"], "내 돈으로 내가 산."),
  mc("Why can a plain 네. feel cold in a chat?", ["It has no softening at all", "It is rude grammar", "It means no", "It is too long"], "네~ or 넵 feels warmer."),
  mc("What is 악플?", ["A hateful comment", "A kind comment", "A subscription", "A video title"], "댓글 = a comment."),
  pairs("Match the word to its meaning.", [["단톡방", "a group chat"], ["별점", "a star rating"], ["강추", "highly recommend"], ["조회 수", "number of views"]], "Online words."),
  wo(["영상에", "댓글", "달았어요."], "I left a comment on the video.", "댓글을 달다."),
  tr("I gave it five stars.", "별점 다섯 개 줬어요.", ["별점을 다섯 개 줬어요.", "별 다섯 개 줬어요."], "별점 = star rating.", "Translate."),
  fb("저는 ___로 할게요.", "아아", [], "아아 = 아이스 아메리카노.", "Complete the sentence with the short form: \"I'll have an iced Americano.\""),
  Say("카톡 아이디가 뭐예요?", "What's your KakaoTalk ID?", "아이디가, evenly."),
  Say("네, 확인했습니다.", "Yes, I've checked it.", "확인했습니다 [화긴핻씀니다]."),
  Say("오늘도 좋은 하루 보내세요.", "Have a lovely day today too.", "좋은 [조은]."),
];

// ---------------------------------------------------------------- Unit 7
const U07_CHECK: Exercise[] = [
  hear("여기 콘센트 있어요?", "Listen. What is the speaker looking for?", ["A power socket", "A concert", "A consultant", "A contact lens"], "콘센트 = a wall socket."),
  hear("이건 서비스예요. 맛있게 드세요.", "Listen. What does the owner mean?", ["This one is free", "Service is included", "Please pay now", "This costs extra"], "서비스 = on the house."),
  hear("주말마다 편의점에서 알바해요.", "Listen. What does the speaker do on weekends?", ["Works part-time at a convenience store", "Shops at a convenience store", "Studies at a café", "Goes to the gym"], "알바 = a part-time job."),
  dict("에어컨 좀 켜 주세요.", [], "에어컨 = air conditioner, cut short."),
  mc("What is a 노트북 in Korea?", ["A laptop", "A paper notebook", "A diary", "A textbook"], "A paper notebook is 공책."),
  mc("What does 원룸 mean?", ["A studio apartment", "A single hotel room", "A classroom", "A meeting room"], "One room to live in."),
  mc("At university, what was a 미팅?", ["A group blind date", "A lecture", "A club meeting", "A job interview"], "A work meeting is 회의."),
  mc("What does 아이쇼핑 mean?", ["Window shopping", "Buying glasses", "Online shopping", "Shopping for children"], "Looking with your eyes only."),
  mc("A sign says 물은 셀프예요. What do you do?", ["Get the water yourself", "Pay for the water", "Wait for the server", "Order at the counter"], "셀프 = self-service."),
  mc("You order 사이다 in Korea. What arrives?", ["A lemon-lime soda", "Apple cider", "Apple juice", "Beer"], "No apples in it."),
  mc("Where do you run on a 러닝머신?", ["At the 헬스장", "At the 편의점", "At the 노래방", "At the 원룸"], "러닝머신 = treadmill. 헬스장 = gym."),
  pairs("Match the short word to the English.", [["리모컨", "remote control"], ["셀카", "selfie"], ["핸드폰", "cell phone"], ["원샷", "bottoms up"]], "English, remade in Korea."),
  wo(["우리", "같이", "셀카", "찍을까요?"], "Shall we take a selfie together?", "셀카를 찍다."),
  tr("Please sign here.", "여기에 사인해 주세요.", ["여기 사인해 주세요."], "사인 = a signature.", "Translate."),
  fb("내일 면접이죠? ___!", "파이팅", ["화이팅"], "파이팅 = you can do it.", "Complete the cheer: \"Your interview is tomorrow, right? You've got this!\""),
  Say("요즘 스트레스를 많이 받아요.", "I've been really stressed lately.", "스트레스, five even beats."),
  Say("커피 한 잔 주세요.", "A coffee, please.", "커피, with ㅍ for the English f."),
  Say("아침마다 헬스장에 가요.", "I go to the gym every morning.", "헬스장에 [헬쓰장에]."),
];

// ---------------------------------------------------------------- Unit 8
const U08_CHECK: Exercise[] = [
  hear("멤버가 일곱 명이에요.", "Listen. How many members are there?", ["Seven", "Five", "Six", "Nine"], "일곱 명."),
  hear("스포하지 마세요!", "Listen. What is the speaker asking?", ["Don't tell me what happens", "Don't turn it off", "Don't be late", "Don't sing along"], "스포 = a spoiler."),
  hear("이 드라마는 웹툰이 원작이에요.", "Listen. Where did this drama come from?", ["A webtoon", "A novel", "A movie", "A true story"], "원작 = the original work."),
  dict("영화 어땠어요?", [], "How was the movie?"),
  mc("Who is your 최애?", ["Your favorite member", "The youngest member", "The leader", "A new fan"], "최애 = the one you love most."),
  mc("What does 입덕했어요 mean?", ["I became a fan", "I quit being a fan", "I went to a concert", "I bought an album"], "덕질 = fan life."),
  mc("What is 정주행?", ["Watching a whole series from the first episode", "Watching only the last episode", "Watching it live every week", "Skipping the boring parts"], "Watching live is 본방 사수."),
  mc("Who is the 남주?", ["The male lead", "The villain", "The director", "The writer"], "남주, 여주, and the 악역."),
  mc("What do you do when you 예매하다?", ["Book tickets ahead", "Review a movie", "Leave before the end", "Buy popcorn"], "앱으로 예매했어요."),
  mc("A friend says 그 색이 정말 잘 어울려요. What is it?", ["A compliment: that color suits you", "A complaint", "A question about price", "Advice to change"], "어울리다 = to suit."),
  mc("Someone praises your skin. What is the usual modest answer?", ["아니에요~", "네, 알아요.", "당연하죠.", "맞아요, 제 피부 좋아요."], "Deflect the compliment."),
  pairs("Match the word to its meaning.", [["응원봉", "lightstick"], ["자막", "captions"], ["감독", "director"], ["선크림", "sunscreen"]], "Words from stage, screen and shop."),
  wo(["이거", "입어", "봐도", "돼요?"], "Can I try this on?", "-어 봐도 돼요?"),
  tr("Who do you like?", "누구 좋아해요?", ["누구를 좋아해요?"], "The first question between fans.", "Translate. You are asking another fan."),
  fb("매일 아침 ___을 발라요.", "선크림", [], "바르다 = to put on, to spread.", "Complete the sentence: \"I put on sunscreen every morning.\""),
  Say("주말에 그 드라마를 정주행했어요.", "I watched that whole drama over the weekend.", "정주행했어요 [정주행해써요]."),
  Say("주연 배우 연기가 정말 좋았어요.", "The lead actor's acting was really good.", "좋았어요 [조아써요]."),
  Say("다른 사이즈 있어요?", "Do you have another size?", "사이즈 [싸이즈]."),
];

// ---------------------------------------------------------------- Unit 9
const U09_CHECK: Exercise[] = [
  hear("저는 강북에 살아요.", "Listen. Where in Seoul does the speaker live?", ["North of the Han River", "South of the Han River", "On an island", "Outside Seoul"], "강북 = north of the river. 강남 = south."),
  hear("전주는 비빔밥이 유명해요.", "Listen. What is 전주 famous for?", ["비빔밥", "Beaches", "Potatoes", "Mandarins"], "유명하다 = to be famous."),
  hear("밥 뭇나?", "Listen. Which region's speech is this?", ["경상도", "서울", "충청도", "제주"], "Standard: 밥 먹었어?"),
  dict("한라산은 한국에서 제일 높은 산이에요.", [], "한라산 is on 제주."),
  mc("Which is Korea's second-biggest city?", ["부산", "전주", "경주", "대전"], "두 번째로 큰 도시."),
  mc("경주 was the capital of which kingdom?", ["신라", "백제", "고구려", "조선"], "A thousand-year capital."),
  mc("How long is the flight from Seoul to 제주?", ["About an hour", "About four hours", "About ten minutes", "Half a day"], "비행기로 한 시간쯤."),
  mc("Who are the 해녀?", ["Women who dive in the sea without oxygen tanks", "Mountain guides", "Mandarin farmers", "Stone carvers"], "A symbol of 제주."),
  mc("In 충청도 you hear 그려유. What is it in standard Korean?", ["그래요", "그러니까", "아니에요", "왜요"], "-유 for -요."),
  mc("What is 강원도 famous for?", ["Potatoes and mountains", "비빔밥", "Mandarins", "The biggest port"], "감자 and 설악산."),
  mc("In 전라도 someone says 거시기 좀 줘. What do they want?", ["That thing, you know which", "Some water", "Some money", "A moment of quiet"], "거시기 stands in for a word you can't find."),
  pairs("Match the place to what it is.", [["해운대", "a beach in 부산"], ["불국사", "a temple in 경주"], ["돌하르방", "the stone figure of 제주"], ["설악산", "a mountain in 강원도"]], "Four famous sights."),
  wo(["한강이", "서울", "가운데를", "지나가요."], "The Han River runs through the middle of Seoul.", "가운데 = the middle."),
  tr("My office is in Gangnam.", "회사는 강남에 있어요.", ["제 회사는 강남에 있어요.", "우리 회사는 강남에 있어요."], "에 있어요 = is in.", "Translate."),
  fb("비빔밥은 잘 ___ 드세요.", "비벼서", [], "비비다 = to mix.", "Complete the sentence: \"Mix the 비빔밥 well before you eat it.\""),
  Say("부산은 한국에서 두 번째로 큰 도시예요.", "부산 is Korea's second-biggest city.", "두 번째로 [두 번째로]."),
  Say("제주에서 렌터카를 빌릴 거예요.", "I'm going to rent a car on 제주.", "빌릴 거예요 [빌릴 꺼예요]."),
  Say("전라도 음식은 정말 맛있어요.", "Food in 전라도 is really good.", "전라도 [절라도]."),
];

// ---------------------------------------------------------------- Unit 10
const U10_CHECK: Exercise[] = [
  hear("세종 대왕은 조선의 네 번째 왕이었어요.", "Listen. Who was King 세종?", ["The fourth king of 조선", "The first king of 고려", "A famous admiral", "The founder of 신라"], "네 번째 = fourth."),
  hear("광복절은 팔월 십오 일이에요.", "Listen. When is Liberation Day?", ["August 15", "March 1", "October 9", "June 25"], "광복 = liberation."),
  hear("전쟁은 삼 년 동안 계속됐어요.", "Listen. How long did the war go on?", ["Three years", "Three months", "Thirty years", "One year"], "삼 년 동안."),
  dict("경주는 신라의 수도였어요.", [], "수도 = capital."),
  mc("In the 단군 story, which animal became human?", ["The bear", "The tiger", "The rabbit", "The dragon"], "곰 ate 쑥 and 마늘 and waited."),
  mc("Which were the three kingdoms?", ["고구려, 백제, 신라", "고려, 조선, 신라", "고구려, 고려, 조선", "백제, 조선, 고려"], "North, southwest, southeast."),
  mc("Where does the name Korea come from?", ["고려", "고구려", "조선", "신라"], "코리아는 고려에서 온 이름이에요."),
  mc("Who had 한글 made?", ["세종 대왕", "이순신 장군", "이성계", "단군"], "So that everyone could read."),
  mc("What is 이순신 remembered for?", ["Winning at sea, with the turtle ship", "Writing poems", "Founding 조선", "Building 불국사"], "거북선 = the turtle ship."),
  mc("What does 삼일절 remember?", ["The independence movement of March 1", "The end of the war", "The first Olympics in Seoul", "The birth of 세종"], "People shouted 대한 독립 만세."),
  mc("What is 한강의 기적?", ["Korea's fast growth after the war", "A bridge over the river", "A famous battle", "A festival in Seoul"], "The miracle on the Han River."),
  pairs("Match the word to its meaning.", [["고구려", "the kingdom in the north"], ["거북선", "the turtle ship"], ["태극기", "the Korean flag"], ["통일", "reunification"]], "Four words from history."),
  wo(["광복", "후에", "나라가", "둘로", "나뉘었어요."], "After liberation, the country was divided in two.", "둘로 나뉘다."),
  tr("After the war, Korea was very poor.", "전쟁 후에 한국은 아주 가난했어요.", ["전쟁 후에 한국은 매우 가난했어요.", "전쟁 후 한국은 아주 가난했어요."], "가난하다 = to be poor.", "Translate."),
  fb("곰과 호랑이가 ___이 되고 싶었어요.", "사람", [], "사람이 되다 = to become human.", "Complete the sentence: \"The bear and the tiger wanted to become human.\""),
  Say("코리아는 고려에서 온 이름이에요.", "Korea is a name that comes from 고려.", "고려에서, evenly."),
  Say("이순신 장군은 바다에서 여러 번 이겼어요.", "Admiral 이순신 won many times at sea.", "이겼어요 [이겨써요]."),
  Say("비무장 지대에는 사람이 거의 살지 않아요.", "Almost nobody lives in the DMZ.", "않아요 [아나요]."),
];

export const CULTURE_FIXES: Record<string, Op> = {
  // Unit 1
  "culture-age-question": table("Age decides", tbl("Asking someone's age", ["Ask", "To"], [["몇 살이에요?", "a child or someone clearly younger"], ["나이가 어떻게 되세요?", "an adult"], ["연세가 어떻게 되세요?", "an elder"], ["몇 년생이세요?", "anyone, to find out who is older"]])),
  "culture-family-words-for-everyone": table("Older friends", tbl("Older friends", ["Speaker", "Older man", "Older woman"], [["a woman", "오빠", "언니"], ["a man", "형", "누나"]])),
  "culture-titles-everywhere": table("A title for", tbl("Titles", ["Say", "To"], [["사장님", "the owner of a shop or restaurant"], ["선생님", "a teacher or a doctor"], ["기사님", "a driver"], ["민수 씨", "a colleague at your level"], ["이 과장님", "a manager"]])),
  "culture-respect-without-words": table("Two hands", tbl("Respect without words", ["Do", "Say"], [["give and receive with two hands", "이거 받으세요."], ["let the eldest start", "먼저 드세요."], ["bow when you meet", "처음 뵙겠습니다."]])),
  "culture-age-question-unit-review": koCheck(U01_CHECK, tbl("Unit 1 at a glance", ["To", "Say"], [["ask an age", "나이가 어떻게 되세요?"], ["find a same-age friend", "우리 동갑이에요!"], ["call staff", "여기요!"], ["address a colleague", "민수 씨"], ["meet someone", "처음 뵙겠습니다."]])),
  // Unit 2
  "culture-reading-the-room": table("눈치: reading", tbl("눈치", ["Korean", "English"], [["눈치가 빨라요", "quick to read the room"], ["눈치가 없어요", "does not pick up hints"], ["눈치를 봐요", "watches how others react"], ["벌써 시간이 이렇게 됐네요.", "a hint: I should go"]])),
  "culture-saying-no-without-no": table("The no is", tbl("Soft ways to say no", ["You hear", "It means"], [["좀 어려울 것 같아요.", "no"], ["생각해 볼게요.", "probably no"], ["다음에 같이 가요.", "not this time"], ["괜찮아요.", "no thanks, or it is fine"]])),
  "culture-polite-formulas": table("언제 밥 한번", tbl("Polite formulas", ["Formula", "It really is"], [["언제 밥 한번 먹어요!", "a warm goodbye"], ["나중에 연락할게요.", "a goodbye"], ["식사하셨어요?", "a greeting"], ["금요일에 저녁 먹을래요?", "a real invitation: it names a day"]])),
  "culture-ritual-refusals": table("Refuse once", tbl("Offer and refusal", ["Who", "Line"], [["guest", "아니에요, 괜찮아요."], ["host", "사양하지 마세요. 더 드세요."], ["guest", "그럼 조금만 주세요."], ["guest, later", "다음에 제가 살게요."]])),
  "culture-contrast-direct-indirect": table("Declining a drink", tbl("Too direct, just right", ["Too direct", "Just right"], [["싫어요.", "제가 술을 잘 못 마셔요."], ["선생님, 틀렸어요.", "제 생각에는 이게 맞는 것 같아요."], ["조용히 하세요.", "밤에 소리가 좀 울려서요."]])),
  "culture-reading-the-room-unit-review": koCheck(U02_CHECK, tbl("Unit 2 at a glance", ["To", "Say"], [["say no softly", "좀 어려울 것 같아요."], ["put it off", "다음에 꼭 같이 가요."], ["refuse once", "아니에요, 괜찮아요."], ["then accept", "그럼 조금만 주세요."], ["soften a request", "혹시 ... 주실 수 있어요?"]])),
  // Unit 3
  "culture-table-manners": table("잘 먹겠습니다 and", tbl("At the table", ["When", "Say or do"], [["before eating", "잘 먹겠습니다."], ["after eating", "잘 먹었습니다."], ["to an elder", "먼저 드세요."], ["rice and soup", "숟가락"], ["side dishes", "젓가락"]])),
  "culture-side-dishes-and-sharing": table("Free refills", tbl("Sharing and ordering", ["To", "Say"], [["get more side dishes", "반찬 좀 더 주세요."], ["get small plates", "앞접시 좀 주세요."], ["order for two", "된장찌개 이 인분 주세요."], ["add rice", "공깃밥 두 개 추가해 주세요."]])),
  "culture-drinking-etiquette": table("Pour for others", tbl("Drinking manners", ["Do", "Say"], [["pour for others", "제가 한 잔 따라 드릴게요."], ["receive with two hands", "감사합니다."], ["toast", "건배!"], ["say no", "저는 술을 못 마셔요."]], "In front of a senior, turn your head to drink.")),
  "culture-who-pays": table("제가 살게요:", tbl("Paying", ["To", "Say"], [["treat everyone", "오늘은 제가 살게요."], ["split", "오늘은 각자 내요."], ["ask for one bill", "같이 계산해 주세요."], ["ask for separate bills", "따로 계산해 주세요."], ["pay by card", "카드 돼요?"]])),
  "culture-food-for-occasions": table("Birthdays and", tbl("Food for the day", ["Day", "Food"], [["birthday", "미역국"], ["New Year", "떡국"], ["추석", "송편"], ["moving day", "짜장면"], ["before an exam", "찹쌀떡"]])),
  "culture-table-manners-unit-review": koCheck(U03_CHECK, tbl("Unit 3 at a glance", ["To", "Say"], [["start a meal", "잘 먹겠습니다."], ["end a meal", "잘 먹었습니다."], ["order", "삼겹살 삼 인분 주세요."], ["pour", "한 잔 따라 드릴게요."], ["treat", "오늘은 제가 살게요."]])),
  // Unit 4
  "culture-seollal": table("New Year by", tbl("설날", ["Korean", "English"], [["세배", "the New Year's bow to elders"], ["세뱃돈", "money elders give after the bow"], ["떡국", "rice-cake soup"], ["한복", "traditional dress"], ["윷놀이", "a board game played with four sticks"]])),
  "culture-chuseok": table("음력", tbl("추석", ["Korean", "English"], [["송편", "half-moon rice cakes"], ["차례", "the morning rite for ancestors"], ["성묘", "visiting the family graves"], ["보름달", "the full moon"]])),
  "culture-life-events": table("백일 and 돌", tbl("A life in celebrations", ["Korean", "English"], [["백일", "the hundredth day"], ["돌", "the first birthday"], ["생신", "an elder's birthday"], ["환갑", "the sixtieth birthday"], ["칠순", "the seventieth birthday"]])),
  "culture-weddings-funerals": table("청첩장 and", tbl("Weddings and funerals", ["Korean", "English"], [["청첩장", "wedding invitation"], ["축의금", "money gift at a wedding"], ["폐백", "the bow to the family"], ["장례식장", "funeral hall"], ["조의금", "money given at a funeral"]])),
  "culture-days-of-the-year": table("빨간 날", tbl("Days of the year", ["Day", "Day off?"], [["한글날", "yes"], ["어린이날", "yes"], ["어버이날", "no"], ["빼빼로데이", "no"]])),
  "culture-seollal-unit-review": koCheck(U04_CHECK, tbl("Unit 4 at a glance", ["Day", "Say"], [["설날", "새해 복 많이 받으세요!"], ["추석", "추석 잘 보내세요!"], ["an elder's birthday", "생신 축하드려요!"], ["a wedding", "축의금"], ["a funeral", "조의금"]])),
  // Unit 5
  "culture-school-system": table("Six, three", tbl("School", ["Korean", "English"], [["초등학교", "elementary school, six years"], ["중학교", "middle school, three years"], ["고등학교", "high school, three years"], ["학원", "private academy after school"], ["방학", "school break"]])),
  "culture-exam-day": table("The day the", tbl("The big exam", ["Korean", "English"], [["수능", "the university entrance exam"], ["수험생", "someone taking the exam"], ["찹쌀떡", "sticky rice cake, a good-luck gift"], ["재수", "another year to try again"]])),
  "culture-campus-life": table("선배, 후배", tbl("On campus", ["Korean", "English"], [["선배", "started before you"], ["후배", "started after you"], ["동기", "started the same year"], ["동아리", "club"], ["휴학", "time off"], ["복학", "coming back"]])),
  "culture-office-ranks": table("The ladder", tbl("Office ranks, from the bottom", ["Rank", "English"], [["사원", "staff"], ["대리", "assistant manager"], ["과장", "manager"], ["차장", "deputy general manager"], ["부장", "general manager"]], "Add 님 when you speak to them: 과장님.")),
  "culture-after-work-dinners": table("회식: round", tbl("After work", ["Korean", "English"], [["회식", "team dinner"], ["야근", "working late"], ["칼퇴", "leaving exactly on time"], ["워라밸", "work-life balance"]])),
  "culture-school-system-unit-review": koCheck(U05_CHECK, tbl("Unit 5 at a glance", ["To", "Say"], [["ask a school year", "몇 학년이에요?"], ["wish luck", "시험 잘 봐!"], ["ask for a moment", "잠깐 시간 괜찮으세요?"], ["report", "보고했습니다."], ["leave early", "먼저 들어가 보겠습니다."]])),
  // Unit 6
  "culture-messaging-etiquette": table("카톡: the app", tbl("Chat signs", ["You see", "It means"], [["ㅋㅋㅋ", "laughing"], ["ㅎㅎ", "a soft laugh"], ["ㅠㅠ", "crying"], ["ㅇㅇ", "yes, to a friend"], ["넵", "yes, quick and willing"]])),
  "culture-everyday-abbreviations": table("How 줄임말", tbl("Short forms", ["Short", "Full"], [["생파", "생일 파티"], ["생선", "생일 선물"], ["여친", "여자 친구"], ["아아", "아이스 아메리카노"], ["혼밥", "혼자 먹는 밥"]], "To elders, say the full word.")),
  "culture-reviews-and-ratings": table("별점: why", tbl("Review words", ["Korean", "English"], [["별점", "star rating"], ["후기", "review"], ["내돈내산", "paid for it myself"], ["강추", "highly recommend"]])),
  "culture-tone-in-text": table("Faces made", tbl("Tone in a text", ["You write", "It feels"], [["네.", "cold"], ["네~ 좋아요!", "warm"], ["고마워요~", "friendly"], ["아 네...", "not impressed"]])),
  "culture-life-online": table("댓글, 좋아요", tbl("Life online", ["Korean", "English"], [["댓글", "comment"], ["좋아요", "like"], ["악플", "hateful comment"], ["구독", "subscribe"], ["조회 수", "views"]])),
  "culture-messaging-etiquette-unit-review": koCheck(U06_CHECK, tbl("Unit 6 at a glance", ["To", "Write or say"], [["promise a message", "이따가 카톡 할게요."], ["answer the boss", "넵, 알겠습니다!"], ["find food", "맛집 있어요?"], ["ask for a review", "리뷰 남겨 주세요!"], ["rate", "별점 다섯 개 줬어요."]])),
  // Unit 7
  "culture-konglish-false-friends": table("Phones, laptops", tbl("False friends", ["Korean", "Really means"], [["핸드폰", "cell phone"], ["노트북", "laptop"], ["콘센트", "wall socket"], ["원룸", "studio apartment"], ["서비스", "free, on the house"], ["사인", "signature"]])),
  "culture-loanword-sounds": table("Extra syllables", tbl("How English changes", ["English", "Korean"], [["stress", "스트레스"], ["ice cream", "아이스크림"], ["coffee", "커피"], ["file", "파일"], ["chocolate", "초콜릿"]], "No f in Korean: it becomes ㅍ.")),
  "culture-clipped-loanwords": table("Cut short", tbl("Clipped words", ["Korean", "From"], [["에어컨", "air conditioner"], ["리모컨", "remote control"], ["셀카", "self camera: a selfie"], ["알바", "아르바이트: a part-time job"]])),
  "culture-made-in-korea-english": table("Going out", tbl("English made in Korea", ["Korean", "Means"], [["아이쇼핑", "window shopping"], ["셀프", "self-service"], ["원샷", "bottoms up"], ["파이팅", "you can do it"], ["오버하다", "to overreact"]])),
  "culture-contrast-konglish-english": table("미팅 or 회의?", tbl("Easy to mix up", ["Korean", "Means"], [["회의", "a meeting at work"], ["미팅", "a client meeting, or a group blind date"], ["사이다", "lemon-lime soda"], ["헬스장", "gym"], ["러닝머신", "treadmill"]])),
  "culture-konglish-false-friends-unit-review": koCheck(U07_CHECK, tbl("Unit 7 at a glance", ["Korean", "Means"], [["콘센트", "socket"], ["노트북", "laptop"], ["서비스예요", "it is free"], ["알바해요", "I work part-time"], ["파이팅!", "you can do it!"]])),
  // Unit 8
  "culture-kpop-fandom": table("Idols, groups", tbl("Fan words", ["Korean", "English"], [["데뷔", "debut"], ["컴백", "a new release"], ["최애", "your favorite"], ["입덕", "becoming a fan"], ["응원봉", "lightstick"]])),
  "culture-drama-words": table("How Koreans watch", tbl("Drama words", ["Korean", "English"], [["본방 사수", "watching it live"], ["정주행", "watching it all from episode one"], ["남주, 여주", "male lead, female lead"], ["악역", "villain"], ["스포", "spoiler"]])),
  "culture-webtoons-variety": table("웹툰: comics", tbl("Webtoons and variety", ["Korean", "English"], [["웹툰", "a comic made for the phone"], ["연재", "coming out in parts"], ["원작", "the original work"], ["예능", "variety show"], ["자막", "captions"]])),
  "culture-korean-film": table("천만 영화", tbl("At the movies", ["Korean", "English"], [["개봉", "release"], ["예매", "booking ahead"], ["관객", "audience"], ["감독", "director"], ["천만 영화", "a movie seen by ten million people"]])),
  "culture-beauty-and-fashion": table("Skincare first", tbl("Beauty and clothes", ["Korean", "English"], [["지성 피부", "oily skin"], ["건성 피부", "dry skin"], ["선크림", "sunscreen"], ["프리 사이즈", "one size"], ["잘 어울려요", "it suits you"]])),
  "culture-kpop-fandom-unit-review": koCheck(U08_CHECK, tbl("Unit 8 at a glance", ["To", "Say"], [["ask a fan", "누구 좋아해요?"], ["stop a spoiler", "스포하지 마세요!"], ["ask about a movie", "영화 어땠어요?"], ["try clothes on", "입어 봐도 돼요?"], ["compliment", "잘 어울려요."]])),
  // Unit 9
  "culture-seoul-neighbourhoods": table("한강, 강북", tbl("Seoul", ["Place", "Known for"], [["강북", "north of the river"], ["강남", "south of the river, high rents"], ["홍대", "street performances"], ["명동", "cosmetics shops"]])),
  "culture-busan-gyeongsang": table("부산: beaches", tbl("부산 and 경상도", ["Region says", "Standard"], [["뭐 하노?", "뭐 해?"], ["밥 뭇나?", "밥 먹었어?"], ["와?", "왜?"], ["아이다.", "아니야."]], "부산 is the second city. 경주 was the capital of 신라.")),
  "culture-jeolla-food": table("전주: 비빔밥", tbl("전라도", ["Region says", "Standard"], [["거시기", "그거"], ["겁나", "아주"], ["그랑께", "그러니까"]], "전주 is famous for 비빔밥, and the tables are full of side dishes.")),
  "culture-jeju": table("An island of", tbl("제주", ["Korean", "English"], [["한라산", "the highest mountain"], ["해녀", "women divers"], ["돌하르방", "stone grandfather figure"], ["귤", "mandarin"], ["혼저 옵서예", "welcome: 어서 오세요"]])),
  "culture-chungcheong-gangwon": table("충청도: 대전", tbl("The middle and the east", ["Region says", "Standard"], [["그려유.", "그래요."], ["밥 먹었슈?", "밥 먹었어요?"], ["괜찮아유.", "괜찮아요."], ["뭐 혀유?", "뭐 해요?"]], "강원도 is known for potatoes, mountains and the East Sea.")),
  "culture-seoul-neighbourhoods-unit-review": koCheck(U09_CHECK, tbl("Unit 9 at a glance", ["Place", "Remember"], [["서울", "강북 and 강남"], ["부산", "the second city"], ["경주", "capital of 신라"], ["전주", "비빔밥"], ["제주", "한라산 and 해녀"], ["강원도", "potatoes and 설악산"]])),
  // Unit 10
  "culture-history-founding": table("The 단군 story", tbl("The three kingdoms", ["Kingdom", "Where"], [["고구려", "the north"], ["백제", "the southwest"], ["신라", "the southeast, capital 경주"]], "개천절 remembers the founding story.")),
  "culture-history-joseon-sejong": table("고려, then", tbl("고려 and 조선", ["Name", "Remember"], [["고려", "the name Korea comes from it"], ["조선", "founded by 이성계"], ["세종 대왕", "had 한글 made"], ["이순신", "won at sea with the 거북선"]])),
  "culture-history-colonial-independence": table("일제 강점기", tbl("Colonial rule and liberation", ["Korean", "English"], [["일제 강점기", "the colonial period"], ["삼일절", "March 1, the independence movement"], ["광복절", "August 15, Liberation Day"], ["태극기", "the Korean flag"]])),
  "culture-history-war-division": table("Two Koreas", tbl("War and division", ["Korean", "English"], [["휴전", "ceasefire"], ["휴전선", "the ceasefire line"], ["비무장 지대", "the DMZ"], ["이산가족", "separated families"], ["통일", "reunification"]])),
  "culture-history-growth-democracy": table("한강의 기적", tbl("Growth and democracy", ["Korean", "English"], [["한강의 기적", "fast growth after the war"], ["민주화", "the move to democracy"], ["올림픽", "the Seoul Olympics"], ["월드컵", "the World Cup held in Korea"]])),
  "culture-history-founding-unit-review": koCheck(U10_CHECK, tbl("Unit 10 at a glance", ["When", "What"], [["the beginning", "단군 and the bear"], ["three kingdoms", "고구려, 백제, 신라"], ["조선", "세종 대왕 and 한글"], ["liberation", "광복절"], ["after the war", "한강의 기적"]])),
};
