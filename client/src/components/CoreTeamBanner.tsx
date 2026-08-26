import React from 'react';
import { Sparkles, Users, ArrowRight, Star, Flame, Zap } from 'lucide-react';
import { sounds } from '../utils/audio';

interface CoreTeamBannerProps {
  onNavigateToCoreTeam: () => void;
}

export const CoreTeamBanner: React.FC<CoreTeamBannerProps> = ({ onNavigateToCoreTeam }) => {
  const handleClick = () => {
    sounds.playClick();
    onNavigateToCoreTeam();
  };

  return (
    <section className="mt-8 mb-16 relative">
      {/* Neo-brutalist container with vibrant yellow & purple styling */}
      <div className="bg-[#FFD600] border-4 border-black neo-shadow-lg rounded-sm p-6 sm:p-10 relative overflow-hidden">
        
        {/* Background decorative diagonal pattern & stickers */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:16px_16px]" />
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          
          {/* Left Text and Branding */}
          <div className="text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 bg-black text-white px-3 py-1 text-xs font-mono-code font-black uppercase rounded-xs border-2 border-black mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>CHAPTER ARCHITECTS &bull; BATCH 2026</span>
            </div>
            
            <h3 className="font-syne font-black text-3xl sm:text-4xl lg:text-5xl text-black uppercase tracking-tight leading-none">
              MEET THE TINKERHUB SBCE CORE TEAM
            </h3>
            
            <p className="mt-3 text-xs sm:text-sm text-stone-900 font-body font-medium leading-relaxed">
              Discover the minds behind the Code Pookalam Exhibition, hackathons, and technical initiatives at Sree Buddha College of Engineering.
            </p>
          </div>

          {/* Right Call-to-Action with Pointing Animated Arrows */}
          <div className="relative flex flex-col items-center justify-center p-4">
            
            {/* Playful Animated Floating Directional Arrows */}
            {/* Top-Left Arrow */}
            <div className="absolute -top-6 -left-6 hidden sm:flex items-center gap-1 font-mono-code font-black text-xs bg-black text-[#FFD600] px-2.5 py-1 rounded-xs border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-bounce rotate-[-12deg] z-20">
              <span>CLICK HERE</span>
              <span className="text-sm">↘</span>
            </div>

            {/* Top-Right Arrow */}
            <div className="absolute -top-7 -right-6 hidden sm:flex items-center gap-1 font-mono-code font-black text-xs bg-[#9333EA] text-white px-2.5 py-1 rounded-xs border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-pulse rotate-[15deg] z-20">
              <span className="text-sm">↙</span>
              <span>2026 TEAM</span>
            </div>

            {/* Bottom-Left Arrow */}
            <div className="absolute -bottom-6 -left-8 hidden md:flex items-center gap-1 font-mono-code font-black text-xs bg-white text-black px-2.5 py-1 rounded-xs border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rotate-[8deg] z-20">
              <span>MEET &apos;EM</span>
              <span className="text-sm">↗</span>
            </div>

            {/* Bottom-Right Arrow */}
            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-1 font-mono-code font-black text-xs bg-[#FF2E93] text-white px-2.5 py-1 rounded-xs border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-bounce rotate-[-10deg] z-20">
              <span className="text-sm">↖</span>
              <span>INSPECT</span>
            </div>

            {/* Big Interactive Button */}
            <button
              id="core-team-mega-banner-btn"
              onClick={handleClick}
              className="relative group px-8 sm:px-10 py-5 bg-black hover:bg-stone-900 text-white font-syne font-black text-base sm:text-lg uppercase border-4 border-black neo-shadow-lg rounded-sm cursor-pointer transition-transform hover:-translate-y-1 hover:scale-105 active:translate-y-0 active:scale-100 flex items-center gap-3"
            >
              <Users className="w-6 h-6 text-[#FFD600] group-hover:rotate-12 transition-transform" />
              <span>MEET CORE TEAM 2026</span>
              <ArrowRight className="w-6 h-6 text-[#FFD600] group-hover:translate-x-1 transition-transform" />
            </button>

          </div>

        </div>

        {/* Quick Preview Avatar Avatars Row */}
        <div className="mt-8 pt-6 border-t-2 border-black/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code font-bold text-black relative z-10">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="bg-black text-[#FFD600] px-2 py-0.5 border border-black">6 CORE ARCHITECTS</span>
            <span>&bull;</span>
            <span>ANJALI S PILLAI (Campus Lead)</span>
            <span>&bull;</span>
            <span>AMAL KAKKAT (Learning)</span>
            <span>&bull;</span>
            <span>SAURAV S (Outreach)</span>
            <span>&bull;</span>
            <span>ADITHYA S (WIT)</span>
            <span>&bull;</span>
            <span>PARTHIV R &amp; JITHU BIJU (Head Coords)</span>
          </div>

          <button
            onClick={handleClick}
            className="text-black font-syne font-black underline uppercase hover:text-stone-800 cursor-pointer flex items-center gap-1"
          >
            <span>Explore Details &amp; Roles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
