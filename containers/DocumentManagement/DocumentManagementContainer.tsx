'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCustomerStore } from '@/store/customerStore';
import { DocumentTable } from '@/components/document/DocumentTable';
import { DocumentPreview } from '@/components/document/DocumentPreview';
import { UploadZone } from '@/components/document/UploadZone';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { CustomerDocument, DocumentCategory } from '@/types/document';

interface DocumentManagementContainerProps {
  customerId: string;
}

export function DocumentManagementContainer({ customerId }: DocumentManagementContainerProps) {
  const router = useRouter();
  const {
    getCustomerById,
    getDocumentsByCustomerId,
    uploadDocument,
    deleteDocument,
  } = useCustomerStore();

  const customer = getCustomerById(customerId);
  const allDocuments = getDocumentsByCustomerId(customerId);

  const [selectedCategory, setSelectedCategory] = useState<DocumentCategory | 'all'>('all');
  const [selectedDocument, setSelectedDocument] = useState<CustomerDocument | null>(null);
  const [showUploadZone, setShowUploadZone] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  if (!customer) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-lg text-[#4c739a] dark:text-slate-400">
            Không tìm thấy khách hàng
          </p>
          <Button variant="primary" onClick={() => router.push('/customers')} className="mt-4">
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  const filteredDocuments = allDocuments.filter((doc) => {
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUpload = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'other';

      uploadDocument({
        customerId,
        name: file.name,
        category: 'other',
        fileType: fileExtension as any,
        fileSize: file.size,
        url: URL.createObjectURL(file),
        permission: 'internal',
        uploadedBy: 'Nguyễn Văn A',
      });
    });

    setShowUploadZone(false);
  };

  const handleDeleteDocument = (docId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa tài liệu này?')) {
      deleteDocument(docId);
      if (selectedDocument?.id === docId) {
        setSelectedDocument(null);
      }
    }
  };

  const categoryTabs = [
    { id: 'all', label: 'Tất cả', count: allDocuments.length },
    { id: 'personal', label: 'Giấy tờ tùy thân', count: allDocuments.filter(d => d.category === 'personal').length },
    { id: 'education', label: 'Học vấn', count: allDocuments.filter(d => d.category === 'education').length },
    { id: 'financial', label: 'Tài chính', count: allDocuments.filter(d => d.category === 'financial').length },
    { id: 'visa', label: 'Visa', count: allDocuments.filter(d => d.category === 'visa').length },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Customers', href: '/customers' },
          { label: customer.name, href: `/customers/${customerId}` },
          { label: 'Tài liệu', href: `/customers/${customerId}/documents` },
        ]}
      />

      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            Quản lý Tài liệu
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            {customer.name} - {allDocuments.length} tài liệu
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            icon="arrow_back"
            onClick={() => router.push(`/customers/${customerId}`)}
          >
            Quay lại
          </Button>
          <Button
            variant="primary"
            icon="upload"
            onClick={() => setShowUploadZone(!showUploadZone)}
            className="shadow-lg shadow-primary/30"
          >
            Tải lên
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex gap-3">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Tìm kiếm tài liệu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          />
        </div>
        <Button variant="secondary" icon="filter_list">
          Lọc
        </Button>
      </div>

      {/* Category Tabs */}
      <Tabs
        tabs={categoryTabs}
        activeTab={selectedCategory}
        onTabChange={(tabId) => setSelectedCategory(tabId as DocumentCategory | 'all')}
      />

      {/* Upload Zone */}
      {showUploadZone && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-300">
          <UploadZone onUpload={handleUpload} />
        </div>
      )}

      {/* Main Content - Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Document Table (Left - 7 cols) */}
        <div className="lg:col-span-7">
          <DocumentTable
            documents={filteredDocuments}
            selectedDocId={selectedDocument?.id}
            onSelectDocument={setSelectedDocument}
            onDeleteDocument={handleDeleteDocument}
          />
        </div>

        {/* Document Preview (Right - 5 cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-6">
            <DocumentPreview
              document={selectedDocument}
              onClose={() => setSelectedDocument(null)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
