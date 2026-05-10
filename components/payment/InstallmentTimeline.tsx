import { PaymentInstallment } from '@/types/payment';
import { formatCurrency } from '@/types/payment';
import { cn } from '@/lib/utils';

interface InstallmentTimelineProps {
  installments: PaymentInstallment[];
}

export function InstallmentTimeline({ installments }: InstallmentTimelineProps) {
  const getStatusIcon = (status: PaymentInstallment['status']) => {
    switch (status) {
      case 'paid':
        return { icon: 'check_circle', color: 'text-green-500 bg-green-50 dark:bg-green-900/30' };
      case 'overdue':
        return { icon: 'error', color: 'text-red-500 bg-red-50 dark:bg-red-900/30' };
      case 'pending':
        return { icon: 'schedule', color: 'text-gray-500 bg-gray-50 dark:bg-gray-800' };
    }
  };

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-bold text-[#0d141b] dark:text-white">
        Lịch thanh toán
      </h4>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-[#e7edf3] dark:bg-gray-700" />

        {/* Installments */}
        <div className="space-y-4">
          {installments.map((installment) => {
            const statusData = getStatusIcon(installment.status);
            const isOverdue = installment.status === 'overdue';

            return (
              <div
                key={installment.id}
                className={cn(
                  'relative flex gap-4 p-4 rounded-lg border transition-all',
                  installment.status === 'paid'
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                    : isOverdue
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                    : 'bg-white dark:bg-gray-800 border-[#cfdbe7] dark:border-gray-700'
                )}
              >
                {/* Icon */}
                <div className={cn('flex-shrink-0 size-12 rounded-full flex items-center justify-center z-10', statusData.color)}>
                  <span className={cn('material-symbols-outlined text-xl', statusData.color.split(' ')[0])}>
                    {statusData.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h5 className="text-sm font-semibold text-[#0d141b] dark:text-white">
                        {installment.title}
                      </h5>
                      <p className="text-xs text-[#4c739a] dark:text-slate-400 mt-0.5">
                        Đợt {installment.installmentNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-[#0d141b] dark:text-white">
                        {formatCurrency(installment.amount)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    {/* Due Date */}
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-[#4c739a] dark:text-slate-400">
                        event
                      </span>
                      <span className={cn(
                        isOverdue
                          ? 'text-red-600 dark:text-red-400 font-semibold'
                          : 'text-[#4c739a] dark:text-slate-400'
                      )}>
                        {installment.dueDate.toLocaleDateString('vi-VN')}
                      </span>
                    </div>

                    {/* Paid Date */}
                    {installment.paidDate && (
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs text-green-600 dark:text-green-400">
                          paid
                        </span>
                        <span className="text-green-600 dark:text-green-400 font-medium">
                          Đã thanh toán: {installment.paidDate.toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                    )}

                    {/* Payment Method */}
                    {installment.paymentMethod && (
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs text-[#4c739a] dark:text-slate-400">
                          account_balance
                        </span>
                        <span className="text-[#4c739a] dark:text-slate-400">
                          {installment.paymentMethod}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
