'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Customer } from '@/types/customer';
import { convertNumberToWords } from '@/types/payment';

type DocumentType = 'collection_slip' | 'receipt' | 'tax_invoice';

interface DocumentFormData {
  customerId: string;
  customerName: string;
  customerAddress: string;
  amount: number;
  reason: string;
  issuedDate: Date;
  sendEmail: boolean;
}

interface DocumentFormProps {
  documentType: DocumentType;
  customers: Customer[];
  onPreviewUpdate: (data: DocumentFormData) => void;
  onDownload: () => void;
  onSaveAndPrint: () => void;
}

export function DocumentForm({
  documentType,
  customers,
  onPreviewUpdate,
  onDownload,
  onSaveAndPrint,
}: DocumentFormProps) {
  const [formData, setFormData] = useState<DocumentFormData>({
    customerId: '',
    customerName: '',
    customerAddress: '',
    amount: 0,
    reason: '',
    issuedDate: new Date(),
    sendEmail: false,
  });

  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCustomerSelect = (customer: Customer) => {
    const newData = {
      ...formData,
      customerId: customer.id,
      customerName: customer.name,
      customerAddress: customer.email, // Using email as address for demo
    };
    setFormData(newData);
    setShowCustomerSearch(false);
    setSearchQuery(customer.name);
    onPreviewUpdate(newData);
  };

  const handleFieldChange = (field: keyof DocumentFormData, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onPreviewUpdate(newData);
  };

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const quickReasons = [
    'Học phí kỳ 1',
    'Học phí kỳ 2',
    'Phí tư vấn',
    'Phí visa',
    'Phí hồ sơ',
  ];

  const amountInWords = formData.amount > 0 ? convertNumberToWords(formData.amount) : '';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 p-6">
      <h3 className="text-base font-bold text-[#0d141b] dark:text-white mb-6">
        Thông tin chứng từ
      </h3>

      <div className="space-y-4">
        {/* Customer Search */}
        <div className="relative">
          <label className="block text-sm font-medium text-[#4c739a] dark:text-slate-400 mb-2">
            Khách hàng <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Tìm kiếm khách hàng..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowCustomerSearch(true);
            }}
            onFocus={() => setShowCustomerSearch(true)}
            className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          {showCustomerSearch && searchQuery && (
            <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.slice(0, 5).map((customer) => (
                  <button
                    key={customer.id}
                    onClick={() => handleCustomerSelect(customer)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-3"
                  >
                    <img
                      src={customer.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(customer.name)}&background=137fec&color=fff&rounded=true&size=32`}
                      alt={customer.name}
                      className="size-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#0d141b] dark:text-white">
                        {customer.name}
                      </p>
                      <p className="text-xs text-[#4c739a] dark:text-slate-400">
                        {customer.email}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-[#4c739a] dark:text-slate-400">
                  Không tìm thấy khách hàng
                </div>
              )}
            </div>
          )}
        </div>

        {/* Customer Address */}
        <div>
          <label className="block text-sm font-medium text-[#4c739a] dark:text-slate-400 mb-2">
            Địa chỉ
          </label>
          <input
            type="text"
            value={formData.customerAddress}
            onChange={(e) => handleFieldChange('customerAddress', e.target.value)}
            placeholder="Nhập địa chỉ khách hàng"
            className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-[#4c739a] dark:text-slate-400 mb-2">
            Số tiền <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.amount || ''}
            onChange={(e) => handleFieldChange('amount', Number(e.target.value))}
            placeholder="0"
            className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          {amountInWords && (
            <p className="mt-2 text-xs text-primary font-medium italic">
              Bằng chữ: {amountInWords}
            </p>
          )}
        </div>

        {/* Issue Date */}
        <div>
          <label className="block text-sm font-medium text-[#4c739a] dark:text-slate-400 mb-2">
            Ngày lập
          </label>
          <input
            type="date"
            value={formData.issuedDate.toISOString().split('T')[0]}
            onChange={(e) => handleFieldChange('issuedDate', new Date(e.target.value))}
            className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Reason */}
        <div>
          <label className="block text-sm font-medium text-[#4c739a] dark:text-slate-400 mb-2">
            Lý do thu <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.reason}
            onChange={(e) => handleFieldChange('reason', e.target.value)}
            placeholder="Nhập lý do thu tiền"
            rows={3}
            className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
          />
          <div className="flex flex-wrap gap-2 mt-2">
            {quickReasons.map((reason) => (
              <button
                key={reason}
                onClick={() => handleFieldChange('reason', reason)}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-[#4c739a] dark:text-slate-400 rounded-full text-xs hover:bg-primary hover:text-white transition-colors"
              >
                {reason}
              </button>
            ))}
          </div>
        </div>

        {/* Send Email Checkbox */}
        <div className="flex items-center gap-2 pt-4 border-t border-[#e7edf3] dark:border-gray-700">
          <input
            type="checkbox"
            id="sendEmail"
            checked={formData.sendEmail}
            onChange={(e) => handleFieldChange('sendEmail', e.target.checked)}
            className="rounded border-[#cfdbe7] dark:border-gray-600"
          />
          <label htmlFor="sendEmail" className="text-sm text-[#4c739a] dark:text-slate-400">
            Gửi email cho khách hàng
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4">
          <Button
            variant="secondary"
            icon="download"
            onClick={onDownload}
            className="flex-1"
          >
            Tải PDF
          </Button>
          <Button
            variant="primary"
            icon="print"
            onClick={onSaveAndPrint}
            className="flex-1"
          >
            Lưu & In
          </Button>
        </div>
      </div>
    </div>
  );
}
