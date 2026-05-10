'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { StatCard } from '@/components/ui/Card';
import { SearchBar } from '@/components/ui/SearchBar';
import { Table } from '@/components/ui/Table';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { FilterChip } from '@/components/ui/FilterChip';
import { Select } from '@/components/ui/Select';
import { DateRangePicker } from '@/components/ui/DateRangePicker';
import { useLeadStore } from '@/store/leadStore';
import {
  Lead,
  Market,
  LeadSource,
  LeadStatus,
  MARKET_LABELS,
  MARKET_FLAGS,
  SOURCE_LABELS,
  STATUS_LABELS,
} from '@/types/lead';

const getStatusVariant = (status: Lead['status']) => {
  const variants: Record<Lead['status'], 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
    new: 'info',
    contacted: 'default',
    qualified: 'warning',
    proposal: 'warning',
    negotiation: 'warning',
    won: 'success',
    lost: 'danger',
  };
  return variants[status];
};

const getStatusLabel = (status: Lead['status']) => {
  const labels: Record<Lead['status'], string> = {
    new: 'Mới',
    contacted: 'Đã liên hệ',
    qualified: 'Đủ điều kiện',
    proposal: 'Đề xuất',
    negotiation: 'Đang đàm phán',
    won: 'Thành công',
    lost: 'Thất bại',
  };
  return labels[status];
};

export function LeadManagementContainer() {
  const router = useRouter();
  const { leads, stats, fetchLeads, filters, setFilters, clearFilters } = useLeadStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMarkets, setSelectedMarkets] = useState<Market[]>([]);
  const [selectedSource, setSelectedSource] = useState<LeadSource | ''>('');
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus | ''>('');
  const itemsPerPage = 10;

  const markets: Market[] = ['japan', 'korea', 'germany', 'australia', 'canada', 'uk', 'usa', 'taiwan'];

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const toggleMarket = (market: Market) => {
    const newMarkets = selectedMarkets.includes(market)
      ? selectedMarkets.filter((m) => m !== market)
      : [...selectedMarkets, market];
    setSelectedMarkets(newMarkets);
    setFilters({ markets: newMarkets.length > 0 ? newMarkets : undefined });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedMarkets([]);
    setSelectedSource('');
    setSelectedStatus('');
    clearFilters();
  };

  const hasActiveFilters =
    searchQuery || selectedMarkets.length > 0 || selectedSource || selectedStatus;

  const filteredLeads = leads.filter((lead) => {
    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        lead.name.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query) ||
        lead.phone.includes(query) ||
        lead.company?.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Market filter
    if (selectedMarkets.length > 0) {
      const hasMatchingMarket = lead.marketInterests.some((m) =>
        selectedMarkets.includes(m)
      );
      if (!hasMatchingMarket) return false;
    }

    // Source filter
    if (selectedSource && lead.source !== selectedSource) {
      return false;
    }

    // Status filter
    if (selectedStatus && lead.status !== selectedStatus) {
      return false;
    }

    return true;
  });

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
    {
      key: 'name',
      header: 'Họ tên',
      sortable: true,
      render: (lead: Lead) => (
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
            {lead.name.charAt(0)}
          </div>
          <div>
            <div className="font-medium text-[#0d141b] dark:text-white">{lead.name}</div>
            <div className="text-xs text-[#4c739a] dark:text-slate-400">{lead.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'SĐT',
      render: (lead: Lead) => (
        <a
          href={`tel:${lead.phone}`}
          className="flex items-center gap-1.5 text-primary hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="material-symbols-outlined text-lg">call</span>
          <span>{lead.phone}</span>
        </a>
      ),
    },
    {
      key: 'market',
      header: 'Thị trường',
      render: (lead: Lead) => (
        <div className="flex flex-wrap gap-1">
          {lead.marketInterests.slice(0, 2).map((market) => (
            <span key={market} className="inline-flex items-center gap-1 text-sm">
              {MARKET_FLAGS[market]} {MARKET_LABELS[market]}
            </span>
          ))}
          {lead.marketInterests.length > 2 && (
            <span className="text-xs text-gray-500">+{lead.marketInterests.length - 2}</span>
          )}
        </div>
      ),
    },
    {
      key: 'source',
      header: 'Nguồn',
      render: (lead: Lead) => (
        <span className="text-sm text-[#4c739a] dark:text-slate-400">
          {SOURCE_LABELS[lead.source]}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Trạng thái',
      render: (lead: Lead) => (
        <StatusBadge
          status={getStatusVariant(lead.status)}
          label={getStatusLabel(lead.status)}
          dot
        />
      ),
    },
    {
      key: 'actions',
      header: '',
      width: 'w-32',
      render: (lead: Lead) => (
        <Button
          variant="secondary"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/leads/${lead.id}`);
          }}
        >
          Xem chi tiết
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            Quản lý Leads
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            Danh sách khách hàng tiềm năng và thông tin liên hệ
          </p>
        </div>
        <Button
          variant="primary"
          icon="add"
          onClick={() => router.push('/leads/new')}
          className="shadow-lg shadow-primary/30"
        >
          Thêm Lead Mới
        </Button>
      </div>

      {/* Filter Toolbar */}
      <div className="space-y-3">
        {/* Market Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400">
            Thị trường:
          </span>
          {markets.map((market) => (
            <FilterChip
              key={market}
              label={MARKET_LABELS[market]}
              emoji={MARKET_FLAGS[market]}
              active={selectedMarkets.includes(market)}
              onClick={() => toggleMarket(market)}
            />
          ))}
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="text-sm text-primary hover:underline ml-2"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Source, Status, Search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, SĐT, Email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
          <Select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value as LeadSource | '')}
            options={[
              { value: '', label: 'Tất cả nguồn' },
              ...Object.entries(SOURCE_LABELS).map(([value, label]) => ({
                value,
                label,
              })),
            ]}
            className="w-full sm:w-48"
          />
          <Select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as LeadStatus | '')}
            options={[
              { value: '', label: 'Tất cả trạng thái' },
              ...Object.entries(STATUS_LABELS).map(([value, label]) => ({
                value,
                label,
              })),
            ]}
            className="w-full sm:w-48"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon="groups"
          label="Tổng Leads"
          value={filteredLeads.length}
          trend={{ value: '+12%', direction: 'up' }}
        />
        <StatCard
          icon="person_add"
          label="Leads Mới"
          value={filteredLeads.filter((l) => l.status === 'new').length}
          trend={{ value: '+8%', direction: 'up' }}
        />
        <StatCard
          icon="check_circle"
          label="Đủ điều kiện"
          value={filteredLeads.filter((l) => l.status === 'qualified').length}
        />
        <StatCard
          icon="emoji_events"
          label="Thành công"
          value={filteredLeads.filter((l) => l.status === 'won').length}
          trend={{ value: '+15%', direction: 'up' }}
        />
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-xl overflow-hidden">
        <Table
          data={paginatedLeads}
          columns={columns}
          onRowClick={(lead) => router.push(`/leads/${lead.id}`)}
        />

        <div className="px-4 py-3 border-t border-[#e7edf3] dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm text-[#4c739a] dark:text-slate-400">
            Hiển thị{' '}
            <span className="font-medium text-[#0d141b] dark:text-white">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{' '}
            đến{' '}
            <span className="font-medium text-[#0d141b] dark:text-white">
              {Math.min(currentPage * itemsPerPage, filteredLeads.length)}
            </span>{' '}
            trong tổng số{' '}
            <span className="font-medium text-[#0d141b] dark:text-white">
              {filteredLeads.length}
            </span>{' '}
            kết quả
          </p>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>
    </div>
  );
}
