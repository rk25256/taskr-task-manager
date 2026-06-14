const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');

router.use(protect);

const CYCLE = { todo: 'inprog', inprog: 'done', done: 'todo' };

// GET /api/tasks
router.get('/', async (req, res) => {
  try {
    const { status, priority, search } = req.query;
    const filter = { user: req.user._id };
    if (status && ['todo','inprog','done'].includes(status)) filter.status = status;
    if (priority && ['high','med','low'].includes(priority)) filter.priority = priority;
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } },
    ];
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching tasks' });
  }
});

// POST /api/tasks
router.post('/', [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('priority').optional().isIn(['high','med','low']),
  body('status').optional().isIn(['todo','inprog','done']),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  try {
    const { title, description, priority, status, dueDate, tags } = req.body;
    const task = await Task.create({ user: req.user._id, title, description: description || '', priority: priority || 'med', status: status || 'todo', dueDate: dueDate || null, tags: Array.isArray(tags) ? tags : [] });
    res.status(201).json({ task });
  } catch (err) {
    res.status(500).json({ message: 'Error creating task' });
  }
});

// GET /api/tasks/:id
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ task });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching task' });
  }
});

// PUT /api/tasks/:id
router.put('/:id', [
  body('title').optional().trim().notEmpty(),
  body('priority').optional().isIn(['high','med','low']),
  body('status').optional().isIn(['todo','inprog','done']),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    ['title','description','priority','status','dueDate','tags'].forEach(f => { if (req.body[f] !== undefined) task[f] = req.body[f]; });
    await task.save();
    res.json({ task });
  } catch (err) {
    res.status(500).json({ message: 'Error updating task' });
  }
});

// PATCH /api/tasks/:id/status  — cycle the status dot
router.patch('/:id/status', async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    task.status = CYCLE[task.status];
    await task.save();
    res.json({ task });
  } catch (err) {
    res.status(500).json({ message: 'Error cycling status' });
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting task' });
  }
});

module.exports = router;
