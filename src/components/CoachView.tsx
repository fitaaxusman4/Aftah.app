import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Compass, Flame, Trophy, Award, BookOpen, AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import { ChatMessage, UserProfile } from '../types';

interface CoachViewProps {
  profile: UserProfile;
  onNavigateBack: () => void;
  onAddStarPoints: (points: number) => void;
  onAddXp: (xp: number) => void;
}

export default function CoachView({ profile, onNavigateBack, onAddStarPoints, onAddXp }: CoachViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "coach-greet-sys",
      sender: "System",
      text: `Aftah AI Coach room initialized with your learning history (${profile.level} Stage, ${profile.xp} XP, ${profile.streak}-day streak).`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    {
      id: "coach-greet-ai",
      sender: "AI",
      text: `Asc, ${profile.name}! I am your personal English study coach. 

I've analyzed your current progress:
• Your Stage: **${profile.level}**
• Completed Lessons: **${profile.lessonsCompleted?.length || 0}**
• Core XP: **${profile.xp}**
• Streak: **${profile.streak} Days**

How can I help you optimize your routine or plan your next learning exercise today? Ask me any questions about English habits, or tap one of the quick advice buttons below!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const parseCustomMarkdown = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-extrabold text-[#2563EB]">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const handleSendPrompt = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'User',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);
    setErrorMessage('');

    try {
      const historyContext = messages.map(m => ({
        sender: m.sender,
        text: m.text
      }));

      // Enrich request with deep context about the user's progress
      const userProgressContext = `
The user name is "${profile.name}".
Their email is "${profile.email}".
Their actual English level stage in Aftah is Currently "${profile.level}".
They have completed ${profile.lessonsCompleted?.length || 0} lessons: [${(profile.lessonsCompleted || []).join(', ')}].
They completed ${profile.quizzesCompleted?.length || 0} quizzes.
Their current experience point (XP) is ${profile.xp}.
Their current daily study streak is ${profile.streak} consecutive days.
You are their AI Language Coach. Talk to them intelligently, keeping this history in mind. Highlight keys in bold, and translate suggestions clearly to Somali as well so they understand. Help keep them motivated.
`;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `${userProgressContext}\n\nUser Question/Request:\n${textToSend}`,
          history: historyContext,
          type: 'Coach',
          level: profile.level,
        }),
      });

      if (!res.ok) {
        throw new Error('Our coaching interface is updating. Try again in a moment!');
      }

      const data = await res.json();
      
      const coachMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'AI',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, coachMsg]);
      onAddXp(15); // Reward xp for consulting coaching
      onAddStarPoints(1);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Error communicating with coach server.');
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const msg = inputValue;
    setInputValue('');
    handleSendPrompt(msg);
  };

  const suggestOptions = [
    {
      title: "Get personalized exercises",
      somali: "Hel layliyo gaar kuu ah",
      snippet: "Based on my current active level and study stats, give me 3 highly personalized, ultra-practical lesson exercises or focus areas to work on next."
    },
    {
      title: "How to stay motivated?",
      somali: "Sideen dhiirigelin u helaa?",
      snippet: "I want to remain consistent. Provide me with 5 simple habits or tips to protect my daily streak and stay excited about studying English."
    },
    {
      title: "Help me level up",
      somali: "Saan ku gudbi karaa?",
      snippet: "What are the core requirements and skills I must master to transition from my current level stage to the next higher proficiency?"
    }
  ];

  return (
    <div className="flex flex-col h-[78vh] w-full max-w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm animate-[fadeIn_0.4s_ease-out]">
      
      {/* Top bar header */}
      <div className="bg-[#2563EB] text-white p-4.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateBack}
            className="p-1 hover:bg-white/10 rounded-lg text-white"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h3 className="text-sm font-extrabold tracking-tight flex items-center gap-1.5 leading-none">
              Aftah AI Coach
              <span className="w-2 h-2 rounded-full bg-white block animate-pulse"></span>
            </h3>
            <p className="text-[10px] text-white/85 font-semibold uppercase mt-1 tracking-wider">Language study advisor</p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([
              {
                id: "coach-greet-sys",
                sender: "System",
                text: "Coach chat memory reset.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
              {
                id: "coach-greet-ai",
                sender: "AI",
                text: `Ready to construct your next schedule. Ask me a question about study habits!`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              }
            ]);
          }}
          className="p-1.5 hover:bg-white/10 rounded-lg text-white"
          title="Reset Coaching Chat"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Canvas */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-white">
        
        {messages.map((msg) => {
          if (msg.sender === 'System') {
            return (
              <div key={msg.id} className="text-center p-2.5 bg-slate-50 text-[#475569] border border-slate-100 rounded-xl text-[11px] font-medium leading-relaxed max-w-[95%] mx-auto">
                {msg.text}
              </div>
            );
          }

          const isUser = msg.sender === 'User';

          return (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[88%] ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}
            >
              <div className={`p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                isUser
                  ? 'bg-[#2563EB] text-white rounded-br-none'
                  : 'bg-white border border-slate-200 text-[#1e293b] rounded-bl-none font-sans'
              }`}>
                {isUser ? msg.text : parseCustomMarkdown(msg.text)}
              </div>
              <span className="text-[9px] text-[#475569] font-bold mt-1 uppercase tracking-wide px-1.5">
                {isUser ? 'You' : 'AI Coach'} • {msg.timestamp}
              </span>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex flex-col items-start max-w-[85%] animate-pulse">
            <div className="bg-white border border-slate-200 p-3.5 rounded-xl rounded-bl-none text-xs text-[#475569] font-bold flex items-center gap-2">
              <span className="inline-block animate-bounce">•</span>
              <span className="inline-block animate-bounce [animation-delay:0.2s]">•</span>
              <span className="inline-block animate-bounce [animation-delay:0.4s]">•</span>
              <span>Analyzing progress stats...</span>
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="p-3.5 bg-red-50 text-red-600 border border-red-100 text-xs font-bold rounded-xl flex items-center gap-2 max-w-[95%] mx-auto">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>{errorMessage}</p>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Suggested Fast Action Buttons */}
      <div className="px-4 py-2 border-t border-slate-100 shrink-0 bg-white">
        <p className="text-[10px] text-[#475569] uppercase tracking-wider font-extrabold mb-1.5">Tap quick advice prompt:</p>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x">
          {suggestOptions.map((opt, i) => (
            <button
              key={i}
              type="button"
              disabled={isTyping}
              onClick={() => handleSendPrompt(opt.snippet)}
              className="snap-center shrink-0 border border-slate-200 hover:border-[#2563EB]/40 hover:bg-[#2563EB]/5 bg-white py-2 px-3.5 rounded-xl text-left transition-all active:scale-95 duration-100 cursor-pointer disabled:opacity-50"
            >
              <p className="text-xs font-bold text-[#2563EB] leading-none">{opt.title}</p>
              <span className="text-[10px] text-[#475569] font-semibold mt-0.5 block">{opt.somali}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Form */}
      <form onSubmit={handleSendForm} className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Weydii coach-ka su'aal hab-raac ah... (e.g. routine)"
          className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all text-sm font-sans placeholder-[#475569]"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isTyping}
          className={`p-3 rounded-xl flex items-center justify-center shrink-0 transition-all cursor-pointer ${
            inputValue.trim() && !isTyping
              ? 'bg-[#2563EB] text-white hover:bg-opacity-95 shadow-sm active:scale-95'
              : 'bg-slate-100 text-[#cbd5e1] cursor-not-allowed'
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

    </div>
  );
}
