export interface Concept {
  id: string;
  title: string;
  slug: string;
  category: 'ecology' | 'capitalism' | 'labor' | 'extraction';
  icon: string;
  color: string;
  description: string;
  videoUrl?: string;
  content: string;
}
