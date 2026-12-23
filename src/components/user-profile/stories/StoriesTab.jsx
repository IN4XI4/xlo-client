import { useState } from 'react';

import { SegmentedTabs } from '../SegmentedTabs';
import { ConsumedStories } from './ConsumedStories';
import { CreatedStories } from './CreatedStories';
import { LikedStories } from './LikedStories';

const SECTIONS = [
  { key: 'created', label: 'Created' },
  { key: 'liked', label: 'Liked' },
  { key: 'consumed', label: 'Consumed' },
];

export function StoriesTab({ userId, isOwner, isActive }) {
  const [section, setSection] = useState('created');

  return (
    <div className="flex flex-col gap-4">
      <SegmentedTabs items={SECTIONS} active={section} onChange={setSection} />
      {section === 'created' && <CreatedStories userId={userId} isOwner={isOwner} isActive={isActive} />}
      {section === 'liked' && <LikedStories />}
      {section === 'consumed' && <ConsumedStories />}
    </div>
  );
}
