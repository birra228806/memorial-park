'use client';

import { useEffect, useState } from 'react';

interface ButterflyProps {
  color?: string;
  dedicatedTo?: string;
}

export function Butterfly({ color = '#9333EA', dedicatedTo }: ButterflyProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const moveButterfly = () => {
      const newX = Math.random() * (window.innerWidth - 100);
      const newY = Math.random() * 300;
      const newRotation = Math.random() * 360;

      setPosition({ x: newX, y: newY });
      setRotation(newRotation);
    };

    moveButterfly();
    const interval = setInterval(moveButterfly, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-40 transition-all ease-in-out"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `rotate(${rotation}deg)`,
        transitionDuration: '4000ms',
      }}
    >
      <div className="relative group">
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          className="drop-shadow-lg"
        >
          <ellipse
            cx="30"
            cy="50"
            rx="25"
            ry="35"
            fill={color}
            opacity="0.8"
          />
          <ellipse
            cx="70"
            cy="50"
            rx="25"
            ry="35"
            fill={color}
            opacity="0.8"
          />
          <ellipse cx="50" cy="50" rx="8" ry="30" fill="#333" />
          <path
            d="M 50 35 Q 45 25 43 20"
            stroke="#333"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 50 35 Q 55 25 57 20"
            stroke="#333"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="43" cy="20" r="2" fill="#333" />
          <circle cx="57" cy="20" r="2" fill="#333" />
        </svg>

        {dedicatedTo && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-1 bg-white/90 text-xs rounded shadow-lg whitespace-nowrap">
            Para: {dedicatedTo}
          </div>
        )}
      </div>
    </div>
  );
}
