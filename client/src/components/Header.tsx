import React, { useState, useEffect } from 'react';
import { MarqueeTape } from './MarqueeTape';
import { 
  Volume2, 
  VolumeX, 
  Lock, 
  Unlock,
  Users
} from 'lucide-react';
import { sounds } from '../utils/audio';

interface HeaderProps {
  isAdmin: boolean;
  onOpenAdmin: () => void;
  activeFilter?: string;
  setActiveFilter?: (filter: string) => void;
  pookalamCount?: number;
  currentView?: 'gallery' | 'core_team';
  onNavigateToCoreTeam?: () => void;
  onNavigateToGallery?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isAdmin,
  onOpenAdmin,
  currentView = 'gallery',
  onNavigateToCoreTeam,
  onNavigateToGallery
}) => {
  const [muted, setMuted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsScrolled(offset > 45);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const nextState = !muted;
    setMuted(nextState);
    sounds.setMuted(nextState);
    if (!nextState) sounds.playClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b-4 border-black transition-all duration-300">
      {/* Top Slanted Marquee Banner (Collapses smoothly when scrolling down) */}
      <div 
        className={`relative z-30 overflow-hidden transition-all duration-300 ease-in-out ${
          isScrolled ? 'max-h-0 opacity-0 -mt-0 -mb-0' : 'max-h-16 opacity-100 -mt-1 -mb-1'
        }`}
      >
        <MarqueeTape
          text={[
            'TINKERHUB SBCE CAMPUS CHAPTER',
            'SREE BUDDHA COLLEGE OF ENGINEERING',
            'ONAM CODE SPRINT 2026',
            'OFFICIAL 01 & 02 WINNER PODIUM',
            'ARTISTIC FLAIR & COMPUTATIONAL ART',
            'THE SPACE BETWEEN MATH & CULTURE',
            '100% VERIFIED CAMPUS MAKERS'
          ]}
          bgColor="bg-[#FFD600]"
          textColor="text-black font-black"
          angle={-0.8}
        />
      </div>

      {/* Main Nav Bar (Transitions smoothly between grand banner and compact sticky bar) */}
      <div 
        className={`bg-[#FFD600] border-b-4 border-black px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 ${
          isScrolled ? 'py-2 sm:py-2.5 shadow-md' : 'py-3 sm:py-4'
        }`}
      >
        
        {/* Brand / Logo - Auto scales on scroll */}
        <div 
          id="header-brand-logo"
          onClick={() => {
            sounds.playClick();
            if (onNavigateToGallery) onNavigateToGallery();
          }}
          className={`flex items-center cursor-pointer group flex-1 min-w-0 transition-all duration-300 ${
            isScrolled ? 'gap-2 sm:gap-3.5' : 'gap-2.5 sm:gap-4'
          }`}
        >
          {/* TinkerHub Badge */}
          <div className="flex flex-col items-center gap-0.5 shrink-0 transition-all duration-300">
            <div 
              className={`bg-black text-[#FFD600] font-black border-2 sm:border-3 border-black neo-shadow-xs flex items-center justify-center cursor-pointer select-none group-hover:rotate-0 transition-all duration-300 ${
                isScrolled 
                  ? 'px-1.5 py-0.5 rotate-[-1deg]' 
                  : 'px-2.5 sm:px-3.5 py-1 sm:py-1.5 rotate-[-2deg]'
              }`}
            >
              <span 
                className={`font-syne font-black tracking-wider uppercase leading-none transition-all duration-300 ${
                  isScrolled ? 'text-[11px] sm:text-sm md:text-base' : 'text-base sm:text-2xl md:text-3xl'
                }`}
              >
                TINKER
              </span>
            </div>
            <div 
              className={`bg-[#FFD600] text-black font-black border border-black flex items-center justify-center cursor-pointer select-none group-hover:rotate-0 transition-all duration-300 ${
                isScrolled 
                  ? 'px-1 py-0 rotate-[1deg] -mt-1' 
                  : 'px-2 sm:px-3 py-0.5 rotate-[1.5deg] -mt-1 sm:-mt-1.5'
              }`}
            >
              <span 
                className={`font-syne font-black uppercase leading-none transition-all duration-300 ${
                  isScrolled ? 'text-[7px] sm:text-[9px] tracking-[0.15em]' : 'text-[9px] sm:text-sm tracking-[0.2em]'
                }`}
              >
                HUB
              </span>
            </div>
          </div>

          {/* Header Title & Subtitle */}
          <div className="flex flex-col justify-center min-w-0 transition-all duration-300">
            <h1 
              id="header-portal-title"
              className={`font-black tracking-tight text-black uppercase leading-tight font-syne origin-left transition-all duration-300 ease-out group-hover:text-stone-900 truncate ${
                isScrolled 
                  ? 'text-xs sm:text-lg md:text-xl lg:text-2xl' 
                  : 'text-sm sm:text-2xl md:text-4xl lg:text-5xl'
              }`}
            >
              SBCE POOKALAM PORTAL
            </h1>
            
            {/* Subtitle & Badge (Hidden in compact scrolled mode) */}
            <div 
              className={`flex items-center gap-1.5 sm:gap-2 overflow-hidden transition-all duration-300 ${
                isScrolled ? 'max-h-0 opacity-0 mt-0' : 'max-h-8 opacity-100 mt-0.5 sm:mt-1'
              }`}
            >
              <span className="text-[9px] sm:text-xs font-mono-code font-extrabold uppercase tracking-wider text-black/85 truncate">
                SBCE CAMPUS ✦ ONAM 2026
              </span>
              <span className="hidden md:inline-block bg-black text-[#FFD600] font-mono-code font-black text-[10px] px-2 py-0.5 border border-black rounded-xs uppercase">
                OFFICIAL EDITION
              </span>
            </div>
          </div>
        </div>

        {/* Right Tools: Core Team Link, Audio & Admin Access */}
        <div className={`flex items-center shrink-0 transition-all duration-300 ${isScrolled ? 'gap-1.5 sm:gap-2.5' : 'gap-1.5 sm:gap-3'}`}>
          
          {/* Core Team Page Button */}
          {onNavigateToCoreTeam && (
            <button
              id="header-nav-core-team"
              onClick={() => {
                sounds.playClick();
                if (currentView === 'core_team' && onNavigateToGallery) {
                  onNavigateToGallery();
                } else {
                  onNavigateToCoreTeam();
                }
              }}
              className={`font-mono-code font-black uppercase tracking-wider border-2 border-black neo-shadow-xs flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer min-h-[38px] sm:min-h-[44px] ${
                isScrolled ? 'px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs' : 'px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm'
              } ${
                currentView === 'core_team'
                  ? 'bg-black text-[#FFD600]'
                  : 'bg-white text-black hover:bg-black hover:text-[#FFD600]'
              }`}
              title="View TinkerHub SBCE Core Team 2026"
            >
              <Users className={isScrolled ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
              <span className="hidden md:inline">CORE TEAM &apos;26</span>
              <span className="md:hidden text-[10px] sm:text-xs">TEAM</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            id="header-sound-toggle"
            onClick={toggleSound}
            className={`bg-white hover:bg-stone-100 border-2 border-black neo-shadow-xs rounded-xs text-black transition-all cursor-pointer flex items-center justify-center min-h-[38px] min-w-[38px] sm:min-h-[44px] sm:min-w-[44px] ${
              isScrolled ? 'p-1.5 sm:p-2' : 'p-2 sm:p-2.5'
            }`}
            title={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {muted ? (
              <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-stone-500" />
            ) : (
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-black animate-pulse" />
            )}
          </button>

          {/* Admin Mode Badge & Button */}
          <button
            id="header-admin-btn"
            onClick={() => {
              sounds.playClick();
              onOpenAdmin();
            }}
            className={`font-mono-code font-bold uppercase tracking-wider border-2 border-black neo-shadow-xs flex items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer min-h-[38px] sm:min-h-[44px] ${
              isScrolled ? 'px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs' : 'px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm'
            } ${
              isAdmin
                ? 'bg-black text-[#FFD600] hover:bg-stone-900'
                : 'bg-white text-black hover:bg-black hover:text-white'
            }`}
            title={isAdmin ? 'Admin Mode Active' : 'Open Admin Panel'}
          >
            {isAdmin ? (
              <>
                <Unlock className="w-3.5 h-3.5 text-[#FFD600]" />
                <span className="hidden md:inline">ADMIN (ACTIVE)</span>
                <span className="md:hidden text-[10px] sm:text-xs">ADMIN</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden md:inline">ADMIN MODE</span>
                <span className="md:hidden text-[10px] sm:text-xs">ADMIN</span>
              </>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};

