import { cn } from '@/lib/utils';

interface FilterChipProps {
  label: string;
  emoji?: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function FilterChip({
  label,
  emoji,
  active = false,
  onClick,
  className,
}: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium',
        'border transition-all duration-200',
        'hover:shadow-sm',
        active
          ? 'bg-primary text-white border-primary shadow-md'
          : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-primary/50',
        className
      )}
    >
      {emoji && <span className="text-base">{emoji}</span>}
      <span>{label}</span>
    </button>
  );
}
