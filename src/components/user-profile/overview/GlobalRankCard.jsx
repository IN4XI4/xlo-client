import { formatDecimal, formatNumber } from '../formatNumber';

const TEXT = 'text-xs sm:text-[13px]';

export function GlobalRankCard({ label, rank, total, topPct, detail, emptyMessage, featured = false }) {
  const isEmpty = rank == null;
  return (
    <div className="bg-[#EEF3F8] border border-gray-200 rounded-xl p-3 sm:p-4 min-w-0">
      <div className={`${TEXT} text-gray-500`}>{label}</div>
      <div className={`font-extrabold leading-tight tabular-nums
        ${featured ? 'text-[32px] sm:text-[44px]' : 'text-[26px] sm:text-[32px]'}
        ${isEmpty ? 'text-gray-400' : featured ? 'text-[#0A74BD]' : 'text-gray-900'}`}>
        {isEmpty ? '—' : `#${formatNumber(rank)}`}
      </div>
      {isEmpty ? (
        <div className={`${TEXT} text-gray-400`}>{emptyMessage}</div>
      ) : (
        <>
          <div className={`${TEXT} text-gray-600`}>
            of {formatNumber(total)} learners
            {topPct != null && (
              <> · <span className="font-semibold text-[#1D8F4E]">Top {formatDecimal(topPct)}%</span></>
            )}
          </div>
          <div className={`mt-1 ${TEXT} text-gray-600`}>{detail}</div>
        </>
      )}
    </div>
  );
}
