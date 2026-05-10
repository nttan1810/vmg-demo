import { Lead } from '@/types/lead';
import { Card } from '@/components/ui/Card';

interface ContactCardProps {
  lead: Lead;
}

function calculateAge(dateOfBirth?: string): number | null {
  if (!dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

function formatDate(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN');
}

export function ContactCard({ lead }: ContactCardProps) {
  const age = calculateAge(lead.dateOfBirth);

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-primary">contact_phone</span>
        <h3 className="font-bold text-[#0d141b] dark:text-white">Thông tin liên hệ</h3>
      </div>

      <div className="space-y-4">
        {/* Phone */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-primary text-lg">call</span>
            <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide">
              Số điện thoại
            </label>
          </div>
          <a
            href={`tel:${lead.phone}`}
            className="text-[#0d141b] dark:text-white font-medium hover:text-primary transition-colors"
          >
            {lead.phone}
          </a>
        </div>

        {/* Email */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-primary text-lg">mail</span>
            <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide">
              Email
            </label>
          </div>
          <a
            href={`mailto:${lead.email}`}
            className="text-[#0d141b] dark:text-white font-medium hover:text-primary transition-colors break-all"
          >
            {lead.email}
          </a>
        </div>

        {/* Date of Birth */}
        {lead.dateOfBirth && (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary text-lg">cake</span>
              <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide">
                Ngày sinh
              </label>
            </div>
            <p className="text-[#0d141b] dark:text-white font-medium">
              {formatDate(lead.dateOfBirth)}
              {age && <span className="text-[#4c739a] dark:text-slate-400"> ({age} tuổi)</span>}
            </p>
          </div>
        )}

        {/* Address */}
        {lead.address && (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary text-lg">location_on</span>
              <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide">
                Địa chỉ
              </label>
            </div>
            <p className="text-[#0d141b] dark:text-white font-medium">{lead.address}</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0084ff] hover:bg-[#0074e0] text-white rounded-lg font-medium transition-colors">
          <span className="material-symbols-outlined text-lg">chat</span>
          Chat Zalo
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors">
          <span className="material-symbols-outlined text-lg">sms</span>
          SMS
        </button>
      </div>
    </Card>
  );
}
