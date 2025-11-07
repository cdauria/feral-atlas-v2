'use client';

import Link from 'next/link';
import { ConceptIcon } from './icons/ConceptIcon';
import { Concept } from '@/types/concept';
import { useState } from 'react';

interface ConceptCardProps {
  concept: Concept;
}

export function ConceptCard({ concept }: ConceptCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={`/concepts/${concept.slug}`}
      className="group relative block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square rounded-2xl border border-white/10 bg-transparent p-8 transition-all duration-300 hover:border-white/30">
        <div className="relative flex h-full flex-col items-center justify-center gap-4">
          <div
            className="w-24 h-24 text-white transition-transform duration-300"
            style={{
              transform: isHovered ? 'scale(1.1)' : 'scale(1)'
            }}
          >
            <ConceptIcon type={concept.icon} />
          </div>

          <h3 className="text-center text-xl font-semibold text-white">
            {concept.title}
          </h3>

          <p className="text-center text-sm text-white/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {concept.description}
          </p>
        </div>

        <div className="absolute top-3 right-3">
          <span className="inline-block rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/90">
            {concept.category}
          </span>
        </div>
      </div>
    </Link>
  );
}
