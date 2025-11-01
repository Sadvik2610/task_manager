import React, { useState } from 'react'

export default function TaskForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!title || !priority || !dueDate) {
      alert('Please provide title, priority and due date');
      return;
    }
    await fetch('/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, priority, due_date: dueDate })
    });
    setTitle(''); setDescription(''); setPriority('Medium'); setDueDate('');
    if (onCreated) onCreated();
  }

  return (
    <form onSubmit={submit} className="card">
      <h2>Add Task</h2>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <label>Priority</label>
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <label>Due date</label>
      <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      <button type="submit">Create</button>
    </form>
  )
}
