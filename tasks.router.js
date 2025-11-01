import express from 'express';
const router = express.Router();
import { createTask, getTasks, updateTask, deleteTaskById } from '../services/task.service.js';

/**
 * 🟢 Create a new task
 */
router.post('/', async (req, res) => {
  const { title, description, priority, due_date, status = 'Pending' } = req.body;

  if (!title || !priority || !due_date) {
    return res.status(400).json({
      error: "Missing required fields: title, priority, or due_date",
    });
  }

  try {
    const task = await createTask({
      title,
      description,
      priority,
      due_date,
      status,
    });
    res.status(201).json(task); // returns the created task object
  } catch (err) {
    console.error("❌ Error creating task:", err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

/**
 * 🟣 Get all tasks
 */
router.get('/', async (req, res) => {
  try {
    const tasks = await getTasks(req.query);
    res.status(200).json(tasks);
  } catch (err) {
    console.error("❌ Error fetching tasks:", err);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

/**
 * 🟠 Update a specific task
 */
router.patch('/:id', async (req, res) => {
  try {
    const updatedTask = await updateTask(req.params.id, req.body);

    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json(updatedTask); // return the updated object
  } catch (err) {
    console.error("❌ Error updating task:", err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

/**
 * 🔴 Delete a task by ID
 */
router.delete('/:id', async (req, res) => {
  try {
    const success = await deleteTaskById(req.params.id);

    if (success) {
      res.status(204).send(); // No content, successful delete
    } else {
      res.status(404).json({ error: "Task not found" });
    }
  } catch (err) {
    console.error("❌ Error deleting task:", err);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;
