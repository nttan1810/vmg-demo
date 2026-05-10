import { create } from 'zustand';
import {
  Lead,
  LeadStats,
  LeadActivity,
  LeadAlert,
  LeadTask,
  LeadFilters,
  Market,
  LeadSource,
  LeadStatus,
} from '@/types/lead';

interface LeadStore {
  leads: Lead[];
  activities: LeadActivity[];
  alerts: LeadAlert[];
  tasks: LeadTask[];
  stats: LeadStats;
  filters: LeadFilters;
  isLoading: boolean;
  error: string | null;

  // Lead actions
  fetchLeads: () => Promise<void>;
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  getLeadById: (id: string) => Lead | undefined;

  // Filter actions
  setFilters: (filters: Partial<LeadFilters>) => void;
  clearFilters: () => void;

  // Activity actions
  addActivity: (activity: Omit<LeadActivity, 'id' | 'timestamp'>) => void;
  getActivitiesByLeadId: (leadId: string) => LeadActivity[];

  // Alert actions
  dismissAlert: (id: string) => void;

  // Task actions
  completeTask: (id: string) => void;
}

// Mock data - 20+ diverse lead records
const mockLeads: Lead[] = [
  {
    id: 'L12345',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@gmail.com',
    phone: '0912 345 678',
    dateOfBirth: '2001-08-15',
    gender: 'male',
    address: 'Số 10, Ngõ 5, Cầu Giấy, Hà Nội',
    educationLevel: 'high_school',
    school: 'THPT Chuyên Thái Bình',
    gpa: 7.5,
    graduationYear: 2019,
    languageCertificates: ['JLPT N4'],
    desiredMajor: 'Công nghệ thông tin',
    marketInterests: ['japan'],
    source: 'facebook_ads',
    status: 'qualified',
    assignedStaff: {
      name: 'Trần Thị B',
      role: 'Sale',
      avatar: 'https://ui-avatars.com/api/?name=Tran+Thi+B&background=10b981&color=fff&rounded=true',
    },
    createdAt: new Date('2024-05-20'),
    updatedAt: new Date('2024-05-22'),
    lastUpdated: '2 giờ trước',
    onlineStatus: true,
  },
  {
    id: 'L12346',
    name: 'Trần Thị B',
    email: 'binh.tran@example.com',
    phone: '0987 654 321',
    dateOfBirth: '2000-03-22',
    gender: 'female',
    address: 'Quận 1, TP.HCM',
    educationLevel: 'bachelor',
    gpa: 8.2,
    graduationYear: 2022,
    languageCertificates: ['TOPIK 4'],
    marketInterests: ['korea'],
    source: 'referral',
    status: 'contacted',
    createdAt: new Date('2024-05-18'),
    updatedAt: new Date('2024-05-21'),
  },
  {
    id: 'L12347',
    name: 'Lê Văn C',
    email: 'cuong.le@example.com',
    phone: '0909 090 909',
    dateOfBirth: '1999-11-10',
    gender: 'male',
    address: 'Đà Nẵng',
    educationLevel: 'bachelor',
    gpa: 8.8,
    graduationYear: 2021,
    languageCertificates: ['IELTS 7.0', 'TOEFL 95'],
    marketInterests: ['germany', 'uk'],
    source: 'website_seo',
    status: 'qualified',
    createdAt: new Date('2024-05-19'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'L12348',
    name: 'Phạm Thị D',
    email: 'dung.pham@example.com',
    phone: '0933 444 555',
    dateOfBirth: '2002-01-05',
    gender: 'female',
    address: 'Hải Phòng',
    educationLevel: 'high_school',
    gpa: 7.0,
    graduationYear: 2020,
    marketInterests: ['australia'],
    source: 'offline_event',
    status: 'new',
    createdAt: new Date('2024-05-21'),
    updatedAt: new Date('2024-05-21'),
  },
  {
    id: 'L12349',
    name: 'Hoàng Văn E',
    email: 'em.hoang@example.com',
    phone: '0888 777 666',
    dateOfBirth: '1998-07-30',
    gender: 'male',
    address: 'Cần Thơ',
    educationLevel: 'bachelor',
    gpa: 8.5,
    graduationYear: 2020,
    languageCertificates: ['IELTS 6.5'],
    marketInterests: ['canada'],
    source: 'tiktok',
    status: 'won',
    createdAt: new Date('2024-04-15'),
    updatedAt: new Date('2024-05-10'),
  },
  {
    id: 'L12350',
    name: 'Vũ Thị F',
    email: 'fvuthy@example.com',
    phone: '0911 222 333',
    dateOfBirth: '2001-09-12',
    gender: 'female',
    address: 'Nha Trang',
    educationLevel: 'high_school',
    gpa: 8.0,
    graduationYear: 2019,
    languageCertificates: ['JLPT N3'],
    marketInterests: ['japan'],
    source: 'facebook_ads',
    status: 'contacted',
    createdAt: new Date('2024-05-20'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'L12351',
    name: 'Đặng Văn G',
    email: 'gdang@example.com',
    phone: '0922 333 444',
    dateOfBirth: '1999-05-18',
    gender: 'male',
    address: 'Huế',
    educationLevel: 'associate',
    gpa: 7.8,
    graduationYear: 2020,
    marketInterests: ['taiwan'],
    source: 'zalo_oa',
    status: 'negotiation',
    createdAt: new Date('2024-05-17'),
    updatedAt: new Date('2024-05-21'),
  },
  {
    id: 'L12352',
    name: 'Ngô Thị H',
    email: 'hngo@example.com',
    phone: '0933 555 666',
    dateOfBirth: '2000-12-25',
    gender: 'female',
    address: 'Bình Dương',
    educationLevel: 'bachelor',
    gpa: 8.9,
    graduationYear: 2022,
    languageCertificates: ['IELTS 7.5'],
    marketInterests: ['usa', 'uk'],
    source: 'google_search',
    status: 'qualified',
    createdAt: new Date('2024-05-16'),
    updatedAt: new Date('2024-05-20'),
  },
  {
    id: 'L12353',
    name: 'Bùi Văn I',
    email: 'ibui@example.com',
    phone: '0944 666 777',
    dateOfBirth: '2001-02-14',
    gender: 'male',
    address: 'Vũng Tàu',
    educationLevel: 'high_school',
    gpa: 6.5,
    graduationYear: 2019,
    marketInterests: ['korea'],
    source: 'facebook_ads',
    status: 'new',
    createdAt: new Date('2024-05-22'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'L12354',
    name: 'Trương Thị J',
    email: 'jtruong@example.com',
    phone: '0955 777 888',
    dateOfBirth: '1999-10-03',
    gender: 'female',
    address: 'Đồng Nai',
    educationLevel: 'bachelor',
    gpa: 8.3,
    graduationYear: 2021,
    languageCertificates: ['TOPIK 5', 'JLPT N2'],
    marketInterests: ['korea', 'japan'],
    source: 'referral',
    status: 'proposal',
    createdAt: new Date('2024-05-15'),
    updatedAt: new Date('2024-05-19'),
  },
  {
    id: 'L12355',
    name: 'Phan Văn K',
    email: 'kphan@example.com',
    phone: '0966 888 999',
    dateOfBirth: '2002-06-08',
    gender: 'male',
    address: 'Quảng Ninh',
    educationLevel: 'high_school',
    gpa: 7.2,
    graduationYear: 2020,
    marketInterests: ['australia'],
    source: 'website_seo',
    status: 'contacted',
    createdAt: new Date('2024-05-18'),
    updatedAt: new Date('2024-05-21'),
  },
  {
    id: 'L12356',
    name: 'Lý Thị L',
    email: 'lly@example.com',
    phone: '0977 999 000',
    dateOfBirth: '2000-04-20',
    gender: 'female',
    address: 'Thanh Hóa',
    educationLevel: 'bachelor',
    gpa: 8.7,
    graduationYear: 2022,
    languageCertificates: ['IELTS 8.0'],
    marketInterests: ['canada', 'usa'],
    source: 'offline_event',
    status: 'won',
    createdAt: new Date('2024-04-20'),
    updatedAt: new Date('2024-05-12'),
  },
  {
    id: 'L12357',
    name: 'Đinh Văn M',
    email: 'mdinh@example.com',
    phone: '0988 000 111',
    dateOfBirth: '2001-08-28',
    gender: 'male',
    address: 'Nghệ An',
    educationLevel: 'associate',
    gpa: 7.6,
    graduationYear: 2020,
    marketInterests: ['germany'],
    source: 'tiktok',
    status: 'new',
    createdAt: new Date('2024-05-21'),
    updatedAt: new Date('2024-05-21'),
  },
  {
    id: 'L12358',
    name: 'Cao Thị N',
    email: 'ncao@example.com',
    phone: '0999 111 222',
    dateOfBirth: '1998-11-15',
    gender: 'female',
    address: 'Hà Tĩnh',
    educationLevel: 'postgraduate',
    gpa: 9.0,
    graduationYear: 2023,
    languageCertificates: ['IELTS 8.5', 'TOEFL 110'],
    marketInterests: ['usa', 'uk'],
    source: 'google_search',
    status: 'qualified',
    createdAt: new Date('2024-05-14'),
    updatedAt: new Date('2024-05-20'),
  },
  {
    id: 'L12359',
    name: 'Mai Văn O',
    email: 'omai@example.com',
    phone: '0900 222 333',
    dateOfBirth: '2002-03-07',
    gender: 'male',
    address: 'Bắc Ninh',
    educationLevel: 'high_school',
    gpa: 6.8,
    graduationYear: 2020,
    marketInterests: ['taiwan'],
    source: 'zalo_oa',
    status: 'contacted',
    createdAt: new Date('2024-05-19'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'L12360',
    name: 'Dương Thị P',
    email: 'pduong@example.com',
    phone: '0911 333 444',
    dateOfBirth: '1999-12-31',
    gender: 'female',
    address: 'Nam Định',
    educationLevel: 'bachelor',
    gpa: 8.1,
    graduationYear: 2021,
    languageCertificates: ['JLPT N2'],
    marketInterests: ['japan'],
    source: 'facebook_ads',
    status: 'negotiation',
    createdAt: new Date('2024-05-13'),
    updatedAt: new Date('2024-05-18'),
  },
  {
    id: 'L12361',
    name: 'Tô Văn Q',
    email: 'qto@example.com',
    phone: '0922 444 555',
    dateOfBirth: '2001-07-09',
    gender: 'male',
    address: 'Thái Bình',
    educationLevel: 'high_school',
    gpa: 7.4,
    graduationYear: 2019,
    marketInterests: ['korea'],
    source: 'referral',
    status: 'lost',
    createdAt: new Date('2024-04-10'),
    updatedAt: new Date('2024-05-01'),
  },
  {
    id: 'L12362',
    name: 'Hồ Thị R',
    email: 'rho@example.com',
    phone: '0933 555 666',
    dateOfBirth: '2000-02-18',
    gender: 'female',
    address: 'Ninh Bình',
    educationLevel: 'bachelor',
    gpa: 8.6,
    graduationYear: 2022,
    languageCertificates: ['IELTS 7.0'],
    marketInterests: ['australia', 'canada'],
    source: 'website_seo',
    status: 'proposal',
    createdAt: new Date('2024-05-17'),
    updatedAt: new Date('2024-05-21'),
  },
  {
    id: 'L12363',
    name: 'Quách Văn S',
    email: 'squach@example.com',
    phone: '0944 666 777',
    dateOfBirth: '2001-09-23',
    gender: 'male',
    address: 'Hưng Yên',
    educationLevel: 'associate',
    gpa: 7.9,
    graduationYear: 2020,
    marketInterests: ['germany'],
    source: 'offline_event',
    status: 'contacted',
    createdAt: new Date('2024-05-20'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'L12364',
    name: 'Võ Thị T',
    email: 'tvo@example.com',
    phone: '0955 777 888',
    dateOfBirth: '1999-05-11',
    gender: 'female',
    address: 'Long An',
    educationLevel: 'bachelor',
    gpa: 8.4,
    graduationYear: 2021,
    languageCertificates: ['TOPIK 6'],
    marketInterests: ['korea'],
    source: 'tiktok',
    status: 'won',
    createdAt: new Date('2024-04-25'),
    updatedAt: new Date('2024-05-15'),
  },
];

// Mock activities
const mockActivities: LeadActivity[] = [
  {
    id: 'A001',
    leadId: 'L12345',
    type: 'call_outgoing',
    title: 'Cuộc gọi ra',
    description: 'Học viên quan tâm đến kỳ nhập học tháng 10. Đã tư vấn sơ bộ về chi phí và thủ tục. Cần gửi thêm tài liệu về trường Osaka.',
    timestamp: new Date('2024-05-22T10:30:00'),
    user: 'Trần Thị B',
    callStatus: 'answered',
    duration: '05:12',
  },
  {
    id: 'A002',
    leadId: 'L12345',
    type: 'zalo',
    title: 'Chat Zalo',
    description: 'Đã gửi file Brochure PDF thông tin trường Nhật ngữ.',
    timestamp: new Date('2024-05-21T14:00:00'),
    user: 'Trần Thị B',
    attachment: {
      name: 'Brochure_Osaka_2024.pdf',
      url: '#',
      type: 'pdf',
    },
  },
  {
    id: 'A003',
    leadId: 'L12345',
    type: 'system',
    title: 'Hệ thống',
    description: 'Lead được tạo mới từ Form đăng ký "Hội thảo Du học Nhật Bản T5/2024".',
    timestamp: new Date('2024-05-20T09:00:00'),
    user: 'System',
  },
  {
    id: 'A004',
    leadId: 'L12346',
    type: 'call_outgoing',
    title: 'Cuộc gọi ra',
    description: 'Tư vấn về chương trình du học Hàn Quốc. Khách hàng quan tâm đến ngành Kỹ thuật.',
    timestamp: new Date('2024-05-21T15:30:00'),
    user: 'Lê Văn Nam',
    callStatus: 'answered',
    duration: '08:45',
  },
  {
    id: 'A005',
    leadId: 'L12346',
    type: 'email',
    title: 'Email',
    description: 'Gửi thông tin chi tiết về học bổng và chi phí sinh hoạt tại Seoul.',
    timestamp: new Date('2024-05-20T11:00:00'),
    user: 'Lê Văn Nam',
  },
];

// Mock alerts
const mockAlerts: LeadAlert[] = [
  {
    id: 'AL001',
    leadId: 'L12363',
    leadName: 'Nguyễn Tuấn Anh',
    type: 'no_response',
    message: 'Chưa phản hồi > 24h',
    severity: 'high',
    overdueBy: 'Trễ 6 giờ 15 phút',
    actionLabel: 'Xử lý ngay',
    timestamp: new Date('2024-05-21T08:00:00'),
  },
  {
    id: 'AL002',
    leadId: 'L12364',
    leadName: 'Phạm Minh Trang',
    type: 'overdue_task',
    message: 'Sắp hết hạn xử lý (2h còn lại)',
    severity: 'medium',
    actionLabel: 'Gửi nhắc nhở',
    timestamp: new Date('2024-05-22T09:00:00'),
  },
];

// Mock tasks
const mockTasks: LeadTask[] = [
  {
    id: 'T001',
    leadId: 'L12347',
    leadName: 'Trần Thị Mai',
    title: 'Gọi lại tư vấn chương trình Đức',
    description: 'Khách hàng yêu cầu gọi lại vào lúc 14:30',
    scheduledFor: new Date('2024-05-22T14:30:00'),
    completed: false,
    assignedTo: 'Nguyễn Thị Hoa',
  },
  {
    id: 'T002',
    leadId: 'L12348',
    leadName: 'Lê Đức Lương',
    title: 'Hẹn gặp trực tiếp ký hồ sơ',
    description: 'Gặp mặt tại văn phòng để hoàn tất thủ tục',
    scheduledFor: new Date('2024-05-22T16:00:00'),
    completed: false,
    assignedTo: 'Lê Văn Nam',
  },
];

export const useLeadStore = create<LeadStore>((set, get) => ({
  leads: mockLeads,
  activities: mockActivities,
  alerts: mockAlerts,
  tasks: mockTasks,
  stats: {
    total: mockLeads.length,
    new: mockLeads.filter((l) => l.status === 'new').length,
    contacted: mockLeads.filter((l) => l.status === 'contacted').length,
    qualified: mockLeads.filter((l) => l.status === 'qualified').length,
    won: mockLeads.filter((l) => l.status === 'won').length,
    newLast24h: 12,
    conversionRate: 18.4,
    newContracts: 3,
    totalContractValue: 420000000,
  },
  filters: {},
  isLoading: false,
  error: null,

  // Lead actions
  fetchLeads: async () => {
    set({ isLoading: true });
    setTimeout(() => {
      set({ isLoading: false });
    }, 500);
  },

  addLead: (leadData) => {
    const newLead: Lead = {
      ...leadData,
      id: `L${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      marketInterests: leadData.marketInterests || [],
    };
    set((state) => ({
      leads: [newLead, ...state.leads],
      stats: {
        ...state.stats,
        total: state.stats.total + 1,
        new: state.stats.new + 1,
      },
    }));

    // Add system activity
    const systemActivity: LeadActivity = {
      id: `A${Date.now()}`,
      leadId: newLead.id,
      type: 'system',
      title: 'Hệ thống',
      description: 'Lead được tạo mới.',
      timestamp: new Date(),
      user: 'System',
    };
    set((state) => ({
      activities: [systemActivity, ...state.activities],
    }));
  },

  updateLead: (id, updates) => {
    set((state) => ({
      leads: state.leads.map((lead) =>
        lead.id === id ? { ...lead, ...updates, updatedAt: new Date() } : lead
      ),
    }));
  },

  deleteLead: (id) => {
    set((state) => ({
      leads: state.leads.filter((lead) => lead.id !== id),
      stats: { ...state.stats, total: state.stats.total - 1 },
    }));
  },

  getLeadById: (id) => {
    return get().leads.find((lead) => lead.id === id);
  },

  // Filter actions
  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
  },

  clearFilters: () => {
    set({ filters: {} });
  },

  // Activity actions
  addActivity: (activityData) => {
    const newActivity: LeadActivity = {
      ...activityData,
      id: `A${Date.now()}`,
      timestamp: new Date(),
    };
    set((state) => ({
      activities: [newActivity, ...state.activities],
    }));
  },

  getActivitiesByLeadId: (leadId) => {
    return get()
      .activities.filter((activity) => activity.leadId === leadId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  },

  // Alert actions
  dismissAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.filter((alert) => alert.id !== id),
    }));
  },

  // Task actions
  completeTask: (id) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task
      ),
    }));
  },
}));
