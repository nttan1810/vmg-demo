import { LeadActivity } from '@/types/lead';

interface ActivityItemProps {
  activity: LeadActivity;
}

function getActivityIcon(type: LeadActivity['type']): { icon: string; color: string } {
  switch (type) {
    case 'call_outgoing':
    case 'call_incoming':
      return { icon: 'call', color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' };
    case 'zalo':
      return { icon: 'chat', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' };
    case 'email':
      return { icon: 'mail', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' };
    case 'sms':
      return { icon: 'sms', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' };
    case 'meeting':
      return { icon: 'groups', color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' };
    case 'note':
      return { icon: 'note', color: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400' };
    case 'system':
      return { icon: 'smart_toy', color: 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-500' };
    default:
      return { icon: 'info', color: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400' };
  }
}

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (hours < 24) {
    const timeStr = date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    return `${timeStr} - Hôm nay`;
  } else if (days === 1) {
    const timeStr = date.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    return `${timeStr} - Hôm qua`;
  } else {
    return date.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }
}

export function ActivityItem({ activity }: ActivityItemProps) {
  const { icon, color } = getActivityIcon(activity.type);

  return (
    <div className="flex gap-4">
      {/* Icon */}
      <div className={`flex-shrink-0 size-10 rounded-full ${color} flex items-center justify-center`}>
        <span className="material-symbols-outlined text-xl">{icon}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="font-semibold text-[#0d141b] dark:text-white flex items-center gap-2">
            {activity.title}
            {activity.type === 'zalo' && (
              <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            )}
          </h4>
          <span className="text-xs text-[#4c739a] dark:text-slate-400 whitespace-nowrap">
            {formatTimestamp(activity.timestamp)}
          </span>
        </div>

        {/* User info for calls */}
        {(activity.type === 'call_outgoing' || activity.type === 'call_incoming') && (
          <p className="text-sm text-[#4c739a] dark:text-slate-400 mb-2">
            Người gọi: {activity.user}
          </p>
        )}

        {/* Description */}
        {activity.description && (
          <p className="text-sm text-[#0d141b] dark:text-white mb-2">{activity.description}</p>
        )}

        {/* Call status and duration */}
        {activity.callStatus && (
          <div className="flex items-center gap-3 mt-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded text-xs font-medium border border-green-200 dark:border-green-800">
              Đã nghe máy
            </span>
            {activity.duration && (
              <span className="text-xs text-[#4c739a] dark:text-slate-400">
                Thời lượng: {activity.duration}
              </span>
            )}
          </div>
        )}

        {/* File attachment */}
        {activity.attachment && (
          <div className="mt-2 inline-flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-red-500">picture_as_pdf</span>
            <span className="text-sm text-[#0d141b] dark:text-white font-medium">
              {activity.attachment.name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
