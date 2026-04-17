import React, { useState, useEffect, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Filters from './components/Filters';
import SearchBar from './components/SearchBar';
import { Sun, Moon, LayoutList, CheckCircle2, ListTodo } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [tasks, setTasks] = useLocalStorage('pro-todo-tasks', []);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useLocalStorage('pro-todo-theme', false);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Derived state: Filtered and Searched tasks
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (filter === 'Active') return !task.completed;
        if (filter === 'Completed') return task.completed;
        return true;
      })
      .filter((task) => 
        task.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [tasks, filter, searchQuery]);

  // Stats
  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    remaining: tasks.filter(t => !t.completed).length,
  }), [tasks]);

  // Handlers
  const addTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id, updates) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    
    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    setTasks(items);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-section">
          <LayoutList size={32} className="logo-icon" />
          <h1>TaskMaster <span className="pro-badge">PRO</span></h1>
        </div>
        <button 
          className="theme-toggle" 
          onClick={() => setIsDarkMode(!isDarkMode)}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <main className="app-main">
        <div className="stats-grid">
          <div className="stat-card">
            <ListTodo size={20} />
            <div className="stat-info">
              <span className="stat-value">{stats.total}</span>
              <span className="stat-label">Total Tasks</span>
            </div>
          </div>
          <div className="stat-card success">
            <CheckCircle2 size={20} />
            <div className="stat-info">
              <span className="stat-value">{stats.completed}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>
          <div className="stat-card warning">
            <div className="progress-circle" style={{ '--progress': (stats.completed / (stats.total || 1)) * 100 }}></div>
            <div className="stat-info">
              <span className="stat-value">{stats.remaining}</span>
              <span className="stat-label">Remaining</span>
            </div>
          </div>
        </div>

        <TodoInput onAdd={addTask} />

        <div className="list-controls">
          <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <Filters 
            currentFilter={filter} 
            onFilterChange={setFilter} 
            onClearCompleted={clearCompleted}
            hasCompletedTasks={stats.completed > 0}
          />
        </div>

        <TodoList 
          tasks={filteredTasks} 
          onToggle={toggleTask} 
          onDelete={deleteTask} 
          onEdit={editTask}
          onDragEnd={onDragEnd}
        />
      </main>

      <style jsx="true">{`
        .app-container {
          min-height: 100vh;
          width: 100%;
        }

        .app-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
          padding-top: 1rem;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          color: var(--primary);
        }

        h1 {
          font-size: 1.75rem;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .pro-badge {
          font-size: 0.7rem;
          background: var(--primary);
          color: white;
          padding: 0.1rem 0.4rem;
          border-radius: 4px;
          vertical-align: middle;
        }

        .theme-toggle {
          background: var(--card-bg);
          border: 1px solid var(--border);
          color: var(--text-main);
          padding: 0.6rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow);
        }

        .theme-toggle:hover {
          background: var(--primary-light);
          color: var(--primary);
          transform: rotate(15deg);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: var(--card-bg);
          padding: 1.25rem;
          border-radius: var(--radius);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--text-muted);
        }

        .stat-card.success {
          border-left: 4px solid var(--low);
        }

        .stat-card.success .stat-value {
          color: var(--low);
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1;
        }

        .stat-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        .list-controls {
          margin-bottom: 0.5rem;
        }

        @media (max-width: 600px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
