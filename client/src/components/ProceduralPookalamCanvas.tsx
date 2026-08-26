import React, { useEffect, useRef, useState } from 'react';
import { ProceduralParams } from '../types';
import { drawProceduralPookalam } from '../utils/pookalamRenderer';
import { Play, Pause, RotateCw, Maximize2 } from 'lucide-react';

interface ProceduralPookalamCanvasProps {
  params?: ProceduralParams;
  width?: number;
  height?: number;
  interactive?: boolean;
  onFullscreen?: () => void;
  className?: string;
}

const DEFAULT_PARAMS: ProceduralParams = {
  petalCount: 16,
  rings: 6,
  colorPalette: ['#f59e0b', '#ef4444', '#10b981', '#6366f1', '#ec4899', '#fbbf24'],
  symmetry: 16,
  centralMotif: 'lotus',
  rotationSpeed: 0.2,
  innerGlow: true
};

export const ProceduralPookalamCanvas: React.FC<ProceduralPookalamCanvasProps> = ({
  params = DEFAULT_PARAMS,
  width = 340,
  height = 340,
  interactive = false,
  onFullscreen,
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [timeOffset, setTimeOffset] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High DPI Retina display support
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let currentOffset = timeOffset;
    let isSubscribed = true;

    const rotSpeed = (params && typeof params.rotationSpeed === 'number' && params.rotationSpeed > 0)
      ? params.rotationSpeed
      : 0.2;

    const render = () => {
      if (!isSubscribed) return;
      drawProceduralPookalam(ctx, width, height, params, currentOffset);

      if (isPlaying) {
        currentOffset += (rotSpeed * 2.5);
        animFrameRef.current = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      isSubscribed = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [params, width, height, isPlaying]);

  return (
    <div className={`relative group inline-block ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: `${width}px`, height: `${height}px` }}
        className="rounded-full shadow-inner block transition-transform duration-300 group-hover:scale-[1.02]"
      />

      {interactive && (
        <div className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-black/80 backdrop-blur-xs p-1 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1 rounded-full text-white hover:bg-white/20 transition-colors"
            title={isPlaying ? 'Pause Rotation' : 'Play Rotation'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setTimeOffset(prev => prev + 45)}
            className="p-1 rounded-full text-white hover:bg-white/20 transition-colors"
            title="Step Angle"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          {onFullscreen && (
            <button
              onClick={onFullscreen}
              className="p-1 rounded-full text-white hover:bg-white/20 transition-colors"
              title="Full View"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
