import { TOPIC_ROW_GRID as ROW_GRID } from './TopicRankings';

const CARD_COUNT = 2;
const ROW_COUNT = 6;

export function ProfileRankingSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-[18px] 2xl:px-6 animate-pulse">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-3.5">
        <div className="flex flex-col gap-1.5">
          <div className="h-4 w-20 rounded-full bg-gray-200" />
          <div className="h-3 w-56 rounded-full bg-gray-200" />
        </div>
        <div className="h-9 w-36 rounded-full bg-gray-200" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 lg:gap-8">
        <div className="grid grid-cols-2 gap-2 sm:gap-3 content-start">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <div key={i} className="bg-[#EEF3F8] rounded-xl p-3 sm:p-4 flex flex-col gap-2 min-w-0">
              <div className="h-3 w-24 max-w-full rounded-full bg-gray-200" />
              <div className="h-8 sm:h-9 w-20 rounded-lg bg-gray-200" />
              <div className="h-3 w-32 max-w-full rounded-full bg-gray-200" />
              <div className="h-3 w-16 rounded-full bg-gray-200" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <div className={ROW_GRID}>
            <div className="h-3 w-32 rounded-full bg-gray-200" />
            <div className="hidden sm:block h-3 w-20 rounded-full bg-gray-200" />
            <div className="h-3 w-10 justify-self-end rounded-full bg-gray-200" />
            <div className="h-3 w-8 justify-self-end rounded-full bg-gray-200" />
          </div>
          {Array.from({ length: ROW_COUNT }).map((_, i) => (
            <div key={i} className={ROW_GRID}>
              <div className="flex items-center gap-2.5">
                <div className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-gray-200" />
                <div className="h-3 w-36 rounded-full bg-gray-200" />
              </div>
              <div className="hidden sm:block h-1.5 w-full rounded-full bg-gray-100" />
              <div className="h-3 w-9 justify-self-end rounded-full bg-gray-200" />
              <div className="h-3 w-7 justify-self-end rounded-full bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
