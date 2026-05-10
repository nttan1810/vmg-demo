'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCustomerStore } from '@/store/customerStore';
import { DocumentTypeSelector } from '@/components/export/DocumentTypeSelector';
import { DocumentForm } from '@/components/export/DocumentForm';
import { DocumentPreview } from '@/components/export/DocumentPreview';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';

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

export function ExportDocumentContainer() {
  const router = useRouter();
  const { customers } = useCustomerStore();

  const [documentType, setDocumentType] = useState<DocumentType>('collection_slip');
  const [formData, setFormData] = useState<DocumentFormData>({
    customerId: '',
    customerName: '',
    customerAddress: '',
    amount: 0,
    reason: '',
    issuedDate: new Date(),
    sendEmail: false,
  });

  const handlePreviewUpdate = (data: DocumentFormData) => {
    setFormData(data);
  };

  const handleDownload = () => {
    alert('Tính năng tải PDF đang được phát triển.\nChứng từ sẽ được tạo file PDF và tải xuống.');
  };

  const handleSaveAndPrint = () => {
    if (!formData.customerName || !formData.amount || !formData.reason) {
      alert('Vui lòng điền đầy đủ thông tin bắt buộc (Khách hàng, Số tiền, Lý do thu)');
      return;
    }

    if (formData.sendEmail) {
      alert(`Đã lưu chứng từ và gửi email tới ${formData.customerName}.\n\nSẵn sàng in ấn...`);
    } else {
      alert('Đã lưu chứng từ.\n\nSẵn sàng in ấn...');
    }

    // In practice, this would trigger print dialog
    // window.print();
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Customers', href: '/customers' },
          { label: 'Xuất chứng từ', href: '/customers/export-document' },
        ]}
      />

      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            Xuất Chứng từ Tài chính
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            Tạo phiếu thu, biên lai, và hóa đơn VAT
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            icon="arrow_back"
            onClick={() => router.push('/customers/payments')}
          >
            Quay lại
          </Button>
        </div>
      </div>

      {/* Main Content - Dual Pane Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Form (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Document Type Selector */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 p-6">
            <DocumentTypeSelector
              selectedType={documentType}
              onTypeChange={setDocumentType}
            />
          </div>

          {/* Document Form */}
          <DocumentForm
            documentType={documentType}
            customers={customers}
            onPreviewUpdate={handlePreviewUpdate}
            onDownload={handleDownload}
            onSaveAndPrint={handleSaveAndPrint}
          />
        </div>

        {/* Right Column - Preview (7 cols) */}
        <div className="lg:col-span-7">
          <div className="sticky top-6">
            <DocumentPreview documentType={documentType} data={formData} />
          </div>
        </div>
      </div>
    </div>
  );
}
