import { CustomerTask } from '@/types/task';
import { TaskItem } from './TaskItem';

interface TaskChecklistProps {
  tasks: CustomerTask[];
  onToggleTask: (taskId: string) => void;
}

export function TaskChecklist({ tasks, onToggleTask }: TaskChecklistProps) {
  const overdueTasks = tasks.filter(
    (t) => t.status !== 'completed' && t.dueDate < new Date()
  );
  const pendingTasks = tasks.filter((t) => t.status !== 'completed');
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  // Find next upcoming deadline
  const upcomingTask = tasks
    .filter((t) => t.status !== 'completed' && t.dueDate >= new Date())
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())[0];

  const daysUntilNext = upcomingTask
    ? Math.ceil((upcomingTask.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-[#e7edf3] dark:border-gray-700 shadow-sm flex-1 flex flex-col">
      {/* Header & Tabs */}
      <div className="px-6 py-4 border-b border-[#e7edf3] dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">
            Checklist công việc
          </h3>
          <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-semibold">
            {pendingTasks.length} Tasks left
          </span>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[18px]">add_task</span>
            Thêm việc
          </button>
          <button className="p-2 text-[#4c739a] dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors border border-[#e7edf3] dark:border-gray-700">
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
          </button>
        </div>
      </div>

      {/* Alert Box for Upcoming/Overdue */}
      {(overdueTasks.length > 0 || (upcomingTask && daysUntilNext !== null && daysUntilNext <= 3)) && (
        <div className="mx-6 mt-6 p-4 bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 rounded-lg flex items-start gap-3">
          <span className="material-symbols-outlined text-orange-600 mt-0.5">warning</span>
          <div>
            {overdueTasks.length > 0 ? (
              <>
                <p className="text-sm font-bold text-orange-800 dark:text-orange-200">
                  Có {overdueTasks.length} tác vụ quá hạn!
                </p>
                <p className="text-sm text-orange-700 dark:text-orange-300 mt-0.5">
                  Vui lòng xử lý ngay để tránh ảnh hưởng đến tiến độ hồ sơ.
                </p>
              </>
            ) : upcomingTask && daysUntilNext !== null && daysUntilNext <= 3 ? (
              <>
                <p className="text-sm font-bold text-orange-800 dark:text-orange-200">
                  Sắp đến hạn!
                </p>
                <p className="text-sm text-orange-700 dark:text-orange-300 mt-0.5">
                  {upcomingTask.title} cần được hoàn thành trước ngày{' '}
                  {upcomingTask.dueDate.toLocaleDateString('vi-VN')}.
                </p>
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="p-6 flex flex-col gap-3">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-[#4c739a] dark:text-slate-400 text-sm">
            Chưa có tác vụ nào
          </div>
        ) : (
          tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
          ))
        )}
      </div>
    </div>
  );
}
