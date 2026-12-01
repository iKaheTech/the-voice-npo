import type { CSSProperties } from 'react';
import Link from 'next/link';
import { type Accent, site } from '@/content/site';

const accent = (value: Accent) =>
  ({ '--c': `var(--${value})` }) as CSSProperties;

export default function Programmes() {
  const { programmes } = site;

  return (
    <section id="programmes" aria-labelledby="prog-h">
      <div className="wrap">
        <h2 id="prog-h">{programmes.heading}</h2>
        <p className="lead">{programmes.lead}</p>
        <ul className="cards">
          {programmes.items.map((item, index) => (
            <li className="card" style={accent(item.accent)} key={item.title}>
              <span className="n" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link className="more" href={item.href}>
                Learn more<span className="sr"> about {item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
