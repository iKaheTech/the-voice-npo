import { site } from '@/content/site';

export default function Impact() {
  const { impact } = site;

  return (
    <section className="on-dark" id="impact" aria-labelledby="impact-h">
      <div className="wrap impact-inner">
        <h2 id="impact-h">{impact.heading}</h2>
        <div className="stats">
          {impact.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <a className="btn btn-sun" href="#donate">
          Donate
        </a>
      </div>
    </section>
  );
}
