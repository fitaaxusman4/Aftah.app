import { LearningStep, QuizQuestion, LessonContent, CommunityMessage, DailyTask } from './types';

// Let's define the lessons interface for our custom level-based syllabus
export interface SyllabusLesson {
  id: string;
  title: string;
  translation: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  topic: string;
  durationInMins: number;
  phrases: {
    id: string;
    title: string;
    translation: string;
    type: 'Formal' | 'Informal' | 'Default';
    tags: string[];
  }[];
  grammarExplanation?: {
    rules: string;
    rulesTranslation: string;
    examples: { en: string; so: string }[];
  };
}

// -------------------------------------------------------------
// DEFAULT/COMPATIBILITY DATA
// -------------------------------------------------------------

export const INITIAL_STEPS: LearningStep[] = [
  {
    id: 'step-1',
    title: 'Vocabulary: Meeting Colleagues',
    durationInMins: 5,
    status: 'Completed',
    type: 'Vocabulary',
  },
  {
    id: 'step-2',
    title: 'Pronunciation: Somali sounds to English',
    durationInMins: 10,
    status: 'Completed',
    type: 'Pronunciation',
  },
  {
    id: 'step-3',
    title: 'AI Speaking Practice',
    durationInMins: 15,
    status: 'Next Up',
    type: 'Speaking',
  },
  {
    id: 'step-4',
    title: 'Grammar: Simple Present Tense',
    durationInMins: 10,
    status: 'Locked',
    type: 'Grammar',
  },
];

export const GREETINGS_PHRASES: LessonContent[] = [
  {
    id: 'ph-1',
    title: 'Hello',
    translation: 'Iska warran / Ma nabad baa?',
    type: 'Formal',
    tags: ['Used anytime', 'Polite'],
  },
  {
    id: 'ph-2',
    title: 'Hi',
    translation: 'Hay / Nabad',
    type: 'Informal',
    tags: ['With friends'],
  },
  {
    id: 'ph-3',
    title: 'Good Morning',
    translation: 'Subax wanaagsan',
    type: 'Formal',
    tags: ['Before 12:00 PM'],
  },
  {
    id: 'ph-4',
    title: 'How are you?',
    translation: 'Sidee tahay?',
    type: 'Default',
    tags: ['Friendly', 'Conversation opener'],
  },
];

export const INITIAL_COMMUNITY_MESSAGES: CommunityMessage[] = [
  {
    id: 'comm-1',
    senderName: 'Hodan',
    senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    text: 'Asc everyone! How do you say "Macallin" in English?',
    timestamp: '10:42 AM',
  },
  {
    id: 'comm-2',
    senderName: 'You',
    senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    text: 'Wcs Hodan! It is "Teacher". 🎓',
    timestamp: '10:45 AM',
  },
  {
    id: 'comm-3',
    senderName: 'Abdi',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    text: 'Voice Lesson note',
    timestamp: '10:46 AM',
    isAudio: true,
    audioDuration: '0:14',
  },
];

// Fallback sample questions
export const SAMPLE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    questionStr: 'Which phrase is a standard formal greeting?',
    translationStr: 'Waa kuwee odhaahyada soo socda ee ah salaanta rasmiga ah (formal)?',
    options: [
      { id: 'A', text: 'Hey there', translation: 'Haye halkaas' },
      { id: 'B', text: 'Good Morning', translation: 'Subax wanaagsan' },
      { id: 'C', text: 'What’s up?', translation: 'Maxaa cusub?' },
      { id: 'D', text: 'Yo!', translation: 'Yo!' },
    ],
    correctOptionId: 'B',
    explanation: '"Good Morning" is a formal, polite greeting used before 12:00 PM. The others are highly informal.',
  }
];

// -------------------------------------------------------------
// PLACEMENT / ONBOARDING ASSESSMENT QUIZ QUESTIONS
// -------------------------------------------------------------

export const PLACEMENT_QUESTIONS: QuizQuestion[] = [
  {
    id: 101,
    questionStr: 'What is the correct English translation for "Aad baad u mahadsantahay"?',
    translationStr: 'Dooro tarjumaadda saxda ah ee goor kasta ee hadalkaan.',
    options: [
      { id: 'A', text: 'Good Morning', translation: 'Subax wanaagsan' },
      { id: 'B', text: 'Thank you very much', translation: 'Milgo & mahadsanid aad u ballaadhan' },
      { id: 'C', text: 'I am sorry', translation: 'Waan ka xumahay' },
      { id: 'D', text: 'You are welcome', translation: 'Adaa mudan' },
    ],
    correctOptionId: 'B',
    explanation: '"Thank you very much" is the precise English definition for "Aad baad u mahadsantahay".',
  },
  {
    id: 102,
    questionStr: 'Choose the correct word: "Yesterday, Ahmed ___ to school by bus."',
    translationStr: 'Dooro kelmadda saxda ah: "Shalay, Axmed dugsiga wuxuu ku ___ bas."',
    options: [
      { id: 'A', text: 'go', translation: 'aadaa (simple present)' },
      { id: 'B', text: 'goes', translation: 'aadaa (sing. present)' },
      { id: 'C', text: 'went', translation: 'tegey (simple past)' },
      { id: 'D', text: 'gone', translation: 'tegey (past participle)' },
    ],
    correctOptionId: 'C',
    explanation: 'Since the sentence starts with "Yesterday" (Shalay), we must use the simple past tense of go, which is "went" (tegey).',
  },
  {
    id: 103,
    questionStr: 'Identify the sentence with the correct grammar:',
    translationStr: 'Aqoonso weedha leh xeerka naxwaha ee saxda ah:',
    options: [
      { id: 'A', text: 'She do not has any book.', translation: 'Iyadu ma hayso wax buug ah (Khalad).' },
      { id: 'B', text: 'She does not have any books.', translation: 'Iyadu ma hayso wax buugag ah (Sax).' },
      { id: 'C', text: 'She does not has any books.', translation: 'Iyadu ma hayso wax buugag ah (Naxwo khalad).' },
      { id: 'D', text: 'She don’t have any book.', translation: 'Iyadu ma hayso wax buug ah (Khalad).' },
    ],
    correctOptionId: 'B',
    explanation: 'When using "does not" as an auxiliary negative verb, the main verb reverts to its base form "have" (She does not have any books).',
  }
];

