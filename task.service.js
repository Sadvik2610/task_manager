import { dbPromise } from '../db/database.js';

/**
 * 🟢 Create a new task
 */
export async function createTask(task) {
  const db = await dbPromise;
  
  const result = await db.run(
    `INSERT INTO tasks (title, description, priority, due_date, status, created_at)
     VALUES (?, ?, ?, ?, ?, datetime('now', 'localtime'))`,
    [
      task.title,
      task.description || '',
      task.priority || 'Medium',
      task.due_date,
      task.status || 'Pending'
    ]
  );

  // Return the full created task object
  return await db.get(`SELECT * FROM tasks WHERE id = ?`, [result.lastID]);
}

/**
 * 🟣 Get all tasks (with optional filters)
 */
export async function getTasks({ status, priority, sortBy } = {}) {
  const db = await dbPromise;
  let query = `SELECT id, title, description, priority, due_date, status, created_at FROM tasks WHERE 1=1`;
  const params = [];

  if (status) {
    query += ` AND status = ?`;
    params.push(status);
  }

  if (priority) {
    query += ` AND priority = ?`;
    params.push(priority);
  }

  // Sorting logic
  if (sortBy === 'due_date') {
    query += ` ORDER BY due_date ASC`;
  } else {
    query += ` ORDER BY created_at DESC`;
  }

  return await db.all(query, params);
}

/**
 * 🟠 Get single task by ID
 */
export async function getTaskById(id) {
  const db = await dbPromise;
  return await db.get(
    `SELECT id, title, description, priority, due_date, status, created_at FROM tasks WHERE id = ?`,
    [id]
  );
}

/**
 * 🟡 Update task fields dynamically
 */
export async function updateTask(id, updates) {
  const db = await dbPromise;
  const fields = [];
  const params = [];

  if (updates.title) {
    fields.push("title = ?");
    params.push(updates.title);
  }

  if (updates.description) {
    fields.push("description = ?");
    params.push(updates.description);
  }

  if (updates.priority) {
    fields.push("priority = ?");
    params.push(updates.priority);
  }

  if (updates.status) {
    fields.push("status = ?");
    params.push(updates.status);
  }

  if (updates.due_date) {
    fields.push("due_date = ?");
    params.push(updates.due_date);
  }

  if (fields.length === 0) {
    return await getTaskById(id); // nothing to update, just return the current record
  }

  params.push(id);
  await db.run(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, params);

  // Return the updated task object
  return await getTaskById(id);
}

/**
 * 🔴 Delete task by ID
 */
export async function deleteTaskById(id) {
  const db = await dbPromise;
  const result = await db.run(`DELETE FROM tasks WHERE id = ?`, [id]);
  return result.changes > 0; // returns true if a row was deleted
}
