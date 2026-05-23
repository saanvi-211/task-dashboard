import React, { useState, useMemo } from "react";
import { useTasks } from "./hooks/useTasks";
import TaskCard from "./components/TaskCard";
import TaskModal from "./components/TaskModal";
import DeleteModal from "./components/DeleteModal";
import "./index.css";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "todo", label: "Todo" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export default function App() {
  const { tasks, loading, error, createTask, updateTask, updateStatus, deleteTask } = useTasks();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editTask, setEditTask] = useState(null); // null = closed, {} = new, task = edit
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchStatus = filter === "all" || t.status === filter;
      const q = search.toLowerCase();
      const matchSearch = !q || t.title.toLowerCase().includes(q) || (t.description || "").toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [tasks, filter, search]);

  const counts = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  }), [tasks]);

  const handleSave = async (form) => {
    setSaving(true);
    try {
      if (editTask?.id) {
        await updateTask(editTask.id, form);
      } else {
        await createTask(form);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteTask(deleteTarget.id);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-logo">
          Task<span>Flow</span>
        </div>
        <div className="header-meta">
          {counts.total} task{counts.total !== 1 ? "s" : ""}
        </div>
      </header>

      <main className="main">
        {/* Stats */}
        <div className="stats-bar">
          <div className="stat-card">
            <span className="stat-label">Total</span>
            <span className="stat-value total">{counts.total}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Todo</span>
            <span className="stat-value todo">{counts.todo}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">In Progress</span>
            <span className="stat-value in_progress">{counts.in_progress}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Completed</span>
            <span className="stat-value completed">{counts.completed}</span>
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                className={`filter-tab ${filter === f.value ? "active" : ""}`}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
                {f.value !== "all" && (
                  <span style={{ marginLeft: "0.3rem", opacity: 0.6 }}>
                    ({counts[f.value] ?? 0})
                  </span>
                )}
              </button>
            ))}
          </div>

          <button className="btn-new" onClick={() => setEditTask({})}>
            + New Task
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="error-banner">
            <span>⚠ {error}</span>
          </div>
        )}

        {/* Task Grid */}
        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            Loading tasks...
          </div>
        ) : (
          <div className="task-grid">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">□</div>
                <p className="empty-title">
                  {search || filter !== "all" ? "No tasks match your filters" : "No tasks yet"}
                </p>
                <p className="empty-sub">
                  {search || filter !== "all"
                    ? "Try adjusting your search or filter"
                    : "Create your first task to get started"}
                </p>
                {!search && filter === "all" && (
                  <button className="btn-new" style={{ marginTop: "1rem" }} onClick={() => setEditTask({})}>
                    + New Task
                  </button>
                )}
              </div>
            ) : (
              filtered.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={setEditTask}
                  onDelete={setDeleteTarget}
                  onStatusChange={updateStatus}
                />
              ))
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      {editTask !== null && (
        <TaskModal
          task={editTask?.id ? editTask : null}
          onSave={handleSave}
          onClose={() => setEditTask(null)}
          loading={saving}
        />
      )}

      {deleteTarget && (
        <DeleteModal
          task={deleteTarget}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
