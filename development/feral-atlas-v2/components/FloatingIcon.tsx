'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { ConceptIcon } from './icons/ConceptIcon';
import { Concept } from '@/types/concept';

interface FloatingIconProps {
  concept: Concept;
  index: number;
}

// Function to generate deterministic but random-looking position based on index
function getInitialPosition(index: number) {
  // Use index to generate semi-random but consistent initial positions
  const seed = index * 137.508; // Golden angle for nice distribution
  const x = ((seed % 80) + 10);
  const y = (((seed * 1.618) % 80) + 10);
  return { x, y };
}

export function FloatingIcon({ concept, index }: FloatingIconProps) {
  const [isHovered, setIsHovered] = useState(false);
  // Calculate initial position immediately without waiting for useEffect
  const initialPosition = useMemo(() => getInitialPosition(index), [index]);
  const [position, setPosition] = useState(initialPosition);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create floating animation with unique timing per icon
    const duration = 20000 + (index * 3000); // Different duration for each icon
    const moveIcon = () => {
      const newX = Math.random() * 80 + 10;
      const newY = Math.random() * 80 + 10;
      setPosition({ x: newX, y: newY });
    };

    const interval = setInterval(moveIcon, duration);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <Link
      href={`/concepts/${concept.slug}`}
      className="group fixed z-10 cursor-pointer animate-drift"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
        transition: 'left 15s cubic-bezier(0.4, 0, 0.2, 1), top 15s cubic-bezier(0.4, 0, 0.2, 1)',
        animationDelay: `${index * 0.5}s`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={iconRef} className="relative animate-gentle-float" style={{ animationDelay: `${index * 0.7}s` }}>
        {/* Icon */}
        <div
          className="text-white transition-all duration-300 ease-out"
          style={{
            width: isHovered ? '140px' : '90px',
            height: isHovered ? '140px' : '90px',
          }}
        >
          <ConceptIcon type={concept.icon} />
        </div>

        {/* Hover label */}
        <div
          className="pointer-events-none absolute left-1/2 top-full mt-4 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/30 bg-black/80 px-6 py-2 text-base font-medium lowercase tracking-wider text-white transition-all duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(-10px)',
          }}
        >
          {concept.title}
        </div>
      </div>
    </Link>
  );
}
