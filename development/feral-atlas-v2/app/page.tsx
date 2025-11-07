import { FloatingIcon } from '@/components/FloatingIcon';
import { concepts } from '@/data/concepts';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Header - Fixed at top */}
      <header className="relative z-20 border-b border-white/10 bg-black/90 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="mb-2 text-5xl font-bold lowercase tracking-widest text-white md:text-6xl">
            feral atlas prototype
          </h1>
          <p className="text-sm lowercase tracking-wider text-white/70 md:text-base">
            hover over icons to reveal concepts • click to explore
          </p>
        </div>
      </header>

      {/* Floating icons container */}
      <div className="relative h-[calc(100vh-120px)] w-full">
        {concepts.map((concept, index) => (
          <FloatingIcon key={concept.id} concept={concept} index={index} />
        ))}
      </div>

      {/* Subtle background pattern */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.015]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>
    </div>
  );
}
