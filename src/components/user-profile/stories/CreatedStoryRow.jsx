import { Link } from 'react-router-dom';

import { formatNumber } from '../formatNumber';

const DATE_FORMAT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const ROW_GRID_CLASS = 'grid items-center gap-3 px-1 grid-cols-[48px_minmax(0,1fr)] md:grid-cols-[56px_minmax(0,1fr)_repeat(4,64px)]';
export const METRIC_CLASS = 'hidden md:block text-right';

function Metric({ value }) {
  return (
    <div className={`${METRIC_CLASS} text-sm font-semibold tabular-nums text-gray-900`}>{formatNumber(value)}</div>
  );
}

export function CreatedStoryRow({ story }) {
  return (
    <div className={`${ROW_GRID_CLASS} border-b border-gray-200 py-3 last:border-b-0`}>
      <Link to={`/story/${story.slug}`} tabIndex={-1} aria-hidden="true"
        className="aspect-square overflow-hidden rounded-xl bg-[#E3F4FF]">
        {story.image && <img src={story.image} alt="" loading="lazy" className="h-full w-full object-cover" />}
      </Link>
      <div className="min-w-0">
        <Link to={`/story/${story.slug}`}
          className="text-sm font-semibold leading-tight text-gray-900 break-words hover:text-[#0A74BD]">
          {story.title}
        </Link>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          {story.is_private && (
            <div className="rounded-full bg-gray-700 px-2 py-px text-[11px] font-semibold text-white">Private</div>
          )}
          {story.topic_title && (
            <div className="rounded-full bg-[#E3F4FF] px-2 py-px text-[11px] font-semibold text-[#0A74BD]">{story.topic_title}</div>
          )}
          {story.language && (
            <div className="rounded-full bg-[#EEF3F8] px-2 py-px text-[11px] font-semibold text-gray-600">{story.language}</div>
          )}
          <div>{DATE_FORMAT.format(new Date(story.created_time))}</div>
        </div>
        <div className="mt-1 flex flex-wrap gap-x-3 text-xs tabular-nums text-gray-400 md:hidden">
          <div>{formatNumber(story.views_count)} views</div>
          <div>{formatNumber(story.likes_count)} likes</div>
          <div>{formatNumber(story.comments_count)} replies</div>
        </div>
      </div>
      <Metric value={story.views_count} />
      <Metric value={story.likes_count} />
      <Metric value={story.comments_count} />
      <Metric value={story.cards_count} />
    </div>
  );
}
