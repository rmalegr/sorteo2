"use client";

import type { CSSProperties } from 'react';
import { useState, useEffect } from 'react';
import type { ConfettiConfig } from '@/lib/types';

interface Piece {
  id: number;
  style: CSSProperties;
  shape: 'circle' | 'square';
}

interface ConfettiProps {
    config: ConfettiConfig | null;
}

export function Confetti({ config }: ConfettiProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!config) return;

    const newPieces: Piece[] = Array.from({ length: config.density * 150 }).map((_, i) => {
        const shape = config.shapes.includes('square') && Math.random() > 0.5 ? 'square' : 'circle';
        return {
            id: i,
            shape,
            style: {
                left: `${Math.random() * 100}%`,
                animation: `fall ${config.duration - 2 + Math.random() * 4}s ${Math.random() * 2}s linear forwards`,
                backgroundColor: config.colors[Math.floor(Math.random() * config.colors.length)],
                ...(shape === 'circle' ? { borderRadius: '50%' } : {}),
                transform: `scale(${Math.random() * 0.5 + 0.5})`,
            }
        }
    });
    setPieces(newPieces);

    const timeout = setTimeout(() => setPieces([]), (config.duration + 2) * 1000);

    return () => clearTimeout(timeout);
  }, [config]);

  if (pieces.length === 0) {
    return null;
  }

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-50">
      {pieces.map(p => <div key={p.id} style={p.style} className="confetti-piece animate-fall" />)}
    </div>
  );
}
