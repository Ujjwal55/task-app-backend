import { ITaskRepository } from '../repositories/ITaskRepository';
import { RepositoryFactory, DatabaseType } from '../repositories/RepositoryFactory';
import { 
  ITask, 
  CreateTaskDTO, 
  UpdateTaskDTO, 
  TaskOrderItem, 
  TaskStats,
  TaskFilter 
} from '../types';

// Task Service
export class TaskService {
  private taskRepository: ITaskRepository;

  constructor(dbType: DatabaseType = 'mongodb') {
    this.taskRepository = RepositoryFactory.createTaskRepository(dbType);
  }

  // Create a new task
  async createTask(taskData: CreateTaskDTO): Promise<ITask> {
    // Business logic validation
    if (!taskData.title || taskData.title.trim() === '') {
      throw new Error('Task title cannot be empty');
    }

    // Get current task count to set order
    const taskCount = await this.taskRepository.count();
    const taskWithOrder = {
      ...taskData,
      order: taskCount,
    };

    return await this.taskRepository.create(taskWithOrder);
  }

  // Get all tasks with optional filtering
  async getAllTasks(filter?: TaskFilter): Promise<ITask[]> {
    return await this.taskRepository.findAll(filter);
  }

  // Get a task by ID
  async getTaskById(id: string): Promise<ITask> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new Error('Task not found');
    }
    return task;
  }

  // Update a task
  async updateTask(id: string, updateData: UpdateTaskDTO): Promise<ITask> {
    // Prevent empty title updates
    if (updateData.title !== undefined && updateData.title.trim() === '') {
      throw new Error('Task title cannot be empty');
    }

    const task = await this.taskRepository.update(id, updateData);
    if (!task) {
      throw new Error('Task not found');
    }
    return task;
  }

  // Delete a task
  async deleteTask(id: string): Promise<ITask> {
    const task = await this.taskRepository.delete(id);
    if (!task) {
      throw new Error('Task not found');
    }
    return task;
  }

  // Toggle task completion status
  async toggleTaskCompletion(id: string): Promise<ITask> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new Error('Task not found');
    }

    return await this.taskRepository.update(id, {
      completed: !task.completed,
    }) as ITask;
  }

  // Reorder tasks (for drag and drop)
  async reorderTasks(taskOrders: TaskOrderItem[]): Promise<any> {
    // taskOrders is an array of { id, order }
    const updates = taskOrders.map(item => ({
      id: item.id,
      data: { order: item.order },
    }));

    return await this.taskRepository.bulkUpdate(updates);
  }

  // Get task statistics
  async getTaskStats(): Promise<TaskStats> {
    const allTasks = await this.taskRepository.findAll();
    const completed = allTasks.filter(task => task.completed).length;
    const pending = allTasks.length - completed;

    return {
      total: allTasks.length,
      completed,
      pending,
      completionRate: allTasks.length > 0 
        ? Math.round((completed / allTasks.length) * 100) 
        : 0,
    };
  }
}

