import { site } from '@/content/site';

export default function DonateBand() {
  return (
    <section className="band-cta" id="donate" aria-labelledby="cta-h">
      <div className="wrap">
        <h2 id="cta-h">{site.donate.heading}</h2>
        <p>{site.donate.body}</p>
        <a className="btn btn-navy" href={site.donate.href}>
          Donate
        </a>
      </div>
    </section>
  );
}
