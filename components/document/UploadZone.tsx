import { useState } from 'react';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
  onUpload: (files: FileList) => void;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        'border-2 border-dashed rounded-lg p-8 text-center transition-all',
        isDragging
          ? 'border-primary bg-primary/5 dark:bg-primary/10'
          : 'border-[#cfdbe7] dark:border-gray-700 bg-gray-50 dark:bg-gray-900'
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className={cn(
            'size-16 rounded-full flex items-center justify-center transition-colors',
            isDragging
              ? 'bg-primary/20'
              : 'bg-gray-200 dark:bg-gray-800'
          )}
        >
          <span
            className={cn(
              'material-symbols-outlined text-4xl',
              isDragging
                ? 'text-primary'
                : 'text-[#4c739a] dark:text-slate-400'
            )}
          >
            cloud_upload
          </span>
        </div>

        <div>
          <p className="text-base font-medium text-[#0d141b] dark:text-white mb-1">
            Kéo thả tệp vào đây
          </p>
          <p className="text-sm text-[#4c739a] dark:text-slate-400">
            hoặc
          </p>
        </div>

        <label className="cursor-pointer">
          <input
            type="file"
            multiple
            onChange={handleFileInput}
            className="hidden"
          />
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
            <span className="material-symbols-outlined text-lg">folder_open</span>
            Chọn tệp từ máy
          </span>
        </label>

        <p className="text-xs text-[#4c739a] dark:text-slate-400">
          Hỗ trợ: PDF, JPG, PNG, Excel, Word (Tối đa 10MB mỗi tệp)
        </p>
      </div>
    </div>
  );
}
