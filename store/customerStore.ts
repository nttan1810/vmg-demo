import { create } from 'zustand';
import {
  Customer,
  WorkflowStage,
  CustomerStatus,
} from '@/types/customer';
import {
  CustomerTask,
  TaskActivity,
  TaskStatus,
} from '@/types/task';
import {
  CustomerDocument,
  DocumentCategory,
  PermissionLevel,
} from '@/types/document';
import {
  PaymentContract,
  PaymentInstallment,
  PaymentStats,
} from '@/types/payment';

interface CustomerStore {
  // Data
  customers: Customer[];
  tasks: CustomerTask[];
  activities: TaskActivity[];
  documents: CustomerDocument[];
  contracts: PaymentContract[];
  paymentStats: PaymentStats;

  // Filters
  selectedStage: WorkflowStage | 'all';
  searchQuery: string;

  // Customer actions
  fetchCustomers: () => Promise<void>;
  getCustomerById: (id: string) => Customer | undefined;
  updateCustomerStage: (id: string, stage: WorkflowStage) => void;
  setSelectedStage: (stage: WorkflowStage | 'all') => void;
  setSearchQuery: (query: string) => void;

  // Task actions
  addTask: (task: Omit<CustomerTask, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<CustomerTask>) => void;
  completeTask: (id: string) => void;
  getTasksByCustomerId: (customerId: string) => CustomerTask[];

  // Activity actions
  addActivity: (activity: Omit<TaskActivity, 'id' | 'timestamp'>) => void;
  getActivitiesByCustomerId: (customerId: string) => TaskActivity[];

  // Document actions
  uploadDocument: (doc: Omit<CustomerDocument, 'id' | 'uploadedAt'>) => void;
  deleteDocument: (id: string) => void;
  getDocumentsByCustomerId: (customerId: string) => CustomerDocument[];

  // Payment actions
  getContractByCustomerId: (customerId: string) => PaymentContract | undefined;
  recordPayment: (installmentId: string) => void;
  sendPaymentReminder: (customerId: string) => void;
}