// -------------------------------------------------------------
// DAILY TASKS SYSTEM
// -------------------------------------------------------------

export const DEFAULT_DAILY_TASKS: DailyTask[] = [
  {
    id: 'task-1',
    text: 'Learn 5 new English words',
    translation: 'Baro 5 kelmadood oo cusub',
    target: 5,
    current: 0,
    claimed: false,
    xpReward: 20,
  },
  {
    id: 'task-2',
    text: 'Complete 1 dynamic lesson',
    translation: 'Dhamaystir ugu yaraan 1 cashar oo heerkaaga ah',
    target: 1,
    current: 0,
    claimed: false,
    xpReward: 30,
  },
  {
    id: 'task-3',
    text: 'Pass 1 level quiz session',
    translation: 'Gudub 1 imtixaan gaaban (quiz)',
    target: 1,
    current: 0,
    claimed: false,
    xpReward: 40,
  },
  {
    id: 'task-4',
    text: 'Ask AI Teacher 1 question',
    translation: 'Weydii Macallinka AI ugu yaraan 1 su’aal',
    target: 1,
    current: 0,
    claimed: false,
    xpReward: 20,
  }
];

// -------------------------------------------------------------
// DYNAMIC DIVERSE LEVEL LESSONS (THE SYLLABUS JOURNEY)
// -------------------------------------------------------------

