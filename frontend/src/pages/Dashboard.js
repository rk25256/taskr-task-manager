import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { tasksAPI } from '../api';
import StatsBar from '../components/StatsBar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const STATUS_LABEL = { all: 'All statuses', todo: 'To do', inprog: 'In progress', done: 'Done' };

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [search, setSearch]       = useState('');
  const [filterStatus, setFilterStatus]     = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [modal, setModal]         = useState(null);
  const [saving, setSaving]       = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const params = {};
      if (filterStatus !== 'all') params.status = filterStatus;
      if (filterPriority !== 'all') params.priority = filterPriority;
      if (search) params.search = search;
      const { tasks } = await tasksAPI.getAll(params);
      setTasks(tasks);
    } catch {
      setError('Could not load tasks. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }, [search, filterStatus, filterPriority]);

  useEffect(() => {
    const t = setTimeout(fetchTasks, 300);
    return () => clearTimeout(t);
  }, [fetchTasks]);

  async function cycleStatus(id) {
    try {
      const { task } = await tasksAPI.cycleStatus(id);
      setTasks((prev) => prev.map((t) => (t._id === id ? task : t)));
    } catch { setError('Failed to update status.'); }
  }

  async function saveTask(data) {
    setSaving(true);
    try {
      if (modal?._id) {
        const { task } = await tasksAPI.update(modal._id, data);
        setTasks((prev) => prev.map((t) => (t._id === modal._id ? task : t)));
      } else {
        const { task } = await tasksAPI.create(data);
        setTasks((prev) => [task, ...prev]);
      }
      setModal(null);
    } catch (e) {
      setError(e.message || 'Failed to save task.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteTask(id) {
    if (!window.confirm('Delete this task?')) return;
    try {
      await tasksAPI.delete(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch { setError('Failed to delete task.'); }
  }

  const initials = user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || '?';

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-logo">
          <div className="header-logo-dot" />
          taskr
        </div>
        <span className="header-user">Hi, {user?.name}</span>
        <div className="header-avatar">{initials}</div>
        <button className="btn-ghost" onClick={logout}>Sign out</button>
      </header>

      {/* Stats */}
      <StatsBar tasks={tasks} />

      <main className="main">
        {error && (
          <div className="err-box" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>⚠ {error}</span>
            <button onClick={() => setError('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontSize: 16 }}>✕</button>
          </div>
        )}

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input placeholder="Search tasks, tags, descriptions…" value={search} onChange={(e) => setSearch(e.target.value)} autoComplete="off" />
          </div>

          <select className="fsel" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            {['all', 'todo', 'inprog', 'done'].map((v) => (
              <option key={v} value={v}>{STATUS_LABEL[v]}</option>
            ))}
          </select>

          <select className="fsel" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
            <option value="all">All priorities</option>
            <option value="high">🔥 High</option>
            <option value="med">⚡ Medium</option>
            <option value="low">🟢 Low</option>
          </select>

          <button className="btn-add" onClick={() => setModal({})}>
            <span>+</span> New task
          </button>
        </div>

        {/* Task list */}
        <div className="section-header">
          <div className="section-title">
            {filterStatus !== 'all' ? STATUS_LABEL[filterStatus] : 'All tasks'}
          </div>
          <div className="section-count">{tasks.length} task{tasks.length !== 1 ? 's' : ''}</div>
        </div>

        {loading ? (
          <div className="empty">
            <div className="empty-icon"><span className="spinner">⏳</span></div>
            <div className="empty-title">Loading your tasks…</div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">📭</div>
            <div className="empty-title">
              {search || filterStatus !== 'all' || filterPriority !== 'all'
                ? 'No tasks match your filters'
                : 'No tasks yet'}
            </div>
            <div className="empty-sub">
              {search || filterStatus !== 'all' || filterPriority !== 'all'
                ? 'Try clearing your search or filters.'
                : 'Click "+ New task" to create your first task.'}
            </div>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onCycle={cycleStatus}
              onEdit={(t) => setModal(t)}
              onDelete={deleteTask}
            />
          ))
        )}
      </main>

      {modal !== null && (
        <TaskModal task={modal} onSave={saveTask} onClose={() => setModal(null)} saving={saving} />
      )}
    </div>
  );
}
