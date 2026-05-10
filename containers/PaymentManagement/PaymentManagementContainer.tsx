'use client';

import { useState } from 'react';
import { useCustomerStore } from '@/store/customerStore';
import { PaymentStats } from '@/components/payment/PaymentStats';
import { ContractTable } from '@/components/payment/ContractTable';
import { ContractDetail } from '@/components/payment/ContractDetail';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { PaymentContract } from '@/types/payment';

export function PaymentManagementContainer() {
  const {
    contracts,
    paymentStats,
    recordPayment,
    sendPaymentReminder,
  } = useCustomerStore();

  const [selectedContract, setSelectedContract] = useState<PaymentContract | null>(null);
  const [statusFilter, setStatusFilter] = useState<PaymentContract['status'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContracts = contracts.filter((contract) => {
    const matchesStatus = statusFilter === 'all' || contract.status === statusFilter;
    const matchesSearch =
      searchQuery === '' ||
      contract.contractNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleRecordPayment = (installmentId: string) => {
    recordPayment(installmentId);
    // Refresh selected contract
    if (selectedContract) {
      const updatedContract = contracts.find(c => c.id === selectedContract.id);
      if (updatedContract) {
        setSelectedContract(updatedContract);
      }
    }
  };

  const handleSendReminder = () => {
    if (selectedContract) {
      sendPaymentReminder(selectedContract.customerId);
      alert(`Đã gửi nhắc nợ tới ${selectedContract.customerName}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            Quản lý Công nợ & Thanh toán
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            Theo dõi và quản lý thanh toán của khách hàng
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon="download">
            Xuất báo cáo
          </Button>
          <Button variant="primary" icon="add">
            Tạo hợp đồng
          </Button>
        </div>
      </div>

      {/* Payment Stats */}
      <PaymentStats stats={paymentStats} />

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Tìm kiếm hợp đồng, khách hàng..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-lg text-[#0d141b] dark:text-white placeholder:text-[#4c739a] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          />
        </div>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-[#4c739a] dark:text-slate-400">
          Trạng thái:
        </span>
        <FilterChip
          label="Tất cả"
          active={statusFilter === 'all'}
          onClick={() => setStatusFilter('all')}
        />
        <FilterChip
          label="Chờ thanh toán"
          active={statusFilter === 'awaiting_payment'}
          onClick={() => setStatusFilter('awaiting_payment')}
        />
        <FilterChip
          label="Đang thu"
          active={statusFilter === 'collecting'}
          onClick={() => setStatusFilter('collecting')}
        />
        <FilterChip
          label="Quá hạn"
          active={statusFilter === 'overdue'}
          onClick={() => setStatusFilter('overdue')}
        />
        <FilterChip
          label="Hoàn thành"
          active={statusFilter === 'completed'}
          onClick={() => setStatusFilter('completed')}
        />
      </div>

      {/* Main Content - Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Contract Table (Left - 7 cols) */}
        <div className="lg:col-span-7">
          <ContractTable
            contracts={filteredContracts}
            selectedContractId={selectedContract?.id}
            onSelectContract={setSelectedContract}
          />
        </div>

        {/* Contract Detail (Right - 5 cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-6">
            <ContractDetail
              contract={selectedContract}
              onClose={() => setSelectedContract(null)}
              onRecordPayment={handleRecordPayment}
              onSendReminder={handleSendReminder}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
