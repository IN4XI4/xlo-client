import { CategoriesRead } from './CategoriesRead';
import { LearningActivity } from './LearningActivity';
import { OverviewStats } from './OverviewStats';
import { ProfileBadges } from './ProfileBadges';
import { ProfileRanking } from './ProfileRanking';

export function OverviewTab({ userId, isAuthenticated, isOwner }) {
  return (
    <div className="flex flex-col gap-4">
      {isOwner && <OverviewStats />}
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
        <LearningActivity userId={userId} />
        <CategoriesRead userId={userId} />
      </div>
      {isAuthenticated && <ProfileBadges userId={userId} isOwner={isOwner} />}
      {isAuthenticated && <ProfileRanking userId={userId} />}
    </div>
  );
}