// Mock Customers Data - 20+ customers across all stages
const mockCustomers: Customer[] = [
  // Stage 1: Intake (4 customers)
  {
    id: 'C001',
    leadId: 'L12345',
    name: 'Trần Thị Thu Hà',
    email: 'thuha@example.com',
    phone: '0912 345 001',
    avatar: 'https://ui-avatars.com/api/?name=Tran+Thu+Ha&background=137fec&color=fff&rounded=true',
    program: 'Du học Hàn Quốc',
    intake: 'Kỳ T10/2024',
    destination: 'korea',
    contractId: 'HĐ-KR-001',
    contractDate: new Date('2024-05-22'),
    totalValue: 180000000,
    currentStage: 'intake',
    completionPercentage: 10,
    status: 'processing',
    statusBadge: 'Mới',
    registrationDate: new Date('2024-05-22'),
    registrationSource: 'facebook_ads',
    createdAt: new Date('2024-05-22'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'C002',
    name: 'Nguyễn Văn Long',
    email: 'vanlong@example.com',
    phone: '0987 654 002',
    program: 'Du học Nhật Bản',
    intake: 'Kỳ T4/2024',
    destination: 'japan',
    contractId: 'HĐ-JP-002',
    contractDate: new Date('2024-05-20'),
    totalValue: 200000000,
    currentStage: 'intake',
    completionPercentage: 15,
    status: 'processing',
    registrationDate: new Date('2024-05-20'),
    registrationSource: 'website_seo',
    createdAt: new Date('2024-05-20'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'C003',
    name: 'Phạm Minh Tâm',
    email: 'minhtam@example.com',
    phone: '0933 444 003',
    program: 'Du học Đức',
    intake: 'Kỳ Đông 2024',
    destination: 'germany',
    contractId: 'HĐ-DE-003',
    contractDate: new Date('2024-05-18'),
    totalValue: 350000000,
    currentStage: 'intake',
    completionPercentage: 5,
    status: 'processing',
    registrationDate: new Date('2024-05-18'),
    registrationSource: 'referral',
    createdAt: new Date('2024-05-18'),
    updatedAt: new Date('2024-05-21'),
  },
  {
    id: 'C004',
    name: 'Lê Thị Mai',
    email: 'thimai@example.com',
    phone: '0901 234 004',
    program: 'Du học Úc',
    intake: 'Kỳ 2/2024',
    destination: 'australia',
    contractId: 'HĐ-AU-004',
    contractDate: new Date('2024-05-21'),
    totalValue: 280000000,
    currentStage: 'intake',
    completionPercentage: 8,
    status: 'processing',
    registrationDate: new Date('2024-05-21'),
    registrationSource: 'offline_event',
    createdAt: new Date('2024-05-21'),
    updatedAt: new Date('2024-05-22'),
  },

  // Stage 2: Assessment (2 customers)
  {
    id: 'C005',
    name: 'Lê Văn Cường',
    email: 'vancuong@example.com',
    phone: '0909 090 005',
    program: 'Du học Nhật Bản',
    intake: 'Kỳ T10/2024',
    destination: 'japan',
    contractId: 'HĐ-JP-005',
    contractDate: new Date('2024-05-10'),
    totalValue: 200000000,
    currentStage: 'assessment',
    completionPercentage: 30,
    status: 'processing',
    statusBadge: 'Thiếu bằng',
    warnings: ['Thiếu bằng tốt nghiệp gốc'],
    gpa: 7.5,
    testScores: { IELTS: 'Chưa có', JLPT: 'N5' },
    educationLevel: 'Đại học',
    registrationDate: new Date('2024-05-10'),
    registrationSource: 'google_search',
    createdAt: new Date('2024-05-10'),
    updatedAt: new Date('2024-05-22'),
  },
  {
    id: 'C006',
    name: 'Phạm Minh Tú',
    email: 'minhtu@example.com',
    phone: '0922 333 006',
    program: 'Du học Hàn Quốc',
    intake: 'Kỳ T9/2024',
    destination: 'korea',
    contractId: 'HĐ-KR-006',
    contractDate: new Date('2024-05-12'),
    totalValue: 180000000,
    currentStage: 'assessment',
    completionPercentage: 60,
    status: 'processing',
    gpa: 8.2,
    testScores: { TOPIK: '4', IELTS: '6.0' },
    educationLevel: 'Cao đẳng',
    registrationDate: new Date('2024-05-12'),
    registrationSource: 'facebook_ads',
    createdAt: new Date('2024-05-12'),
    updatedAt: new Date('2024-05-20'),
  },

  // Stage 3: Consultation (1 customer)
  {
    id: 'C007',
    name: 'Đặng Thu Thảo',
    email: 'thuthao@example.com',
    phone: '0944 555 007',
    program: 'Du học Canada',
    intake: 'Kỳ Fall 2024',
    destination: 'canada',
    contractId: 'HĐ-CA-007',
    contractDate: new Date('2024-05-05'),
    totalValue: 320000000,
    currentStage: 'consultation',
    completionPercentage: 45,
    status: 'processing',
    statusBadge: 'Chờ cọc',
    meetingDate: new Date('2024-05-25'),
    registrationDate: new Date('2024-05-05'),
    registrationSource: 'zalo_oa',
    createdAt: new Date('2024-05-05'),
    updatedAt: new Date('2024-05-23'),
  },

  // Stage 4: School Application (3 customers)
  {
    id: 'C008',
    name: 'Hoàng Văn Nam',
    email: 'vannam@example.com',
    phone: '0955 666 008',
    program: 'Du học Nhật Bản',
    intake: 'Kỳ T10/2024',
    destination: 'japan',
    contractId: 'HĐ-JP-008',
    contractDate: new Date('2024-04-20'),
    totalValue: 200000000,
    currentStage: 'school_app',
    completionPercentage: 55,
    status: 'processing',
    statusBadge: 'Chờ Invoice',
    schoolName: 'Trường Tokyo International',
    registrationDate: new Date('2024-04-20'),
    registrationSource: 'referral',
    createdAt: new Date('2024-04-20'),
    updatedAt: new Date('2024-05-20'),
  },
  {
    id: 'C009',
    name: 'Võ Thị Lan',
    email: 'thilanvo@example.com',
    phone: '0966 777 009',
    program: 'Du học Đức',
    intake: 'Kỳ Đông 2024',
    destination: 'germany',
    contractId: 'HĐ-DE-009',
    contractDate: new Date('2024-04-15'),
    totalValue: 350000000,
    currentStage: 'school_app',
    completionPercentage: 60,
    status: 'processing',
    schoolName: 'TU Munich',
    registrationDate: new Date('2024-04-15'),
    registrationSource: 'website_seo',
    createdAt: new Date('2024-04-15'),
    updatedAt: new Date('2024-05-18'),
  },
  {
    id: 'C010',
    name: 'Bùi Văn Đức',
    email: 'vanduc@example.com',
    phone: '0977 888 010',
    program: 'Du học Hàn Quốc',
    intake: 'Kỳ T9/2024',
    destination: 'korea',
    contractId: 'HĐ-KR-010',
    contractDate: new Date('2024-04-25'),
    totalValue: 180000000,
    currentStage: 'school_app',
    completionPercentage: 50,
    status: 'processing',
    schoolName: 'Seoul National University',
    registrationDate: new Date('2024-04-25'),
    registrationSource: 'tiktok',
    createdAt: new Date('2024-04-25'),
    updatedAt: new Date('2024-05-19'),
  },

  // Stage 5: Visa Documents (2 customers)
  {
    id: 'C011',
    name: 'Trương Gia Bình',
    email: 'giabinh@example.com',
    phone: '0988 999 011',
    program: 'Du học Nhật Bản',
    intake: 'Kỳ T10/2024',
    destination: 'japan',
    contractId: 'HĐ-JP-011',
    contractDate: new Date('2024-04-01'),
    totalValue: 200000000,
    currentStage: 'visa_docs',
    completionPercentage: 75,
    status: 'processing',
    statusBadge: 'Có COE',
    registrationDate: new Date('2024-04-01'),
    registrationSource: 'facebook_ads',
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date('2024-05-15'),
  },
  {
    id: 'C012',
    name: 'Cao Thị Hương',
    email: 'thihuong@example.com',
    phone: '0999 000 012',
    program: 'Du học Úc',
    intake: 'Kỳ 2/2024',
    destination: 'australia',
    contractId: 'HĐ-AU-012',
    contractDate: new Date('2024-03-28'),
    totalValue: 280000000,
    currentStage: 'visa_docs',
    completionPercentage: 70,
    status: 'processing',
    statusBadge: 'Luyện phỏng vấn ĐSQ',
    registrationDate: new Date('2024-03-28'),
    registrationSource: 'offline_event',
    createdAt: new Date('2024-03-28'),
    updatedAt: new Date('2024-05-16'),
  },

  // Stage 6: Post-Visa (1 customer)
  {
    id: 'C013',
    name: 'Đinh Văn Hùng',
    email: 'vanhung@example.com',
    phone: '0911 222 013',
    program: 'Du học Nhật Bản',
    intake: 'Kỳ T4/2024',
    destination: 'japan',
    contractId: 'HĐ-JP-013',
    contractDate: new Date('2024-03-10'),
    totalValue: 200000000,
    currentStage: 'post_visa',
    completionPercentage: 90,
    status: 'processing',
    statusBadge: 'Có Visa',
    flightNumber: 'VJ932',
    departureDate: new Date('2024-06-01'),
    registrationDate: new Date('2024-03-10'),
    registrationSource: 'referral',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-05-10'),
  },

  // Stage 7: Enrollment Success (7 customers showing success)
  {
    id: 'C014',
    name: 'Trần Ngọc Ánh',
    email: 'ngocanh@example.com',
    phone: '0922 333 014',
    program: 'Du học Nhật Bản',
    intake: 'Kỳ T4/2024',
    destination: 'japan',
    contractId: 'HĐ-JP-014',
    contractDate: new Date('2024-02-15'),
    totalValue: 200000000,
    currentStage: 'enrollment_success',
    completionPercentage: 100,
    status: 'completed',
    statusBadge: 'Thành công',
    enrollmentLocation: 'Kyoto University',
    registrationDate: new Date('2024-02-15'),
    registrationSource: 'facebook_ads',
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-05-15'),
  },
  {
    id: 'C015',
    name: 'Lý Minh Khoa',
    email: 'minhkhoa@example.com',
    phone: '0933 444 015',
    program: 'Du học Hàn Quốc',
    intake: 'Kỳ T3/2024',
    destination: 'korea',
    contractId: 'HĐ-KR-015',
    contractDate: new Date('2024-02-01'),
    totalValue: 180000000,
    currentStage: 'enrollment_success',
    completionPercentage: 100,
    status: 'completed',
    statusBadge: 'Thành công',
    enrollmentLocation: 'Yonsei University',
    registrationDate: new Date('2024-02-01'),
    registrationSource: 'website_seo',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-05-01'),
  },
  {
    id: 'C016',
    name: 'Đỗ Thị Ngân',
    email: 'thingan@example.com',
    phone: '0944 555 016',
    program: 'Du học Đức',
    intake: 'Kỳ Hè 2024',
    destination: 'germany',
    contractId: 'HĐ-DE-016',
    contractDate: new Date('2024-01-20'),
    totalValue: 350000000,
    currentStage: 'enrollment_success',
    completionPercentage: 100,
    status: 'completed',
    statusBadge: 'Thành công',
    enrollmentLocation: 'RWTH Aachen',
    registrationDate: new Date('2024-01-20'),
    registrationSource: 'referral',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-04-25'),
  },
];

// Continue with mock tasks, documents, contracts...
const mockTasks: CustomerTask[] = [
  {
    id: 'T001',
    customerId: 'C001',
    title: 'Thu thập bằng tốt nghiệp gốc',
    description: 'Cần bản gốc bằng THPT hoặc Đại học',
    dueDate: new Date('2024-05-28'),
    status: 'pending',
    priority: 'high',
    assignees: ['Trần Tư Vấn', 'Nguyễn Admin'],
    createdAt: new Date('2024-05-22'),
  },
  {
    id: 'T002',
    customerId: 'C005',
    title: 'Thu thập bằng tốt nghiệp gốc',
    dueDate: new Date('2024-05-20'),
    status: 'overdue',
    priority: 'high',
    assignees: ['Nguyễn Văn A'],
    createdAt: new Date('2024-05-15'),
  },
  {
    id: 'T003',
    customerId: 'C001',
    title: 'Khám sức khỏe tại bệnh viện chỉ định',
    dueDate: new Date('2024-05-25'),
    status: 'pending',
    priority: 'medium',
    assignees: ['Trần Tư Vấn'],
    createdAt: new Date('2024-05-22'),
  },
  {
    id: 'T004',
    customerId: 'C001',
    title: 'Dịch thuật công chứng Hộ chiếu & CMND',
    dueDate: new Date('2024-05-28'),
    status: 'pending',
    priority: 'medium',
    assignees: ['Đỗ Thị'],
    createdAt: new Date('2024-05-22'),
  },
  {
    id: 'T005',
    customerId: 'C001',
    title: 'Đăng ký khóa học tiếng Nhật sơ cấp',
    dueDate: new Date('2024-05-10'),
    status: 'completed',
    priority: 'low',
    assignees: ['Trần Tư Vấn'],
    createdAt: new Date('2024-05-05'),
    completedAt: new Date('2024-05-10'),
    completedBy: 'Trần Tư Vấn',
  },
];

const mockActivities: TaskActivity[] = [
  {
    id: 'A001',
    taskId: 'T001',
    customerId: 'C001',
    type: 'note_added',
    title: 'Ghi chú mới',
    content: 'Học viên đã nộp toàn bộ giấy tờ gốc, đang chờ dịch thuật. Đã hẹn khám sức khỏe vào thứ Sáu tuần này.',
    user: 'Trần Tư Vấn',
    timestamp: new Date(),
  },
  {
    id: 'A002',
    taskId: 'T005',
    customerId: 'C001',
    type: 'completed',
    title: 'Hoàn thành tác vụ',
    content: "Đã hoàn thành 'Đăng ký khóa học tiếng Nhật sơ cấp'",
    user: 'Trần Tư Vấn',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 'A003',
    taskId: '',
    customerId: 'C001',
    type: 'stage_changed',
    title: 'Chuyển giai đoạn',
    content: "Hồ sơ được chuyển từ 'Ký hợp đồng' sang 'Xử lý hồ sơ'",
    user: 'System',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
];

const mockDocuments: CustomerDocument[] = [
  {
    id: 'D001',
    customerId: 'C001',
    name: 'Passport_Scan_TranThuHa.pdf',
    category: 'personal',
    fileType: 'pdf',
    fileSize: 2400000,
    url: '#',
    permission: 'secured',
    uploadedBy: 'Admin',
    uploadedAt: new Date('2024-05-20T14:30:00'),
  },
  {
    id: 'D002',
    customerId: 'C001',
    name: 'Anh_The_4x6.jpg',
    category: 'personal',
    fileType: 'jpg',
    fileSize: 1100000,
    url: '#',
    permission: 'public',
    uploadedBy: 'Customer',
    uploadedAt: new Date('2024-05-19T09:15:00'),
  },
  {
    id: 'D003',
    customerId: 'C001',
    name: 'Bang_Diem_THPT.xlsx',
    category: 'education',
    fileType: 'xlsx',
    fileSize: 45000,
    url: '#',
    permission: 'internal',
    uploadedBy: 'Admin',
    uploadedAt: new Date('2024-05-18T16:45:00'),
  },
];

const mockContracts: PaymentContract[] = [
  {
    id: 'PC001',
    customerId: 'C001',
    customerName: 'Nguyễn Văn A',
    customerPhone: '0912 345 678',
    contractNumber: 'HĐ-JP-001',
    program: 'Du học Nhật Bản',
    totalValue: 200000000,
    paidAmount: 50000000,
    remainingAmount: 150000000,
    status: 'awaiting_payment',
    installments: [
      {
        id: 'I001',
        contractId: 'PC001',
        installmentNumber: 1,
        title: 'Đợt 1: Đặt cọc',
        amount: 20000000,
        dueDate: new Date('2024-09-01'),
        status: 'paid',
        paidDate: new Date('2024-09-01'),
        paymentMethod: 'vietqr',
      },
      {
        id: 'I002',
        contractId: 'PC001',
        installmentNumber: 2,
        title: 'Đợt 2: Học phí nguồn',
        amount: 30000000,
        dueDate: new Date('2024-09-15'),
        status: 'paid',
        paidDate: new Date('2024-09-15'),
      },
      {
        id: 'I003',
        contractId: 'PC001',
        installmentNumber: 3,
        title: 'Đợt 3: Phí đào tạo',
        amount: 30000000,
        dueDate: new Date('2024-10-15'),
        status: 'pending',
      },
      {
        id: 'I004',
        contractId: 'PC001',
        installmentNumber: 4,
        title: 'Đợt 4: Visa & Vé máy bay',
        amount: 120000000,
        dueDate: new Date('2024-12-15'),
        status: 'pending',
      },
    ],
    createdAt: new Date('2024-09-01'),
    nextDueDate: new Date('2024-10-15'),
  },
];

const mockPaymentStats: PaymentStats = {
  totalToCollect: 2500000000,
  totalToCollectTrend: 5,
  overdueDebt: 150000000,
  overdueDebtTrend: 12,
  collectedThisMonth: 500000000,
  collectedTarget: 85,
  dueWithin7Days: {
    contractCount: 12,
    totalValue: 350000000,
  },
};

export const useCustomerStore = create<CustomerStore>((set, get) => ({
  customers: mockCustomers,
  tasks: mockTasks,
  activities: mockActivities,
  documents: mockDocuments,
  contracts: mockContracts,
  paymentStats: mockPaymentStats,
  selectedStage: 'all',
  searchQuery: '',

  // Customer actions
  fetchCustomers: async () => {
    // Simulate API call
    return Promise.resolve();
  },

  getCustomerById: (id) => {
    return get().customers.find((c) => c.id === id);
  },

  updateCustomerStage: (id, stage) => {
    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === id ? { ...c, currentStage: stage, updatedAt: new Date() } : c
      ),
    }));
  },

  setSelectedStage: (stage) => {
    set({ selectedStage: stage });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  // Task actions
  addTask: (taskData) => {
    const newTask: CustomerTask = {
      ...taskData,
      id: `T${Date.now()}`,
      createdAt: new Date(),
    };
    set((state) => ({
      tasks: [newTask, ...state.tasks],
    }));
  },

  updateTask: (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }));
  },

  completeTask: (id) => {
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id
          ? {
              ...t,
              status: 'completed' as TaskStatus,
              completedAt: new Date(),
              completedBy: 'Current User',
            }
          : t
      ),
    }));
  },

  getTasksByCustomerId: (customerId) => {
    return get().tasks.filter((t) => t.customerId === customerId);
  },

  // Activity actions
  addActivity: (activityData) => {
    const newActivity: TaskActivity = {
      ...activityData,
      id: `A${Date.now()}`,
      timestamp: new Date(),
    };
    set((state) => ({
      activities: [newActivity, ...state.activities],
    }));
  },

  getActivitiesByCustomerId: (customerId) => {
    return get()
      .activities.filter((a) => a.customerId === customerId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  },

  // Document actions
  uploadDocument: (docData) => {
    const newDoc: CustomerDocument = {
      ...docData,
      id: `D${Date.now()}`,
      uploadedAt: new Date(),
    };
    set((state) => ({
      documents: [newDoc, ...state.documents],
    }));
  },

  deleteDocument: (id) => {
    set((state) => ({
      documents: state.documents.filter((d) => d.id !== id),
    }));
  },

  getDocumentsByCustomerId: (customerId) => {
    return get().documents.filter((d) => d.customerId === customerId);
  },

  // Payment actions
  getContractByCustomerId: (customerId) => {
    return get().contracts.find((c) => c.customerId === customerId);
  },

  recordPayment: (installmentId) => {
    set((state) => ({
      contracts: state.contracts.map((contract) => ({
        ...contract,
        installments: contract.installments.map((inst) =>
          inst.id === installmentId
            ? {
                ...inst,
                status: 'paid' as InstallmentStatus,
                paidDate: new Date(),
              }
            : inst
        ),
      })),
    }));
  },

  sendPaymentReminder: (customerId) => {
    console.log(`Payment reminder sent to customer ${customerId}`);
  },
}));
