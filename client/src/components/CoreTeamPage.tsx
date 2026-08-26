import React, { useState } from 'react';
import { 
  Users, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Github, 
  Instagram, 
  Linkedin, 
  Mail, 
  Flame
} from 'lucide-react';
import { coreTeamMembers } from '../data/coreTeamData';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface CoreTeamPageProps {
  onBackToGallery: () => void;
}

export const CoreTeamPage: React.FC<CoreTeamPageProps> = ({ onBackToGallery }) => {
  const [cheerCount, setCheerCount] = useState<number>(142);

  const handleCheer = () => {
    sounds.playCheer();
    setCheerCount(prev => prev + 1);
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="min-h-screen bg-[#f9f9f8] text-[#121212] font-body selection:bg-[#FFD600] selection:text-black">
      
      {/* Top Sticky Navigation Bar */}
      <div className="sticky top-0 z-40 bg-white border-b-4 border-black px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          <button
            onClick={() => {
              sounds.playClick();
              onBackToGallery();
            }}
            className="px-4 py-2 bg-white hover:bg-black text-black hover:text-white border-2 border-black neo-shadow-sm rounded-xs font-mono-code font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>BACK TO POOKALAM GALLERY</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline font-mono-code text-xs font-black uppercase text-stone-600">
              TINKERHUB SBCE CHAPTER
            </span>
            <span className="bg-[#FFD600] text-black font-mono-code font-black text-xs px-2.5 py-1 border-2 border-black neo-shadow-xs rounded-xs">
              CORE 2026
            </span>
          </div>

        </div>
      </div>

      {/* Main Core Team Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* Page Hero Banner */}
        <div className="relative bg-[#FFD600] border-3 sm:border-4 border-black neo-shadow rounded-sm p-4 sm:p-10 mb-8 sm:mb-12 overflow-hidden">
          
          {/* Corner Pushpins */}
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 pushpin z-20" />
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 pushpin z-20" />

          {/* Background Motif */}
          <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 bg-black text-[#FFD600] rounded-xs border-2 border-black neo-shadow-xs mb-3 sm:mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="font-mono-code font-black text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest">
                SREE BUDDHA COLLEGE OF ENGINEERING
              </span>
            </div>

            <h1 className="font-syne font-black text-3xl sm:text-5xl md:text-6xl text-black uppercase tracking-tight leading-tight mb-3 sm:mb-4">
              CORE TEAM <span className="underline decoration-black decoration-wavy decoration-2">2026</span>
            </h1>

            <p className="font-body text-stone-900 text-xs sm:text-base font-medium max-w-2xl mx-auto leading-relaxed px-1">
              Meet the minds behind TinkerHub SBCE. From peer learning and algorithmic workshops to hackathons and community outreach, meet the student leaders shaping tech culture on campus.
            </p>

            {/* Quick Action Bar */}
            <div className="mt-6 sm:mt-8 flex items-center justify-center">
              <button
                onClick={handleCheer}
                className="w-full sm:w-auto px-6 py-3 min-h-[46px] bg-black hover:bg-stone-900 active:scale-98 text-white font-syne font-black text-xs sm:text-sm uppercase tracking-wider rounded-xs border-2 border-black neo-shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Flame className="w-4 h-4 text-[#FFD600] animate-pulse" />
                <span>CHEER THE TEAM ({cheerCount})</span>
              </button>
            </div>

          </div>
        </div>

        {/* Reference Image Match: Clean List / Card View Styled Like The Poster */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6 pb-2 border-b-3 border-black">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-black" />
              <h2 className="font-syne font-black text-xl sm:text-2xl uppercase tracking-tight text-black">
                OFFICIAL APPOINTMENTS ✦ 2026 TENURE
              </h2>
            </div>
            <span className="font-mono-code font-black text-xs bg-black text-[#FFD600] px-2.5 py-1 border border-black rounded-xs">
              TINKERHUB FOUNDATION CHAPTER
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {coreTeamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white border-4 border-black neo-shadow rounded-sm p-6 flex flex-col justify-between relative group hover:-translate-y-1 hover:neo-shadow-lg transition-all"
              >
                {/* Pushpin decor */}
                <div className="absolute -top-3 right-6 pushpin z-10" />

                <div>
                  {/* Top Avatar & Name Header with pixel-perfect row baselines */}
                  <div className="flex items-start gap-4 mb-4">
                    {/* Avatar Container with Ring & top-focused crop */}
                    <div className="relative shrink-0 pt-0">
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover object-top border-3 border-black neo-shadow-xs bg-stone-100"
                        referrerPolicy="no-referrer"
                      />
                      {member.verified && (
                        <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-1 border-2 border-white shadow-sm" title="Verified Campus Lead">
                          <CheckCircle2 className="w-3.5 h-3.5 fill-white text-blue-500" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center gap-1.5 min-h-[1.75rem]">
                        <h3 className="font-syne font-black text-base sm:text-lg text-black tracking-tight uppercase leading-snug break-words">
                          {member.name}
                        </h3>
                        {member.verified && (
                          <span className="inline-flex items-center justify-center shrink-0 w-4 h-4 bg-[#1DA1F2] rounded-full text-white text-[9px] font-black leading-none select-none" title="Verified Core Lead">
                            ✓
                          </span>
                        )}
                      </div>

                      {/* Lavender Pill Role Badge matching the exact poster style */}
                      <div className="mt-1.5 h-7 flex items-center">
                        <span className="inline-block px-3 py-0.5 bg-[#F3E8FF] text-[#9333EA] border border-[#E9D5FF] rounded-full text-xs font-syne font-bold uppercase tracking-wider neo-shadow-xs whitespace-nowrap">
                          {member.role}
                        </span>
                      </div>

                      <div className="h-9 mt-1 flex items-center">
                        <p className="text-[11px] font-mono-code font-bold text-stone-600 uppercase leading-snug line-clamp-2">
                          {member.department}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bio & Quote with uniform height */}
                  <div className="bg-stone-50 border-2 border-stone-200 rounded-xs p-3 my-3 h-18 flex items-center">
                    <p className="text-xs font-body text-stone-800 leading-relaxed font-medium italic line-clamp-2">
                      &ldquo;{member.quote}&rdquo;
                    </p>
                  </div>

                  <p className="text-xs font-body text-stone-700 leading-relaxed h-16 line-clamp-3">
                    {member.bio}
                  </p>

                  {/* Skill Badges */}
                  <div className="mt-3 h-14 flex flex-wrap content-start gap-1.5 overflow-hidden">
                    {member.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono-code font-bold bg-stone-100 text-black px-2 py-0.5 border border-stone-300 rounded-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Socials - Guaranteed GitHub, LinkedIn, Instagram, Email Placeholders for Everyone */}
                <div className="mt-5 pt-3.5 border-t-2 border-stone-200 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono-code font-bold text-stone-500 uppercase">
                    SBCE &bull; {member.year}
                  </span>

                  <div className="flex items-center gap-1.5 sm:gap-1.5">
                    {/* GitHub */}
                    <a
                      href={member.socials.github || '#'}
                      target={member.socials.github && member.socials.github !== '#' ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-black text-white hover:text-[#FFD600] active:scale-95 rounded-xs border border-black transition-all cursor-pointer"
                      title={member.socials.github ? `${member.name}'s GitHub` : 'GitHub (Placeholder)'}
                      onClick={(e) => {
                        if (!member.socials.github || member.socials.github === '#') {
                          e.preventDefault();
                        }
                      }}
                    >
                      <Github className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={member.socials.linkedin || '#'}
                      target={member.socials.linkedin && member.socials.linkedin !== '#' ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-[#0A66C2] text-white hover:bg-[#004182] active:scale-95 rounded-xs border border-black transition-all cursor-pointer"
                      title={member.socials.linkedin ? `${member.name}'s LinkedIn` : 'LinkedIn (Placeholder)'}
                      onClick={(e) => {
                        if (!member.socials.linkedin || member.socials.linkedin === '#') {
                          e.preventDefault();
                        }
                      }}
                    >
                      <Linkedin className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </a>

                    {/* Instagram */}
                    <a
                      href={member.socials.instagram || '#'}
                      target={member.socials.instagram && member.socials.instagram !== '#' ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white hover:opacity-90 active:scale-95 rounded-xs border border-black transition-all cursor-pointer"
                      title={member.socials.instagram ? `${member.name}'s Instagram` : 'Instagram (Placeholder)'}
                      onClick={(e) => {
                        if (!member.socials.instagram || member.socials.instagram === '#') {
                          e.preventDefault();
                        }
                      }}
                    >
                      <Instagram className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </a>

                    {/* Email */}
                    <a
                      href={member.socials.email ? `mailto:${member.socials.email}` : '#'}
                      className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-white text-black hover:bg-[#FFD600] active:scale-95 rounded-xs border border-black transition-all cursor-pointer"
                      title={member.socials.email ? `Email ${member.name} (${member.socials.email})` : 'Email (Placeholder)'}
                      onClick={(e) => {
                        if (!member.socials.email) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <Mail className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Bottom Back Button Bar */}
        <div className="text-center py-4 sm:py-6">
          <button
            onClick={() => {
              sounds.playClick();
              onBackToGallery();
            }}
            className="w-full sm:w-auto px-6 sm:px-12 py-3.5 sm:py-4 min-h-[48px] bg-black text-white hover:bg-stone-900 active:scale-98 border-3 sm:border-4 border-black neo-shadow rounded-sm font-syne font-black text-xs sm:text-base uppercase tracking-wider flex items-center justify-center gap-3 mx-auto cursor-pointer group"
          >
            <ArrowLeft className="w-4 sm:w-5 h-4 sm:h-5 text-[#FFD600] group-hover:-translate-x-1 transition-transform" />
            <span>RETURN TO POOKALAM CODE REPOSITORY</span>
          </button>
        </div>

      </main>

    </div>
  );
};
