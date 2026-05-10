import { Lead, MARKET_LABELS, MARKET_FLAGS, SOURCE_LABELS } from '@/types/lead';
import { Card } from '@/components/ui/Card';

interface ClassificationCardProps {
  lead: Lead;
}

export function ClassificationCard({ lead }: ClassificationCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-primary">category</span>
        <h3 className="font-bold text-[#0d141b] dark:text-white">Phân loại</h3>
      </div>

      <div className="space-y-4">
        {/* Market Interests */}
        <div>
          <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide block mb-2">
            Thị trường quan tâm
          </label>
          <div className="flex flex-wrap gap-2">
            {lead.marketInterests.map((market) => (
              <span
                key={market}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg text-sm font-medium border border-red-200 dark:border-red-800"
              >
                <span className="size-1.5 rounded-full bg-red-500"></span>
                {MARKET_FLAGS[market]} {MARKET_LABELS[market]}
              </span>
            ))}
            <button className="inline-flex items-center gap-1 px-3 py-1.5 border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">add</span>
              Thêm
            </button>
          </div>
        </div>

        {/* Lead Source */}
        <div>
          <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide block mb-2">
            Nguồn leads
          </label>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
            <span className="material-symbols-outlined text-lg">campaign</span>
            {SOURCE_LABELS[lead.source]}
          </span>
        </div>

        {/* Assigned Staff */}
        {lead.assignedStaff && (
          <div>
            <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide block mb-2">
              Người phụ trách
            </label>
            <div className="flex items-center gap-3">
              <img
                src={
                  lead.assignedStaff.avatar ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    lead.assignedStaff.name
                  )}&background=10b981&color=fff&rounded=true`
                }
                alt={lead.assignedStaff.name}
                className="size-10 rounded-full"
              />
              <div>
                <p className="text-sm font-semibold text-[#0d141b] dark:text-white">
                  {lead.assignedStaff.name}
                </p>
                <p className="text-xs text-[#4c739a] dark:text-slate-400">
                  {lead.assignedStaff.role}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
