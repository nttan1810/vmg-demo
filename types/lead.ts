export type Market = 'japan' | 'korea' | 'germany' | 'australia' | 'canada' | 'uk' | 'usa' | 'taiwan';

export type LeadSource =
  | 'facebook_ads'
  | 'website_seo'
  | 'zalo_oa'
  | 'referral'
  | 'offline_event'
  | 'tiktok'
  | 'google_search'
  | 'other';

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'proposal'
  | 'negotiation'
  | 'won'
  | 'lost';

export type Gender = 'male' | 'female' | 'other';

export type EducationLevel =
  | 'high_school'  // THPT
  | 'associate'    // Cao đẳng
  | 'bachelor'     // Đại học
  | 'postgraduate' // Sau đại học
  | 'other';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;

  // Personal Information
  dateOfBirth?: string;
  gender?: Gender;
  address?: string;

  // Education Profile
  educationLevel?: EducationLevel;
  school?: string;
  gpa?: number;
  graduationYear?: number;
  languageCertificates?: string[];
  desiredMajor?: string;

  // Classification
  marketInterests: Market[];
  source: LeadSource;
  status: LeadStatus;
  assignedStaff?: {
    name: string;
    role: string;
    avatar?: string;
  };

  // Legacy fields
  company?: string;
  position?: string;
  value?: number;
  notes?: string;
  consultationNotes?: string;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
  lastUpdated?: string;
  onlineStatus?: boolean;
}

export type ActivityType =
  | 'call_outgoing'
  | 'call_incoming'
  | 'email'
  | 'zalo'
  | 'sms'
  | 'meeting'
  | 'note'
  | 'status_change'
  | 'system';

export type CallStatus = 'answered' | 'no_answer' | 'busy' | 'voicemail';

export interface LeadActivity {
  id: string;
  leadId: string;
  type: ActivityType;
  title: string;
  description?: string;
  timestamp: Date;
  user: string;

  // Call-specific fields
  callStatus?: CallStatus;
  duration?: string;

  // File attachment
  attachment?: {
    name: string;
    url: string;
    type: string;
  };
}

export interface LeadStats {
  total: number;
  new: number;
  contacted: number;
  qualified: number;
  won: number;
  newLast24h?: number;
  conversionRate?: number;
  newContracts?: number;
  totalContractValue?: number;
}

export type AlertType = 'no_response' | 'overdue_task' | 'follow_up_required';

export interface LeadAlert {
  id: string;
  leadId: string;
  leadName: string;
  type: AlertType;
  message: string;
  severity: 'high' | 'medium' | 'low';
  overdueBy?: string;
  actionLabel: string;
  timestamp: Date;
}

export interface LeadTask {
  id: string;
  leadId: string;
  leadName: string;
  title: string;
  description?: string;
  scheduledFor: Date;
  completed: boolean;
  assignedTo: string;
}

export interface LeadFilters {
  markets?: Market[];
  sources?: LeadSource[];
  statuses?: LeadStatus[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  searchQuery?: string;
  assignedStaff?: string;
}

export const MARKET_LABELS: Record<Market, string> = {
  japan: 'Nhật Bản',
  korea: 'Hàn Quốc',
  germany: 'Đức',
  australia: 'Úc',
  canada: 'Canada',
  uk: 'Anh',
  usa: 'Mỹ',
  taiwan: 'Đài Loan',
};

export const MARKET_FLAGS: Record<Market, string> = {
  japan: '🇯🇵',
  korea: '🇰🇷',
  germany: '🇩🇪',
  australia: '🇦🇺',
  canada: '🇨🇦',
  uk: '🇬🇧',
  usa: '🇺🇸',
  taiwan: '🇹🇼',
};

export const SOURCE_LABELS: Record<LeadSource, string> = {
  facebook_ads: 'Facebook Ads',
  website_seo: 'Website / SEO',
  zalo_oa: 'Zalo OA',
  referral: 'Giới thiệu',
  offline_event: 'Sự kiện',
  tiktok: 'TikTok',
  google_search: 'Google Search',
  other: 'Khác',
};

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'Mới',
  contacted: 'Đã liên hệ',
  qualified: 'Đủ điều kiện',
  proposal: 'Đề xuất',
  negotiation: 'Đang đàm phán',
  won: 'Thành công',
  lost: 'Thất bại',
};

export const EDUCATION_LABELS: Record<EducationLevel, string> = {
  high_school: 'THPT',
  associate: 'Cao đẳng',
  bachelor: 'Đại học',
  postgraduate: 'Sau đại học',
  other: 'Khác',
};
