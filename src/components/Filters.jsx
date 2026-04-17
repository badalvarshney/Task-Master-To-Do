import React, { useState } from 'react';

const Filters = ({ currentFilter, onFilterChange, onClearCompleted, hasCompletedTasks }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const filters = ['All', 'Active', 'Completed'];

  return (
    <div className="filters-container">
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      {hasCompletedTasks && (showConfirm ? (
        <div className="confirm-delete-filters">
          <span className="confirm-text">Clear all?</span>
          <button className="confirm-btn yes" onClick={() => { onClearCompleted(); setShowConfirm(false); }}>Yes</button>
          <button className="confirm-btn no" onClick={() => setShowConfirm(false)}>No</button>
        </div>
      ) : (
        <button className="clear-btn" onClick={() => setShowConfirm(true)}>
          Clear Completed
        </button>
      ))}

      <style jsx="true">{`
        .filters-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding: 0.5rem;
          background: var(--card-bg);
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
        }

        .filter-buttons {
          display: flex;
          gap: 0.25rem;
        }

        .filter-btn {
          padding: 0.4rem 1rem;
          border-radius: 6px;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-muted);
          transition: all 0.2s;
        }

        .filter-btn:hover {
          color: var(--primary);
          background: var(--primary-light);
        }

        .filter-btn.active {
          background: var(--primary);
          color: white;
        }

        .clear-btn {
          font-size: 0.85rem;
          color: var(--high);
          font-weight: 500;
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
        }

        .clear-btn:hover {
          background: #fee2e2;
        }

        .confirm-delete-filters {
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

        @media (max-width: 500px) {
          .filters-container {
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
          }
          .filter-buttons {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Filters;
