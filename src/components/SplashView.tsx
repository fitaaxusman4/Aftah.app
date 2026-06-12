import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SplashViewProps {
  onComplete: () => void;
}

export default function SplashView({ onComplete }: SplashViewProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 4;
      });
    }, 60);

    const timeout = setTimeout(() => {
      onComplete();
    }, 2200);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[85vh] text-center px-6 overflow-hidden">
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-primary/10 rounded-full blur-[90px] opacity-75"></div>
      </div>

      <div className="flex flex-col items-center animate-[fadeInScale_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]">
        {/* Animated Main Logo Accent Block */}
        <div className="mb-6 animate-[float_4s_ease-in-out_infinite] cursor-pointer" onClick={onComplete}>
          <div className="w-20 h-20 bg-primary-container rounded-2xl flex items-center justify-center shadow-lg transform transition-transform hover:scale-105 active:scale-95 duration-200">
            <Sparkles className="text-white w-12 h-12" />
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="font-sans text-4xl md:text-5xl font-extrabold text-primary tracking-tight mb-2 selection:bg-primary-container/20">
          Aftah
        </h1>

        {/* Tagline */}
        <p className="font-sans text-base text-on-surface-variant font-medium max-w-[260px] leading-relaxed">
          Learn English with Confidence
        </p>

        {/* Somali Translator Text */}
        <p className="text-xs text-primary/70 font-semibold tracking-wider uppercase mt-1">
          Baro Ingiriisiga si fudud
        </p>
      </div>

      {/* Loading Indicator */}
      <div className="mt-12 w-48 h-1.5 bg-surface-container-low rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-6 opacity-40 text-xs font-medium tracking-wide">
        English for Somalia • Empowerment
      </div>
    </div>
  );
}
