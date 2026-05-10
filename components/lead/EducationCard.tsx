import { Lead, EDUCATION_LABELS } from '@/types/lead';
import { Card } from '@/components/ui/Card';

interface EducationCardProps {
  lead: Lead;
}

function getGradeLabel(gpa?: number): { label: string; color: string } {
  if (!gpa) return { label: '', color: '' };
  if (gpa >= 8.5) return { label: 'Giỏi', color: 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' };
  if (gpa >= 7.0) return { label: 'Khá', color: 'text-green-600 dark:text-green-500 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' };
  if (gpa >= 5.5) return { label: 'Trung bình', color: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800' };
  return { label: 'Yếu', color: 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800' };
}

export function EducationCard({ lead }: EducationCardProps) {
  const grade = getGradeLabel(lead.gpa);

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">school</span>
          <h3 className="font-bold text-[#0d141b] dark:text-white">Hồ sơ năng lực</h3>
        </div>
        <button className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1">
          <span className="material-symbols-outlined text-lg">edit</span>
          Chỉnh sửa
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Education Level */}
        <div>
          <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide block mb-2">
            Trình độ học vấn
          </label>
          <p className="text-[#0d141b] dark:text-white font-semibold">
            {lead.educationLevel ? EDUCATION_LABELS[lead.educationLevel] : 'Chưa cập nhật'}
          </p>
          {lead.school && (
            <p className="text-sm text-[#4c739a] dark:text-slate-400 mt-1">
              {lead.school} - Năm {lead.graduationYear}
            </p>
          )}
        </div>

        {/* GPA */}
        {lead.gpa && (
          <div>
            <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide block mb-2">
              Điểm trung bình (GPA)
            </label>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold text-[#0d141b] dark:text-white">{lead.gpa}</p>
              {grade.label && (
                <span
                  className={`px-2 py-0.5 rounded text-xs font-semibold border ${grade.color}`}
                >
                  {grade.label}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Language Certificates */}
      <div className="mt-6">
        <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide block mb-2">
          Chứng chỉ ngoại ngữ
        </label>
        <div className="flex flex-wrap gap-2">
          {lead.languageCertificates && lead.languageCertificates.length > 0 ? (
            lead.languageCertificates.map((cert, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 rounded-lg text-sm font-medium border border-purple-200 dark:border-purple-800"
              >
                {cert}
                {cert.includes('JLPT') && <span className="text-xs opacity-75">Nhật Bản</span>}
                {cert.includes('TOPIK') && <span className="text-xs opacity-75">Hàn Quốc</span>}
              </span>
            ))
          ) : null}
          <span className="inline-flex items-center gap-1 px-3 py-1.5 border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 rounded-lg text-sm">
            Chưa có IELTS
          </span>
        </div>
      </div>

      {/* Desired Major */}
      {lead.desiredMajor && (
        <div className="mt-6">
          <label className="text-xs font-semibold text-[#4c739a] dark:text-slate-400 uppercase tracking-wide block mb-2">
            Mong muốn ngành học
          </label>
          <p className="text-[#0d141b] dark:text-white font-medium">{lead.desiredMajor}</p>
        </div>
      )}
    </Card>
  );
}
