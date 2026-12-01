import Image from 'next/image';
import { type Story, site } from '@/content/site';

function StoryRow({ story }: { story: Story }) {
  return (
    <article className="story">
      <Image
        className="ph-img ph-img--sq"
        src={story.image.src}
        alt={story.image.alt}
        width={800}
        height={800}
        sizes="(min-width: 960px) 369px, 100vw"
      />
      <div>
        <p className="kicker">{story.kicker}</p>
        <h3>{story.headline}</h3>
        <p>{story.body}</p>
        <a className="btn btn-ghost" href={story.href}>
          Read more
        </a>
      </div>
    </article>
  );
}

export default function Stories() {
  return (
    <section id="stories" aria-labelledby="stories-h">
      <div className="wrap">
        <h2 id="stories-h">{site.stories.heading}</h2>
        {site.stories.items.map((story) => (
          <StoryRow story={story} key={story.kicker} />
        ))}
      </div>
    </section>
  );
}
