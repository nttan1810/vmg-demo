import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconPosition?: 'left' | 'right';
  children?: ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  children,
  fullWidth = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-primary hover:bg-blue-600 text-white focus:ring-primary/50 shadow-lg shadow-primary/30 font-bold',
    secondary: 'border border-[#cfdbe7] dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-[#0d141b] dark:text-white focus:ring-primary/50 font-bold',
    danger: 'bg-danger hover:bg-red-600 text-white focus:ring-danger/50 font-bold',
    ghost: 'hover:bg-gray-100 dark:hover:bg-gray-700 text-[#0d141b] dark:text-white focus:ring-primary/50',
  };

  const sizeStyles = {
    sm: 'h-9 px-4 text-sm gap-2',
    md: 'h-10 px-4 text-sm gap-2',
    lg: 'h-11 px-5 text-sm gap-2',
  };

  const iconSizeStyles = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <span className={cn('material-symbols-outlined', iconSizeStyles[size])}>
          {icon}
        </span>
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <span className={cn('material-symbols-outlined', iconSizeStyles[size])}>
          {icon}
        </span>
      )}
    </button>
  );
}
