'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSchoolStore } from '@/store/schoolStore';
import { SchoolCard } from '@/components/school/SchoolCard';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { Market, MARKET_FLAGS, MARKET_LABELS } from '@/types/lead';

export function SchoolManagementContainer() {
  const router = useRouter();
  const {
    filters,
    setCountryFilter,
    setSearchQuery,
    resetFilters,
    getFilteredSchools,
  } = useSchoolStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const filteredSchools = getFilteredSchools();

  const markets: (Market | 'all')[] = ['all', 'japan', 'korea', 'germany', 'australia'];

  const handleSchoolClick = (schoolId: string) => {
    router.push(`/schools/${schoolId}`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            Quản lý Danh sách Trường
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            Tìm kiếm và so sánh các trường đại học quốc tế
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon="tune">
            Bộ lọc nâng cao
          </Button>
          <Button
            variant="primary"
            icon="compare_arrows"
            className="shadow-lg shadow-primary/30"
          >
            So sánh trường
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-3xl">
              school
            </span>
            <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold px-2 py-1 bg-white/50 dark:bg-blue-900/30 rounded-full">
              Tất cả
            </span>
          </div>
          <div className="text-2xl font-black text-[#0d141b] dark:text-white mb-1">
            {filteredSchools.length}
          </div>
          <div className="text-sm text-blue-700 dark:text-blue-300">
            Trường học
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-3xl">
              workspace_premium
            </span>
          </div>
          <div className="text-2xl font-black text-[#0d141b] dark:text-white mb-1">
            {filteredSchools.filter(s => s.scholarships.length > 0).length}
          </div>
          <div className="text-sm text-green-700 dark:text-green-300">
            Có học bổng
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-3xl">
              emoji_events
            </span>
          </div>
          <div className="text-2xl font-black text-[#0d141b] dark:text-white mb-1">
            {filteredSchools.filter(s => s.ranking.world && s.ranking.world <= 100).length}
          </div>
          <div className="text-sm text-amber-700 dark:text-amber-300">
            Top 100 thế giới
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-3xl">
              payments
            </span>
          </div>
          <div className="text-2xl font-black text-[#0d141b] dark:text-white mb-1">
            {filteredSchools.filter(s => s.tuition_usd.max < 10000).length}
          </div>
          <div className="text-sm text-purple-700 dark:text-purple-300">
            Học phí {'<'} $10K
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-3">
        {/* Search Bar */}
        <div className="flex gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm theo tên trường, ngành học, khu vực..."
              value={filters.searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 border rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white dark:bg-gray-800 border-[#cfdbe7] dark:border-gray-700 text-[#4c739a] dark:text-slate-400 hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined">grid_view</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 border rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white dark:bg-gray-800 border-[#cfdbe7] dark:border-gray-700 text-[#4c739a] dark:text-slate-400 hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined">view_list</span>
            </button>
          </div>
        </div>

        {/* Country Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400">
            Quốc gia:
          </span>
          {markets.map((market) => (
            <FilterChip
              key={market}
              label={market === 'all' ? 'Tất cả' : MARKET_LABELS[market as Market]}
              emoji={market !== 'all' ? MARKET_FLAGS[market as Market] : undefined}
              active={filters.country === market}
              onClick={() => setCountryFilter(market)}
            />
          ))}
          {filters.country !== 'all' && (
            <button
              onClick={resetFilters}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">close</span>
              Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Additional Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400">
            Xếp hạng:
          </span>
          <FilterChip label="Top 50" active={false} />
          <FilterChip label="Top 100" active={false} />
          <FilterChip label="Top 500" active={false} />

          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400 ml-4">
            Học phí:
          </span>
          <FilterChip label="Miễn phí" active={false} />
          <FilterChip label="< $10K" active={false} />
          <FilterChip label="$10K - $30K" active={false} />
          <FilterChip label="> $30K" active={false} />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#4c739a] dark:text-slate-400">
          Hiển thị <span className="font-semibold text-[#0d141b] dark:text-white">{filteredSchools.length}</span> trường
        </div>
        <select className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-sm text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50">
          <option>Mặc định</option>
          <option>Xếp hạng cao nhất</option>
          <option>Học phí thấp nhất</option>
          <option>Tỷ lệ đỗ cao nhất</option>
        </select>
      </div>

      {/* School Grid/List */}
      {filteredSchools.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-6xl text-[#4c739a] dark:text-slate-400 mb-4 block">
            search_off
          </span>
          <p className="text-[#4c739a] dark:text-slate-400 text-lg">
            Không tìm thấy trường học nào phù hợp
          </p>
        </div>
      ) : (
        <div className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            : 'space-y-4'
        }>
          {filteredSchools.map((school) => (
            <SchoolCard
              key={school.id}
              school={school}
              onClick={() => handleSchoolClick(school.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
