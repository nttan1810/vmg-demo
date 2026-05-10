import { WorkflowStage, WORKFLOW_STAGE_LABELS, WORKFLOW_STAGE_COLORS } from '@/types/customer';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
  stage: WorkflowStage;
  count: number;
  children: React.ReactNode;
  onAddNew?: () => void;
}

export function KanbanColumn({ stage, count, children, onAddNew }: KanbanColumnProps) {
  const label = WORKFLOW_STAGE_LABELS[stage];
  const color = WORKFLOW_STAGE_COLORS[stage];

  const dotColors = {
    gray: 'bg-gray-400',
    yellow: 'bg-yellow-400',
    orange: 'bg-orange-400',
    blue: 'bg-blue-400',
    purple: 'bg-purple-400',
    teal: 'bg-teal-400',
    green: 'bg-green-400',
  };

  const bgColors = {
    gray: 'bg-gray-50 dark:bg-gray-800/50',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20',
    orange: 'bg-orange-50 dark:bg-orange-900/20',
    blue: 'bg-blue-50 dark:bg-blue-900/20',
    purple: 'bg-purple-50 dark:bg-purple-900/20',
    teal: 'bg-teal-50 dark:bg-teal-900/20',
    green: 'bg-green-50 dark:bg-green-900/20',
  };

  return (
    <div className="flex flex-col min-w-[300px] max-w-[320px] bg-gray-100 dark:bg-gray-900 rounded-lg p-3">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={cn('size-2 rounded-full', dotColors[color])} />
          <h3 className="font-bold text-sm text-[#0d141b] dark:text-white">{label}</h3>
          <span className="px-2 py-0.5 bg-white dark:bg-gray-800 text-[#4c739a] dark:text-slate-400 rounded-full text-xs font-semibold">
            {count}
          </span>
        </div>
        {onAddNew && (
          <button
            onClick={onAddNew}
            className="size-6 flex items-center justify-center rounded hover:bg-white dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-lg text-[#4c739a] dark:text-slate-400">
              add
            </span>
          </button>
        )}
      </div>

      {/* Column Content */}
      <div className={cn('flex-1 rounded-lg p-2 space-y-3 min-h-[400px]', bgColors[color])}>
        {children}
      </div>
    </div>
  );
}