export const SYLLABUS_LESSONS: SyllabusLesson[] = [
  // =========================================================
  // BEGINNER LESSONS
  // =========================================================
  {
    id: 'beg-alphabet',
    title: 'The English Alphabet & Sounds',
    translation: 'Xarfaha Ingiriisiga iyo Dhawaaqooda',
    level: 'Beginner',
    topic: 'Alphabet',
    durationInMins: 5,
    phrases: [
      { id: 'a-1', title: 'A is for Apple', translation: 'A waa tufaax', type: 'Default', tags: ['Short vowel a'] },
      { id: 'a-2', title: 'B is for Book', translation: 'B waa buug', type: 'Default', tags: ['Consonant b'] },
      { id: 'a-3', title: 'C is for Cat', translation: 'C waa bisad', type: 'Default', tags: ['Consonant c (k-sound)'] },
      { id: 'a-4', title: 'D is for Door', translation: 'D waa albaab', type: 'Default', tags: ['Consonant d'] },
    ],
    grammarExplanation: {
      rules: 'The English alphabet has 26 letters: 5 vowels (A, E, I, O, U) and 21 consonants.',
      rulesTranslation: 'Alifba’da Ingiriisigu wuxuu ka kooban yahay 26 xaraf: 5 shaqal ah (vowels) iyo 21 shibbane ah (consonants).',
      examples: [
        { en: 'Vowels make words pronounceable.', so: 'Shaqalladu waxay kalmadda ka dhigaan mid dhawaaqi karta.' },
        { en: '"Book" has the double "o" vowel sound.', so: '"Book" wuxuu leeyahay dhawaaq labalaabmay oo ah "o".' }
      ]
    }
  },
  {
    id: 'beg-greetings',
    title: 'Greetings & Basic Introductions',
    translation: 'Salaanta & Isbarashada Koowaad',
    level: 'Beginner',
    topic: 'Greetings',
    durationInMins: 6,
    phrases: [
      { id: 'g-1', title: 'Hello, what is your name?', translation: 'Haye, gabadh/wiil magacaa maxaa waaye?', type: 'Formal', tags: ['Polite opener'] },
      { id: 'g-2', title: 'My name is Abdi. Nice to meet you!', translation: 'Magacaygu waa Cabdi. Aad baan ugu faraxsanahay isbarashadeena!', type: 'Default', tags: ['Key introductory response'] },
      { id: 'g-3', title: 'How is it going?', translation: 'Iska warran? / Sidee wax u socdaan?', type: 'Informal', tags: ['Friendly informal'] },
      { id: 'g-4', title: 'Goodbye, see you later!', translation: 'Nabadeey, dib ayaan isu arki doonaa!', type: 'Default', tags: ['Farewell'] },
    ],
    grammarExplanation: {
      rules: 'Use formal greetings like "Good Morning" with elders/officials, and informal ones like "Hi" or "How is it going" with friends.',
      rulesTranslation: 'Isticmaal salaanta rasmiga ah sida "Good morning" marka aad la hadlayso waayeelka/masuuliyiinta, iyo salaanta caadiga ah sida "Hi" asxaabtaada.',
      examples: [
        { en: 'Hello Sir, how are you today?', so: 'Ma nabad baa Mudane, sidee tahay maanta?' },
        { en: 'Hey Ahmed! What’s up?', so: 'Haye Axmedow! Maxaa cusub?' }
      ]
    }
  },
  {
    id: 'beg-numbers',
    title: 'Numbers & Counting Basics',
    translation: 'Nambarada & Tirinta Aasaasiga Ah',
    level: 'Beginner',
    topic: 'Numbers',
    durationInMins: 5,
    phrases: [
      { id: 'n-1', title: 'One, Two, Three, Four, Five', translation: 'Kow, Laba, Saddex, Afar, Shan', type: 'Default', tags: ['1 to 5'] },
      { id: 'n-2', title: 'I have three siblings.', translation: 'Waxaan leeyahay saddex walaalo ah.', type: 'Default', tags: ['Counting items'] },
      { id: 'n-3', title: 'It costs ten dollars.', translation: 'Wuxuu joogaa toban doolar.', type: 'Default', tags: ['Money counting'] },
      { id: 'n-4', title: 'Today is the first of June.', translation: 'Maanta waa kowda bisha Juun (first).', type: 'Formal', tags: ['Ordinal numbers'] },
    ],
    grammarExplanation: {
      rules: 'Cardinal numbers represent quantity (1, 2, 3), whereas ordinal numbers represent position (first, second, third).',
      rulesTranslation: 'Nambarada caadiga ah (cardinal) waxay muujiyaan tiro (1, 2, 3), halka kuwa muujiya darajada (ordinal) ay tusaan booska (koowaad, labaad).',
      examples: [
        { en: 'He came first in class.', so: 'Wuxuu galay booska koowaad ee fasalka.' },
        { en: 'Show me five fingers.', so: 'I tusi shan farood.' }
      ]
    }
  },
  {
    id: 'beg-colors',
    title: 'Colors in Everyday Life',
    translation: 'Midabada & Quruxdooda Nolol Maalmeedka',
    level: 'Beginner',
    topic: 'Colors',
    durationInMins: 4,
    phrases: [
      { id: 'c-1', title: 'Red and Yellow make orange.', translation: 'Gaduudka iyo Huruudda waxay isku noqdaan oranji.', type: 'Default', tags: ['Color mixing'] },
      { id: 'c-2', title: 'My favorite color is blue.', translation: 'Midabka aan ugu jecelahay waa buluugga.', type: 'Default', tags: ['Personal opinion'] },
      { id: 'c-3', title: 'Green grass and blue skies.', translation: 'Caws cagaaran iyo cir buluug ah.', type: 'Default', tags: ['Descriptions'] },
      { id: 'c-4', title: 'The Somali flag is blue with a white star.', translation: 'Calanka Soomaaliyeed waa buluug leh xiddig cad.', type: 'Default', tags: ['National descriptive'] },
    ],
    grammarExplanation: {
      rules: 'Colors functions as Adjectives in sentences. In English, place colors BEFORE the noun, unlike Somali.',
      rulesTranslation: 'Midabadu waxay u shaqeeyaan sidii Sifayn/Sifo (Adjectives). Af-Ingiriisiga midabada waxaa la mariyaa magaca hortiisa, taas oo ka duwan Af-Soomaaliga.',
      examples: [
        { en: 'A blue car.', so: 'Baabuur buluug ah (Buluuggu wuxuu ka horreeyaa baabuurka).' },
        { en: 'The sky is blue.', so: 'Cirkii waa buluug.' }
      ]
    }
  },
  {
    id: 'beg-family',
    title: 'Family Members & Relatives',
    translation: 'Xubnaha Qoyska & Qaraabada',
    level: 'Beginner',
    topic: 'Family',
    durationInMins: 7,
    phrases: [
      { id: 'f-1', title: 'Mother and Father', translation: 'Hooyo iyo Aabbe', type: 'Default', tags: ['Parents'] },
      { id: 'f-2', title: 'This is my older sister.', translation: 'Tani waa walaashayda ii ka weyn.', type: 'Default', tags: ['Family connections'] },
      { id: 'f-3', title: 'Do you have any children?', translation: 'Ma leedahay wax carruur ah?', type: 'Formal', tags: ['Polite inquiry'] },
      { id: 'f-4', title: 'My uncle lives in Mogadishu.', translation: 'Adeerkay / abtiygay wuxuu degan yahay Muqdisho.', type: 'Default', tags: ['Extended relative'] },
    ],
    grammarExplanation: {
      rules: 'English uses terms like "Uncle" for both maternal and paternal uncles, unlike Somali where we split "Abti" and "Adeer".',
      rulesTranslation: 'Ingiriisigu hal kalmad oo ah "Uncle" ayuu u isticmaalaa adeer kasta iyo abti kasta, taas oo ka duwan Soomaaliga oo aan u kala dhigno "Abti" iyo "Adeer".',
      examples: [
        { en: 'Uncle Abdi is my mother’s brother (Abti).', so: 'Uncle Abdi waa hooyaday walaalkeed (Abti).' },
        { en: 'My grandmother makes delicious food.', so: 'Ayeeyday waxay samaysaa cunto aad u macaan.' }
      ]
    }
  },
  {
    id: 'beg-conversations',
    title: 'Daily Dialogues & Essential Questions',
    translation: 'Wadahadalka Maalinlaha ah',
    level: 'Beginner',
    topic: 'Daily conversations',
    durationInMins: 8,
    phrases: [
      { id: 'dc-1', title: 'Excuse me, where is the market?', translation: 'Fadlan iga raali noqo, meeday suuqu?', type: 'Formal', tags: ['Asking directions'] },
      { id: 'dc-2', title: 'How much does this cost?', translation: 'Tani waa imisa lacagteedu / qiimaheedu?', type: 'Default', tags: ['Shopping query'] },
      { id: 'dc-3', title: 'I am looking for the hospital.', translation: 'Waxaan raadinayaa isbitaalka.', type: 'Default', tags: ['Urgent lookup'] },
      { id: 'dc-4', title: 'Thank you for your warm directions!', translation: 'Aad baad ugu mahadsantahay hagiddaada diirran!', type: 'Formal', tags: ['Expressing gratitude'] },
    ],
    grammarExplanation: {
      rules: 'When starting a question with strangers, always start with "Excuse me" or "Please" to match international politeness guidelines.',
      rulesTranslation: 'Marka aad dad cusub su’aal weydiinayso, ku billow "Excuse me" (iga raali noqo) si aad mudnaan maamuus leh u muujiso.',
      examples: [
        { en: 'Excuse me, is this seat free?', so: 'Masaafada kursigaan ma banaan tahay?' },
        { en: 'Please take me to the airport.', so: 'Fadlan madaarka ii kaxee.' }
      ]
    }
  },

  // =========================================================
  // INTERMEDIATE LESSONS
  // =========================================================
  {
    id: 'int-grammar',
    title: 'Past Simple vs Present Perfect',
    translation: 'Madal-Tagtay vs Tagto Dhamaystiran',
    level: 'Intermediate',
    topic: 'Grammar',
    durationInMins: 10,
    phrases: [
      { id: 'ig-1', title: 'I visited Hargeisa last year.', translation: 'Waxaan booqday Hargeysa sannadkii hore (Past Simple).', type: 'Formal', tags: ['Specific past timestamp'] },
      { id: 'ig-2', title: 'I have visited Mogadishu three times.', translation: 'Waxaan booqday Muqdisho saddex jeer (Present Perfect - unnamed time).', type: 'Default', tags: ['State / Life experience'] },
      { id: 'ig-3', title: 'Have you finished your school homework?', translation: 'Ma dhamaysay shaqadii guriga ee dugsiga?', type: 'Default', tags: ['Action results'] },
      { id: 'ig-4', title: 'She went to the library ten minutes ago.', translation: 'Iyadu waxay aadday maktabadda toban daqiiqo ka hor.', type: 'Default', tags: ['Past time marker'] },
    ],
    grammarExplanation: {
      rules: 'Use SIMPLE PAST for actions completed at a SPECIFIC time. Use PRESENT PERFECT for general experiences without names of exact times, or actions that continue to the present.',
      rulesTranslation: 'Isticmaal Past Simple (ficil dhacay) marka aad cayimayso waqtiga saxda ah (shala, sannadkii hore). Isticmaal Present Perfect wax-qabad weheliya boos ballaadhan oo aan waqtigiisa la helin.',
      examples: [
        { en: 'I lost my keys yesterday. (Past Simple)', so: 'Waxaan lumiyey furayaashayda shalay (Waqtigu waa cayiman yahay).' },
        { en: 'I have lost my keys! (Present Perfect - impact is current)', so: 'Furayaashayda way iga lumeen (Hadda ma haysto, laakiin booska waqtigu muhiim maaha).' }
      ]
    }
  },
  {
    id: 'int-vocab',
    title: 'Travel & Career English Terms',
    translation: 'Erayada Safarka & Shaqooyinka',
    level: 'Intermediate',
    topic: 'Vocabulary',
    durationInMins: 8,
    phrases: [
      { id: 'iv-1', title: 'I need to check-in for my flight.', translation: 'Waxaan u baahanahay inaan iska diiwaan-geliyo (check-in) duullimaadkayga.', type: 'Formal', tags: ['Airport slang'] },
      { id: 'iv-2', title: 'She is applying for a software developer role.', translation: 'Waxay u dallacayso booska horumariyaha software-ka.', type: 'Formal', tags: ['Career advancement'] },
      { id: 'iv-3', title: 'Can you recommend an affordable hotel?', translation: 'Ma ii sheegi kartaa hudheel jaban oo la goyn karo?', type: 'Default', tags: ['Travel recommendations'] },
      { id: 'iv-4', title: 'I look forward to our job interview.', translation: 'Waxaan aad u rajaynayaa wareesigayaga shaqo.', type: 'Formal', tags: ['Professional anticipation'] },
    ],
    grammarExplanation: {
      rules: 'Travel terms often use composite phrasal verbs like "check in", "take off", or "set off". Learn them as single vocabulary blocks.',
      rulesTranslation: 'Erayada safarka badanaa waxay wataan magacyo isku-dhafan sida "check-in" (is-faafinta diiwaanka) ama "take-off" (cirka u kicitanka baabuurta ama diyaaradaha).',
      examples: [
        { en: 'The plane will take off soon.', so: 'Diyaaraddu dhowaan ayay kacaysaa.' },
        { en: 'He was hired after a strict interview.', so: 'Ayaa shaqada loo qaatay ka dib wareesi adag.' }
      ]
    }
  },
  {
    id: 'int-writing',
    title: 'Professional Email Writing Essentials',
    translation: 'Sida loo Qoro Imaylada Rasmiga Ah',
    level: 'Intermediate',
    topic: 'Writing',
    durationInMins: 9,
    phrases: [
      { id: 'iw-1', title: 'Dear Mr. Ali, I hope this email finds you well.', translation: 'Mudane Cali, Waxaan rajaynayaa in imaylkani kuugu yimaado caafimaad.', type: 'Formal', tags: ['Email opener'] },
      { id: 'iw-2', title: 'I am writing to inquire about the job vacancy.', translation: 'Waxaan u soo qoray imaylkaan inaan wax ka weydiiyo fursadda shaqo ee banaan.', type: 'Formal', tags: ['Purpose definition'] },
      { id: 'iw-3', title: 'Please find attached my academic curriculum vitae.', translation: 'Fadlan halkaan ka hel CV-gayga aqooneed oo lifaaqan.', type: 'Formal', tags: ['File sharing'] },
      { id: 'iw-4', title: 'Sincerely yours, Abdirahman', translation: 'Fadlan iga guddoon salaan sharaf diirran, Cabdiraxmaan', type: 'Formal', tags: ['Email closure'] },
    ],
    grammarExplanation: {
      rules: 'Always start business emails with formal greetings. Transition directly to the purpose of writing. Keep paragraphs brief.',
      rulesTranslation: 'Mar kasta imaylada rasmiga ah ku billow salaan qoran wax ku hura. U gudub isla markaaba ujeeddadaada. Ka dhig qaybaha qoraalka kuwo kooban.',
      examples: [
        { en: '"I hope this finds you well" is highly professional.', so: '"I hope this finds you well" waa mid xirfad iyo akhlaaq sare leh.' },
        { en: 'Avoid slang like "Howdy" in official workplace emails.', so: 'Ka fogow asluubta suuqeed ee ah "Howdy" marka aad imayl qorayso.' }
      ]
    }
  },
  {
    id: 'int-listening',
    title: 'Active Listening & Dialogue Comprehension',
    translation: 'Dhagaysiga Firfircoon & Fahanka Wada-hadalka',
    level: 'Intermediate',
    topic: 'Listening',
    durationInMins: 11,
    phrases: [
      { id: 'il-1', title: 'Could you please repeat that? I didn’t catch it.', translation: 'Ma ku celin kartaa fadlan? Maan fahmin qaybtaas hore iyadoo buuxda.', type: 'Default', tags: ['Polite clarification'] },
      { id: 'il-2', title: 'So what you mean is, the flight has been delayed?', translation: 'Marka ujeeddadaadu waxay tahay, duullimaadkii dib ayaa loo dhigay?', type: 'Formal', tags: ['Active translation repeat'] },
      { id: 'il-3', title: 'I hear your point, and I completely agree.', translation: 'Waan maqlayaa fikradaada, aad baanna ugu raacsanahay.', type: 'Default', tags: ['Empathy response'] },
      { id: 'il-4', title: 'Let me confirm the meeting date.', translation: 'Fadlan ii oggolow inaan xaqiijiyo waqtiga kulanka uu dhacayo.', type: 'Formal', tags: ['Review details'] },
    ],
    grammarExplanation: {
      rules: 'Active listening is the act of showing the speaker that you are engaged. Confirm details using repeating summaries.',
      rulesTranslation: 'Dhagaysiga firfircoon waa inaad tusto qofka hadlaya inaad la socoto. Xaqiiji qoraalada isagoo soo koobaya oo ku celinaya fikradda.',
      examples: [
        { en: '"Correct me if I am wrong, but..." is an active checking phrase.', so: '"Ii sax haddaan khaldanahay, laakiin..." waa weedh dhagaysi u wanaagsan.' },
        { en: 'I understand what you are explaining.', so: 'Waan fahamsanahay waxa aad sharraxayso.' }
      ]
    }
  },

  // =========================================================
  // ADVANCED LESSONS
  // =========================================================
  {
    id: 'adv-fluency',
    title: 'Idiomatic Fluency & Nuances',
    translation: 'Aqoonta Heersare ee English Idioms',
    level: 'Advanced',
    topic: 'Fluency',
    durationInMins: 12,
    phrases: [
      { id: 'af-1', title: 'Let’s not beat around the bush; get straight to the point.', translation: 'Yaanan hadalka wareejin (beat around the bush); u gudub ujeeddada runta ah.', type: 'Informal', tags: ['Idiomatic expression'] },
      { id: 'af-2', title: 'That exam was a piece of cake!', translation: 'Imtixaankaasi wuxuu ahaa mid aad u fudud (sida gabal keeg ah)!', type: 'Informal', tags: ['Colloquialism'] },
      { id: 'af-3', title: 'I am feeling under the weather today.', translation: 'Maanta waxaan dareemayaa jirro yar ama tabar-darro (under the weather).', type: 'Informal', tags: ['Health description'] },
      { id: 'af-4', title: 'We have to bite the bullet and make the financial investment.', translation: 'Waa inaynu dhib kasta u dulqaadano (bite the bullet) oo aynu galino maalgalintaan.', type: 'Formal', tags: ['Courage idiom'] },
    ],
    grammarExplanation: {
      rules: 'Idioms and metaphors should never be translated literally. They convey deep culturally contextual meanings.',
      rulesTranslation: 'Idioms-ka (odhanaahda isku-dhafan) marnaba kelmad-kelmad ha u tarjumin. Waxay xambaarsan yihiin macnayaal dhaqameed qoto dheer oo ka duwan dusha sare.',
      examples: [
        { en: '"Piece of cake" is not food; it means extremely easy.', so: '"Piece of cake" macnaheedu maaha cunto; waa wax aad u fudud.' },
        { en: 'He was over the moon! (Extremely happy)', so: 'Aad iyo aad ayuu u faraxsanaa! (sidii inuu dayaxa korkiisa marayo)' }
      ]
    }
  },
  {
    id: 'adv-business',
    title: 'Corporate Presentations & Pitching',
    translation: 'Bandhigyada Shirkadaha & Ka-iibinta Fikrado',
    level: 'Advanced',
    topic: 'Business English',
    durationInMins: 15,
    phrases: [
      { id: 'ab-1', title: 'Aftah App scales learning across East Africa.', translation: 'Aftah App wuxuu kor u qaadaa mashaariicda waxbarashada ee Bariga Afrika.', type: 'Formal', tags: ['Pitch delivery'] },
      { id: 'ab-2', title: 'Let’s look at our year-over-year revenue target trajectory.', translation: 'Aynu eegno dhabada yoolka dakhligayada sannad ka sanno.', type: 'Formal', tags: ['Metrics data'] },
      { id: 'ab-3', title: 'We need to leverage our strategic advantages within this sector.', translation: 'Waa inaan ka faa’iidaysaneynaa fursadahayaga istiraatiijiga ah ee qaybahan.', type: 'Formal', tags: ['Corporate synergy'] },
      { id: 'ab-4', title: 'Let’s touch base next week to align our milestones.', translation: 'Aynu dib isugu soo laabano asbuuca dambe si aynu u mideyno yoolalkayaga.', type: 'Informal', tags: ['Colleague alignment'] },
    ],
    grammarExplanation: {
      rules: 'Advanced Business English requires formal jargon. Verbs like "leverage", "optimize", and "align" are extremely common in meetings.',
      rulesTranslation: 'Ingiriisiga Ganacsiga ee heersare wuxuu rabaa adeegsi kelmado adag oo xirfadeed sida leverage (ka faa’iidaysi) iyo optimize (hagaajin aad u sarreysa).',
      examples: [
        { en: 'We optimized our customer support pathways.', so: 'Waxaan aad u hagaajinay marinada caawinaada macaamiisheena.' },
        { en: 'Bring your pitch deck to the boardroom.', so: 'Soo qaado faylka bandhigga fikradaada qolka shirarka.' }
      ]
    }
  },
  {
    id: 'adv-grammar',
    title: 'Conditionals & Perfect Passives',
    translation: 'Xaaladaha (Conditionals) iyo Isbedka Passive',
    level: 'Advanced',
    topic: 'Advanced grammar',
    durationInMins: 14,
    phrases: [
      { id: 'ag-1', title: 'If I had studied harder, I would have passed.', translation: 'Haddii aan si adag u baran lahaa, hubaal waan ku baasi lahaa imtixaankii (Third Conditional).', type: 'Formal', tags: ['Hypothetical regret'] },
      { id: 'ag-2', title: 'The new rules had been established by the committee.', translation: 'Xeerarka cusub waxaa dejiyey guddiga (Past Perfect Passive).', type: 'Formal', tags: ['Formal reporting'] },
      { id: 'ag-3', title: 'Were we to lower the interest rate, clients would return.', translation: 'Haddii aynu hoos u dhigi lahayn dulsaarka, macaamiishu way soo laaban lahaayeen (Inversion conditional).', type: 'Formal', tags: ['Academic level condition'] },
      { id: 'ag-4', title: 'The building is being reconstructed as we speak.', translation: 'Dhismahan hadda dib ayaa loo dhisayaa xilligaan aan hadlayno.', type: 'Default', tags: ['Present continuous passive'] },
    ],
    grammarExplanation: {
      rules: 'The Third Conditional discusses imaginary past events with hypothetical consequences. Passives transfer focus from the subject to the object of the action.',
      rulesTranslation: 'Qaybta Third Conditional waxay ka hadashaa waxyaabo male-awaal ah oo la soo dhaafay. Habit-ka Passive wuxuu ahmiyada ka wareejiyaa qofkii wax sameeyey oo u weeciyaa wixii la qabtay.',
      examples: [
        { en: 'If it rains, we will stay. (First conditional)', so: 'Haddii roob da’o, waan joogeynaa.' },
        { en: 'Active: Ahmed wrote the letter. Passive: The letter was written by Ahmed.', so: 'Active: Axmed ayaa qoray warqadda. Passive: Warqadda waxaa qoray Axmed.' }
      ]
    }
  },
  {
    id: 'adv-conversations',
    title: 'Nuanced Subtexts & Debating',
    translation: 'Falanqaynta Subtext & Doodaha Heersare',
    level: 'Advanced',
    topic: 'Real conversations',
    durationInMins: 12,
    phrases: [
      { id: 'ac-1', title: 'While I take your point on board, I must respectfully disagree.', translation: 'In kasta oo aan fikraddaada tixgelinayo, haddana si xushmad leh ayaan kuugu diidanahay.', type: 'Formal', tags: ['Polite disagreement'] },
      { id: 'ac-2', title: 'That argument doesn’t hold water logically.', translation: 'Dooddaasi uma eka mid si caqliyaysan u taagnaan karta (hold water).', type: 'Informal', tags: ['Critical perspective'] },
      { id: 'ac-3', title: 'Let’s narrow down our target focus demographic parameters.', translation: 'Aynu hoos u sii yareyno cabirrada dadka aan diiradda saarayno.', type: 'Formal', tags: ['Strategic analytics'] },
      { id: 'ac-4', title: 'Indeed, that aligns perfectly with our hypothesis.', translation: 'Runtii, taasi waxay si buuxda ula jaanqaadaysaa odoroskayagii hore.', type: 'Formal', tags: ['Confirming consensus'] },
    ],
    grammarExplanation: {
      rules: 'Advanced conversations express disagreement with professional courtesy. Use phrases like "I take your point but" to soften criticisms.',
      rulesTranslation: 'Wadahadalada heersare waxay muujiyaan khilaaf la isku khilaafsan yahay iyadoo xushmaddu ku badantahay. Isticmaal erey turxaan bixin kara khilaafka.',
      examples: [
        { en: 'That doesn’t make sense logically.', so: 'Taasi macquul kuma ahan caqliga.' },
        { en: 'With all due respect, your theory is incorrect.', so: 'Iyadoo xushmo kasta kuu hayo, aragtidaadu ma saxna.' }
      ]
    }
  }
];

