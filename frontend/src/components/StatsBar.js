export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const inprog = tasks.filter((t) => t.status === 'inprog').length;
  const overdue = tasks.filter((t) => {
    if (!t.dueDate || t.status === 'done') return false;
    return new Date(t.dueDate) < new Date(new Date().toDateString());
  }).length;
  const high = tasks.filter((t) => t.priority === 'high' && t.status !== 'done').length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <div className="stat-icon green">✅</div>
        <div>
          <div className="stat-num">{pct}%</div>
          <div className="stat-label">Completed</div>
          <div className="progress-bar-wrap" style={{ width: 80, marginTop: 6 }}>
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon blue">📋</div>
        <div>
          <div className="stat-num">{done}<span style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 500 }}>/{total}</span></div>
          <div className="stat-label">Tasks done</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon amber">⚡</div>
        <div>
          <div className="stat-num" style={{ color: overdue ? 'var(--red)' : 'var(--text)' }}>{overdue}</div>
          <div className="stat-label">Overdue</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon red">🔥</div>
        <div>
          <div className="stat-num" style={{ color: high ? 'var(--red)' : 'var(--text)' }}>{high}</div>
          <div className="stat-label">High priority</div>
        </div>
      </div>
    </div>
  );
}
