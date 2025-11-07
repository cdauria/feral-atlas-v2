import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { concepts } from '@/data/concepts';
import { ConceptIcon } from '@/components/icons/ConceptIcon';

export async function generateStaticParams() {
  return concepts.map((concept) => ({
    slug: concept.slug,
  }));
}

interface ConceptPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ConceptPage({ params }: ConceptPageProps) {
  const { slug } = await params;
  const concept = concepts.find((c) => c.slug === slug);

  if (!concept) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Back button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all concepts
        </Link>

        {/* Hero section */}
        <div className="mb-12 flex flex-col items-center gap-8 md:flex-row md:items-start">
          <div className="flex-shrink-0 rounded-3xl border border-white/20 bg-transparent p-12">
            <div className="h-32 w-32 text-white md:h-40 md:w-40">
              <ConceptIcon type={concept.icon} />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="mb-4">
              <span className="inline-block rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium capitalize text-white/90">
                {concept.category}
              </span>
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              {concept.title}
            </h1>
            <p className="text-xl text-white/70 md:text-2xl">
              {concept.description}
            </p>
          </div>
        </div>

        {/* Video section */}
        {concept.videoUrl && (
          <div className="mb-12">
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-transparent">
              <div className="relative aspect-video w-full">
                <iframe
                  src={concept.videoUrl}
                  title={`${concept.title} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        )}

        {/* Content section */}
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-lg dark:prose-invert">
            {concept.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-6 text-lg leading-relaxed text-white">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Animated decorative element */}
        <div className="mt-16 flex justify-center">
          <div className="rounded-full border border-white/10 p-8">
            <div className="h-24 w-24 text-white opacity-30">
              <ConceptIcon type={concept.icon} />
            </div>
          </div>
        </div>

        {/* Related concepts */}
        <div className="mt-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-white">
            Explore Related Concepts
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {concepts
              .filter((c) => c.id !== concept.id)
              .slice(0, 4)
              .map((relatedConcept) => (
                <Link
                  key={relatedConcept.id}
                  href={`/concepts/${relatedConcept.slug}`}
                  className="group rounded-xl border border-white/20 bg-transparent p-6 text-center transition-all hover:border-white/40"
                >
                  <div className="mx-auto mb-3 h-16 w-16 text-white transition-transform group-hover:scale-110">
                    <ConceptIcon type={relatedConcept.icon} />
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    {relatedConcept.title}
                  </h3>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
