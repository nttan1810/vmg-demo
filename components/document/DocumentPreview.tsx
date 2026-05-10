import { CustomerDocument } from '@/types/document';
import { FileIcon } from './FileIcon';
import { PermissionBadge } from './PermissionBadge';
import { formatFileSize } from '@/types/document';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

interface DocumentPreviewProps {
  document: CustomerDocument | null;
  onClose: () => void;
}

export function DocumentPreview({ document, onClose }: DocumentPreviewProps) {
  const [linkCopied, setLinkCopied] = useState(false);

  if (!document) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 p-8 h-full flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-[#4c739a] dark:text-slate-400 mb-4">
            description
          </span>
          <p className="text-[#4c739a] dark:text-slate-400">
            Chọn tài liệu để xem chi tiết
          </p>
        </div>
      </div>
    );
  }

  const handleCopyLink = () => {
    if (document.shareableLink) {
      navigator.clipboard.writeText(document.shareableLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[#e7edf3] dark:border-gray-700 flex items-center justify-between">
        <h3 className="text-base font-bold text-[#0d141b] dark:text-white">
          Chi tiết tài liệu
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

      {/* Preview Area */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* File Icon & Name */}
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#e7edf3] dark:border-gray-700">
          <div className="flex-shrink-0 size-16 bg-gray-50 dark:bg-gray-900 rounded-lg flex items-center justify-center">
            <FileIcon fileType={document.fileType} size="xl" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-lg font-semibold text-[#0d141b] dark:text-white mb-1 truncate">
              {document.name}
            </h4>
            <p className="text-sm text-[#4c739a] dark:text-slate-400">
              {formatFileSize(document.fileSize)}
            </p>
          </div>
        </div>

        {/* Document Preview Image */}
        {document.preview && (
          <div className="mb-6">
            <img
              src={document.preview}
              alt={document.name}
              className="w-full rounded-lg border border-[#e7edf3] dark:border-gray-700"
            />
          </div>
        )}

        {/* Metadata */}
        <div className="space-y-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#4c739a] dark:text-slate-400 mb-1">
              Danh mục
            </p>
            <p className="text-sm text-[#0d141b] dark:text-white capitalize">
              {document.category === 'personal' && 'Giấy tờ tùy thân'}
              {document.category === 'education' && 'Học vấn & Bằng cấp'}
              {document.category === 'financial' && 'Chứng minh tài chính'}
              {document.category === 'visa' && 'Hồ sơ Visa'}
              {document.category === 'other' && 'Khác'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#4c739a] dark:text-slate-400 mb-1">
              Quyền truy cập
            </p>
            <PermissionBadge permission={document.permission} />
          </div>

          <div>
            <p className="text-xs font-medium text-[#4c739a] dark:text-slate-400 mb-1">
              Ngày tải lên
            </p>
            <p className="text-sm text-[#0d141b] dark:text-white">
              {document.uploadedAt.toLocaleDateString('vi-VN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#4c739a] dark:text-slate-400 mb-1">
              Người tải lên
            </p>
            <p className="text-sm text-[#0d141b] dark:text-white">
              {document.uploadedBy}
            </p>
          </div>
        </div>

        {/* Shareable Link */}
        {document.permission === 'public' && document.shareableLink && (
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-6">
            <p className="text-xs font-medium text-[#4c739a] dark:text-slate-400 mb-2">
              Liên kết chia sẻ
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={document.shareableLink}
                readOnly
                className="flex-1 px-3 py-2 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded text-sm text-[#4c739a] dark:text-slate-400"
              />
              <button
                onClick={handleCopyLink}
                className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                {linkCopied ? 'Đã sao chép!' : 'Sao chép'}
              </button>
            </div>
            {document.linkExpiry && (
              <p className="text-xs text-[#4c739a] dark:text-slate-400 mt-2">
                Hết hạn: {document.linkExpiry.toLocaleDateString('vi-VN')}
              </p>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="primary"
            icon="download"
            onClick={() => window.open(document.url, '_blank')}
            className="flex-1"
          >
            Tải xuống
          </Button>
          <Button variant="secondary" icon="share" className="flex-1">
            Chia sẻ
          </Button>
        </div>
      </div>
    </div>
  );
}
