import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';
import { taskValidators } from '../middleware/validators';

const router = Router();
const taskController = new TaskController();

// Task Routes

// GET /api/tasks - Get all tasks with optional filters
router.get('/', taskController.getAllTasks);

// GET /api/tasks/stats - Get task statistics
router.get('/stats', taskController.getTaskStats);

// GET /api/tasks/:id - Get a single task
router.get('/:id', taskController.getTaskById);

// POST /api/tasks - Create a new task
router.post('/', taskValidators.create, taskController.createTask);

// PUT /api/tasks/:id - Update a task
router.put('/:id', taskValidators.update, taskController.updateTask);

// PATCH /api/tasks/:id/toggle - Toggle task completion
router.patch('/:id/toggle', taskController.toggleCompletion);

// POST /api/tasks/reorder - Reorder tasks (for drag and drop)
router.post('/reorder', taskController.reorderTasks);

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', taskController.deleteTask);

export default router;

