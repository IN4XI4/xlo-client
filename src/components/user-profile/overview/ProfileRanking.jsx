import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getUserRanking } from '../../../api/users.api';
import { formatDecimal, formatNumber } from '../formatNumber';
import { GlobalRankCard } from './GlobalRankCard';
import { ProfileRankingSkeleton } from './ProfileRankingSkeleton';
import { TopicRankings } from './TopicRankings';

const FETCH_DELAY_MS = 1300;

export function ProfileRanking({ userId }) {
  const [ranking, setRanking] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      getUserRanking(userId)
        .then((res) => { if (!cancelled) setRanking(res.data); })
        .catch((err) => { if (!cancelled) setError(err); });
    }, FETCH_DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [userId]);

  if (error) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center text-sm text-gray-500">
        Could not load rankings
      </div>
    );
  }
  if (!ranking) return <ProfileRankingSkeleton />;

  const { total_users: totalUsers, points, average_score: averageScore } = ranking;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-[18px] 2xl:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-3.5">
        <div>
          <div className="font-bold text-[15px] text-gray-900">Ranking</div>
          <div className="text-xs text-gray-500">Position among all Mixelo learners</div>
        </div>
        <Link to="/rankings"
          className="self-start flex-shrink-0 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-50">
          See full rankings
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 lg:gap-8">
        <div className="grid grid-cols-2 gap-2 sm:gap-3 content-start">
          <GlobalRankCard featured label="Global · by points" rank={points?.rank} total={totalUsers}
            topPct={points?.top_pct} detail={`${formatNumber(points?.value)} pts`}
            emptyMessage="No points earned yet" />
          <GlobalRankCard label="Global · by average score" rank={averageScore?.rank} total={totalUsers}
            topPct={averageScore?.top_pct} detail={`${formatDecimal(averageScore?.value)} average score`}
            emptyMessage="No assessments taken yet" />
        </div>
        <TopicRankings topics={ranking.topics} />
      </div>
    </div>
  );
}
