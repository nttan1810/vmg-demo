'use client';

import { useRouter } from 'next/navigation';
import { useCustomerStore } from '@/store/customerStore';
import { KanbanBoard } from '@/components/customer/KanbanBoard';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { Customer, WorkflowStage } from '@/types/customer';
import { Market, MARKET_FLAGS, MARKET_LABELS } from '@/types/lead';
import { log } from 'console';

export function CustomerKanbanContainer() {
  const router = useRouter();
  const { customers, updateCustomerStage, selectedStage, setSelectedStage } = useCustomerStore();

  const markets: Market[] = ['japan', 'korea', 'germany', 'australia'];

  const handleStageChange = (customerId: string, newStage: WorkflowStage) => {
    updateCustomerStage(customerId, newStage);
  };

  const handleCustomerClick = (customer: Customer) => {
    router.push(`/customers/${customer.id}`);
  };

  const filteredCustomers = selectedStage === 'all'
    ? customers
    : customers.filter((c) => c.currentStage === selectedStage);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            Quản lý Tiến độ Hồ sơ
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            Theo dõi tiến độ xử lý hồ sơ du học qua các giai đoạn
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon="filter_list">
            Lọc
          </Button>
          <Button
            variant="primary"
            icon="add"
            onClick={() => router.push('/leads/new')}
            className="shadow-lg shadow-primary/30"
          >
            Thêm khách hàng
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        {/* Search Bar */}
        <div className="flex gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm khách hàng..."
              className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#4c739a] dark:text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">view_kanban</span>
            </button>
            <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#4c739a] dark:text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">view_list</span>
            </button>
          </div>
        </div>

        {/* Market Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400">
            Thị trường:
          </span>
          <FilterChip
            label="Tất cả"
            active={selectedStage === 'all'}
            onClick={() => setSelectedStage('all')}
          />
          {markets.map((market) => (
            <FilterChip
              key={market}
              label={MARKET_LABELS[market]}
              emoji={MARKET_FLAGS[market]}
              active={false}
            />
          ))}
        </div>

        {/* Additional Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400">
            Kỳ:
          </span>
          <FilterChip label="2024" active />
          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400 ml-4">
            Phụ trách:
          </span>
          <FilterChip label="Tất cả" active />
        </div>
      </div>

      {/* Kanban Board */}
      <KanbanBoard
        customers={filteredCustomers}
        onStageChange={handleStageChange}
        onCustomerClick={handleCustomerClick}
      />
    </div>
  );
}
