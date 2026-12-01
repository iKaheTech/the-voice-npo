import { site } from '@/content/site';

export default function Announcement() {
  return (
    <div className="announce">
      <p>
        <a href={site.announcement.href}>
          {site.announcement.text} <span aria-hidden="true">→</span>
        </a>
      </p>
    </div>
  );
}
