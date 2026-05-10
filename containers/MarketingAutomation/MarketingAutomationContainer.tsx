'use client';

import { useState } from 'react';
import { Card, StatCard } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { cn } from '@/lib/utils';

interface Campaign {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'paused' | 'completed';
  sent: number;
  opened: number;
  clicked: number;
  progress: number;
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Welcome Email Series',
    type: 'Email',
    status: 'active',
    sent: 1250,
    opened: 875,
    clicked: 342,
    progress: 70,
  },
  {
    id: '2',
    name: 'Product Launch Campaign',
    type: 'Multi-channel',
    status: 'active',
    sent: 2500,
    opened: 1800,
    clicked: 650,
    progress: 45,
  },
];

export function MarketingAutomationContainer() {
  const [activeTab, setActiveTab] = useState('campaigns');

  const tabs = [
    { key: 'campaigns', label: 'Chiến dịch', icon: 'campaign' },
    { key: 'workflows', label: 'Workflows', icon: 'account_tree' },
    { key: 'analytics', label: 'Phân tích', icon: 'analytics' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon="campaign"
          label="Chiến dịch đang chạy"
          value={8}
        />
        <StatCard
          icon="email"
          label="Email đã gửi"
          value="12.5K"
          trend={{ value: '+23%', direction: 'up' }}
        />
        <StatCard
          icon="rate_review"
          label="Tỷ lệ mở"
          value="68%"
          trend={{ value: '+5%', direction: 'up' }}
        />
        <StatCard
          icon="ads_click"
          label="Tỷ lệ click"
          value="24%"
          trend={{ value: '+8%', direction: 'up' }}
        />
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Marketing Automation
        </h2>
        <Button variant="primary" icon="add">
          Tạo chiến dịch mới
        </Button>
      </div>

      {/* Tabs */}
      <Card padding="none">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
          {activeTab === 'campaigns' && (
            <div className="px-6 space-y-4">
              {mockCampaigns.map((campaign) => (
                <Card key={campaign.id} hover className="!p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {campaign.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {campaign.type}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'px-3 py-1 rounded-full text-xs font-medium',
                        campaign.status === 'active' &&
                          'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
                        campaign.status === 'paused' &&
                          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
                        campaign.status === 'completed' &&
                          'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'
                      )}
                    >
                      {campaign.status === 'active' && 'Đang chạy'}
                      {campaign.status === 'paused' && 'Tạm dừng'}
                      {campaign.status === 'completed' && 'Hoàn thành'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-600">Đã gửi</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {campaign.sent.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Đã mở</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {campaign.opened.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Click</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {campaign.clicked.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Tiến độ</span>
                      <span className="text-gray-900 font-medium">
                        {campaign.progress}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-50 dark:bg-gray-800er rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${campaign.progress}%` }}
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
          {activeTab === 'workflows' && (
            <div className="px-6">
              <div className="text-center py-12 text-gray-600">
                Chức năng Workflows đang được phát triển
              </div>
            </div>
          )}
          {activeTab === 'analytics' && (
            <div className="px-6">
              <div className="text-center py-12 text-gray-600">
                Chức năng Analytics đang được phát triển
              </div>
            </div>
          )}
        </Tabs>
      </Card>
    </div>
  );
}
