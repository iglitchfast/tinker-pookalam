import React, { useState } from 'react';
import { PookalamRenderer } from './PookalamRenderer';
import { ComplexityBadge } from './ComplexityBadge';
import { 
  X, 
  Copy, 
  Check, 
  Code2, 
  Heart, 
  Download, 
  Terminal,
  Crown,
  User
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/audio';

interface PookalamModalProps {
  pookalam: PookalamEntry | null;
  onClose: () => void;
  onLike: (id: string) => void;
  isAdmin?: boolean;
  onEdit?: (pookalam: PookalamEntry) => void;
}

export const PookalamModal: React.FC<PookalamModalProps> = ({
  pookalam,
  onClose,
  onLike,
  isAdmin,
  onEdit
}) => {
  if (!pookalam) return null;

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'code' | 'details'>('code');
  


  const handleCopyCode = () => {
    sounds.playClick();
    navigator.clipboard.writeText(pookalam.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    sounds.playClick();
    const ext = pookalam.language === 'python' ? 'py' : pookalam.language === 'svg' ? 'svg' : pookalam.language === 'css' ? 'css' : 'js';
    const blob = new Blob([pookalam.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pookalam.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const triggerConfetti = () => {
    sounds.playCelebrationChime();
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD600', '#000000', '#FFFFFF', '#ff70a6', '#70d6ff']
    });
  };

  const getPositionBadge = (pos: string) => {
    if (pos === '1st') return { label: '01 POSITION WINNER', bg: 'bg-[#FFD600] text-black border-2 border-black neo-shadow-sm font-black' };
    if (pos === '2nd') return { label: '02 POSITION RUNNER-UP', bg: 'bg-[#121212] text-white border-2 border-[#FFD600] neo-shadow-sm font-black' };
    if (pos === '3rd') return { label: '03 POSITION WINNER', bg: 'bg-white text-black border-2 border-black neo-shadow-sm font-black' };
    if (pos === 'jury_special') return { label: 'JURY SPECIAL MENTION', bg: 'bg-black text-[#FFD600] border-2 border-[#FFD600] neo-shadow-sm font-black' };
    return null;
  };

  const posBadge = getPositionBadge(pookalam.position);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white border-4 border-black neo-shadow-lg rounded-sm overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Top Header bar */}
        <div className="bg-[#121212] text-white px-3 sm:px-4 py-2.5 sm:py-3 border-b-4 border-black flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFD600] border border-black inline-block shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-white border border-black inline-block shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-stone-600 border border-black inline-block shrink-0" />
            <span className="ml-1 sm:ml-2 font-mono-code font-black text-xs sm:text-sm text-[#FFD600] tracking-wider uppercase truncate">
              TINKER_CODE // REF_#{pookalam.id.slice(-4).toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {posBadge && (
              <button
                onClick={triggerConfetti}
                className={`px-2.5 py-1 text-[10px] sm:text-xs uppercase rounded-xs flex items-center gap-1 cursor-pointer hover:scale-105 transition-transform ${posBadge.bg}`}
              >
                <Crown className="w-3 h-3" />
                <span className="hidden sm:inline">{posBadge.label}</span>
                <span className="sm:hidden">{pookalam.position.toUpperCase()} WIN</span>
              </button>
            )}
            <button
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              className="p-1.5 min-h-[36px] min-w-[36px] flex items-center justify-center bg-white text-black border-2 border-black rounded-xs hover:bg-[#FFD600] transition-colors cursor-pointer"
              title="Close Modal"
            >
              <X className="w-4 h-4 font-bold" />
            </button>
          </div>
        </div>

        {/* Modal Body with 2-Column Responsive Layout */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x-4 divide-black bg-white">
          
          {/* Left Column: Visual Canvas & Meta Info */}
          <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col items-center justify-between space-y-4 bg-white">
            <div className="w-full text-center">
              <div className="inline-block relative">
                {/* Decorative Pushpin */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 pushpin z-10" />
                <div className="p-2 sm:p-3 bg-[#121212] border-3 border-black neo-shadow-sm rounded-sm inline-block mt-2">
                  <PookalamRenderer
                    pookalam={pookalam}
                    width={220}
                    height={220}
                    interactive={true}
                  />
                </div>
              </div>

              <h2 className="text-lg sm:text-2xl font-black font-syne text-black mt-2 sm:mt-3 leading-tight uppercase">
                {pookalam.title}
              </h2>

              <p className="text-[11px] sm:text-xs text-stone-600 font-mono-code font-bold mt-1 uppercase">
                Created for Onam Edition {pookalam.year} ✦ {pookalam.creator.college}
              </p>
            </div>

            {/* Code Complexity Card (Artistic Flair Neo-Brutalist) */}
            <div className="w-full bg-[#18181b] text-white border-3 border-black p-3.5 rounded-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono-code font-black text-xs uppercase text-[#FFD600] flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#FFD600]" />
                  Code Complexity Star Rating
                </span>
                <span className="text-xs font-mono-code font-black bg-[#FFD600] text-black px-2 py-0.5 border border-black rounded-xs">
                  {pookalam.language.toUpperCase()}
                </span>
              </div>
              <ComplexityBadge
                score={pookalam.codeComplexity}
                breakdown={pookalam.complexityBreakdown}
                size="md"
                showDetails={true}
              />
            </div>

            {/* Single Participant Info Card */}
            <div className="w-full bg-[#FFD600]/20 border-3 border-black p-3 rounded-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FFD600] border-2 border-black flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-black" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono-code font-black uppercase bg-black text-[#FFD600] px-1.5 py-0.2 rounded-xs">
                      Solo Participant
                    </span>
                  </div>
                  <h4 className="font-black text-sm text-black leading-tight uppercase mt-0.5">{pookalam.creator.name}</h4>
                  <p className="text-[11px] text-stone-700 font-mono-code font-bold mt-0.5">
                    {pookalam.creator.rollNumber || 'Student Competitor'} ✦ {pookalam.creator.department}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => {
                  sounds.playClick();
                  onLike(pookalam.id);
                }}
                className="flex items-center gap-1 text-xs font-black font-mono-code px-3 py-1.5 bg-white text-black border-2 border-black rounded-xs hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
                <span>{pookalam.likes}</span>
              </button>
            </div>

            {/* Judge's Remarks if available */}
            {pookalam.judgeRemarks && (
              <div className="w-full bg-stone-100 border-2 border-black p-3 rounded-sm text-left">
                <span className="text-[11px] font-black text-black uppercase tracking-wide block font-mono-code">
                  Judge &amp; Mentor Remarks:
                </span>
                <p className="text-xs text-stone-800 font-body italic mt-0.5 leading-relaxed font-medium">
                  "{pookalam.judgeRemarks}"
                </p>
              </div>
            )}

            {isAdmin && onEdit && (
              <button
                onClick={() => onEdit(pookalam)}
                className="w-full py-2.5 bg-[#FFD600] text-black font-black text-xs uppercase tracking-wider border-2 border-black neo-shadow-sm rounded-xs hover:bg-yellow-400 transition-colors cursor-pointer font-syne"
              >
                ⚙️ Admin: Edit This Pookalam Code &amp; Position
              </button>
            )}
          </div>

          {/* Right Column: Code Inspector & Interactive Sandbox */}
          <div className="lg:col-span-7 flex flex-col bg-[#121214] text-stone-100">
            {/* View Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-3 border-black bg-[#1f1f23] px-3 py-2 gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 no-scrollbar">
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('code');
                  }}
                  className={`px-3 py-2 sm:py-1.5 text-xs font-mono-code font-black uppercase rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer min-h-[36px] shrink-0 ${
                    activeTab === 'code'
                      ? 'bg-[#FFD600] text-black border-2 border-black'
                      : 'text-stone-400 hover:text-white bg-stone-900/60'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Source Code ({pookalam.language})</span>
                </button>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={handleDownload}
                  className="px-2.5 py-1.5 text-xs font-mono-code font-bold bg-stone-800 hover:bg-stone-700 active:bg-stone-600 text-stone-200 border border-stone-600 rounded-xs flex items-center gap-1 transition-colors cursor-pointer min-h-[36px]"
                  title="Download Code"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export</span>
                </button>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1.5 text-xs font-mono-code font-black bg-[#FFD600] text-black hover:bg-yellow-400 active:bg-yellow-500 border-2 border-black rounded-xs flex items-center gap-1 transition-colors cursor-pointer min-h-[36px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-950 font-bold" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Tab Contents */}
            {activeTab === 'code' && (
              <div className="flex-1 p-4 overflow-y-auto font-mono-code text-xs leading-relaxed max-h-[500px] bg-[#121214]">
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-stone-800 text-stone-400 text-[11px]">
                  <span className="text-[#FFD600] font-bold">// Language: {pookalam.language.toUpperCase()} ✦ {pookalam.code.split('\n').length} Lines</span>
                  <span className="bg-stone-800 text-[#FFD600] px-2 py-0.5 border border-stone-700 font-bold">Complexity Index: {pookalam.codeComplexity}.0 / 5.0</span>
                </div>
                <pre className="text-lime-300 overflow-x-auto whitespace-pre font-mono-code select-text">
                  <code>{pookalam.code}</code>
                </pre>
              </div>
            )}

            {/* Bottom Footer Info */}
            <div className="bg-[#18181b] border-t-2 border-black px-4 py-2.5 flex items-center justify-between text-xs text-stone-400 font-mono-code">
              <span className="flex items-center gap-1.5 text-[#FFD600] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#FFD600] animate-ping" />
                Live Render Engine Online
              </span>
              <span className="hidden sm:inline text-stone-400">
                TinkerHub College Code Pookalam v2.6
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};