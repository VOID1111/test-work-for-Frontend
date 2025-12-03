export interface Task {
  id: number
  title: string
  completed: boolean
  createdAt: Date
  updatedAt: Date
  completedAt: Date | null
}

export interface TaskStatistics {
  label: string;
  key: string;
  value: number;
}

export interface DeletionTimer {
  timerId: number
  timeLeft: number
}

export type TaskHistoryAction = 'created' | 'completed' | 'reopened' | 'deleted'

export interface TaskHistoryRecord {
  id: number
  action: TaskHistoryAction
  taskTitle: string
  createdAt: Date | string
}
