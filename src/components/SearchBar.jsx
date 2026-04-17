import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="search-container">
      <div className="search-wrapper">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Search tasks..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => onSearchChange('')}>
            <X size={16} />
          </button>
        )}
      </div>

      <style jsx="true">{`
        .search-container {
          margin-bottom: 1rem;
        }

        .search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 0.5rem 1rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .search-wrapper:focus-within {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px var(--primary-light);
        }

        .search-icon {
          color: var(--text-muted);
          margin-right: 0.75rem;
        }

        .search-input {
          flex: 1;
          background: transparent;
          border: none;
          color: var(--text-main);
          font-size: 0.95rem;
          outline: none;
        }

        .clear-search {
          color: var(--text-muted);
          display: flex;
          align-items: center;
          padding: 0.2rem;
          border-radius: 40%;
        }

        .clear-search:hover {
          background: var(--primary-light);
          color: var(--primary);
        }
      `}</style>
    </div>
  );
};

export default SearchBar;
