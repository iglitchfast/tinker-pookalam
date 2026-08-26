import React, { useState } from 'react';
import { PookalamEntry, AwardPosition } from '../types';
import { PookalamRenderer } from './PookalamRenderer';
import { ComplexityBadge } from './ComplexityBadge';
import { 
  Code2, 
  Copy, 
  Check, 
  Heart, 
  Trophy, 
  Sparkles, 
  Crown,
  Tag,
  User
} from 'lucide-react';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface PookalamCardProps {
  pookalam: PookalamEntry;
  onOpen: (pookalam: PookalamEntry) => void;
  onLike: (id: string) => void;
  isAdmin?: boolean;
  onDesignatePosition?: (id: string, position: AwardPosition) => void;
  index: number;
}

export const PookalamCard: React.FC<PookalamCardProps> = ({
  pookalam,
  onOpen,
  onLike,
  isAdmin,
  onDesignatePosition,
  index
}) => {
  const [copied, setCopied] = useState(false);

  // Subtle tilt for polaroid paper vibe
  const tilts = ['rotate-[-1deg]', 'rotate-[0.6deg]', 'rotate-[-0.5deg]', 'rotate-[1deg]'];
  const tiltClass = tilts[index % tilts.length];

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    sounds.playClick();
    navigator.clipboard.writeText(pookalam.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    sounds.playClick();
    onLike(pookalam.id);
  };

  const handleDesignate = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.stopPropagation();
    const newPos = e.target.value as AwardPosition;
    if (newPos === '1st' || newPos === '2nd') {
      sounds.playCelebrationChime();
      confetti({
        particleCount: 60,
        spread: 60,
        colors: ['#FFD600', '#000000', '#FFFFFF', '#ff70a6']
      });
    } else {
      sounds.playClick();
    }
    if (onDesignatePosition) {
      onDesignatePosition(pookalam.id, newPos);
    }
  };

  const getPositionTag = (pos: AwardPosition) => {
    if (pos === '1st') {
      return {
        label: '01 POSITION',
        bg: 'bg-[#FFD600] text-black border-2 border-black font-black',
        icon: <Crown className="w-3.5 h-3.5 fill-black" />
      };
    }
    if (pos === '2nd') {
      return {
        label: '02 POSITION',
        bg: 'bg-[#121212] text-white border-2 border-[#FFD600] font-black',
        icon: <Trophy className="w-3.5 h-3.5 text-[#FFD600]" />
      };
    }
    if (pos === '3rd') {
      return {
        label: '03 POSITION',
        bg: 'bg-white text-black border-2 border-black font-black',
        icon: <Trophy className="w-3.5 h-3.5 text-black" />
      };
    }
    if (pos === 'jury_special') {
      return {
        label: 'JURY SPECIAL',
        bg: 'bg-black text-[#FFD600] border-2 border-[#FFD600] font-black',
        icon: <Sparkles className="w-3.5 h-3.5 text-[#FFD600]" />
      };
    }
    return null;
  };

  const posTag = getPositionTag(pookalam.position);
  const refCode = `REF_#${pookalam.id.slice(-4).toUpperCase()}`;

  return (
    <div
      onClick={() => {
        sounds.playClick();
        onOpen(pookalam);
      }}
      className={`group relative bg-white border-4 border-black neo-shadow rounded-sm p-4 sm:p-5 transition-all duration-300 hover:scale-[1.015] hover:-translate-y-1 hover:neo-shadow-lg cursor-pointer ${tiltClass}`}
    >
      {/* Pushpin at top center */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 pushpin z-20" />

      {/* Position Ribbon / Tag (Artistic Flair 01 & 02 Aesthetic) */}
      {posTag && (
        <div className="absolute -top-3.5 right-3 z-20">
          <div className={`px-2.5 py-1 text-xs uppercase font-mono-code rounded-xs flex items-center gap-1 neo-shadow-sm ${posTag.bg}`}>
            {posTag.icon}
            <span>{posTag.label}</span>
          </div>
        </div>
      )}

      {/* Header Info */}
      <div className="flex items-center justify-between gap-2 mb-3 mt-1">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono-code font-black uppercase bg-[#FFD600] text-black px-2 py-0.5 border border-black rounded-xs">
            {pookalam.language}
          </span>
          <span className="text-[10px] font-mono-code font-bold text-stone-500">
            {refCode}
          </span>
        </div>

        <ComplexityBadge score={pookalam.codeComplexity} size="sm" />
      </div>

      {/* Visual Canvas Representation */}
      <div className="relative bg-[#121214] rounded-sm p-3.5 flex items-center justify-center border-3 border-black mb-3.5 overflow-hidden group-hover:border-[#FFD600] transition-colors">
        <div className="absolute inset-0 bg-dot-pattern opacity-15" />
        <PookalamRenderer
          pookalam={pookalam}
          width={220}
          height={220}
          interactive={false}
        />

        {/* Hover overlay hint */}
        <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-3 text-center">
          <div className="bg-[#FFD600] text-black px-3.5 py-2 rounded-xs font-syne font-black text-xs uppercase border-2 border-black neo-shadow-sm flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Code2 className="w-4 h-4" />
            Inspect Code &amp; Math
          </div>
          <span className="text-[11px] font-mono-code text-[#FFD600] mt-2 font-bold">
            Live Math Sandbox &bull; Click to open
          </span>
        </div>
      </div>

      {/* Title and Short Description */}
      <h3 className="font-syne font-black text-lg text-black leading-snug group-hover:text-amber-600 transition-colors truncate uppercase">
        {pookalam.title}
      </h3>

      <p className="text-xs text-stone-700 font-body line-clamp-2 mt-1 mb-3 font-medium">
        {pookalam.description}
      </p>

      {/* Single Participant Credits Bar */}
      <div className="pt-2.5 border-t-2 border-black flex items-center justify-between text-xs gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className="w-7 h-7 rounded-full bg-[#FFD600] border-2 border-black flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-black" />
          </div>
          <div className="truncate min-w-0 flex-1">
            <span className="font-bold text-black block truncate text-xs">{pookalam.creator.name}</span>
            <span className="text-[10px] text-stone-600 font-mono-code block truncate">{pookalam.creator.department}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleLike}
            className="p-2 sm:p-1.5 min-h-[38px] min-w-[38px] rounded-xs border-2 border-black hover:bg-rose-100 active:bg-rose-200 text-black flex items-center justify-center gap-1 transition-colors cursor-pointer"
            title="Applaud Pookalam"
          >
            <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
            <span className="text-[11px] font-mono-code font-bold">{pookalam.likes}</span>
          </button>
          
          <button
            onClick={handleCopy}
            className="p-2 sm:p-1.5 min-h-[38px] min-w-[38px] rounded-xs border-2 border-black hover:bg-[#FFD600] active:bg-yellow-400 text-black flex items-center justify-center transition-colors cursor-pointer"
            title="Copy Code"
          >
            {copied ? <Check className="w-4 h-4 text-green-700 font-bold" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Admin Sole Permission Position Manager Controls */}
      {isAdmin && onDesignatePosition && (
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="mt-3 pt-2.5 border-t-2 border-black bg-[#FFD600]/20 -mx-4 sm:-mx-5 -mb-4 sm:-mb-5 p-3 flex items-center justify-between gap-2"
        >
          <span className="text-[11px] font-black uppercase font-mono-code text-black flex items-center gap-1">
            <Crown className="w-3 h-3 text-black" />
            Award Position:
          </span>
          <select
            value={pookalam.position}
            onChange={handleDesignate}
            className="text-xs font-black font-mono-code bg-white text-black border-2 border-black rounded-xs px-2 py-1 cursor-pointer focus:ring-2 focus:ring-[#FFD600] outline-none"
          >
            <option value="none">No Award</option>
            <option value="1st">🥇 01 Position</option>
            <option value="2nd">🥈 02 Position</option>
            <option value="3rd">🥉 03 Position</option>
            <option value="jury_special">✨ Jury Special</option>
          </select>
        </div>
      )}
    </div>
  );
};