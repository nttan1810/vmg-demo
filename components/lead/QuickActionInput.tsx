'use client';

import { useState } from 'react';
import { ActivityType } from '@/types/lead';

interface QuickActionInputProps {
  onSubmit: (content: string, type: ActivityType) => void;
}

export function QuickActionInput({ onSubmit }: QuickActionInputProps) {
  const [content, setContent] = useState('');
  const [activityType, setActivityType] = useState<ActivityType>('note');

  const handleSubmit = () => {
    if (!content.trim()) return;
    onSubmit(content, activityType);
    setContent('');
  };

  const activityTypes: { value: ActivityType; label: string }[] = [
    { value: 'note', label: 'Ghi chú' },
    { value: 'call_outgoing', label: 'Cuộc gọi' },
    { value: 'email', label: 'Email' },
    { value: 'meeting', label: 'Cuộc họp' },
  ];

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800">
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="flex-shrink-0 mt-3">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">edit_note</span>
          </div>
        </div>

        {/* Input Area */}
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Ghi lại nội dung cuộc gọi, email hoặc ghi chú mới..."
            className="w-full px-0 py-2 bg-transparent border-0 text-[#0d141b] dark:text-white placeholder:text-[#4c739a] dark:placeholder:text-slate-400 focus:outline-none focus:ring-0 resize-none"
            rows={3}
          />

          {/* Actions */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <button className="text-gray-500 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <button className="text-gray-500 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">event</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value as ActivityType)}
                className="px-3 py-1.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-[#0d141b] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {activityTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    Loại: {type.label}
                  </option>
                ))}
              </select>

              <button
                onClick={handleSubmit}
                disabled={!content.trim()}
                className="px-4 py-1.5 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
