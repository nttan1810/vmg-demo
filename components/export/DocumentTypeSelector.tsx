import { cn } from '@/lib/utils';

type DocumentType = 'collection_slip' | 'receipt' | 'tax_invoice';

interface DocumentTypeSelectorProps {
  selectedType: DocumentType;
  onTypeChange: (type: DocumentType) => void;
}

export function DocumentTypeSelector({ selectedType, onTypeChange }: DocumentTypeSelectorProps) {
  const types = [
    {
      value: 'collection_slip' as DocumentType,
      label: 'Phiếu thu',
      description: 'Dùng để xác nhận việc thu tiền từ khách hàng',
      icon: 'receipt_long',
    },
    {
      value: 'receipt' as DocumentType,
      label: 'Biên lai',
      description: 'Chứng từ thu tiền chính thức có giá trị pháp lý',
      icon: 'description',
    },
    {
      value: 'tax_invoice' as DocumentType,
      label: 'Hóa đơn VAT',
      description: 'Hóa đơn giá trị gia tăng cho doanh nghiệp',
      icon: 'request_quote',
    },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-[#0d141b] dark:text-white">
        Loại chứng từ
      </h3>
      {types.map((type) => (
        <label
          key={type.value}
          className={cn(
            'flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all',
            selectedType === type.value
              ? 'border-primary bg-primary/5 dark:bg-primary/10'
              : 'border-[#cfdbe7] dark:border-gray-700 hover:border-primary/50'
          )}
        >
          <input
            type="radio"
            name="documentType"
            value={type.value}
            checked={selectedType === type.value}
            onChange={() => onTypeChange(type.value)}
            className="mt-1"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className={cn(
                'material-symbols-outlined text-xl',
                selectedType === type.value ? 'text-primary' : 'text-[#4c739a] dark:text-slate-400'
              )}>
                {type.icon}
              </span>
              <h4 className={cn(
                'font-semibold text-sm',
                selectedType === type.value
                  ? 'text-primary'
                  : 'text-[#0d141b] dark:text-white'
              )}>
                {type.label}
              </h4>
            </div>
            <p className="text-xs text-[#4c739a] dark:text-slate-400">
              {type.description}
            </p>
          </div>
        </label>
      ))}
    </div>
  );
}
