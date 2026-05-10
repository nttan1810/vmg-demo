export type DocumentCategory =
  | 'all'          // Tất cả tài liệu
  | 'personal'     // Giấy tờ tùy thân
  | 'education'    // Học vấn & Bằng cấp
  | 'financial'    // Chứng minh tài chính
  | 'visa'         // Hồ sơ Visa
  | 'other';

export type PermissionLevel = 'public' | 'internal' | 'secured';

export type FileType = 'pdf' | 'jpg' | 'png' | 'jpeg' | 'xlsx' | 'xls' | 'doc' | 'docx' | 'folder' | 'other';

export interface CustomerDocument {
  id: string;
  customerId: string;
  name: string;
  category: DocumentCategory;
  fileType: FileType;
  fileSize: number; // in bytes
  url: string;

  // Permissions
  permission: PermissionLevel;
  shareableLink?: string;
  linkExpiry?: Date;

  // Metadata
  uploadedBy: string;
  uploaderAvatar?: string;
  uploadedAt: Date;
  preview?: string;

  // For folders
  isFolder?: boolean;
  children?: CustomerDocument[];
}

export const DOCUMENT_CATEGORY_LABELS: Record<DocumentCategory, string> = {
  all: 'Tất cả tài liệu',
  personal: 'Giấy tờ tùy thân',
  education: 'Học vấn & Bằng cấp',
  financial: 'Chứng minh tài chính',
  visa: 'Hồ sơ Visa',
  other: 'Khác',
};

export const PERMISSION_LEVEL_LABELS: Record<PermissionLevel, string> = {
  public: 'Công khai',
  internal: 'Nội bộ',
  secured: 'Bảo mật',
};

export const PERMISSION_LEVEL_COLORS: Record<PermissionLevel, string> = {
  public: 'green',
  internal: 'blue',
  secured: 'yellow',
};

export const PERMISSION_LEVEL_ICONS: Record<PermissionLevel, string> = {
  public: 'public',
  internal: 'group',
  secured: 'lock',
};

export function getFileIcon(fileType: FileType): { icon: string; color: string } {
  switch (fileType) {
    case 'pdf':
      return { icon: 'picture_as_pdf', color: 'text-red-500' };
    case 'jpg':
    case 'jpeg':
    case 'png':
      return { icon: 'image', color: 'text-blue-500' };
    case 'xlsx':
    case 'xls':
      return { icon: 'table_chart', color: 'text-green-500' };
    case 'doc':
    case 'docx':
      return { icon: 'description', color: 'text-blue-600' };
    case 'folder':
      return { icon: 'folder', color: 'text-amber-500' };
    default:
      return { icon: 'draft', color: 'text-gray-500' };
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '-';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}
