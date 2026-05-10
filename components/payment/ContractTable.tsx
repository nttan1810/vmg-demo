import { PaymentContract } from '@/types/payment';
import { formatCurrency } from '@/types/payment';
import { cn } from '@/lib/utils';

interface ContractTableProps {
  contracts: PaymentContract[];
  selectedContractId?: string;
  onSelectContract: (contract: PaymentContract) => void;
}

export function ContractTable({
  contracts,
  selectedContractId,
  onSelectContract,
}: ContractTableProps) {
  const getStatusBadge = (status: PaymentContract['status']) => {
    switch (status) {
      case 'awaiting_payment':
        return { label: 'Chờ thanh toán', color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' };
      case 'collecting':
        return { label: 'Đang thu', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' };
      case 'completed':
        return { label: 'Hoàn thành', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' };
      case 'overdue':
        return { label: 'Quá hạn', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' };
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-900 border-b border-[#e7edf3] dark:border-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Hợp đồng
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Khách hàng
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Tổng giá trị
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Còn lại
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Trạng thái
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e7edf3] dark:divide-gray-700">
            {contracts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[#4c739a] dark:text-slate-400">
                  Không có hợp đồng nào
                </td>
              </tr>
            ) : (
              contracts.map((contract) => {
                const statusBadge = getStatusBadge(contract.status);
                const completionPercent = (contract.paidAmount / contract.totalValue) * 100;

                return (
                  <tr
                    key={contract.id}
                    onClick={() => onSelectContract(contract)}
                    className={cn(
                      'hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors',
                      selectedContractId === contract.id && 'bg-primary/5 dark:bg-primary/10'
                    )}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-lg">
                          description
                        </span>
                        <span className="text-sm font-medium text-[#0d141b] dark:text-white">
                          {contract.contractNumber}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-[#0d141b] dark:text-white">
                          {contract.customerName}
                        </p>
                        {contract.nextDueDate && (
                          <p className="text-xs text-[#4c739a] dark:text-slate-400">
                            Kỳ hạn: {contract.nextDueDate.toLocaleDateString('vi-VN')}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="text-sm font-semibold text-[#0d141b] dark:text-white">
                        {formatCurrency(contract.totalValue)}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                        {formatCurrency(contract.remainingAmount)}
                      </p>
                      <div className="mt-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                        <div
                          className="bg-primary h-1 rounded-full transition-all"
                          style={{ width: `${completionPercent}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn('px-2 py-1 rounded-full text-xs font-medium', statusBadge.color)}>
                        {statusBadge.label}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