// -------------------------------------------------------------
// DUAL LEVEL-BASED EXAMS & QUIZZES DATA
// -------------------------------------------------------------

export const LEVEL_QUIZZES: Record<'Beginner' | 'Intermediate' | 'Advanced', QuizQuestion[]> = {
  Beginner: [
    {
      id: 201,
      questionStr: 'Which letter is a Vowel?',
      translationStr: 'Xarafkee baa ah shaqal (vowel)?',
      options: [
        { id: 'A', text: 'B', translation: 'shibbane b' },
        { id: 'B', text: 'E', translation: 'shaqal e' },
        { id: 'C', text: 'M', translation: 'shibbane m' },
        { id: 'D', text: 'T', translation: 'shibbane t' },
      ],
      correctOptionId: 'B',
      explanation: 'A, E, I, O, U are the five vowels of English. Hence "E" is correct.',
    },
    {
      id: 202,
      questionStr: 'How do you say "Waa walaashayda ka weyn" in English?',
      translationStr: 'Sideed u odhan lahayd weedhaas?',
      options: [
        { id: 'A', text: 'This is my older sister.', translation: 'Tani waa walaashayda ka weyn.' },
        { id: 'B', text: 'This is my father.', translation: 'Kani waa aabahey.' },
        { id: 'C', text: 'This is my younger brother.', translation: 'Kani waa walaalkeyga ka yar' },
        { id: 'D', text: 'Nice to meet you sister.', translation: 'Kukulanka walaal diirran.' },
      ],
      correctOptionId: 'A',
      explanation: '"older sister" means "walaashayda ka weyn", so "This is my older sister" is the correct translation.',
    },
    {
      id: 203,
      questionStr: 'Which word represents a primary color?',
      translationStr: 'Kelmaddayda midab aasaasi ah?',
      options: [
        { id: 'A', text: 'Pencil', translation: 'Qalin' },
        { id: 'B', text: 'Yellow', translation: 'Midab huruud / jaalle ah' },
        { id: 'C', text: 'Book', translation: 'Buug' },
        { id: 'D', text: 'Aftah', translation: 'Kelmadda Aftah' },
      ],
      correctOptionId: 'B',
      explanation: '"Yellow" (Jaalle) is a primary color. The others are objects or titles.',
    }
  ],
  Intermediate: [
    {
      id: 301,
      questionStr: 'Which tense relates an action completed at an unspecified time in the past but has impact now?',
      translationStr: 'Xilli-ficilee baa tusaya dhacdo hore oo aan waqti gaar ah lahayn laakiin saamayn hadda leh?',
      options: [
        { id: 'A', text: 'Simple Present', translation: 'Xaadirka fudud' },
        { id: 'B', text: 'Simple Past', translation: 'Tagtada fudud' },
        { id: 'C', text: 'Present Perfect', translation: 'Xaadirka dhamaystiran' },
        { id: 'D', text: 'Future Continuous', translation: 'Mustaqbalka socda' },
      ],
      correctOptionId: 'C',
      explanation: 'The Present Perfect tense is used of actions that occurred at an unspecified time in life experience with current relevance.',
    },
    {
      id: 302,
      questionStr: 'What is the most professional opener for a business email?',
      translationStr: 'Waa kuwee ku billaabaha imaylka rasmiga ah ee ugu habboon?',
      options: [
        { id: 'A', text: 'Hey dude, what’s up?', translation: 'Haye saaxiib, maxaa cusub?' },
        { id: 'B', text: 'Dear Mr. Gedi, I hope this email finds you well.', translation: 'Mudane Geedi, Waxaan rajaynayaa in imaylkani kuugu yimaado caafimaad.' },
        { id: 'C', text: 'Yo Ahmed, look at my document!', translation: 'Eebow Axmed, eeg warqadayda!' },
        { id: 'D', text: 'Give me the job please.', translation: 'Fadlan i sii shaqadan.' },
      ],
      correctOptionId: 'B',
      explanation: '"Dear Mr. Gedi, I hope this email finds you well" is the standard respectful, professional greeting.',
    }
  ],
  Advanced: [
    {
      id: 401,
      questionStr: 'What is the meaning of the idiom "beat around the bush"?',
      translationStr: 'Waa maxay micnaha odhaahda "beat around the bush"?',
      options: [
        { id: 'A', text: 'To plant small bushes in a garden.', translation: 'In dhir yar yar beerta laga beero.' },
        { id: 'B', text: 'To avoid speaking about the main topic directly.', translation: 'In laga leexdo ka hadalka nuxurka rasmiga ah ama ujeeddada saxda ah.' },
        { id: 'C', text: 'To hit physical trees with sticks.', translation: 'In ul lagu garaaco dhirta caadiga ah.' },
        { id: 'D', text: 'To be extremely happy about results.', translation: 'In aad loogu farxo guul weyn.' },
      ],
      correctOptionId: 'B',
      explanation: '"Beat around the bush" means avoiding the main topic and speaking about extraneous things instead of going straight to the point.',
    },
    {
      id: 402,
      questionStr: 'Complete the hypothetical conditional inversion sentence: "___ we to change our plans, we would lose money."',
      translationStr: 'Buuxi goldaalka shisheeye ku dheehan naxwaha inversion-ka:',
      options: [
        { id: 'A', text: 'If', translation: 'Haddii' },
        { id: 'B', text: 'Had', translation: 'Haddii ay ahaan lahayd' },
        { id: 'C', text: 'Were', translation: 'Haddii aynu ahaan lahayn (inversion)' },
        { id: 'D', text: 'Should', translation: 'Haddii laga yaabo' },
      ],
      correctOptionId: 'C',
      explanation: '"Were we to" is the correct inversion of "If we were to", used for high-level hypotheticals.',
    }
  ]
};

