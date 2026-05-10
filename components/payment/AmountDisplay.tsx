import { formatCurrency } from '@/types/payment';
import { cn } from '@/lib/utils';

interface AmountDisplayProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'default' | 'success' | 'danger' | 'warning';
  className?: string;
}

export function AmountDisplay({
  amount,
  size = 'md',
  color = 'default',
  className,
}: AmountDisplayProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-2xl',
  };

  const colorClasses = {
    default: 'text-[#0d141b] dark:text-white',
    success: 'text-green-600 dark:text-green-400',
    danger: 'text-red-600 dark:text-red-400',
    warning: 'text-orange-600 dark:text-orange-400',
  };

  return (
    <span className={cn('font-semibold', sizeClasses[size], colorClasses[color], className)}>
      {formatCurrency(amount)}
    </span>
  );
}
