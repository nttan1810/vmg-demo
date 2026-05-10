'use client';

import { cn } from '@/lib/utils';

interface CheckboxOption {
  value: string;
  label: string;
  emoji?: string;
}

interface CheckboxGroupProps {
  label?: string;
  options: CheckboxOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  error?: string;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

export function CheckboxGroup({
  label,
  options,
  value = [],
  onChange,
  error,
  columns = 2,
  className,
}: CheckboxGroupProps) {
  const handleChange = (optionValue: string, checked: boolean) => {
    if (checked) {
      onChange?.([...value, optionValue]);
    } else {
      onChange?.(value.filter((v) => v !== optionValue));
    }
  };

  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  };

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {label && (
        <label className="text-sm font-medium text-gray-900 dark:text-white">
          {label}
        </label>
      )}
      <div className={cn('grid gap-3', gridCols[columns])}>
        {options.map((option) => {
          const isChecked = value.includes(option.value);
          return (
            <label
              key={option.value}
              className={cn(
                'flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all',
                isChecked
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
              )}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={(e) => handleChange(option.value, e.target.checked)}
                className="size-4 text-primary border-gray-300 dark:border-gray-600 rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1.5">
                {option.emoji && <span>{option.emoji}</span>}
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
      {error && <span className="text-sm text-danger">{error}</span>}
    </div>
  );
}
