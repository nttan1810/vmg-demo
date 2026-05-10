import { CustomerTask } from '@/types/task';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';

interface TaskItemProps {
  task: CustomerTask;
  onToggle: (taskId: string) => void;
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  const isOverdue = task.status !== 'completed' && task.dueDate < new Date();
  const isCompleted = task.status === 'completed';
  const daysUntilDue = Math.ceil((task.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div
      className={cn(
        'group flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-lg border transition-all hover:shadow-md',
        isOverdue && !isCompleted && 'border-red-200 bg-red-50/30 dark:bg-red-900/10 dark:border-red-900/30',
        isCompleted && 'border-[#e7edf3] dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 opacity-75 hover:opacity-100',
        !isOverdue && !isCompleted && 'border-[#e7edf3] dark:border-gray-700 bg-white dark:bg-gray-800/20 hover:border-primary/50'
      )}
    >
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(task.id)}
          className="size-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
        />
        <div className="flex flex-col">
          <span
            className={cn(
              'text-sm font-semibold line-clamp-1',
              isCompleted && 'font-medium text-[#4c739a] dark:text-slate-400 line-through',
              !isCompleted && 'text-[#0d141b] dark:text-white'
            )}
          >
            {task.title}
          </span>
          {isCompleted && task.completedAt ? (
            <span className="text-xs text-green-600 font-medium flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              Hoàn thành: {task.completedAt.toLocaleDateString('vi-VN')}
            </span>
          ) : isOverdue ? (
            <span className="text-xs text-red-600 font-medium flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-[14px]">event_busy</span>
              Deadline: {task.dueDate.toLocaleDateString('vi-VN')} (Quá hạn {Math.abs(daysUntilDue)} ngày)
            </span>
          ) : (
            <span className="text-xs text-[#4c739a] dark:text-slate-400 flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-[14px]">event</span>
              Deadline: {task.dueDate.toLocaleDateString('vi-VN')}
              {daysUntilDue >= 0 && daysUntilDue <= 7 && ` (Còn ${daysUntilDue} ngày)`}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0">
        {/* Assignees */}
        <div className="flex -space-x-2">
          {task.assignees && task.assignees.length > 0 ? (
            task.assignees.slice(0, 2).map((assignee, idx) => (
              <div
                key={idx}
                className="size-8 rounded-full border-2 border-white dark:border-gray-800 bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://ui-avatars.com/api/?name=${encodeURIComponent(assignee)}&background=137fec&color=fff&rounded=true&size=32)`,
                }}
                title={assignee}
              />
            ))
          ) : (
            <div className="size-8 rounded-full border-2 border-white dark:border-gray-800 bg-gray-200 text-xs flex items-center justify-center font-bold text-gray-600">
              NV
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1">
          <button
            className={cn(
              'p-2 rounded-lg transition-colors',
              isCompleted
                ? 'text-[#4c739a] dark:text-slate-400 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800'
                : 'text-[#4c739a] dark:text-slate-400 hover:text-primary hover:bg-white dark:hover:bg-gray-800'
            )}
            title={isCompleted ? 'View' : 'Upload Document'}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isCompleted ? 'visibility' : 'upload_file'}
            </span>
          </button>
          {!isCompleted && (
            <button
              className="p-2 text-[#4c739a] dark:text-slate-400 hover:text-primary hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-colors"
              title="More Options"
            >
              <span className="material-symbols-outlined text-[20px]">more_vert</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
