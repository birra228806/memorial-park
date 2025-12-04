'use client';

import { Star as StarIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StarProps {
  dedicatedTo?: string;
  message?: string;
}

export function Star({ dedicatedTo, message }: StarProps) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((prev) => !prev);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative group inline-block cursor-pointer">
      <div className="relative">
        <StarIcon
          className={`w-8 h-8 transition-all duration-1000 ${
            pulse ? 'scale-110' : 'scale-100'
          }`}
          fill="#FFD700"
          color="#FFD700"
        />

        <div
          className={`absolute inset-0 w-8 h-8 bg-yellow-300 rounded-full blur-md -z-10 ${
            pulse ? 'opacity-70' : 'opacity-40'
          } transition-opacity duration-1000`}
        />

        <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-ping" />
        <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
      </div>

      {dedicatedTo && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none max-w-xs">
          <div className="font-semibold">⭐ Dedicada a {dedicatedTo}</div>
          {message && <div className="text-gray-300 mt-1">{message}</div>}
        </div>
      )}
    </div>
  );
}