// EXAMS: Comprehensive test showing high difficulty appropriate to user level
export const LEVEL_EXAMS: Record<'Beginner' | 'Intermediate' | 'Advanced', QuizQuestion[]> = {
  Beginner: [
    {
      id: 501,
      questionStr: 'Fill in: "I have ___ red apple, and ___ green car."',
      translationStr: 'Buuxi: "Waxaan haystaa ___ tufaax gaduudan, iyo ___ baabuur cagaaran."',
      options: [
        { id: 'A', text: 'a, an', translation: 'a, an (mishiin khalad)' },
        { id: 'B', text: 'a, a', translation: 'a (consonant), a (consonant)' },
        { id: 'C', text: 'an, a', translation: 'an (shaqal), a (shibbane)' },
        { id: 'D', text: 'the, an', translation: 'the, an (khalad)' },
      ],
      correctOptionId: 'B',
      explanation: 'Both "red" and "green" start with consonants (r and g), so they both take the article "a".',
    },
    {
      id: 502,
      questionStr: 'What is the correct formal response to "Nice to meet you"?',
      translationStr: 'Waa maxay salaanta ugu akhlaaqda roon ee goob loogu jawaabo?',
      options: [
        { id: 'A', text: 'Thank you.', translation: 'Mahadsanid.' },
        { id: 'B', text: 'Nice to meet you too!', translation: 'Aad baan aniguna ugu faraxsanahay isbarashadeena!' },
        { id: 'C', text: 'Whatever.', translation: 'Iyadaa taqaana.' },
        { id: 'D', text: 'Good Night.', translation: 'Habeen khayr.' },
      ],
      correctOptionId: 'B',
      explanation: '"Nice to meet you too!" is the standard, reciprocal polite greeting.',
    }
  ],
  Intermediate: [
    {
      id: 601,
      questionStr: 'Ahmed ___ English for three years before he moved to London.',
      translationStr: 'Axmed wuxuu ___ baranayey Ingiriisiga saddex sano ka hor inta aanu London u guurin.',
      options: [
        { id: 'A', text: 'has been studying', translation: 'studying (present perfect continuous)' },
        { id: 'B', text: 'had been studying', translation: 'studying (past perfect continuous)' },
        { id: 'C', text: 'is studying', translation: 'studying (present continuous)' },
        { id: 'D', text: 'was study', translation: 'studying (khalad)' },
      ],
      correctOptionId: 'B',
      explanation: 'For an action that was ongoing in the past up until another past action ("before he moved"), we use Past Perfect Continuous: "had been studying".',
    },
    {
      id: 602,
      questionStr: 'What does the phrasal verb "take off" mean in travel context?',
      translationStr: 'Waa maxay micnaha "take off" ee safarka?',
      options: [
        { id: 'A', text: 'To remove clothes.', translation: 'In dhar la iska saaro.' },
        { id: 'B', text: 'For an aircraft to become airborne.', translation: 'In dayuuraddu kor u kacdo oo cirka gasho.' },
        { id: 'C', text: 'To cancel a scheduled meeting.', translation: 'In la baajiyo kulan.' },
        { id: 'D', text: 'To purchase tickets recursively.', translation: 'In tigidhada la iibsado.' },
      ],
      correctOptionId: 'B',
      explanation: 'In travel context, "take off" specifically refers to an aircraft rising from the ground and initiating flight.',
    }
  ],
  Advanced: [
    {
      id: 701,
      questionStr: 'Identify the grammatically correct passive transformation of: "The storm destroyed the ancient fortress."',
      translationStr: 'Aqoonso hab-dhismeedka naxwo ee habboon ee passive-ka:',
      options: [
        { id: 'A', text: 'The ancient fortress has destroyed by the storm.', translation: 'Khamrada waxaa baabiyey duufaanta (Naxwo khalad).' },
        { id: 'B', text: 'The ancient fortress was destroyed by the storm.', translation: 'Qalcaddii hore waxaa baabi’isay duufaantii (Naxwo sax).' },
        { id: 'C', text: 'The ancient fortress was destroy by the storm.', translation: 'Destroy verb-ka ma isbedelin (Khalad).' },
        { id: 'D', text: 'The storm was destroyed by the ancient fortress.', translation: 'Duufaanta waxaa baabiyey qalcaddii (Macne khalad).' },
      ],
      correctOptionId: 'B',
      explanation: '"was destroyed" is the target past simple passive conjugation, perfectly preserving semantic meaning.',
    },
    {
      id: 702,
      questionStr: 'Which phrase represents a formal idiom for taking action despite immediate difficulties?',
      translationStr: 'Xeerkee odhaah dhismaha maanta muujinaysa go’aan qaadasho dhibaatooyinka jira dushooda?',
      options: [
        { id: 'A', text: 'Bite the bullet', translation: 'In xabbadda ilkaha lagu qabto (Go’aan dhiirran)' },
        { id: 'B', text: 'Break a leg', translation: 'In lug la iska jabiyo (Nasiib wanaagsan)' },
        { id: 'C', text: 'Burn the midnight oil', translation: 'In saliid dheeraad ah la gubo (In aad loo soo jeedo)' },
        { id: 'D', text: 'Spill the beans', translation: 'In faasaska la hor keeno (Sir fashilin)' },
      ],
      correctOptionId: 'A',
      explanation: '"Bite the bullet" means resolving to complete or face a difficult situation with courage and perseverance.',
    }
  ]
};
