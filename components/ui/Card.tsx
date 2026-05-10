import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export function Card({
  children,
  className,
  padding = 'md',
  hover = false,
}: CardProps) {
  const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
  };

  return (
    <div
      className={cn(
        'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl',
        paddingStyles[padding],
        hover && 'transition-shadow hover:shadow-md',
        className
      )}
    >
      {children}
    </div>
  );
}

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  trend?: {
    value: string;
    direction: 'up' | 'down';
  };
  className?: string;
}

export function StatCard({
  icon,
  label,
  value,
  trend,
  className,
}: StatCardProps) {
  return (
    <Card className={className} hover>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={cn(
                  'material-symbols-outlined text-sm',
                  trend.direction === 'up' ? 'text-success' : 'text-danger'
                )}
              >
                {trend.direction === 'up' ? 'trending_up' : 'trending_down'}
              </span>
              <span
                className={cn(
                  'text-xs font-medium',
                  trend.direction === 'up' ? 'text-success' : 'text-danger'
                )}
              >
                {trend.value}
              </span>
            </div>
          )}
        </div>
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-2xl">
            {icon}
          </span>
        </div>
      </div>
    </Card>
  );
}
