import { School } from '@/types/school';
import { MARKET_FLAGS, MARKET_LABELS } from '@/types/lead';

interface SchoolCardProps {
  school: School;
  onClick?: () => void;
}

export function SchoolCard({ school, onClick }: SchoolCardProps) {
  const tuitionText = school.tuition_usd.min === 0 && school.tuition_usd.max < 1000
    ? 'Miễn phí'
    : `$${school.tuition_usd.min.toLocaleString()} - $${school.tuition_usd.max.toLocaleString()}/năm`;

  const acceptanceColor = school.acceptance_rate < 0.3
    ? 'text-red-600 dark:text-red-400'
    : school.acceptance_rate < 0.5
    ? 'text-yellow-600 dark:text-yellow-400'
    : 'text-green-600 dark:text-green-400';

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-xl border border-[#cfdbe7] dark:border-gray-700 p-5 hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">{MARKET_FLAGS[school.country]}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[#0d141b] dark:text-white font-bold text-lg mb-1 group-hover:text-primary transition-colors">
            {school.school_name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-[#4c739a] dark:text-slate-400">
            <span>{MARKET_LABELS[school.country]}</span>
            <span>•</span>
            <span>{school.region}</span>
          </div>
        </div>
        {school.ranking.world && (
          <div className="text-right">
            <div className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">Ranking</div>
            <div className="text-lg font-bold text-primary">#{school.ranking.world}</div>
          </div>
        )}
      </div>

      {/* Majors */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-1.5">
          {school.majors.slice(0, 3).map((major, index) => (
            <span
              key={index}
              className="px-2.5 py-1 bg-[#f0f4f8] dark:bg-gray-700 text-[#0d141b] dark:text-white text-xs rounded-full"
            >
              {major}
            </span>
          ))}
          {school.majors.length > 3 && (
            <span className="px-2.5 py-1 text-[#4c739a] dark:text-slate-400 text-xs">
              +{school.majors.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-[#e7edf3] dark:border-gray-700">
        <div>
          <div className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">Học phí</div>
          <div className="text-sm font-semibold text-[#0d141b] dark:text-white">
            {tuitionText}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">Tỷ lệ đỗ</div>
          <div className={`text-sm font-semibold ${acceptanceColor}`}>
            {(school.acceptance_rate * 100).toFixed(0)}%
          </div>
        </div>
        <div>
          <div className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">GPA yêu cầu</div>
          <div className="text-sm font-semibold text-[#0d141b] dark:text-white">
            {school.gpa_requirement.toFixed(1)}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#4c739a] dark:text-slate-400 mb-1">IELTS yêu cầu</div>
          <div className="text-sm font-semibold text-[#0d141b] dark:text-white">
            {school.ielts_requirement.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Scholarships */}
      {school.scholarships.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-[#4c739a] dark:text-slate-400 mb-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">school</span>
            <span>Học bổng</span>
          </div>
          <div className="space-y-1">
            {school.scholarships.slice(0, 2).map((scholarship, index) => (
              <div
                key={index}
                className="text-xs text-[#0d141b] dark:text-white flex items-start gap-1"
              >
                <span className="text-primary">•</span>
                <span>{scholarship}</span>
              </div>
            ))}
            {school.scholarships.length > 2 && (
              <div className="text-xs text-primary">
                +{school.scholarships.length - 2} more
              </div>
            )}
          </div>
        </div>
      )}

      {/* Highlights */}
      <div className="flex flex-wrap gap-2">
        {school.highlights.slice(0, 2).map((highlight, index) => (
          <div
            key={index}
            className="flex items-center gap-1 text-xs text-[#4c739a] dark:text-slate-400"
          >
            <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
            <span>{highlight}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-[#e7edf3] dark:border-gray-700 flex items-center justify-between">
        <button className="text-primary text-sm font-medium hover:underline">
          Xem chi tiết
        </button>
        <button className="p-2 hover:bg-[#f0f4f8] dark:hover:bg-gray-700 rounded-lg transition-colors">
          <span className="material-symbols-outlined text-[#4c739a] dark:text-slate-400">
            bookmark_border
          </span>
        </button>
      </div>
    </div>
  );
}
