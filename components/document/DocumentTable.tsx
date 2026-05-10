import { CustomerDocument } from '@/types/document';
import { FileIcon } from './FileIcon';
import { PermissionBadge } from './PermissionBadge';
import { formatFileSize } from '@/types/document';
import { cn } from '@/lib/utils';

interface DocumentTableProps {
  documents: CustomerDocument[];
  selectedDocId?: string;
  onSelectDocument: (doc: CustomerDocument) => void;
  onDeleteDocument: (docId: string) => void;
}

export function DocumentTable({
  documents,
  selectedDocId,
  onSelectDocument,
  onDeleteDocument,
}: DocumentTableProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-900 border-b border-[#e7edf3] dark:border-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  className="rounded border-[#cfdbe7] dark:border-gray-600"
                />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Tên tài liệu
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Ngày tải lên
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Kích thước
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Người tải
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Quyền
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e7edf3] dark:divide-gray-700">
            {documents.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#4c739a] dark:text-slate-400">
                  Chưa có tài liệu nào
                </td>
              </tr>
            ) : (
              documents.map((doc) => (
                <tr
                  key={doc.id}
                  onClick={() => onSelectDocument(doc)}
                  className={cn(
                    'hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors',
                    selectedDocId === doc.id && 'bg-primary/5 dark:bg-primary/10'
                  )}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      className="rounded border-[#cfdbe7] dark:border-gray-600"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <FileIcon fileType={doc.fileType} size="md" />
                      <span className="text-sm font-medium text-[#0d141b] dark:text-white">
                        {doc.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#4c739a] dark:text-slate-400">
                    {doc.uploadedAt.toLocaleDateString('vi-VN')}
                  </td>
                  <td className="px-4 py-3 text-sm text-[#4c739a] dark:text-slate-400">
                    {formatFileSize(doc.fileSize)}
                  </td>
                  <td className="px-4 py-3 text-sm text-[#4c739a] dark:text-slate-400">
                    {doc.uploadedBy}
                  </td>
                  <td className="px-4 py-3">
                    <PermissionBadge permission={doc.permission} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(doc.url, '_blank');
                        }}
                        className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Tải xuống"
                      >
                        <span className="material-symbols-outlined text-[#4c739a] dark:text-slate-400 text-lg">
                          download
                        </span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteDocument(doc.id);
                        }}
                        className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
                        title="Xóa"
                      >
                        <span className="material-symbols-outlined text-red-500 text-lg">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
