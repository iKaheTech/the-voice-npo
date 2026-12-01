import Image from 'next/image';
import Link from 'next/link';
import Announcement from '@/components/Announcement';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

interface DetailPageProps {
  eyebrow: string;
  title: string;
  summary: string;
  details: readonly string[];
  backHref: string;
  backLabel: string;
  contentHeading?: string;
  highlights?: readonly string[];
  image?: { src: string; alt: string };
}

export default function DetailPage({
  eyebrow,
  title,
  summary,
  details,
  backHref,
  backLabel,
  contentHeading = 'About this work',
  highlights,
  image,
}: DetailPageProps) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Announcement />
      <Header />
      <main id="main" className="detail-page">
        <section className="detail-hero" aria-labelledby="detail-title">
          <div className="wrap detail-hero-inner">
            <Link className="back-link" href={backHref}>
              {backLabel}
            </Link>
            <p className="eyebrow">{eyebrow}</p>
            <h1 id="detail-title">{title}</h1>
            <p className="lead">{summary}</p>
          </div>
        </section>

        <section className="detail-section" aria-label={`More about ${title}`}>
          <div className={`wrap detail-grid${image ? '' : ' detail-grid--programme'}`}>
            {image ? (
              <Image
                className="detail-image"
                src={image.src}
                alt={image.alt}
                width={800}
                height={800}
                sizes="(min-width: 960px) 520px, 100vw"
                priority
              />
            ) : null}

            <div className="detail-copy">
              <h2>{contentHeading}</h2>
              {details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {highlights?.length ? (
                <div className="detail-highlights">
                  <h3>Key areas</h3>
                  <ul>
                    {highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
