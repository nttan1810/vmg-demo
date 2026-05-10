import { Market } from './lead';

export interface School {
  id: string;
  school_name: string;
  country: Market;
  majors: string[];
  tuition_usd: {
    min: number;
    max: number;
  };
  gpa_requirement: number;
  ielts_requirement: number;
  scholarships: string[];
  acceptance_rate: number;
  ranking: {
    world?: number;
    national?: number;
  };
  highlights: string[];
  student_life: string[];
  region: string;
  logo?: string;
  website?: string;
}

export interface SchoolFilters {
  country: Market | 'all';
  major: string;
  tuitionRange: {
    min: number;
    max: number;
  };
  minGPA: number;
  minIELTS: number;
  searchQuery: string;
}

export interface StudentInquiry {
  id: string;
  timestamp: Date;
  student_name: string;
  country_interest: Market;
  major_interest: string;
  budget_usd: number;
  gpa: number;
  ielts_score: number;
  preferred_intake: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
}

export interface Service {
  id: string;
  category: 'test_prep' | 'profile_enhancement' | 'consulting';
  service_name: string;
  description: string;
  duration: string;
  price_vnd: number;
  features: string[];
  target_audience: string[];
  popularity?: 'hot' | 'new';
}

export const MAJOR_CATEGORIES = {
  business: 'Kinh doanh & Quản trị',
  engineering: 'Kỹ thuật & Công nghệ',
  health: 'Y khoa & Sức khỏe',
  arts: 'Nghệ thuật & Nhân văn',
  sciences: 'Khoa học Tự nhiên',
  social: 'Khoa học Xã hội',
  education: 'Giáo dục',
  law: 'Luật',
  other: 'Khác',
} as const;

export type MajorCategory = keyof typeof MAJOR_CATEGORIES;
