import Image from 'next/image';
import { site } from '@/content/site';

export default function Hero() {
  const { hero } = site;

  return (
    <section className="hero" id="top">
      <div className="wrap hero-copy">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>
          {hero.headline} <em>{hero.emphasis}</em>
        </h1>
        <p className="lead">{hero.lead}</p>
        <div className="cta-row">
          <a className="btn btn-navy" href="#donate">
            Donate
          </a>
          <a className="btn btn-ghost" href="#programmes">
            See how we work
          </a>
        </div>
      </div>
      <figure className="hero-strip">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          priority
          sizes="100vw"
        />
      </figure>
    </section>
  );
}
