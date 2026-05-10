'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { CheckboxGroup } from '@/components/ui/CheckboxGroup';
import { TagInput } from '@/components/ui/TagInput';
import { useLeadStore } from '@/store/leadStore';
import {
  Market,
  LeadSource,
  LeadStatus,
  Gender,
  EducationLevel,
  MARKET_LABELS,
  MARKET_FLAGS,
  SOURCE_LABELS,
  STATUS_LABELS,
  EDUCATION_LABELS,
} from '@/types/lead';

interface LeadFormData {
  // Personal Info
  name: string;
  phone: string;
  email: string;
  dateOfBirth?: string;
  gender?: Gender;
  address?: string;

  // Academic Profile
  educationLevel?: EducationLevel;
  gpa?: number;
  graduationYear?: number;
  languageCertificates?: string[];

  // Classification
  marketInterests: Market[];
  source: LeadSource;
  status: LeadStatus;

  // Notes
  consultationNotes?: string;
}

export function CreateLeadContainer() {
  const router = useRouter();
  const { addLead } = useLeadStore();

  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    email: '',
    marketInterests: [],
    source: 'facebook_ads',
    status: 'new',
    languageCertificates: [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Vui lòng nhập họ và tên';
    if (!formData.phone.trim()) newErrors.phone = 'Vui lòng nhập số điện thoại';
    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addLead(formData);
    router.push('/leads');
  };

  const handleCancel = () => {
    router.back();
  };

  const updateField = (field: keyof LeadFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const markets: Market[] = ['japan', 'korea', 'germany', 'australia'];

  const marketOptions = markets.map((market) => ({
    value: market,
    label: MARKET_LABELS[market],
    emoji: MARKET_FLAGS[market],
  }));

  const sourceOptions = Object.entries(SOURCE_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  const statusOptions = [
    { value: 'new', label: 'Mới tiếp nhận' },
    { value: 'contacted', label: 'Đang liên hệ' },
    { value: 'qualified', label: 'Tiềm năng cao' },
  ];

  const educationOptions = [
    { value: '', label: 'Chọn trình độ...' },
    ...Object.entries(EDUCATION_LABELS).map(([value, label]) => ({
      value,
      label,
    })),
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Leads', href: '/leads' },
          { label: 'Tạo mới' },
        ]}
      />

      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-[#e7edf3] dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
            Tạo Leads Mới
          </h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">
            Nhập thông tin khách hàng tiềm năng mới cho du học & XKLĐ.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleCancel}>
            Hủy bỏ
          </Button>
          <Button
            variant="primary"
            icon="save"
            onClick={handleSubmit}
            className="shadow-lg shadow-primary/30"
          >
            Lưu thông tin
          </Button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - 8/12 */}
          <div className="lg:col-span-8 space-y-6">
            {/* Personal Information Card */}
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <div className="size-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-blue-600 dark:text-blue-400">
                    person
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">
                  Thông tin cá nhân
                </h3>
              </div>

              <div className="space-y-4">
                <Input
                  label="Họ và tên *"
                  placeholder="Nguyễn Văn A"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  error={errors.name}
                />

                <Input
                  label="Số điện thoại *"
                  icon="call"
                  placeholder="09xxxxxxxx"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  error={errors.phone}
                />

                <Input
                  label="Email"
                  icon="mail"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={errors.email}
                />

                <Input
                  label="Ngày sinh"
                  type="date"
                  value={formData.dateOfBirth || ''}
                  onChange={(e) => updateField('dateOfBirth', e.target.value)}
                />

                <RadioGroup
                  label="Giới tính"
                  name="gender"
                  options={[
                    { value: 'male', label: 'Nam' },
                    { value: 'female', label: 'Nữ' },
                    { value: 'other', label: 'Khác' },
                  ]}
                  value={formData.gender}
                  onChange={(value) => updateField('gender', value as Gender)}
                />

                <Input
                  label="Địa chỉ thường trú"
                  placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố"
                  value={formData.address || ''}
                  onChange={(e) => updateField('address', e.target.value)}
                />
              </div>
            </Card>

            {/* Academic Profile Card */}
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <div className="size-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-purple-600 dark:text-purple-400">
                    school
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">
                  Hồ sơ học vấn & Năng lực
                </h3>
              </div>

              <div className="space-y-4">
                <Select
                  label="Trình độ cao nhất"
                  options={educationOptions}
                  value={formData.educationLevel || ''}
                  onChange={(e) =>
                    updateField('educationLevel', e.target.value as EducationLevel)
                  }
                />

                <Input
                  label="Điểm GPA"
                  type="number"
                  step="0.01"
                  placeholder="Ví dụ: 8.5"
                  value={formData.gpa || ''}
                  onChange={(e) => updateField('gpa', parseFloat(e.target.value) || undefined)}
                />

                <Input
                  label="Năm tốt nghiệp"
                  type="number"
                  placeholder="2023"
                  value={formData.graduationYear || ''}
                  onChange={(e) =>
                    updateField('graduationYear', parseInt(e.target.value) || undefined)
                  }
                />

                <TagInput
                  label="Chứng chỉ ngoại ngữ"
                  placeholder="Nhập chứng chỉ (IELTS, TOPIK, JLPT...)"
                  value={formData.languageCertificates}
                  onChange={(value) => updateField('languageCertificates', value)}
                />
              </div>
            </Card>
          </div>

          {/* Right Column - 4/12 */}
          <div className="lg:col-span-4 space-y-6">
            {/* Classification Card */}
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <div className="size-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-green-600 dark:text-green-400">
                    category
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">Phân loại</h3>
              </div>

              <div className="space-y-6">
                <CheckboxGroup
                  label="Thị trường quan tâm"
                  options={marketOptions}
                  value={formData.marketInterests}
                  onChange={(value) => updateField('marketInterests', value as Market[])}
                  columns={2}
                />

                <Select
                  label="Nguồn khách hàng"
                  options={[{ value: '', label: 'Chọn nguồn...' }, ...sourceOptions]}
                  value={formData.source}
                  onChange={(e) => updateField('source', e.target.value as LeadSource)}
                />

                <Select
                  label="Trạng thái ban đầu"
                  options={statusOptions}
                  value={formData.status}
                  onChange={(e) => updateField('status', e.target.value as LeadStatus)}
                />
              </div>
            </Card>

            {/* Consultation Notes Card */}
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <div className="size-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-orange-600 dark:text-orange-400">
                    edit_note
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0d141b] dark:text-white">
                  Ghi chú tư vấn
                </h3>
              </div>

              <Textarea
                placeholder="Ghi chú về nhu cầu, mong muốn đặc biệt của khách hàng..."
                rows={6}
                value={formData.consultationNotes || ''}
                onChange={(e) => updateField('consultationNotes', e.target.value)}
              />
            </Card>
          </div>
        </div>

        {/* Mobile Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 flex gap-2">
          <Button variant="secondary" onClick={handleCancel} className="flex-1">
            Hủy
          </Button>
          <Button
            variant="primary"
            icon="save"
            onClick={handleSubmit}
            className="flex-1 shadow-lg shadow-primary/30"
          >
            Lưu
          </Button>
        </div>
      </form>
    </div>
  );
}
