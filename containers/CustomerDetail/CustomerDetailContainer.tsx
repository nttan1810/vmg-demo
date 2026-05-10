'use client';

import { useRouter } from 'next/navigation';
import { useCustomerStore } from '@/store/customerStore';
import { ProfileSummary } from '@/components/customer/ProfileSummary';
import { ContactInfo } from '@/components/customer/ContactInfo';
import { ProcessStepper } from '@/components/customer/ProcessStepper';
import { TaskChecklist } from '@/components/customer/TaskChecklist';
import { ActivityFeed } from '@/components/customer/ActivityFeed';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { WorkflowStage, WORKFLOW_STAGE_LABELS } from '@/types/customer';

interface CustomerDetailContainerProps {
  customerId: string;
}

export function CustomerDetailContainer({ customerId }: CustomerDetailContainerProps) {
  const router = useRouter();
  const {
    getCustomerById,
    getTasksByCustomerId,
    getActivitiesByCustomerId,
    completeTask,
  } = useCustomerStore();

  const customer = getCustomerById(customerId);
  const tasks = getTasksByCustomerId(customerId);
  const activities = getActivitiesByCustomerId(customerId);

  if (!customer) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-lg text-[#4c739a] dark:text-slate-400">
            Không tìm thấy khách hàng
          </p>
          <Button variant="primary" onClick={() => router.push('/customers')} className="mt-4">
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  const handleToggleTask = (taskId: string) => {
    completeTask(taskId);
  };

  // Build process steps based on current stage
  const stageOrder: WorkflowStage[] = [
    'intake',
    'assessment',
    'consultation',
    'school_app',
    'visa_docs',
    'post_visa',
    'enrollment_success',
  ];

  const currentStageIndex = stageOrder.indexOf(customer.currentStage);

  const processSteps = [
    {
      key: 'intake',
      label: 'Tiếp nhận',
      status: currentStageIndex >= 0 ? 'completed' : 'pending',
    },
    {
      key: 'assessment',
      label: 'Đánh giá',
      status:
        currentStageIndex > 1 ? 'completed' : currentStageIndex === 1 ? 'active' : 'pending',
    },
    {
      key: 'school_app',
      label: 'Xin trường',
      status:
        currentStageIndex > 3 ? 'completed' : currentStageIndex === 3 ? 'active' : 'pending',
    },
    {
      key: 'visa_docs',
      label: 'Hồ sơ Visa',
      status:
        currentStageIndex > 4 ? 'completed' : currentStageIndex === 4 ? 'active' : 'pending',
    },
    {
      key: 'enrollment_success',
      label: 'Nhập học',
      status:
        currentStageIndex > 6 ? 'completed' : currentStageIndex === 6 ? 'active' : 'pending',
    },
  ] as { key: string; label: string; status: 'completed' | 'active' | 'pending' }[];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Customers', href: '/customers' },
          { label: customer.name, href: `/customers/${customerId}` },
        ]}
      />

      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            {customer.name}
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            Giai đoạn hiện tại: {WORKFLOW_STAGE_LABELS[customer.currentStage]}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            icon="description"
            onClick={() => router.push(`/customers/${customerId}/documents`)}
          >
            Tài liệu
          </Button>
          <Button
            variant="secondary"
            icon="payments"
            onClick={() => router.push('/customers/payments')}
          >
            Thanh toán
          </Button>
          <Button variant="primary" icon="edit">
            Chỉnh sửa
          </Button>
        </div>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Profile & Contact (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <ProfileSummary customer={customer} />
          <ContactInfo customer={customer} />
        </div>

        {/* Right Column - Process & Tasks (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Process Stepper */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-[#e7edf3] dark:border-gray-700 p-6 shadow-sm overflow-x-auto">
            <h4 className="text-sm font-bold text-[#4c739a] dark:text-slate-400 uppercase mb-6 tracking-wide">
              Tiến độ hồ sơ
            </h4>
            <ProcessStepper steps={processSteps} />
          </div>

          {/* Task Checklist */}
          <TaskChecklist tasks={tasks} onToggleTask={handleToggleTask} />

          {/* Activity Feed */}
          <ActivityFeed activities={activities} />
        </div>
      </div>
    </div>
  );
}
