import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DetailPage from '@/components/DetailPage';
import { site } from '@/content/site';

interface ProgrammePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return site.programmes.items.map((programme) => ({ slug: programme.slug }));
}

export async function generateMetadata({ params }: ProgrammePageProps): Promise<Metadata> {
  const { slug } = await params;
  const programme = site.programmes.items.find((item) => item.slug === slug);

  if (!programme) return {};

  return {
    title: `${programme.title} | The Voice NPO`,
    description: programme.body,
  };
}

export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const { slug } = await params;
  const programme = site.programmes.items.find((item) => item.slug === slug);

  if (!programme) notFound();

  return (
    <DetailPage
      eyebrow="Our programmes"
      title={programme.title}
      summary={programme.body}
      details={programme.details}
      highlights={programme.highlights}
      backHref="/#programmes"
      backLabel="Back to all programmes"
    />
  );
}
