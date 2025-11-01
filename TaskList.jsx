import React from 'react';

// ✅ Backend API base URL (update if needed)
const API_BASE = "http://localhost:3000";

// Format date nicely (for due date or created_at)
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export default function TaskList({ tasks, onUpdated }) {

  // ✅ PATCH — Update Task (status or other fields)
  async function updateTask(id, data) {
    try {
      const res = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        const errMsg = await res.text();
        console.error(`❌ Failed to update task ${id}:`, errMsg);
        return;
      }

      const updatedTask = await res.json();
      console.log('✅ Task updated:', updatedTask);
      onUpdated && onUpdated(); // refresh list

    } catch (error) {
      console.error("🔥 Error updating task:", error);
    }
  }

  // ✅ DELETE — Remove Task
  async function deleteTaskById(id) {
    if (!window.confirm("Are you sure you want to permanently delete this task?")) return;

    try {
      const res = await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });

      if (res.status === 204) {
        console.log(`🗑️ Task ${id} deleted successfully.`);
        onUpdated && onUpdated();
      } else if (res.status === 404) {
        console.warn(`⚠️ Task ${id} not found.`);
      } else {
        const errMsg = await res.text();
        console.error("❌ Failed to delete task:", errMsg);
      }
    } catch (error) {
      console.error("🔥 Error deleting task:", error);
    }
  }

  // ✅ UI Rendering
  return (
    <div className="task-list-container">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <p>🎉 All clear! No active tasks found.</p>
        </div>
      ) : (
        tasks.map(t => (
          <div key={t.id} className={`task ${t.status === 'Done' ? 'task-done' : ''}`}>

            <div className="task-main-info">
              <div className="title-group">
                <div className="title">{t.title}</div>
                <span className={`priority-badge priority-${t.priority.toLowerCase()}`}>
                  {t.priority}
                </span>
              </div>
              <div className="desc">{t.description}</div>
            </div>

            <div className="task-meta-actions">
              <div className="meta-block">
                <span className={`status-badge status-${t.status.toLowerCase().replace(' ', '-')}`}>
                  {t.status}
                </span>
                <span className="meta due-date-tag">Due: {formatDate(t.due_date)}</span>
                <span className="meta created-at-tag">Created: {formatDate(t.created_at)}</span>
              </div>

              <div className="actions">
                {/* ✅ Mark Complete */}
                {t.status !== 'Done' && (
                  <button
                    className="btn-primary"
                    onClick={() => updateTask(t.id, { status: 'Done' })}
                  >
                    Mark as Complete
                  </button>
                )}

                {/* ✅ Start Work or Re-open */}
                {t.status !== 'In Progress' && (
                  <button
                    className="btn-tertiary"
                    onClick={() => updateTask(t.id, { status: 'In Progress' })}
                  >
                    {t.status === 'Done' ? 'Re-open' : 'Start Work'}
                  </button>
                )}

                {/* ✅ Delete Task */}
                <button
                  className="btn-delete"
                  onClick={() => deleteTaskById(t.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
