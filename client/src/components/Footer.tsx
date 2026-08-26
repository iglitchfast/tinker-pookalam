import React from 'react';
import { MarqueeTape } from './MarqueeTape';
import { Sparkles, Heart, Code2, ShieldCheck, Github, Instagram, Terminal, Users, Music, Lock, Sliders } from 'lucide-react';
import { sounds } from '../utils/audio';

interface FooterProps {
  onOpenAdmin: () => void;
  isAdmin: boolean;
  onNavigateToCoreTeam?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin, isAdmin, onNavigateToCoreTeam }) => {
  const [isPlayingBeat, setIsPlayingBeat] = React.useState(false);

  const handlePlayChenda = () => {
    setIsPlayingBeat(true);
    sounds.playChendaBeat();
    setTimeout(() => {
      setIsPlayingBeat(false);
    }, 3400);
  };

  return (
    <footer className="mt-20 border-t-4 border-black bg-white relative">
      {/* Bottom Slanted Electric Yellow Marquee Tape */}
      <div className="relative -mt-3.5 z-20">
        <MarqueeTape
          text={[
            'BE KIND',
            'TINKERHUB SBCE CHAPTER',
            'EMPOWERING 100+ MAKERS',
            '350+ COMPLETED PROJECTS',
            'KERALA TECH ECOSYSTEM',
            'HAPPY ONAM TO ALL CODERS',
            'CELEBRATING MATHEMATICS & CULTURE',
            'ARTISTIC FLAIR EDITION'
          ]}
          bgColor="bg-[#FFD600]"
          textColor="text-black font-black"
          angle={0.8}
          direction="right"
        />
      </div>

      {/* Gingham Pattern Section */}
      <div className="bg-gingham py-12 px-4 border-b-3 border-black">
        <div className="max-w-4xl mx-auto bg-white border-4 border-black p-6 sm:p-8 neo-shadow-lg rounded-sm text-center transform rotate-[-0.3deg]">
          <div className="inline-block pushpin mb-3" />
          
          <h3 className="font-syne font-black text-2xl sm:text-3xl text-black tracking-tight uppercase">
            BE KIND. STAY CURIOUS. KEEP TINKERING AT SBCE.
          </h3>
          
          <p className="text-xs sm:text-sm text-stone-700 font-body max-w-xl mx-auto mt-2 leading-relaxed font-medium">
            The TinkerHub SBCE Campus Chapter Code Pookalam Exhibition at Sree Buddha College of Engineering bridges Kerala&apos;s cultural heritage with 
            modern computer science, computational geometry, and algorithmic art.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
            {onNavigateToCoreTeam && (
              <button
                id="footer-core-team-btn"
                onClick={() => {
                  sounds.playClick();
                  onNavigateToCoreTeam();
                }}
                className="px-5 py-2.5 bg-black text-white hover:bg-stone-800 font-mono-code font-black text-xs uppercase border-2 border-black neo-shadow-sm rounded-xs hover:scale-105 transition-transform cursor-pointer flex items-center gap-2"
              >
                <Users className="w-3.5 h-3.5 text-[#FFD600]" />
                <span>Meet Core Team 2026</span>
              </button>
            )}

            <button
              id="footer-play-chenda-btn"
              onClick={handlePlayChenda}
              className={`px-5 py-2.5 font-mono-code font-black text-xs uppercase border-2 border-black neo-shadow-sm rounded-xs hover:scale-105 transition-all cursor-pointer flex items-center gap-2 ${
                isPlayingBeat 
                  ? 'bg-[#FFD600] text-black ring-2 ring-black animate-pulse' 
                  : 'bg-white text-black hover:bg-stone-100'
              }`}
            >
              <Music className={`w-3.5 h-3.5 text-black ${isPlayingBeat ? 'animate-spin' : ''}`} />
              <span>{isPlayingBeat ? 'Playing Melam Climax...' : 'Play Chenda Beat'}</span>
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                onOpenAdmin();
              }}
              className="px-5 py-2.5 bg-[#FFD600] text-black hover:bg-yellow-400 font-mono-code font-black text-xs uppercase border-2 border-black neo-shadow-sm rounded-xs hover:scale-105 transition-transform cursor-pointer flex items-center gap-2"
            >
              {isAdmin ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-black" />
                  <span>Curator Studio Online</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-black" />
                  <span>Admin Passcode Panel</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Copyright & Developer Credits Bar */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-xs font-mono-code text-black font-bold gap-4">
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span className="font-black text-black uppercase bg-[#FFD600] px-2.5 py-1 border-2 border-black neo-shadow-xs rounded-xs">
            TinkerHub SBCE Chapter
          </span>
          <span>✦</span>
          <span className="text-stone-700">Sree Buddha College of Engineering</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span className="text-stone-700 font-bold">Dev Credits:</span>
          <div className="inline-flex items-center gap-2 bg-black text-white px-3 py-1.5 border-2 border-black neo-shadow-sm rounded-xs font-mono-code font-black text-xs">
            <Terminal className="w-3.5 h-3.5 text-[#FFD600] animate-pulse" />
            <span className="text-[#FFD600] tracking-wide">Amal Kakkat</span>
            <span className="text-stone-600 font-normal">|</span>
            <a
              id="footer-github-amal"
              href="https://github.com/iglitchfast"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-[#FFD600] bg-stone-900 hover:bg-stone-800 px-2 py-0.5 border border-stone-700 rounded-xs transition-colors group cursor-pointer"
              title="Amal Kakkat on GitHub"
            >
              <Github className="w-3 h-3 group-hover:rotate-12 transition-transform" />
              <span>GitHub</span>
            </a>
            <span className="text-stone-600 font-normal">✦</span>
            <a
              id="footer-insta-amal"
              href="https://www.instagram.com/xerophyte__"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#ff70a6] hover:text-white bg-stone-900 hover:bg-stone-800 px-2 py-0.5 border border-stone-700 rounded-xs transition-colors group cursor-pointer"
              title="Amal Kakkat on Instagram"
            >
              <Instagram className="w-3 h-3 group-hover:scale-110 transition-transform" />
              <span>@xerophyte__</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

