import { FileType, getFileIcon } from '@/types/document';
import { cn } from '@/lib/utils';

interface FileIconProps {
  fileType: FileType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function FileIcon({ fileType, size = 'md', className }: FileIconProps) {
  const { icon, color } = getFileIcon(fileType);

  const sizeClasses = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  return (
    <span className={cn('material-symbols-outlined', color, sizeClasses[size], className)}>
      {icon}
    </span>
  );
}
