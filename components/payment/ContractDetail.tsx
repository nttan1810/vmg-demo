import { PaymentContract } from '@/types/payment';
import { PaymentProgress } from './PaymentProgress';
import { InstallmentTimeline } from './InstallmentTimeline';
import { VietQRPanel } from './VietQRPanel';
import { Button } from '@/components/ui/Button';
import { MARKET_FLAGS, MARKET_LABELS } from '@/types/lead';

interface ContractDetailProps {
  contract: PaymentContract | null;
  onClose: () => void;
  onRecordPayment: (installmentId: string) => void;
  onSendReminder: () => void;
}

export function ContractDetail({
  contract,
  onClose,
  onRecordPayment,
  onSendReminder,
}: ContractDetailProps) {
  if (!contract) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 p-8 h-full flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-[#4c739a] dark:text-slate-400 mb-4">
            payments
          </span>
          <p className="text-[#4c739a] dark:text-slate-400">
            Chọn hợp đồng để xem chi tiết
          </p>
        </div>
      </div>
    );
  }

  const flag = contract.destination ? MARKET_FLAGS[contract.destination] : '';
  const destination = contract.destination ? MARKET_LABELS[contract.destination] : '';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[#e7edf3] dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-[#0d141b] dark:text-white">
            Chi tiết hợp đồng
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[#4c739a] dark:text-slate-400">
              close
            </span>
          </button>
        </div>

        {/* Customer Info */}
        <div className="flex items-start gap-3">
          <img
            src={contract.customerAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(contract.customerName)}&background=137fec&color=fff&rounded=true&size=48`}
            alt={contract.customerName}
            className="size-12 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-base font-semibold text-[#0d141b] dark:text-white">
              {contract.customerName}
            </h4>
            <p className="text-sm text-[#4c739a] dark:text-slate-400">
              {contract.contractNumber}
            </p>
            {contract.destination && (
              <div className="flex items-center gap-1 mt-1">
                <span className="text-sm">{flag}</span>
                <span className="text-xs text-[#4c739a] dark:text-slate-400">
                  {destination}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {/* Payment Progress */}
        <PaymentProgress contract={contract} />

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="primary"
            icon="payments"
            onClick={() => {
              const pendingInstallment = contract.installments.find(i => i.status === 'pending');
              if (pendingInstallment) {
                onRecordPayment(pendingInstallment.id);
              }
            }}
            className="flex-1"
          >
            Thanh toán
          </Button>
          <Button
            variant="secondary"
            icon="notifications"
            onClick={onSendReminder}
            className="flex-1"
          >
            Nhắc nợ
          </Button>
        </div>

        {/* Installment Timeline */}
        <InstallmentTimeline installments={contract.installments} />

        {/* VietQR Panel */}
        {contract.status !== 'completed' && <VietQRPanel contract={contract} />}

        {/* Recent Activity */}
        <div>
          <h4 className="text-sm font-bold text-[#0d141b] dark:text-white mb-3">
            Hoạt động gần đây
          </h4>
          <div className="space-y-2">
            {contract.recentActivity && contract.recentActivity.length > 0 ? (
              contract.recentActivity.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg"
                >
                  <span className="material-symbols-outlined text-primary text-lg flex-shrink-0">
                    history
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#0d141b] dark:text-white">
                      {activity.description}
                    </p>
                    <p className="text-xs text-[#4c739a] dark:text-slate-400 mt-0.5">
                      {activity.timestamp.toLocaleDateString('vi-VN')} - {activity.performedBy}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#4c739a] dark:text-slate-400 text-center py-4">
                Chưa có hoạt động nào
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
