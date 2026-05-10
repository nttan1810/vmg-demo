'use client';

import { QRCodeSVG } from 'qrcode.react';
import { PaymentContract } from '@/types/payment';
import { formatCurrency } from '@/types/payment';

interface VietQRPanelProps {
  contract: PaymentContract;
}

export function VietQRPanel({ contract }: VietQRPanelProps) {
  // VietQR format: bank_bin|account_number|amount|description
  // Example for testing purposes
  const qrData = `00020101021238570010A00000072701270006970436011201234567890208QRIBFTTA53037045802VN5914VMG Education6005Hanoi62${String(contract.remainingAmount).padStart(10, '0')}6304${contract.contractNumber}`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 p-6">
      <h4 className="text-sm font-bold text-[#0d141b] dark:text-white mb-4">
        Quét mã thanh toán
      </h4>

      {/* QR Code */}
      <div className="flex flex-col items-center mb-4">
        <div className="bg-white p-4 rounded-lg border-2 border-primary/20">
          <QRCodeSVG
            value={qrData}
            size={200}
            level="H"
            includeMargin={false}
          />
        </div>
        <p className="text-xs text-[#4c739a] dark:text-slate-400 mt-3 text-center">
          Quét mã QR bằng ứng dụng ngân hàng để thanh toán
        </p>
      </div>

      {/* Payment Info */}
      <div className="space-y-3 pt-4 border-t border-[#e7edf3] dark:border-gray-700">
        <div className="flex justify-between">
          <span className="text-sm text-[#4c739a] dark:text-slate-400">Ngân hàng:</span>
          <span className="text-sm font-medium text-[#0d141b] dark:text-white">VietinBank</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-[#4c739a] dark:text-slate-400">Số tài khoản:</span>
          <span className="text-sm font-medium text-[#0d141b] dark:text-white">123456789</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-[#4c739a] dark:text-slate-400">Chủ tài khoản:</span>
          <span className="text-sm font-medium text-[#0d141b] dark:text-white">VMG Education</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-[#e7edf3] dark:border-gray-700">
          <span className="text-sm text-[#4c739a] dark:text-slate-400">Số tiền:</span>
          <span className="text-base font-bold text-primary">
            {formatCurrency(contract.remainingAmount)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-[#4c739a] dark:text-slate-400">Nội dung:</span>
          <span className="text-sm font-medium text-[#0d141b] dark:text-white">
            {contract.contractNumber}
          </span>
        </div>
      </div>

      {/* Warning */}
      <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
        <div className="flex gap-2">
          <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-400 text-sm flex-shrink-0">
            info
          </span>
          <p className="text-xs text-yellow-700 dark:text-yellow-300">
            Vui lòng giữ nguyên nội dung chuyển khoản để hệ thống tự động đối soát thanh toán
          </p>
        </div>
      </div>
    </div>
  );
}
