const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 200 },
  description: { type: String, trim: true, maxlength: 2000, default: '' },
  priority: { type: String, enum: ['high', 'med', 'low'], default: 'med' },
  status: { type: String, enum: ['todo', 'inprog', 'done'], default: 'todo' },
  dueDate: { type: Date, default: null },
  tags: { type: [String], default: [] },
}, { timestamps: true });

TaskSchema.index({ user: 1, createdAt: -1 });
TaskSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('Task', TaskSchema);
