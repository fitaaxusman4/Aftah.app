import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy initialize Gemini
  let ai: any = null;
  function getGeminiClient() {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is not defined");
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return ai;
  }

  // API checks if Gemini is configured
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      geminiConfigured: !!process.env.GEMINI_API_KEY
    });
  });

  // Simulated learning helper to handle vocabulary, grammar, IELTS, pronunciation, etc.
  function getSimulatedText(message: string): string {
    const queryLower = message.toLowerCase();
    let simulatedText = "";

    if (queryLower.includes("ielts")) {
      simulatedText = `**IELTS Preparation Hub (Practice Mode)**

• **Direct Answer:** To score high on IELTS, focus on **Coherence (isku xirnaan)** and **Lexical Resource (ereyo qani ah)**.
• **Explanation:** The IELTS test has four modules: Reading, Writing, Listening, and Speaking. In writing Task 2, you must write a formal essay of at least 250 words.
• **Examples of academic words:**
   1. **Substantial** (Muhiim ah) - *"There is a substantial improvement in your writing."*
   2. **Aesthetic** (Farshaxan/Qurux) - *"The building matches modern aesthetic standards."*
• **Interactive IELTS Drill:** Write a 3-sentence opinion about: *"Should learning English be compulsory?"* and I will grade it from Band 1 to 9!`;
    } else if (queryLower.includes("grammar") || queryLower.includes("naxwaha") || queryLower.includes("sentence")) {
      simulatedText = `**English Grammar Mastery (Sharaxaadda Naxwaha)**

• **Direct Answer:** English sentences strictly follow the **S-V-O** pattern: **Subject (Muxubada) + Verb (Ficilka) + Object (Laga-shaqeeyaha)**.
• **Explanation:** Somali speakers often mix the verb order. In English, the action verb must always follow the subject directly.
• **Examples:**
   1. **Incorrect:** *"The student a book read."* (Qalad)
   2. **Correct:** *"The student read a book."* (Sax - Ardaygii wuxuu akhriyay buug)
• **Quick Correction:** Always use **'is'** for singular (he/she/it) and **'are'** for plural (we/they/you).`;
    } else if (queryLower.includes("business") || queryLower.includes("office") || queryLower.includes("work")) {
      simulatedText = `**Business English & Professional Workplace Communication**

• **Direct Answer:** Use polite, modal verbs like **'Would', 'Could', and 'May'** in business emails.
• **Explanation:** Professional English requires soft but direct indicators instead of informal words.
• **Examples:**
   1. **Informal:** *"Give me that report now."*
   2. **Business Elegant:** *"Could you please send me the financial report at your earliest convenience?"*
• **Vocabulary Note:** **At your convenience** means: *markay kuu sahlanaato*.`;
    } else if (queryLower.includes("pronounce") || queryLower.includes("speak") || queryLower.includes("speaking") || queryLower.includes("sound")) {
      simulatedText = `**Speaking, Pronunciation & Accent Training**

• **Direct Answer:** To pronounce complex English words, break them down into syllables (dhawaaqyo yaryar).
• **Explanation:** Focus on the "schwa" sound /ə/ which is the most common unstressed vowel sound in English.
• **Examples & Syllable Drills:**
   1. **Refrigerator:** /ri-FRI-juh-ray-ter/ (Talaagad) -> Stress is on the second syllable "FRI"!
   2. **Development:** /di-VEL-up-ment/ (Horumar) -> Stress is on "VEL".
• **Speaking Tip:** Try to read out loud daily for 5 minutes.`;
    } else if (queryLower.includes("write") || queryLower.includes("writing") || queryLower.includes("essay")) {
      simulatedText = `**English Writing & Composition Guidelines**

• **Direct Answer:** A good paragraph must contain a **Topic Sentence (Dulucda)**, **Supporting Sentences (Caddaymo)**, and a **Concluding Sentence (Gunaanad)**.
• **Explanation:** Avoid using conversational slangs like *"gonna"* or *"wanna"* in academic essays.
• **Examples of transition words:**
   1. **Furthermore** (Waxaa intaa dheer) - *" Furthermore, studying grammar improves speaking accuracy."*
   2. **Consequently** (Sidaas darteed) - *"He practiced daily; consequently, he passed the IELTS exam."*`;
    } else if (queryLower.includes("vocab") || queryLower.includes("word") || queryLower.includes("erey") || queryLower.includes("meaning") || queryLower.includes("tarjum")) {
      simulatedText = `**Vocabulary Expansion (Ereyo Muhiim Ah)**

• **Direct Answer:** To remember new words, use the **Spaced Repetition Method** and save them inside your Aftah Notebook!
• **Explanation:** Knowing a word means knowing its meaning, part of speech (noun/verb/adjective), and collocation (ereyada la socda).
• **Word Breakdown:**
   1. **Acquire** (Ficil) = Hantiye/kasbade -> *"She wants to acquire fluent English."*
   2. **Persistent** (Adjective) = Dulqaad/joogto -> *"Your persistent study will guarantee success."*`;
    } else if (queryLower.includes("tense") || queryLower.includes("past") || queryLower.includes("future") || queryLower.includes("present")) {
      simulatedText = `**Verb Tenses Masterclass (Xilliyada Ficilka)**

• **Direct Answer:** There are 12 main tenses in English. The most common are Present Simple, Past Simple, and Future Simple.
• **Explanation:** The **Present Perfect Tense** (Subject + have/has + Past Participle) is used for actions connected to the present.
• **Examples:**
   1. **Past Simple:** *"I studied English yesterday."* (Waan bartay shalay - Finished action)
   2. **Present Perfect:** *"I have studied English for three years."* (Waan baranayay muddo 3 sano ah - Continuing state)
• **Verb Tip:** Irregular verbs like *go/went/gone* must be memorized individually.`;
    } else if (queryLower.includes("idiom") || queryLower.includes("expression")) {
      simulatedText = `**English Idioms & Native Expressions (Maahmaahyo)**

• **Direct Answer:** Idioms are phrases where the meaning is not literal. Do not translate them word-for-word into Somali!
• **Explanation:** Native speakers use idioms constantly during casual everyday English conversations.
• **Examples:**
   1. **"A piece of cake"** = Aad u fudud (Not a real cake!) -> *"The chemistry exam was a piece of cake."*
   2. **"Under the weather"** = Wax yar xanuunsanaya -> *"I am feeling a bit under the weather today."*`;
    } else if (queryLower.includes("listen") || queryLower.includes("listening")) {
      simulatedText = `**Listening Comprehension & Ear Training**

• **Direct Answer:** The secret to fluent listening is practicing with **Connected Speech (ereyada isku xidhan)**.
• **Explanation:** In natural English, words are linked. For example, *"want to"* sounds like *"wanna"*, and *"What do you"* sounds like *"Whatcha"*.
• **Examples of connected speech:**
   1. *"Check it out"* sounds like -> **Che-ki-tout**
   2. *"Meet you at ten"* sounds like -> **Mee-choo-at-ten**
• **Study Drill:** Watch 1-minute BBC clips without subtitles first, then with subtitles!`;
    } else {
      simulatedText = `**Everyday Conversational English (English-ka Nolol Maalmeedka)**

• **Direct Answer:** Keep greeting conversations simple and friendly.
• **Explanation:** Common casual English uses conversational replies that are warmer than textbook formal phrases.
• **Everyday Conversation Dialog:**
   - **Informal Greeting:** *"What's up, my friend? How is it going?"*
   - **Delightful Somali Translation:** *"Waran saaxiib? Sidee wax u socdaan?"*
   - **Proper Answer:** *"Not much, just learning tenses! Everything is great."*
• **Correction Tip:** Use **'How do you do?'** only in very formal business scenarios; use **'How are you?'** or **'How\'s it going?'** daily.`;
    }

    return simulatedText;
  }

  // API route for AI Teacher / Coach chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, type, level } = req.body;
      const userLevelStr = level || 'Beginner';
      
      if (!process.env.GEMINI_API_KEY) {
        const simulatedText = getSimulatedText(message);
        return res.json({
          text: `[Taliyaha Macallin AI fallback - simulated engine active]:

${simulatedText}

*(Fadlan ku dar oo hubi GEMINI_API_KEY si aad u dhaqaajiso Live AI Chat dhabta ah dusha settings panel!)*`,
          isSimulated: true
        });
      }

      const client = getGeminiClient();
      
      const contents: any[] = [];
      const systemPrompt = type === 'Coach' 
        ? `You are the highly intelligent, friendly, and expert Aftah AI Language Study Coach for Somali students currently at the "${userLevelStr}" English competency level.

CRITICAL BEHAVIORAL REQUIREMENTS FOR COACH:
1. Provide extremely accurate, practical study habits, routine advice, and language schedule recommendations.
2. Acknowledge and integrate their level stage ("${userLevelStr}") directly inside your coaching replies.
3. Help students stay motivated, consistent, and proud of building their learning streak. Use warm Somali phrases to encourage them.
4. Support bilingual responses with clear explanations in English paired with easy-to-understand Somali translations.
5. Provide detailed breakdowns when requested, and give concrete templates or step-by-step drills.
6. Highlight key routine guidelines and vocabulary items in bold text (**example**).`
        : `You are Macallin AI (Teacher AI), a friendly, polite, and encouraging English-Somali language tutor for Somali students studying English at the "${userLevelStr}" competency level.
        
CRITICAL BEHAVIORAL REQUIREMENTS:
1. Always respond to English-related questions. Support English and Somali explanations.
2. Explain grammar rules clearly. Explain vocabulary definitions and breakdowns.
3. If you detect any grammatical, spelling, or structural mistakes in the user's message, politely correct them before other explanations.
4. Customize your sentence complexity and grammar depth to match the user's level ("${userLevelStr}").
5. ALWAYS provide concrete, practical examples with every single explanation!
6. Highlight key terms and vocabulary blocks in bold text (**example**).
7. Maintain a supportive, respectful tone. Start with a warm Somali greeting like "Asc! Soo dhowow."`;

      if (history && Array.isArray(history)) {
        for (const turn of history.slice(-10)) { // limit history size
          if (turn.sender === 'System') continue;
          contents.push({
            role: turn.sender === 'User' ? 'user' : 'model',
            parts: [{ text: turn.text }]
          });
        }
      }
      
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini server error error:", error);
      // Retrieve smart simulated answer based on user query
      const userMessage = req.body?.message || "";
      const simulatedText = getSimulatedText(userMessage);
      res.json({
        text: `[Macallin AI (Service Fallback Mode)]: Asc! Sababo la xiriira culayska network-ga, waxaan halkan kuugu diyaariyay sharaxaad kooban oo ku saabsan mawduuca aad weydiisay:

${simulatedText}

*(Fadlan isku day dhowaan mar kale si aad ula sheekaysato Live AI-ga dhabta ah.)*`
      });
    }
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
