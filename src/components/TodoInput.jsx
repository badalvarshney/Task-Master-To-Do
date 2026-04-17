import React, { useState } from 'react';
import { Plus, Calendar, Tag, Flag, X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const TodoInput = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');

  const setToday = () => {
    const today = new Date().toISOString().split('T')[0];
    setDueDate(today);
  };

  const setTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDueDate(tomorrow.toISOString().split('T')[0]);
  };

  const clearDate = () => setDueDate('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTask = {
      id: uuidv4(),
      text: text.trim(),
      completed: false,
      priority,
      category,
      dueDate: dueDate || null,
      createdAt: new Date().toISOString(),
    };

    onAdd(newTask);
    setText('');
    setDueDate('');
  };

  return (
    <form className="todo-input-container" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          className="main-input"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />
        <button type="submit" className="add-btn" disabled={!text.trim()}>
          <Plus size={24} />
          <span>Add Task</span>
        </button>
      </div>
      
      <div className="options-grid">
        <div className="option-group">
          <div className="group-label">
            <Flag size={14} />
            <span>Priority</span>
          </div>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        <div className="option-group">
          <div className="group-label">
            <Tag size={14} />
            <span>Category</span>
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Study">Study</option>
            <option value="Health">Health</option>
          </select>
        </div>

        <div className="option-group date-group">
          <div className="group-label">
            <Calendar size={14} />
            <span>Due Date</span>
          </div>
          <div className="date-controls">
            <input 
              type="date" 
              value={dueDate} 
              onChange={(e) => setDueDate(e.target.value)} 
              className="date-input"
            />
            <div className="quick-actions">
              <button type="button" className={`quick-btn ${dueDate === new Date().toISOString().split('T')[0] ? 'active' : ''}`} onClick={setToday}>
                Today
              </button>
              <button type="button" className={`quick-btn ${dueDate === new Date(Date.now() + 86400000).toISOString().split('T')[0] ? 'active' : ''}`} onClick={setTomorrow}>
                Tomorrow
              </button>
              {dueDate && (
                <button type="button" className="quick-btn clear" onClick={clearDate}>
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .todo-input-container {
          background: var(--card-bg);
          padding: 1.5rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          border: 1px solid var(--border);
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .input-row {
          display: flex;
          gap: 0.75rem;
        }

        .main-input {
          flex: 1;
          padding: 0.85rem 1.25rem;
          border-radius: var(--radius-sm);
          border: 2px solid var(--border);
          background: var(--input-bg);
          color: var(--text-main);
          font-size: 1.05rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .main-input:focus {
          border-color: var(--primary);
        }

        .add-btn {
          background: var(--primary);
          color: white;
          padding: 0 1.5rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          transition: background 0.2s, transform 0.1s;
        }

        .add-btn:hover:not(:disabled) {
          background: var(--primary-hover);
          transform: translateY(-1px);
        }

        .add-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1.25rem;
          background: var(--bg);
          padding: 1.25rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
        }

        .option-group {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          min-width: 0; /* Prevent flex/grid overflow */
        }

        .date-group {
          grid-column: 1 / -1; /* Take full width to accommodate date tools */
        }

        .group-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }

        .option-group select, .date-input {
          width: 100%;
          background: var(--card-bg);
          border: 1px solid var(--border);
          color: var(--text-main);
          padding: 0.5rem;
          border-radius: 6px;
          cursor: pointer;
          outline: none;
          font-size: 0.9rem;
        }

        .option-group select:focus, .date-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 2px var(--primary-light);
        }

        .date-input::-webkit-calendar-picker-indicator {
          cursor: pointer;
          opacity: 0.6;
          transition: 0.2s;
        }

        /* Set the calendar icon color appropriately based on light/dark mode */
        [data-theme='light'] .date-input::-webkit-calendar-picker-indicator,
        :root:not([data-theme='dark']) .date-input::-webkit-calendar-picker-indicator {
           filter: invert(1) hue-rotate(180deg);
        }

        .date-input::-webkit-calendar-picker-indicator:hover {
          opacity: 1;
        }

        .date-controls {
          display: flex;
          gap: 1rem;
          align-items: center;
          flex-wrap: wrap; /* Key fix for overflow */
        }

        .quick-actions {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .quick-btn {
          font-size: 0.75rem;
          padding: 0.4rem 0.75rem;
          border: 1px solid var(--border);
          border-radius: 6px;
          color: var(--text-muted);
          background: var(--card-bg);
          white-space: nowrap;
          transition: all 0.2s;
        }

        .quick-btn:hover {
          background: var(--primary-light);
          color: var(--primary);
          border-color: var(--primary);
        }

        .quick-btn.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }

        .quick-btn.clear {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          padding: 0;
          color: var(--high);
          border-color: #fee2e2;
        }

        .quick-btn.clear:hover {
          background: #fee2e2;
        }

        @media (max-width: 768px) {
          .options-grid {
            grid-template-columns: 1fr;
          }
          .date-controls {
            flex-direction: column;
            align-items: stretch;
          }
          .quick-actions {
            justify-content: flex-start;
          }
        }
        @media (max-width: 600px) {
          .add-btn span {
            display: none;
          }
          .add-btn {
            padding: 0 1rem;
          }
        }
      `}</style>
    </form>
  );
};

export default TodoInput;
