/**
 * Type Definitions for the application
 */

import { Document } from 'mongoose';

// Task Priority Levels
export type TaskPriority = 'low' | 'medium' | 'high';

// Task Filter Options
export interface TaskFilter {
  completed?: boolean | string;
  priority?: TaskPriority;
  tags?: string[];
}

// Task Interface (Domain Model)
export interface ITask {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  order: number;
  dueDate?: Date;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Task Document (MongoDB Model)
export interface ITaskDocument extends Document {
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  order: number;
  dueDate?: Date;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Task Creation Data (DTO)
export interface CreateTaskDTO {
  title: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: Date;
  tags?: string[];
}

// Task Update Data (DTO)
export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: TaskPriority;
  dueDate?: Date;
  tags?: string[];
  order?: number;
}

// Task Reorder Item
export interface TaskOrderItem {
  id: string;
  order: number;
}

// Task Statistics
export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  completionRate: number;
}

// API Response Wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any[];
  count?: number;
}

// Error Response
export interface ErrorResponse {
  success: false;
  message: string;
  stack?: string;
}

