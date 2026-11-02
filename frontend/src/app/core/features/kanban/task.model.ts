export enum TaskPriority {
  Low = 0,
  Medium = 1,
  High = 2,
  Critical = 3
}

export enum TaskStatus {
  Todo = 'Todo',
  InProgress = 'InProgress',
  InReview = 'InReview',
  Done = 'Done'
}

export interface TaskDto {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  boardId: string;
  createdAt: string;
}

export interface CreateTaskCommand {
  title: string;
  description: string;
  priority: TaskPriority;
  boardId: string;
}

export interface UpdateTaskCommand {
  id: string,
  newStatus: TaskStatus
}