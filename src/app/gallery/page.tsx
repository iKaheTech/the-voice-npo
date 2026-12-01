import type { Metadata } from 'next';
import Image from 'next/image';
import Announcement from '@/components/Announcement';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Gallery | The Voice NPO',
  description: 'Photos from The Voice NPO learner programmes, community activities and advocacy.',
};

export default function GalleryPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Announcement />
      <Header />
      <main id="main">
        <section className="gallery-hero" aria-labelledby="gallery-title">
          <div className="wrap gallery-heading">
            <p className="eyebrow">The Voice NPO</p>
            <h1 id="gallery-title">{site.gallery.heading}</h1>
            <p className="lead">{site.gallery.lead}</p>
          </div>
        </section>

        <section className="gallery-section" aria-label="Photo gallery">
          <div className="wrap gallery-grid">
            {site.gallery.images.map((photo) => (
              <figure className="gallery-item" key={photo.src}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 100vw"
                />
              </figure>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
