import { PaymentContract } from '@/types/payment';
import { formatCurrency } from '@/types/payment';

interface PaymentProgressProps {
  contract: PaymentContract;
}

export function PaymentProgress({ contract }: PaymentProgressProps) {
  const completionPercent = (contract.paidAmount / contract.totalValue) * 100;

  return (
    <div className="bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10 rounded-lg p-6">
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400">
            Tiến độ thanh toán
          </span>
          <span className="text-lg font-bold text-primary">
            {Math.round(completionPercent)}%
          </span>
        </div>
        <div className="h-3 bg-white dark:bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-500"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      {/* Amount Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">
            Tổng giá trị
          </p>
          <p className="text-sm font-bold text-[#0d141b] dark:text-white">
            {formatCurrency(contract.totalValue)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">
            Đã thanh toán
          </p>
          <p className="text-sm font-bold text-green-600 dark:text-green-400">
            {formatCurrency(contract.paidAmount)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">
            Còn lại
          </p>
          <p className="text-sm font-bold text-orange-600 dark:text-orange-400">
            {formatCurrency(contract.remainingAmount)}
          </p>
        </div>
      </div>
    </div>
  );
}
