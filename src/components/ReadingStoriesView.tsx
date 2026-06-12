import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  Award,
  ArrowLeft,
  CheckCircle2,
  BookMarked,
  Plus,
  Sparkles,
  ChevronRight,
  User,
  ExternalLink
} from 'lucide-react';
import { UserProfile } from '../types';

interface Story {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  readingTime: string;
  summary: string;
  contentParagraphs: string[];
}

const DEFAULT_STORIES: Story[] = [
  {
    id: 'story-1',
    title: 'My First Day at School',
    difficulty: 'Beginner',
    readingTime: '3 mins',
    summary: 'A heartwarming story about a young student conquering their fears on the first day of English class.',
    contentParagraphs: [
      "The sun was bright and warm. Today was my first day at school, and my stomach was filled with tiny butterflies. I clutched my heavy blue backpack tightly as my mother held my hand.",
      "When we arrived at the red school gate, there were many children laughing, running, and playing. Some students were shouting to their friends. Others, like me, stood quietly next to their parents.",
      "The teacher, Miss Jenkins, walked outside with a wide, friendly smile. 'Good morning, everyone! Welcome to Aftah School of Languages,' she announced warmly. Her soft voice made me feel safe.",
      "She guided us to our bright classroom. We sat in small wooden chairs arranged in circles. Miss Jenkins wrote key words on the board: 'HELLO', 'WELCOME', 'FRIEND'. She taught us to greet one another with confidence.",
      "By the time the afternoon bell rang, I had learned three new English words and made two new friends. As I hugged my mother at the gate, I whispered, 'I love group class! I cannot wait to learn more tomorrow!'"
    ]
  },
  {
    id: 'story-2',
    title: 'The Lost Phone',
    difficulty: 'Beginner',
    readingTime: '4 mins',
    summary: 'A suspenseful tale of modern technology lost and returned through honesty and quick English speech.',
    contentParagraphs: [
      "David was in a rush. He was running late for his final exam at the library. He rushed out of the local cafe and hurried across the busy street, unaware that his black smartphone had slipped out of his pocket.",
      "Two minutes later, Amina walked by the same spot. She noticed something dark shining in the green grass. She picked it up and realized it was a premium smartphone. It was unlocked.",
      "Instead of keeping it, Amina remembered her grandmother's words: 'Always do what is right, even when no one is watching.' She looked down at the latest messages on the screen. One was from 'Mother' stating: 'Good luck with your English exam, David!'",
      "She quickly replied to the text: 'Hello! I found this phone on Main Street near the cafe. I will wait inside the library entrance.'",
      "Soon, David came sprinting to the library, looking extremely relieved. He thanked Amina repeatedly and gave her a warm smile. Amina was happy that her honest choice had saved David's big academic day."
    ]
  },
  {
    id: 'story-3',
    title: 'A Visit to the Market',
    difficulty: 'Intermediate',
    readingTime: '5 mins',
    summary: 'Explore the sights, matches, colors, and sensory excitement of a busy weekend city marketplace.',
    contentParagraphs: [
      "The weekend marketplace was a vibrant explosion of color, sound, and delightful aromas. Shoppers crowded the narrow paths, carrying woven baskets filled with fresh vegetables, exotic spices, and sweet fruits.",
      "The vendors call out their best prices with pride. 'Fresh red strawberries, straight from the farm!' shouted an elderly man. Nearby, a young woman displayed beautiful Somali-patterned fabrics.",
      "I was looking for fresh ingredients to make food for my guests. I visited a stall overflowing with yellow bananas, green avocados, and organic tomatoes. I chatted with the seller in English to practice my everyday conversation.",
      "After friendly bargaining, we agreed on a fair price. He carefully packed my ingredients and even threw in a fresh lemon for free. 'Have a wonderful dinner!' he said with a nod.",
      "Walking home, I felt incredibly grateful. Markets are not just retail spaces; they are the living heartbeat of our community where cultural stories and smiles are shared freely."
    ]
  },
  {
    id: 'story-4',
    title: 'The Helpful Friend',
    difficulty: 'Intermediate',
    readingTime: '5 mins',
    summary: 'A beautiful narrative celebrating loyalty, support, and the warmth of learning companion relationships.',
    contentParagraphs: [
      "Hassan had been struggling with English grammar for many months. The prepositions 'in', 'on', and 'at' confused him. Every time he took a quiz, his score was below average. He wanted to give up.",
      "His classmate, Warsame, noticed Hassan's sadness after yesterday's class. Warsame was very good at languages, but he was also humble. He invited Hassan to study together at his house over hot spiced tea.",
      "Warsame constructed simple drawings to explain grammar rules. 'Look, Hassan,' Warsame explained, 'we use \'at\' for specific times, \'in\' for months or years, and \'on\' for days.' He made fun games and easy examples.",
      "They practiced for two hours every day. Warsame never got tired of Hassan's mistakes. He kept encouraging him, saying, 'Do not worry, Hassan! Continuous practice makes perfect.'",
      "When the final exam results were posted on the bulletin board, Hassan had scored ninety percent. Tears of joy filled his eyes as he looked at Warsame. He knew that the greatest gift in life is a friend who lifts you up."
    ]
  },
  {
    id: 'story-5',
    title: 'The New Student',
    difficulty: 'Intermediate',
    readingTime: '4 mins',
    summary: 'A story of welcoming diversity and creating lifelong friendships across cultural differences.',
    contentParagraphs: [
      "A new student arrived in our public speaking class last Monday. His name was Yuki, and he had recently moved from Japan. He spoke English very softly and looked extremely nervous.",
      "During school lunch, Yuki sat alone at the corner table, staring silently at his food. The other children were busy chatting and laughing, ignoring the new boy. I decided to make a difference.",
      "I walked over and sat down next to him. 'Hello, my name is Ahmed,' I greeted him with a polite wave. Yuki smiled shyly and replied, 'Nice to meet you, Ahmed.'",
      "We talked about our favorite hobbies. I learned that Yuki loved football and was an excellent chess player. I introduced him to my other classmates. Soon, Yuki was laughing along with everyone.",
      "By welcoming Yuki, we didn't just help him adapt; we opened our minds to a beautiful new culture. It reminded us that kind words are a universal bridge that connects humanity."
    ]
  },
  {
    id: 'story-6',
    title: 'A Day at the Beach',
    difficulty: 'Beginner',
    readingTime: '3 mins',
    summary: 'Relax with the peaceful rhythm of waves, sand castles, and crisp clean sea breezes.',
    contentParagraphs: [
      "Today, we went to the beautiful beach. The ocean water was deep blue and the sand was soft and warm. Seagulls flew high in the clear sky, calling out to one another.",
      "My little brother and I built a large sandcastle. We built tall water towers and a deep protective moat. We decorated the walls with colorful seashells we found on the shoreline.",
      "Later in the afternoon, we dipped our feet into the cool water. The waves were gentle, rolling smoothly over our toes. The ocean breeze carried the salty scent of adventure.",
      "We sat on striped beach towels, enjoying cold juice and fresh sandwiches. We watched the golden sun slowly descend, painting the sky in beautiful hues of orange, pink, and violet.",
      "As darkness began to fall, we walked back to our car, tired but extremely happy. The peaceful sound of the ocean stayed in our minds, promising more memories next summer."
    ]
  },
  {
    id: 'story-7',
    title: 'Learning English Every Day',
    difficulty: 'Advanced',
    readingTime: '6 mins',
    summary: 'A deep look into the cognitive and habitual techniques that power expert, fluent English acquisition.',
    contentParagraphs: [
      "Fluency in a foreign language is not an overnight miracle; it is the cumulative result of daily micro-habits. Those who succeed are not necessarily those with the highest natural talent, but those with the highest consistency.",
      "Aftah learners who commit just fifteen minutes each day eventually build a robust vocabulary database in their brains. This happens through active recall: reading, writing, and speaking without translates.",
      "When you read English-only stories, your subconscious mind is absorption sentence patterns, idiomatic expressions, and natural grammar flow. You stop translating back to Somali in your thoughts, and start thinking directly in English.",
      "The advanced stage requires deliberate practice. You must step outside your comfort zone, ask hard questions to your Macallin AI, write down corrections, and review your customized Notebook notes regularly.",
      "Every step you take, no matter how small, expands your cognitive capability and unlocks new global career opportunities. Embrace the sweet struggle of learning, celebrate your streaks, and keep moving forward!"
    ]
  }
];

