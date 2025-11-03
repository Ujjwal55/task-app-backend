import { ITask, TaskFilter, CreateTaskDTO, UpdateTaskDTO } from '../types';

// Task Repository Interface
export interface ITaskRepository {
  // Create a new task
  create(taskData: CreateTaskDTO): Promise<ITask>;

  // Find all tasks with optional filtering
  findAll(filter?: TaskFilter): Promise<ITask[]>;

  // Find a task by ID
  findById(id: string): Promise<ITask | null>;

  // Update a task
  update(id: string, updateData: UpdateTaskDTO): Promise<ITask | null>;

  // Delete a task
  delete(id: string): Promise<ITask | null>;

  // Bulk update tasks (for reordering)
  bulkUpdate(updates: Array<{ id: string; data: UpdateTaskDTO }>): Promise<any>;

  // Count tasks with optional filter
  count(filter?: TaskFilter): Promise<number>;
}

