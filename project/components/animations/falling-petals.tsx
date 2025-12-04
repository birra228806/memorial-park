'use client';

import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
}

export function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generatePetals = () => {
      const newPetals: Petal[] = [];
      for (let i = 0; i < 15; i++) {
        newPetals.push({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 8 + Math.random() * 4,
          rotation: Math.random() * 360,
        });
      }
      setPetals(newPetals);
    };

    generatePetals();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute -top-10"
          style={{
            left: `${petal.left}%`,
            animation: `fall ${petal.duration}s linear infinite`,
            animationDelay: `${petal.delay}s`,
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            style={{
              transform: `rotate(${petal.rotation}deg)`,
              animation: 'spin 4s linear infinite',
            }}
          >
            <path
              d="M10 2 Q12 8 10 10 Q8 8 10 2z"
              fill="#FFB6C1"
              opacity="0.8"
            />
            <path
              d="M10 10 Q16 8 18 10 Q16 12 10 10z"
              fill="#FFC0CB"
              opacity="0.8"
            />
            <path
              d="M10 10 Q12 16 10 18 Q8 16 10 10z"
              fill="#FFB6D9"
              opacity="0.8"
            />
            <path
              d="M10 10 Q4 12 2 10 Q4 8 10 10z"
              fill="#FADADD"
              opacity="0.8"
            />
            <circle cx="10" cy="10" r="2" fill="#FFD700" opacity="0.9" />
          </svg>
        </div>
      ))}

      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
