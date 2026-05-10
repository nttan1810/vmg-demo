import { create } from 'zustand';
import { School, SchoolFilters, StudentInquiry, Service } from '@/types/school';
import { Market } from '@/types/lead';

interface SchoolStore {
  schools: School[];
  inquiries: StudentInquiry[];
  services: Service[];
  filters: SchoolFilters;

  // Actions
  setCountryFilter: (country: Market | 'all') => void;
  setMajorFilter: (major: string) => void;
  setTuitionRange: (min: number, max: number) => void;
  setMinGPA: (gpa: number) => void;
  setMinIELTS: (ielts: number) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;

  // Getters
  getFilteredSchools: () => School[];
  getSchoolById: (id: string) => School | undefined;
  getSchoolsByCountry: (country: Market) => School[];
  getInquiriesByCountry: (country: Market) => StudentInquiry[];
}

const mockSchools: School[] = [
  {
    id: 's1',
    school_name: 'University of Tokyo',
    country: 'japan',
    majors: ['Computer Science', 'Engineering', 'Business Administration', 'Economics'],
    tuition_usd: { min: 5000, max: 8000 },
    gpa_requirement: 3.5,
    ielts_requirement: 6.5,
    scholarships: ['MEXT Scholarship', 'University Excellence Award'],
    acceptance_rate: 0.35,
    ranking: { world: 23, national: 1 },
    highlights: ['Top university in Japan', 'Strong research programs', 'Tokyo location'],
    student_life: ['Modern campus', 'International student community', 'Career support'],
    region: 'Tokyo',
    logo: '/schools/utokyo.png',
    website: 'https://www.u-tokyo.ac.jp',
  },
  {
    id: 's2',
    school_name: 'Kyoto University',
    country: 'japan',
    majors: ['Engineering', 'Medicine', 'Law', 'Sciences'],
    tuition_usd: { min: 4800, max: 7500 },
    gpa_requirement: 3.4,
    ielts_requirement: 6.0,
    scholarships: ['MEXT Scholarship', 'Kyoto University Fellowship'],
    acceptance_rate: 0.40,
    ranking: { world: 36, national: 2 },
    highlights: ['Historic university', 'Research excellence', 'Beautiful campus'],
    student_life: ['Traditional culture', 'Student clubs', 'Housing support'],
    region: 'Kyoto',
    logo: '/schools/kyoto.png',
    website: 'https://www.kyoto-u.ac.jp',
  },
  {
    id: 's3',
    school_name: 'Seoul National University',
    country: 'korea',
    majors: ['Business', 'Engineering', 'Medicine', 'Liberal Arts'],
    tuition_usd: { min: 4000, max: 6500 },
    gpa_requirement: 3.6,
    ielts_requirement: 6.5,
    scholarships: ['Korean Government Scholarship', 'SNU Merit Award'],
    acceptance_rate: 0.30,
    ranking: { world: 41, national: 1 },
    highlights: ['Top Korean university', 'Seoul location', 'Strong alumni network'],
    student_life: ['Vibrant campus', 'K-culture experience', 'Modern facilities'],
    region: 'Seoul',
    logo: '/schools/snu.png',
    website: 'https://www.snu.ac.kr',
  },
  {
    id: 's4',
    school_name: 'Korea University',
    country: 'korea',
    majors: ['Business Administration', 'International Studies', 'Engineering', 'Law'],
    tuition_usd: { min: 3800, max: 6000 },
    gpa_requirement: 3.3,
    ielts_requirement: 6.0,
    scholarships: ['Global KU Scholarship', 'Academic Excellence Award'],
    acceptance_rate: 0.38,
    ranking: { world: 79, national: 3 },
    highlights: ['SKY university', 'Strong business programs', 'International focus'],
    student_life: ['Active student life', 'Sports programs', 'Exchange opportunities'],
    region: 'Seoul',
    logo: '/schools/korea-u.png',
    website: 'https://www.korea.ac.kr',
  },
  {
    id: 's5',
    school_name: 'Technical University of Munich',
    country: 'germany',
    majors: ['Engineering', 'Computer Science', 'Architecture', 'Natural Sciences'],
    tuition_usd: { min: 0, max: 500 },
    gpa_requirement: 3.0,
    ielts_requirement: 6.5,
    scholarships: ['DAAD Scholarship', 'TUM University Fellowship'],
    acceptance_rate: 0.25,
    ranking: { world: 55, national: 1 },
    highlights: ['No tuition fees', 'Research powerhouse', 'Industry connections'],
    student_life: ['Munich lifestyle', 'Student housing', 'Cultural activities'],
    region: 'Bavaria',
    logo: '/schools/tum.png',
    website: 'https://www.tum.de',
  },
  {
    id: 's6',
    school_name: 'Ludwig Maximilian University',
    country: 'germany',
    majors: ['Medicine', 'Law', 'Business', 'Humanities'],
    tuition_usd: { min: 0, max: 300 },
    gpa_requirement: 3.2,
    ielts_requirement: 6.0,
    scholarships: ['DAAD Scholarship', 'Deutschlandstipendium'],
    acceptance_rate: 0.32,
    ranking: { world: 64, national: 2 },
    highlights: ['Historic university', 'Free education', 'Munich location'],
    student_life: ['International community', 'Cultural heritage', 'Affordable living'],
    region: 'Bavaria',
    logo: '/schools/lmu.png',
    website: 'https://www.lmu.de',
  },
  {
    id: 's7',
    school_name: 'University of Melbourne',
    country: 'australia',
    majors: ['Business', 'Engineering', 'Arts', 'Science'],
    tuition_usd: { min: 28000, max: 45000 },
    gpa_requirement: 3.3,
    ielts_requirement: 7.0,
    scholarships: ['Melbourne International Scholarship', 'Graduate Research Scholarship'],
    acceptance_rate: 0.70,
    ranking: { world: 33, national: 1 },
    highlights: ['Go8 member', 'Melbourne location', 'High employability'],
    student_life: ['Diverse campus', 'City lifestyle', 'Support services'],
    region: 'Victoria',
    logo: '/schools/umelb.png',
    website: 'https://www.unimelb.edu.au',
  },
  {
    id: 's8',
    school_name: 'Australian National University',
    country: 'australia',
    majors: ['International Relations', 'Science', 'Engineering', 'Business'],
    tuition_usd: { min: 26000, max: 42000 },
    gpa_requirement: 3.4,
    ielts_requirement: 6.5,
    scholarships: ['ANU Chancellor\'s International Scholarship', 'Research Scholarship'],
    acceptance_rate: 0.65,
    ranking: { world: 30, national: 2 },
    highlights: ['Capital city campus', 'Research intensive', 'Government connections'],
    student_life: ['Canberra lifestyle', 'Research opportunities', 'Accommodation support'],
    region: 'ACT',
    logo: '/schools/anu.png',
    website: 'https://www.anu.edu.au',
  },
  {
    id: 's9',
    school_name: 'Waseda University',
    country: 'japan',
    majors: ['Business', 'Political Science', 'Engineering', 'International Studies'],
    tuition_usd: { min: 10000, max: 15000 },
    gpa_requirement: 3.2,
    ielts_requirement: 6.0,
    scholarships: ['Waseda University Scholarship', 'International Student Support'],
    acceptance_rate: 0.45,
    ranking: { world: 203, national: 9 },
    highlights: ['Private university excellence', 'English programs', 'Tokyo Shinjuku'],
    student_life: ['Urban campus', 'International focus', 'Career opportunities'],
    region: 'Tokyo',
    logo: '/schools/waseda.png',
    website: 'https://www.waseda.jp',
  },
  {
    id: 's10',
    school_name: 'Yonsei University',
    country: 'korea',
    majors: ['Business', 'Medicine', 'Engineering', 'Social Sciences'],
    tuition_usd: { min: 4200, max: 7000 },
    gpa_requirement: 3.4,
    ielts_requirement: 6.5,
    scholarships: ['Yonsei Global Scholarship', 'Underwood International College Award'],
    acceptance_rate: 0.35,
    ranking: { world: 73, national: 2 },
    highlights: ['SKY university', 'International programs', 'Modern campus'],
    student_life: ['Student festivals', 'Global community', 'Seoul location'],
    region: 'Seoul',
    logo: '/schools/yonsei.png',
    website: 'https://www.yonsei.ac.kr',
  },
];

