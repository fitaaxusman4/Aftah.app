import React, { useState } from 'react';
import {
  User,
  Settings,
  Award,
  Bell,
  Volume2,
  Calendar,
  Shield,
  HelpCircle,
  RefreshCw,
  LogOut,
  Flame,
  Star,
  Check,
  Lock,
  Mail,
  Edit2
} from 'lucide-react';
import { UserProfile } from '../types';
import { SYLLABUS_LESSONS } from '../data';

interface ProfileViewProps {
  profile: UserProfile;
  onUpdateProfile: (profile: Partial<UserProfile>) => void;
  onLogout: () => void;
}

export default function ProfileView({ profile, onUpdateProfile, onLogout }: ProfileViewProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [achievementsExpanded, setAchievementsExpanded] = useState(false);
  
  // Interface form states for Edit Profile
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editEmail, setEditEmail] = useState(profile.email);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // Interface form states for Password Change
  const [isChangePasswordMode, setIsChangePasswordMode] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  // Dynamic Statistics computed directly from profile list sizes
  const stats = [
    { label: 'Lessons Learned', val: `${profile.lessonsCompleted?.length || 0}`, sub: 'Cashar oo Dhamaaday' },
    { label: 'Quizzes Cleared', val: `${profile.quizzesCompleted?.length || 0}`, sub: 'Kedis la dhameeyay' },
    { label: 'Exams Completed', val: `${profile.examsCompleted?.length || 0}`, sub: 'Imtixaano lagu guuleystay' },
    { label: 'Study Streak', val: `${profile.streak} Days`, sub: 'Maalmood oo isku xiga' },
  ];

  // ProfessionalAchievements structured in Blue / White theme
  const badges = [
    {
      id: 'bg-1',
      title: 'First Step',
      somaliTitle: 'Talaabadii Ugu Horreysay',
      desc: 'Completed your first greeting lesson module perfectly.',
      unlocked: (profile.lessonsCompleted?.length || 0) >= 1,
      icon: '🌱',
    },
    {
      id: 'bg-2',
      title: 'Quick Thinker',
      somaliTitle: 'Fakar Fudud',
      desc: 'Answered quiz questions correctly and completed a quiz.',
      unlocked: (profile.quizzesCompleted?.length || 0) >= 1,
      icon: '⚡',
    },
    {
      id: 'bg-3',
      title: 'Chat Greet',
      somaliTitle: 'Khadka Macallinka',
      desc: 'Asked the Macallin AI Teacher or Coach a question successfully.',
      unlocked: profile.xp > 60,
      icon: '🎓',
    },
    {
      id: 'bg-4',
      title: 'Elite Scholar',
      somaliTitle: 'Heerka Sare',
      desc: 'Finished more than 3 syllabus lessons under the active level.',
      unlocked: (profile.lessonsCompleted?.length || 0) >= 3,
      icon: '🏆',
    },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editEmail.trim()) {
      setProfileSuccessMsg('Fadlan buuxi meelaha banaan.');
      return;
    }
    onUpdateProfile({
      name: editName,
      email: editEmail
    });
    setProfileSuccessMsg('Profile updated successfully! Magacaaga waa la bedelay.');
    setIsEditingProfile(false);
    setTimeout(() => setProfileSuccessMsg(''), 3000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordError('Fadlan buuxi dhamaan meelaha banaan (Please fill in all database fields).');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('Password-ka cusub waa inuu ka koobnaadaa ugu yaraan 6 xaraf (Password must be at least 6 characters).');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Labada password isuma dhigmaan (Passwords do not match).');
      return;
    }

    try {
      const currentEmail = localStorage.getItem('aftah_current_email');
      const dbStr = localStorage.getItem('aftah_users_db');
      if (currentEmail && dbStr) {
        const accounts = JSON.parse(dbStr);
        const userAccountIdx = accounts.findIndex((acc: any) => acc.email.toLowerCase() === currentEmail.toLowerCase());
        
        if (userAccountIdx !== -1) {
          const userAccount = accounts[userAccountIdx];
          if (userAccount.password !== oldPassword) {
            setPasswordError('Eraygii sirta ahaa ee horgay waa khaldan yahay (Incorrect current password).');
            return;
          }
          
          accounts[userAccountIdx].password = newPassword;
          localStorage.setItem('aftah_users_db', JSON.stringify(accounts));
          
          setPasswordSuccess('Password Changed Successfully! Passwood-kaaga waa la cusubbeeyay. 🔒');
          setOldPassword('');
          setNewPassword('');
          setConfirmPassword('');
          setIsChangePasswordMode(false);
          setTimeout(() => setPasswordSuccess(''), 4000);
        } else {
          setPasswordError('Cilad ayaa dhacday: Account-ka lama helin (Account not found).');
        }
      } else {
        setPasswordError('Fadlan marka hore gal akownkaaga (Authentication error).');
      }
    } catch (err) {
      setPasswordError('Cilad ka dhacday diiwaanka: Password-ka lama bedeli karo.');
    }
  };

  if (showSettings) {
    return (
      <div className="space-y-6 pb-20 animate-[fadeIn_0.4s_ease-out]">
        
        {/* Settings Back bar */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSettings(false)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563EB]/10 text-[#2563EB] rounded-xl text-xs font-bold hover:bg-[#2563EB]/15 active:scale-95 duration-100 cursor-pointer"
          >
            ← Back to Profile
          </button>
          <span className="text-xs font-black text-slate-800 uppercase tracking-wider">Settings</span>
        </div>

        {/* Toggles items blocks */}
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-sm overflow-hidden">
          
          {/* Notifications config */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                <Bell size={18} />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-800">Push Notifications</h4>
                <p className="text-[10px] text-slate-500 font-bold mt-0.5">Sound daily study reminders alerts</p>
              </div>
            </div>

            <button
              onClick={() => onUpdateProfile({ notificationsEnabled: !profile.notificationsEnabled })}
              className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none cursor-pointer ${
                profile.notificationsEnabled ? 'bg-[#2563EB]' : 'bg-slate-200'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                profile.notificationsEnabled ? 'left-6' : 'left-1'
              }`} />
            </button>
          </div>

          {/* Sound Toggle config */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                <Volume2 size={18} />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-800">Audio Sound Effects</h4>
                <p className="text-[10px] text-slate-500 font-bold mt-0.5">Plays correct/incorrect quiz sounds</p>
              </div>
            </div>

            <button
              onClick={() => onUpdateProfile({ soundEnabled: !profile.soundEnabled })}
              className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none cursor-pointer ${
                profile.soundEnabled ? 'bg-[#2563EB]' : 'bg-slate-200'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                profile.soundEnabled ? 'left-6' : 'left-1'
              }`} />
            </button>
          </div>

          {/* Edit Difficulty Levels configs */}
          <div className="p-4 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#2563EB]/10 text-[#2563EB] rounded-xl">
                <Star size={18} />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-800">Curriculum Stage (Heerka Casharka)</h4>
                <p className="text-[10px] text-slate-500 font-bold mt-0.5">Adapt difficulty of lessons and path recommendations</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 pt-1">
              {(['Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => onUpdateProfile({ level: lvl })}
                  className={`py-2 rounded-xl border text-[11px] font-extrabold transition-all cursor-pointer ${
                    profile.level === lvl
                      ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#2563EB]'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Danger zone logouts config */}
        <div className="bg-white border border-slate-200 p-4.5 rounded-xl shadow-sm space-y-3">
          <h4 className="text-xs font-black text-slate-800 leading-none">Security and Reset</h4>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Logging out clears local cached records stored in the storage interface, so the app restarts clean.
          </p>

          <button
            onClick={onLogout}
            className="w-full py-2.5 bg-white hover:bg-red-50 text-red-600 font-extrabold text-xs border border-red-200 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut size={16} />
            <span>Sign Out and Reset Account</span>
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 animate-[fadeIn_0.4s_ease-out]">
      
      {/* Profile summary card element */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 relative">
        
        {/* Settings button Cog trigger */}
        <button
          onClick={() => setShowSettings(true)}
          title="Open Settings"
          className="absolute top-5 right-5 p-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-500 active:scale-90 transition-all cursor-pointer"
        >
          <Settings size={18} />
        </button>

        {profileSuccessMsg && (
          <div className="bg-emerald-50 text-emerald-600 border border-emerald-100 text-xs font-semibold p-2.5 rounded-xl mb-2 text-center">
            {profileSuccessMsg}
          </div>
        )}

        {passwordSuccess && (
          <div className="bg-emerald-50 text-emerald-600 border border-emerald-100 text-xs font-semibold p-2.5 rounded-xl mb-2 text-center">
            {passwordSuccess}
          </div>
        )}

        {/* Edit profile form modal/sub-panel */}
        {isEditingProfile ? (
          <form onSubmit={handleSaveProfile} className="space-y-3 pt-2">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Cusubee Profile (Edit Details)</h4>
            
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500" htmlFor="edit-name">Name</label>
              <input
                id="edit-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500" htmlFor="edit-email">Email</label>
              <input
                id="edit-email"
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-[#2563EB] text-white py-2 rounded-xl text-xs font-bold hover:bg-opacity-95 cursor-pointer"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditingProfile(false)}
                className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : isChangePasswordMode ? (
          <form onSubmit={handlePasswordSubmit} className="space-y-3 pt-2">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">Change Password</h4>
            {passwordError && (
              <div className="text-[11px] text-red-600 font-medium bg-red-50 p-2 rounded border border-red-100">
                {passwordError}
              </div>
            )}
            
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500" htmlFor="old-pass">Current Password</label>
              <input
                id="old-pass"
                type="password"
                placeholder="••••••••"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500" htmlFor="new-pass">New Password</label>
              <input
                id="new-pass"
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500" htmlFor="confirm-pass">Confirm Password</label>
              <input
                id="confirm-pass"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-[#2563EB] text-white py-2 rounded-xl text-xs font-bold hover:bg-opacity-95 cursor-pointer"
              >
                Change password
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsChangePasswordMode(false);
                  setPasswordError('');
                }}
                className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              {/* Avatar frame with modern light blue circular state */}
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#2563EB] to-blue-400 text-white flex items-center justify-center font-black text-2xl shadow-sm select-none shrink-0 border-2 border-white">
                {profile.name.charAt(0).toUpperCase()}
              </div>

              <div className="space-y-0.5 flex-1 min-w-0">
                <h3 className="font-sans text-base font-extrabold text-slate-800 leading-tight tracking-tight flex items-center gap-1.5 truncate">
                  {profile.name}
                </h3>
                <p className="text-xs text-slate-500 font-semibold select-all truncate">
                  {profile.email}
                </p>
                <div className="pt-1 flex flex-wrap gap-1.5">
                  <span className="bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/10 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                    {profile.level || 'Beginner'} Stage
                  </span>
                  <span className="bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/10 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <Star size={9} className="fill-[#2563EB] text-[#2563EB]" />
                    {profile.xp || 40} XP
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action links inside profile: Edit, Change Password, and Logout */}
            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-100 mt-2">
              <button
                onClick={() => {
                  setEditName(profile.name);
                  setEditEmail(profile.email);
                  setIsEditingProfile(true);
                }}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 border border-slate-200 hover:bg-slate-50 transition rounded-lg text-[10px] font-black text-slate-700 cursor-pointer"
              >
                <Edit2 size={11} />
                Edit Detail
              </button>

              <button
                onClick={() => {
                  setPasswordError('');
                  setIsChangePasswordMode(true);
                }}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 border border-slate-200 hover:bg-slate-50 transition rounded-lg text-[10px] font-black text-slate-700 cursor-pointer"
              >
                <Lock size={11} />
                Password
              </button>

              <button
                onClick={onLogout}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 transition rounded-lg text-[10px] font-black cursor-pointer"
              >
                <LogOut size={11} />
                Logout
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Aggregate Statistics panel list */}
      <section className="space-y-3">
        <h2 className="font-sans text-xs font-black uppercase tracking-wider text-slate-500 px-1">Study Statistics</h2>
        
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
              <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider leading-none mb-1">
                {stat.label}
              </p>
              <h4 className="font-sans text-lg font-black text-slate-800">
                {stat.val}
              </h4>
              <p className="text-[9px] text-[#2563EB] font-bold tracking-normal uppercase mt-0.5">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Completed Lessons checklist */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
        <h3 className="font-sans text-xs font-black uppercase tracking-wider text-slate-500">
          Completed Lessons (Casharada Dhamaaday: {profile.lessonsCompleted?.length || 0})
        </h3>
        {profile.lessonsCompleted && profile.lessonsCompleted.length > 0 ? (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1 select-none">
            {SYLLABUS_LESSONS.filter(l => profile.lessonsCompleted?.includes(l.id)).map((lesson) => (
              <div key={lesson.id} className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">
                    ✓
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-800 truncate">{lesson.title}</p>
                    <p className="text-[10px] text-slate-500 font-medium truncate">{lesson.translation}</p>
                  </div>
                </div>
                <span className="bg-[#2563EB]/10 text-[#2563EB] text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0">
                  {lesson.level}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              Horey uma aadan dhameystirin wax casharo ah (No completed lessons yet).
            </p>
          </div>
        )}
      </section>

      {/* Interactive Quiz Results history log */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
        <h3 className="font-sans text-xs font-black uppercase tracking-wider text-slate-500">
          Quiz Results (Natiijooyinka Kediska)
        </h3>
        {profile.quizHistory && profile.quizHistory.length > 0 ? (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {profile.quizHistory.map((history, idx) => {
              const pct = Math.round((history.score / history.total) * 100);
              return (
                <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                      pct >= 70 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      🏆
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-slate-800">Natiijada: {history.score} / {history.total} ({pct}%)</p>
                      <p className="text-[10px] text-slate-500 font-medium">{history.date} • {history.level} Level</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                    pct >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {pct >= 70 ? 'Gudbay' : 'Review'}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              Weli ma aadan qaadan wax kedis ah (No quiz records yet).
            </p>
          </div>
        )}
      </section>

      {/* Unlocked Achievements/Badges section */}
      <section className="space-y-3">
        <div className="flex justify-between items-end px-1">
          <h2 className="font-sans text-xs font-black uppercase tracking-wider text-slate-500">Aftah Lessons Badges ({badges.filter(b => b.unlocked).length}/4)</h2>
          <button
            onClick={() => setAchievementsExpanded(!achievementsExpanded)}
            className="text-[10px] font-extrabold text-[#2563EB] hover:underline uppercase tracking-wider cursor-pointer"
          >
            {achievementsExpanded ? 'Collapse' : 'View All'}
          </button>
        </div>

        <div className="space-y-3">
          {badges
            .filter((badge) => achievementsExpanded || badge.unlocked)
            .map((badge) => (
              <div
                key={badge.id}
                className={`bg-white border p-4 rounded-xl flex items-start gap-3.5 transition-all duration-200 ${
                  badge.unlocked ? 'border-slate-200 shadow-sm' : 'border-dashed border-slate-200 opacity-55 select-none'
                }`}
              >
                {/* Badge Trophy Frame */}
                <span className="text-2xl shrink-0 p-2 bg-slate-50 rounded-xl">
                  {badge.unlocked ? badge.icon : '🔒'}
                </span>

                <div className="space-y-0.5 flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-xs font-extrabold text-slate-800 truncate leading-tight">
                      {badge.title}
                    </h4>
                    {badge.unlocked && (
                      <span className="text-[9px] text-emerald-600 font-extrabold uppercase tracking-wider shrink-0 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Unlocked
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] font-bold text-[#2563EB] italic leading-tight uppercase tracking-wider">
                    {badge.somaliTitle}
                  </p>

                  <p className="text-xs text-slate-500 font-medium leading-relaxed pt-1">
                    {badge.desc}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </section>

    </div>
  );
}
