export type ContractStatus = 'awaiting_payment' | 'collecting' | 'completed' | 'overdue';
export type InstallmentStatus = 'pending' | 'paid' | 'overdue';
export type PaymentMethod = 'cash' | 'bank_transfer' | 'vietqr' | 'credit_card' | 'other';
export type DocumentType = 'collection_slip' | 'receipt' | 'tax_invoice';

export interface PaymentContract {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  contractNumber: string; // e.g., "HĐ-JP-001"
  program: string; // e.g., "Du học Nhật Bản"

  // Amounts
  totalValue: number;
  paidAmount: number;
  remainingAmount: number;

  // Status
  status: ContractStatus;

  // Installments
  installments: PaymentInstallment[];

  // Metadata
  createdAt: Date;
  nextDueDate?: Date;
}

export interface PaymentInstallment {
  id: string;
  contractId: string;
  installmentNumber: number;
  title: string; // e.g., "Đợt 1: Đặt cọc"
  amount: number;
  dueDate: Date;
  status: InstallmentStatus;
  paidDate?: Date;
  paymentMethod?: PaymentMethod;
}

export interface PaymentStats {
  totalToCollect: number;
  totalToCollectTrend: number;
  overdueDebt: number;
  overdueDebtTrend: number;
  collectedThisMonth: number;
  collectedTarget: number;
  dueWithin7Days: {
    contractCount: number;
    totalValue: number;
  };
}

export interface FinancialDocument {
  type: DocumentType;
  documentNumber: string;
  seriesNumber?: string; // Quyển số
  customerId: string;
  customerName: string;
  customerAddress?: string;
  studentId?: string;
  amount: number;
  amountInWords: string;
  reason: string;
  reasonTags?: string[]; // Quick tags like "Học phí kỳ 1", "Phí hồ sơ"
  issuedDate: Date;
  createdBy: string;

  // Signatories
  director?: string;
  accountant?: string;
  cashier?: string;
  payer?: string;

  // Company info
  companyName: string;
  companyAddress: string;
  companyTaxId: string;
  companyHotline: string;
}

export const CONTRACT_STATUS_LABELS: Record<ContractStatus, string> = {
  awaiting_payment: 'Chờ thanh toán',
  collecting: 'Đang thu',
  completed: 'Hoàn tất',
  overdue: 'Quá hạn',
};

export const CONTRACT_STATUS_COLORS: Record<ContractStatus, string> = {
  awaiting_payment: 'orange',
  collecting: 'blue',
  completed: 'green',
  overdue: 'red',
};

export const INSTALLMENT_STATUS_LABELS: Record<InstallmentStatus, string> = {
  pending: 'Chưa thanh toán',
  paid: 'Đã thanh toán',
  overdue: 'Quá hạn',
};

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  collection_slip: 'Phiếu Thu',
  receipt: 'Biên Lai',
  tax_invoice: 'Hóa Đơn GTGT',
};

export function formatCurrency(amount: number): string {
  return amount.toLocaleString('vi-VN') + ' ₫';
}

export function convertNumberToWords(num: number): string {
  if (num === 0) return 'Không đồng';

  const ones = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const tens = ['', 'mười', 'hai mươi', 'ba mươi', 'bốn mươi', 'năm mươi', 'sáu mươi', 'bảy mươi', 'tám mươi', 'chín mươi'];
  const scales = ['', 'nghìn', 'triệu', 'tỷ'];

  function convertHundreds(n: number): string {
    if (n === 0) return '';
    let result = '';
    const hundred = Math.floor(n / 100);
    const remainder = n % 100;

    if (hundred > 0) {
      result += ones[hundred] + ' trăm ';
    }

    if (remainder > 0) {
      const ten = Math.floor(remainder / 10);
      const one = remainder % 10;

      if (ten > 1) {
        result += tens[ten] + ' ';
        if (one > 0) {
          result += ones[one] + ' ';
        }
      } else if (ten === 1) {
        result += 'mười ';
        if (one > 0) {
          result += ones[one] + ' ';
        }
      } else {
        if (hundred > 0) {
          result += 'lẻ ';
        }
        result += ones[one] + ' ';
      }
    }

    return result.trim();
  }

  const groups = [];
  let tempNum = num;

  while (tempNum > 0) {
    groups.unshift(tempNum % 1000);
    tempNum = Math.floor(tempNum / 1000);
  }

  let result = '';
  for (let i = 0; i < groups.length; i++) {
    if (groups[i] > 0) {
      result += convertHundreds(groups[i]) + ' ' + scales[groups.length - i - 1] + ' ';
    }
  }

  return result.trim().charAt(0).toUpperCase() + result.trim().slice(1) + ' đồng';
}
