import React from 'react';
import { PookalamEntry, AwardPosition } from '../types';
import { PookalamRenderer } from './PookalamRenderer';
import { ComplexityBadge } from './ComplexityBadge';
import { 
  Trophy, 
  Crown, 
  Sparkles, 
  Code2, 
  Medal, 
  ArrowRight,
  Star
} from 'lucide-react';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface WinnersPodiumProps {
  pookalams: PookalamEntry[];
  onOpen: (pookalam: PookalamEntry) => void;
  isAdmin?: boolean;
  onDesignatePosition?: (id: string, position: AwardPosition) => void;
}

export const WinnersPodium: React.FC<WinnersPodiumProps> = ({
  pookalams,
  onOpen,
  isAdmin,
  onDesignatePosition
}) => {
  const firstPlace = pookalams.find(p => p.position === '1st');
  const secondPlace = pookalams.find(p => p.position === '2nd');
  const thirdPlace = pookalams.find(p => p.position === '3rd');
  const jurySpecial = pookalams.find(p => p.position === 'jury_special');

  const triggerPodiumConfetti = () => {
    sounds.playCelebrationChime();
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#FFD600', '#000000', '#FFFFFF', '#ff70a6', '#70d6ff']
    });
  };

  if (!firstPlace && !secondPlace) {
    return (
      <div className="my-8 p-6 bg-white border-4 border-black neo-shadow rounded-sm text-center">
        <Trophy className="w-12 h-12 mx-auto text-[#FFD600] mb-2" />
        <h3 className="font-syne font-black text-lg text-black uppercase">Podium Standby</h3>
        <p className="text-xs text-stone-600 font-mono-code mt-1">
          {isAdmin 
            ? 'Use the Admin Controls below or card badges to designate the 01 and 02 positions!'
            : 'Judges and Admin are currently evaluating college code submissions. Check back soon for winner announcements!'}
        </p>
      </div>
    );
  }

  return (
    <section className="my-10 relative">
      {/* Section Header with Artistic Flair Neo-Brutalist Badge */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-[#FFD600] border-2 border-black font-mono-code font-black text-xs uppercase tracking-wider rounded-xs neo-shadow-sm mb-2">
            <Crown className="w-3.5 h-3.5 text-[#FFD600]" />
            OFFICIAL CONTEST HALL OF FAME
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-syne text-black tracking-tight flex items-center gap-2 uppercase">
            DESIGNATED WINNERS PODIUM<span className="text-[#FFD600]">.</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-700 font-body mt-1">
            Top algorithmic pookalams selected for extraordinary code complexity, mathematical harmony, and traditional aesthetics.
          </p>
        </div>

        <button
          onClick={triggerPodiumConfetti}
          className="self-start sm:self-auto px-4 py-2 bg-[#FFD600] text-black font-syne font-black text-xs uppercase border-3 border-black neo-shadow rounded-xs hover:bg-yellow-400 hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-black" />
          Celebrate Winners
        </button>
      </div>

      {/* Podium Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        
        {/* 2nd Place Winner (02 POSITION / Left on Desktop) */}
        {secondPlace ? (
          <div className="md:col-span-6 lg:col-span-5 order-2 md:order-1 bg-[#121212] text-white border-4 border-black neo-shadow rounded-sm p-4 sm:p-5 relative transform md:-rotate-1 hover:rotate-0 transition-transform">
            <div className="absolute -top-3 left-4 pushpin z-20" />
            <div className="absolute -top-3.5 right-2 sm:right-4 z-20">
              <span className="px-2.5 sm:px-3 py-1 bg-[#121212] text-white border-2 border-[#FFD600] font-mono-code font-black text-[11px] sm:text-xs uppercase rounded-xs flex items-center gap-1.5 shadow-sm">
                <Medal className="w-3.5 h-3.5 text-[#FFD600]" /> 02 POSITION RUNNER-UP
              </span>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
              <div className="p-2 bg-white border-2 border-black rounded-sm shrink-0">
                <PookalamRenderer
                  pookalam={secondPlace}
                  width={150}
                  height={150}
                  interactive={false}
                />
              </div>

              <div className="text-center sm:text-left flex-1 w-full">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                  <span className="text-[11px] font-mono-code font-bold bg-[#FFD600] text-black px-2 py-0.5 border border-black rounded-xs">
                    {secondPlace.language.toUpperCase()}
                  </span>
                  <ComplexityBadge score={secondPlace.codeComplexity} size="sm" />
                </div>
                <h3 className="font-syne font-black text-base sm:text-lg text-white leading-snug">
                  {secondPlace.title}
                </h3>
                <p className="text-xs text-stone-300 font-mono-code mt-1">
                  Participant: {secondPlace.creator.name}
                </p>
                <p className="text-[11px] text-[#FFD600] font-mono-code">
                  {secondPlace.creator.department}
                </p>

                <button
                  onClick={() => {
                    sounds.playClick();
                    onOpen(secondPlace);
                  }}
                  className="mt-3 px-3.5 py-2.5 min-h-[42px] bg-white text-black font-syne font-black text-xs uppercase rounded-xs border-2 border-black hover:bg-[#FFD600] active:scale-98 transition-all flex items-center justify-center sm:justify-start gap-1.5 w-full sm:w-auto cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Inspect 02 Position Code</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="md:col-span-6 lg:col-span-5 order-2 md:order-1 border-4 border-dashed border-stone-400 rounded-sm p-8 text-center bg-stone-100">
            <span className="text-xs font-mono-code font-bold text-stone-600 uppercase">🥈 02 Position Not Yet Designated</span>
          </div>
        )}

        {/* 1st Place Champion (01 POSITION / Gold Spotlight) */}
        {firstPlace ? (
          <div className="md:col-span-12 lg:col-span-7 order-1 md:order-2 bg-[#FFD600] border-4 border-black neo-shadow-lg rounded-sm p-4 sm:p-6 relative transform md:scale-105 z-10">
            <div className="absolute -top-3 left-4 sm:left-6 pushpin z-20" />
            <div className="absolute -top-3.5 sm:-top-4 right-2 sm:right-6 z-20">
              <span className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 bg-black text-[#FFD600] border-2 border-black neo-shadow-sm font-mono-code font-black text-[11px] sm:text-sm uppercase rounded-xs flex items-center gap-1.5">
                <Crown className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#FFD600] fill-[#FFD600]" />
                01 POSITION CHAMPION
              </span>
            </div>

            <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
              <div className="p-2 sm:p-3 bg-white border-3 border-black rounded-sm neo-shadow-sm shrink-0">
                <PookalamRenderer
                  pookalam={firstPlace}
                  width={170}
                  height={170}
                  interactive={true}
                />
              </div>

              <div className="text-center sm:text-left flex-1 w-full">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5 flex-wrap">
                  <span className="text-xs font-mono-code font-black bg-black text-white px-2.5 py-0.5 border border-black rounded-xs">
                    {firstPlace.language.toUpperCase()} EXPERT
                  </span>
                  <ComplexityBadge score={firstPlace.codeComplexity} size="md" />
                </div>
                
                <h3 className="font-syne font-black text-lg sm:text-2xl text-black leading-tight">
                  {firstPlace.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-black font-bold mt-1">
                  Participant: {firstPlace.creator.name}
                </p>
                <p className="text-[11px] sm:text-xs text-black/80 font-mono-code">
                  {firstPlace.creator.rollNumber} ✦ {firstPlace.creator.department}
                </p>

                <p className="text-xs text-black font-body mt-2 line-clamp-2 font-medium">
                  {firstPlace.description}
                </p>

                <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <button
                    onClick={() => {
                      sounds.playCelebrationChime();
                      onOpen(firstPlace);
                    }}
                    className="w-full sm:w-auto min-h-[44px] px-4 sm:px-5 py-2.5 bg-black text-white font-syne font-black text-xs sm:text-sm uppercase rounded-xs border-2 border-black neo-shadow-sm hover:bg-stone-900 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Code2 className="w-4 h-4 text-[#FFD600]" />
                    <span>Inspect 01 Champion Code &amp; Math</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="md:col-span-12 lg:col-span-7 order-1 md:order-2 border-4 border-dashed border-stone-400 rounded-sm p-8 text-center bg-stone-100">
            <span className="text-xs font-mono-code font-bold text-stone-600 uppercase">🥇 01 Position Not Yet Designated</span>
          </div>
        )}

      </div>
    </section>
  );
};