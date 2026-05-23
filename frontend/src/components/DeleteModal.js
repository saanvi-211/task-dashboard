import React from "react";

const DeleteModal = ({ task, onConfirm, onClose, loading }) => {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 420 }}>
        <div className="modal-header">
          <span className="modal-title" style={{ color: "var(--danger)" }}>! Delete Task</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <p className="confirm-msg">
            Delete{" "}
            <span className="confirm-task-name">"{task?.title}"</span>?
            {" "}This action cannot be undone.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? "Deleting…" : "Delete Task"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
