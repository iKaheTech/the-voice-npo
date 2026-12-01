import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DetailPage from '@/components/DetailPage';
import { site } from '@/content/site';

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return site.stories.items.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = site.stories.items.find((item) => item.slug === slug);

  if (!story) return {};

  return {
    title: `${story.headline} | The Voice NPO`,
    description: story.body,
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = site.stories.items.find((item) => item.slug === slug);

  if (!story) notFound();

  return (
    <DetailPage
      eyebrow={story.kicker}
      title={story.headline}
      summary={story.body}
      details={story.details}
      image={story.image}
      backHref="/#stories"
      backLabel="Back to Voice Stories"
      contentHeading="My story"
    />
  );
}
