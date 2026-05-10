import { LeadActivity } from '@/types/lead';
import { ActivityItem } from './ActivityItem';

interface ActivityTimelineProps {
  activities: LeadActivity[];
  onLoadMore?: () => void;
  hasMore?: boolean;
}

export function ActivityTimeline({ activities, onLoadMore, hasMore = false }: ActivityTimelineProps) {
  if (activities.length === 0) {
    return (
      <div className="text-center py-12">
        <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-700 mb-4">
          event_busy
        </span>
        <p className="text-gray-600 dark:text-gray-400">Chưa có hoạt động nào</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {activities.map((activity) => (
        <ActivityItem key={activity.id} activity={activity} />
      ))}

      {hasMore && (
        <div className="text-center pt-4">
          <button
            onClick={onLoadMore}
            className="text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1 mx-auto"
          >
            Xem thêm hoạt động cũ hơn
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
        </div>
      )}
    </div>
  );
}
