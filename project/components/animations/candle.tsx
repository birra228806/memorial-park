'use client';

import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';

interface CandleProps {
  isEternal?: boolean;
  authorName?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Candle({ isEternal, authorName, size = 'md' }: CandleProps) {
  const [flicker, setFlicker] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlicker((prev) => !prev);
    }, Math.random() * 1000 + 500);

    return () => clearInterval(interval);
  }, []);

  const sizeClasses = {
    sm: 'w-8 h-16',
    md: 'w-12 h-24',
    lg: 'w-16 h-32',
  };

  const flameClasses = {
    sm: 'w-3 h-4',
    md: 'w-4 h-6',
    lg: 'w-6 h-8',
  };

  return (
    <div className="relative group cursor-pointer">
      <div className={`${sizeClasses[size]} relative`}>
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
          <Flame
            className={`${flameClasses[size]} ${
              flicker ? 'scale-105' : 'scale-100'
            } transition-transform duration-300 drop-shadow-[0_0_10px_rgba(255,170,0,0.7)]`}
            style={{
              fill: isEternal ? '#FFD700' : '#FFB347',
              color: isEternal ? '#FFD700' : '#FFB347',
            }}
          />
        </div>

        <div
          className={`w-full h-full rounded-t-lg rounded-b-sm ${
            isEternal
              ? 'bg-gradient-to-b from-amber-100 to-amber-200'
              : 'bg-gradient-to-b from-blue-50 to-blue-100'
          } border border-gray-200 shadow-md relative overflow-hidden`}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-white/80 to-transparent" />

          {isEternal && (
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[6px] font-bold text-amber-600">
              ♾️
            </div>
          )}
        </div>

        <div className="w-full h-1 bg-gradient-to-b from-gray-300 to-gray-400 rounded-sm" />
      </div>

      {authorName && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-black/80 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          Encendida por {authorName}
          {isEternal && ' 🌟 Eterna'}
        </div>
      )}

      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 ${
          isEternal ? 'bg-amber-300/30' : 'bg-orange-300/30'
        } rounded-full blur-xl -z-10 ${
          flicker ? 'opacity-60' : 'opacity-40'
        } transition-opacity duration-300`}
      />
    </div>
  );
}
