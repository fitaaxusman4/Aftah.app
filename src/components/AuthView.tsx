import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Shield, Award, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';
import { supabase } from '../supabaseClient';

interface AuthViewProps {
  onSuccess: (profile: Partial<UserProfile>) => void;
  initialMode?: 'login' | 'register';
  message?: string;
}

export default function AuthView({ onSuccess, initialMode = 'login', message }: AuthViewProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errorStr, setErrorStr] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorStr('Fadlan buuxi dhamaan meelaha banaan (Please fill in all fields).');
      return;
    }
    const emailNormalized = email.trim().toLowerCase();

    // Standardize credentials using a local sandboxed accounts database
    let accounts: any[] = [];
    try {
      const dbStr = localStorage.getItem('aftah_users_db');
      if (dbStr) {
        accounts = JSON.parse(dbStr);
      }
    } catch (err) {
      console.error("Database parsing error", err);
    }

    setIsLoading(true);
    setErrorStr('');

    if (isLogin) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: emailNormalized,
          password: password,
        });

        if (error) {
          setErrorStr(error.message);
          setIsLoading(false);
          return;
        }

        // Standard session setup
        localStorage.setItem('aftah_current_email', emailNormalized);

        // Fetch or create profile corresponding to this email
        let profileToUse: Partial<UserProfile> = {
          name: emailNormalized.split('@')[0],
          email: emailNormalized,
          level: 'Beginner',
        };

        const existUser = accounts.find(acc => acc.email.toLowerCase() === emailNormalized);
        if (existUser) {
          profileToUse = existUser.profile;
        } else {
          const freshProfile: UserProfile = {
            name: emailNormalized.split('@')[0],
            email: emailNormalized,
            level: 'Beginner',
            xp: 40,
            streak: 1,
            dailyGoalMins: 20,
            dailyProgressSecs: 0,
            starPoints: 5,
            notificationsEnabled: true,
            soundEnabled: true,
            lessonsCompleted: [],
            quizzesCompleted: [],
            examsCompleted: [],
            storiesCompleted: [],
            notebook: [],
            quizHistory: [],
          };
          profileToUse = freshProfile;
          accounts.push({
            email: emailNormalized,
            name: freshProfile.name,
            password: password,
            profile: freshProfile
          });
          localStorage.setItem('aftah_users_db', JSON.stringify(accounts));
        }

        // 3) After successful login or signup: Redirect the user to the Home page ('/')
        window.history.pushState({}, '', '/');

        setIsLoading(false);
        onSuccess(profileToUse);
      } catch (err: any) {
        setErrorStr(err.message || 'Cilad ayaa dhacday intii lagu guda jiray soo galitaanka (Error during login).');
        setIsLoading(false);
      }
    } else {
      if (!name.trim()) {
        setErrorStr('Fadlan qor magacaaga oo buuxa (Please provide your full name).');
        setIsLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setErrorStr('Labada password isuma dhigmaan (Passwords do not match).');
        setIsLoading(false);
        return;
      }
      if (!agreeTerms) {
        setErrorStr('Waa inaad ogolaataa shuruucda isticmaalka (You must agree to the Terms & Privacy policy).');
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase.auth.signUp({
          email: emailNormalized,
          password: password,
        });

        if (error) {
          setErrorStr(error.message);
          setIsLoading(false);
          return;
        }

        const newProfile: UserProfile = {
          name: name.trim(),
          email: emailNormalized,
          level: 'Beginner',
          xp: 40,
          streak: 1,
          dailyGoalMins: 20,
          dailyProgressSecs: 0,
          starPoints: 5,
          notificationsEnabled: true,
          soundEnabled: true,
          lessonsCompleted: [],
          quizzesCompleted: [],
          examsCompleted: [],
          storiesCompleted: [],
          notebook: [],
          quizHistory: [],
        };

        const newAccount = {
          email: emailNormalized,
          name: name.trim(),
          password: password,
          profile: newProfile
        };

        const existIdx = accounts.findIndex(acc => acc.email.toLowerCase() === emailNormalized);
        if (existIdx !== -1) {
          accounts[existIdx] = newAccount;
        } else {
          accounts.push(newAccount);
        }

        localStorage.setItem('aftah_users_db', JSON.stringify(accounts));
        localStorage.setItem('aftah_current_email', emailNormalized);

        // 3) After successful login or signup: Redirect the user to the Home page ('/')
        window.history.pushState({}, '', '/');

        setIsLoading(false);
        onSuccess(newProfile);
      } catch (err: any) {
        setErrorStr(err.message || 'Cilad ayaa dhacday intii lagu guda jiray is-diiwaangelinta (Error during sign up).');
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="flex items-center justify-center py-6 px-4 max-w-4xl mx-auto w-full">
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-0 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md border border-outline-variant">
        
        {/* Visual Storytelling Side (Desktop Only) */}
        <div className="hidden md:flex md:col-span-5 flex-col p-8 bg-primary-container text-white relative overflow-hidden">
          {/* Abstract Atmospheric Gradients */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[250px] h-[300px] bg-tertiary rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[200px] h-[250px] bg-primary rounded-full blur-[80px]"></div>
          </div>

          <div className="relative z-10 space-y-4">
            <h1 className="font-sans text-3xl font-extrabold text-white leading-tight">
              Start your journey with Aftah.
            </h1>
            <p className="font-sans text-sm opacity-90 leading-relaxed max-w-[280px]">
              The easiest way for Somali beginners to master English through intuitive learning.
            </p>
          </div>

          {/* Features Bento list */}
          <div className="mt-auto space-y-3 relative z-10">
            <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">AI Powered</p>
                <p className="text-[11px] opacity-75">Learn with persistent feedback</p>
              </div>
            </div>

            <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center gap-3">
              <Shield className="w-5 h-5 text-emerald-300" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Curriculum Friendly</p>
                <p className="text-[11px] opacity-75">Somali explanations provided</p>
              </div>
            </div>

            <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center gap-3">
              <img
                className="w-10 h-10 rounded-full object-cover border-2 border-white/40"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop"
                alt="Student portrait"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-xs font-bold">Join 5,000+ Somali learners</p>
                <p className="text-[10px] opacity-75">Growing community of success</p>
              </div>
            </div>
          </div>
        </div>

        {/* Auth form side */}
        <div className="p-6 md:p-10 md:col-span-7 flex flex-col justify-center">
          {message && (
            <div className="bg-blue-50 text-[#1e40af] border border-blue-100 text-xs font-bold p-3.5 rounded-xl mb-6 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{message}</span>
            </div>
          )}

          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-primary w-6 h-6" />
              <span className="text-primary font-black text-xl tracking-tight">Aftah</span>
            </div>
            <h2 className="font-sans text-2xl font-bold text-on-surface">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="font-sans text-sm text-on-surface-variant mt-1 leading-relaxed">
              {isLogin
                ? 'Sign in to return to your English study classes.'
                : 'Sign up to start your custom learning path today.'}
            </p>
          </div>

          {errorStr && (
            <div className="bg-error-container text-on-error-container text-xs font-semibold p-3 rounded-xl mb-4 border border-error/10">
              {errorStr}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
             {/* Full Name (only on Register) */}
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant block" htmlFor="name">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                  <input
                    className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-sans disabled:opacity-60"
                    id="name"
                    type="text"
                    disabled={isLoading}
                    placeholder="Abdirahman Ali"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface-variant block" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                <input
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-sans disabled:opacity-60"
                  id="email"
                  type="email"
                  required
                  disabled={isLoading}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-on-surface-variant block" htmlFor="password">
                  Password
                </label>
                {isLogin && (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => alert("Eray sir-bedelka (Password reset) waxaa lagugu caawin karaa adoo la xiriira maamulka ama dib isaga diiwaangeliya magac cusub!")}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer disabled:opacity-50"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                <input
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-sans disabled:opacity-60"
                  id="password"
                  type="password"
                  required
                  disabled={isLoading}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Confirm Password (only on Register) */}
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface-variant block" htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                  <input
                    className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-sans disabled:opacity-60"
                    id="confirmPassword"
                    type="password"
                    required
                    disabled={isLoading}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Agree Terms Checkbox (Register Only) */}
            {!isLogin && (
              <div className="flex items-start gap-3 py-1.5">
                <input
                  id="terms"
                  type="checkbox"
                  disabled={isLoading}
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-2 transition-all cursor-pointer disabled:opacity-60"
                />
                <label className="text-xs font-medium text-on-surface-variant leading-tight" htmlFor="terms">
                  I agree to the{' '}
                  <span className="text-primary hover:underline font-semibold cursor-pointer">Terms of Service</span>{' '}
                  and{' '}
                  <span className="text-primary hover:underline font-semibold cursor-pointer">Privacy Policy</span>.
                </label>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-primary text-white font-bold text-sm rounded-xl shadow-sm hover:bg-opacity-95 active:scale-98 transition-all flex justify-center items-center gap-2 mt-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{isLoading ? (isLogin ? 'Fadlan sug...' : 'Diiwaangelin...') : (isLogin ? 'Login' : 'Create Account')}</span>
              {!isLoading && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-on-surface-variant font-medium">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                type="button"
                disabled={isLoading}
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorStr('');
                }}
                className="text-primary font-bold hover:underline ml-1.5 cursor-pointer disabled:opacity-50"
              >
                {isLogin ? 'Register' : 'Login'}
              </button>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
