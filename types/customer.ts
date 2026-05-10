import { Market, LeadSource } from './lead';

export type WorkflowStage =
  | 'intake'             // Tiếp nhận hồ sơ
  | 'assessment'         // Đánh giá năng lực
  | 'consultation'       // Tư vấn & Ký HĐ
  | 'school_app'         // Xin trường
  | 'visa_docs'          // Hồ sơ Visa
  | 'post_visa'          // Hậu kỳ
  | 'enrollment_success';// Xuất cảnh & Nhập học

export type CustomerStatus = 'processing' | 'on_hold' | 'completed' | 'cancelled';

export interface AssignedStaff {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface Customer {
  id: string;
  leadId?: string; // Reference to original lead
  name: string;
  email: string;
  phone: string;
  avatar?: string;

  // Program info
  program: string; // e.g., "Du học Nhật Bản"
  intake: string; // e.g., "Kỳ T10/2024"
  destination: Market;

  // Contract info
  contractId: string;
  contractDate: Date;
  totalValue: number;

  // Progress tracking
  currentStage: WorkflowStage;
  completionPercentage: number;
  assignedStaff?: AssignedStaff;

  // Status
  status: CustomerStatus;
  statusBadge?: string; // e.g., "Có COE", "Đang xử lý Visa"
  onlineStatus?: boolean;

  // Additional info
  gpa?: number;
  testScores?: Record<string, string>; // e.g., { IELTS: '6.5', JLPT: 'N4' }
  educationLevel?: string;
  schoolName?: string; // For school_app stage
  flightNumber?: string; // For post_visa stage
  departureDate?: Date;
  enrollmentLocation?: string;
  meetingDate?: Date;

  // Warnings
  warnings?: string[]; // e.g., ["Thiếu bằng", "Chưa nộp CMND"]

  // Metadata
  createdAt: Date;
  updatedAt: Date;
  registrationSource: LeadSource;
  registrationDate: Date;
}

export const WORKFLOW_STAGE_LABELS: Record<WorkflowStage, string> = {
  intake: 'Tiếp nhận hồ sơ',
  assessment: 'Đánh giá năng lực',
  consultation: 'Tư vấn & Ký HĐ',
  school_app: 'Xin trường',
  visa_docs: 'Hồ sơ Visa',
  post_visa: 'Hậu kỳ',
  enrollment_success: 'Xuất cảnh & Nhập học',
};

export const WORKFLOW_STAGE_COLORS: Record<WorkflowStage, string> = {
  intake: 'gray',
  assessment: 'yellow',
  consultation: 'orange',
  school_app: 'blue',
  visa_docs: 'purple',
  post_visa: 'teal',
  enrollment_success: 'green',
};