const mockInquiries: StudentInquiry[] = [
  {
    id: 'inq1',
    timestamp: new Date('2024-03-15T10:30:00'),
    student_name: 'Nguyễn Văn A',
    country_interest: 'japan',
    major_interest: 'Computer Science',
    budget_usd: 15000,
    gpa: 3.6,
    ielts_score: 7.0,
    preferred_intake: 'Fall 2024',
    status: 'new',
  },
  {
    id: 'inq2',
    timestamp: new Date('2024-03-14T14:20:00'),
    student_name: 'Trần Thị B',
    country_interest: 'korea',
    major_interest: 'Business Administration',
    budget_usd: 12000,
    gpa: 3.4,
    ielts_score: 6.5,
    preferred_intake: 'Spring 2024',
    status: 'contacted',
  },
  {
    id: 'inq3',
    timestamp: new Date('2024-03-13T09:15:00'),
    student_name: 'Lê Minh C',
    country_interest: 'germany',
    major_interest: 'Engineering',
    budget_usd: 8000,
    gpa: 3.7,
    ielts_score: 6.5,
    preferred_intake: 'Winter 2024',
    status: 'qualified',
  },
];

const mockServices: Service[] = [
  {
    id: 'srv1',
    category: 'test_prep',
    service_name: 'IELTS Intensive Course',
    description: 'Comprehensive IELTS preparation with target 6.5-7.5',
    duration: '3 months',
    price_vnd: 15000000,
    features: ['Native teachers', 'Small class size', 'Mock tests', 'Study materials'],
    target_audience: ['High school students', 'University students'],
    popularity: 'hot',
  },
  {
    id: 'srv2',
    category: 'test_prep',
    service_name: 'TOPIK Preparation',
    description: 'Korean language proficiency test preparation',
    duration: '4 months',
    price_vnd: 12000000,
    features: ['Korean native teachers', 'Cultural immersion', 'Practice tests'],
    target_audience: ['Korea-bound students'],
  },
  {
    id: 'srv3',
    category: 'profile_enhancement',
    service_name: 'Personal Statement Review',
    description: 'Expert review and editing of application essays',
    duration: '2 weeks',
    price_vnd: 5000000,
    features: ['University admissions experts', 'Unlimited revisions', 'Strategy consultation'],
    target_audience: ['All applicants'],
    popularity: 'hot',
  },
  {
    id: 'srv4',
    category: 'consulting',
    service_name: 'Full Application Package',
    description: 'End-to-end university application support',
    duration: '6 months',
    price_vnd: 35000000,
    features: ['School selection', 'Application assistance', 'Visa support', 'Pre-departure'],
    target_audience: ['Comprehensive support seekers'],
    popularity: 'new',
  },
];

