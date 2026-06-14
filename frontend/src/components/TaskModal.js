import { useState, useEffect } from 'react';

const blank = { title: '', description: '', priority: 'med', status: 'todo', dueDate: '', tags: '' };

export default function TaskModal({ task, onSave, onClose, saving }) {
  const [form, setForm] = useState(blank);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (task && task._id) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'med',
        status: task.status || 'todo',
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
        tags: (task.tags || []).join(', '),
      });
    } else {
      setForm(blank);
    }
    setErr('');
  }, [task]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit() {
    if (!form.title.trim()) { setErr('Title is required.'); return; }
    setErr('');
    const tags = form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [];
    await onSave({ ...form, title: form.title.trim(), tags });
  }

  const isEdit = task && task._id;

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">{isEdit ? '✎ Edit task' : '+ New task'}</div>

        {err && <div className="err-box" style={{ marginBottom: '1rem' }}>⚠ {err}</div>}

        <div className="mgrid">
          <div className="mf full">
            <label>Task title *</label>
            <input value={form.title} onChange={set('title')} placeholder="What needs to be done?" autoFocus onKeyDown={(e) => e.key === 'Enter' && submit()} />
          </div>

          <div className="mf full">
            <label>Description</label>
            <textarea value={form.description} onChange={set('description')} placeholder="Add more detail about this task…" />
          </div>

          <div className="mf">
            <label>Priority</label>
            <select value={form.priority} onChange={set('priority')}>
              <option value="high">🔥 High</option>
              <option value="med">⚡ Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>

          <div className="mf">
            <label>Status</label>
            <select value={form.status} onChange={set('status')}>
              <option value="todo">To do</option>
              <option value="inprog">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div className="mf">
            <label>Due date</label>
            <input type="date" value={form.dueDate} onChange={set('dueDate')} />
          </div>

          <div className="mf">
            <label>Tags <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(comma separated)</span></label>
            <input value={form.tags} onChange={set('tags')} placeholder="frontend, api, urgent" />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={submit} disabled={saving}>
            {saving ? '⏳ Saving…' : isEdit ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </div>
    </div>
  );
}
