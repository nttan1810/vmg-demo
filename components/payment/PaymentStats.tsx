import { PaymentStats as PaymentStatsType } from '@/types/payment';
import { formatCurrency } from '@/types/payment';
import { cn } from '@/lib/utils';

interface PaymentStatsProps {
  stats: PaymentStatsType;
}

export function PaymentStats({ stats }: PaymentStatsProps) {
  const statCards = [
    {
      label: 'Tổng cần thu',
      value: formatCurrency(stats.totalToCollect),
      icon: 'account_balance_wallet',
      color: 'bg-blue-500',
      trend: null,
    },
    {
      label: 'Nợ quá hạn',
      value: formatCurrency(stats.overdueDebt),
      icon: 'warning',
      color: 'bg-red-500',
      trend: stats.overdueCount > 0 ? `${stats.overdueCount} hợp đồng` : null,
    },
    {
      label: 'Thu trong tháng',
      value: formatCurrency(stats.collectedThisMonth),
      icon: 'trending_up',
      color: 'bg-green-500',
      trend: stats.monthlyGrowth > 0 ? `+${stats.monthlyGrowth}%` : null,
    },
    {
      label: 'Đến hạn trong 7 ngày',
      value: formatCurrency(stats.dueWithin7Days),
      icon: 'schedule',
      color: 'bg-orange-500',
      trend: stats.upcomingCount > 0 ? `${stats.upcomingCount} khoản` : null,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={cn('size-12 rounded-lg flex items-center justify-center', stat.color)}>
              <span className="material-symbols-outlined text-white text-2xl">
                {stat.icon}
              </span>
            </div>
            {stat.trend && (
              <span className="text-xs font-medium text-[#4c739a] dark:text-slate-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                {stat.trend}
              </span>
            )}
          </div>
          <p className="text-sm text-[#4c739a] dark:text-slate-400 mb-1">
            {stat.label}
          </p>
          <p className="text-2xl font-bold text-[#0d141b] dark:text-white">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
