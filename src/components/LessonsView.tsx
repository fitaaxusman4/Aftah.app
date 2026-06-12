import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Volume2, 
  ArrowRight, 
  Star, 
  Award, 
  CheckCircle, 
  Lock, 
  Sparkles, 
  GraduationCap, 
  CheckCircle2, 
  AlertCircle, 
  Check, 
  RotateCcw, 
  VolumeX,
  Play
} from 'lucide-react';
import { SYLLABUS_LESSONS, SyllabusLesson } from '../data';
import { UserProfile } from '../types';

interface LessonsViewProps {
  profile: UserProfile;
  onStartQuiz: (level: 'Beginner' | 'Intermediate' | 'Advanced') => void;
  onFinishLesson: (lessonId: string) => void;
  onLearnNewWord: () => void;
  activeLessonIdProp?: string | null;
  onCloseLessonDetail?: () => void;
  onUpdateProfile?: (updated: Partial<UserProfile>) => void;
}

// Tailored mini-quizzes for each syllabus lesson to make learning deeply interactive
interface LessonMiniQuiz {
  question: string;
  questionTranslation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  explanationTranslation: string;
}

const LESSON_MINI_QUIZZES: Record<string, LessonMiniQuiz> = {
  'beg-alphabet': {
    question: "How many letters are in the English alphabet?",
    questionTranslation: "Meqa xaraf ayaa ku jira alifba'da Ingiriisiga?",
    options: ["21 letters", "26 letters (5 vowels & 21 consonants)", "28 letters", "30 letters"],
    correctIndex: 1,
    explanation: "Excellent! The English alphabet has exactly 26 letters: 5 shaqal (vowels: A, E, I, O, U) and 21 shibbane (consonants).",
    explanationTranslation: "Alifba'da Ingiriisigu wuxuu kooban yahay 26 xaraf: 5 shaqal iyo 21 shibbane."
  },
  'beg-greetings': {
    question: "Which of these is a standard polite greeting used BEFORE 12:00 PM?",
    questionTranslation: "Waa kuwee kuwan salaanta rasmiga ah ee la isticmaalo duhurka ka hor?",
    options: ["Good Afternoon", "Good Morning", "Goodbye", "Howdy"],
    correctIndex: 1,
    explanation: "Correct! We use 'Good Morning' from dawn until noon. Afterwards, we use 'Good Afternoon'.",
    explanationTranslation: "Waxaan isticmaalnaa 'Good Morning' laga bilaabo waaberiga ilaa duhurkii."
  },
  'beg-numbers': {
    question: "What is an ordinal number representing a position or order?",
    questionTranslation: "Waa maxay lambarka muujiya booska ama kala horraynta?",
    options: ["One", "Three", "First", "Ten"],
    correctIndex: 2,
    explanation: "Spot on! 'First' is an ordinal number representing position, while 'One' and 'Three' are cardinal numbers representing quantity.",
    explanationTranslation: "'First' (koowaad) waa lambar muujiya darajo/boos, halka 'One' uu muujiyo tiro."
  },
  'beg-colors': {
    question: "In English grammar, where do we place the color adjective in relation to the noun?",
    questionTranslation: "Aragtida naxwaha, xaggee baa la mariyaa midabka marka la joogo magaca agtiisa?",
    options: ["Before the noun (e.g., 'blue flag')", "After the noun (e.g., 'flag blue')", "Only at the end of the sentence", "It doesn't matter"],
    correctIndex: 0,
    explanation: "Perfect! In English, adjectives (including colors) always go BEFORE the noun. This is opposite to Somali where we say 'calan buluug ah'.",
    explanationTranslation: "Af-Ingiriisiga, tilmaamuhu badanaa wuxuu ka horreeyaa magaca (tusaale: 'blue car' - baabuur buluug ah)."
  },
  'beg-family': {
    question: "How do you translate maternal (Abti) and paternal (Adeer) uncles in English?",
    questionTranslation: "Sidee Soomaaliga 'Abti' iyo 'Adeer' loogu turjumaa Ingiriisi?",
    options: ["Maternal is 'Aunt', paternal is 'Uncle'", "They are both called 'Uncle'", "Maternal is 'Brother', paternal is 'Nephew'", "They have no terms"],
    correctIndex: 1,
    explanation: "That's right! English simple structures use the general word 'Uncle' to mean both your mother's brother (Abti) and father's brother (Adeer).",
    explanationTranslation: "Ingiriisigu hal kalmad oo ah 'Uncle' ayuu u wada isticmaalaa Abtiga iyo Adeerkaba."
  },
  'beg-conversations': {
    question: "What is the polite phrase to use with a stranger before asking for directions?",
    questionTranslation: "Waa kuwee kalmadda asluubta leh ee aad u adeegsanayso qof qariib ah intaadan su'aalin jidka?",
    options: ["Yo, tell me!", "Excuse me", "Stop there", "Who are you?"],
    correctIndex: 1,
    explanation: "Fantastic! Starting questions with 'Excuse me' is standard courtesy and immediately displays polite, friendly intentions.",
    explanationTranslation: "Ku bilaabidda wadahadalka qof kasta 'Excuse me' waa edeb iyo asluub caalami ah."
  },
  'int-grammar': {
    question: "Which tense should you select for an action completed in the past with a SPECIFIC, named time (e.g., yesterday)?",
    questionTranslation: "Xilli-ficilee ayaad dooranaysaa markaad ka hadlayso wax shalay dhacay oo cayiman?",
    options: ["Present Perfect", "Past Simple", "Present Continuous", "Past Perfect Continuous"],
    correctIndex: 1,
    explanation: "Correct! If the past time is specific or named (like yesterday, last month, in 2024), you must use Past Simple.",
    explanationTranslation: "Waxaan isticmaalnaa Past Simple marka waqtigu cayiman yahay (shala, sannadkii hore)."
  },
  'int-vocab': {
    question: "What does the travel phrasal verb 'check-in' mean?",
    questionTranslation: "Muxuu ka dhigan yahay falka 'check-in' ee loo adeegsado safarka?",
    options: ["To flight-test the airplane engines", "To register upon arrival at an airport or hotel", "To checkout and leave the hotel", "To buy cheap luggage bags"],
    correctIndex: 1,
    explanation: "Well done! 'Check-in' means registering and announcing your arrival at a airline counter or hotel reservation lobby.",
    explanationTranslation: "'Check-in' waa inaad is-diiwaangeliso marka aad tagto garoonka diyaaradaha ama hoteelka."
  },
  'int-writing': {
    question: "What is the most professional greetings opener to open a business email?",
    questionTranslation: "Waa kuwee bilowga ugu habboon ee imaylka rasmiga ah ee ganacsi?",
    options: ["What's up buddy?", "Dear Mr. [Name], I hope this email finds you well.", "Give me update!", "Hello, send files quickly."],
    correctIndex: 1,
    explanation: "Excellent choice. Opening with 'Dear Mr/Ms...' and checking 'I hope this email finds you well' is the gold standard of corporate correspondence.",
    explanationTranslation: "'Dear Mr. ... I hope this email finds you well' waa qaabka ugu asluubta iyo xirfadda badan ee bilowga imaylada shaqada."
  },
  'int-listening': {
    question: "If you are actively listening and say 'I didn't quite catch that', what are you indicating?",
    questionTranslation: "Haddii aad leedahay 'I didn't quite catch that', maxaad ula jeedaa?",
    options: ["I didn't catch a physical ball", "I did not hear or understand what you just said clearly", "I want to reject your agreement", "I am tired of listening to you"],
    correctIndex: 1,
    explanation: "Splendid! 'I didn't quite catch that' is an extremely polite way of asking someone to repeat themselves because you missed a detail.",
    explanationTranslation: "Waa qaab aad u dabacsan oo loogu sheego qofka inaanad si fiican u maqlin ama u fahmin hadalkiisa si uu kuugu celiyo."
  },
  'adv-fluency': {
    question: "What does the advanced idiom 'to beat around the bush' mean?",
    questionTranslation: "Muxuu ka dhigan yahay idiom-ka ah 'to beat around the bush'?",
    options: ["To plant trees in order to secure a boundary", "To avoid talking about the main topic directly", "To play drums inside a forest", "To solve a difficult issue instantly"],
    correctIndex: 1,
    explanation: "Spot on! 'Beating around the bush' means speaking circuitously or avoiding directly addressing the primary issue.",
    explanationTranslation: "Waa in laga leexleexdo nuxurka ama mawduuca muhiimka ah halkii toos looga hadli lahaa."
  },
  'adv-business': {
    question: "Which term is heavily utilized in corporate meetings to mean 'exploiting/making strategic use of assets'?",
    questionTranslation: "Eraygamaa badanaa loogu adeegsadaa kulamada ganacsi xirfaddeed badnaanta?",
    options: ["Leverage", "Cancel", "Gargantuan", "Unravel"],
    correctIndex: 0,
    explanation: "Correct! 'Leverage' means getting strategic power or maximizing benefits from existing resources.",
    explanationTranslation: "'Leverage' waa inaad ka faa'iidaysato kheyraadka ama awoodaha aad haysato si aad guul u gaarto."
  },
  'adv-grammar': {
    question: "Which conditional structure expresses hypothetical regrets about imaginary past events?",
    questionTranslation: "Xaalad-ficilee baa loo isticmaalaa qoomamo ama male-awaal ku saabsan wax la soo dhaafay?",
    options: ["First Conditional", "Second Conditional", "Third Conditional", "Zero Conditional"],
    correctIndex: 2,
    explanation: "MashaAllah! The Third Conditional (e.g., 'If I had studied harder, I would have passed') deals entirely with imaginary past situations and their potential outcomes.",
    explanationTranslation: "Third Conditional-ku wuxuu ka hadlaa xaalado dhammaaday oo hadda male-awaal ah iyo sida ay noqon lahaayeen haddii si kale loo qaban lahaa."
  },
  'adv-conversations': {
    question: "How do you professionally express polite disagreement in a high-level academic debate?",
    questionTranslation: "Sideed si asluubaysan doodaha heerka sare ugu diidi kartaa fikrad qof kale?",
    options: ["Your ideas are completely useless.", "While I take your point on board, I must respectfully disagree.", "I don't care about what you argue.", "You are wrong logically."],
    correctIndex: 1,
    explanation: "Absolutely! Softening disagreements with professional courtesy ('I take your point but...') is critical to international leadership environments.",
    explanationTranslation: "Waa dabeecad hoggaamineed aqooneed in la yiraahdo 'Waan tixgelinayaa aragtidaada laakiin si xushmad leh ayaan kuugu diiddanahay'."
  }
};

