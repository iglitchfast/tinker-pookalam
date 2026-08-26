import React from 'react';
import { Sparkles } from 'lucide-react';

interface MarqueeTapeProps {
  text?: string[];
  bgColor?: string;
  textColor?: string;
  angle?: number;
  direction?: 'left' | 'right';
  className?: string;
}

export const MarqueeTape: React.FC<MarqueeTapeProps> = ({
  text = [
    'A DECADE OF IMPACT',
    'TINKERHUB SBCE CHAPTER',
    'COLLEGE CODE POOKALAM 2026',
    'MAKER SPIRIT',
    'POOKALAM & ALGORITHMS',
    'CELEBRATING ONAM WITH CODE'
  ],
  bgColor = 'bg-[#FFD600]',
  textColor = 'text-black',
  angle = -1.0,
  direction = 'left',
  className = ''
}) => {
  const content = text.flatMap(t => [t, '✦']);
  const repeatedContent = [...content, ...content, ...content];

  return (
    <div
      className={`relative w-full overflow-hidden border-y-2 border-black py-2.5 z-20 select-none ${bgColor} ${textColor} ${className}`}
      style={{
        transform: `rotate(${angle}deg) scale(1.02)`,
        transformOrigin: 'center center',
        willChange: 'transform'
      }}
    >
      <div
        className={`flex items-center whitespace-nowrap ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}
      >
        {repeatedContent.map((item, index) => (
          <span
            key={index}
            className={`mx-3.5 inline-flex items-center text-xs sm:text-sm font-black uppercase tracking-wider ${
              item === '✦' ? 'text-black opacity-90' : 'font-syne'
            }`}
          >
            {item === '✦' ? (
              <Sparkles className="w-4 h-4 mx-1 inline text-black animate-spin" style={{ animationDuration: '4s' }} />
            ) : (
              item
            )}
          </span>
        ))}
      </div>
    </div>
  );
};
