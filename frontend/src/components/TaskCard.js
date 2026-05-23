import React, { useState, useRef, useEffect } from "react";
import { format, isToday, isTomorrow, isPast, parseISO, differenceInDays } from "date-fns";

const STATUS_CYCLE = { todo: "in_progress", in_progress: "completed", completed: "todo" };
const STATUS_LABELS = { todo: "Todo", in_progress: "In Progress", completed: "Completed" };

const formatDueDate = (dateStr) => {
  if (!dateStr) return null;
  try {
    const date = parseISO(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isToday(date)) return { label: "Due today", cls: "today" };
    if (isTomorrow(date)) return { label: "Due tomorrow", cls: "soon" };
    if (isPast(date)) {
      const days = differenceInDays(today, date);
      return { label: `${days}d overdue`, cls: "overdue" };
    }
    const daysLeft = differenceInDays(date, today);
    if (daysLeft <= 3) return { label: `${daysLeft}d left`, cls: "soon" };
    return { label: format(date, "MMM d, yyyy"), cls: "" };
  } catch {
    return null;
  }
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const menuRef = useRef(null);
  const dueInfo = formatDueDate(task.due_date);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowStatusMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleStatusClick = (e) => {
    e.stopPropagation();
    setShowStatusMenu((v) => !v);
  };

  const handleStatusSelect = (e, status) => {
    e.stopPropagation();
    onStatusChange(task.id, status);
    setShowStatusMenu(false);
  };

  return (
    <div className={`task-card ${task.status}`} onClick={() => onEdit(task)}>
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-actions" onClick={(e) => e.stopPropagation()}>
          <button className="icon-btn edit" onClick={() => onEdit(task)} title="Edit">✎</button>
          <button className="icon-btn danger" onClick={() => onDelete(task)} title="Delete">✕</button>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <div className="status-badge-wrap" ref={menuRef}>
          <button
            className={`status-badge ${task.status}`}
            onClick={handleStatusClick}
            title="Change status"
          >
            {STATUS_LABELS[task.status]}
          </button>

          {showStatusMenu && (
            <div className="status-menu">
              {["todo", "in_progress", "completed"].map((s) => (
                <div
                  key={s}
                  className={`status-option ${task.status === s ? "active" : ""}`}
                  onClick={(e) => handleStatusSelect(e, s)}
                >
                  <span className={`status-dot ${s}`} />
                  {STATUS_LABELS[s]}
                </div>
              ))}
            </div>
          )}
        </div>

        {dueInfo && (
          <span className={`due-date ${dueInfo.cls}`}>{dueInfo.label}</span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
