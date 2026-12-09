import { HoverTooltip } from '../../HoverTooltip';
import { formatDecimal, formatNumber } from '../formatNumber';

const TOPIC_COLORS = ['bg-[#3DB1FF]', 'bg-[#E28A4B]', 'bg-[#5BB57A]', 'bg-[#E2B33C]', 'bg-[#B07CD8]', 'bg-[#E06B8B]'];

export const TOPIC_ROW_GRID = 'grid grid-cols-[minmax(0,1fr)_56px_48px] sm:grid-cols-[minmax(0,1fr)_minmax(0,155px)_56px_48px] gap-x-4 items-center';

const HEADER_CELL = 'text-[11px] font-semibold uppercase tracking-wide text-gray-500';

const percentileWidth = (topPct) => Math.min(Math.max(100 - (topPct ?? 100), 0), 100);

function TopicTooltip({ topic }) {
  return (
    <>
      <div className="font-semibold text-gray-700">{topic.name}</div>
      <div className="tabular-nums">
        #{formatNumber(topic.rank)} of {formatNumber(topic.total)}
        {topic.top_pct != null && ` · Top ${formatDecimal(topic.top_pct)}%`}
      </div>
    </>
  );
}

export function TopicRankings({ topics }) {
  if (topics.length === 0) {
    return (
      <div className="flex flex-col gap-3">
        <div className={HEADER_CELL}>By topic · points</div>
        <div className="text-[13px] text-gray-400">No topic data yet</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className={TOPIC_ROW_GRID}>
        <div className={`${HEADER_CELL} truncate`}>By topic · points</div>
        <div className={`${HEADER_CELL} hidden sm:block`}>Percentile</div>
        <div className={`${HEADER_CELL} text-right`}>Points</div>
        <div className={`${HEADER_CELL} text-right`}>Rank</div>
      </div>
      {topics.map((topic, index) => {
        const color = TOPIC_COLORS[index % TOPIC_COLORS.length];
        return (
          <HoverTooltip key={topic.id} followCursor className={TOPIC_ROW_GRID} content={<TopicTooltip topic={topic} />}>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`h-2.5 w-2.5 flex-shrink-0 rounded-sm ${color}`} />
              <div className="text-sm text-gray-600 truncate">{topic.name}</div>
            </div>
            <div className="hidden sm:block h-1.5 rounded-full bg-[#EEF3F8] overflow-hidden">
              <div className={`h-full rounded-full ${color}`} style={{ width: `${percentileWidth(topic.top_pct)}%` }} />
            </div>
            <div className="text-right text-sm text-gray-600 tabular-nums">{formatNumber(topic.value)}</div>
            <div className="text-right text-sm font-bold text-gray-900 tabular-nums">#{formatNumber(topic.rank)}</div>
          </HoverTooltip>
        );
      })}
    </div>
  );
}
