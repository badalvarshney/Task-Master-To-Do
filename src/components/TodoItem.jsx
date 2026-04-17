import React, { useState } from 'react';
import { Trash2, Edit2, Check, X, GripVertical, Clock, Tag, Flag } from 'lucide-react';
import { format, isPast, isToday, isTomorrow, isYesterday } from 'date-fns';
import { motion } from 'framer-motion';

const TodoItem = ({ task, onToggle, onDelete, onEdit, dragHandleProps }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editDate, setEditDate] = useState(task.dueDate || '');
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editCategory, setEditCategory] = useState(task.category);

  const startEditing = () => {
    setEditText(task.text);
    setEditDate(task.dueDate || '');
    setEditPriority(task.priority);
    setEditCategory(task.category);
    setIsEditing(true);
  };

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(task.id, { 
        text: editText.trim(),
        dueDate: editDate || null,
        priority: editPriority,
        category: editCategory
      });
    }
    setIsEditing(false);
  };

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate)) && !task.completed;

  const getPriorityColor = (p) => {
    switch (p) {
      case 'High': return 'var(--high)';
      case 'Medium': return 'var(--medium)';
      case 'Low': return 'var(--low)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`todo-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}
    >
      <div className="drag-handle" {...dragHandleProps}>
        <GripVertical size={18} />
      </div>

      <button 
        className={`checkbox ${task.completed ? 'checked' : ''}`} 
        onClick={() => onToggle(task.id)}
      >
        {task.completed && <Check size={28} color="#ffffff" strokeWidth={6.5} className="check-icon" />}
      </button>

      <div className="content">
        {isEditing ? (
          <div className="edit-container">
            <input
              type="text"
              className="edit-input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
            />
            <div className="edit-meta-rows">
              <div className="edit-meta-group">
                <div className="edit-select-wrapper">
                  <Flag size={14} />
                  <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div className="edit-select-wrapper">
                  <Tag size={14} />
                  <select value={editCategory} onChange={(e) => setEditCategory(e.target.value)}>
                    <option value="Personal">Personal</option>
                    <option value="Work">Work</option>
                    <option value="Study">Study</option>
                    <option value="Health">Health</option>
                  </select>
                </div>
                <input 
                  type="date" 
                  className="edit-date-input"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                />
              </div>
              <div className="edit-actions">
                <button className="edit-btn cancel" onClick={() => setIsEditing(false)}>
                  <X size={14} /> Cancel
                </button>
                <button className="edit-btn save" onClick={handleEdit}>
                  <Check size={14} /> Save Changes
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-container">
            <span className="task-text">{task.text}</span>
            <div className="meta">
              <span className="badge priority" style={{ '--color': getPriorityColor(task.priority) }}>
                {task.priority}
              </span>
              <span className="badge category">
                <Tag size={10} />
                {task.category}
              </span>
              {task.dueDate && (
                <span className={`badge date ${isOverdue ? 'overdue-text' : ''}`}>
                  <Clock size={10} />
                  {isToday(new Date(task.dueDate)) ? 'Today' : 
                   isTomorrow(new Date(task.dueDate)) ? 'Tomorrow' : 
                   isYesterday(new Date(task.dueDate)) ? 'Yesterday' :
                   format(new Date(task.dueDate), 'MMM d')}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="actions">
        {showDeleteConfirm ? (
          <div className="confirm-delete">
            <span className="confirm-text">Delete?</span>
            <button className="confirm-btn yes" onClick={() => onDelete(task.id)}>Yes</button>
            <button className="confirm-btn no" onClick={() => setShowDeleteConfirm(false)}>No</button>
          </div>
        ) : (
          <>
            {!isEditing && !task.completed && (
              <button className="action-btn edit" onClick={startEditing}>
                <Edit2 size={16} />
              </button>
            )}
            <button className="action-btn delete" onClick={() => setShowDeleteConfirm(true)}>
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>

      <style jsx="true">{`
        .todo-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--card-bg);
          padding: 1rem;
          margin-bottom: 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .todo-item:hover {
          box-shadow: var(--shadow-lg);
          border-color: var(--primary-light);
        }

        .todo-item.overdue {
          border-left: 4px solid var(--high);
        }

        .drag-handle {
          color: var(--text-muted);
          cursor: grab;
          display: flex;
          align-items: center;
        }

        .checkbox {
          width: 26px;
          height: 26px;
          border: 2px solid var(--border);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: white;
          transition: all 0.2s;
        }

        .checkbox.checked {
          background: var(--primary);
          border-color: var(--primary);
        }

        .check-icon {
          width: 100%;
          height: 100%;
          display: block;
        }

        .content {
          flex: 1;
          min-width: 0;
        }

        .text-container {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .task-text {
          font-weight: 500;
          color: var(--text-main);
          word-break: break-word;
        }

        .completed .task-text {
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .meta {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .badge {
          font-size: 0.7rem;
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-weight: 600;
          text-transform: uppercase;
          background: var(--primary-light);
          color: var(--text-muted);
        }

        .badge.priority {
          color: var(--color);
          background: rgba(var(--color), 0.1);
          border: 1px solid var(--color);
        }

        .badge.date.overdue-text {
          color: var(--high);
        }

        .confirm-delete {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: #fee2e2;
          padding: 0.3rem 0.6rem;
          border-radius: 6px;
          animation: slideIn 0.2s ease-out;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .confirm-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--high);
          margin-right: 0.2rem;
        }

        .confirm-btn {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .confirm-btn.yes {
          background: var(--high);
          color: white;
          border: 1px solid var(--high);
        }
        .confirm-btn.yes:hover {
          background: #b91c1c;
        }

        .confirm-btn.no {
          background: transparent;
          color: var(--high);
          border: 1px solid var(--high);
        }
        .confirm-btn.no:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .edit-container {
          background: var(--bg);
          padding: 1rem;
          border-radius: var(--radius-sm);
          border: 2px solid var(--primary);
          box-shadow: var(--shadow-lg);
          margin: -0.5rem;
          position: relative;
          z-index: 10;
        }

        .edit-input {
          width: 100%;
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 4px;
          color: var(--text-main);
          font-size: 1rem;
          font-weight: 500;
          padding: 0.6rem;
          outline: none;
          margin-bottom: 0.75rem;
          transition: border-color 0.2s;
        }

        .edit-input:focus {
          border-color: var(--primary);
        }

        .edit-meta-rows {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .edit-meta-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .edit-select-wrapper {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          background: var(--primary-light);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          color: var(--text-muted);
          border: 1px solid var(--border);
        }

        .edit-select-wrapper select {
          background: transparent;
          border: none;
          color: var(--text-main);
          font-size: 0.8rem;
          font-weight: 500;
          outline: none;
          cursor: pointer;
        }

        .edit-date-input {
          background: var(--primary-light);
          border: 1px solid var(--border);
          color: var(--text-main);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.8rem;
          outline: none;
        }

        .edit-date-input::-webkit-calendar-picker-indicator {
          cursor: pointer;
          opacity: 0.6;
          transition: 0.2s;
        }

        [data-theme='light'] .edit-date-input::-webkit-calendar-picker-indicator,
        :root:not([data-theme='dark']) .edit-date-input::-webkit-calendar-picker-indicator {
           filter: invert(1) hue-rotate(180deg);
        }

        .edit-date-input::-webkit-calendar-picker-indicator:hover {
          opacity: 1;
        }

        .edit-actions {
          display: flex;
          gap: 0.5rem;
          justify-content: flex-end;
          border-top: 1px solid var(--border);
          padding-top: 0.5rem;
        }

        .edit-btn {
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          font-size: 0.85rem;
          gap: 0.25rem;
        }

        .edit-btn.save {
          background: var(--primary);
          color: white;
        }

        .edit-btn.cancel {
          background: var(--bg);
          color: var(--text-muted);
          border: 1px solid var(--border);
        }

        .actions {
          display: flex;
          gap: 0.25rem;
          opacity: 0;
          transition: opacity 0.2s;
        }

        .todo-item:hover .actions {
          opacity: 1;
        }

        .action-btn {
          padding: 0.5rem;
          border-radius: 6px;
          color: var(--text-muted);
          transition: all 0.2s;
        }

        .action-btn:hover {
          background: var(--primary-light);
          color: var(--primary);
        }

        .action-btn.delete:hover {
          background: #fee2e2;
          color: var(--high);
        }

        @media (max-width: 500px) {
          .actions {
            opacity: 1;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default TodoItem;
