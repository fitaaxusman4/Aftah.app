import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  Sparkles,
  AlertCircle,
  RefreshCw,
  Bookmark,
  Search,
  Plus,
  Trash2,
  CheckCircle,
  BookMarked
} from 'lucide-react';
import { ChatMessage, UserProfile, NotebookNote } from '../types';

interface TeacherViewProps {
  profile: UserProfile;
  onUpdateProfile: (profile: Partial<UserProfile>) => void;
  onAddStarPoints: (points: number) => void;
  onAddXp: (xp: number) => void;
  onAskTeacher: () => void;
}

export default function TeacherView({
  profile,
  onUpdateProfile,
  onAddStarPoints,
  onAddXp,
  onAskTeacher
}: TeacherViewProps) {
  // Tabs: 'chat' | 'notebook'
  const [activeTab, setActiveTab] = useState<'chat' | 'notebook'>('chat');
  
  // Chat States
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    // Load local storage chat backup if available, else standard starting notes
    const savedChat = localStorage.getItem('aftah_teacher_messages');
    if (savedChat) {
      try {
        return JSON.parse(savedChat);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: "greet-sys",
        sender: "System",
        text: `Macallin AI is ready to tutorial you. Your profile is flagged as ${profile.level} Stage. Let's practice English and Somali!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      {
        id: "greet-teacher",
        sender: "AI",
        text: `Asc, **${profile.name}**! Soo dhowow. I am your expert Macallin AI Teacher. 

How can I help you today? I can explain:
• **Grammar & Sentence structures** (Subject, Object, Pronouns)
• **Tenses & Everyday conversation**
• **Business English & Idioms**
• **IELTS writing / speaking preparation**

Weydii su'aal kasta, waxaana kuugu sharxi doonaa qaab fudud oo Somali iyo English isugu jira, tusaalaalna leh. Waxaad kaloo ku kaydsan kartaa casharrada muhiimka ah Buuggaaga qoraalka (Notebook)!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [micActive, setMicActive] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Notebook States
  const [notebookFilter, setNotebookFilter] = useState<'all' | 'vocabulary' | 'grammar' | 'correction' | 'general'>('all');
  const [notebookSearch, setNotebookSearch] = useState('');
  const [showAddNoteForm, setShowAddNoteForm] = useState(false);
  
  // Custom Manual Note Form States
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteSomali, setNewNoteSomali] = useState('');
  const [newNoteCategory, setNewNoteCategory] = useState<'vocabulary' | 'grammar' | 'correction' | 'general'>('vocabulary');

  // Trigger cache persist for messages
  useEffect(() => {
    try {
      localStorage.setItem('aftah_teacher_messages', JSON.stringify(messages));
    } catch (e) {
      console.error(e);
    }
  }, [messages]);

  // Auto-scroll on chat updates
  useEffect(() => {
    if (activeTab === 'chat') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, activeTab]);

  const parseCustomMarkdown = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-extrabold text-[#2563EB]">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userText = inputValue;
    setInputValue('');
    setErrorMessage('');
    
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'User',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // Build continuous memory contexts
      const historyContext = messages.slice(-8).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      // Enrich request to build real persistent learning memory on Server
      const richMemoryContext = `
[STRICT COGNITIVE USER CONTEXT]:
- Name: "${profile.name}"
- Email: "${profile.email}"
- English Level: "${profile.level}"
- Experience: "${profile.xp} XP"
- Study Streak: "${profile.streak} Days"
- Completed Lessons Count: ${profile.lessonsCompleted?.length || 0}
- Saved Items in Notebook Count: ${(profile.notebook || []).length}

Be their helpful, conversational Macallin English Teacher. Remember their context and refer to it warmly when appropriate.
`;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `${richMemoryContext}\n\n[USER QUERY]:\n${userText}`,
          history: historyContext,
          type: 'Teacher',
          level: profile.level,
        }),
      });

      if (!res.ok) {
        throw new Error('Teacher is checking system materials. Try again!');
      }

      const data = await res.json();
      
      const teacherMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'AI',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isGrammarExplanation: true,
      };

      setMessages(prev => [...prev, teacherMsg]);
      
      // Incentivize study behavior
      onAddXp(20);
      onAddStarPoints(2);
      onAskTeacher();

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Error communicating with teacher server.');
    } finally {
      setIsTyping(false);
    }
  };

  const handleAudioSimulate = () => {
    setMicActive(true);
    setInputValue("How do you pronounce 'refrigerator' correctly?");
    setTimeout(() => {
      setMicActive(false);
    }, 1500);
  };

  // Saved Notebook Handlers
  const handleSaveToNotebook = (text: string) => {
    let title = "Saved Note";
    const boldMatch = text.match(/\*\*(.*?)\*\*/);
    if (boldMatch && boldMatch[1]) {
      title = boldMatch[1];
    } else {
      title = text.slice(0, 35).trim() + "...";
    }

    let detectedCategory: 'vocabulary' | 'grammar' | 'correction' | 'general' = 'general';
    const cleanText = text.toLowerCase();
    if (cleanText.includes('grammar') || cleanText.includes('naxwaho') || cleanText.includes('tense') || cleanText.includes('pronoun')) {
      detectedCategory = 'grammar';
    } else if (cleanText.includes('vocabulary') || cleanText.includes('word') || cleanText.includes('translation') || cleanText.includes('somali')) {
      detectedCategory = 'vocabulary';
    } else if (cleanText.includes('correction') || cleanText.includes('spell') || cleanText.includes('instead of') || cleanText.includes('qalad')) {
      detectedCategory = 'correction';
    }

    const newNote: NotebookNote = {
      id: `note-${Date.now()}`,
      category: detectedCategory,
      title: title,
      content: text,
      createdAt: new Date().toLocaleDateString(),
    };

    const existing = profile.notebook || [];
    if (existing.some(n => n.content === text)) {
      setSuccessMsg("Mawduucan mar hore ayaad Buugga ku daratay!");
      setTimeout(() => setSuccessMsg(""), 3000);
      return;
    }

    onUpdateProfile({
      notebook: [newNote, ...existing]
    });
    setSuccessMsg("Waa lagu daray Buugga! (Saved to Notebook)");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleCreateManualNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) {
      alert("Fadlan buuxi magaca iyo qoraalka aad rabto.");
      return;
    }

    const manualNote: NotebookNote = {
      id: `note-${Date.now()}`,
      category: newNoteCategory,
      title: newNoteTitle,
      content: newNoteContent,
      somali: newNoteSomali,
      createdAt: new Date().toLocaleDateString(),
    };

    const existing = profile.notebook || [];
    onUpdateProfile({
      notebook: [manualNote, ...existing]
    });

    setNewNoteTitle('');
    setNewNoteContent('');
    setNewNoteSomali('');
    setShowAddNoteForm(false);
    setSuccessMsg("Qoraal gacmeedka waa la kaydiyay!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleDeleteNote = (noteId: string) => {
    const existing = profile.notebook || [];
    const filtered = existing.filter(n => n.id !== noteId);
    onUpdateProfile({
      notebook: filtered
    });
  };

  // Filter notes
  const notesList = profile.notebook || [];
  const filteredNotes = notesList.filter(note => {
    const matchesFilter = notebookFilter === 'all' || note.category === notebookFilter;
    const matchesSearch = notebookSearch.trim() === '' || 
      note.title.toLowerCase().includes(notebookSearch.toLowerCase()) ||
      note.content.toLowerCase().includes(notebookSearch.toLowerCase()) ||
      (note.somali || '').toLowerCase().includes(notebookSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col h-[77vh] max-w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto w-full border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm animate-[fadeIn_0.5s_ease-out]">
      
      {/* Sub Header Segment System */}
      <div className="bg-[#2563EB] text-white p-4 shrink-0 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white/15 rounded-full flex items-center justify-center border border-white/10 select-none">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5 leading-none">
                Macallin AI
                <span className="w-2 h-2 rounded-full bg-emerald-400 block animate-pulse"></span>
              </h3>
              <p className="text-[10px] text-white/80 font-bold uppercase tracking-wider mt-1">Live English Tutor</p>
            </div>
          </div>

          <button
            onClick={() => {
              if (window.confirm("Ma hubtaa inaad tirto sheekadi hore?")) {
                localStorage.removeItem('aftah_teacher_messages');
                setMessages([
                  {
                    id: "greet-sys",
                    sender: "System",
                    text: "Chat memory wiped. Type any English topic context to restart lessons.",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  },
                  {
                    id: "greet-teacher",
                    sender: "AI",
                    text: "Hello! We can begin our next study module. Write something to ask me questions.",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  }
                ]);
              }
            }}
            title="Reset Chat Room"
            className="p-1.5 hover:bg-white/10 rounded-lg text-white/90 active:scale-95 duration-100 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Professional Navigation Tab Selections */}
        <div className="flex bg-white/10 rounded-xl p-1 gap-1">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-white text-[#2563EB] shadow-xs'
                : 'text-white hover:bg-white/5'
            }`}
          >
            💬 Macallin Chat (Live)
          </button>
          
          <button
            onClick={() => setActiveTab('notebook')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'notebook'
                ? 'bg-white text-[#2563EB] shadow-xs'
                : 'text-white hover:bg-white/5'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            Buugga Qoraalka ({notesList.length})
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 text-emerald-700 border-b border-emerald-100 text-xs font-semibold py-2 px-4 flex items-center justify-center gap-1.5 animate-[fadeIn_0.3s_ease-out] shrink-0">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* RENDER ACTIVE TAB: CHAT SCREEN */}
      {activeTab === 'chat' && (
        <>
          {/* Scrollable Messages container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#F8FAFC]">
            {messages.map((msg) => {
              if (msg.sender === 'System') {
                return (
                  <div key={msg.id} className="text-center p-2.5 bg-slate-100 text-slate-600 border border-slate-200/50 rounded-xl text-[11px] font-semibold leading-relaxed max-w-[90%] mx-auto block">
                    {msg.text}
                  </div>
                );
              }

              const isUser = msg.sender === 'User';

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'} animate-[fadeIn_0.3s_ease-out]`}
                >
                  <div className={`p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-[#2563EB] text-white rounded-br-none font-medium'
                      : 'bg-white border border-slate-200 text-[#111827] rounded-bl-none font-normal shadow-xs'
                  }`}>
                    {isUser ? msg.text : parseCustomMarkdown(msg.text)}
                    
                    {/* Add to Notebook option under AI answers */}
                    {!isUser && (
                      <div className="mt-3.5 pt-2 border-t border-slate-100 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => handleSaveToNotebook(msg.text)}
                          className="flex items-center gap-1 text-[10px] text-[#2563EB] bg-[#DBEAFE] px-2.5 py-1 rounded-lg font-black hover:bg-[#2563EB]/15 transition-all text-right active:scale-95 cursor-pointer"
                        >
                          <Bookmark className="w-3 h-3 fill-current" />
                          Ku dar Buugga (Save note)
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <span className="text-[9px] text-[#475569] font-bold mt-1 uppercase tracking-wider px-1">
                    {isUser ? 'You' : 'Macallin AI'} • {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex flex-col items-start max-w-[80%] animate-pulse">
                <div className="bg-white border border-slate-200 p-3.5 rounded-xl rounded-bl-none text-xs text-slate-500 font-bold flex items-center gap-2">
                  <span className="inline-block animate-bounce">•</span>
                  <span className="inline-block animate-bounce [animation-delay:0.2s]">•</span>
                  <span className="inline-block animate-bounce [animation-delay:0.4s]">•</span>
                  <span>AI Teacher preparing a clear lesson response...</span>
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="p-3.5 bg-red-50 text-red-600 border border-red-100 text-xs font-bold rounded-xl flex items-center gap-2 max-w-[90%] mx-auto">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{errorMessage}</p>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Typing Controls bottom form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleAudioSimulate}
              className={`p-3 rounded-xl flex items-center justify-center shrink-0 border transition-all cursor-pointer ${
                micActive
                  ? 'bg-red-500 text-white border-transparent'
                  : 'bg-[#F8FAFC] border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              title="Speak English Question"
            >
              <Mic className="w-5 h-5" />
            </button>

            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Weydii naxwaha, tusaale, IELTS, ereyo... (Ask me anything)"
              className="flex-1 px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all text-sm font-sans placeholder-slate-500"
            />

            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                inputValue.trim() && !isTyping
                  ? 'bg-[#2563EB] text-white hover:bg-opacity-95 shadow-sm active:scale-95'
                  : 'bg-slate-150 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </>
      )}

      {/* RENDER ACTIVE TAB: NOTEBOOK STORAGE REVIEW */}
      {activeTab === 'notebook' && (
        <div className="flex-1 bg-[#F8FAFC] p-4 overflow-y-auto space-y-4">
          
          {/* Quick manual Add note box toggle */}
          <div className="flex items-center justify-between gap-2.5">
            <h4 className="text-[11px] font-black uppercase text-slate-500 tracking-wider">Aftah Saved Notebook Memory</h4>
            <button
              onClick={() => setShowAddNoteForm(!showAddNoteForm)}
              className="flex items-center gap-1 py-1.5 px-3 bg-[#2563EB] hover:bg-opacity-95 text-white rounded-lg text-xs font-black transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Qor Qoraal Cusub (Write Note)
            </button>
          </div>

          {/* Form to manually write note (if open) */}
          {showAddNoteForm && (
            <form onSubmit={handleCreateManualNote} className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs space-y-3 animate-[fadeIn_0.3s_ease-out]">
              <div className="flex justify-between items-center pb-1">
                <h5 className="text-xs font-black text-slate-700">Abuur Qoraalkaaga Gacanta</h5>
                <button
                  type="button"
                  onClick={() => setShowAddNoteForm(false)}
                  className="text-xs text-slate-400 font-bold hover:text-slate-600"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] font-extrabold text-[#475569] uppercase tracking-wider block">Note title</label>
                  <input
                    placeholder="e.g. Simple Passive Voice"
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-extrabold text-[#475569] uppercase tracking-wider block">Category</label>
                  <select
                    value={newNoteCategory}
                    onChange={(e) => setNewNoteCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-bold outline-none"
                  >
                    <option value="vocabulary">Vocabulary (Ereyo)</option>
                    <option value="grammar">Grammar (Naxwaha)</option>
                    <option value="correction">Correction (Saxid)</option>
                    <option value="general">General (Kale)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-extrabold text-[#475569] uppercase tracking-wider block">Qodobka / Definition (English)</label>
                <textarea
                  placeholder="Insert English definitions, examples or corrections..."
                  rows={2}
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-medium outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-extrabold text-[#475569] uppercase tracking-wider block">Tarjumaada Soomaaliga (Optional)</label>
                <input
                  placeholder="e.g. Waxay ka dhigantahay..."
                  value={newNoteSomali}
                  onChange={(e) => setNewNoteSomali(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-medium outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-[#2563EB] text-white font-extrabold text-xs rounded-lg uppercase shadow-xs transition-transform active:scale-95"
              >
                Save to custom Notebook
              </button>
            </form>
          )}

          {/* Filters and search block */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={notebookSearch}
                onChange={(e) => setNotebookSearch(e.target.value)}
                placeholder="Raadi qoraal ama erey aad dhigatay..."
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>

            {/* Quick tag list filter */}
            <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
              {(['all', 'vocabulary', 'grammar', 'correction', 'general'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setNotebookFilter(cat)}
                  className={`px-3 py-1 border rounded-lg text-[10px] font-bold uppercase shrink-0 transition-colors uppercase tracking-wider cursor-pointer ${
                    notebookFilter === cat
                      ? 'bg-[#2563EB] text-white border-transparent'
                      : 'bg-white text-slate-600 border-slate-250 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'all' ? 'All (Dhamaan)' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* List display */}
          {filteredNotes.length === 0 ? (
            <div className="text-center py-10 bg-white border border-slate-250 rounded-xl space-y-2">
              <p className="text-sm font-bold text-slate-400">Buuggaagu hadda waa eber.</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed px-4">
                Markaad Macallinka la hadlayso, riix badhanka **"Ku dar Buugga"** si aad u xafidato ereyada iyo naxwaha dambe qaaska ah!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotes.map((note) => (
                <div key={note.id} className="bg-white border border-slate-200 rounded-xl p-4.5 shadow-xs relative space-y-2 animate-[fadeIn_0.3s_ease-out]">
                  {/* Note Category tag */}
                  <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span className="text-[8px] font-black uppercase text-[#2563EB] bg-[#DBEAFE] px-2 py-0.5 rounded-md">
                      {note.category}
                    </span>
                    <span className="text-[9px] text-[#475569] font-bold">
                      {note.createdAt}
                    </span>
                  </div>

                  <h4 className="font-sans text-xs font-black text-[#111827] leading-tight">
                    {parseCustomMarkdown(note.title)}
                  </h4>

                  <p className="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed font-sans">
                    {parseCustomMarkdown(note.content)}
                  </p>

                  {note.somali && (
                    <div className="bg-[#F8FAFC] border-l-2 border-[#2563EB] p-2 text-xs text-slate-500 font-medium italic">
                      Somali: {note.somali}
                    </div>
                  )}

                  {/* Note actions deletion */}
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        if(confirm("Ma tiraysaa qoraalkan?")) {
                          handleDeleteNote(note.id);
                        }
                      }}
                      className="flex items-center gap-1.5 text-[10px] uppercase font-black text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100/50 px-2.5 py-1 rounded-md transition-all active:scale-95 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Tir (Delete)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  );
}

