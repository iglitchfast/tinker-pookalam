import React from 'react';
import { Star, Zap } from 'lucide-react';
import { ComplexityBreakdown } from '../types';

interface ComplexityBadgeProps {
  score: number;
  breakdown?: ComplexityBreakdown;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const ComplexityBadge: React.FC<ComplexityBadgeProps> = ({
  score,
  breakdown,
  size = 'md',
  showDetails = false
}) => {
  const stars = [1, 2, 3, 4, 5];

  const getDifficultyLabel = (s: number) => {
    switch (s) {
      case 5:
        return { text: 'Master Matrix (5.0)', bg: 'bg-[#FFD600] text-black border-2 border-black font-black' };
      case 4:
        return { text: 'Advanced Trig (4.0)', bg: 'bg-black text-[#FFD600] border-2 border-[#FFD600] font-black' };
      case 3:
        return { text: 'Intermediate (3.0)', bg: 'bg-white text-black border-2 border-black font-black' };
      case 2:
        return { text: 'Fundamental (2.0)', bg: 'bg-stone-100 text-stone-900 border-2 border-stone-400 font-bold' };
      default:
        return { text: 'Introductory (1.0)', bg: 'bg-stone-200 text-stone-800 border-2 border-stone-300 font-bold' };
    }
  };

  const difficulty = getDifficultyLabel(score);

  return (
    <div className="inline-flex flex-col gap-1">
      <div className="inline-flex items-center gap-1.5 flex-wrap">
        <span className={`px-2 py-0.5 text-[11px] uppercase tracking-wider rounded-sm font-mono-code ${difficulty.bg}`}>
          {difficulty.text}
        </span>
        <div className="flex items-center gap-0.5 bg-black text-[#FFD600] px-2 py-0.5 rounded border-2 border-black font-mono-code">
          {stars.map((starIndex) => (
            <span
              key={starIndex}
              className={`${
                size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'
              } ${
                starIndex <= score
                  ? 'text-[#FFD600]'
                  : 'text-stone-600'
              }`}
            >
              ★
            </span>
          ))}
          <span className="text-[11px] font-black ml-1 text-white">
            {score}.0
          </span>
        </div>
      </div>

      {showDetails && breakdown && (
        <div className="mt-2 text-xs bg-[#18181b] border-2 border-[#FFD600] rounded p-3 space-y-2 font-mono-code text-stone-200">
          <div className="flex justify-between items-center text-stone-300">
            <span className="text-[11px] font-bold">Trigonometry & Polar Math:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div
                  key={i}
                  className={`w-3 h-3 border border-black ${
                    i <= breakdown.mathAndTrig ? 'bg-[#FFD600]' : 'bg-stone-800'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-between items-center text-stone-300">
            <span className="text-[11px] font-bold">Recursion & Nested Loops:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div
                  key={i}
                  className={`w-3 h-3 border border-black ${
                    i <= breakdown.recursionAndLoops ? 'bg-orange-400' : 'bg-stone-800'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-between items-center text-stone-300">
            <span className="text-[11px] font-bold">Color Theory & Gradients:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div
                  key={i}
                  className={`w-3 h-3 border border-black ${
                    i <= breakdown.colorTheoryAndLayers ? 'bg-pink-500' : 'bg-stone-800'
                  }`}
                />
              ))}
            </div>
          </div>
          {breakdown.notes && (
            <p className="text-[11px] text-[#FFD600] font-mono-code pt-1.5 border-t border-stone-800 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 inline text-[#FFD600] shrink-0" />
              <span>{breakdown.notes}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

