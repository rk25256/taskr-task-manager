const STATUS_LABEL = { todo: 'To do', inprog: 'In progress', done: 'Done' };

function isOverdue(task) {
  if (!task.dueDate || task.status === 'done') return false;
  return new Date(task.dueDate) < new Date(new Date().toDateString());
}

function fmtDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function TaskCard({ task, onCycle, onEdit, onDelete }) {
  const over = isOverdue(task);

  return (
    <div className={`task-card${task.status === 'done' ? ' done-card' : ''}`}>
      <button
        className={`dot-btn dot-${task.status}`}
        onClick={() => onCycle(task._id)}
        title={`Status: ${STATUS_LABEL[task.status]} — click to advance`}
      />

      <div className="task-body">
        <div className={`task-title${task.status === 'done' ? ' struck' : ''}`}>{task.title}</div>

        {task.description && <div className="task-desc">{task.description}</div>}

        <div className="task-meta">
          <span className={`badge b-${task.status}`}>{STATUS_LABEL[task.status]}</span>
          <span className={`badge b-${task.priority}`}>
            {task.priority === 'high' ? '🔥 High' : task.priority === 'med' ? '⚡ Medium' : '🟢 Low'}
          </span>

          {task.dueDate && (
            <span className={over ? 'b-overdue' : 'b-due'}>
              {over ? '⚠️' : '📅'} {over ? 'Overdue · ' : ''}{fmtDate(task.dueDate)}
            </span>
          )}

          {(task.tags || []).map((tag) => (
            <span key={tag} className="badge b-tag">#{tag}</span>
          ))}
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} title="Edit task">✎</button>
        <button className="icon-btn del" onClick={() => onDelete(task._id)} title="Delete task">🗑</button>
      </div>
    </div>
  );
}
