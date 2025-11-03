import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { TaskService } from '../services/TaskService';
import { DatabaseType } from '../repositories/RepositoryFactory';
import { TaskFilter, TaskOrderItem } from '../types';


// Task Controller
export class TaskController {
  private taskService: TaskService;

  constructor() {
    const dbType = (process.env.DB_TYPE as DatabaseType) || 'mongodb';
    this.taskService = new TaskService(dbType);
  }

  // Create a new task
  createTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          errors: errors.array(),
        });
        return;
      }

      const task = await this.taskService.createTask(req.body);
      
      res.status(201).json({
        success: true,
        data: task,
        message: 'Task created successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  // Get all tasks with optional filters
  getAllTasks = async (req: Request, res: Response): Promise<void> => {
    try {
      const filter: TaskFilter = {
        completed: req.query.completed as string | undefined,
        priority: req.query.priority as any,
        tags: req.query.tags ? (req.query.tags as string).split(',') : undefined,
      };

      const tasks = await this.taskService.getAllTasks(filter);
      
      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  // Get a single task by ID
  getTaskById = async (req: Request, res: Response): Promise<void> => {
    try {
      const task = await this.taskService.getTaskById(req.params.id);
      
      res.status(200).json({
        success: true,
        data: task,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  // Update a task
  updateTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          errors: errors.array(),
        });
        return;
      }

      const task = await this.taskService.updateTask(req.params.id, req.body);
      
      res.status(200).json({
        success: true,
        data: task,
        message: 'Task updated successfully',
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  // Delete a task
  deleteTask = async (req: Request, res: Response): Promise<void> => {
    try {
      await this.taskService.deleteTask(req.params.id);
      
      res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  // Toggle task completion
  toggleCompletion = async (req: Request, res: Response): Promise<void> => {
    try {
      const task = await this.taskService.toggleTaskCompletion(req.params.id);
      
      res.status(200).json({
        success: true,
        data: task,
        message: 'Task completion toggled successfully',
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  // Reorder tasks (for drag and drop)
  reorderTasks = async (req: Request, res: Response): Promise<void> => {
    try {
      const { taskOrders } = req.body as { taskOrders: TaskOrderItem[] };
      
      if (!Array.isArray(taskOrders)) {
        res.status(400).json({
          success: false,
          message: 'taskOrders must be an array',
        });
        return;
      }

      await this.taskService.reorderTasks(taskOrders);
      
      res.status(200).json({
        success: true,
        message: 'Tasks reordered successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  // Get task statistics
  getTaskStats = async (res: Response): Promise<void> => {
    try {
      const stats = await this.taskService.getTaskStats();
      
      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };
}

