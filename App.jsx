import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import InsightsPanel from './components/InsightsPanel';

// Assuming you have icons available (e.g., from a library like react-icons)
// For this example, we'll use simple text/emojis.

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [insight, setInsight] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // New state for mobile drawer
  const [filterPriority, setFilterPriority] = useState('All'); // New state for filtering

  // --- Data Loading Functions (Unchanged) ---
  async function loadTasks() {
    try {
      const res = await fetch('/tasks');
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  }

  async function loadInsight() {
    try {
      const res = await fetch('/insights');
      const data = await res.json();
      setInsight(data.summary || data);
    } catch (error) {
      console.error("Failed to fetch insights:", error);
    }
  }

  const refreshData = () => {
    loadTasks();
    loadInsight();
  };

  useEffect(() => {
    refreshData();
  }, []);
  // ----------------------------------------

  // Function to filter tasks based on priority (to be passed to TaskList)
  const filteredTasks = tasks.filter(task =>
    filterPriority === 'All' || task.priority === filterPriority
  );

  return (
    <div className="app-container">

      {/* 1. Navigation Bar (Header) */}
      <header className="app-navbar">
        <h1 className="navbar-title">TaskWise Dashboard <span aria-label="Target">🎯</span></h1>

        {/* Filter and Mobile Drawer Toggle */}
        <div className="navbar-actions">

          {/* Desktop/Inline Filter (Optional, or use a dropdown/modal) */}
          <div className="desktop-filter">
            <label htmlFor="priority-filter">Filter by:</label>
            <select
              id="priority-filter"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">🔴 High</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
          </div>

          {/* Mobile/Drawer Toggle Button (Visible on small screens) */}
          <button
            className="drawer-toggle-btn"
            onClick={() => setIsDrawerOpen(true)}
          >
            ☰ Controls
          </button>
        </div>
      </header>

      {/* 2. Main Content Area */}
      <main className="main-workspace-layout">

        {/* The Task List remains central */}
        <section className="task-workspace">

          <h2 className="section-title">Active Task List 📋</h2>

          {/* Note: The main filter is now in the navbar, but TaskList uses the filteredTasks state */}
          <TaskList tasks={filteredTasks} onUpdated={refreshData} />

        </section>

        {/* 3. Static Sidebar (Only for Desktop/Large Screens) */}
        {/* We place the form and insights here for large screens */}
        <aside className="control-hub desktop-only">

          <div className="card task-form-card">
            <h2 className="card-title">Quick Add Task ➕</h2>
            <TaskForm onCreated={refreshData} />
          </div>

          <div className="card insights-card">
            <h2 className="card-title">Daily Summary 📊</h2>
            <InsightsPanel summary={insight} />
          </div>

        </aside>

      </main>

      {/* 4. Navigation Drawer (Visible on all screens, styled to hide on desktop) */}
      <div className={`nav-drawer ${isDrawerOpen ? 'open' : ''}`}>
        <button
          className="drawer-close-btn"
          onClick={() => setIsDrawerOpen(false)}
        >
          &times; Close
        </button>

        {/* --- Controls duplicated here for mobile/drawer access --- */}
        <div className="drawer-content">
          <h3>Task Controls</h3>

          {/* Mobile Filter: Duplicated for clarity in the drawer */}
          <div className="mobile-filter card">
            <h4>Filter Tasks by Priority</h4>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">🔴 High</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
          </div>

          {/* Form and Insights are now the content of the drawer/sidebar */}
          <div className="card task-form-card">
            <h2 className="card-title">Quick Add Task ➕</h2>
            <TaskForm onCreated={refreshData} />
          </div>

          <div className="card insights-card">
            <h2 className="card-title">Daily Summary 📊</h2>
            <InsightsPanel summary={insight} />
          </div>
        </div>
      </div>

      {/* 5. Drawer Overlay (Clicking this closes the drawer) */}
      {isDrawerOpen && (
        <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}></div>
      )}

      <footer className="app-footer">
        <p>© 2025 TaskWise | Designed for focus and efficiency.</p>
      </footer>
    </div>
  );
}