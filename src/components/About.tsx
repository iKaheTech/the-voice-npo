import type { CSSProperties } from 'react';
import Image from 'next/image';
import { type Accent, site } from '@/content/site';

const accent = (value: Accent) =>
  ({ '--c': `var(--${value})` }) as CSSProperties;

export default function About() {
  const { about } = site;

  return (
    <section className="band-mist" id="about" aria-labelledby="about-h">
      <div className="wrap split">
        <div>
          <h2 id="about-h">{about.heading}</h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            {about.emphasisParagraph.before}
            <strong>{about.emphasisParagraph.strong}</strong>
            {about.emphasisParagraph.after}
          </p>
        </div>
        <Image
          className="ph-img ph-img--wide"
          src={about.image.src}
          alt={about.image.alt}
          width={about.image.width}
          height={about.image.height}
          sizes="(min-width: 960px) 544px, 100vw"
        />
      </div>
      <div className="wrap focus">
        <h3 className="focus-h" id="focus-h">
          {about.focusHeading}
        </h3>
        <p className="lead">{about.focusLead}</p>
        <ul className="pillars" aria-labelledby="focus-h">
          {about.pillars.map((pillar, index) => (
            <li className="pillar" style={accent(pillar.accent)} key={pillar.title}>
              <span className="n" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