export default function LessonsView({
  profile,
  onStartQuiz,
  onFinishLesson,
  onLearnNewWord,
  activeLessonIdProp = null,
  onCloseLessonDetail,
  onUpdateProfile
}: LessonsViewProps) {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(activeLessonIdProp);
  const [audioIdPlaying, setAudioIdPlaying] = useState<string | null>(null);
  
  // Interactive practice state variables
  const [typedPracticeText, setTypedPracticeText] = useState<string>('');
  const [practiceFeedback, setPracticeFeedback] = useState<{ isCorrect: boolean; msg: string } | null>(null);
  const [selectedPracticeIndex, setSelectedPracticeIndex] = useState<number>(0);
  
  // Inner mini-quiz state
  const [miniQuizSelectedOption, setMiniQuizSelectedOption] = useState<number | null>(null);
  const [miniQuizSubmitted, setMiniQuizSubmitted] = useState<boolean>(false);

  // Sync prop changes for directly continuing a lesson from Home dashboard
  useEffect(() => {
    if (activeLessonIdProp) {
      setActiveLessonId(activeLessonIdProp);
    }
  }, [activeLessonIdProp]);

  // When changing lesson, reset interactive tools
  useEffect(() => {
    setTypedPracticeText('');
    setPracticeFeedback(null);
    setSelectedPracticeIndex(0);
    setMiniQuizSelectedOption(null);
    setMiniQuizSubmitted(false);
  }, [activeLessonId]);

  const speakPhrase = (text: string, id: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85; // Clear speed for learners
      
      utterance.onstart = () => {
        setAudioIdPlaying(id);
        onLearnNewWord(); // Track XP tasks
      };
      utterance.onend = () => setAudioIdPlaying(null);
      utterance.onerror = () => setAudioIdPlaying(null);
      
      window.speechSynthesis.speak(utterance);
    } else {
      onLearnNewWord();
      alert(`Audio output: "${text}"`);
    }
  };

  // Switch between levels on-click (updates profile and keeps lessons perfectly filtered)
  const handleLevelChange = (newLevel: 'Beginner' | 'Intermediate' | 'Advanced') => {
    if (profile.level !== newLevel && onUpdateProfile) {
      onUpdateProfile({ level: newLevel });
      // Reset details views
      setActiveLessonId(null);
    }
  };

  // Find active level lessons
  const activeLevel = profile.level || 'Beginner';
  const filteredLessons = SYLLABUS_LESSONS.filter((l) => l.level === activeLevel);

  // Determine locking constraints (Sequential Order: Lesson 1 -> Lesson 2 -> Lesson 3)
  const getLockStatusForLesson = (lesson: SyllabusLesson, index: number) => {
    if (index === 0) return false; // First class is always unlocked
    const previousLesson = filteredLessons[index - 1];
    const finishedCompletedList = profile.lessonsCompleted || [];
    return !finishedCompletedList.includes(previousLesson.id);
  };

  // Find the active playing lesson details
  const activeLesson: SyllabusLesson | undefined = SYLLABUS_LESSONS.find(
    (l) => l.id === activeLessonId
  );

  // Practice typing checker
  const handleCheckPracticeSpelling = (expected: string) => {
    const cleanExpected = expected.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim();
    const cleanUser = typedPracticeText.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim();
    
    if (cleanUser === '') {
      setPracticeFeedback({ isCorrect: false, msg: "Fadlan wax ku qor sanduuqa si loo saxo." });
      return;
    }

    if (cleanUser === cleanExpected) {
      setPracticeFeedback({ 
        isCorrect: true, 
        msg: "Sax weeye! MashaAllah, spelling-kaaga iyo qoraalkaagu waa 100% sax! Keep it up! 🏆" 
      });
      onLearnNewWord(); // trigger progress reward
    } else {
      setPracticeFeedback({ 
        isCorrect: false, 
        msg: "Hab-qoraalku ma saxna. Hubi xarfaha oo mar kale isku day!" 
      });
    }
  };

  // Render Lesson Detail View (High Fidelity, English Explanation, Examples, Interactive Spelling Practice, Mini-Quizzes)
  if (activeLesson) {
    const isCompleted = profile.lessonsCompleted?.includes(activeLesson.id);
    const miniQuiz = LESSON_MINI_QUIZZES[activeLesson.id];

    return (
      <div className="space-y-6 pb-28 animate-[fadeIn_0.4s_ease-out] w-full max-w-full">
        
        {/* Back and Status Header segment */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-outline-variant/50 p-3 rounded-2xl shadow-xs">
          <button
            onClick={() => {
              setActiveLessonId(null);
              if (onCloseLessonDetail) onCloseLessonDetail();
            }}
            className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-extrabold active:scale-95 duration-150 cursor-pointer self-start sm:self-auto"
          >
            ← Dib u laabo (Back to Syllabus)
          </button>
          
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="bg-[#2563EB]/10 text-[#2563EB] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              {activeLesson.level} Section
            </span>
            {isCompleted ? (
              <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 fill-current" /> Completed
              </span>
            ) : (
              <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 animate-pulse">
                ★ In Progress
              </span>
            )}
          </div>
        </div>

        {/* 1. TOPIC TITLE BANNER */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 sm:p-7 rounded-3xl space-y-2.5 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-2xl z-0" />
          <div className="z-10 relative space-y-1.5">
            <div className="inline-block bg-white/20 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full">
              Topic: {activeLesson.topic}
            </div>
            <h2 className="font-sans text-xl sm:text-2xl lg:text-3xl font-black leading-snug">
              {activeLesson.title}
            </h2>
            <p className="text-sm font-semibold opacity-90 italic">
              {activeLesson.translation}
            </p>
          </div>
        </section>

        {/* 2. ENGLISH EXPLANATION SECTION */}
        {activeLesson.grammarExplanation && (
          <section className="bg-white border border-slate-200 rounded-2xl p-4.5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-primary border-b border-slate-100 pb-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-sans text-sm sm:text-base font-black text-slate-800 leading-none">English Explanation &amp; Key Rules</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Naxwaha iyo Sharraxaadda casharka</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h4 className="text-[10px] font-extrabold uppercase text-[#2563EB] tracking-wider mb-1">Instruction / Xeerarka:</h4>
                <p className="text-slate-800 text-xs sm:text-sm font-bold leading-relaxed font-sans">
                  {activeLesson.grammarExplanation.rules}
                </p>
              </div>

              <div className="bg-[#eeefff]/20 p-4 rounded-xl border border-primary/10">
                <h4 className="text-[10px] font-extrabold uppercase text-primary tracking-wider mb-1">Tarjumaadda Somali:</h4>
                <p className="text-slate-700 text-xs sm:text-sm font-semibold leading-relaxed italic">
                  {activeLesson.grammarExplanation.rulesTranslation}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 3. EXAMPLES GALLERY */}
        {activeLesson.grammarExplanation?.examples && activeLesson.grammarExplanation.examples.length > 0 && (
          <section className="space-y-3">
            <h3 className="font-sans text-xs font-black uppercase text-slate-600 tracking-wider px-1">Example Sentences (Tusaale la xaqiijiyay)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activeLesson.grammarExplanation.examples.map((ex, exIdx) => (
                <div key={exIdx} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-start gap-3 shadow-2xs hover:border-blue-300 transition-all group">
                  <button
                    onClick={() => speakPhrase(ex.en, `ex-${exIdx}`)}
                    className="w-8 h-8 rounded-full bg-blue-100 text-[#2563EB] hover:scale-110 active:scale-95 flex items-center justify-center shrink-0 self-center duration-150 cursor-pointer"
                    title="Dhagayso weedhaan"
                  >
                    <Volume2 className="w-4 h-4 text-primary" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="font-sans font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-[#2563EB] duration-150">
                      {ex.en}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500 italic mt-0.5">
                      {ex.so}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. PRACTICE SECTION - Interactive spelling checker */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4.5 sm:p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <div className="p-2 bg-gradient-to-br from-[#2563EB]/10 to-indigo-100/40 text-primary rounded-xl shrink-0">
              <Sparkles className="w-5 h-5 text-primary fill-primary" />
            </div>
            <div>
              <h3 className="font-sans text-sm sm:text-base font-black text-slate-800 leading-none">Practice Section: Read, Type &amp; Pronounce</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Tijaabo qoraal ah si aad xirfadda u xaqiijiso</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs text-slate-600 font-semibold leading-relaxed">
              Dooro weedh hoos ku xusan si aad u dhagaysato, ka dib ku qor sanduqaan hoose si aad u xaqiijiso saxnaanta spellig-kaaga!
            </p>

            {/* Phrase Picker row */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {activeLesson.phrases.map((phrase, idx) => (
                <button
                  key={phrase.id}
                  onClick={() => {
                    setSelectedPracticeIndex(idx);
                    setTypedPracticeText('');
                    setPracticeFeedback(null);
                    speakPhrase(phrase.title, phrase.id);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-black border transition-all shrink-0 cursor-pointer ${
                    selectedPracticeIndex === idx
                      ? 'bg-primary border-primary text-white shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Weedha {idx + 1}
                </button>
              ))}
            </div>

            {/* Target phrase highlight Card */}
            <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl flex items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[8px] font-bold text-primary uppercase bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded">Target phrase:</span>
                <p className="font-sans font-black text-sm sm:text-base text-slate-800 pt-1">
                  {activeLesson.phrases[selectedPracticeIndex]?.title}
                </p>
                <p className="text-xs text-slate-500 font-semibold italic">
                  {activeLesson.phrases[selectedPracticeIndex]?.translation}
                </p>
              </div>

              <button
                onClick={() => speakPhrase(activeLesson.phrases[selectedPracticeIndex].title, `prac-${selectedPracticeIndex}`)}
                className="w-10 h-10 rounded-full bg-primary text-white hover:scale-105 active:scale-95 flex items-center justify-center shrink-0 shadow-sm duration-150 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Type-Input box */}
            <div className="space-y-2.5 pt-2">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-wider px-1">Ku qor halkan weedha Ingiriisiga ah ee saxda ah:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={typedPracticeText}
                  onChange={(e) => setTypedPracticeText(e.target.value)}
                  placeholder="Type the English sentence carefully..."
                  className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-xs font-bold font-sans text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 placeholder-slate-400"
                />
                <button
                  onClick={() => handleCheckPracticeSpelling(activeLesson.phrases[selectedPracticeIndex].title)}
                  className="px-4 bg-primary hover:bg-opacity-95 text-white rounded-xl text-xs font-black cursor-pointer shadow-xs active:scale-95 transition-all shrink-0"
                >
                  Verify Spelling
                </button>
              </div>

              {practiceFeedback && (
                <div className={`p-3 rounded-xl text-xs font-bold leading-relaxed flex items-center gap-2.5 border-l-4 animate-[fadeIn_0.3s_ease-out] ${
                  practiceFeedback.isCorrect 
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800' 
                    : 'bg-amber-50 border-amber-500 text-amber-800'
                }`}>
                  {practiceFeedback.isCorrect ? <Check className="w-5 h-5 shrink-0 text-emerald-600" /> : <AlertCircle className="w-5 h-5 shrink-0 text-amber-600" />}
                  <span>{practiceFeedback.msg}</span>
                </div>
              )}
            </div>

          </div>
        </section>

        {/* 5. QUIZ SECTION - Bespoke context-aware lesson mini quiz */}
        {miniQuiz && (
          <section className="bg-gradient-to-br from-amber-500/5 to-amber-500/10 border border-amber-200/50 rounded-2xl p-4.5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2.5 border-b border-amber-200/40 pb-3">
              <div className="p-2 bg-amber-100 text-amber-700 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm sm:text-base font-black text-amber-950 leading-none">Interactive Lesson Quiz Question</h3>
                <p className="text-[10px] text-amber-800/80 font-bold uppercase tracking-wider mt-1">Xaqiiji naxwaha iyo aqoonta hadda la gudbay</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="font-sans font-black text-xs sm:text-sm text-amber-950">
                  {miniQuiz.question}
                </h4>
                <p className="text-xs text-amber-900/75 italic font-semibold">
                  {miniQuiz.questionTranslation}
                </p>
              </div>

              {/* Options mapping block */}
              <div className="grid grid-cols-1 gap-2.5">
                {miniQuiz.options.map((opt, oIdx) => {
                  const isSelected = miniQuizSelectedOption === oIdx;
                  const showSuccessBorder = miniQuizSubmitted && oIdx === miniQuiz.correctIndex;
                  const showDangerBorder = miniQuizSubmitted && isSelected && oIdx !== miniQuiz.correctIndex;

                  return (
                    <button
                      key={oIdx}
                      disabled={miniQuizSubmitted}
                      onClick={() => setMiniQuizSelectedOption(oIdx)}
                      className={`text-left text-xs font-bold p-3.5 rounded-xl border transition-all cursor-pointer ${
                        showSuccessBorder
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-950 ring-2 ring-emerald-300'
                          : showDangerBorder
                          ? 'bg-rose-100 border-rose-400 text-rose-950'
                          : isSelected
                          ? 'bg-amber-100 border-amber-400 text-amber-950 ring-2 ring-amber-300'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{opt}</span>
                        {showSuccessBorder && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
                        {showDangerBorder && <span className="text-rose-700 text-[10px] uppercase font-black shrink-0">Incorrect</span>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quiz Submit segments */}
              {!miniQuizSubmitted ? (
                <button
                  onClick={() => setMiniQuizSubmitted(true)}
                  disabled={miniQuizSelectedOption === null}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-black text-xs py-3 rounded-xl active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  Submit Answer
                </button>
              ) : (
                <div className="bg-white/90 border border-amber-200 p-4 rounded-xl space-y-2 animate-[fadeIn_0.3s_ease-out]">
                  <div className="flex items-center gap-1.5 text-xs font-black text-amber-950">
                    <span>
                      {miniQuizSelectedOption === miniQuiz.correctIndex ? '🎉 MashaAllah! Gabi ahaan waa sax!' : 'Incorrect. Baro sharraxaadaan:'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                    {miniQuiz.explanation}
                  </p>
                  <p className="text-xs text-slate-600 font-semibold italic leading-relaxed pt-1 border-t border-slate-100">
                    {miniQuiz.explanationTranslation}
                  </p>
                  
                  <button
                    onClick={() => {
                      setMiniQuizSelectedOption(null);
                      setMiniQuizSubmitted(false);
                    }}
                    className="mt-2.5 text-[10px] text-[#2563EB] font-black uppercase tracking-wider flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Isku Day Mar kale (Try Again)
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Floating Bottom Outcome Panel Mode */}
        <div className="fixed bottom-16 md:bottom-3 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-outline-variant z-40 w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto rounded-none md:rounded-2xl shadow-lg space-y-2">
          <button
            onClick={() => {
              onFinishLesson(activeLesson.id);
              onStartQuiz(activeLesson.level);
            }}
            className="w-full bg-primary hover:bg-opacity-95 text-white font-black py-4 rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Practice with Level Quiz (+50 XP)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => {
              onFinishLesson(activeLesson.id);
              setActiveLessonId(null);
              if (onCloseLessonDetail) onCloseLessonDetail();
            }}
            className="w-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-colors font-bold py-2 rounded-xl text-xs text-center cursor-pointer"
          >
            Mark Lesson as Finished
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 animate-[fadeIn_0.5s_ease-out] w-full">
      
      {/* 1. LEVEL-SELECTION SYSTEM HEADER */}
      <section className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs space-y-4">
        <div className="space-y-1">
          <h2 className="font-sans text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Select Your English Level &amp; Syllabus</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold leading-relaxed">
            Pick a level from the list. The structured curriculum automatically filters lessons for that level.
          </p>
        </div>

        {/* Level Toggles Row */}
        <div className="grid grid-cols-3 gap-2.5">
          {(['Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => {
            const isActive = activeLevel === lvl;
            return (
              <button
                key={lvl}
                onClick={() => handleLevelChange(lvl)}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary border-primary text-white shadow-sm ring-4 ring-blue-100'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 text-xs ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {lvl === 'Beginner' ? '🔥' : lvl === 'Intermediate' ? '⭐' : '🏆'}
                </div>
                <span className="text-[10px] sm:text-xs font-black tracking-tight">{lvl}</span>
                {isActive && (
                  <span className="text-[8px] bg-white text-primary px-1.5 py-0.5 rounded-full font-black uppercase mt-1">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. PROGRESSIVE STRUCTURED SYLLABUS LISTING */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-sans text-xs font-black uppercase tracking-wider text-slate-600">
            {activeLevel} Syllabus Courses ({filteredLessons.length} Classes)
          </h3>
          <span className="text-[10px] font-black text-primary bg-blue-50 px-2.5 py-0.5 rounded-full uppercase">
            Lesson 1 → {filteredLessons.length} order
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLessons.map((lesson, idx) => {
            const isCompleted = profile.lessonsCompleted?.includes(lesson.id);
            const isLocked = getLockStatusForLesson(lesson, idx);

            return (
              <div
                key={lesson.id}
                className={`relative bg-white border p-5 rounded-3xl flex flex-col justify-between shadow-xs transition-all duration-300 ${
                  isLocked 
                    ? 'border-slate-100 bg-slate-50/50 opacity-60' 
                    : isCompleted 
                    ? 'border-emerald-300 bg-emerald-50/10' 
                    : 'border-slate-200 hover:border-[#2563EB]/40 hover:shadow-xs'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex justify-between items-start gap-1">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isLocked ? 'bg-slate-200 text-slate-400' : 'bg-primary/10 text-primary'
                    }`}>
                      {isLocked ? <Lock className="w-4 h-4 text-slate-400" /> : <BookOpen className="w-4 h-4" />}
                    </div>
                    
                    <div className="flex flex-col items-end gap-1">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
                        isLocked 
                          ? 'bg-slate-200 text-slate-500' 
                          : 'bg-blue-100 text-[#2563EB]'
                      }`}>
                        CLASS {idx + 1}
                      </span>
                      {isCompleted && (
                        <span className="text-[9px] font-black text-emerald-600 flex items-center gap-0.5">
                          ✓ Completed
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#1B1B1F] leading-snug">
                      {lesson.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-semibold mt-0.5 italic">
                      {lesson.translation}
                    </p>
                    <p className="text-[10px] text-slate-500 font-semibold mt-2.5 leading-relaxed line-clamp-2">
                      Topic includes: {lesson.phrases.map((p) => p.title).join(', ')}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500 text-[10px] font-bold">{lesson.durationInMins} mins duration</span>
                  
                  {isLocked ? (
                    <button
                      disabled
                      className="px-4 py-2 bg-slate-200 text-slate-400 rounded-xl text-xs font-black flex items-center gap-1 cursor-not-allowed"
                    >
                      <Lock className="w-3 h-3 text-slate-400" /> Locked
                    </button>
                  ) : (
                    <button
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold active:scale-95 duration-100 transition-all cursor-pointer ${
                        isCompleted
                          ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                          : 'bg-primary text-white hover:bg-opacity-95 shadow-sm'
                      }`}
                    >
                      {isCompleted ? 'Review Class' : 'Start Course'}
                    </button>
                  )}
                </div>

                {isLocked && (
                  <div className="bg-slate-100/50 p-2 text-[10px] font-bold text-slate-500 rounded-lg text-center mt-3">
                     Dhamaystir "Weedha {idx}" si aad u furto heerkan.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