const defaultFilters: SchoolFilters = {
  country: 'all',
  major: '',
  tuitionRange: { min: 0, max: 100000 },
  minGPA: 0,
  minIELTS: 0,
  searchQuery: '',
};

export const useSchoolStore = create<SchoolStore>((set, get) => ({
  schools: mockSchools,
  inquiries: mockInquiries,
  services: mockServices,
  filters: defaultFilters,

  setCountryFilter: (country) =>
    set((state) => ({
      filters: { ...state.filters, country },
    })),

  setMajorFilter: (major) =>
    set((state) => ({
      filters: { ...state.filters, major },
    })),

  setTuitionRange: (min, max) =>
    set((state) => ({
      filters: { ...state.filters, tuitionRange: { min, max } },
    })),

  setMinGPA: (gpa) =>
    set((state) => ({
      filters: { ...state.filters, minGPA: gpa },
    })),

  setMinIELTS: (ielts) =>
    set((state) => ({
      filters: { ...state.filters, minIELTS: ielts },
    })),

  setSearchQuery: (query) =>
    set((state) => ({
      filters: { ...state.filters, searchQuery: query },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  getFilteredSchools: () => {
    const { schools, filters } = get();

    return schools.filter((school) => {
      // Country filter
      if (filters.country !== 'all' && school.country !== filters.country) {
        return false;
      }

      // Major filter
      if (filters.major && !school.majors.some(m =>
        m.toLowerCase().includes(filters.major.toLowerCase())
      )) {
        return false;
      }

      // Tuition range filter
      if (school.tuition_usd.min > filters.tuitionRange.max ||
          school.tuition_usd.max < filters.tuitionRange.min) {
        return false;
      }

      // GPA filter
      if (school.gpa_requirement > filters.minGPA && filters.minGPA > 0) {
        return false;
      }

      // IELTS filter
      if (school.ielts_requirement > filters.minIELTS && filters.minIELTS > 0) {
        return false;
      }

      // Search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = school.school_name.toLowerCase().includes(query);
        const matchesMajor = school.majors.some(m => m.toLowerCase().includes(query));
        const matchesRegion = school.region.toLowerCase().includes(query);

        if (!matchesName && !matchesMajor && !matchesRegion) {
          return false;
        }
      }

      return true;
    });
  },

  getSchoolById: (id) => {
    return get().schools.find((s) => s.id === id);
  },

  getSchoolsByCountry: (country) => {
    return get().schools.filter((s) => s.country === country);
  },

  getInquiriesByCountry: (country) => {
    return get().inquiries.filter((i) => i.country_interest === country);
  },
}));
