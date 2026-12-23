import { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import { getUserStories } from '../../../api/users.api';
import { CreatedStoryRow, METRIC_CLASS, ROW_GRID_CLASS } from './CreatedStoryRow';
import { CreatedStoryRowSkeleton } from './CreatedStoryRowSkeleton';

const ORDERING_OPTIONS = [
  { value: '-created_time', label: 'Newest first' },
  { value: '-views_count', label: 'Most viewed' },
  { value: '-likes_count', label: 'Most liked' },
  { value: '-comments_count', label: 'Most replies' },
];

const PAGE_SIZE = 20;
const SKELETON_COUNT = 6;

export function CreatedStories({ userId, isOwner, isActive }) {
  const [ordering, setOrdering] = useState(ORDERING_OPTIONS[0].value);
  const [stories, setStories] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const pageRef = useRef(1);
  const controllerRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;
    pageRef.current = 1;
    setLoading(true);
    loadStories(1, controller.signal);
    return () => controller.abort();
  }, [userId, ordering]);

  async function loadStories(page, signal) {
    try {
      const res = await getUserStories(userId, { ordering, page, pageSize: PAGE_SIZE }, signal);
      setStories((prev) => (page === 1 ? res.data.results : [...prev, ...res.data.results]));
      setHasMore(Boolean(res.data.next));
      setError(null);
    } catch (err) {
      if (err.code === 'ERR_CANCELED') return;
      console.error('Failed to load user stories:', err);
      if (page === 1) setStories([]);
      setHasMore(false);
      setError(err);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }

  const loadMore = () => {
    pageRef.current += 1;
    loadStories(pageRef.current, controllerRef.current.signal);
  };

  const isEmpty = !loading && stories.length === 0;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-[18px] 2xl:px-6">
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="font-bold text-[15px] text-gray-900">{isOwner ? 'Your stories' : 'Stories'}</div>
        <label className="flex items-center gap-2.5 text-xs text-gray-600">
          Sort by
          <select value={ordering} onChange={(e) => setOrdering(e.target.value)}
            className="rounded-[10px] border border-gray-200 bg-white py-1.5 pl-2.5 pr-8 text-[13px] text-gray-900 focus:border-[#3DB1FF] focus:ring-[#3DB1FF]">
            {ORDERING_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
      </div>
      {isEmpty && (
        <div className="py-10 text-center text-sm text-gray-500">
          {error ? 'Could not load stories' : isOwner ? "You haven't created any stories yet" : 'No stories yet'}
        </div>
      )}
      {!isEmpty && (
        <div className={`${ROW_GRID_CLASS} border-b border-gray-200 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-500`}>
          <div />
          <div>Story</div>
          <div className={METRIC_CLASS}>Views</div>
          <div className={METRIC_CLASS}>Likes</div>
          <div className={METRIC_CLASS}>Replies</div>
          <div className={METRIC_CLASS}>Cards</div>
        </div>
      )}
      {loading && Array.from({ length: SKELETON_COUNT }).map((_, i) => <CreatedStoryRowSkeleton key={i} />)}
      {!loading && !isEmpty && (
        <InfiniteScroll
          dataLength={stories.length}
          scrollThreshold="95%"
          next={loadMore}
          hasMore={hasMore && isActive}
          loader={<CreatedStoryRowSkeleton />}
          endMessage={!hasMore && (
            <div className="pt-3 text-center text-xs text-gray-500">
              {error ? 'Could not load more stories' : 'You have seen it all!'}
            </div>
          )}
        >
          {stories.map((story) => <CreatedStoryRow key={story.id} story={story} />)}
        </InfiniteScroll>
      )}
    </div>
  );
}
