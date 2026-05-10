'use client';

import { useState } from 'react';
import { StatCard } from '@/components/ui/Card';
import { SearchBar } from '@/components/ui/SearchBar';
import { Table } from '@/components/ui/Table';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Pagination } from '@/components/ui/Pagination';

interface Order {
  id: string;
  customerName: string;
  country: string;
  position: string;
  quantity: number;
  status: 'pending' | 'processing' | 'approved' | 'completed' | 'cancelled';
  startDate: string;
  value: number;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Nguyễn Văn A',
    country: 'Nhật Bản',
    position: 'Kỹ sư xây dựng',
    quantity: 5,
    status: 'processing',
    startDate: '2024-03-15',
    value: 500000000,
  },
  {
    id: 'ORD-002',
    customerName: 'Trần Thị B',
    country: 'Hàn Quốc',
    position: 'Công nhân điện tử',
    quantity: 10,
    status: 'approved',
    startDate: '2024-04-01',
    value: 800000000,
  },
];

const getStatusVariant = (status: Order['status']) => {
  const variants: Record<Order['status'], 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
    pending: 'default',
    processing: 'info',
    approved: 'warning',
    completed: 'success',
    cancelled: 'danger',
  };
  return variants[status];
};

const getStatusLabel = (status: Order['status']) => {
  const labels: Record<Order['status'], string> = {
    pending: 'Chờ xử lý',
    processing: 'Đang xử lý',
    approved: 'Đã duyệt',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy',
  };
  return labels[status];
};

export function LaborExportOrdersContainer() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const columns = [
    {
      key: 'id',
      header: 'Mã đơn',
      sortable: true,
    },
    {
      key: 'customerName',
      header: 'Khách hàng',
      sortable: true,
    },
    {
      key: 'country',
      header: 'Quốc gia',
    },
    {
      key: 'position',
      header: 'Vị trí',
    },
    {
      key: 'quantity',
      header: 'Số lượng',
      render: (order: Order) => <span>{order.quantity} người</span>,
    },
    {
      key: 'status',
      header: 'Trạng thái',
      render: (order: Order) => (
        <StatusBadge
          status={getStatusVariant(order.status)}
          label={getStatusLabel(order.status)}
          dot
        />
      ),
    },
    {
      key: 'value',
      header: 'Giá trị',
      render: (order: Order) => (
        <span className="font-semibold">
          {order.value.toLocaleString('vi-VN')} VNĐ
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon="work"
          label="Tổng đơn hàng"
          value={156}
          trend={{ value: '+12%', direction: 'up' }}
        />
        <StatCard
          icon="pending_actions"
          label="Đang xử lý"
          value={45}
        />
        <StatCard
          icon="check_circle"
          label="Đã duyệt"
          value={89}
          trend={{ value: '+18%', direction: 'up' }}
        />
        <StatCard
          icon="groups"
          label="Số lao động"
          value="2.5K"
        />
      </div>

      {/* Title & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Danh sách Đơn hàng XKLĐ
          </h1>
          <p className="text-gray-600 mt-1">
            Quản lý đơn hàng xuất khẩu lao động
          </p>
        </div>
      </div>

      <SearchBar
        onSearch={setSearchQuery}
        placeholder="Tìm kiếm đơn hàng..."
      />

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
        <Table
          data={mockOrders}
          columns={columns}
          onRowClick={(order) => console.log('View order:', order.id)}
        />

        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <Pagination
            currentPage={currentPage}
            totalPages={5}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
}
