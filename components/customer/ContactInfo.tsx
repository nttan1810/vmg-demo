import { Customer } from '@/types/customer';

interface ContactInfoProps {
  customer: Customer;
}

export function ContactInfo({ customer }: ContactInfoProps) {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 overflow-hidden shadow-sm">
      <div className="px-6 py-4 border-b border-[#e7edf3] dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
        <h3 className="text-base font-bold text-[#0d141b] dark:text-white">
          Thông tin liên hệ
        </h3>
        <button className="text-primary text-sm font-medium hover:underline">
          Sửa
        </button>
      </div>

      <div className="p-0">
        {/* Phone */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-[#e7edf3] dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div className="size-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">call</span>
          </div>
          <div>
            <p className="text-[#4c739a] dark:text-slate-400 text-xs">Số điện thoại</p>
            <p className="text-[#0d141b] dark:text-white text-sm font-medium">{customer.phone}</p>
          </div>
          <button
            onClick={() => handleCopy(customer.phone)}
            className="ml-auto text-[#4c739a] dark:text-slate-400 hover:text-primary"
          >
            <span className="material-symbols-outlined text-[20px]">content_copy</span>
          </button>
        </div>

        {/* Email */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-[#e7edf3] dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div className="size-10 rounded-lg bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600">
            <span className="material-symbols-outlined">mail</span>
          </div>
          <div>
            <p className="text-[#4c739a] dark:text-slate-400 text-xs">Email</p>
            <p className="text-[#0d141b] dark:text-white text-sm font-medium">{customer.email}</p>
          </div>
        </div>

        {/* Zalo */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-[#e7edf3] dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div className="size-10 rounded-lg bg-sky-50 dark:bg-sky-900/20 flex items-center justify-center text-sky-600">
            <span className="material-symbols-outlined">chat</span>
          </div>
          <div>
            <p className="text-[#4c739a] dark:text-slate-400 text-xs">Zalo</p>
            <p className="text-[#0d141b] dark:text-white text-sm font-medium">{customer.phone}</p>
          </div>
        </div>

        {/* Program */}
        <div className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div className="size-10 rounded-lg bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600">
            <span className="material-symbols-outlined">school</span>
          </div>
          <div>
            <p className="text-[#4c739a] dark:text-slate-400 text-xs">Chương trình quan tâm</p>
            <p className="text-[#0d141b] dark:text-white text-sm font-medium">
              {customer.program} - {customer.intake}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
