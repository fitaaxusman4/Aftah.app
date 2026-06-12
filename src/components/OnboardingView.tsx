import React, { useState } from 'react';
import { ArrowRight, BookOpen, MessageSquare, Award } from 'lucide-react';

interface OnboardingViewProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function OnboardingView({ onNext, onSkip }: OnboardingViewProps) {
  const [slide, setStep] = useState(0);

  const slides = [
    {
      title: 'Learn English Easily',
      translation: 'Baro Ingiriisiga si fudud',
      desc: 'The fastest way to master English conversations, tailored specifically for Somali learners.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop',
      icon: <BookOpen className="w-12 h-12 text-primary" />,
    },
    {
      title: 'Practice with AI Teacher',
      translation: 'La sheekeyso Macallin AI',
      desc: 'Speak freely with our helpful AI tutor who explains complex grammar and concepts in Somali.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop',
      icon: <MessageSquare className="w-12 h-12 text-tertiary" />,
    },
    {
      title: 'Achieve Your Weekly Goals',
      translation: 'Gaadh yoolalka barashada',
      desc: 'Earn experience points, build safe study habits, and unlock rewarding achievements step by step.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop',
      icon: <Award className="w-12 h-12 text-primary-container" />,
    }
  ];

  const current = slides[slide];

  const handleNext = () => {
    if (slide < slides.length - 1) {
      setStep(slide + 1);
    } else {
      onNext();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 py-8 max-w-lg mx-auto w-full">
      {/* Immersive Photo Frame */}
      <div className="relative w-full max-w-xs md:max-w-sm aspect-square mb-8 flex items-center justify-center rounded-2xl overflow-hidden shadow-md group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent z-10"></div>
        <img
          className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          src={current.image}
          alt={current.title}
          referrerPolicy="no-referrer"
        />
        
        {/* Floating Accent Icon */}
        <div className="absolute z-20 top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg animate-[float_4s_ease-in-out_infinite]">
          {current.icon}
        </div>

        <div className="absolute bottom-4 left-4 right-4 z-20 text-white-90">
          <div className="text-white text-xs font-bold tracking-wider uppercase bg-primary/80 backdrop-blur-sm px-2.5 py-1 rounded-full w-fit">
            AFTAH LEARNING
          </div>
        </div>
      </div>

      {/* Structured Card Content */}
      <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl w-full text-center space-y-4 shadow-sm">
        <div className="space-y-1">
          <h2 className="font-sans text-2xl font-bold text-on-surface">
            {current.title}
          </h2>
          <h3 className="font-sans text-lg font-bold text-primary">
            {current.translation}
          </h3>
        </div>

        <p className="font-sans text-sm text-on-surface-variant max-w-sm mx-auto leading-relaxed">
          {current.desc}
        </p>

        <div className="pt-4 flex flex-col gap-2">
          <button
            onClick={handleNext}
            className="w-full bg-primary hover:bg-opacity-95 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 active:scale-98 shadow-sm flex items-center justify-center gap-2 hover:gap-3 cursor-pointer"
          >
            <span>{slide === slides.length - 1 ? 'Get Started' : 'Next'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onSkip}
            className="text-on-surface-variant text-sm font-semibold hover:text-primary transition-colors py-2 cursor-pointer"
          >
            Skip for now
          </button>
        </div>
      </div>

      {/* Progress Page Dots */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {slides.map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === slide ? 'w-6 bg-primary' : 'w-2 bg-outline-variant'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
