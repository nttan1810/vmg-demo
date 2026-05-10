import {
  PermissionLevel,
  PERMISSION_LEVEL_LABELS,
  PERMISSION_LEVEL_COLORS,
  PERMISSION_LEVEL_ICONS,
} from '@/types/document';
import { cn } from '@/lib/utils';

interface PermissionBadgeProps {
  permission: PermissionLevel;
  className?: string;
}

export function PermissionBadge({ permission, className }: PermissionBadgeProps) {
  const label = PERMISSION_LEVEL_LABELS[permission];
  const icon = PERMISSION_LEVEL_ICONS[permission];
  const color = PERMISSION_LEVEL_COLORS[permission];

  const colorClasses = {
    green: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800',
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border',
        colorClasses[color],
        className
      )}
    >
      <span className="material-symbols-outlined text-sm">{icon}</span>
      {label}
    </span>
  );
}