interface ReadingStoriesViewProps {
  profile: UserProfile;
  onUpdateProfile: (updatedFields: Partial<UserProfile>) => void;
  onAddXp: (xp: number) => void;
  onNavigateBack: () => void;
}

export default function ReadingStoriesView({
  profile,
  onUpdateProfile,
  onAddXp,
  onNavigateBack
}: ReadingStoriesViewProps) {
  // Local state for customized or loaded stories
  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('aftah_reading_stories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_STORIES;
  });

  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Custom Story Creator Form States
  const [newTitle, setNewTitle] = useState('');
  const [newDifficulty, setNewDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [newTime, setNewTime] = useState('4 mins');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Persist customized stories
  const saveStories = (updatedStories: Story[]) => {
    setStories(updatedStories);
    try {
      localStorage.setItem('aftah_reading_stories', JSON.stringify(updatedStories));
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newContent.trim()) {
      alert("Fadlan buuxi dhamaan meelaha banaan ee sheekada.");
      return;
    }

    // Split paragraphs by double enters or single enters
    const paragraphs = newContent
      .split('\n')
      .map(p => p.trim())
      .filter(p => p.length > 0);

    const createdStory: Story = {
      id: `custom-story-${Date.now()}`,
      title: newTitle,
      difficulty: newDifficulty,
      readingTime: newTime,
      summary: newSummary,
      contentParagraphs: paragraphs.length > 0 ? paragraphs : [newContent]
    };

    const updatedList = [createdStory, ...stories];
    saveStories(updatedList);
    
    // Reset Form
    setNewTitle('');
    setNewSummary('');
    setNewContent('');
    setNewTime('4 mins');
    setShowAddForm(false);
    
    setSuccessMessage("Sheeko cusub ayaa lagu daray! (New Story Added Successfully)");
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleOpenStory = (story: Story) => {
    setActiveStory(story);
    setCurrentParagraphIndex(0);
  };

  const handleNextParagraph = () => {
    if (!activeStory) return;
    if (currentParagraphIndex < activeStory.contentParagraphs.length - 1) {
      setCurrentParagraphIndex(prev => prev + 1);
    } else {
      // Completed last paragraph! Mark completed
      const alreadyCompleted = profile.storiesCompleted || [];
      if (!alreadyCompleted.includes(activeStory.id)) {
        onUpdateProfile({
          storiesCompleted: [...alreadyCompleted, activeStory.id]
        });
        // Reward 30 XP points!
        onAddXp(30);
        setSuccessMessage(`Story Completed! 🎓 Earned +30 XP`);
        setTimeout(() => setSuccessMessage(''), 4000);
      }
      setActiveStory(null);
    }
  };

  const handleResetCompleted = () => {
    if (window.confirm("Ma hubtaa inaad rabto inaad dib u bilowdo taariikhda aqriska?")) {
      onUpdateProfile({
        storiesCompleted: []
      });
    }
  };

  const completedCount = (profile.storiesCompleted || []).length;

  return (
    <div className="space-y-6 pb-20 animate-[fadeIn_0.4s_ease-out]">
      
      {/* 1. Header Area with back button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateBack}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563EB]/10 text-[#2563EB] rounded-xl text-xs font-bold hover:bg-[#2563EB]/15 active:scale-95 duration-100 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Sada</span>
          </button>
          <span className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-1 bg-[#2563EB]/5 px-2 py-1 rounded-lg">
            <BookMarked className="w-3.5 h-3.5 text-[#2563EB]" />
            Reading Stories
          </span>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563EB] text-white hover:bg-opacity-95 rounded-xl text-xs font-black active:scale-95 transition-all text-center"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Story</span>
        </button>
      </div>

      {successMessage && (
        <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-black p-3 rounded-xl text-center shadow-xs animate-bounce">
          {successMessage}
        </div>
      )}

      {/* RENDER STORY CONTENT READING MODE IF ACTIVE */}
      {activeStory ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-6 animate-[fadeIn_0.3s_ease-out]">
          
          {/* Header metadata */}
          <div className="border-b border-slate-100 pb-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-black uppercase text-slate-500">
              <span className="bg-[#2563EB]/10 text-[#2563EB] px-2.5 py-1 rounded-md">
                {activeStory.difficulty} difficulty
              </span>
              <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
                <Clock className="w-3 h-3" />
                {activeStory.readingTime}
              </span>
            </div>

            <h1 className="font-sans text-xl font-extrabold text-[#111827] tracking-tight leading-tight pt-1">
              {activeStory.title}
            </h1>
          </div>

          {/* Large Clean Reading Typography block */}
          <div className="py-4 px-1 min-h-[160px] flex items-center justify-center">
            <p className="font-sans text-base md:text-lg text-[#111827] leading-relaxed select-text font-normal text-left indent-4 border-l-2 border-[#2563EB]/20 pl-4 animate-[fadeIn_0.5s_ease-out]">
              {activeStory.contentParagraphs[currentParagraphIndex]}
            </p>
          </div>

          {/* Interactive Progress Indicator tracking pagination */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center text-[11px] font-black text-slate-400 uppercase tracking-widest">
              <span>Section Progress</span>
              <span>
                Paragraph {currentParagraphIndex + 1} of {activeStory.contentParagraphs.length}
              </span>
            </div>

            {/* Custom Premium progress bar */}
            <div className="w-full bg-[#DBEAFE]/40 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2563EB] transition-all duration-300 rounded-full"
                style={{
                  width: `${((currentParagraphIndex + 1) / activeStory.contentParagraphs.length) * 100}%`
                }}
              ></div>
            </div>
          </div>

          {/* Reading Actions navigation Controls */}
          <div className="flex gap-3 pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                if (currentParagraphIndex > 0) {
                  setCurrentParagraphIndex(prev => prev - 1);
                } else if (confirm("Ma rabtaa inaad ka baxdo aqriska sheekadaan?")) {
                  setActiveStory(null);
                }
              }}
              className="flex-1 py-3 border border-slate-250 hover:bg-slate-50 text-slate-700 rounded-xl font-extrabold text-xs active:scale-95 duration-100 uppercase tracking-wider text-center"
            >
              {currentParagraphIndex === 0 ? 'Exit Story' : 'Previous Section'}
            </button>

            <button
              onClick={handleNextParagraph}
              className="flex-1 py-3 bg-[#2563EB] hover:bg-opacity-95 text-white rounded-xl font-extrabold text-xs active:scale-95 duration-100 uppercase tracking-wider text-center shadow-xs flex items-center justify-center gap-1"
            >
              <span>
                {currentParagraphIndex === activeStory.contentParagraphs.length - 1
                  ? 'Finish Story (+30 XP) ✓'
                  : 'Continue Reading'
                }
              </span>
              {currentParagraphIndex < activeStory.contentParagraphs.length - 1 && (
                <ChevronRight className="w-4 h-4 ml-1" />
              )}
            </button>
          </div>

        </div>
      ) : showAddForm ? (
        /* ADMIN STORY BUILDER FORM PANEL */
        <form onSubmit={handleCreateStory} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4 animate-[fadeIn_0.3s_ease-out]">
          <div className="border-b border-slate-100 pb-2">
            <h2 className="font-sans text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-[#2563EB]" />
              Add Custom Story (English-Only)
            </h2>
            <p className="text-[10px] text-slate-500 font-bold mt-1">
              Add stories to the digital curriculum so students can read them to boost fluency.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider" htmlFor="story-title-input">Story Title</label>
              <input
                id="story-title-input"
                required
                placeholder="e.g. My Trip inside the Forest"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider" htmlFor="story-difficulty-select">Difficulty Level</label>
              <select
                id="story-difficulty-select"
                value={newDifficulty}
                onChange={(e) => setNewDifficulty(e.target.value as any)}
                className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider" htmlFor="story-time-input">Reading Space Time</label>
              <input
                id="story-time-input"
                required
                placeholder="e.g. 4 mins"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider" htmlFor="story-summary-input">Brief Summary description</label>
              <input
                id="story-summary-input"
                required
                placeholder="e.g. A journey of finding peace..."
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider" htmlFor="story-content-textarea">Story Content Paragraphs (Full English text)</label>
              <span className="text-[9px] text-[#2563EB] font-black">Use press [Enter] to create new reading sections</span>
            </div>
            <textarea
              id="story-content-textarea"
              required
              rows={5}
              placeholder="Introduce your story text here. Every line enter starts a new paginated card window of study."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-3 text-xs font-medium outline-none focus:ring-1 focus:ring-[#2563EB] leading-relaxed font-sans"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 py-3 bg-[#2563EB] text-white rounded-xl text-xs font-extrabold hover:bg-opacity-95 uppercase shadow-xs cursor-pointer active:scale-95 transition-all text-center"
            >
              Publish English Story
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl text-xs font-extrabold hover:bg-slate-200 uppercase cursor-pointer text-center"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        /* PRIMARY STORIES DIRECTORY INDEX VIEW SCREEN */
        <div className="space-y-5 animate-[fadeIn_0.3s_ease-out]">
          
          {/* Quick Info Box Summary of reading targets */}
          <div className="bg-[#DBEAFE] border border-[#2563EB]/10 rounded-2xl p-4.5 flex items-center justify-between shadow-xs">
            <div className="space-y-1">
              <h3 className="text-xs font-black text-[#111827] uppercase tracking-wider leading-none">English Comprehension Reader</h3>
              <p className="text-[11px] text-slate-700 font-semibold leading-normal">
                Reading English stories develops direct mental sentence mapping and vocabulary intuition naturally!
              </p>
            </div>
            <div className="bg-white px-3 py-2 rounded-xl text-center shadow-xs shrink-0 ml-3">
              <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block">Completed</span>
              <span className="text-sm font-black text-[#2563EB]">{completedCount} Stories</span>
            </div>
          </div>

          {/* Progress stats bar */}
          <div className="flex justify-between items-center px-1">
            <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">
              Available Stories ({stories.length})
            </span>
            {completedCount > 0 && (
              <button
                onClick={handleResetCompleted}
                className="text-[9px] text-red-500 hover:text-red-700 font-black uppercase tracking-wider cursor-pointer"
              >
                Reset Progress History
              </button>
            )}
          </div>

          {/* Cards Directory of Stories */}
          <div className="grid grid-cols-1 gap-3.5">
            {stories.map((story) => {
              const isFinished = (profile.storiesCompleted || []).includes(story.id);

              return (
                <div
                  key={story.id}
                  onClick={() => handleOpenStory(story)}
                  className={`bg-white border rounded-xl p-4 flex flex-col gap-3.5 shadow-xs transition-all duration-200 hover:border-[#2563EB]/40 group cursor-pointer ${
                    isFinished ? 'border-emerald-300' : 'border-slate-200'
                  }`}
                >
                  
                  {/* Title & Metadata Top section */}
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h3 className="font-sans text-sm font-extrabold text-[#111827] group-hover:text-[#2563EB] duration-150 flex items-center gap-1.5 leading-snug">
                        {story.title}
                      </h3>
                      
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider">
                        <span className="bg-[#2563EB]/10 text-[#2563EB] px-2 py-0.5 rounded-md">
                          {story.difficulty}
                        </span>
                        
                        <span className="text-slate-400 flex items-center gap-0.5 font-bold">
                          <Clock className="w-3 h-3" />
                          {story.readingTime}
                        </span>
                      </div>
                    </div>

                    {isFinished ? (
                      <span className="p-1 px-2.5 bg-emerald-50 text-emerald-600 border border-emerald-100 text-[9px] font-black uppercase rounded-lg shadow-2xs shrink-0 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Done
                      </span>
                    ) : (
                      <span className="p-2 bg-slate-50 text-slate-400 rounded-lg group-hover:bg-[#2563EB]/10 group-hover:text-[#2563EB] duration-200 shadow-2xs shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  {/* Summary paragraph description content */}
                  <p className="text-xs text-slate-500 font-medium leading-relaxed font-sans">
                    {story.summary}
                  </p>

                  {/* Open bottom command prompt hint helper line */}
                  <div className="pt-2.5 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#2563EB]" />
                      {story.contentParagraphs.length} English Sections
                    </span>

                    <span className="text-[10px] text-[#2563EB] font-black uppercase tracking-widest flex items-center gap-0.5 group-hover:translate-x-1 duration-150">
                      Open to read
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
            <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">Interactive Fluent Drills</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed font-medium">
              After reading, you can ask the **Aftah AI Teacher** to ask you comprehension questions about any story paragraph!
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
