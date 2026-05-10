'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Tabs } from '@/components/ui/Tabs';
import { ContactCard } from '@/components/lead/ContactCard';
import { ClassificationCard } from '@/components/lead/ClassificationCard';
import { EducationCard } from '@/components/lead/EducationCard';
import { ActivityTimeline } from '@/components/lead/ActivityTimeline';
import { QuickActionInput } from '@/components/lead/QuickActionInput';
import { useLeadStore } from '@/store/leadStore';
import { Lead, ActivityType, STATUS_LABELS } from '@/types/lead';

interface LeadDetailsContainerProps {
  leadId: string;
}

export function LeadDetailsContainer({ leadId }: LeadDetailsContainerProps) {
  const router = useRouter();
  const { getLeadById, getActivitiesByLeadId, addActivity } = useLeadStore();
  const lead = getLeadById(leadId);
  const activities = getActivitiesByLeadId(leadId);
  const [activeTab, setActiveTab] = useState('activity');

  if (!lead) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">Lead không tồn tại</p>
        <Button
          variant="primary"
          onClick={() => router.push('/leads')}
          className="mt-4"
        >
          Quay lại danh sách
        </Button>
      </div>
    );
  }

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

  const handleAddActivity = (content: string, type: ActivityType) => {
    addActivity({
      leadId,
      type,
      title: type === 'note' ? 'Ghi chú' : type === 'call_outgoing' ? 'Cuộc gọi' : 'Email',
      description: content,
      user: 'Admin User',
    });
  };

  const tabs = [
    { key: 'activity', label: 'Hoạt động', icon: 'timeline' },
    { key: 'notes', label: 'Ghi chú nội bộ', icon: 'note' },
    { key: 'files', label: 'File đính kèm', icon: 'folder', badge: activities.filter(a => a.attachment).length },
    { key: 'appointments', label: 'Lịch hẹn', icon: 'event' },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Danh sách Leads', href: '/leads' },
          { label: `Chi tiết Lead ${lead.id}` },
        ]}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              lead.name
            )}&size=80&background=137fec&color=fff&rounded=true`}
            alt={lead.name}
            className="size-20 rounded-full ring-4 ring-white dark:ring-gray-900"
          />
          {lead.onlineStatus && (
            <span className="absolute bottom-1 right-1 size-4 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            {lead.name}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <span className="text-[#4c739a] dark:text-slate-400 text-sm font-medium">
              ID: {lead.id}
            </span>
            <StatusBadge
              status={getStatusVariant(lead.status)}
              label={STATUS_LABELS[lead.status]}
              dot
            />
            {lead.lastUpdated && (
              <span className="text-[#4c739a] dark:text-slate-400 text-sm">
                Cập nhật {lead.lastUpdated}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="secondary"
            icon="edit"
            onClick={() => router.push(`/leads/${leadId}/edit`)}
          >
            Sửa
          </Button>
          <Button
            variant="primary"
            icon="person_add_alt"
            className="shadow-lg shadow-primary/30"
          >
            Chuyển đổi KH
          </Button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Contact & Classification */}
        <div className="lg:col-span-1 space-y-6">
          <ContactCard lead={lead} />
          <ClassificationCard lead={lead} />
        </div>

        {/* Right Column - Education & Activity */}
        <div className="lg:col-span-2 space-y-6">
          <EducationCard lead={lead} />

          {/* Activity Tabs */}
          <div className="bg-white dark:bg-gray-800 border border-[#cfdbe7] dark:border-gray-700 rounded-xl overflow-hidden">
            <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
              <div className="px-6 py-4 space-y-6">
                {activeTab === 'activity' && (
                  <>
                    <QuickActionInput onSubmit={handleAddActivity} />
                    <ActivityTimeline activities={activities} hasMore={false} />
                  </>
                )}

                {activeTab === 'notes' && (
                  <div className="text-center py-12">
                    <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-700 mb-4">
                      note
                    </span>
                    <p className="text-gray-600 dark:text-gray-400">Chưa có ghi chú nội bộ</p>
                  </div>
                )}

                {activeTab === 'files' && (
                  <div>
                    {activities.filter(a => a.attachment).length > 0 ? (
                      <div className="space-y-3">
                        {activities
                          .filter(a => a.attachment)
                          .map(activity => (
                            <div
                              key={activity.id}
                              className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-3xl text-red-500">
                                picture_as_pdf
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[#0d141b] dark:text-white truncate">
                                  {activity.attachment?.name}
                                </p>
                                <p className="text-xs text-[#4c739a] dark:text-slate-400">
                                  {activity.timestamp.toLocaleDateString('vi-VN')}
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-700 mb-4">
                          folder_open
                        </span>
                        <p className="text-gray-600 dark:text-gray-400">Chưa có file đính kèm</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'appointments' && (
                  <div className="text-center py-12">
                    <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-700 mb-4">
                      event
                    </span>
                    <p className="text-gray-600 dark:text-gray-400">Chưa có lịch hẹn</p>
                  </div>
                )}
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
