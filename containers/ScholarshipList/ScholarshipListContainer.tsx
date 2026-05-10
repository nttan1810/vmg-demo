'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SearchBar } from '@/components/ui/SearchBar';
import { useState } from 'react';

interface Scholarship {
  id: string;
  name: string;
  country: string;
  university: string;
  value: string;
  deadline: string;
  requirements: string;
  matchScore: number;
}

const mockScholarships: Scholarship[] = [
  {
    id: '1',
    name: 'Học bổng Toàn phần Úc 2024',
    country: 'Úc',
    university: 'University of Melbourne',
    value: '100% học phí',
    deadline: '2024-06-30',
    requirements: 'GPA 3.5+, IELTS 7.0',
    matchScore: 95,
  },
  {
    id: '2',
    name: 'Học bổng Chevening UK',
    country: 'Anh',
    university: 'Various Universities',
    value: 'Toàn phần + sinh hoạt phí',
    deadline: '2024-07-15',
    requirements: '2 năm kinh nghiệm, IELTS 6.5',
    matchScore: 88,
  },
];

export function ScholarshipListContainer() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Danh sách Học bổng
        </h1>
        <p className="text-gray-600">
          Khám phá các học bổng phù hợp với hồ sơ của bạn
        </p>
      </div>

      {/* Search */}
      <SearchBar
        onSearch={setSearchQuery}
        placeholder="Tìm kiếm học bổng..."
        showFilter={true}
      />

      {/* Scholarship Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockScholarships.map((scholarship) => (
          <Card key={scholarship.id} hover>
            <div className="space-y-4">
              {/* Header with Match Score */}
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-gray-900 flex-1">
                  {scholarship.name}
                </h3>
                <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
                  <span className="material-symbols-outlined text-success text-sm">
                    stars
                  </span>
                  <span className="text-sm font-semibold text-success">
                    {scholarship.matchScore}% Match
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">Quốc gia</p>
                  <p className="text-gray-900 font-medium">
                    {scholarship.country}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Giá trị</p>
                  <p className="text-gray-900 font-medium">
                    {scholarship.value}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Trường</p>
                  <p className="text-gray-900 font-medium">
                    {scholarship.university}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Hạn nộp</p>
                  <p className="text-gray-900 font-medium">
                    {new Date(scholarship.deadline).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <p className="text-xs text-gray-600 mb-1">Yêu cầu</p>
                <p className="text-sm text-gray-900">{scholarship.requirements}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button variant="primary" size="sm" fullWidth>
                  Xem chi tiết
                </Button>
                <Button variant="secondary" size="sm" icon="bookmark_add">
                  Lưu
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
