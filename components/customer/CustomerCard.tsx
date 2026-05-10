import { Customer } from '@/types/customer';
import { MARKET_FLAGS, MARKET_LABELS } from '@/types/lead';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';

interface CustomerCardProps {
  customer: Customer;
  onClick?: () => void;
  isDragging?: boolean;
}

export function CustomerCard({ customer, onClick, isDragging }: CustomerCardProps) {
  const flag = MARKET_FLAGS[customer.destination];
  const destination = MARKET_LABELS[customer.destination];

  const timeAgo = formatDistanceToNow(customer.registrationDate, {
    addSuffix: true,
    locale: vi,
  });

  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 cursor-pointer transition-all hover:shadow-md',
        isDragging && 'opacity-50 rotate-2',
        customer.warnings && customer.warnings.length > 0 && 'border-l-4 border-l-red-500'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <img
            src={customer.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(customer.name)}&background=137fec&color=fff&rounded=true&size=32`}
            alt={customer.name}
            className="size-8 rounded-full"
          />
          <div>
            <h4 className="font-semibold text-sm text-[#0d141b] dark:text-white">
              {customer.name}
            </h4>
            {customer.statusBadge && (
              <StatusBadge
                status={customer.statusBadge === 'Mới' ? 'info' : customer.statusBadge === 'Thiếu bằng' ? 'danger' : 'warning'}
                label={customer.statusBadge}
                className="mt-1"
              />
            )}
          </div>
        </div>
      </div>

      {/* Registration Info */}
      <div className="text-xs text-[#4c739a] dark:text-slate-400 mb-2">
        <div>Đăng ký {timeAgo}</div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="material-symbols-outlined text-xs">campaign</span>
          {customer.registrationSource === 'facebook_ads' && 'Facebook Ads'}
          {customer.registrationSource === 'website_seo' && 'Website'}
          {customer.registrationSource === 'referral' && 'Giới thiệu'}
          {customer.registrationSource === 'offline_event' && 'Sự kiện'}
          {customer.registrationSource === 'zalo_oa' && 'Zalo OA'}
        </div>
      </div>

      {/* Destination */}
      <div className="flex items-center gap-2 text-sm mb-2">
        <span className="text-lg">{flag}</span>
        <span className="text-[#0d141b] dark:text-white font-medium">{destination}</span>
      </div>

      {/* Warnings */}
      {customer.warnings && customer.warnings.length > 0 && (
        <div className="mb-2">
          {customer.warnings.map((warning, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded"
            >
              <span className="material-symbols-outlined text-xs">warning</span>
              {warning}
            </div>
          ))}
        </div>
      )}

      {/* Progress Bar (for assessment stage) */}
      {customer.currentStage === 'assessment' && customer.completionPercentage > 0 && (
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#4c739a] dark:text-slate-400">Hoàn thiện hồ sơ</span>
            <span className="font-semibold text-primary">{customer.completionPercentage}%</span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${customer.completionPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* GPA and Test Scores (for assessment stage) */}
      {customer.currentStage === 'assessment' && (customer.gpa || customer.testScores) && (
        <div className="text-xs space-y-1 mb-2">
          {customer.gpa && (
            <div className="flex justify-between">
              <span className="text-[#4c739a] dark:text-slate-400">GPA:</span>
              <span className="font-semibold text-[#0d141b] dark:text-white">{customer.gpa}</span>
            </div>
          )}
          {customer.testScores && Object.entries(customer.testScores).map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span className="text-[#4c739a] dark:text-slate-400">{key}:</span>
              <span className={cn(
                'font-semibold',
                value === 'Chưa có' ? 'text-gray-400' : 'text-[#0d141b] dark:text-white'
              )}>
                {value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* School Name (for school_app stage) */}
      {customer.schoolName && (
        <div className="mb-2">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded text-xs font-medium border border-blue-200 dark:border-blue-800">
            <span className="material-symbols-outlined text-xs">school</span>
            {customer.schoolName}
          </span>
        </div>
      )}

      {/* Meeting Date (for consultation stage) */}
      {customer.meetingDate && (
        <div className="text-xs text-[#4c739a] dark:text-slate-400">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">event</span>
            Hẹn: {customer.meetingDate.toLocaleDateString('vi-VN')}
          </div>
        </div>
      )}

      {/* Flight Info (for post_visa stage) */}
      {customer.flightNumber && (
        <div className="text-xs space-y-1">
          <div className="flex items-center gap-1 text-[#4c739a] dark:text-slate-400">
            <span className="material-symbols-outlined text-xs">flight</span>
            {customer.flightNumber}
          </div>
          {customer.departureDate && (
            <div className="text-primary font-medium">
              Bay: {customer.departureDate.toLocaleDateString('vi-VN')}
            </div>
          )}
        </div>
      )}

      {/* Enrollment Location (for success stage) */}
      {customer.enrollmentLocation && (
        <div className="text-xs text-green-600 dark:text-green-400 font-medium">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">check_circle</span>
            {customer.enrollmentLocation}
          </div>
        </div>
      )}

      {/* Footer - Assignee */}
      {customer.assignedStaff && (
        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
          <img
            src={customer.assignedStaff.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(customer.assignedStaff.name)}&background=10b981&color=fff&rounded=true&size=24`}
            alt={customer.assignedStaff.name}
            className="size-5 rounded-full"
          />
          <span className="text-xs text-[#4c739a] dark:text-slate-400">
            {customer.assignedStaff.name}
          </span>
        </div>
      )}
    </div>
  );
}
