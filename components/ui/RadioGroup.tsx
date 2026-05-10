import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  label?: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  horizontal?: boolean;
  className?: string;
  name: string;
}

export const RadioGroup = forwardRef<HTMLInputElement, RadioGroupProps>(
  ({ label, options, value, onChange, error, horizontal = true, className, name }, ref) => {
    return (
      <div className={cn('flex flex-col gap-2', className)}>
        {label && (
          <label className="text-sm font-medium text-gray-900 dark:text-white">
            {label}
          </label>
        )}
        <div className={cn('flex gap-4', horizontal ? 'flex-row' : 'flex-col')}>
          {options.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                ref={ref}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={(e) => onChange?.(e.target.value)}
                className="size-4 text-primary border-gray-300 dark:border-gray-600 focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                {option.label}
              </span>
            </label>
          ))}
        </div>
        {error && <span className="text-sm text-danger">{error}</span>}
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';
