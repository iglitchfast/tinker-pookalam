import React from 'react';
import { Sparkles, Terminal, Code2, Heart, Award, ArrowDown, ShieldCheck, Flame } from 'lucide-react';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface HeroSectionProps {
  totalCount: number;
  totalLoc: number;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  onScrollToGallery: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  totalCount,
  totalLoc,
  isAdmin,
  onOpenAdmin,
  onScrollToGallery
}) => {
  const triggerKeralaConfetti = () => {
    sounds.playChendaBeat();
    confetti({
      particleCount: 70,
      spread: 70,
      colors: ['#FFD600', '#000000', '#FFFFFF', '#ff70a6', '#70d6ff']
    });
  };

  return (
    <section className="relative pt-8 pb-14 overflow-hidden bg-grid-pattern bg-white border-b-4 border-black">
      {/* Geometric Pixel Floating Squares */}
      <div className="absolute top-10 left-12 w-4 h-4 bg-[#FFD600] border-2 border-black transform rotate-12 hidden md:block" />
      <div className="absolute top-28 right-16 w-5 h-5 bg-black border-2 border-[#FFD600] transform -rotate-6 hidden md:block" />
      <div className="absolute bottom-16 left-24 w-4 h-4 bg-[#FFD600] border-2 border-black transform rotate-45 hidden md:block" />
      <div className="absolute top-44 left-1/4 w-3 h-3 bg-[#121212] border border-[#FFD600] hidden lg:block" />

      {/* Pinned Paper Badges (Artistic Flair Neo-Brutalist) */}
      <div className="hidden xl:block absolute left-4 top-16 w-56 bg-white border-4 border-black p-4 neo-shadow rounded-sm transform -rotate-3 hover:rotate-0 transition-transform">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 pushpin z-20" />
        <div className="text-center">
          <span className="font-syne font-black text-sm uppercase tracking-wider block text-black">
            SBCE CURATION
          </span>
          <p className="text-[10px] text-stone-600 font-mono-code uppercase mt-0.5">
            Sree Buddha College of Engg
          </p>
          <div className="w-14 h-14 bg-[#FFD600] mx-auto my-2 border-2 border-black flex items-center justify-center font-black text-black text-xl font-mono-code neo-shadow-sm">
            01
          </div>
          <span className="text-[11px] font-mono-code font-bold bg-black text-[#FFD600] px-2 py-0.5 rounded-xs border border-black inline-block">
            TinkerHub SBCE Chapter
          </span>
        </div>
      </div>

      <div className="hidden xl:block absolute right-4 top-16 w-56 bg-white border-4 border-black p-4 neo-shadow rounded-sm transform rotate-3 hover:rotate-0 transition-transform">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 pushpin z-20" />
        <div className="text-center">
          <span className="font-syne font-black text-sm uppercase tracking-wider block text-black">
            SBCE ONAM 2026
          </span>
          <p className="text-[10px] text-stone-600 font-mono-code uppercase mt-0.5">
            SBCE Code Sprint &amp; Fest
          </p>
          <div className="w-14 h-14 bg-black text-[#FFD600] mx-auto my-2 border-2 border-black flex items-center justify-center font-black text-xl font-mono-code neo-shadow-sm">
            02
          </div>
          <span className="text-[11px] font-mono-code font-bold bg-[#FFD600] text-black px-2 py-0.5 rounded-xs border border-black inline-block">
            SBCE Polar Math Lab
          </span>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        
        {/* Eyebrow Capsule in Electric Yellow & Black */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-[#FFD600] border-2 border-black rounded-xs neo-shadow-sm mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFD600] animate-ping" />
          <span className="font-mono-code font-black text-xs uppercase tracking-widest">
            SBCE CAMPUS ✦ THE SPACE BETWEEN MATH &amp; CULTURE
          </span>
        </div>

        {/* Big Bold Typographic Headline */}
        <div className="relative my-2 select-none">
          <h1 className="font-syne text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-black flex items-center justify-center gap-1.5 sm:gap-4 flex-wrap leading-tight uppercase">
            <span>CODE</span>
            <span className="text-[#FFD600] bg-black px-2.5 sm:px-4 py-0.5 sm:py-1.5 border-2 sm:border-3 border-black neo-shadow-xs sm:neo-shadow-sm transform -rotate-3 hover:rotate-0 transition-transform inline-block font-mono-code text-2xl sm:text-4xl md:text-6xl">
              A
            </span>
            <span>POOKALAM<span className="text-[#FFD600]">.</span></span>
          </h1>
          <div className="font-pixel text-base sm:text-2xl md:text-3xl text-stone-800 tracking-wider sm:tracking-widest mt-2 uppercase font-bold">
            SBCE COLLEGE EXHIBITION &amp; CURATION
          </div>
        </div>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-xs sm:text-base text-stone-800 font-body mt-3 sm:mt-4 leading-relaxed font-medium px-1">
          A dedicated Sree Buddha College of Engineering (SBCE) showcase of code-crafted floral pookalams. Browse student creations from all SBCE departments, 
          inspect algorithmic geometry, check code complexity star ratings, and view official 1st and 2nd place designated winners.
        </p>

        {/* Artistic Flair Community Impact Box */}
        <div className="my-6 sm:my-8 max-w-2xl mx-auto bg-white border-3 sm:border-4 border-black p-4 sm:p-6 neo-shadow rounded-sm relative">
          <div className="absolute -top-3 left-4 sm:left-6 pushpin z-20" />
          <div className="absolute -top-3 right-4 sm:right-6 pushpin z-20" />
          
          <div className="text-xs sm:text-base font-bold font-syne text-black leading-relaxed space-y-2 sm:space-y-3">
            <p className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-2">
              <span className="uppercase">EXPLORING AN SBCE CAMPUS COMMUNITY OF</span>
              <span className="font-mono-code font-black text-base sm:text-xl text-black bg-[#FFD600] px-2 py-0.5 border-2 border-black rounded-xs inline-block">
                {totalCount * 150}+
              </span>
              <span className="bg-black text-[#FFD600] text-[11px] sm:text-xs uppercase px-2 py-0.5 sm:py-1 border-2 border-black font-mono-code font-black inline-block">
                SBCE CAMPUS MAKERS
              </span>
            </p>

            <p className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-2">
              <span className="uppercase">WITH OVER</span>
              <span className="font-mono-code font-black text-base sm:text-xl text-black bg-[#FFD600] px-2 py-0.5 border-2 border-black rounded-xs inline-block">
                {totalCount}
              </span>
              <span className="bg-black text-white text-[11px] sm:text-xs uppercase px-2 py-0.5 sm:py-1 border-2 border-black font-mono-code font-bold inline-block">
                SBCE POOKALAMS
              </span>
              <span className="uppercase">ACROSS</span>
              <span className="font-mono-code font-black text-base sm:text-xl text-black bg-[#FFD600] px-2 py-0.5 border-2 border-black rounded-xs inline-block">
                {totalLoc}+
              </span>
              <span className="bg-black text-[#FFD600] text-[11px] sm:text-xs uppercase px-2 py-0.5 sm:py-1 border-2 border-black font-mono-code font-bold inline-block">
                LINES OF CODE
              </span>
            </p>
          </div>

          <p className="text-[10px] sm:text-[11px] text-stone-600 font-mono-code mt-3 pt-2.5 sm:pt-3 border-t-2 border-stone-200 uppercase font-bold">
            Registered Under TinkerHub SBCE Campus Chapter ✦ Sree Buddha College of Engineering
          </p>
        </div>

        {/* Action Buttons (Artistic Flair Brutalist Style with full touch target size on mobile) */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-col sm:flex-row w-full max-w-md sm:max-w-none mx-auto">
          <button
            onClick={() => {
              sounds.playClick();
              onScrollToGallery();
            }}
            className="w-full sm:w-auto min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 bg-[#FFD600] text-black font-syne font-black text-xs sm:text-sm uppercase rounded-xs border-3 border-black neo-shadow hover:bg-yellow-400 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Code2 className="w-4 h-4" />
            <span>Explore Code Gallery</span>
            <ArrowDown className="w-4 h-4" />
          </button>

          <button
            onClick={triggerKeralaConfetti}
            className="w-full sm:w-auto min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-black font-syne font-black text-xs sm:text-sm uppercase rounded-xs border-3 border-black neo-shadow hover:bg-[#FFD600] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Chenda Beats Burst</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              onOpenAdmin();
            }}
            className="w-full sm:w-auto min-h-[46px] px-5 sm:px-6 py-2.5 sm:py-3 bg-black text-[#FFD600] font-syne font-black text-xs sm:text-sm uppercase rounded-xs border-3 border-black neo-shadow hover:bg-stone-900 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#FFD600]" />
            <span>{isAdmin ? 'Admin Portal (Active)' : 'Admin Key & Curation'}</span>
          </button>
        </div>

      </div>
    </section>
  );
};

