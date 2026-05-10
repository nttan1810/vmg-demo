import { TaskActivity } from '@/types/task';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface ActivityFeedProps {
  activities: TaskActivity[];
}

const activityConfig = {
  task_completed: {
    icon: 'check',
    iconBg: 'bg-green-100 dark:bg-green-900',
    iconColor: 'text-green-600',
  },
  task_created: {
    icon: 'add_task',
    iconBg: 'bg-blue-100 dark:bg-blue-900',
    iconColor: 'text-primary',
  },
  document_uploaded: {
    icon: 'upload_file',
    iconBg: 'bg-purple-100 dark:bg-purple-900',
    iconColor: 'text-purple-600',
  },
  stage_changed: {
    icon: 'arrow_forward',
    iconBg: 'bg-gray-100 dark:bg-gray-700',
    iconColor: 'text-gray-600',
  },
  comment_added: {
    icon: 'edit_note',
    iconBg: 'bg-blue-100 dark:bg-blue-900',
    iconColor: 'text-primary',
  },
  payment_received: {
    icon: 'payments',
    iconBg: 'bg-green-100 dark:bg-green-900',
    iconColor: 'text-green-600',
  },
  meeting_scheduled: {
    icon: 'event',
    iconBg: 'bg-blue-100 dark:bg-blue-900',
    iconColor: 'text-primary',
  },
};

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-base font-bold text-[#0d141b] dark:text-white px-1">
        Hoạt động gần đây
      </h3>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-[#e7edf3] dark:border-gray-700 p-6 shadow-sm">
        <div className="relative border-l border-[#e7edf3] dark:border-gray-700 ml-3 space-y-6">
          {activities.length === 0 ? (
            <div className="ml-6 text-center py-8 text-[#4c739a] dark:text-slate-400 text-sm">
              Chưa có hoạt động nào
            </div>
          ) : (
            activities.map((activity) => {
              const config = activityConfig[activity.type] || activityConfig.comment_added;
              const timeAgo = formatDistanceToNow(activity.timestamp, {
                addSuffix: true,
                locale: vi,
              });

              return (
                <div key={activity.id} className="mb-6 ml-6 relative">
                  <span
                    className={cn(
                      'flex absolute -left-[31px] justify-center items-center w-6 h-6 rounded-full ring-4 ring-white dark:ring-gray-800',
                      config.iconBg
                    )}
                  >
                    <span className={cn('material-symbols-outlined text-xs', config.iconColor)}>
                      {config.icon}
                    </span>
                  </span>

                  <h4 className="flex items-center mb-0.5 text-sm font-semibold text-[#0d141b] dark:text-white">
                    {activity.type === 'task_completed' && 'Hoàn thành tác vụ'}
                    {activity.type === 'task_created' && 'Tạo tác vụ mới'}
                    {activity.type === 'document_uploaded' && 'Tải tài liệu lên'}
                    {activity.type === 'stage_changed' && 'Chuyển giai đoạn'}
                    {activity.type === 'comment_added' && 'Ghi chú mới'}
                    {activity.type === 'payment_received' && 'Thanh toán'}
                    {activity.type === 'meeting_scheduled' && 'Lịch hẹn'}
                  </h4>

                  <time className="block mb-2 text-xs font-normal leading-none text-[#4c739a] dark:text-slate-400">
                    {timeAgo}
                  </time>

                  {activity.type === 'comment_added' ? (
                    <p className="mb-2 text-sm font-normal text-[#4c739a] dark:text-slate-400 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-[#e7edf3] dark:border-gray-700">
                      {activity.description}
                    </p>
                  ) : (
                    <p className="text-sm font-normal text-[#4c739a] dark:text-slate-400">
                      {activity.description}
                    </p>
                  )}

                  <div className="flex items-center gap-2 mt-2">
                    <div
                      className="size-5 rounded-full bg-cover"
                      style={{
                        backgroundImage: `url(https://ui-avatars.com/api/?name=${encodeURIComponent(activity.performedBy)}&background=137fec&color=fff&rounded=true&size=20)`,
                      }}
                    />
                    <span className="text-xs text-[#4c739a] dark:text-slate-400">
                      {activity.performedBy}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
