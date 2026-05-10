import { cn } from '@/lib/utils';

interface Step {
  key: string;
  label: string;
  status: 'completed' | 'active' | 'pending';
}

interface ProcessStepperProps {
  steps: Step[];
}

export function ProcessStepper({ steps }: ProcessStepperProps) {
  return (
    <div className="flex items-center justify-between min-w-[600px]">
      {steps.map((step, index) => {
        const isCompleted = step.status === 'completed';
        const isActive = step.status === 'active';
        const isPending = step.status === 'pending';
        const isLast = index === steps.length - 1;

        return (
          <div key={step.key} className="flex flex-col items-center gap-2 relative z-10 w-full group">
            {/* Step Circle */}
            <div
              className={cn(
                'rounded-full flex items-center justify-center shadow-sm transition-all',
                isCompleted && 'size-8 bg-green-500 text-white ring-4 ring-white dark:ring-gray-800',
                isActive && 'size-10 bg-primary text-white shadow-md ring-4 ring-blue-100 dark:ring-blue-900/30 scale-110',
                isPending && 'size-8 bg-gray-100 dark:bg-gray-700 text-[#4c739a] dark:text-slate-400 border-2 border-[#e7edf3] dark:border-gray-600 ring-4 ring-white dark:ring-gray-800'
              )}
            >
              {isCompleted ? (
                <span className="material-symbols-outlined text-sm font-bold">check</span>
              ) : isActive ? (
                <span className="material-symbols-outlined text-xl">
                  {step.key === 'intake' && 'person_add'}
                  {step.key === 'assessment' && 'assignment'}
                  {step.key === 'school_app' && 'folder_open'}
                  {step.key === 'visa_docs' && 'description'}
                  {step.key === 'enrollment_success' && 'flight_takeoff'}
                </span>
              ) : (
                <span className="text-xs font-bold">{String(index + 1).padStart(2, '0')}</span>
              )}
            </div>

            {/* Label */}
            <p
              className={cn(
                'font-medium whitespace-nowrap',
                isCompleted && 'text-xs text-green-600 font-semibold',
                isActive && 'text-sm text-primary font-bold',
                isPending && 'text-xs text-[#4c739a] dark:text-slate-400'
              )}
            >
              {step.label}
            </p>

            {/* Connector Lines */}
            {!isLast && (
              <>
                {/* Line to the right */}
                <div
                  className={cn(
                    'absolute top-4 left-[50%] w-full h-0.5 -z-10',
                    isCompleted && 'bg-green-500',
                    isActive && 'bg-primary',
                    isPending && 'bg-[#e7edf3] dark:bg-gray-700'
                  )}
                />
              </>
            )}
            {index > 0 && (
              <>
                {/* Line to the left */}
                <div
                  className={cn(
                    'absolute top-4 right-[50%] w-full h-0.5 -z-10',
                    isCompleted && 'bg-green-500',
                    isActive && steps[index - 1].status === 'completed' ? 'bg-primary' : 'bg-[#e7edf3] dark:bg-gray-700',
                    isPending && 'bg-[#e7edf3] dark:bg-gray-700'
                  )}
                />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
