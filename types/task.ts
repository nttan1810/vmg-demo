export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'overdue';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface CustomerTask {
  id: string;
  customerId: string;
  title: string;
  description?: string;
  dueDate: Date;
  status: TaskStatus;
  priority: TaskPriority;
  assignees: string[]; // Array of user IDs or names
  attachments?: string[];
  createdAt: Date;
  completedAt?: Date;
  completedBy?: string;
}

export interface TaskActivity {
  id: string;
  taskId: string;
  customerId: string;
  type: 'created' | 'updated' | 'completed' | 'note_added' | 'stage_changed';
  title: string;
  content?: string;
  user: string;
  userAvatar?: string;
  timestamp: Date;
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Chờ xử lý',
  in_progress: 'Đang thực hiện',
  completed: 'Hoàn thành',
  overdue: 'Quá hạn',
};

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Thấp',
  medium: 'Trung bình',
  high: 'Cao',
};
