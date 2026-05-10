import { Customer } from '@/types/customer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MARKET_FLAGS, MARKET_LABELS } from '@/types/lead';

interface ProfileSummaryProps {
  customer: Customer;
}

export function ProfileSummary({ customer }: ProfileSummaryProps) {
  const flag = MARKET_FLAGS[customer.destination];
  const destination = MARKET_LABELS[customer.destination];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-[#e7edf3] dark:border-gray-700 p-6 shadow-sm">
      <div className="flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="relative mb-4">
          <img
            src={customer.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(customer.name)}&background=137fec&color=fff&rounded=true&size=128`}
            alt={customer.name}
            className="size-28 rounded-full border-4 border-gray-100 dark:border-gray-700 shadow-md"
          />
          {customer.onlineStatus && (
            <span className="absolute bottom-1 right-1 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full size-4" />
          )}
        </div>

        {/* Name & ID */}
        <h2 className="text-xl font-bold text-[#0d141b] dark:text-white mb-1">
          {customer.name}
        </h2>
        <p className="text-sm text-[#4c739a] dark:text-slate-400 mb-3">
          ID: {customer.id}
        </p>

        {/* Status Badge */}
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-semibold border border-blue-100 dark:border-blue-800 mb-3">
          <span className="size-1.5 rounded-full bg-primary mr-2" />
          Đang xử lý hồ sơ
        </div>

        {/* Destination */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">{flag}</span>
          <span className="text-base font-medium text-[#0d141b] dark:text-white">{destination}</span>
        </div>

        {/* Bottom Stats */}
        <div className="mt-6 pt-6 border-t border-[#e7edf3] dark:border-gray-700 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-[#4c739a] dark:text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">
              Nguồn
            </p>
            <p className="text-[#0d141b] dark:text-white font-medium text-sm">
              {customer.registrationSource === 'facebook_ads' && 'Facebook Ads'}
              {customer.registrationSource === 'website_seo' && 'Website'}
              {customer.registrationSource === 'referral' && 'Giới thiệu'}
              {customer.registrationSource === 'offline_event' && 'Sự kiện'}
              {customer.registrationSource === 'zalo_oa' && 'Zalo OA'}
            </p>
          </div>
          <div>
            <p className="text-[#4c739a] dark:text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">
              Ngày tạo
            </p>
            <p className="text-[#0d141b] dark:text-white font-medium text-sm">
              {customer.registrationDate.toLocaleDateString('vi-VN')}
            </p>
          </div>
          <div>
            <p className="text-[#4c739a] dark:text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">
              Cán bộ
            </p>
            <p className="text-[#0d141b] dark:text-white font-medium text-sm">
              {customer.assignedStaff?.name.split(' ').pop() || 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
