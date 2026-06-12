import React, { useState } from 'react';
import { Bell, CheckCircle2, Star, Sparkles, BookOpen, Flame, Trash2 } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  somaliDesc: string;
  category: 'system' | 'award' | 'lesson' | 'community';
  timestamp: string;
  isRead: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New Story Added!',
    description: 'The story "Learning English Every Day" is now featured on Aftah Stories curriculum.',
    somaliDesc: 'Sheeko cusub "Learning English Every Day" ayaa hadda ku jirta liiska sheekooyinka.',
    category: 'lesson',
    timestamp: 'Just now',
    isRead: false
  },
  {
    id: 'notif-2',
    title: 'Study Streak Active',
    description: 'MashaAllah! Your daily study goal streak list is active. Keep learning daily to build vocabulary muscles.',
    somaliDesc: 'Streak-gu waa firfircoon yahay! Sii wad barashada si dhibcahaaga sare ugu kacaan.',
    category: 'system',
    timestamp: '2 hours ago',
    isRead: false
  },
  {
    id: 'notif-3',
    title: 'Macallin AI Tip',
    description: 'Subject vs Object pronouns can confuse. Practice our newest exercises to unlock higher level quizzes!',
    somaliDesc: 'Mawduuca Subject iyo Object dhib badan ma lahan haddaad raacdo tusaalooyinka Macallinka.',
    category: 'award',
    timestamp: 'Yesterday',
    isRead: true
  },
  {
    id: 'notif-4',
    title: 'Somali Scholars Active',
    description: '3 other language learners just completed their Beginner certificate milestones.',
    somaliDesc: '3 arday kale ayaa hadda dhameeyay imtixaanka aasaasiga ah.',
    category: 'community',
    timestamp: '2 days ago',
    isRead: true
  }
];

export default function NotificationsView() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleToggleRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: !n.isRead } : n));
  };

  return (
    <div className="space-y-5 pb-20 animate-[fadeIn_0.4s_ease-out]">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
            <Bell className="w-4.5 h-4.5" />
          </div>
          <h2 className="font-sans text-sm font-black text-slate-800 uppercase tracking-wider">
            Alerts & Notifications
          </h2>
        </div>

        {notifications.length > 0 && (
          <div className="flex gap-3">
            <button
              onClick={handleMarkAllRead}
              className="text-[10px] text-[#2563EB] hover:underline font-black uppercase tracking-wider cursor-pointer"
            >
              Mark all read
            </button>
            <span className="text-slate-200">|</span>
            <button
              onClick={handleClearAll}
              className="text-[10px] text-red-500 hover:underline font-black uppercase tracking-wider cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-150 rounded-2xl p-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto text-slate-350">
            <Bell className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-400">Dhamaan waa eber</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            Hadda wax ogeysiis ah oo cusub ma jiraan. Is-diiwaangeli, barashada sii wad si aad u hesho dhibco dhiirigelin ah!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => {
            const isUnread = !item.isRead;

            return (
              <div
                key={item.id}
                onClick={() => handleToggleRead(item.id)}
                className={`p-4 border rounded-xl flex items-start gap-3.5 transition-all duration-150 cursor-pointer ${
                  isUnread
                    ? 'bg-white border-blue-200 shadow-xs'
                    : 'bg-white border-slate-200 opacity-75'
                }`}
              >
                {/* Category Indicator Icon */}
                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                  item.category === 'lesson'
                    ? 'bg-blue-50 text-[#2563EB]'
                    : item.category === 'award'
                    ? 'bg-amber-50 text-amber-600'
                    : item.category === 'system'
                    ? 'bg-orange-50 text-orange-600'
                    : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {item.category === 'lesson' && <BookOpen className="w-4 h-4" />}
                  {item.category === 'award' && <Star className="w-4 h-4" />}
                  {item.category === 'system' && <Flame className="w-4 h-4" />}
                  {item.category === 'community' && <Sparkles className="w-4 h-4" />}
                </div>

                {/* Text Description */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-baseline gap-2">
                    <h4 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5 min-w-0">
                      <span className="truncate">{item.title}</span>
                      {isUnread && (
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 inline-block" />
                      )}
                    </h4>
                    <span className="text-[9px] text-[#475569] font-black shrink-0 whitespace-nowrap">
                      {item.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed font-sans text-left">
                    {item.description}
                  </p>

                  <p className="text-[10px] text-[#475569] font-bold leading-normal italic text-left">
                    Soomaali: {item.somaliDesc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      )}

      <div className="p-4 bg-blue-50/50 border border-[#2563EB]/10 rounded-xl space-y-1.5">
        <h4 className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">Aftah Proactive Study Reminders</h4>
        <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
          Ogeysiiskan waxaa lala xiriiriyaa dhibcahaaga streak iyo casharrada cusub si mustaqbalka aadan uga dib dhicin asxaabtaada!
        </p>
      </div>

    </div>
  );
}
