import { ITaskRepository } from './ITaskRepository';
import Task from '../models/Task';
import { ITask, TaskFilter, CreateTaskDTO, UpdateTaskDTO } from '../types';

export class MongoTaskRepository implements ITaskRepository {
  async create(taskData: CreateTaskDTO): Promise<ITask> {
    try {
      const task = new Task(taskData);
      await task.save();
      return task.toJSON() as ITask;
    } catch (error) {
      throw new Error(`Failed to create task: ${(error as Error).message}`);
    }
  }

  async findAll(filter: TaskFilter = {}): Promise<ITask[]> {
    try {
      const query: any = {};
      
      // Apply filters
      if (filter.completed !== undefined) {
        query.completed = filter.completed === 'true' || filter.completed === true;
      }
      
      if (filter.priority) {
        query.priority = filter.priority;
      }

      if (filter.tags && filter.tags.length > 0) {
        query.tags = { $in: filter.tags };
      }

      const tasks = await Task.find(query).sort({ order: 1, createdAt: -1 });
      return tasks.map(task => task.toJSON() as ITask);
    } catch (error) {
      throw new Error(`Failed to fetch tasks: ${(error as Error).message}`);
    }
  }

  async findById(id: string): Promise<ITask | null> {
    try {
      const task = await Task.findById(id);
      if (!task) {
        return null;
      }
      return task.toJSON() as ITask;
    } catch (error) {
      throw new Error(`Failed to fetch task: ${(error as Error).message}`);
    }
  }

  async update(id: string, updateData: UpdateTaskDTO): Promise<ITask | null> {
    try {
      const task = await Task.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
      );
      
      if (!task) {
        return null;
      }
      
      return task.toJSON() as ITask;
    } catch (error) {
      throw new Error(`Failed to update task: ${(error as Error).message}`);
    }
  }

  async delete(id: string): Promise<ITask | null> {
    try {
      const task = await Task.findByIdAndDelete(id);
      if (!task) {
        return null;
      }
      return task.toJSON() as ITask;
    } catch (error) {
      throw new Error(`Failed to delete task: ${(error as Error).message}`);
    }
  }

  async bulkUpdate(updates: Array<{ id: string; data: UpdateTaskDTO }>): Promise<any> {
    try {
      const bulkOps = updates.map(update => ({
        updateOne: {
          filter: { _id: update.id },
          update: { $set: update.data },
        },
      }));

      const result = await Task.bulkWrite(bulkOps);
      return result;
    } catch (error) {
      throw new Error(`Failed to bulk update tasks: ${(error as Error).message}`);
    }
  }

  async count(filter: TaskFilter = {}): Promise<number> {
    try {
      const query: any = {};
      
      if (filter.completed !== undefined) {
        query.completed = filter.completed;
      }

      const count = await Task.countDocuments(query);
      return count;
    } catch (error) {
      throw new Error(`Failed to count tasks: ${(error as Error).message}`);
    }
  }
}

